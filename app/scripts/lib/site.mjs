// Two facts that both the Vite build and the pre-render step need.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { APP } from './library.mjs';

/** GitHub Pages serves a project site under /<repository>/. The Pages workflow passes the real value. */
export const BASE = `/${(process.env.BASE_PATH ?? '/Structbase').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');

/** Changes whenever the data does, so a returning visitor never mixes an old index with new entries. */
export function dataVersion() {
  const hash = createHash('md5');
  for (const f of ['index', 'map', 'search']) hash.update(readFileSync(join(APP, 'public', 'data', `${f}.json`)));
  return hash.digest('hex').slice(0, 8);
}
