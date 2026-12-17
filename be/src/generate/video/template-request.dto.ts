import {
  IsNotEmpty,
  IsString,
  IsArray,
  IsOptional,
  IsNumber,
  IsBoolean,
} from 'class-validator';

export class TemplateRequestDto {
  @IsNotEmpty()
  @IsString()
  template: string; // e.g., 'hugging', 'exotic_princess'

  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })
  images: string[];

  @IsOptional()
  @IsString()
  prompt?: string;

  @IsOptional()
  @IsNumber()
  seed?: number;

  @IsOptional()
  @IsString()
  aspect_ratio?: string;

  @IsOptional()
  @IsString()
  area?: string;

  @IsOptional()
  @IsString()
  beast?: string;

  @IsOptional()
  @IsBoolean()
  bgm?: boolean;
}
