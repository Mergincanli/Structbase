#!/usr/bin/env node
// Prints the small buildings that stand on the map on one picture, in two sizes. The map shows them about 30 pixels wide, so
// one picture of 140 KB does the work of 70 drawings of 10 KB each. src/atlas/Landmarks.tsx takes over with the drawings when
// somebody zooms in. Runs after build-data.mjs.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { APP } from './lib/library.mjs';
import { CELL, COLUMNS, GAP, SIZES, TALL } from '../src/atlas/sprite.ts';

const DATA = join(APP, 'public', 'data');
const { landmarks } = JSON.parse(readFileSync(join(DATA, 'map.json'), 'utf8'));
for (const size of SIZES) {
  const px = size / CELL, step = [CELL + 2 * GAP, CELL * TALL + 2 * GAP].map((v) => v * px);
  const buildings = await Promise.all(landmarks.map(async ([id, , , , ratio], i) => {
    const svg = readFileSync(join(DATA, 'draw', `${id}.svg`)), wide = Number(/viewBox="\S+ \S+ (\S+)/.exec(svg)[1]);
    const input = await sharp(svg, { density: (72 * 4 * size) / wide }).resize(size, Math.round(size * ratio), { fit: 'fill' }).png().toBuffer(); // drawn four times too large, then made smaller: finer lines
    return { input, left: (i % COLUMNS) * step[0] + GAP * px, top: Math.floor(i / COLUMNS) * step[1] + GAP * px };
  }));
  const paper = sharp({ create: { width: COLUMNS * step[0], height: Math.ceil(landmarks.length / COLUMNS) * step[1], channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } });
  const file = await sharp(await paper.composite(buildings).png().toBuffer()).webp({ quality: 90, smartSubsample: true, effort: 5 }).toBuffer();
  writeFileSync(join(DATA, `landmarks-${size}.webp`), file);
  console.log(`  landmarks-${size}.webp  ${landmarks.length} buildings, ${(file.length / 1024).toFixed(0)} KB`);
}
