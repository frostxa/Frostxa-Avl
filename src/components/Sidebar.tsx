import { navigationItems, type NavItem } from '../data/appConfig';

export default function Sidebar({
  active,
  onChange
}: {
  active: NavItem['id'];
  onChange: (id: NavItem['id']) => void;
}) {
  return (
    <aside className="panel fixed inset-x-3 bottom-3 z-30 flex gap-2 overflow-x-auto p-2 lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:w-80 lg:flex-col lg:overflow-visible lg:p-5">
      <div className="hidden lg:block">
        <div className="text-2xl font-black tracking-tight">❄️ Frostxa</div>
        <p className="mt-1 text-xs text-slate-400">Creator AI Studio • Free-first MVP</p>
      </div>

      <nav className="flex gap-2 lg:mt-6 lg:flex-col">
        {navigationItems.map((item) => {
          const selected = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`group whitespace-nowrap rounded-xl px-4 py-3 text-left text-sm font-semibold transition lg:whitespace-normal ${
                selected
                  ? 'bg-gradient-to-r from-frost-neon to-frost-purple text-white shadow-neon'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <span className="mr-2">{item.icon}</span>
              {item.label}
              <span className={`mt-1 hidden text-xs font-normal lg:block ${selected ? 'text-white/80' : 'text-slate-500'}`}>
                {item.description}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto hidden rounded-2xl border border-frost-neon/20 bg-frost-neon/10 p-4 text-xs leading-5 text-sky-100 lg:block">
        <b>Mode aktif:</b> AI Simulation lokal. Semua fitur inti tetap jalan tanpa API berbayar, lalu siap di-upgrade ke
        OpenAI/Claude/Gemini/Ollama, Pexels/Pixabay, edge-tts, dan FFmpeg produksi.
      </div>
    </aside>
  );
}
