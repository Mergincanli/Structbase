// Finds every run folder under docs/architecture-library and reads its CSVs.
// Two schemas exist: "styles" (Runs 1 to 3) and "villages" (Run 4). They are told apart by their
// header row, never by run number, so a new run-5/ folder needs no change here.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCsv } from './csv.mjs';

export const APP = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const LIBRARY = process.env.STRUCTBASE_LIBRARY || join(APP, '..', 'docs', 'architecture-library');

const STYLE_KEYS = ['code', 'style_name', 'category', 'country_or_group'];
const VILLAGE_KEYS = ['id', 'type_name', 'kind', 'region'];
const has = (row, keys) => keys.every((k) => k in row);

/** @returns {{run:number, schema:'styles'|'villages', folder:string, entries:object[], examples:object[], files:string[]}[]} */
export function readRuns(root = LIBRARY) {
  const runs = [];
  for (const folder of readdirSync(root).filter((d) => /^run-\d+$/.test(d))) {
    const run = Number(folder.slice(4));
    const dir = join(root, folder);
    let entries, examples, schema;
    const files = [];
    for (const name of readdirSync(dir).filter((f) => f.endsWith('.csv')).sort()) {
      const rows = parseCsv(readFileSync(join(dir, name), 'utf8'), `${folder}/${name}`);
      if (!rows.length) continue;
      const first = rows[0];
      if ('google_maps_link' in first) examples = rows;
      else if (has(first, STYLE_KEYS)) { entries = rows; schema = 'styles'; }
      else if (has(first, VILLAGE_KEYS)) { entries = rows; schema = 'villages'; }
      else continue;
      files.push(`${folder}/${name}`);
    }
    if (!entries) continue; // a folder that holds no finished CSV yet
    if (!examples) throw new Error(`${folder} has an entries CSV but no examples CSV`);
    runs.push({ run, schema, folder, entries, examples, files });
  }
  if (!runs.length) throw new Error(`No run folders with CSVs under ${root}`);
  return runs.sort((a, b) => a.run - b.run);
}

/** Titles, dates and photo caveats that the research publishes beside the CSVs. Optional. */
export function readManifest(root = LIBRARY) {
  const p = join(root, 'library.json');
  return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : { runs: [], derived: {} };
}

/** "https://commons.wikimedia.org/wiki/Category:X_Y" -> "Category:X Y"; null for any other page. */
export function commonsTitle(url) {
  const m = /^https:\/\/commons\.wikimedia\.org\/wiki\/((?:Category|File):.+)$/.exec(url);
  return m ? decodeURIComponent(m[1]).replace(/_/g, ' ') : null;
}
