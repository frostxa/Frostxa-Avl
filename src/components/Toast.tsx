export type ToastState = {
  message: string;
  tone?: 'success' | 'warning' | 'error';
};

export default function Toast({ toast }: { toast?: ToastState }) {
  if (!toast) return null;

  const toneClass = {
    success: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-100',
    warning: 'border-amber-400/30 bg-amber-400/10 text-amber-100',
    error: 'border-rose-400/30 bg-rose-400/10 text-rose-100'
  }[toast.tone ?? 'success'];

  return (
    <div className={`fixed right-4 top-4 z-50 rounded-2xl border px-4 py-3 text-sm shadow-2xl backdrop-blur ${toneClass}`}>
      {toast.message}
    </div>
  );
}
