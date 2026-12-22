import { defineConfig } from 'vite';
import { BASE, dataVersion } from './scripts/lib/site.mjs';

export default defineConfig({
  base: BASE,
  define: { __DATA_VERSION__: JSON.stringify(dataVersion()) },
  oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
  // the manifest tells scripts/prerender.mjs which files each page needs
  build: {
    target: 'es2022', assetsInlineLimit: 1024, cssCodeSplit: true, manifest: 'manifest.json',
    // file names show in the page source, where a visitor should not read about prompts either
    rollupOptions: { output: { chunkFileNames: ({ name }) => `assets/${/prompt/i.test(name) ? 'extra' : '[name]'}-[hash].js` } },
  },
});
