import { swipeFile } from '../services/aiService';
import { Section } from './ui';

export default function SwipeFile() {
  const data = swipeFile();
  return <Section title="Swipe File / Bank Template" subtitle="Template siap pakai: hook viral, CTA affiliate, caption jualan, ide produk, format video, dan judul."><div className="grid gap-4 lg:grid-cols-2">{Object.entries(data).map(([key, list]) => <div className="card" key={key}><h3 className="mb-3 text-lg font-bold capitalize text-sky-100">{key}</h3><ol className="space-y-2 text-sm text-slate-300">{list.map((x, i) => <li key={x}><span className="text-frost-neon">{i + 1}.</span> {x}</li>)}</ol></div>)}</div></Section>;
}
