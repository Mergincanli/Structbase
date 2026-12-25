/** Lays out the small map of a sheet: which buildings share a pin, and where a town's name can stand without covering anything. */
export interface Place { x: number; y: number; name: string }
export interface Pin { x: number; y: number; name: string; list: number[]; r: number; label?: { x: number; y: number; anchor: 'start' | 'middle' | 'end' } }
export interface Frame { x: number; y: number; w: number; h: number }
type Rect = [left: number, top: number, right: number, bottom: number];

export const NAME = 16; // the size of a name, in units of about one screen pixel
const APART = 23; // pins closer than this become one
const DOT = 6, COUNT = 11.5; // half the width of a pin with one building, and with more

/** A name's width, a little on the safe side: the head typeface is narrow, and capitals are wider. */
export const widthOf = (name: string) => [...name].reduce((n, c) => n + (/[\p{Lu}mwMW]/u.test(c) ? 0.56 : 0.42), 0) * NAME + 4;
const cross = (a: Rect, b: Rect) => Math.min(a[2], b[2]) > Math.max(a[0], b[0]) && Math.min(a[3], b[3]) > Math.max(a[1], b[1]);

/** @param u how many map units one screen pixel is */
export function layOut(places: Place[], frame: Frame, u: number): Pin[] {
  // the towns with most buildings come first: they keep their place and choose where their name goes
  const towns = new Map<string, { at: Place; list: number[] }>();
  places.forEach((p, i) => {
    const key = `${p.x} ${p.y}`, town = towns.get(key);
    if (town) town.list.push(i); else towns.set(key, { at: p, list: [i] });
  });
  const pins: Pin[] = [];
  for (const { at, list } of [...towns.values()].sort((a, b) => b.list.length - a.list.length || a.list[0] - b.list[0])) {
    const near = pins.find((p) => Math.hypot(p.x - at.x, p.y - at.y) < APART * u);
    if (near) near.list.push(...list); else pins.push({ x: at.x, y: at.y, name: at.name, list: [...list], r: 0 });
  }
  for (const p of pins) { p.list.sort((a, b) => a - b); p.r = (p.list.length > 1 ? COUNT : DOT) * u; }

  const taken: Rect[] = pins.map((p) => [p.x - p.r, p.y - p.r, p.x + p.r, p.y + p.r]);
  const [left, top, right, bottom] = [frame.x + 3 * u, frame.y + 3 * u, frame.x + frame.w - 3 * u, frame.y + frame.h - 3 * u];
  for (const p of [...pins].sort((a, b) => b.list.length - a.list.length)) {
    const w = widthOf(p.name) * u, h = NAME * u, gap = p.r + 4 * u, side = p.r * 0.7 + 3 * u;
    const spots: [x: number, middle: number, anchor: 'start' | 'middle' | 'end'][] = [
      [p.x + gap, p.y, 'start'], [p.x - gap, p.y, 'end'], [p.x, p.y - p.r - h * 0.6, 'middle'], [p.x, p.y + p.r + h * 0.6, 'middle'],
      [p.x + side, p.y - side - h * 0.2, 'start'], [p.x + side, p.y + side + h * 0.2, 'start'], [p.x - side, p.y - side - h * 0.2, 'end'], [p.x - side, p.y + side + h * 0.2, 'end'],
    ];
    for (const [x, middle, anchor] of spots) {
      const from = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
      const box: Rect = [from, middle - h / 2, from + w, middle + h / 2];
      if (box[0] < left || box[1] < top || box[2] > right || box[3] > bottom || taken.some((t) => cross(t, box))) continue;
      taken.push(box);
      p.label = { x, y: middle + h * 0.33, anchor };
      break;
    }
  }
  return pins;
}
