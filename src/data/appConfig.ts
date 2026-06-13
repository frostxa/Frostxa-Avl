export type NavItem = {
  id: 'dashboard' | 'ideas' | 'caption' | 'script' | 'affiliate' | 'video' | 'calendar' | 'prompt' | 'swipe';
  label: string;
  description: string;
  icon: string;
};

export const navigationItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', description: 'Ringkasan studio dan performa konten', icon: '📊' },
  { id: 'ideas', label: 'AI Ideas', description: 'Ide konten, hook, angle, CTA, dan viral score', icon: '💡' },
  { id: 'caption', label: 'Caption', description: 'Caption pendek, panjang, soft/hard selling', icon: '✍️' },
  { id: 'script', label: 'Script Video', description: 'Script 15/30/60 detik untuk short video', icon: '🎬' },
  { id: 'affiliate', label: 'Affiliate Builder', description: 'Materi promosi dan compliance affiliate', icon: '🛒' },
  { id: 'video', label: 'AI Auto Video', description: 'Storyboard, scene, subtitle, dan render plan', icon: '🤖' },
  { id: 'calendar', label: 'Calendar', description: 'Jadwal posting local-first', icon: '🗓️' },
  { id: 'prompt', label: 'Prompt Generator', description: 'Prompt untuk ChatGPT, Claude, Canva AI, dan image AI', icon: '🧠' },
  { id: 'swipe', label: 'Swipe File', description: 'Bank template hook, CTA, caption, dan judul', icon: '⚡' }
];
