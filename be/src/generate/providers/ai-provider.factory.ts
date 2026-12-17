import { Injectable, BadRequestException } from '@nestjs/common';
import { AIProvider } from './ai-provider.interface';
import { ViduProvider } from './vidu/vidu.provider';
import { VietcodProvider } from './vietcod/vietcod.provider';

const VIETCOD_PREFIXES = [
  'flux',
  'dreamshaper',
  'lucid-origin',
  'phoenix',
  'stable-diffusion',
  'gpt-image',
  'gemini',
  'seedance',
  'wb-seedance',
  'higgsfield',
  'veo',
  'grok-imagine',
];

@Injectable()
export class AIProviderFactory {
  constructor(
    private readonly viduProvider: ViduProvider,
    private readonly vietcodProvider: VietcodProvider,
  ) {}

  getProvider(modelPrefix: string): AIProvider {
    if (!modelPrefix) {
      throw new BadRequestException('Model prefix không được để trống');
    }

    const lower = modelPrefix.toLowerCase();

    if (VIETCOD_PREFIXES.some((prefix) => lower.startsWith(prefix))) {
      return this.vietcodProvider;
    }

    // Determine provider based on model prefix (e.g., 'viduq2', 'kling')
    if (lower.includes('vidu') || modelPrefix === 'template_gen' || modelPrefix === 'story_gen' || modelPrefix === 'video_replace') {
      return this.viduProvider;
    }

    throw new BadRequestException(`AI Provider for ${modelPrefix} không được hỗ trợ`);
  }
}
