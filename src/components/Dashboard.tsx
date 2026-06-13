import { StatCard, Section } from './ui';
import type { CalendarItem } from '../types';

export default function Dashboard({ calendar }: { calendar: CalendarItem[] }) {
  const today = new Date().toISOString().slice(0, 10);
  return <Section title="Dashboard Utama" subtitle="Ringkasan studio konten, draft, produk affiliate, dan statistik manual dummy.">
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Total ide konten" value={128} hint="Dummy + hasil generator" />
      <StatCard label="Konten hari ini" value={calendar.filter((x) => x.date === today).length || 3} hint="Posting schedule" />
      <StatCard label="Draft caption" value={24} hint="Siap diedit" />
      <StatCard label="Draft script video" value={18} hint="15/30/60 detik" />
    </div>
    <div className="grid gap-4 xl:grid-cols-3">
      <div className="card xl:col-span-2"><h3 className="font-bold">Kalender posting terdekat</h3><div className="mt-4 space-y-3">{calendar.slice(0, 5).map((item) => <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/5 p-3" key={item.id}><div><p className="font-semibold">{item.title}</p><p className="text-xs text-slate-400">{item.date} • {item.platform} • {item.pillar}</p></div><span className="badge">{item.status}</span></div>)}</div></div>
      <div className="card"><h3 className="font-bold">Produk affiliate aktif</h3><ul className="mt-4 space-y-3 text-sm text-slate-300"><li>Lampu LED meja belajar</li><li>Skincare sunscreen SPF</li><li>Tripod HP creator</li><li>Template digital planner</li></ul><div className="mt-5 rounded-xl bg-black/30 p-4 text-sm"><b>Statistik manual</b><p className="mt-2 text-slate-400">Followers 12.450 • CTR 4,8% • Klik 932 • Sales 71</p></div></div>
    </div>
  </Section>;
}
