/** On a phone a country is too small for all its buildings. Those that would cover each other share one marker with a number. */
export interface Group { x: number; y: number; list: number[] }

/**
 * Chooses markers that do not cover each other, the loneliest first because that leaves room for most, and gives every other mark to the nearest one.
 * A mark that covers nothing stays alone. Positions and the size of a marker are in screen pixels.
 */
export function gather(marks: { x: number; y: number }[], size: number): Group[] {
  const covers = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.abs(a.x - b.x) < size && Math.abs(a.y - b.y) < size;
  const busy = marks.map((m) => marks.filter((o) => covers(m, o)).length);
  const groups: (Group & { at: number })[] = [];
  for (const at of marks.map((_, i) => i).sort((a, b) => busy[a] - busy[b] || a - b)) {
    if (!groups.some((g) => covers(g, marks[at]))) groups.push({ x: marks[at].x, y: marks[at].y, list: [], at });
  }
  marks.forEach((m, i) => {
    const far = (g: Group) => Math.hypot(g.x - m.x, g.y - m.y);
    groups.reduce((best, g) => (far(g) < far(best) ? g : best)).list.push(i);
  });
  return groups.map(({ x, y, list }) => ({ x, y, list }));
}
