import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger, forwardRef, Inject } from '@nestjs/common';
import { GenerationService } from '../generation.service';

@Processor('download-queue')
export class DownloadProcessor extends WorkerHost {
  private readonly logger = new Logger(DownloadProcessor.name);

  constructor(
    @Inject(forwardRef(() => GenerationService))
    private readonly generationService: GenerationService
  ) {
    super();
  }

  async process(job: Job<any, any, string>): Promise<any> {
    const { taskId, fileUrl, coverUrl, type } = job.data;
    this.logger.log(`Processing download for Task ${taskId}`);
    
    // We pass to GenerationService to reuse the download logic and DB updates
    await this.generationService.downloadFilesInBackground(taskId, fileUrl, coverUrl, type);
    return { success: true, taskId };
  }
}
