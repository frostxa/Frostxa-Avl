import type { StockMediaItem } from '../types/video';

export async function searchStockMedia(query: string): Promise<StockMediaItem[]> {
  const pexels = import.meta.env.VITE_PEXELS_API_KEY;
  const pixabay = import.meta.env.VITE_PIXABAY_API_KEY;
  if (!pexels && !pixabay) return dummyStock(query);
  return dummyStock(query).map((item) => ({ ...item, title: `${item.title} (adapter siap API)` }));
}

export function dummyStock(query: string): StockMediaItem[] {
  return Array.from({ length: 6 }, (_, i) => ({
    id: `${query}-${i}`,
    type: i % 2 ? 'image' : 'video',
    thumbnail: `https://picsum.photos/seed/${encodeURIComponent(query + i)}/360/640`,
    url: `https://picsum.photos/seed/${encodeURIComponent(query + i)}/1080/1920`,
    source: 'dummy',
    title: `Dummy footage: ${query} #${i + 1}`
  }));
}
