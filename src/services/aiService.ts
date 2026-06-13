import { affiliateCtas, contentPillars, contentTitles, disclaimer, productContentIdeas, salesCaptions, shortVideoFormats, viralHooks } from '../data/templates';
import type { AffiliateInput, AffiliateOutput, CaptionSet, ContentIdea, ContentIdeaInput, ScriptSet } from '../types';

const pick = <T,>(items: T[], index: number) => items[index % items.length];
const score = (seed: string, i: number) => 58 + ((seed.length * 7 + i * 11) % 41);

export function generateContentIdeas(input: ContentIdeaInput): ContentIdea[] {
  return Array.from({ length: 10 }, (_, i) => ({
    title: `${pick(contentTitles, i)}: ${input.niche || 'Niche kamu'} untuk ${input.audience || 'target audience'}`,
    hook: pick(viralHooks, i),
    angle: `${input.goal} dengan gaya ${input.voice}; fokus pada pain point ${input.audience || 'audience'}.`,
    format: pick(shortVideoFormats, i),
    cta: pick(affiliateCtas, i),
    viralScore: score(input.niche + input.audience + input.platform, i),
    pillar: pick(contentPillars, i)
  }));
}

export function generateCaptions(topic: string, platform: string, voice: string, language: string): CaptionSet {
  const subject = topic || 'produk/konten kamu';
  const intro = language === 'English' ? 'Here is a creator-ready caption' : 'Ini caption siap pakai';
  return {
    short: `${intro} untuk ${platform}: ${subject}. Simpel, jelas, dan pakai gaya ${voice}. ${pick(affiliateCtas, 0)}`,
    long: `${subject} sering terlihat sepele, padahal bisa membantu audience membuat keputusan lebih cepat. Di konten ini, jelaskan masalah utama, tunjukkan solusi, lalu beri alasan kenapa mereka perlu mencoba sekarang. Gunakan gaya ${voice} agar terasa natural di ${platform}.`,
    softSelling: `Kalau kamu lagi butuh solusi yang praktis untuk ${subject}, ini bisa jadi opsi yang layak dipertimbangkan. Cek detailnya dulu, sesuaikan dengan kebutuhanmu, lalu ambil keputusan dengan bijak.`,
    hardSelling: `Jangan tunggu sampai stok/promo habis. ${subject} ini cocok untuk kamu yang ingin hasil lebih cepat dan praktis. Klik link sekarang dan cek harga terbaru.`,
    storytelling: `Dulu aku juga bingung mencari cara yang pas untuk ${subject}. Setelah coba pendekatan ini, prosesnya jadi lebih gampang dan hasilnya lebih rapi. Makanya aku share supaya kamu tidak perlu trial-error terlalu lama.`,
    cta: pick(affiliateCtas, subject.length),
    hashtags: ['#FrostxaCreatorAI', '#ContentCreator', '#AffiliateMarketing', `#${platform.replaceAll(' ', '')}`, '#IdeKonten']
  };
}

export function generateScript(topic: string, product: string, audience: string): ScriptSet {
  const t = topic || 'topik konten';
  const p = product || 'produk rekomendasi';
  const a = audience || 'audience kamu';
  return {
    hook: `Stop scroll, kalau kamu termasuk ${a} yang sering bingung soal ${t}.`,
    problem: `Masalahnya, banyak orang mencoba solusi acak sehingga waktu habis tapi hasil belum konsisten.`,
    solution: `Mulai dari satu langkah sederhana: pahami pain point, tunjukkan proses, lalu beri rekomendasi yang relevan.`,
    recommendation: `${p} bisa diposisikan sebagai solusi praktis karena membantu menjawab kebutuhan utama audience.`,
    cta: 'Klik link, simpan video ini, dan follow untuk rekomendasi berikutnya.',
    versions: {
      '15 detik': `Hook cepat: ${t}. Tunjukkan masalah utama, tampilkan ${p}, sebutkan 1 benefit, lalu CTA klik link.`,
      '30 detik': `Hook 3 detik → ceritakan problem ${a} → jelaskan solusi → tampilkan ${p} dengan 2 benefit → CTA.` ,
      '60 detik': `Buka dengan story singkat, perbesar masalah, berikan edukasi, tampilkan ${p}, tambahkan proof/argumen, tutup dengan CTA dan disclaimer affiliate.`
    }
  };
}

export function generateAffiliateContent(input: AffiliateInput): AffiliateOutput {
  const product = input.productName || 'Produk affiliate';
  const benefits = input.advantages.split(',').map((x) => x.trim()).filter(Boolean);
  const safeBenefits = benefits.length ? benefits : ['praktis dipakai', 'harga masuk akal', 'membantu menyelesaikan masalah utama'];
  return {
    reviewIdeas: productContentIdeas.slice(0, 8).map((idea) => `${idea} untuk ${product}`),
    script: `Hook: Kamu punya masalah ${input.solvedProblem || 'yang sama'}?\nProblem: Banyak ${input.buyer || 'calon pembeli'} butuh solusi yang praktis.\nSolution: ${product} membantu karena ${safeBenefits.join(', ')}.\nCTA: Cek detail dan harga terbaru di ${input.affiliateLink || 'link affiliate'}.`,
    salesCaption: `${product} cocok untuk ${input.buyer || 'target pembeli'} yang ingin solusi praktis. Harga: ${input.price || 'cek link'}. Benefit utama: ${safeBenefits.join(', ')}. ${pick(affiliateCtas, 2)}\n\n${disclaimer}`,
    cta: `Klik link affiliate: ${input.affiliateLink || '(tambahkan link kamu)'}`,
    benefits: safeBenefits,
    titles: contentTitles.slice(0, 6).map((title) => `${title} - ${product}`),
    overlays: ['Masalah yang sering terjadi', `Solusi: ${product}`, ...safeBenefits.slice(0, 4), 'Klik link untuk detail'],
    disclaimer
  };
}

export function generatePrompt(tool: string, purpose: string, topic: string, style: string) {
  return `Buat ${purpose} menggunakan ${tool}. Topik: ${topic || 'produk/konten creator'}. Gaya visual/bahasa: ${style}. Sertakan hook kuat, komposisi rapi, warna konsisten biru neon-ungu premium, target audience jelas, CTA natural, dan output siap dipakai untuk konten sosial media.`;
}

export function swipeFile() {
  return { viralHooks, affiliateCtas, salesCaptions, productContentIdeas, shortVideoFormats, contentTitles };
}
