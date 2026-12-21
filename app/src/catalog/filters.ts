import type { Card, Index } from '../data';

export const GROUPS = ['cat', 'era', 'place', 'kit', 'run', 'conf', 'pick'] as const;
export type Group = (typeof GROUPS)[number];
export type Filters = Record<Group, string[]>;
export type Sort = '' | 'pick' | 'old' | 'name';

export const none = (): Filters => ({ cat: [], era: [], place: [], kit: [], run: [], conf: [], pick: [] });

export interface Query { q: string; sort: Sort; on: Filters }

export function readQuery(text: string): Query {
  const p = new URLSearchParams(text);
  const on = none();
  for (const g of GROUPS) on[g] = (p.get(g) ?? '').split(',').filter(Boolean);
  const sort = p.get('sort') ?? '';
  return { q: p.get('q') ?? '', sort: ['pick', 'old', 'name'].includes(sort) ? (sort as Sort) : '', on };
}

export function writeQuery({ q, sort, on }: Query): string {
  const p = new URLSearchParams();
  if (q.trim()) p.set('q', q);
  for (const g of GROUPS) if (on[g].length) p.set(g, on[g].join(','));
  if (sort) p.set('sort', sort);
  const s = p.toString().replace(/%2C/g, ',');
  return s ? `?${s}` : '';
}

const regionSets = new WeakMap<Index, Map<string, Set<number>>>();
function regionSet(index: Index, key: string): Set<number> | undefined {
  let m = regionSets.get(index);
  if (!m) { m = new Map(index.regions.map((r) => [r.key, new Set([...r.own, ...(r.shared ?? []), ...(r.spots ?? []), ...(r.villages ?? [])])])); regionSets.set(index, m); }
  return m.get(key);
}

const TESTS: Record<Group, (e: Card, i: number, value: string, index: Index) => boolean> = {
  cat: (e, _, v) => e.cat === v,
  era: (e, _, v) => e.eras.includes(Number(v)),
  place: (e, i, v, index) => e.iso.includes(v.toUpperCase()) || !!regionSet(index, v)?.has(i),
  kit: (e, _, v) => e.kit === v,
  run: (e, _, v) => e.run === Number(v),
  conf: (e, _, v) => e.conf.toLowerCase() === v,
  pick: (e) => !!e.rank,
};

/** Choices in one group widen the result; choices in different groups narrow it. */
export const passes = (e: Card, i: number, on: Filters, index: Index, except?: Group) =>
  GROUPS.every((g) => g === except || !on[g].length || on[g].some((v) => TESTS[g](e, i, v, index)));

/** How many entries a choice would show, given every other group. */
export function countFor(group: Group, value: string, index: Index, on: Filters, allowed: (i: number) => boolean): number {
  return index.entries.reduce((n, e, i) => n + (allowed(i) && passes(e, i, on, index, group) && TESTS[group](e, i, value, index) ? 1 : 0), 0);
}
