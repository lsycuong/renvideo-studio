import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsIn,
} from 'class-validator';

export class ReferenceImageRequestDto {
  @IsString()
  @IsNotEmpty()
  @IsIn(['viduq1', 'viduq2'])
  model: string;

  @IsString()
  @IsNotEmpty()
  prompt: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  images?: string[];

  @IsNumber()
  @IsOptional()
  seed?: number;

  @IsString()
  @IsOptional()
  aspect_ratio?: string;

  @IsString()
  @IsOptional()
  resolution?: string;

  @IsOptional()
  off_peak?: boolean;
}
