import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { APP } from '../../scripts/lib/library.mjs';

/** Runs the data build into a folder of its own and returns what it wrote. */
export function build(library) {
  const out = join(mkdtempSync(join(tmpdir(), 'structbase-')), 'data');
  const log = execFileSync(process.execPath, [join(APP, 'scripts', 'build-data.mjs')], {
    env: { ...process.env, STRUCTBASE_OUT: out, ...(library ? { STRUCTBASE_LIBRARY: library } : {}) }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
  });
  const read = (name) => JSON.parse(readFileSync(join(out, name), 'utf8'));
  return { out, log, read, index: read('index.json'), map: read('map.json') };
}
