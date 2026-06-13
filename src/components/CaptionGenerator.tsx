import { useState } from 'react';
import { brandVoices, platforms } from '../data/templates';
import { generateCaptions } from '../services/aiService';
import { OutputBox, Section } from './ui';

export default function CaptionGenerator() {
  const [topic, setTopic] = useState('Lampu LED meja belajar untuk WFH');
  const [platform, setPlatform] = useState('Instagram');
  const [voice, setVoice] = useState('Soft selling');
  const [language, setLanguage] = useState('Bahasa Indonesia');
  const [out, setOut] = useState('Output caption akan muncul di sini.');
  const run = () => { const c = generateCaptions(topic, platform, voice, language); setOut(`Caption pendek:\n${c.short}\n\nCaption panjang:\n${c.long}\n\nSoft selling:\n${c.softSelling}\n\nHard selling:\n${c.hardSelling}\n\nStorytelling:\n${c.storytelling}\n\nCTA:\n${c.cta}\n\nHashtag:\n${c.hashtags.join(' ')}`); };
  return <Section title="AI Caption Generator" subtitle="Caption pendek, panjang, soft selling, hard selling, storytelling, CTA, dan hashtag."><div className="grid gap-5 xl:grid-cols-[1fr_1.2fr]"><div className="card space-y-3"><label><span className="label">Topik/produk</span><textarea className="field" rows={4} value={topic} onChange={(e) => setTopic(e.target.value)} /></label><label><span className="label">Platform</span><select className="field" value={platform} onChange={(e) => setPlatform(e.target.value)}>{platforms.map((p) => <option key={p}>{p}</option>)}</select></label><label><span className="label">Gaya</span><select className="field" value={voice} onChange={(e) => setVoice(e.target.value)}>{brandVoices.map((p) => <option key={p}>{p}</option>)}</select></label><label><span className="label">Bahasa</span><select className="field" value={language} onChange={(e) => setLanguage(e.target.value)}><option>Bahasa Indonesia</option><option>English</option></select></label><button className="btn w-full" onClick={run}>Generate Caption</button></div><OutputBox title="Output Caption" content={out} /></div></Section>;
}
