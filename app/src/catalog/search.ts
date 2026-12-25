import type { Card, Index, SearchData } from '../data';

/** Removes accents and case, so "lodz" finds "Łódź". The build folds the word list the same way. */
export const fold = (s: string) => s
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/ł/g, 'l').replace(/ø/g, 'o').replace(/ß/g, 'ss').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/đ/g, 'd');

export const termsOf = (query: string) => fold(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean);

export interface Building { entry: number; example: number; name: string; area: string }
export interface Words { list: string[]; hits: string[]; examples: (Building & { folded: string })[] }

export function unpack(data: SearchData): Words {
  return {
    list: data.words.split(' '),
    hits: data.hits.split(' '),
    examples: data.examples.map(([entry, example, name, area]) => ({ entry, example, name, area, folded: ` ${fold(`${name} ${area}`)}` })),
  };
}

const postings = (code: string) => { let at = 0; return code.split('.').map((d, i) => (at = i ? at + parseInt(d, 36) : parseInt(d, 36))); };

const folded = new WeakMap<Index, { name: string; place: string; more: string }[]>();
function fields(index: Index) {
  let f = folded.get(index);
  if (!f) {
    const region = new Map(index.regions.map((r) => [r.key, `${r.name} ${r.title ?? ''}`]));
    const category = new Map(index.categories.map((c) => [c.key, c.name]));
    f = index.entries.map((e: Card) => ({
      name: ` ${fold(`${e.n} ${e.full ?? ''} ${e.term ?? ''} ${e.code}`)}`,
      place: ` ${fold(`${e.iso.map((i) => index.countries[i]).join(' ')} ${region.get(e.home) ?? ''}`)}`,
      more: ` ${fold(`${category.get(e.cat)} ${e.glance}`)}`,
    }));
    folded.set(index, f);
  }
  return f;
}

export interface Found { score: Map<number, number>; buildings: Building[] }

/** Every word must match somewhere. Names count most, then places and buildings, then the text. */
export function search(index: Index, words: Words | undefined, query: string): Found | null {
  const terms = termsOf(query);
  if (!terms.length) return null;
  let score: Map<number, number> | null = null;
  for (const term of terms) {
    const now = new Map<number, number>();
    const raise = (i: number, s: number) => { if (s > (now.get(i) ?? 0)) now.set(i, s); };
    const start = ` ${term}`;
    fields(index).forEach((f, i) => {
      if (f.name.includes(start)) raise(i, f.name.startsWith(start) ? 14 : 12);
      else if (term.length > 2 && f.name.includes(term)) raise(i, 7);
      if (f.place.includes(start)) raise(i, 8);
      if (f.more.includes(start)) raise(i, 4);
    });
    if (words) {
      for (const x of words.examples) if (x.folded.includes(start)) raise(x.entry, 6);
      if (term.length > 1) words.list.forEach((w, n) => {
        if (w.startsWith(term)) for (const i of postings(words.hits[n])) raise(i, w === term ? 3 : 2);
        else if (term.length > 3 && w.includes(term)) for (const i of postings(words.hits[n])) raise(i, 1);
      });
    }
    if (!score) score = now;
    else for (const [i, s] of [...score]) { const t = now.get(i); if (t) score.set(i, s + t); else score.delete(i); }
  }
  const buildings = (words?.examples ?? []).filter((x) => terms.every((t) => x.folded.includes(` ${t}`)));
  return { score: score!, buildings };
}

/** How many letters to add, drop, change or swap with a neighbour to get from one word to the other; more than `most` counts as Infinity. */
export function distance(a: string, b: string, most: number): number {
  if (Math.abs(a.length - b.length) > most) return Infinity;
  let last: number[] = [], row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const now = [i];
    for (let j = 1; j <= b.length; j++) {
      now[j] = Math.min(row[j] + 1, now[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) now[j] = Math.min(now[j], last[j - 2] + 1);
    }
    if (Math.min(...now) > most) return Infinity;
    [last, row] = [row, now];
  }
  return row[b.length] > most ? Infinity : row[b.length];
}

const spelled = new WeakMap<Words, Map<string, { word: string; n: number }>>();
/** Every word the library knows, without accents, with the way it is written and how often it occurs. Names count more than running text. */
function spellings(index: Index, words: Words) {
  let all = spelled.get(words);
  if (!all) {
    all = new Map();
    const add = (text: string, n: number) => {
      for (const word of text.split(/[^\p{L}\p{M}\p{N}]+/u)) {
        const key = fold(word), known = all!.get(key);
        if (key.length < 4) continue;
        if (known) known.n += n; else all!.set(key, { word, n });
      }
    };
    for (const country of Object.values(index.countries)) add(country, 50);
    for (const x of words.examples) add(`${x.name} ${x.area}`, 5);
    for (const e of index.entries) add(`${e.n} ${e.term ?? ''}`, 5);
    words.list.forEach((w, i) => add(w, words.hits[i].split('.').length));
    spelled.set(words, all);
  }
  return all;
}

/** For a search that found nothing: the same words with the unknown ones put right, if that does find something. */
export function didYouMean(index: Index, words: Words, query: string): string | null {
  const all = spellings(index, words);
  let changed = false;
  const better = query.trim().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean).map((typed) => {
    const term = fold(typed);
    if (term.length < 4 || search(index, words, term)?.score.size) return typed;
    const most = term.length < 7 ? 1 : 2;
    let best: { word: string; n: number } | undefined, least = Infinity;
    for (const [key, known] of all) {
      const d = distance(term, key, most) + (key[0] === term[0] ? 0 : 0.5); // the first letter is seldom wrong
      if (d < least || (d === least && d < Infinity && known.n > best!.n)) { best = known; least = d; }
    }
    if (!best) return typed;
    changed = true;
    return best.word;
  }).join(' ');
  return changed && search(index, words, better)?.score.size ? better : null;
}
