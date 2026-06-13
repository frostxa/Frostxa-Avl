import { useEffect, useState } from 'react';
import { searchStockMedia } from '../services/stockApiService';
import type { StockMediaItem } from '../types/video';

export default function StockMediaPicker({ query }: { query: string }) {
  const [items, setItems] = useState<StockMediaItem[]>([]);
  useEffect(() => { searchStockMedia(query).then(setItems); }, [query]);
  return <div className="card"><h3 className="font-bold">Stock Footage Finder</h3><p className="mt-1 text-xs text-slate-400">Tanpa API key, aplikasi memakai dummy footage. Tambahkan VITE_PEXELS_API_KEY / VITE_PIXABAY_API_KEY nanti.</p><div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">{items.map((item) => <div key={item.id} className="overflow-hidden rounded-xl border border-white/10 bg-black/30"><img src={item.thumbnail} alt={item.title} className="h-32 w-full object-cover"/><p className="p-2 text-xs text-slate-300">{item.title}</p></div>)}</div></div>;
}
