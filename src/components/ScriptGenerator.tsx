import { useState } from 'react';
import { generateScript } from '../services/aiService';
import { OutputBox, Section } from './ui';

export default function ScriptGenerator() {
  const [topic, setTopic] = useState('cara memilih lampu meja belajar');
  const [product, setProduct] = useState('Lampu LED meja belajar');
  const [audience, setAudience] = useState('pelajar dan pekerja WFH');
  const [out, setOut] = useState('Script video akan muncul di sini.');
  const run = () => { const s = generateScript(topic, product, audience); setOut(`Hook 3 detik:\n${s.hook}\n\nProblem:\n${s.problem}\n\nSolusi:\n${s.solution}\n\nProduk/rekomendasi:\n${s.recommendation}\n\nCTA:\n${s.cta}\n\nVersi 15 detik:\n${s.versions['15 detik']}\n\nVersi 30 detik:\n${s.versions['30 detik']}\n\nVersi 60 detik:\n${s.versions['60 detik']}`); };
  return <Section title="AI Script Video Generator" subtitle="Struktur hook, problem, solution, rekomendasi, CTA, versi 15/30/60 detik."><div className="grid gap-5 xl:grid-cols-[1fr_1.2fr]"><div className="card space-y-3"><label><span className="label">Topik</span><input className="field" value={topic} onChange={(e) => setTopic(e.target.value)} /></label><label><span className="label">Produk/rekomendasi</span><input className="field" value={product} onChange={(e) => setProduct(e.target.value)} /></label><label><span className="label">Audience</span><input className="field" value={audience} onChange={(e) => setAudience(e.target.value)} /></label><button className="btn w-full" onClick={run}>Generate Script</button></div><OutputBox title="Output Script" content={out} /></div></Section>;
}
