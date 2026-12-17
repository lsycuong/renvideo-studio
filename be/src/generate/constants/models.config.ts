//src/generate/constants/models.config.ts
const makeVietcodVideoModel = (
  id: string,
  name: string,
  description: string,
  credits: number,
  defaultRes: '480p' | '720p' | '1080p' = '720p',
  availableRes: string[] = ['480p', '720p', '1080p'],
  durations: number[] = [5, 10],
  isPro = false,
) => ({
  id,
  name,
  quality: defaultRes === '1080p' ? 'Ultra High' : defaultRes === '720p' ? 'High' : 'Standard',
  speed: id.includes('fast') ? 'Fast' : id.includes('mini') ? 'Very Fast' : 'Medium',
  credits,
  isPro,
  style: ['general'],
  description,
  durations,
  aspectRatios: ['16:9', '9:16', '1:1'],
  pricing: Object.fromEntries(availableRes.map((r) => [r, { fixed: credits }])),
  resolutionsByDuration: {
    default: { default: defaultRes, available: availableRes },
  },
});

const VIETCOD_VIDEO_MODELS = [
  makeVietcodVideoModel('veo-3.1', 'Veo 3.1 (Gemini)', 'Google Veo 3.1 video generation', 20, '720p', ['720p', '1080p'], [4, 5, 8], true),
  makeVietcodVideoModel('Veo-3.1', 'Veo 3.1', 'Google Veo 3.1 video generation', 20, '720p', ['720p', '1080p'], [4, 5, 8], true),
  makeVietcodVideoModel('seedance-2.0-fast', 'Seedance 2.0 Fast', 'Fast Seedance 2.0 video generation', 15, '720p', ['480p', '720p'], [5, 10]),
  makeVietcodVideoModel('seedance_2.0_fast', 'Seedance 2.0 Fast (Alias)', 'Fast Seedance 2.0 video generation', 15, '720p', ['480p', '720p'], [5, 10]),
  makeVietcodVideoModel('seedance-2.0-mini-480p', 'Seedance 2.0 Mini 480p', 'Lightweight 480p Seedance 2.0 video', 15, '480p', ['480p'], [5, 10]),
  makeVietcodVideoModel('seedance-2.0-fast-480p', 'Seedance 2.0 Fast 480p', 'Fast 480p Seedance 2.0 video', 20, '480p', ['480p'], [5, 10]),
  makeVietcodVideoModel('seedance-2.0-480p', 'Seedance 2.0 480p', 'Standard 480p Seedance 2.0 video', 25, '480p', ['480p'], [5, 10]),
  makeVietcodVideoModel('seedance-2.0-mini-720p', 'Seedance 2.0 Mini 720p', 'Compact 720p Seedance 2.0 video', 30, '720p', ['720p'], [5, 10]),
  makeVietcodVideoModel('seedance-2.0-fast-720p', 'Seedance 2.0 Fast 720p', 'Fast 720p Seedance 2.0 video', 45, '720p', ['720p'], [5, 10]),
  makeVietcodVideoModel('seedance-2.0-720p', 'Seedance 2.0 720p', 'High quality 720p Seedance 2.0 video', 60, '720p', ['720p'], [5, 10], true),
  makeVietcodVideoModel('seedance-2.0-1080p', 'Seedance 2.0 1080p', 'Full HD 1080p Seedance 2.0 video', 140, '1080p', ['1080p'], [5, 10], true),
  makeVietcodVideoModel('seedance-2.5', 'Seedance 2.5', 'Next-gen Seedance 2.5 video', 20, '720p', ['480p', '720p', '1080p'], [5, 10]),
  makeVietcodVideoModel('seedance_2.5', 'Seedance 2.5 (Alias)', 'Next-gen Seedance 2.5 video', 20, '720p', ['480p', '720p', '1080p'], [5, 10]),
  makeVietcodVideoModel('wb-seedance-2.5', 'WB Seedance 2.5', 'WB Seedance 2.5 video model', 120, '1080p', ['720p', '1080p'], [5, 10], true),
  makeVietcodVideoModel('seedance-2.5-480p', 'Seedance 2.5 480p', '480p Seedance 2.5 video', 40, '480p', ['480p'], [5, 10]),
  makeVietcodVideoModel('seedance-2.5-720p', 'Seedance 2.5 720p', '720p Seedance 2.5 video', 90, '720p', ['720p'], [5, 10], true),
  makeVietcodVideoModel('seedance-2.5-1080p', 'Seedance 2.5 1080p', 'Full HD 1080p Seedance 2.5 video', 200, '1080p', ['1080p'], [5, 10], true),
  makeVietcodVideoModel('seedance-2.5-30s', 'Seedance 2.5 (30s)', 'Extended 30s Seedance 2.5 video', 120, '720p', ['720p', '1080p'], [10, 30], true),
  makeVietcodVideoModel('seedance_2.5_30s', 'Seedance 2.5 30s (Alias)', 'Extended 30s Seedance 2.5 video', 120, '720p', ['720p', '1080p'], [10, 30], true),
  makeVietcodVideoModel('seedance-2.5-mango', 'Seedance 2.5 Mango', 'Seedance 2.5 Mango style video', 25, '720p', ['720p'], [5, 10]),
  makeVietcodVideoModel('seedance-2.5-mango-1080p', 'Seedance 2.5 Mango 1080p', 'Full HD Seedance 2.5 Mango video', 35, '1080p', ['1080p'], [5, 10], true),
  makeVietcodVideoModel('seedance-2.5-stable', 'Seedance 2.5 Stable', 'Stable Seedance 2.5 video', 50, '720p', ['720p', '1080p'], [5, 10]),
  makeVietcodVideoModel('seedance_2.5_stable', 'Seedance 2.5 Stable (Alias)', 'Stable Seedance 2.5 video', 50, '720p', ['720p', '1080p'], [5, 10]),
  makeVietcodVideoModel('seedance-2.5-stable-10s', 'Seedance 2.5 Stable 10s', '10s Stable Seedance 2.5 video', 50, '720p', ['720p', '1080p'], [10]),
  makeVietcodVideoModel('wb-seedance-2.5-stable', 'WB Seedance 2.5 Stable', 'WB Stable Seedance 2.5 video', 50, '720p', ['720p', '1080p'], [5, 10]),
  makeVietcodVideoModel('grok-imagine-video', 'Grok Imagine Video', 'xAI Grok Imagine video generation', 30, '720p', ['480p', '720p'], [5, 10]),
  makeVietcodVideoModel('grok-imagine-video-1.5', 'Grok Imagine Video 1.5', 'xAI Grok Imagine 1.5 video generation', 35, '720p', ['720p', '1080p'], [5, 10], true),
  makeVietcodVideoModel('higgsfield-genjutsu', 'Higgsfield Genjutsu', 'Higgsfield Genjutsu cinematic video', 180, '1080p', ['720p', '1080p'], [5, 10], true),
];

export const MODELS_CONFIG_TEXT2VIDEO = [
  {
    id: 'viduq2',
    name: 'Vidu Q2',
    quality: '1K',
    speed: 'Fast',
    credits: 8,
    isPro: true,
    style: ['general', 'anime'],
    description: 'Improved prompt obedience and motion',
    durations: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    aspectRatios: ['16:9', '9:16', '3:4', '4:3', '1:1'],
    pricing: {
      '540p': { base: 10, perSec: 2 },
      '720p': { base: 15, perSec: 5 },
      '1080p': { base: 20, perSec: 10 },
    },
    resolutionsByDuration: {
      default: { default: '720p', available: ['540p', '720p', '1080p'] },
    },
  },
  {
    id: 'viduq1',
    name: 'Vidu Q1',
    quality: '1K',
    speed: 'Medium',
    credits: 10,
    isPro: false,
    style: ['general', 'anime'],
    description: 'High quality cinematic output',
    durations: [5],
    aspectRatios: ['16:9', '9:16', '1:1'],
    pricing: {
      '1080p': { fixed: 80 },
    },
    resolutionsByDuration: {
      '5': { default: '1080p', available: ['1080p'] },
    },
  },
  {
    id: 'vidu1.5',
    name: 'Vidu Q1.5',
    quality: '1K',
    speed: 'Slow',
    credits: 12,
    isPro: false,
    style: ['general', 'anime'],
    description: 'Ultra high resolution generation',
    durations: [4, 8],
    aspectRatios: ['16:9', '9:16', '1:1'],
    pricingByDuration: {
      '4': {
        '360p': 40,
        '720p': 100,
        '1080p': 200,
      },
      '8': {
        '720p': 200,
      },
    },
    resolutionsByDuration: {
      '4': { default: '360p', available: ['360p', '720p', '1080p'] },
      '8': { default: '720p', available: ['720p'] },
    },
  },
  ...VIETCOD_VIDEO_MODELS,
];

export const MODELS_CONFIG_IMG2VIDEO = [
  {
    id: 'viduq2-pro-fast',
    name: 'Vidu Q2 Pro Fast',
    quality: 'Standard',
    speed: 'Very Fast',
    credits: 6,
    isPro: false,
    description: 'Fast generation speed, cost-effective',
    durations: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    aspectRatios: ['16:9', '9:16', '3:4', '4:3', '1:1'],
    pricing: {
      '720p': { base: 8, perSec: 3 },
      '1080p': { base: 15, perSec: 6 },
    },
    resolutionsByDuration: {
      default: { default: '720p', available: ['720p', '1080p'] },
    },
  },
  {
    id: 'viduq2-pro',
    name: 'Vidu Q2 Pro',
    quality: 'High',
    speed: 'Fast',
    credits: 8,
    isPro: true,
    description: 'Excellent performance and motion consistency',
    durations: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    aspectRatios: ['16:9', '9:16', '3:4', '4:3', '1:1'],
    pricing: {
      '540p': { base: 10, perSec: 2 },
      '720p': { base: 15, perSec: 5 },
      '1080p': { base: 20, perSec: 10 },
    },
    resolutionsByDuration: {
      default: { default: '720p', available: ['540p', '720p', '1080p'] },
    },
  },
  {
    id: 'viduq2-turbo',
    name: 'Vidu Q2 Turbo',
    quality: 'Good',
    speed: 'Turbo',
    credits: 8,
    isPro: true,
    description: 'Good effect with fast generation',
    durations: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    aspectRatios: ['16:9', '9:16', '3:4', '4:3', '1:1'],
    pricing: {
      '540p': { base: 10, perSec: 2 },
      '720p': { base: 15, perSec: 5 },
      '1080p': { base: 20, perSec: 10 },
    },
    resolutionsByDuration: {
      default: { default: '720p', available: ['540p', '720p', '1080p'] },
    },
  },
  {
    id: 'viduq1',
    name: 'Vidu Q1',
    quality: 'Cinematic',
    speed: 'Medium',
    credits: 10,
    isPro: false,
    description: 'Clear image, stable camera operation',
    durations: [5],
    aspectRatios: ['16:9', '9:16', '1:1'],
    pricing: {
      '1080p': { fixed: 80 },
    },
    resolutionsByDuration: {
      '5': { default: '1080p', available: ['1080p'] },
    },
  },
  {
    id: 'viduq1-classic',
    name: 'Vidu Q1 Classic',
    quality: 'Cinematic',
    speed: 'Medium',
    credits: 10,
    isPro: false,
    description: 'Richer transitions and camera movements',
    durations: [5],
    aspectRatios: ['16:9', '9:16', '1:1'],
    pricing: {
      '1080p': { fixed: 80 },
    },
    resolutionsByDuration: {
      '5': { default: '1080p', available: ['1080p'] },
    },
  },
  {
    id: 'vidu1.5',
    name: 'Vidu 1.5',
    quality: 'Ultra High',
    speed: 'Slow',
    credits: 12,
    isPro: false,
    description: 'Large dynamic amplitude',
    durations: [4, 8],
    aspectRatios: ['16:9', '9:16', '1:1'],
    pricingByDuration: {
      '4': {
        '360p': 40,
        '720p': 100,
        '1080p': 200,
      },
      '8': {
        '720p': 200,
      },
    },
    resolutionsByDuration: {
      '4': { default: '360p', available: ['360p', '720p', '1080p'] },
      '8': { default: '720p', available: ['720p'] },
    },
  },
  {
    id: 'vidu2.0',
    name: 'Vidu 2.0',
    quality: 'Ultra High',
    speed: 'Fast',
    credits: 12,
    isPro: true,
    description: 'New generation with fast speed',
    durations: [4, 8],
    aspectRatios: ['16:9', '9:16', '1:1'],
    pricingByDuration: {
      '4': {
        '360p': 40,
        '720p': 100,
        '1080p': 200,
      },
      '8': {
        '720p': 200,
      },
    },
    resolutionsByDuration: {
      '4': { default: '360p', available: ['360p', '720p', '1080p'] },
      '8': { default: '720p', available: ['720p'] },
    },
  },
  ...VIETCOD_VIDEO_MODELS,
];

export const MODELS_CONFIG_REFERENCE = [
  {
    id: 'viduq2',
    name: 'Vidu Q2',
    quality: '1K',
    speed: 'Fast',
    credits: 15,
    isPro: true,
    description: 'Good dynamic effect and rich generated details',
    durations: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    aspectRatios: ['16:9', '9:16', '3:4', '4:3', '1:1'],
    pricing: {
      '540p': { base: 10, perSec: 5 },
      '720p': { base: 20, perSec: 5 },
      '1080p': { base: 65, perSec: 10 },
    },
    resolutionsByDuration: {
      default: { default: '720p', available: ['540p', '720p', '1080p'] },
    },
  },
  {
    id: 'viduq1',
    name: 'Vidu Q1',
    quality: 'Cinematic',
    speed: 'Medium',
    credits: 10,
    isPro: false,
    description: 'Clear image, stable camera operation',
    durations: [5],
    aspectRatios: ['16:9', '9:16', '1:1'],
    pricing: {
      '1080p': { fixed: 80 },
    },
    resolutionsByDuration: {
      '5': { default: '1080p', available: ['1080p'] },
    },
  },
  {
    id: 'vidu2.0',
    name: 'Vidu 2.0',
    quality: 'Ultra High',
    speed: 'Fast',
    credits: 12,
    isPro: true,
    description: 'Fast generation speed',
    durations: [4],
    aspectRatios: ['16:9', '9:16', '1:1'],
    pricingByDuration: {
      '4': {
        '360p': 40,
        '720p': 100,
      },
    },
    resolutionsByDuration: {
      '4': { default: '360p', available: ['360p', '720p'] },
    },
  },
  {
    id: 'vidu1.5',
    name: 'Vidu 1.5',
    quality: 'Ultra High',
    speed: 'Slow',
    credits: 12,
    isPro: false,
    description: 'Large dynamic amplitude',
    durations: [4, 8],
    aspectRatios: ['16:9', '9:16', '1:1'],
    pricingByDuration: {
      '4': {
        '360p': 40,
        '720p': 100,
        '1080p': 200,
      },
      '8': {
        '720p': 200,
      },
    },
    resolutionsByDuration: {
      '4': { default: '360p', available: ['360p', '720p', '1080p'] },
      '8': { default: '720p', available: ['720p'] },
    },
  },
];

export const MODELS_CONFIG_TEMPLATE = [
  {
    id: 'template_gen',
    name: 'Vidu Template',
    credits: 4, // Giả định
    description: 'Generate video from template action',
  },
];

export const MODELS_CONFIG_STORY = [
  {
    id: 'story_gen',
    name: 'Vidu Story',
    credits: 8,
    description: 'Generate narrative video story',
  },
];

export const MODELS_CONFIG_REPLACE = [
  {
    id: 'video_replace',
    name: 'Vidu Replace',
    credits: 80,
    description: 'Video Inpainting & Subject Replacement',
  },
];

export const MODELS_CONFIG_REFERENCE_IMAGE = [
  {
    id: 'viduq2',
    name: 'Vidu Q2',
    quality: 'High',
    speed: 'Fast',
    credits: 2,
    isPro: true,
    style: ['general', 'anime'],
    description: 'Text to image, image editing, reference to image',
    aspectRatios: ['16:9', '9:16', '1:1', '3:4', '4:3', '21:9', '2:3', '3:2'],
    resolutions: ['1080p', '2K', '4K'],
    pricing: {
      '1080p': { fixed: 2 },
      '2K': { fixed: 4 },
      '4K': { fixed: 6 },
    },
  },
  {
    id: 'viduq1',
    name: 'Vidu Q1',
    quality: 'Standard',
    speed: 'Medium',
    credits: 2,
    isPro: false,
    style: ['general'],
    description: 'Reference to image only',
    aspectRatios: ['16:9', '9:16', '1:1', '3:4', '4:3'],
    resolutions: ['1080p'],
    pricing: {
      '1080p': { fixed: 2 },
    },
  },
  ...[
    { id: 'flux', name: 'Flux Image', credits: 1, description: 'Black Forest Labs Flux Image', res: ['1080p'] },
    { id: 'flux-1-schnell', name: 'Flux.1 Schnell', credits: 2, description: 'Black Forest Labs Flux.1 Schnell', res: ['1080p'] },
    { id: 'flux-2-dev', name: 'Flux.2 Dev', credits: 2, description: 'Black Forest Labs Flux.2 Dev', res: ['1080p'] },
    { id: 'flux-2-klein-4b', name: 'Flux.2 Klein 4B', credits: 2, description: 'Black Forest Labs Flux.2 Klein 4B', res: ['1080p'] },
    { id: 'flux-2-klein-9b', name: 'Flux.2 Klein 9B', credits: 2, description: 'Black Forest Labs Flux.2 Klein 9B', res: ['1080p'] },
    { id: 'dreamshaper-8-lcm', name: 'DreamShaper 8 LCM', credits: 2, description: 'Leonardo DreamShaper 8 LCM', res: ['1080p'] },
    { id: 'lucid-origin', name: 'Lucid Origin Image', credits: 2, description: 'Lucid Origin Image', res: ['1080p'] },
    { id: 'phoenix-1.0', name: 'Phoenix 1.0', credits: 2, description: 'Phoenix 1.0 image generation', res: ['1080p'] },
    { id: 'stable-diffusion-v1-5-inpainting', name: 'SD v1.5 Inpainting', credits: 2, description: 'Leonardo Stable Diffusion v1.5 Inpainting', res: ['1080p'] },
    { id: 'stable-diffusion-xl-base-1.0', name: 'SDXL Base 1.0', credits: 2, description: 'Leonardo Stable Diffusion XL Base 1.0', res: ['1080p'] },
    { id: 'stable-diffusion-xl-lightning', name: 'SDXL Lightning', credits: 2, description: 'Leonardo Stable Diffusion XL Lightning', res: ['1080p'] },
    { id: 'gpt-image-2.6', name: 'GPT Image 2.6', credits: 4, description: 'GPT Image 2.6', res: ['1080p'] },
    { id: 'gpt-image-2', name: 'GPT Image 2', credits: 5, description: 'GPT Image 2', res: ['1080p'] },
    { id: 'gpt-image-2.5-flare', name: 'GPT Image 2.5 Flare', credits: 5, description: 'GPT Image 2.5 Flare', res: ['1080p'] },
    { id: 'gpt-image-2.5-sunburst', name: 'GPT Image 2.5 Sunburst', credits: 5, description: 'GPT Image 2.5 Sunburst', res: ['1080p'] },
    { id: 'gemini-3.1-flash-image-preview', name: 'Gemini 3.1 Flash Image', credits: 8, description: 'Gemini 3.1 Flash Image Preview', res: ['1080p', '2K'] },
    { id: 'gemini-nano-banana-2.1-ultra', name: 'Gemini Nano Banana 2.1 Ultra', credits: 8, description: 'Gemini Nano Banana 2.1 Ultra', res: ['1080p', '2K'] },
    { id: 'gemini-3-pro-image-preview', name: 'Gemini 3 Pro Image', credits: 10, description: 'Gemini 3 Pro Image Preview', res: ['1080p', '2K'] },
    { id: 'gpt-image-2-2k', name: 'GPT Image 2 (2K)', credits: 10, description: 'GPT Image 2 2K high-res', res: ['2K'] },
    { id: 'gpt-image-2-4k', name: 'GPT Image 2 (4K)', credits: 10, description: 'GPT Image 2 4K ultra-res', res: ['4K'] },
    { id: 'gpt-image-2.5-flare-2k', name: 'GPT Image 2.5 Flare (2K)', credits: 10, description: 'GPT Image 2.5 Flare 2K', res: ['2K'] },
    { id: 'gpt-image-2.5-flare-4k', name: 'GPT Image 2.5 Flare (4K)', credits: 10, description: 'GPT Image 2.5 Flare 4K', res: ['4K'] },
    { id: 'gpt-image-2.5-sunburst-2k', name: 'GPT Image 2.5 Sunburst (2K)', credits: 10, description: 'GPT Image 2.5 Sunburst 2K', res: ['2K'] },
    { id: 'gpt-image-2.5-sunburst-4k', name: 'GPT Image 2.5 Sunburst (4K)', credits: 10, description: 'GPT Image 2.5 Sunburst 4K', res: ['4K'] },
  ].map((m) => ({
    id: m.id,
    name: m.name,
    quality: m.res.includes('4K') ? '4K' : m.res.includes('2K') ? '2K' : 'High',
    speed: 'Fast',
    credits: m.credits,
    isPro: m.credits >= 5,
    style: ['general'],
    description: m.description,
    aspectRatios: ['16:9', '9:16', '1:1', '3:4', '4:3'],
    resolutions: m.res,
    pricing: Object.fromEntries(m.res.map((r) => [r, { fixed: m.credits }])),
  })),
];

export const MODELS_CONFIG_MV = [
  {
    id: 'vidu-mv',
    name: 'AI Music Video',
    description: 'Create MV from images and audio',
    credits: 400,
    aspectRatios: ['16:9', '9:16', '1:1', '4:3', '3:4'],
    resolutions: ['540p', '720p', '1080p'],
    features: {
      subtitle: true,
      audioUpload: true,
      multiImage: true,
    },
  },
];

export const MODELS_CONFIG_MIMIC = [
  {
    id: 'vidu-mimic',
    name: 'Mimic Motion',
    description: 'Replicate video motion with new character',
    credits: 45,
    aspectRatios: ['16:9', '9:16', '1:1', '4:3', '3:4'],
    resolutions: ['540p', '720p', '1080p'],
  },
];

export const MODELS_CONFIG_AD_FILM = [
  {
    id: 'vidu-ad-film',
    name: 'One Click AD-Film',
    description: 'Generate commercial video from product images',
    credits: 400, // Giá trị tham khảo
    durations: [15, 30, 60],
    aspectRatios: ['16:9', '9:16', '1:1'],
    languages: ['zh', 'en'],
  },
];
