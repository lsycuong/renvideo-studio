import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsNumber,
  Min,
  Max,
} from 'class-validator';

export class AdFilmRequestDto {
  @IsArray()
  @IsNotEmpty()
  images: string[];

  @IsString()
  @IsOptional()
  prompt?: string;

  @IsNumber()
  @IsOptional()
  @Min(10)
  @Max(60)
  duration?: number; // 10-60s

  @IsString()
  @IsOptional()
  aspect_ratio?: string;

  @IsString()
  @IsOptional()
  language?: string; // 'zh' hoặc 'en'
}
