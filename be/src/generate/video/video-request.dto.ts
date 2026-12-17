// BE/src/generate/video/video-request.dto.ts
import { IsString, IsNumber, IsBoolean } from 'class-validator';

export class VideoRequestDto {
  @IsString()
  model: string;

  @IsString()
  prompt: string;

  @IsNumber()
  duration: number;

  @IsNumber()
  seed: number;

  @IsString()
  style: string;

  @IsString()
  aspect_ratio: string;

  @IsString()
  resolution: string;

  @IsString()
  movement_amplitude: string;

  @IsBoolean()
  bgm: boolean;
}
