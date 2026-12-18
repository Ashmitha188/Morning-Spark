import quotesData from '../data/quotes.json';

export type Quote = { id: string; category: string; text: string };
export const QUOTES: Quote[] = quotesData as Quote[];
const BY_ID = new Map(QUOTES.map((q) => [q.id, q]));

export const getQuote = (id: string): Quote | undefined => BY_ID.get(id);

/**
 * Picks `count` quotes that have not been used in the current cycle.
 * `used` holds every id already used in this cycle (including ones still pending).
 * When the unused pool runs out, a new cycle starts: used is reset to `pending`
 * (quotes already scheduled but not yet delivered) so nothing repeats back to back.
 */
export function pickQuotes(count: number, used: string[], pending: string[]): { ids: string[]; used: string[] } {
  let usedSet = new Set(used);
  const picked: string[] = [];
  for (let i = 0; i < count; i++) {
    let pool = QUOTES.filter((q) => !usedSet.has(q.id));
    if (pool.length === 0) {
      usedSet = new Set([...pending, ...picked]);
      pool = QUOTES.filter((q) => !usedSet.has(q.id));
      if (pool.length === 0) break;
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    usedSet.add(chosen.id);
    picked.push(chosen.id);
  }
  return { ids: picked, used: Array.from(usedSet) };
}
