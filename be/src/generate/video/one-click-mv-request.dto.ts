// src/generate/controllers/one-click-mv-request.dto.ts
import {
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
  ArrayMaxSize,
  ArrayMinSize,
} from 'class-validator';

export class OneClickMvRequestDto {
  @IsArray()
  @IsString({ each: true })
  @ArrayMinSize(1)
  @ArrayMaxSize(7)
  @IsNotEmpty()
  images: string[];

  @IsString()
  @IsNotEmpty()
  audio_url: string;

  @IsString()
  @IsOptional()
  prompt?: string;

  @IsString()
  @IsOptional()
  aspect_ratio?: string;

  @IsString()
  @IsOptional()
  resolution?: string;

  @IsBoolean()
  @IsOptional()
  subtitle?: boolean;

  @IsNumber()
  @Min(10)
  @Max(180)
  @IsOptional()
  duration?: number;
}
