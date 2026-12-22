// A new run folder must light up by itself: new country, new styles, new border, a village in a new schema row.
import assert from 'node:assert/strict';
import { cpSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { withoutHidden } from '../../scripts/lib/hidden.mjs';
import { LIBRARY, readRuns } from '../../scripts/lib/library.mjs';
import { build } from './helpers.mjs';

const cell = (v) => `"${String(v).replace(/"/g, '""')}"`;
const csv = (rows) => `${[Object.keys(rows[0]).map(cell), ...rows.map((r) => Object.values(r).map(cell))].map((r) => r.join(',')).join('\r\n')}\r\n`;

test('a new run folder adds a country, a border and its styles without a code change', () => {
  const root = join(mkdtempSync(join(tmpdir(), 'structbase-run5-')), 'architecture-library');
  cpSync(LIBRARY, root, { recursive: true, filter: (f) => !/\.(md|html|js|docx)$/.test(f) });
  const runs = readRuns();
  const like = runs.find((r) => r.run === 1);
  const next = Math.max(...runs.map((r) => r.run)) + 1;
  const blank = Object.fromEntries(Object.keys(like.entries[0]).map((k) => [k, '']));
  const style = (code, name, country, pair) => ({
    ...blank, code, style_name: name, category: 'Regional or vernacular', country_or_group: country, shared_pair: pair, confidence: 'Medium',
    at_a_glance: 'A stone house with a jettied top floor.', f02_regions_period: 'Western Macedonia, 1750 to 1920.', f04_silhouette_roof: '- **Roof:** low stone-slab pitch.', palette: 'grey stone walls; white plaster', real_storey_vs_350cm: 'not measured',
    f12_nano_banana_prompt: 'A steep street in Kastoria.',
  });
  const example = (code, name, town) => ({ ...Object.fromEntries(Object.keys(like.examples[0]).map((k) => [k, ''])), style_code: code, example: name, area: 'Western Macedonia', why_this_example: 'A jettied house.', google_maps_link: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(town)}` });
  mkdirSync(join(root, `run-${next}`));
  writeFileSync(join(root, `run-${next}`, `run${next}_styles.csv`), csv([style('GR-1', 'Kastoria mansion (archontiko)', 'Greece', ''), style('ALGR-1', 'Pindus stone village', 'Albania and Greece', 'Albania–Greece')]));
  writeFileSync(join(root, `run-${next}`, `run${next}_examples.csv`), csv([example('GR-1', 'Mansion, Kastoria', 'Kastoria, Greece'), example('GR-1', 'Tower house, Siatista', 'Siatista, Greece'), example('ALGR-1', 'Metsovo', 'Metsovo, Greece'), example('ALGR-1', 'Gjirokastër', 'Gjirokastër, Albania')]));

  const { index, map, read, log } = build(root);
  const shown = withoutHidden(runs);
  const count = (kind) => shown.reduce((n, r) => n + r[kind].length, 0);
  assert.ok(log.startsWith(`${count('entries') + 2} entries and ${count('examples') + 4} real examples from ${runs.length + 1} runs; 0 dropped, 0 off the map`), log);
  // Greece, because no run covers it and none is planned to
  const greece = index.regions.find((r) => r.key === 'greece');
  assert.equal(greece.kind, 'country');
  assert.equal(index.entries[greece.own[0]].id, `r${next}-gr-1`);
  assert.ok(index.covered.includes('GR') && !index.covered.includes('AL')); // Albania only has a shared style so far
  assert.ok(map.countries.GR.arcs.length && map.countries.GR.colour && map.countries.GR.label);
  assert.ok(index.regions.some((r) => r.kind === 'pair' && r.isos.includes('GR') && r.isos.includes('AL')));
  assert.ok(index.runs.some((r) => r.run === next && r.entries === 2));
  assert.equal(read(`entry/r${next}-gr-1.json`).examples.length, 2);
  assert.equal(map.towns[read(`entry/r${next}-gr-1.json`).examples[0].t][3], 'GR');
});

test('a row that cannot be placed stops the build', () => {
  const root = mkdtempSync(join(tmpdir(), 'structbase-bad-'));
  const { entries, examples } = readRuns().find((r) => r.run === 1);
  mkdirSync(join(root, 'run-1'));
  writeFileSync(join(root, 'run-1', 'styles.csv'), csv([entries[0]]));
  writeFileSync(join(root, 'run-1', 'examples.csv'), csv([examples[0], { ...examples[0], style_code: 'XX-9' }]));
  assert.throws(() => build(root), /XX-9/);
});
