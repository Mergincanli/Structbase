/** `weight` says how firmly a mark holds its place against the others; 1 when left out. Marks of one `town` stand in a group around it. */
export interface Mark { x: number; y: number; w: number; h: number; weight?: number; town?: number }
type Point = [number, number];

/** The middles that a group in a brick wall can have: a brick, the seam between two, and the spot where three meet. */
const MIDDLES: Point[] = [[0, 0], [0.5, 0], [0.25, 0.5], [0.5, 1 / 3], [0.5, 0.5], [0, 0.5]];

/** The roundest group of `n` bricks of w by h, the innermost brick first, around 0, 0. */
function wall(n: number, w: number, h: number): Point[] {
  const reach = Math.ceil(Math.sqrt(n)) + 1, bricks: Point[] = [];
  for (let row = -reach; row <= reach; row++) for (let col = -reach; col <= reach; col++) bricks.push([(col + (row % 2 ? 0.5 : 0)) * w, row * h]);
  let best: Point[] = [], least = Infinity;
  for (const [mx, my] of MIDDLES) {
    const far = ([x, y]: Point) => Math.hypot(x - mx * w, y - my * h);
    const group = [...bricks].sort((a, b) => far(a) - far(b)).slice(0, n);
    const cx = group.reduce((s, p) => s + p[0], 0) / n, cy = group.reduce((s, p) => s + p[1], 0) / n;
    const size = group.reduce((s, [x, y]) => s + (x - cx) ** 2 + (y - cy) ** 2, 0);
    if (size < least - 0.01) { least = size; best = group.map(([x, y]) => [x - cx, y - cy]); }
  }
  return best;
}

/** Where each mark would like to stand: at its own place, and those of one town in a group around it. */
function homes(marks: Mark[]): { x: number; y: number }[] {
  const at = marks.map(({ x, y }) => ({ x, y })), towns = new Map<number, number[]>();
  marks.forEach(({ town }, i) => { if (town !== undefined) towns.set(town, [...towns.get(town) ?? [], i]); });
  for (const group of towns.values()) {
    const wide = Math.max(...group.map((i) => marks[i].w)), high = Math.max(...group.map((i) => marks[i].h));
    wall(group.length, wide, high).forEach(([dx, dy], n) => { const spot = at[group[n]]; spot.x += dx; spot.y += dy; });
  }
  return at;
}

/** Nudges marks apart so none covers another. Positions are in screen pixels; returns the offsets. */
export function spread(marks: Mark[], pull = 0.06, rounds = 260): Point[] {
  const home = homes(marks);
  const at = home.map(({ x, y }, i) => ({ x: x + Math.cos(i * 2.4) * 0.5, y: y + Math.sin(i * 2.4) * 0.5 }));
  for (let r = 0; r < rounds; r++) {
    let still = true;
    for (let i = 0; i < marks.length; i++) for (let j = i + 1; j < marks.length; j++) {
      const a = marks[i], b = marks[j];
      const dx = at[j].x - at[i].x, dy = at[j].y - at[i].y;
      const ox = (a.w + b.w) / 2 - Math.abs(dx), oy = (a.h + b.h) / 2 - Math.abs(dy);
      if (ox <= 0 || oy <= 0) continue;
      still = false;
      const share = (b.weight ?? 1) / ((a.weight ?? 1) + (b.weight ?? 1));
      // push along the axis that needs the shorter move
      const [px, py] = ox < oy ? [(dx < 0 ? -1 : 1) * ox, 0] : [0, (dy < 0 ? -1 : 1) * oy];
      at[i].x -= px * share; at[i].y -= py * share;
      at[j].x += px * (1 - share); at[j].y += py * (1 - share);
    }
    if (still) break;
    if (r < rounds * 0.6) home.forEach((h, i) => { at[i].x += (h.x - at[i].x) * pull; at[i].y += (h.y - at[i].y) * pull; });
  }
  return marks.map((m, i) => [Math.round(at[i].x - m.x), Math.round(at[i].y - m.y)]);
}
