import { IsNotEmpty, IsString, IsArray, IsOptional } from 'class-validator';

export class TemplateStoryRequestDto {
  @IsNotEmpty()
  @IsString()
  story: string; // e.g., 'love_story', 'monkey_king'

  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })
  images: string[];

  @IsOptional()
  @IsString()
  payload?: string;
}
