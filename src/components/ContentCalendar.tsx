import { useRef, useState } from 'react';
import { contentPillars, platforms } from '../data/templates';
import { useToast } from '../hooks/useToast';
import type { CalendarItem, CalendarStatus, Platform } from '../types';
import { downloadText, readJsonFile } from '../utils/storage';
import Toast from './Toast';
import { EmptyState, Section } from './ui';

type CalendarForm = Omit<CalendarItem, 'id'>;

const defaultForm: CalendarForm = {
  title: 'Review produk affiliate',
  date: new Date().toISOString().slice(0, 10),
  platform: 'TikTok',
  pillar: 'Review',
  status: 'idea',
  notes: ''
};

export default function ContentCalendar({
  items,
  setItems
}: {
  items: CalendarItem[];
  setItems: (items: CalendarItem[]) => void;
}) {
  const [filter, setFilter] = useState<'Semua' | Platform>('Semua');
  const [form, setForm] = useState<CalendarForm>(defaultForm);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast, showToast } = useToast();

  const shown = filter === 'Semua' ? items : items.filter((item) => item.platform === filter);

  const addSchedule = () => {
    if (!form.title.trim()) {
      showToast({ message: 'Judul konten wajib diisi.', tone: 'warning' });
      return;
    }

    setItems([{ ...form, id: crypto.randomUUID() }, ...items]);
    setForm({ ...defaultForm, date: form.date });
    showToast({ message: 'Jadwal konten berhasil ditambahkan.', tone: 'success' });
  };

  const importJson = async (file?: File) => {
    if (!file) return;

    try {
      const data = await readJsonFile<CalendarItem[]>(file);
      if (!Array.isArray(data)) throw new Error('Format JSON harus berupa array kalender.');
      setItems(data);
      showToast({ message: 'Kalender berhasil diimport.', tone: 'success' });
    } catch (error) {
      showToast({ message: error instanceof Error ? error.message : 'Import JSON gagal.', tone: 'error' });
    }
  };

  return (
    <Section
      title="Content Calendar"
      subtitle="Kalender mingguan/bulanan sederhana dengan localStorage, status produksi, filter platform, export JSON, dan import ulang."
    >
      <Toast toast={toast} />
      <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="card space-y-3">
          <label>
            <span className="label">Judul konten</span>
            <input className="field" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
          </label>
          <label>
            <span className="label">Tanggal posting</span>
            <input className="field" type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} />
          </label>
          <label>
            <span className="label">Platform</span>
            <select className="field" value={form.platform} onChange={(event) => setForm({ ...form, platform: event.target.value as Platform })}>
              {platforms.map((platform) => (
                <option key={platform}>{platform}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Content pillar</span>
            <select className="field" value={form.pillar} onChange={(event) => setForm({ ...form, pillar: event.target.value as CalendarItem['pillar'] })}>
              {contentPillars.map((pillar) => (
                <option key={pillar}>{pillar}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Status</span>
            <select className="field" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as CalendarStatus })}>
              {['idea', 'draft', 'ready', 'posted'].map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Catatan</span>
            <textarea className="field" placeholder="Hook, angle, asset, atau link produk" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
          </label>
          <button className="btn w-full" onClick={addSchedule} type="button">
            Tambah Jadwal
          </button>
          <div className="flex gap-2">
            <button className="btn-secondary flex-1" onClick={() => downloadText('frostxa-calendar.json', JSON.stringify(items, null, 2), 'application/json')} type="button">
              Export JSON
            </button>
            <button className="btn-secondary flex-1" onClick={() => fileRef.current?.click()} type="button">
              Import JSON
            </button>
          </div>
          <input ref={fileRef} hidden type="file" accept="application/json" onChange={(event) => importJson(event.target.files?.[0])} />
        </div>

        <div className="card">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold">Jadwal</h3>
            <select className="field w-56" value={filter} onChange={(event) => setFilter(event.target.value as 'Semua' | Platform)}>
              <option>Semua</option>
              {platforms.map((platform) => (
                <option key={platform}>{platform}</option>
              ))}
            </select>
          </div>

          {shown.length === 0 ? (
            <EmptyState title="Belum ada jadwal" description="Tambahkan jadwal posting pertama atau import file JSON kalender." />
          ) : (
            <div className="space-y-3">
              {shown.map((item) => (
                <article className="rounded-xl border border-white/10 bg-white/5 p-4" key={item.id}>
                  <div className="flex justify-between gap-3">
                    <b>{item.title}</b>
                    <span className="badge">{item.status}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">
                    {item.date} • {item.platform} • {item.pillar}
                  </p>
                  {item.notes ? <p className="mt-2 text-sm text-slate-300">{item.notes}</p> : null}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
