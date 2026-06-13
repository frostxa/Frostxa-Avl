import type { VideoProject, VideoProjectInput, VideoScene } from '../types/video';
import { disclaimer } from '../data/templates';

const flow = ['Hook masalah', 'Perbesar masalah', 'Perkenalkan solusi', 'Tampilkan benefit', 'Proof / alasan percaya', 'CTA klik link'];
const ratios = { '9:16': '1080x1920 vertical', '1:1': '1080x1080 square', '16:9': '1920x1080 landscape' };
const seconds = { '15 detik': 15, '30 detik': 30, '60 detik': 60 };

export function generateVideoProject(input: VideoProjectInput): VideoProject {
  const total = seconds[input.duration];
  const sceneCount = total === 15 ? 5 : total === 30 ? 6 : 8;
  const base = Math.floor(total / sceneCount);
  const scenes: VideoScene[] = Array.from({ length: sceneCount }, (_, i) => buildScene(input, i, base + (i === sceneCount - 1 ? total - base * sceneCount : 0)));
  const voiceOverScript = scenes.map((scene) => scene.narration).join(' ');
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    input,
    script: voiceOverScript,
    scenes,
    storyboard: scenes.map((scene) => `Scene ${scene.sceneNumber}: ${scene.purpose} — ${scene.visualDescription}`).join('\n'),
    shotList: scenes.map((scene) => `${scene.sceneNumber}. ${scene.visualDescription} (${scene.duration}s)`),
    voiceOverScript,
    subtitles: toSrt(scenes),
    cta: input.affiliateLink ? `Klik link affiliate: ${input.affiliateLink}` : 'Klik link di bio / keranjang kuning untuk detail.',
    hashtags: ['#FrostxaCreatorAI', '#ShortVideo', '#Affiliate', `#${input.platform.replaceAll(' ', '')}`, `#${input.niche.replaceAll(' ', '')}`],
    aiPrompts: scenes.map((scene) => scene.aiVideoPrompt),
    stockRecommendations: [...new Set(scenes.flatMap((scene) => scene.stockSearchKeywords))],
    finalVideoPlan: `Rasio ${input.ratio} (${ratios[input.ratio]}), gaya ${input.visualStyle}, voice ${input.voiceStyle}. Alur dijaga oleh Continuity Engine: Hook → Problem → Solution → Benefit → Proof → CTA. ${disclaimer}`
  };
}

function buildScene(input: VideoProjectInput, index: number, duration: number): VideoScene {
  const purpose = flow[index] || (index % 2 ? 'Tambahkan detail benefit' : 'Visual pendukung');
  const product = input.productName || 'produk utama';
  const audience = input.targetAudience || 'target audience';
  const topic = input.title || `${product} untuk ${audience}`;
  const narrationMap = [
    `Pernah merasa ${audience} kesulitan dengan ${topic}?`,
    `Masalah kecil ini sering bikin waktu terbuang dan hasil kurang maksimal.`,
    `Solusinya, gunakan pendekatan yang lebih praktis dengan ${product}.`,
    `Keunggulan utamanya: ${input.productBenefits || 'lebih mudah, rapi, dan efisien'}.`,
    `Ini relevan untuk ${audience} karena fiturnya langsung menjawab kebutuhan mereka.`,
    input.affiliateLink ? `Cek detailnya melalui link affiliate berikut dan pilih sesuai kebutuhanmu.` : `Simpan video ini dan cek link di bio untuk detailnya.`
  ];
  const narration = narrationMap[index] || `Tambahkan visual pendukung agar cerita ${topic} terasa lebih meyakinkan.`;
  return {
    id: crypto.randomUUID(),
    sceneNumber: index + 1,
    duration,
    narration,
    visualDescription: `${input.visualStyle} shot tentang ${purpose.toLowerCase()} untuk ${product}, konsisten dengan platform ${input.platform}.`,
    stockSearchKeywords: [input.niche, product, audience, purpose, input.visualStyle].filter(Boolean),
    aiImagePrompt: `${input.visualStyle}, ${product}, ${audience}, ${purpose}, ${ratios[input.ratio]}, high quality product content`,
    aiVideoPrompt: `Create a connected ${duration}s ${input.visualStyle} video scene: ${purpose}. Camera style consistent, same product ${product}, same audience ${audience}, smooth transition from previous scene.`,
    overlayText: index === 0 ? 'Stop scroll!' : index === flow.length - 1 ? 'Klik link sekarang' : purpose,
    transition: index === 0 ? 'quick zoom in' : 'smooth match cut',
    musicMood: input.style.includes('Hard') ? 'energetic electronic' : 'modern upbeat soft',
    purpose,
    continuityNote: `Scene ini muncul setelah scene sebelumnya untuk menjaga alur ${flow.slice(0, Math.min(index + 1, flow.length)).join(' → ')}. Produk, warna, kamera, audience, dan nada bahasa tetap konsisten.`
  };
}

export function toSrt(scenes: VideoScene[]) {
  let cursor = 0;
  return scenes.map((scene, i) => {
    const start = cursor;
    const end = cursor + scene.duration;
    cursor = end;
    return `${i + 1}\n${fmt(start)} --> ${fmt(end)}\n${scene.narration}\n`;
  }).join('\n');
}

function fmt(sec: number) {
  const s = Math.max(0, sec);
  const hh = String(Math.floor(s / 3600)).padStart(2, '0');
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${hh}:${mm}:${ss},000`;
}
