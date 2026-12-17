//src/generate/task/task.controller
import { Controller, Get, Post, Param, Body, Query, Sse } from '@nestjs/common';
import { GenerationService } from '../generation.service';
import { GetCurrentUserId } from 'src/common/decorators/get-current-user.decorator';
import { Public } from 'src/common/decorators/public.decorator';
import { VideoEventsGateway } from 'src/gateway/events.gateway';
import { Observable } from 'rxjs';

@Controller('generate/tasks')
export class TaskController {
  constructor(
    private readonly generationService: GenerationService,
    private readonly events: VideoEventsGateway,
  ) {}

  @Get('config')
  @Public()
  getConfig(@Query('type') type: string) {
    return this.generationService.getModelsConfig(type);
  }

  @Post('calculate-price')
  @Public()
  calculatePrice(
    @Body()
    data: {
      modelId: string;
      duration: number;
      resolution: string;
      type: string;
    },
  ) {
    const credits = this.generationService.calculateCredits(
      data.modelId,
      data.duration,
      data.resolution,
      data.type,
    );
    return { credits };
  }

  // Lấy lịch sử (có thể filter ?type=image hoặc ?type=video)
  @Get('history')
  async getHistory(
    @GetCurrentUserId() userId: number,
    @Query('type') type?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.generationService.getUserTasks(userId, type, page || 1, limit || 20);
  }

  // Check Status
  @Get('status/:task_id')
  async checkStatus(
    @Param('task_id') taskId: string,
    @GetCurrentUserId() userId: number,
  ) {
    return this.generationService.checkTaskStatus(taskId, userId);
  }

  // SSE Events Stream
  @Sse('events/:taskId')
  stream(@Param('taskId') taskId: string): Observable<any> {
    return new Observable((sub) => {
      this.events.addListener(taskId, (data) => {
        sub.next({ data });
      });

      return () => {
        this.events.removeListener(taskId);
      };
    });
  }

  @Public()
  @Post('callback')
  async handleCallback(@Body() data: any) {
    const result = await this.generationService.handleCallback(data);

    // Emit socket event real-time
    if (result.success && result.id) {
      this.events.emit(result.id, data);
    }
    return { ok: true };
  }
}
