// BE/src/generate/video/img2video-request.dto.ts
import {
  IsString,
  IsArray,
  IsOptional,
  IsBoolean,
  IsInt,
} from 'class-validator';

export class Img2VideoRequestDto {
  @IsString()
  model: string;

  @IsArray()
  images: string[];

  @IsString()
  @IsOptional()
  prompt?: string;

  @IsBoolean()
  audio: boolean;

  @IsString()
  @IsOptional()
  voice_id?: string;

  @IsInt()
  @IsOptional()
  duration?: number;

  @IsInt()
  @IsOptional()
  seed?: number;

  @IsString()
  @IsOptional()
  resolution?: string;

  @IsString()
  @IsOptional()
  movement_amplitude?: string;

  @IsString()
  @IsOptional()
  payload?: string;

  @IsString()
  @IsOptional()
  code?: string;
}
