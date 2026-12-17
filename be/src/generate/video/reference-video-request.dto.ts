// src/generate/video/reference-video-request.dto.ts
import {
  IsString,
  IsArray,
  IsOptional,
  IsBoolean,
  IsInt,
  ValidateNested,
  IsUrl,
} from 'class-validator';
import { Type } from 'class-transformer';

export class SubjectDto {
  @IsString()
  id: string;

  @IsArray()
  @IsString({ each: true })
  images: string[];

  @IsString()
  @IsOptional()
  voice_id?: string;
}

export class ReferenceVideoRequestDto {
  @IsString()
  model: string;

  @IsString()
  prompt: string;

  // Dành cho trường hợp Reference to Audio & Video (Character)
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SubjectDto)
  @IsOptional()
  subjects?: SubjectDto[];

  // Dành cho trường hợp Reference to Video (General)
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  images?: string[];

  @IsBoolean()
  @IsOptional()
  audio?: boolean; // True: Character talking, False: Silent/BGM

  @IsBoolean()
  @IsOptional()
  bgm?: boolean; // Chỉ dùng cho Reference Video (non-character)

  @IsInt()
  @IsOptional()
  duration?: number;

  @IsInt()
  @IsOptional()
  seed?: number;

  @IsString()
  @IsOptional()
  aspect_ratio?: string;

  @IsString()
  @IsOptional()
  resolution?: string;

  @IsString()
  @IsOptional()
  movement_amplitude?: string;

  @IsString()
  @IsOptional()
  payload?: string;

  @IsBoolean()
  @IsOptional()
  off_peak?: boolean;
}
