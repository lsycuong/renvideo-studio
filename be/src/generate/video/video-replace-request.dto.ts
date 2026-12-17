import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsUrl,
} from 'class-validator';

export class VideoReplaceRequestDto {
  @IsNotEmpty()
  @IsUrl()
  video_url: string; // Video gốc

  @IsNotEmpty()
  @IsString()
  object: string; // Object cần thay thế

  @IsNotEmpty()
  @IsString()
  image: string; // Ảnh thay thế

  @IsOptional()
  @IsString()
  prompt?: string;

  @IsOptional()
  @IsNumber()
  start_from?: number;
}
