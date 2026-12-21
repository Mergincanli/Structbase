import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

// GitHub Pages serves a project site under /<repository>/. The Pages workflow passes the real value.
const base = `/${(process.env.BASE_PATH ?? '/Structbase').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');

/** Changes whenever the data does, so a returning visitor never mixes an old index with new entries. */
function dataVersion() {
  const hash = createHash('md5');
  for (const f of ['index', 'map', 'search']) hash.update(readFileSync(new URL(`./public/data/${f}.json`, import.meta.url)));
  return hash.digest('hex').slice(0, 8);
}

export default defineConfig({
  base,
  define: { __DATA_VERSION__: JSON.stringify(dataVersion()) },
  oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
  build: { target: 'es2022', assetsInlineLimit: 1024, cssCodeSplit: true },
});
