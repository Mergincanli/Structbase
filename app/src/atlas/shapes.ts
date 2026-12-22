// Turns the map file into SVG paths. A browser draws a map in tiles, and for every tile it works through each line that
// touches it, from end to end. One path for all coasts of Europe is therefore slow, however small the tile. So the lines are
// cut into short pieces and gathered in squares: a tile then only meets the pieces around it. The picture stays the same.
import type { MapData, MapFile } from '../data';

type Line = number[]; // x, y, x, y, in tenths of a map unit
const MOST = 48; // points in one piece

const tenth = (v: number) => { const t = String(v / 10); return t.startsWith('0.') ? t.slice(1) : t.startsWith('-0.') ? `-${t.slice(2)}` : t; };
function pathOf(line: Line, closed = false): string {
  let d = `M${tenth(line[0])} ${tenth(line[1])}l`;
  for (let i = 2, end = line.length - (closed ? 2 : 0); i < end; i += 2) d += `${tenth(line[i] - line[i - 2])} ${tenth(line[i + 1] - line[i - 1])} `;
  return closed ? `${d}z` : d;
}

/** Reads a path as scripts/lib/map.mjs writes it. */
function linesOf(d: string): Line[] {
  return d.split('M').slice(1).map((part) => {
    const line = steps(part.match(/-?(?:\d+\.?\d*|\.\d+)/g)!.map((v) => Math.round(Number(v) * 10)));
    if (part.endsWith('z')) line.push(line[0], line[1]);
    return line;
  });
}
function steps(n: number[]): Line { for (let i = 2; i < n.length; i++) n[i] += n[i - 2]; return n; }

/** Cuts lines into pieces, each with its distance from the start of its line. */
function* pieces(lines: Line[], size: number): Generator<{ line: Line; from: number; x: number; y: number }> {
  for (const line of lines) {
    let start = 0, from = 0, length = 0, x0 = line[0], x1 = x0, y0 = line[1], y1 = y0;
    for (let i = 2; i < line.length; i += 2) {
      const x = line[i], y = line[i + 1];
      length += Math.hypot(x - line[i - 2], y - line[i - 1]);
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      if (i + 2 < line.length && i - start < 2 * MOST && Math.max(x1 - x0, y1 - y0) < size) continue;
      yield { line: line.slice(start, i + 2), from: from / 10, x: (x0 + x1) / 2, y: (y0 + y1) / 2 };
      start = i; from = length; x0 = x1 = x; y0 = y1 = y;
    }
  }
}

/** `size` in tenths, like the lines. */
function squares(lines: Line[], size = 1500): string[] {
  const at = new Map<string, string>();
  for (const { line, x, y } of pieces(lines, size)) { const key = `${Math.floor(x / size)} ${Math.floor(y / size)}`; at.set(key, (at.get(key) ?? '') + pathOf(line)); }
  return [...at.values()];
}

export function unfold({ arcs: written, borders, countries, ribbons, ...file }: MapFile): MapData {
  const arcs = written.map((a) => steps(a.match(/-?\d+/g)!.map(Number))), used = new Uint8Array(arcs.length);
  /** Joins arcs into one line; a negative number is an arc backwards. */
  const join = (list: number[]): Line => {
    const line: Line = [];
    for (const n of list) {
      const arc = arcs[n < 0 ? ~n : n];
      if (line.length) line.length -= 2; // the next arc starts where this one ends
      if (n >= 0) for (const v of arc) line.push(v); else for (let i = arc.length - 2; i >= 0; i -= 2) line.push(arc[i], arc[i + 1]);
    }
    return line;
  };
  for (const c of Object.values(countries)) for (const n of c.arcs.flat()) used[n < 0 ? ~n : n]++;
  const swap = <T extends { arcs: number[][] }>(list: Record<string, T>, closed: boolean) =>
    Object.fromEntries(Object.entries(list).map(([key, { arcs: parts, ...more }]) => [key, { ...more, d: parts.map((p) => pathOf(join(p), closed)).join('') }])) as unknown as Record<string, Omit<T, 'arcs'> & { d: string }>;
  return {
    ...file, countries: swap(countries, true), ribbons: swap(ribbons, false),
    shores: squares([...linesOf(file.other), ...arcs.filter((_, i) => used[i] === 1)]), // what only one country has: the rest lies under both neighbours
    borders: squares(borders.map(join)), rivers: squares(linesOf(file.rivers)), graticule: squares(linesOf(file.graticule), 5000),
    faint: [...pieces(linesOf(file.faint), 3000)].map(({ line, from }) => [pathOf(line), from]),
  };
}
