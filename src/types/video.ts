import type { Language, Platform } from './index';

export type VideoDuration = '15 detik' | '30 detik' | '60 detik';
export type VideoStyle = 'Edukasi' | 'Review produk' | 'Storytelling' | 'Soft selling' | 'Hard selling' | 'Viral TikTok' | 'Affiliate product' | 'Problem-solution';
export type VoiceStyle = 'Pria natural' | 'Wanita natural' | 'Enerjik' | 'Santai' | 'Profesional';
export type VisualStyle = 'Clean modern' | 'Cinematic' | 'Marketplace product style' | 'Dark premium' | 'Bright product ads' | 'UGC style' | 'Faceless content';
export type VideoRatio = '9:16' | '1:1' | '16:9';
export type RenderStatus = 'waiting' | 'processing' | 'completed' | 'failed';

export interface VideoProjectInput {
  title: string;
  niche: string;
  platform: Platform;
  duration: VideoDuration;
  style: VideoStyle;
  productName: string;
  productBenefits: string;
  targetAudience: string;
  affiliateLink: string;
  language: Language;
  voiceStyle: VoiceStyle;
  visualStyle: VisualStyle;
  ratio: VideoRatio;
}

export interface VideoScene {
  id: string;
  sceneNumber: number;
  duration: number;
  narration: string;
  visualDescription: string;
  stockSearchKeywords: string[];
  aiImagePrompt: string;
  aiVideoPrompt: string;
  overlayText: string;
  transition: string;
  musicMood: string;
  purpose: string;
  continuityNote: string;
  selectedMediaUrl?: string;
}

export interface VideoProject {
  id: string;
  createdAt: string;
  input: VideoProjectInput;
  script: string;
  scenes: VideoScene[];
  storyboard: string;
  shotList: string[];
  voiceOverScript: string;
  subtitles: string;
  cta: string;
  hashtags: string[];
  aiPrompts: string[];
  stockRecommendations: string[];
  finalVideoPlan: string;
  render?: RenderJob;
}

export interface StockMediaItem {
  id: string;
  type: 'video' | 'image';
  thumbnail: string;
  url: string;
  source: 'dummy' | 'pexels' | 'pixabay' | 'upload';
  title: string;
}

export interface RenderJob {
  id: string;
  status: RenderStatus;
  progress: number;
  logs: string[];
  outputUrl?: string;
}
