import type { ReactNode } from 'react';
import { downloadText } from '../utils/storage';

export function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        {subtitle ? <p className="mt-1 max-w-4xl text-sm leading-6 text-slate-400">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function OutputBox({
  title,
  content,
  filename = 'frostxa-output.txt'
}: {
  title: string;
  content: string;
  filename?: string;
}) {
  const copy = async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(content);
      return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = content;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  };

  return (
    <div className="card space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold text-sky-100">{title}</h3>
        <div className="flex gap-2">
          <button className="btn-secondary" onClick={copy} type="button">
            Copy
          </button>
          <button className="btn-secondary" onClick={() => downloadText(filename, content)} type="button">
            Export .txt
          </button>
        </div>
      </div>
      <pre className="scroll-soft max-h-[520px] overflow-auto whitespace-pre-wrap rounded-xl bg-black/30 p-4 text-sm leading-6 text-slate-200">
        {content}
      </pre>
    </div>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: string | number; hint: string }) {
  return (
    <div className="card">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-black text-white">{value}</p>
      <p className="mt-2 text-xs text-sky-200">{hint}</p>
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-8 text-center">
      <p className="text-lg font-bold text-white">{title}</p>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
    </div>
  );
}
