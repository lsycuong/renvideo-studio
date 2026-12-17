// src/generate/controllers/video.controller.ts
import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { GenerationService } from '../generation.service';
import { GetCurrentUserId } from 'src/common/decorators/get-current-user.decorator';
import { TaskType } from '../generation-task.entity';

// Import các DTO
import { VideoRequestDto } from './video-request.dto';
import { Img2VideoRequestDto } from './img2video-request.dto';
import { ReferenceVideoRequestDto } from './reference-video-request.dto';
import { VideoReplaceRequestDto } from './video-replace-request.dto';
import { TemplateRequestDto } from './template-request.dto';
import { TemplateStoryRequestDto } from './template-story-request.dto';
import { OneClickMvRequestDto } from './one-click-mv-request.dto';
import { MimicRequestDto } from './mimic-request.dto';
import { AdFilmRequestDto } from './ad-film-request.dto';
import { Public } from 'src/common/decorators/public.decorator';

@Controller('generate/video')
export class VideoController {
  constructor(private readonly generationService: GenerationService) {}

  // 1. Text to Video
  @Post('text2video')
  async text2Video(
    @Body() dto: VideoRequestDto,
    @GetCurrentUserId() userId: number,
  ) {
    return this.generationService.createTask({
      userId,
      taskType: TaskType.VIDEO,
      generationType: 'text2video',
      endpoint: 'text2video',
      payload: { ...dto, off_peak: false }, // Logic cũ của bạn
    });
  }

  // 2. Image to Video
  @Post('img2video')
  async img2Video(
    @Body() dto: Img2VideoRequestDto,
    @GetCurrentUserId() userId: number,
  ) {
    const payload: any = { ...dto, is_rec: false };

    // Nếu có mảng images mà thiếu image_url, lấy ảnh đầu tiên làm image_url
    if (dto.images && dto.images.length > 0 && !payload.image_url) {
      payload.image_url = dto.images[0];
    }

    return this.generationService.createTask({
      userId,
      taskType: TaskType.VIDEO,
      generationType: 'img2video',
      endpoint: 'img2video',
      payload: payload,
    });
  }

  // 3. Reference to Video (Character/Subject Reference)
  @Post('reference2video')
  async reference2Video(
    @Body() dto: ReferenceVideoRequestDto,
    @GetCurrentUserId() userId: number,
  ) {
    return this.generationService.createTask({
      userId,
      taskType: TaskType.VIDEO,
      generationType: 'reference2video',
      endpoint: 'reference2video',
      payload: dto,
    });
  }

  // 4. REPLACE VIDEO (Logic bạn vừa hỏi)
  @Post('replace')
  async replaceVideo(
    @Body() dto: VideoReplaceRequestDto,
    @GetCurrentUserId() userId: number,
  ) {
    // Service sẽ tự xử lý việc mapping fields: object, image, video_url...
    return this.generationService.createTask({
      userId,
      taskType: TaskType.VIDEO,
      generationType: 'replace',
      endpoint: 'replace',
      payload: dto,
    });
  }

  // 5. Template Video
  @Post('template')
  async generateTemplate(
    @Body() dto: TemplateRequestDto,
    @GetCurrentUserId() userId: number,
  ) {
    return this.generationService.createTask({
      userId,
      taskType: TaskType.VIDEO,
      generationType: 'template',
      endpoint: 'template', // Kiểm tra lại endpoint API thực tế nếu khác
      payload: dto,
    });
  }

  // 6. Template Story
  @Post('template-story')
  async generateTemplateStory(
    @Body() dto: TemplateStoryRequestDto,
    @GetCurrentUserId() userId: number,
  ) {
    return this.generationService.createTask({
      userId,
      taskType: TaskType.VIDEO,
      generationType: 'story',
      endpoint: 'template-story',
      payload: dto,
    });
  }

  @Post('one-click-mv')
  async createOneClickMv(
    @Body() dto: OneClickMvRequestDto,
    @GetCurrentUserId() userId: number,
  ) {
    return this.generationService.createTask({
      userId,
      taskType: TaskType.VIDEO,
      generationType: 'one-click-mv',
      endpoint: 'one-click/mv',
      payload: dto,
    });
  }

  @Post('mimic')
  async createMimic(
    @Body() dto: MimicRequestDto,
    @GetCurrentUserId() userId: number,
  ) {
    return this.generationService.createTask({
      userId,
      taskType: TaskType.VIDEO,
      generationType: 'mimic',
      endpoint: 'mimic',
      payload: dto,
    });
  }

  // 10. One Click AD Film
  @Post('ad-one-click')
  async createAdFilm(
    @Body() dto: AdFilmRequestDto,
    @GetCurrentUserId() userId: number,
  ) {
    return this.generationService.createTask({
      userId,
      taskType: TaskType.VIDEO,
      generationType: 'ad-one-click',
      endpoint: 'ad-one-click',
      payload: dto,
    });
  }

  // 7. Get Voice (Giữ lại endpoint này vì nó phục vụ chọn giọng cho video)
  @Get('get-voice')
  @Public()
  async getVoice(@Query('model') model: string) {
    if (!model) {
      throw new BadRequestException('The model parameter is required');
    }
    return this.generationService.getVoice(model);
  }
}
