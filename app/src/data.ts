import { useEffect, useState } from 'preact/hooks';

declare const __DATA_VERSION__: string;

export type Category = 'urban' | 'vernacular' | 'expressive' | 'industrial' | 'village';
export type KitClass = 'fits' | 'tall' | 'low' | 'hero' | 'keep' | 'open';

/** One photo on Wikimedia Commons: file name, hash folder, size, year, author, licence, odd thumb URL. */
export interface Photo { f: string; h: string; w: number; x: number; y?: number; a?: string; l?: string; t?: string }

export interface Card {
  id: string; run: number; code: string; n: string; full?: string; term?: string;
  cat: Category; iso: string[]; home: string; years?: [number, number]; eras: number[];
  conf: string; kit: KitClass; rank?: number; glance: string; sw: string[]; ph?: Photo; pins: number[];
}

export interface Region {
  key: string; kind: 'country' | 'pair' | 'zone' | 'spot'; name: string; title?: string; date?: string;
  iso?: string; isos?: string[]; own: number[]; shared?: number[]; spots?: number[]; villages?: number[];
}

export interface Run { run: number; title: string; date: string; schema: string; entries: number; examples: number; caveat: string }

export interface Index {
  runs: Run[]; categories: { key: Category; name: string }[]; eras: string[]; kit: Record<KitClass, string>;
  countries: Record<string, string>; covered: string[]; regions: Region[]; entries: Card[];
}

export type Town = [name: string, x: number, y: number, iso: string, approx?: 1];
export type Box = [number, number, number, number];
export interface MapData {
  width: number; height: number; drawn: Box; other: string; borders: string; faint: string; rivers: string; lakes: string; graticule: string;
  countries: Record<string, { d: string; box: Box; centre: [number, number]; area: number; label: [number, number]; colour: string }>;
  ribbons: Record<string, { d: string; box: Box; middle: [number, number] }>;
  zones: Record<string, { d: string; box: Box }>;
  landmarks: [id: string, x: number, y: number, size: number][];
  towns: Town[];
}

export interface Chunk { l?: string; b: string; h: string; s?: string[] }
export interface Section { tab: 'look' | 'build' | 'research'; key: string; title: string; list: Chunk[] }
export interface Swatch { c: string; n: string }
export interface CommonsPage { u: string; t?: string; f?: Photo[] }
export interface Example { n: string; a: string; w: string; h: string; m: string; g: string; t: number; ap?: 1; p: CommonsPage[]; c?: string }
export interface Detail {
  id: string; run: number; code: string; full: string; term: string; glance: string;
  where?: string; fought?: string; kind?: string; region?: string;
  sections: Section[];
  palette: { list?: Swatch[]; seasons?: { season: string; list: Swatch[] }[]; h: string };
  furniture?: { b: string[]; h: string };
  kit: { line: string; h: string };
  examples: Example[];
  sources: { u: string; l: string; n?: string }[];
  remarks: string[];
  confidence: { level: string; h: string };
  file: string;
}
/** The AI prompts of an entry, in a file of their own that loads only when the secret options ask for it. */
export interface Prompts { nano: string; concept: string; astra: string }
export interface SearchData { words: string; hits: string; examples: [entry: number, example: number, name: string, area: string][] }

export const BASE = import.meta.env.BASE_URL;
const dataUrl = (name: string) => `${BASE}data/${name}?v=${__DATA_VERSION__}`;

const asked = new Map<string, Promise<unknown>>();
const ready = new Map<string, unknown>();
/** Fetches a data file once and keeps it for the rest of the visit. A failed load may be tried again. */
export function load<T>(name: string): Promise<T> {
  let hit = asked.get(name) as Promise<T> | undefined;
  if (!hit) {
    hit = fetch(dataUrl(name)).then(async (r) => {
      if (!r.ok) throw new Error(`${name}: ${r.status}`);
      const value = (await r.json()) as T;
      ready.set(name, value);
      return value;
    });
    hit.catch(() => asked.delete(name));
    asked.set(name, hit);
  }
  return hit;
}

export const loadSearch = () => load<SearchData>('search.json');
export const loadEntry = (id: string) => load<Detail>(`entry/${id}.json`);
export const loadPrompts = (id: string) => load<Prompts>(`prompts/${id}.json`);
export const drawingUrl = (id: string) => dataUrl(`draw/${id}.svg`);

export interface Loaded<T> { data?: T; error?: boolean; retry: () => void }

/** A data file as component state. A file that is already here is returned at once, without a blank frame. */
export function useLoaded<T>(name: string): Loaded<T> {
  const [failed, setFailed] = useState<string>();
  const [, redraw] = useState(0);
  const data = ready.get(name) as T | undefined;
  const start = () => {
    let live = true;
    setFailed(undefined);
    load<T>(name).then(() => live && redraw((n) => n + 1), () => live && setFailed(name));
    return () => { live = false; };
  };
  useEffect(() => (data ? undefined : start()), [name]);
  return { data, error: failed === name, retry: start };
}
