import { Controller, Post, Body } from '@nestjs/common';
import { GenerationService } from '../generation.service';
import { GetCurrentUserId } from 'src/common/decorators/get-current-user.decorator';
import { ReferenceImageRequestDto } from './reference-image-request.dto';
import { TaskType } from '../generation-task.entity';

@Controller('generate/image')
export class ImageController {
  constructor(private readonly generationService: GenerationService) {}

  @Post('text2img')
  async textToImage(
    @Body() dto: ReferenceImageRequestDto,
    @GetCurrentUserId() userId: number,
  ) {
    return this.generationService.createTask({
      userId,
      taskType: TaskType.IMAGE,
      generationType: 'reference2image',
      endpoint: 'reference2image',
      payload: { ...dto, images: [] },
    });
  }

  @Post('img2img')
  async imageToImage(
    @Body() dto: ReferenceImageRequestDto,
    @GetCurrentUserId() userId: number,
  ) {
    return this.generationService.createTask({
      userId,
      taskType: TaskType.IMAGE,
      generationType: 'reference2image',
      endpoint: 'reference2image',
      payload: dto,
    });
  }
}
