export async function searchStockMediaServer(query: string) {
  return Array.from({ length: 5 }, (_, i) => ({ id: `${query}-${i}`, title: `Dummy stock ${query} ${i + 1}`, url: `https://picsum.photos/seed/${encodeURIComponent(query + i)}/1080/1920` }));
}
