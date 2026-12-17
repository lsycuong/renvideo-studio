// src/generate/mimic-request.dto.ts
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsBoolean,
  ArrayMaxSize,
} from 'class-validator';

export class MimicRequestDto {
  @IsString()
  @IsNotEmpty()
  video_url: string; // The initial Video you want to replicate

  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty()
  @ArrayMaxSize(7) // Doc limit 1-7 images
  images: string[]; // The images you want to generate

  @IsString()
  @IsOptional()
  prompt?: string;

  @IsString()
  @IsOptional()
  aspect_ratio?: string;

  @IsString()
  @IsOptional()
  resolution?: string; // enum: 540p, 720p, 1080p

  @IsBoolean()
  @IsOptional()
  remove_audio?: boolean; // remove Initial Video sound or not
}
