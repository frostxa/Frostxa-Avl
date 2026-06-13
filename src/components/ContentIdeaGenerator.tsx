import { useState } from 'react';
import { brandVoices, platforms, presetNiches } from '../data/templates';
import { generateContentIdeas } from '../services/aiService';
import type { ContentGoal, ContentIdeaInput } from '../types';
import { OutputBox, Section } from './ui';

export default function ContentIdeaGenerator() {
  const [form, setForm] = useState<ContentIdeaInput>({ niche: 'Online shop', audience: 'pemula yang ingin jualan online', platform: 'TikTok', voice: 'Santai', goal: 'viral', duration: '30 detik', language: 'Bahasa Indonesia' });
  const [out, setOut] = useState('Klik generate untuk membuat 10 ide konten.');
  const set = <K extends keyof ContentIdeaInput>(k: K, v: ContentIdeaInput[K]) => setForm({ ...form, [k]: v });
  return <Section title="AI Content Idea Generator" subtitle="Membuat 10 ide konten lengkap dengan hook, angle, format, CTA, pillar, dan viral score.">
    <div className="grid gap-5 xl:grid-cols-[1fr_1.2fr]"><div className="card grid gap-3 md:grid-cols-2">
      <label><span className="label">Niche</span><select className="field" value={form.niche} onChange={(e) => set('niche', e.target.value)}>{presetNiches.map((x) => <option key={x}>{x}</option>)}</select></label>
      <label><span className="label">Target audience</span><input className="field" value={form.audience} onChange={(e) => set('audience', e.target.value)} /></label>
      <label><span className="label">Platform</span><select className="field" value={form.platform} onChange={(e) => set('platform', e.target.value as ContentIdeaInput['platform'])}>{platforms.map((x) => <option key={x}>{x}</option>)}</select></label>
      <label><span className="label">Gaya bahasa</span><select className="field" value={form.voice} onChange={(e) => set('voice', e.target.value as ContentIdeaInput['voice'])}>{brandVoices.map((x) => <option key={x}>{x}</option>)}</select></label>
      <label><span className="label">Tujuan</span><select className="field" value={form.goal} onChange={(e) => set('goal', e.target.value as ContentGoal)}>{['edukasi','jualan','viral','personal branding','review','storytelling'].map((x) => <option key={x}>{x}</option>)}</select></label>
      <label><span className="label">Durasi</span><select className="field" value={form.duration} onChange={(e) => set('duration', e.target.value)}>{['15 detik','30 detik','60 detik'].map((x) => <option key={x}>{x}</option>)}</select></label>
      <label><span className="label">Bahasa</span><select className="field" value={form.language} onChange={(e) => set('language', e.target.value as ContentIdeaInput['language'])}><option>Bahasa Indonesia</option><option>English</option></select></label>
      <button className="btn md:col-span-2" onClick={() => setOut(generateContentIdeas(form).map((x, i) => `${i + 1}. ${x.title}\nHook: ${x.hook}\nAngle: ${x.angle}\nFormat: ${x.format}\nPillar: ${x.pillar}\nCTA: ${x.cta}\nViral Score: ${x.viralScore}/100`).join('\n\n'))}>Generate Ide Konten</button>
    </div><OutputBox title="Output AI Ideas" content={out} /></div>
  </Section>;
}
