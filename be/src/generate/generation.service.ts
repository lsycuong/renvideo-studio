import {
  Injectable,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
  Logger,
  ForbiddenException,
} from '@nestjs/common';
import axios from 'axios';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { GenerationTask, TaskType } from './generation-task.entity';
import { Account } from 'src/account/account.entity';
import { ConfigService } from '@nestjs/config';
import { AIProviderFactory } from './providers/ai-provider.factory';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import * as fs from 'fs';
import * as path from 'path';
import * as stream from 'stream';
import { promisify } from 'util';
import {
  MODELS_CONFIG_IMG2VIDEO,
  MODELS_CONFIG_TEXT2VIDEO,
  MODELS_CONFIG_REFERENCE,
  MODELS_CONFIG_TEMPLATE,
  MODELS_CONFIG_STORY,
  MODELS_CONFIG_REPLACE,
  MODELS_CONFIG_REFERENCE_IMAGE,
  MODELS_CONFIG_AD_FILM,
  MODELS_CONFIG_MV,
  MODELS_CONFIG_MIMIC,
} from './constants/models.config';

const finished = promisify(stream.finished);

@Injectable()
export class GenerationService {
  private readonly logger = new Logger(GenerationService.name);

  constructor(
    @InjectRepository(GenerationTask)
    private readonly taskRepo: Repository<GenerationTask>,

    private readonly config: ConfigService,
    private dataSource: DataSource,
    private readonly providerFactory: AIProviderFactory,
    
    @InjectQueue('download-queue')
    private readonly downloadQueue: Queue,
  ) {}

  // --- 1. Shared: Get Config ---
  getModelsConfig(type: string = 'text2video') {
    switch (type) {
      case 'one-click-mv':
        return MODELS_CONFIG_MV;
      case 'mimic':
        return MODELS_CONFIG_MIMIC;
      case 'ad-one-click':
        return MODELS_CONFIG_AD_FILM;
      case 'replace':
        return MODELS_CONFIG_REPLACE;
      case 'template':
        return MODELS_CONFIG_TEMPLATE;
      case 'story':
        return MODELS_CONFIG_STORY;
      case 'reference2video':
        return MODELS_CONFIG_REFERENCE;
      case 'reference2image':
        return MODELS_CONFIG_REFERENCE_IMAGE;
      case 'img2video':
        return MODELS_CONFIG_IMG2VIDEO;
      case 'text2video':
      default:
        return MODELS_CONFIG_TEXT2VIDEO;
    }
  }

  // --- 2. Shared: Calculate Credits ---
  calculateCredits(
    modelId: string,
    duration: number,
    resolution: string,
    type: string,
  ): number {
    if (type === 'one-click-mv') return MODELS_CONFIG_MV[0].credits;
    if (type === 'mimic') return MODELS_CONFIG_MIMIC[0].credits;
    if (type === 'ad-one-click') return MODELS_CONFIG_AD_FILM[0].credits;
    if (type === 'template') return MODELS_CONFIG_TEMPLATE[0].credits;
    if (type === 'story') return MODELS_CONFIG_STORY[0].credits;
    if (type === 'replace') return MODELS_CONFIG_REPLACE[0].credits;

    // Logic cho Image
    if (type === 'reference2image' || type === 'text2image') {
      const model = MODELS_CONFIG_REFERENCE_IMAGE.find((m) => m.id === modelId);
      if (!model) return 0;
      const pricing = (model as any).pricing;
      return pricing?.[resolution]?.fixed || model.credits || 0;
    }

    // Logic cho Video
    if (['text2video', 'img2video', 'reference2video'].includes(type)) {
      let configList;
      if (type === 'reference2video') configList = MODELS_CONFIG_REFERENCE;
      else
        configList =
          type === 'img2video'
            ? MODELS_CONFIG_IMG2VIDEO
            : MODELS_CONFIG_TEXT2VIDEO;

      const model = configList.find((m) => m.id === modelId);
      if (!model) return 0;

      if (modelId.includes('viduq2')) {
        const pricing = (model as any).pricing;
        const config = pricing ? pricing[resolution] : null;
        if (!config) return 0;
        return config.base + config.perSec * duration;
      }
      if (modelId.includes('viduq1')) {
        const pricing = (model as any).pricing;
        return pricing?.[resolution]?.fixed || pricing?.['1080p']?.fixed || 0;
      }
      if (modelId === 'vidu1.5' || modelId === 'vidu2.0') {
        const pricingMap = (model as any).pricingByDuration;
        const durationConfig = pricingMap?.[duration.toString()];
        return durationConfig ? durationConfig[resolution] || 0 : 0;
      }

      const pricing = (model as any).pricing;
      if (pricing?.[resolution]?.fixed) {
        return pricing[resolution].fixed;
      }
      if (model.credits) {
        return model.credits;
      }
    }

    return 0;
  }

  // --- 3. CORE: Create Task (Generic) ---
  async createTask(params: {
    userId: number;
    taskType: TaskType;
    generationType: string;
    endpoint: string;
    payload: any;
  }) {
    const { userId, taskType, generationType, endpoint, payload } = params;

    // 3.1 Tính tiền
    const creditsCost = this.calculateCredits(
      payload.model,
      payload.duration || 0,
      payload.resolution,
      generationType,
    );

    if (creditsCost <= 0) {
      throw new BadRequestException('Invalid Model/Resolution configuration.');
    }

    // 3.2 Transaction: Trừ tiền & Gọi API
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Check account
      const account = await queryRunner.manager.findOne(Account, {
        where: { id: userId },
        lock: { mode: 'pessimistic_write' },
      });
      if (!account) throw new NotFoundException('Account does not exist');
      if (account.credits < creditsCost)
        throw new BadRequestException('Insufficient credits.');

      account.credits -= creditsCost;
      await queryRunner.manager.save(Account, account);

      // --- Prepare API Body ---
      const callbackUrl = process.env.CALLBACK_URL_VIDU;

      // Validation Callback URL
      if (!callbackUrl || callbackUrl.includes('localhost')) {
        this.logger.warn(
          'WARNING: CALLBACK_URL_VIDU is missing or localhost. Callbacks will not work.',
        );
      }

      let apiBody: any = { callback_url: callbackUrl };

      if (generationType === 'replace') {
        apiBody = {
          ...apiBody,
          video_url: payload.video_url,
          object: payload.object,
          image: payload.image,
          prompt: payload.prompt,
          start_from: payload.start_from,
          payload: payload.payload
            ? typeof payload.payload === 'string'
              ? payload.payload
              : JSON.stringify(payload.payload)
            : '',
        };
      } else if (
        ['one-click-mv', 'mimic', 'ad-one-click'].includes(generationType)
      ) {
        apiBody = { ...payload, callback_url: callbackUrl };
      } else {
        // Normal Generation (text2video, img2video)
        apiBody = { ...payload, callback_url: callbackUrl };
        delete apiBody.code;
      }

      this.logger.log(
        `Creating Task [${generationType}] with Body: ${JSON.stringify(apiBody)}`,
      );

      // Call Provider
      let apiResponse;
      try {
        const provider = this.providerFactory.getProvider(payload.model || generationType);
        apiResponse = await provider.createTask(endpoint, apiBody);
      } catch (apiError: any) {
        throw apiError; 
      }

      const data = apiResponse.response;

      // 3.3 Create Task Entity
      const isSyncSuccess = data.status === 'success' && Boolean(data.url);
      const task = this.taskRepo.create({
        userId,
        task_id: data.task_id,
        type: taskType,
        generate: generationType,
        status: isSyncSuccess ? 'success' : 'pending',
        cost: creditsCost,
        model: payload.model || generationType,
        provider: payload.model?.includes('kling')
          ? 'kling'
          : payload.model?.includes('sora')
            ? 'sora'
            : payload.model?.toLowerCase().includes('vidu')
              ? 'vidu'
              : 'vietcod',
        prompt: payload.prompt,
        seed: payload.seed,
        resolution: payload.resolution,
        aspect_ratio: payload.aspect_ratio,
        duration: payload.duration,
        style: payload.style,
        image_url: isSyncSuccess && taskType === TaskType.IMAGE ? data.url : undefined,
        video_url: isSyncSuccess && taskType === TaskType.VIDEO ? data.url : undefined,
      });

      if (taskType === TaskType.IMAGE && payload.images?.length > 0) {
        task.source_input_url = payload.images[0];
      } else if (payload.image_url) {
        task.source_input_url = payload.image_url;
      } else if (payload.video_url) {
        task.source_input_url = payload.video_url;
      }

      if (generationType === 'one-click-mv') {
        task.source_input_url = payload.audio_url; // Audio là input chính
        task.cover_url = payload.images?.[0]; // Ảnh đầu tiên làm cover input
      } else if (generationType === 'mimic') {
        task.source_input_url = payload.video_url; // Video gốc là input chính
        task.cover_url = payload.images?.[0]; // Ảnh nhân vật
      } else if (generationType === 'template' || generationType === 'story') {
        task.source_input_url = payload.images?.[0]; // Ảnh đầu tiên
      } else if (generationType === 'ad-one-click') {
        task.cover_url = payload.images?.[0]; // Ảnh sản phẩm
      } else if (generationType === 'replace') {
        task.model = 'replace';
        task.target_object = payload.object;
        task.cover_url = payload.image;
      }

      await queryRunner.manager.save(GenerationTask, task);
      await queryRunner.commitTransaction();

      return {
        httpCode: 200,
        response: data,
        remainingCredits: account.credits,
      };
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  // --- 4. Shared: User History ---
  async getUserTasks(userId: number, type?: string, page: number = 1, limit: number = 20) {
    const whereCondition: any = { userId };
    if (type) {
      whereCondition.type = type === 'image' ? TaskType.IMAGE : TaskType.VIDEO;
    }
    const skip = (page - 1) * limit;
    
    // For now we just return the limited array to avoid breaking current FE heavily
    // Later we should return { data, total, page, limit }
    return await this.taskRepo.find({
      where: whereCondition,
      order: { created_at: 'DESC' },
      skip,
      take: limit,
    });
  }

  // --- 5. Shared: Check Status (Polling) ---
  async checkTaskStatus(task_id: string, userId: number) {
    const localTask = await this.taskRepo.findOne({ where: { task_id } });
    if (!localTask) throw new NotFoundException('Task not found');

    // Check owner (nếu cần strict security)
    if (localTask.userId !== userId) throw new ForbiddenException('You do not have permission to access this task');

    try {
      const provider = this.providerFactory.getProvider(localTask.model || localTask.generate);
      const data = await provider.checkStatus(task_id);

      // Note: Cấu trúc data trả về của Polling có thể khác callback
      const apiStatus = data?.task?.status ?? data?.state ?? 'unknown';
      const resultUrl =
        data?.creations?.[0]?.url ||
        data?.creations?.[0]?.video_url ||
        data?.url;
      const coverUrl = data?.creations?.[0]?.cover_url || data?.cover_url;

      // Update DB nếu có thay đổi
      if (localTask.status !== apiStatus) {
        localTask.status = apiStatus;
        if (resultUrl) {
          if (localTask.type === TaskType.VIDEO)
            localTask.video_url = resultUrl;
          else localTask.image_url = resultUrl;
        }
        if (coverUrl) localTask.cover_url = coverUrl;

        await this.taskRepo.save(localTask);
      }

      return { task_id, status: apiStatus, result_url: resultUrl, raw: data };
    } catch (error) {
      return { error: true, message: error.message };
    }
  }

  // --- 6. Shared: Callback Handler ---
  // [IMPORTANT]: FIX MAPPING HERE
  async handleCallback(data: any) {
    this.logger.log(`[CALLBACK RECEIVED] Raw Data: ${JSON.stringify(data)}`);

    // SỬA LỖI: Tài liệu trả về 'task_id', không phải 'id'
    const taskId = data?.task_id || data?.id;
    const state = data?.state ?? data?.status ?? 'unknown';
    const errCode = data?.err_code; // Lấy thêm error code để log

    if (!taskId) {
      this.logger.error('[Callback ERROR] Missing Task ID in Callback Payload');
      return { error: true, message: 'Missing Task ID' };
    }

    // Sử dụng QueryRunner để quản lý Transaction
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1. Tìm Task (Sử dụng lock pessimistic_write để tránh race condition)
      const task = await queryRunner.manager.findOne(GenerationTask, {
        where: { task_id: taskId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!task) {
        await queryRunner.rollbackTransaction();
        this.logger.warn(`[Callback Warn] Task ${taskId} not found locally.`);
        return { success: false, message: 'Task not found locally' };
      }

      // Check xem trạng thái cũ đã là final chưa
      if (['success', 'failed'].includes(task.status)) {
        this.logger.warn(
          `Task ${taskId} already handled with status ${task.status}`,
        );
        await queryRunner.rollbackTransaction();
        return { success: true, message: 'Already processed' };
      }

      // Hoàn tiền nếu failed
      if (state === 'failed') {
        const account = await queryRunner.manager.findOne(Account, {
          where: { id: task.userId },
          lock: { mode: 'pessimistic_write' },
        });

        if (account) {
          account.credits += task.cost;
          await queryRunner.manager.save(Account, account);

          this.logger.log(
            `[REFUND] Refunded ${task.cost} credits to User ${task.userId} for Task ${taskId}. Reason: ${errCode}`,
          );
        } else {
          this.logger.error(
            `[REFUND ERROR] User ${task.userId} not found for refund.`,
          );
        }
      }

      task.status = state;
      task.payload = data;

      let finalUrl: string | null = null;
      let finalCover: string | null = null;

      // Xử lý lấy URL từ cấu trúc callback
      // Cần check kỹ vì tài liệu nói "structure same as GET return body" nhưng example không hiện creations
      // Nên check cả creations (array) và các field phẳng nếu có.
      if (state === 'success') {
        // Case 1: Nằm trong mảng creations
        if (data?.creations && data.creations.length > 0) {
          finalUrl = data.creations[0].url || data.creations[0].video_url;
          finalCover = data.creations[0].cover_url;
        }
        // Case 2: Nằm phẳng ở root (dự phòng)
        else {
          finalUrl = data.url || data.video_url;
          finalCover = data.cover_url;
        }

        if (finalUrl) {
          if (task.type === TaskType.VIDEO) task.video_url = finalUrl;
          else task.image_url = finalUrl;
        }
        if (finalCover) task.cover_url = finalCover;
      }

      await queryRunner.manager.save(GenerationTask, task);
      await queryRunner.commitTransaction();

      // Trigger download nếu thành công
      if (state === 'success' && finalUrl) {
        await this.downloadQueue.add(
          'download',
          { taskId, fileUrl: finalUrl, coverUrl: finalCover, type: task.type },
          { attempts: 3, backoff: { type: 'exponential', delay: 2000 } }
        );
      }

      return { success: true, id: taskId, state, url: finalUrl };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      this.logger.error(`[Callback Transaction Failed] Task ${taskId}`, error);
      return { error: true, message: error.message };
    } finally {
      await queryRunner.release();
    }
  }

  async downloadFilesInBackground(
    taskId: string,
    fileUrl: string | null,
    coverUrl: string | null,
    type: TaskType,
  ) {
    try {
      const folder = type === TaskType.VIDEO ? 'video' : 'image';
      const ext = type === TaskType.VIDEO ? 'mp4' : 'jpg';

      const updateData: Partial<GenerationTask> = {};

      if (fileUrl) {
        const localPath = await this.downloadAndSaveFile(
          fileUrl,
          folder,
          `${taskId}.${ext}`,
        );
        if (localPath) {
          if (type === TaskType.VIDEO) {
            updateData.video_url = localPath;
          } else {
            updateData.image_url = localPath;
          }
        }
      }

      // 2. Tải Cover Image (nếu có)
      if (coverUrl) {
        const localCoverPath = await this.downloadAndSaveFile(
          coverUrl,
          'image',
          `${taskId}_cover.jpg`,
        );
        if (localCoverPath) {
          updateData.cover_url = localCoverPath;
        }
      }

      // 3. Cập nhật vào DB nếu có thay đổi
      if (Object.keys(updateData).length > 0) {
        await this.taskRepo.update({ task_id: taskId }, updateData);
        this.logger.log(`Updated local paths for Task ${taskId}`);
      }
    } catch (e) {
      this.logger.error(`Download error task ${taskId}`, e);
    }
  }

  private async downloadAndSaveFile(
    fileUrl: string,
    subFolder: 'video' | 'image',
    fileName: string,
  ): Promise<string | null> {
    try {
      const uploadDir = path.join(
        process.cwd(),
        'public',
        'download',
        'item',
        subFolder,
      );

      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, fileName);

      const writer = fs.createWriteStream(filePath);
      const response = await axios({
        url: fileUrl,
        method: 'GET',
        responseType: 'stream',
      });

      response.data.pipe(writer);

      await finished(writer);

      this.logger.log(`Downloaded ${subFolder}: ${filePath}`);

      return `/public/download/item/${subFolder}/${fileName}`;
    } catch (error) {
      this.logger.error(
        `Failed to download ${subFolder} from ${fileUrl}: ${error.message}`,
      );
      return null;
    }
  }

  async getVoice(model: string): Promise<any> {
    try {
      const provider = this.providerFactory.getProvider(model || 'vidu');
      if (provider.getVoice) {
         return await provider.getVoice(model);
      }
      return null;
    } catch (error: any) {
      this.logger.error(error.message);
      throw new InternalServerErrorException(
        'Unable to fetch voice list',
      );
    }
  }
}
