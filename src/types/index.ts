export type Platform = 'TikTok' | 'Instagram' | 'Facebook' | 'YouTube Shorts' | 'Shopee Affiliate' | 'TikTok Affiliate';
export type Language = 'Bahasa Indonesia' | 'English';
export type BrandVoice = 'Santai' | 'Profesional' | 'Lucu' | 'Jawa kasar santai' | 'Soft selling' | 'Hard selling' | 'Edukatif' | 'Storytelling' | 'Mewah / premium';
export type ContentGoal = 'edukasi' | 'jualan' | 'viral' | 'personal branding' | 'review' | 'storytelling';
export type CalendarStatus = 'idea' | 'draft' | 'ready' | 'posted';
export type ContentPillar = 'Edukasi' | 'Hiburan' | 'Review' | 'Tutorial' | 'Storytelling' | 'Jualan' | 'Behind the scene' | 'Personal branding';

export interface ContentIdeaInput {
  niche: string;
  audience: string;
  platform: Platform;
  voice: BrandVoice;
  goal: ContentGoal;
  duration: string;
  language: Language;
}

export interface ContentIdea {
  title: string;
  hook: string;
  angle: string;
  format: string;
  cta: string;
  viralScore: number;
  pillar: ContentPillar;
}

export interface CaptionSet {
  short: string;
  long: string;
  softSelling: string;
  hardSelling: string;
  storytelling: string;
  cta: string;
  hashtags: string[];
}

export interface ScriptSet {
  hook: string;
  problem: string;
  solution: string;
  recommendation: string;
  cta: string;
  versions: Record<'15 detik' | '30 detik' | '60 detik', string>;
}

export interface AffiliateInput {
  productName: string;
  price: string;
  advantages: string;
  solvedProblem: string;
  buyer: string;
  affiliateLink: string;
  platform: Platform;
}

export interface AffiliateOutput {
  reviewIdeas: string[];
  script: string;
  salesCaption: string;
  cta: string;
  benefits: string[];
  titles: string[];
  overlays: string[];
  disclaimer: string;
}

export interface CalendarItem {
  id: string;
  title: string;
  date: string;
  platform: Platform;
  pillar: ContentPillar;
  status: CalendarStatus;
  notes: string;
}

export interface StatsInput {
  followers: number;
  engagement: number;
  clicks: number;
  sales: number;
}
