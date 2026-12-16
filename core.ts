export type Caption = { sequence: number; time: number; text: string };
export function appendCaption(items: Caption[], next: Caption, limit=100): Caption[] {
  if(limit<1) throw new RangeError('Limit must be positive');
  if(items.some(c=>c.sequence===next.sequence)) return items;
  return [...items,next].slice(-limit);
}
export function filterCaptions(items: Caption[], query: string): Caption[] {
  const q=query.trim().toLocaleLowerCase();return items.filter(c=>c.text.toLocaleLowerCase().includes(q));
}

