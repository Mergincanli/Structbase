#!/usr/bin/env node
// Takes the stills that cover the front page while it loads: the first moment of the opening, the closed roll on the floor.
// Run "npm run build && npm run still" after a change to how the opening starts, look at the two pictures, and build again.
import { spawn } from 'node:child_process';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { APP } from './lib/library.mjs';

const PORT = 4179;
// very wide, so that every window shows the middle of it at the right size; and one for phones, whose camera stands closer
const STILLS = { wide: [2160, 900, 1.25], tall: [600, 1000, 1.5] }; // width, height, and dots per pixel

const server = spawn('node', [join(APP, 'scripts', 'serve.mjs')], { env: { ...process.env, PORT: String(PORT), BASE_PATH: '/Structbase' }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise((up) => { server.stdout.once('data', up); });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
try {
  for (const [name, [width, height, deviceScaleFactor]] of Object.entries(STILLS)) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor });
    await page.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext, soon = requestAnimationFrame;
      HTMLCanvasElement.prototype.getContext = function (type, o) { return get.call(this, type, type === 'webgl2' ? { ...o, failIfMajorPerformanceCaveat: false, preserveDrawingBuffer: true } : o); };
      window.requestAnimationFrame = (f) => soon(() => f(1)); // the clock stands still at the first moment
      performance.now = () => 0;
      window.setTimeout = ((later) => (f, ms) => later(f, ms >= 3000 ? 1e6 : ms))(window.setTimeout); // and nothing runs out of time
    });
    await page.goto(`http://localhost:${PORT}/Structbase/`);
    await page.locator('.opening-scene.on').waitFor({ timeout: 60_000 });
    const picture = await page.evaluate(() => document.querySelector('.opening-scene canvas').toDataURL('image/png'));
    const file = join(APP, 'src', 'opening', `roll-${name}.avif`);
    const { size } = await sharp(Buffer.from(picture.split(',')[1], 'base64')).removeAlpha().avif({ quality: 52, effort: 7 }).toFile(file);
    console.log(`${file}: ${width * deviceScaleFactor} by ${height * deviceScaleFactor}, ${Math.round(size / 1024)} KB`);
    await page.close();
  }
} finally { await browser.close(); server.kill(); }
