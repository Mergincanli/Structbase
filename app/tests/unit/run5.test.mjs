// A new run folder must light up by itself: new country, new styles, new border, a village in a new schema row.
import assert from 'node:assert/strict';
import { cpSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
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
    at_a_glance: 'A white house round a patio.', f02_regions_period: 'Andalusia, 1750 to 1920.', f04_silhouette_roof: '- **Roof:** low clay-tile pitch.', palette: 'lime-white walls; red clay tiles', real_storey_vs_350cm: 'not measured',
    f12_nano_banana_prompt: 'A white street in Andalusia.',
  });
  const example = (code, name, town) => ({ ...Object.fromEntries(Object.keys(like.examples[0]).map((k) => [k, ''])), style_code: code, example: name, area: 'Andalusia', why_this_example: 'A patio house.', google_maps_link: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(town)}` });
  mkdirSync(join(root, `run-${next}`));
  writeFileSync(join(root, `run-${next}`, `run${next}_styles.csv`), csv([style('ES-1', 'Andalusian patio house (casa patio)', 'Spain', ''), style('ESPT-1', 'Tagus granite village', 'Spain and Portugal', 'Spain–Portugal')]));
  writeFileSync(join(root, `run-${next}`, `run${next}_examples.csv`), csv([example('ES-1', 'Casa de Pilatos, Seville', 'Casa de Pilatos, Seville, Spain'), example('ES-1', 'Patio house, Córdoba', 'Córdoba, Spain'), example('ESPT-1', 'Valencia de Alcántara', 'Valencia de Alcántara, Spain'), example('ESPT-1', 'Marvão', 'Marvão, Portugal')]));

  const { index, map, read, log } = build(root);
  const count = (kind) => runs.reduce((n, r) => n + r[kind].length, 0);
  assert.ok(log.startsWith(`${count('entries') + 2} entries and ${count('examples') + 4} real examples from ${runs.length + 1} runs; 0 dropped, 0 off the map`), log);
  const spain = index.regions.find((r) => r.key === 'spain');
  assert.equal(spain.kind, 'country');
  assert.equal(index.entries[spain.own[0]].id, `r${next}-es-1`);
  assert.ok(index.covered.includes('ES') && !index.covered.includes('PT')); // Portugal only has a shared style so far
  assert.ok(map.countries.ES.d && map.countries.ES.colour && map.countries.ES.label);
  assert.ok(index.regions.some((r) => r.kind === 'pair' && r.isos.includes('ES') && r.isos.includes('PT')));
  assert.ok(index.runs.some((r) => r.run === next && r.entries === 2));
  assert.equal(read(`entry/r${next}-es-1.json`).examples.length, 2);
  assert.equal(map.towns[read(`entry/r${next}-es-1.json`).examples[0].t][3], 'ES');
});

test('a row that cannot be placed stops the build', () => {
  const root = mkdtempSync(join(tmpdir(), 'structbase-bad-'));
  const { entries, examples } = readRuns().find((r) => r.run === 1);
  mkdirSync(join(root, 'run-1'));
  writeFileSync(join(root, 'run-1', 'styles.csv'), csv([entries[0]]));
  writeFileSync(join(root, 'run-1', 'examples.csv'), csv([examples[0], { ...examples[0], style_code: 'XX-9' }]));
  assert.throws(() => build(root), /XX-9/);
});
