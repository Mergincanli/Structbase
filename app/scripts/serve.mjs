#!/usr/bin/env node
// Serves dist/ the way GitHub Pages does: under the base path, folders through their index.html,
// folder addresses without a slash redirected, and 404.html with status 404 for everything else.
import { createServer } from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';
import { APP } from './lib/library.mjs';

const DIST = join(APP, 'dist');
const BASE = `/${(process.env.BASE_PATH ?? '/Structbase').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');
const PORT = Number(process.env.PORT ?? 4173);
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.txt': 'text/plain', '.xml': 'application/xml' };

createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const missing = () => { res.writeHead(404, { 'content-type': TYPE['.html'] }); res.end(existsSync(join(DIST, '404.html')) ? readFileSync(join(DIST, '404.html')) : 'Not found'); };
  if (!pathname.startsWith(BASE)) {
    if (`${pathname}/` === BASE || pathname === '/') { res.writeHead(301, { location: BASE }); res.end(); return; }
    missing(); return;
  }
  const inside = normalize(decodeURIComponent(pathname.slice(BASE.length)));
  if (inside.startsWith('..')) { missing(); return; }
  let file = join(DIST, inside);
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!pathname.endsWith('/')) { res.writeHead(301, { location: `${pathname}/` }); res.end(); return; }
    file = join(file, 'index.html');
  }
  if (!existsSync(file)) { missing(); return; }
  const type = TYPE[extname(file)] ?? 'application/octet-stream';
  const headers = { 'content-type': type, 'cache-control': 'max-age=600' };
  if (/text|json|svg|javascript|xml/.test(type) && /gzip/.test(req.headers['accept-encoding'] ?? '')) {
    res.writeHead(200, { ...headers, 'content-encoding': 'gzip' });
    res.end(gzipSync(readFileSync(file)));
  } else { res.writeHead(200, headers); createReadStream(file).pipe(res); }
}).listen(PORT, () => console.log(`http://localhost:${PORT}${BASE}`));
