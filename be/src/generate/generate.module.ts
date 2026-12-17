// BE/src/generate/generate.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
import { DownloadProcessor } from './queue/download.processor';
import { GenerationTask } from './generation-task.entity';
import { Account } from 'src/account/account.entity';
import { VideoController } from './video/video.controller';
import { ImageController } from './image/image.controller';
import { TaskController } from './task/task.controller';
import { GenerationService } from './generation.service';
import { VideoEventsGateway } from 'src/gateway/events.gateway';
import { AIProviderFactory } from './providers/ai-provider.factory';
import { ViduProvider } from './providers/vidu/vidu.provider';
import { VietcodProvider } from './providers/vietcod/vietcod.provider';

@Module({
  imports: [
    TypeOrmModule.forFeature([GenerationTask, Account]),
    ConfigModule,
    BullModule.registerQueue({
      name: 'download-queue',
    }),
  ],
  controllers: [TaskController, VideoController, ImageController],
  providers: [GenerationService, VideoEventsGateway, AIProviderFactory, ViduProvider, VietcodProvider, DownloadProcessor],
  exports: [GenerationService],
})
export class GenerateModule {}
