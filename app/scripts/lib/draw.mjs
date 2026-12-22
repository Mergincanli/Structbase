// Draws a small isometric building in ink and flat colour from a one-line description, in the spirit
// of the project's kit sheets: dark-brown outlines, muted cel shading, a patch of ground to stand on.
//
//   "row n=3 s=4 w=5.4 roof=neck wall=brick top=tile; water y=12 d=5"     three canal houses
//   "house w=12 d=7 s=1 roof=thatch wall=white; tree x=15 y=4"             a thatched cottage
//
// Every ";" starts another object. Sizes are metres: x runs to the lower right, y to the lower left,
// z up. The order does not matter, because the objects are solids and are sorted in space. The words
// are explained in draw/README.md. The drawings show a type of building, not a survey of one.
import { Scene, project } from './draw/solid.mjs';
import { Paper, paintFaces, seeded, paint } from './draw/pen.mjs';
import { OBJECTS, GROUND, patch, ground } from './draw/props.mjs';

export function parse(spec) {
  return spec.split(';').map((part) => part.trim()).filter(Boolean).map((part) => {
    const [name, ...words] = part.split(/\s+/);
    if (!OBJECTS[name] && !GROUND.has(name)) throw new Error(`Unknown object "${name}" in "${spec}"`);
    return { name, options: Object.fromEntries(words.map((w) => { const i = w.indexOf('='); return i < 0 ? [w, true] : [w.slice(0, i), w.slice(i + 1)]; })) };
  });
}

/** Builds the solids of a description, without drawing them yet. */
export function build(spec, seed = spec) {
  const rand = seeded(seed), scene = new Scene(), t = { scene, rand, foot: [], casts: [], spots: [], kerbs: [], lay: [], soil: 'earth' };
  t.feet = (x0, y0, x1, y1, z, top, hidden) => {
    if (z < 0.6 && !hidden) t.foot.push([x0, y0, x1, y1, z <= 0 && x1 - x0 > 2.6 && y1 - y0 > 2.6]);
    const h = Math.min(7, top * 0.42), low = Math.min(7, Math.max(0, z) * 0.42), go = (x, y, k) => [x + 0.42 * k, y - 0.86 * k];
    if (!hidden && top > 0) t.casts.push([[x0, y0], [x1, y0], [x1, y1], [x0, y1]].flatMap(([x, y]) => [go(x, y, low), go(x, y, h)]));
  };
  t.spot = (x, y, r, k) => { t.foot.push([x - 0.6, y - 0.6, x + 0.6, y + 0.6, false]); t.spots.push([x, y, r, k]); };
  const objects = parse(spec);
  if (objects.some((o) => o.name === 'row' || Number(o.options.s) > 2)) t.soil = 'town';
  objects.forEach(({ name, options }, part) => {
    if (GROUND.has(name)) { t.lay.push({ name, options }); return; }
    const f = scene.faces.length, s = scene.stands.length;
    OBJECTS[name](t, options);
    for (const g of [...scene.faces.slice(f), ...scene.stands.slice(s)]) g.part = part;
    if (options.hung) for (const g of scene.stands.slice(s)) g.hung = true;
  });
  return t;
}

/**
 * Finds the objects of a description that hang in the air. Everything must stand on the ground, on
 * something else, or between two things that hold it, unless it says `hung`.
 */
export function floating(spec, seed = spec) {
  const { faces, stands } = build(spec, seed).scene, out = [];
  const tops = faces.filter((f) => !f.loose && !f.sheet && f.n[2] > 0.05).map((f) => ({ part: f.part, p: f.p, n: f.n }));
  for (const s of stands) if (/^(lattice|net|gallery)$/.test(s.name)) tops.push({ part: s.part, n: [0, 0, 1], p: [[s.x0, s.y0, s.top], [s.x1, s.y0, s.top], [s.x1, s.y1, s.top], [s.x0, s.y1, s.top]] });
  const over = (f, x, y) => { let c = false; for (let i = 0, j = f.p.length - 1; i < f.p.length; j = i++) { const [a, b] = f.p[i], [d, e] = f.p[j]; if ((b > y) !== (e > y) && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
  const height = (f, x, y) => f.p[0][2] - (f.n[0] * (x - f.p[0][0]) + f.n[1] * (y - f.p[0][1])) / f.n[2];
  for (const a of stands) {
    if (a.z <= 0.35 || a.hung || /roof$|^oriel$|^upper floors$/.test(a.name)) continue; // these last are part of a house
    const others = tops.filter((f) => f.part !== a.part), held = []; let gap = 0;
    for (const u of [0.08, 0.5, 0.92]) for (const v of [0.08, 0.5, 0.92]) {
      const x = a.x0 + (a.x1 - a.x0) * u, y = a.y0 + (a.y1 - a.y0) * v, under = Math.max(0, ...others.filter((f) => over(f, x, y)).map((f) => height(f, x, y)));
      held.push(under >= a.z - 0.35); if (!held.at(-1)) gap = Math.max(gap, a.z - under);
    }
    const beside = (x, y) => stands.some((b) => b.part !== a.part && b.x0 < x && b.x1 > x && b.y0 < y && b.y1 > y && b.z < a.z + 0.5 && b.top > a.z + 0.5), mx = (a.x0 + a.x1) / 2, my = (a.y0 + a.y1) / 2;
    const bridge = (beside(a.x0 - 0.3, my) && beside(a.x1 + 0.3, my)) || (beside(mx, a.y0 - 0.3) && beside(mx, a.y1 + 0.3));
    const ends = (i, j) => i.some((k) => held[k]) && j.some((k) => held[k]); // a beam on two supports
    if (!held[4] && !ends([0, 1, 2], [6, 7, 8]) && !ends([0, 3, 6], [2, 5, 8]) && !bridge) out.push({ name: a.name, z: a.z, gap });
  }
  return out;
}

/** Finds what is painted over something that stands in front of it, by looking through the paint at sampled points. */
export function covered(spec, seed = spec) {
  const list = build(spec, seed).scene.sorted(), out = new Map();
  const inside = (p, [x, y]) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [d, e] = p[j]; if ((b > y) !== (e > y) && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
  const flat = list.flatMap((f, i) => (f.loose ? [] : [{ f, i, seen: f.p.map(project), lean: f.n[0] + f.n[1] + f.n[2] }]));
  list.forEach((a, i) => {
    const points = a.loose ? [0.1, 0.35, 0.6, 0.85].map((u) => a.stem[0].map((v, x) => v + (a.stem[1][x] - v) * u)) : [[0, 1, 2].map((x) => a.p.reduce((n, q) => n + q[x], 0) / a.p.length)];
    for (const q of points) for (const { f, i: at, seen, lean } of flat) {
      if (at === i || f.id === a.id || !inside(seen, project(q))) continue;
      const ahead = (f.k - f.n[0] * q[0] - f.n[1] * q[1] - f.n[2] * q[2]) / lean; // how far the face lies in front of the point
      if ((ahead < -0.12 && at > i) || (ahead > 0.12 && at < i)) out.set(`${a.part}/${f.part}`, { parts: [a.part, f.part], by: Math.abs(ahead) });
    }
  });
  return [...out.values()];
}

/** @returns an SVG document for one description. The same text and seed always give the same drawing. */
export function draw(spec, seed = spec) {
  const t = build(spec, seed), rand = seeded(`${seed}~`), p = patch(t, rand);
  const box = [Infinity, Infinity, -Infinity, -Infinity], meet = ([x, y]) => { box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y); };
  for (const f of t.scene.faces) for (const q of f.p) meet(project(q));
  p.line.forEach(meet);
  const unit = Math.max(box[2] - box[0], (box[3] - box[1]) * 0.92) / 34, pad = 0.5 * unit;
  t.scene.seams();
  const paper = new Paper(rand, unit), soil = new Paper(rand, unit);
  soil.waves = paper.waves;
  const edge = paper.soft(p.line.map((q) => paper.hand(q)));
  ground(soil, t, p);
  paintFaces(paper, t.scene.sorted(), box);
  const view = [box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad], tall = (view[3] - view[1]) / 1.22 - (view[2] - view[0]);
  if (tall > 0) { view[0] -= tall / 2; view[2] += tall / 2; } // slim towers keep their distance on the map
  return paper.svg(view, `<clipPath id="g"><path d="${edge}"/></clipPath><path d="${edge}" fill="${paint(SOILS[p.soil] ?? p.soil)}"/><g clip-path="url(#g)">${soil.marks()}</g>`);
}

const SOILS = { town: 'setts', earth: 'earth', sand: 'sand', grass: 'grass', snow: 'snow', stone: 'paving', dock: 'greystone' };
