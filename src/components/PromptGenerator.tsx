import { useState } from 'react';
import { generatePrompt } from '../services/aiService';
import { OutputBox, Section } from './ui';

export default function PromptGenerator() {
  const [tool, setTool] = useState('ChatGPT'); const [purpose, setPurpose] = useState('Membuat poster produk'); const [topic, setTopic] = useState('Lampu LED meja belajar'); const [style, setStyle] = useState('dark premium neon blue purple');
  const out = generatePrompt(tool, purpose, topic, style);
  return <Section title="AI Prompt Generator" subtitle="Prompt untuk ChatGPT, Claude, Midjourney, DALL-E, Leonardo AI, dan Canva AI."><div className="grid gap-5 xl:grid-cols-[1fr_1.2fr]"><div className="card space-y-3"><select className="field" value={tool} onChange={(e) => setTool(e.target.value)}>{['ChatGPT','Claude','Midjourney','DALL-E','Leonardo AI','Canva AI'].map((x) => <option key={x}>{x}</option>)}</select><select className="field" value={purpose} onChange={(e) => setPurpose(e.target.value)}>{['Membuat poster produk','Membuat thumbnail','Membuat script konten','Membuat caption','Membuat ide video'].map((x) => <option key={x}>{x}</option>)}</select><input className="field" value={topic} onChange={(e) => setTopic(e.target.value)} /><input className="field" value={style} onChange={(e) => setStyle(e.target.value)} /></div><OutputBox title="Prompt siap pakai" content={out} /></div></Section>;
}
