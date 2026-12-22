// Leaves out the countries named in config/hidden.json. The research files keep them.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { APP } from './library.mjs';
import { mapsQuery } from './places.mjs';

const { countries: HIDDEN, text: TEXT } = JSON.parse(readFileSync(join(APP, 'config', 'hidden.json'), 'utf8'));

/** The runs as the site shows them. `warn` hears about words in config/hidden.json that no longer fit the research. */
export function withoutHidden(runs, { countries = HIDDEN, text = TEXT, warn = () => {} } = {}) {
  if (!countries.length) return runs;
  const about = (words) => countries.some((name) => words.includes(name));
  return runs.map((run) => {
    const codeOf = (row) => row.code ?? row.id ?? row.style_code ?? row.type_id;
    const examples = run.examples.filter((x) => !about(x.area ?? '') && !about(mapsQuery(x.google_maps_link)));
    const left = new Set(examples.map(codeOf)), had = new Set(run.examples.map(codeOf));
    const lost = new Set(run.examples.filter((x) => !examples.includes(x)).map(codeOf));
    const gone = new Set(run.entries.filter((row) => countries.includes(row.country_or_group?.trim()) || (had.has(codeOf(row)) && !left.has(codeOf(row)))).map(codeOf));
    const entries = run.entries.filter((row) => !gone.has(codeOf(row))).map((row) => {
      const key = `${run.run}:${codeOf(row)}`;
      const pair = row.shared_pair?.trim() ? row.shared_pair.trim().split(/\s+and\s+|,\s*|–/) : [];
      const others = pair.filter((name) => !countries.includes(name));
      const own = others.length < pair.length ? { country_or_group: others[0], shared_pair: '' } : {};
      const names = (row.example_names ?? '').split(' | ').filter((name) => !about(name)).join(' | ');
      const real = (row.f11_real_examples ?? '').split(/\n(?=- )/).filter((item) => !about(item.split('**')[1] ?? '')).join('\n');
      const kept = { ...(text[key] ? edited(row, text[key], (words) => warn(`${key}: "${words}" in config/hidden.json is no longer in the research`)) : row), ...own, ...(lost.has(codeOf(row)) ? { example_names: names, f11_real_examples: real } : {}) };
      if (own.country_or_group && Object.entries(kept).some(([field, cell]) => !/link/.test(field) && about(cell))) warn(`${key}: its text still speaks of a hidden country; add those words to config/hidden.json`);
      return kept;
    });
    return { ...run, entries, examples: examples.filter((x) => !gone.has(codeOf(x))) };
  });
}

function edited(row, { drop = [], swap = [] }, missing) {
  const used = new Set();
  const cells = Object.fromEntries(Object.entries(row).map(([field, cell]) => {
    if (!cell) return [field, cell];
    const lines = cell.replaceAll('\r\n', '\n').split('\n').filter((line) => {
      const words = drop.find((start) => line.trim().startsWith(start));
      if (words) used.add(words);
      return !words;
    }).map((line) => swap.reduce((t, [from, to]) => {
      const next = t.replace(new RegExp(from, 'gu'), to);
      if (next !== t) used.add(from);
      return next;
    }, line));
    return [field, lines.join('\n')];
  }));
  for (const words of [...drop, ...swap.map(([from]) => from)]) if (!used.has(words)) missing(words);
  return cells;
}
