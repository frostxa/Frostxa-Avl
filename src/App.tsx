import { useMemo, useState, type ReactNode } from 'react';
import AffiliateBuilder from './components/AffiliateBuilder';
import AutoVideoMaker from './components/AutoVideoMaker';
import CaptionGenerator from './components/CaptionGenerator';
import ContentCalendar from './components/ContentCalendar';
import ContentIdeaGenerator from './components/ContentIdeaGenerator';
import Dashboard from './components/Dashboard';
import PromptGenerator from './components/PromptGenerator';
import ScriptGenerator from './components/ScriptGenerator';
import Sidebar from './components/Sidebar';
import SwipeFile from './components/SwipeFile';
import { navigationItems, type NavItem } from './data/appConfig';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { CalendarItem } from './types';

const seedCalendar: CalendarItem[] = [
  {
    id: '1',
    title: 'Review lampu LED meja belajar',
    date: new Date().toISOString().slice(0, 10),
    platform: 'TikTok Affiliate',
    pillar: 'Review',
    status: 'ready',
    notes: 'Gunakan hook problem mata cepat lelah.'
  },
  {
    id: '2',
    title: 'Carousel tips caption jualan',
    date: new Date(Date.now() + 86_400_000).toISOString().slice(0, 10),
    platform: 'Instagram',
    pillar: 'Edukasi',
    status: 'draft',
    notes: 'Tambahkan CTA soft selling.'
  },
  {
    id: '3',
    title: 'Shorts tutorial setup creator',
    date: new Date(Date.now() + 172_800_000).toISOString().slice(0, 10),
    platform: 'YouTube Shorts',
    pillar: 'Tutorial',
    status: 'idea',
    notes: 'Format 30 detik.'
  }
];

export default function App() {
  const [active, setActive] = useState<NavItem['id']>('dashboard');
  const [calendar, setCalendar] = useLocalStorage<CalendarItem[]>('frostxa-calendar', seedCalendar);

  const pageMap: Record<NavItem['id'], ReactNode> = useMemo(
    () => ({
      dashboard: <Dashboard calendar={calendar} />,
      ideas: <ContentIdeaGenerator />,
      caption: <CaptionGenerator />,
      script: <ScriptGenerator />,
      affiliate: <AffiliateBuilder />,
      video: <AutoVideoMaker />,
      calendar: <ContentCalendar items={calendar} setItems={setCalendar} />,
      prompt: <PromptGenerator />,
      swipe: <SwipeFile />
    }),
    [calendar, setCalendar]
  );

  const activeItem = navigationItems.find((item) => item.id === active) ?? navigationItems[0];

  return (
    <div className="min-h-screen p-3 pb-28 lg:flex lg:gap-6 lg:p-4 lg:pb-4">
      <Sidebar active={active} onChange={setActive} />
      <main className="min-w-0 flex-1">
        <header className="panel mb-5 flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <p className="text-sm text-sky-200">AI Assistant untuk Content Creator</p>
            <h1 className="text-2xl font-black md:text-3xl">Frostxa Creator AI</h1>
            <p className="mt-1 text-sm text-slate-400">{activeItem.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="badge">Dark SaaS Dashboard</span>
            <span className="badge">AI Simulation</span>
            <span className="badge">localStorage</span>
            <span className="badge">Free-first Video Maker</span>
          </div>
        </header>
        {pageMap[active]}
      </main>
    </div>
  );
}
