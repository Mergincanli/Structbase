// The map file holds every stretch of line once (scripts/lib/arcs.mjs) and the browser puts the shapes together again
// (src/atlas/shapes.ts). Nothing may change on the way, and no line may be drawn that was not there.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { before, describe, test } from 'node:test';
import { lines, share } from '../../scripts/lib/arcs.mjs';
import { unfold } from '../../src/atlas/shapes.ts';
import { gather } from '../../src/atlas/groups.ts';
import { layOut, NAME, widthOf } from '../../src/entry/locator.ts';
import { spread } from '../../src/atlas/spread.ts';
import { CELL, COLUMNS, GAP, spot, TALL } from '../../src/atlas/sprite.ts';
import { build } from './helpers.mjs';

/** Every step of a path as "from to", the same whichever way it is drawn. */
const steps = (d) => lines(d).flatMap((line) => line.slice(1).map((p, i) => [String(line[i]), String(p)].sort().join(' '))).filter((s) => new Set(s.split(' ')).size > 1).sort();
const drawn = (paths) => paths.flatMap(steps).sort();

test('shapes come out of the map file as they went in', () => {
  // two countries side by side: they share x = 10 from y = 0 to y = 10; an island lies in the sea; a foreign coast touches nothing
  const west = 'M0 0l10 0 0 5 0 5-10 0z', east = 'M10 0l10 0 0 10-10 0 0-5zM30 30l2.5 0 0 2z', border = 'M10 0l0 5 0 5', foreign = 'M50 0l5 0 0 5z';
  const sent = JSON.parse(JSON.stringify(share({ countries: { A: { d: west, box: [0, 0, 10, 10] }, B: { d: east } }, borders: border, ribbons: { 'a-b': { d: border, middle: [10, 5] } }, other: foreign, rivers: 'M1 1l1 1', graticule: 'M0 0l0 60', faint: 'M0 20l3 0 0 4' })));
  assert.equal(sent.countries.A.d, undefined, 'the file holds no outline twice');
  const map = unfold(sent);
  assert.deepEqual(steps(map.countries.A.d), steps(west));
  assert.deepEqual(steps(map.countries.B.d), steps(east));
  assert.deepEqual(map.countries.A.box, [0, 0, 10, 10]);
  assert.deepEqual(steps(map.ribbons['a-b'].d), steps(border));
  assert.deepEqual(drawn(map.borders), steps(border));
  assert.deepEqual(drawn(map.shores), [...steps(west), ...steps(east), ...steps(foreign)].filter((s) => !steps(border).includes(s)).sort(), 'the coast is every edge but the shared one');
  assert.deepEqual(drawn(map.rivers), steps('M1 1l1 1'));
  assert.deepEqual(map.faint.map(([d, from]) => [steps(d), from]), [[steps('M0 20l3 0 0 4'), 0]]);
});

describe('the real map', () => {
  let map, landmarks, site;
  before(() => { site = build(); map = unfold(site.read('map.json')); landmarks = map.landmarks; });

  test('draws an edge as a shore if one piece of land has it, and never if two have it', () => {
    const edges = new Map();
    const rings = Object.values(map.countries).flatMap((c) => c.d.split('M').slice(1).map((ring) => `M${ring}`));
    for (const ring of rings) for (const s of new Set(steps(ring))) edges.set(s, (edges.get(s) ?? 0) + 1);
    const shores = new Set(drawn(map.shores)), foreign = new Set(steps(map.other));
    assert.ok(edges.size > 5000);
    assert.deepEqual([...edges].filter(([s, n]) => (n === 1) !== shores.has(s) && !foreign.has(s)).slice(0, 5), []);
  });

  test('keeps its lines in short pieces, or a slow computer pays for whole coasts', () => {
    const longest = Math.max(...[...map.shores, ...map.borders, ...map.rivers].map((d) => d.length));
    assert.ok(longest < 20_000, `one path of ${longest} characters`);
  });

  test('the small map of every sheet keeps its pins and names apart, and loses no building', () => {
    let named = 0, all = 0;
    for (const { id } of site.index.entries) {
      const { examples } = site.read(`entry/${id}.json`);
      const places = examples.map((e) => ({ name: site.map.towns[e.t][0], x: site.map.towns[e.t][1], y: site.map.towns[e.t][2] }));
      const [xs, ys] = [places.map((p) => p.x), places.map((p) => p.y)];
      const w = Math.max(150, Math.max(...xs) - Math.min(...xs) + 92, (Math.max(...ys) - Math.min(...ys) + 92) * 4 / 3), h = w * 0.75, u = w / 420;
      const pins = layOut(places, { x: (Math.max(...xs) + Math.min(...xs) - w) / 2, y: (Math.max(...ys) + Math.min(...ys) - h) / 2, w, h }, u);
      assert.deepEqual(pins.flatMap((p) => p.list).sort((a, b) => a - b), examples.map((_, i) => i), id);
      const names = pins.flatMap((p) => {
        const wide = widthOf(p.name) * u, from = p.label && (p.label.anchor === 'start' ? p.label.x : p.label.anchor === 'end' ? p.label.x - wide : p.label.x - wide / 2);
        return p.label ? [[from, p.label.y - NAME * u * 0.83, from + wide, p.label.y + NAME * u * 0.17]] : [];
      });
      pins.forEach((p, i) => pins.slice(0, i).forEach((q) => assert.ok(Math.hypot(p.x - q.x, p.y - q.y) >= p.r + q.r - 0.01, `${id}: two pins overlap`)));
      const hits = names.flatMap((a, i) => names.slice(0, i).filter((b) => Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > 0.01 && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > 0.01));
      assert.equal(hits.length, 0, id);
      assert.ok(names.length, `${id}: no town has a name`);
      named += names.length; all += pins.length;
    }
    assert.ok(named / all > 0.9, `${named} of ${all} pins have a name`);
  });

  test('has a place for every small building on their one picture', () => {
    assert.ok(landmarks.length > 0);
    for (const [id, , , , tall] of landmarks) assert.ok(tall > 0 && tall <= TALL, `${id} is ${tall} times as tall as wide: raise TALL in src/atlas/sprite.ts`);
    const places = landmarks.map((_, i) => spot(i));
    assert.equal(new Set(places.map(({ x, y }) => `${x} ${y}`)).size, landmarks.length);
    assert.ok(places.every(({ x }) => x + CELL + GAP <= COLUMNS * (CELL + 2 * GAP)));
  });
});

describe('marks that would cover each other', () => {
  const stand = (marks) => { const by = spread(marks); return marks.map((m, i) => ({ ...m, x: m.x + by[i][0], y: m.y + by[i][1] })); };
  const covered = (marks) => marks.flatMap((a, i) => marks.slice(0, i).filter((b) => (a.w + b.w) / 2 - Math.abs(a.x - b.x) > 2 && (a.h + b.h) / 2 - Math.abs(a.y - b.y) > 2)).length;
  const middle = (marks, side) => marks.reduce((s, m) => s + m[side], 0) / marks.length;

  test('stand around the town they share, as a group and not as a tower', () => {
    for (let n = 2; n <= 14; n++) {
      const group = stand(Array.from({ length: n }, () => ({ x: 400, y: 300, w: 73, h: 66, town: 1 })));
      const span = (side, size) => Math.max(...group.map((m) => m[side])) - Math.min(...group.map((m) => m[side])) + group[0][size];
      assert.equal(covered(group), 0, `${n} marks cover each other`);
      assert.ok(Math.abs(middle(group, 'x') - 400) < 3 && Math.abs(middle(group, 'y') - 300) < 3, `${n} marks stand beside their town`);
      if (n > 3) assert.ok(Math.max(span('x', 'w') / span('y', 'h'), span('y', 'h') / span('x', 'w')) < 2, `${n} marks measure ${span('x', 'w')} by ${span('y', 'h')}`);
    }
  });

  test('make room for a neighbour, and leave alone what is free', () => {
    const [free, ...rest] = stand([{ x: 900, y: 90, w: 73, h: 66, town: 1 }, ...Array.from({ length: 7 }, () => ({ x: 400, y: 300, w: 73, h: 66, town: 2 })), { x: 430, y: 320, w: 47, h: 42, town: 3 }]);
    assert.equal(covered(rest), 0);
    assert.ok(Math.hypot(free.x - 900, free.y - 90) < 2);
  });
});

test('a crowded phone map gathers what would overlap and keeps every building once', () => {
  const marks = [[10, 10], [20, 12], [30, 40], [300, 300], [330, 300], [600, 20]].map(([x, y]) => ({ x, y }));
  assert.deepEqual(gather(marks, 44).map((g) => g.list).sort((a, b) => a[0] - b[0]), [[0, 1, 2], [3, 4], [5]]);
  const many = Array.from({ length: 45 }, (_, i) => ({ x: (i * 37) % 150, y: (i * 53) % 150 })), groups = gather(many, 44);
  assert.deepEqual(groups.flatMap((g) => g.list).sort((a, b) => a - b), many.map((_, i) => i));
  groups.forEach((a, i) => groups.slice(0, i).forEach((b) => assert.ok(Math.abs(a.x - b.x) >= 44 || Math.abs(a.y - b.y) >= 44)));
});

test('the page asks for the size of that picture that the map will use', () => {
  const code = readFileSync(new URL('../../src/atlas/sprite.ts', import.meta.url), 'utf8');
  const [, asked] = /ENOUGH = '(.+)';/.exec(code), [, used] = /enough = \(\) => (.+);/.exec(code);
  assert.equal(asked, used);
});
