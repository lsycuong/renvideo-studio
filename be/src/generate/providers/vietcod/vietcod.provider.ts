import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import axios from 'axios';
import { ConfigService } from '@nestjs/config';
import { AIProvider, AITaskResult } from '../ai-provider.interface';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class VietcodProvider implements AIProvider {
  readonly name = 'vietcod';
  private readonly logger = new Logger(VietcodProvider.name);

  constructor(private readonly config: ConfigService) {}

  private get API_KEY(): string {
    return `Bearer ${this.config.get<string>('API_KEY_VIETCOD') || ''}`;
  }

  private get API_URL(): string {
    return (
      this.config.get<string>('API_URL_VIETCOD') || 'https://vietcod.com'
    ).replace(/\/+$/, '');
  }

  private mapImageSize(aspectRatio?: string, resolution?: string): string {
    const isHiRes = resolution === '2k' || resolution === '4k' || resolution === '2K' || resolution === '4K';
    switch (aspectRatio) {
      case '16:9':
        return isHiRes ? '1920x1080' : '1792x1024';
      case '9:16':
        return isHiRes ? '1080x1920' : '1024x1792';
      case '4:3':
        return '1024x768';
      case '3:4':
        return '768x1024';
      case '1:1':
      default:
        return isHiRes ? '2048x2048' : '1024x1024';
    }
  }

  private mapVideoSize(aspectRatio?: string, resolution?: string): string {
    const res = (resolution || '720p').toLowerCase();
    if (aspectRatio === '9:16') {
      if (res === '1080p') return '1080x1920';
      if (res === '480p') return '480x854';
      return '720x1280';
    }
    if (aspectRatio === '1:1') {
      if (res === '1080p') return '1080x1080';
      if (res === '480p') return '480x480';
      return '720x720';
    }
    if (res === '1080p') return '1920x1080';
    if (res === '480p') return '854x480';
    return '1280x720';
  }

  private ensureUploadDir(): string {
    const dir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    return dir;
  }

  async createTask(endpoint: string, payload: any): Promise<AITaskResult> {
    const isImage =
      endpoint === 'reference2image' ||
      endpoint === 'text2image' ||
      endpoint === 'image2image';

    if (isImage) {
      return this.createImageTask(payload);
    }

    return this.createVideoTask(payload);
  }

  private async createImageTask(payload: any): Promise<AITaskResult> {
    try {
      const size = this.mapImageSize(payload.aspect_ratio, payload.resolution);
      const body: any = {
        model: payload.model,
        prompt: payload.prompt,
        n: 1,
        size,
      };

      if (payload.images && payload.images.length > 0) {
        body.image = payload.images[0];
      }

      const apiResponse = await axios.post(
        `${this.API_URL}/v1/images/generations`,
        body,
        {
          headers: {
            Authorization: this.API_KEY,
            'Content-Type': 'application/json',
          },
          timeout: 120000,
        },
      );

      const firstItem = apiResponse.data?.data?.[0];
      let imageUrl = firstItem?.url || apiResponse.data?.url;

      if (!imageUrl && firstItem?.b64_json) {
        const uploadDir = this.ensureUploadDir();
        const fileName = `vietcod-img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.png`;
        const filePath = path.join(uploadDir, fileName);
        fs.writeFileSync(filePath, Buffer.from(firstItem.b64_json, 'base64'));
        imageUrl = `/uploads/${fileName}`;
      }

      if (!imageUrl) {
        throw new Error('No image URL or image data received from Vietcod API');
      }

      const taskId = `vietcod-img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      return {
        response: {
          task_id: taskId,
          status: 'success',
          url: imageUrl,
          raw: apiResponse.data,
        },
      };
    } catch (apiError: any) {
      const errMsg =
        apiError.response?.data?.error?.message ||
        apiError.response?.data?.msg ||
        apiError.message;
      this.logger.error(`Vietcod Image API Error: ${errMsg}`, apiError.response?.data);
      throw new InternalServerErrorException(`Vietcod Image API error: ${errMsg}`);
    }
  }

  private async createVideoTask(payload: any): Promise<AITaskResult> {
    try {
      const size = this.mapVideoSize(payload.aspect_ratio, payload.resolution);
      const body: any = {
        model: payload.model,
        prompt: payload.prompt,
        seconds: String(payload.duration || 5),
        size,
      };

      if (payload.aspect_ratio) body.aspect_ratio = payload.aspect_ratio;
      if (payload.resolution) body.resolution = payload.resolution;
      if (payload.duration) body.duration = payload.duration;

      const imageInput = payload.image_url || payload.images?.[0];
      if (imageInput) {
        body.image_url = imageInput;
        body.input_reference = imageInput;
      }

      const apiResponse = await axios.post(`${this.API_URL}/v1/videos`, body, {
        headers: {
          Authorization: this.API_KEY,
          'Content-Type': 'application/json',
        },
        timeout: 60000,
      });

      const data = apiResponse.data;
      const taskId = data?.id || data?.task_id || data?.data?.task_id;
      if (!taskId) {
        throw new Error('No task_id received from Vietcod Video API');
      }

      return {
        response: {
          task_id: taskId,
          status: data?.status || 'pending',
          raw: data,
        },
      };
    } catch (apiError: any) {
      const errMsg =
        apiError.response?.data?.error?.message ||
        apiError.response?.data?.msg ||
        apiError.message;
      this.logger.error(`Vietcod Video API Error: ${errMsg}`, apiError.response?.data);
      throw new InternalServerErrorException(`Vietcod Video API error: ${errMsg}`);
    }
  }

  async checkStatus(taskId: string): Promise<any> {
    if (taskId.startsWith('vietcod-img-')) {
      return { state: 'success' };
    }

    try {
      const url = `${this.API_URL}/v1/videos/${encodeURIComponent(taskId)}`;
      const response = await axios.get(url, {
        headers: { Authorization: this.API_KEY },
        timeout: 30000,
      });

      const data = response.data || {};
      const rawStatus = String(data.status || data.state || '').toLowerCase();

      let mappedState = 'processing';
      if (['completed', 'succeeded', 'success'].includes(rawStatus)) {
        mappedState = 'success';
      } else if (['failed', 'error', 'cancelled'].includes(rawStatus)) {
        mappedState = 'failed';
      }

      let videoUrl =
        data.url ||
        data.video_url ||
        data.output?.url ||
        data.creations?.[0]?.url;

      if (mappedState === 'success' && !videoUrl) {
        videoUrl = await this.downloadVideoContent(taskId);
      }

      return {
        state: mappedState,
        url: videoUrl,
        video_url: videoUrl,
        cover_url: data.cover_url || data.thumbnail_url,
        raw: data,
      };
    } catch (error: any) {
      this.logger.error(`Vietcod checkStatus error for ${taskId}: ${error.message}`);
      return { error: true, message: error.message };
    }
  }

  private async downloadVideoContent(taskId: string): Promise<string | undefined> {
    try {
      const uploadDir = this.ensureUploadDir();
      const safeName = taskId.replace(/[^a-zA-Z0-9_-]/g, '_');
      const fileName = `vietcod-vid-${safeName}.mp4`;
      const filePath = path.join(uploadDir, fileName);

      if (fs.existsSync(filePath)) {
        return `/uploads/${fileName}`;
      }

      const res = await axios.get(
        `${this.API_URL}/v1/videos/${encodeURIComponent(taskId)}/content`,
        {
          headers: { Authorization: this.API_KEY },
          responseType: 'arraybuffer',
          timeout: 120000,
        },
      );

      fs.writeFileSync(filePath, Buffer.from(res.data));
      return `/uploads/${fileName}`;
    } catch (err: any) {
      this.logger.warn(`Failed to download video content for ${taskId}: ${err.message}`);
      return undefined;
    }
  }
}
