// What is printed on the sheet: the front page itself, taken from the page that lies ready underneath, and the outside of the roll.
import { CELL, COLUMNS, GAP, spot } from '../atlas/sprite';
import { LIP, ROLL } from './roll';
import { TILE } from './shaders';

/** The window (W × H), and the sheet around it with a margin of m. */
export interface Sheet { W: number; H: number; m: number; SW: number; SH: number; narrow: boolean }

export function measure(box: HTMLElement): Sheet {
  const W = box.clientWidth, H = box.clientHeight, m = Math.round(Math.min(58, Math.max(22, Math.min(W, H) * 0.055)));
  return { W, H, m, SW: W + 2 * m, SH: H + 2 * m, narrow: matchMedia('(max-width: 760px)').matches };
}

const colour = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function canvasOf(w: number, h: number, res: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = Math.round(w * res); c.height = Math.round(h * res);
  const g = c.getContext('2d')!;
  g.scale(c.width / w, c.height / h);
  return [c, g];
}

/** Turns SVG drawings from the page into one picture, with the page's own style rules inside it. */
async function pictureOf(svgs: SVGSVGElement[], w: number, h: number, viewBox: string, style = '') {
  const parts = svgs.flatMap((s) => [s, ...s.querySelectorAll('*')]);
  const kinds = [...new Map(parts.map((e) => [`${e.tagName} ${e.getAttribute('class')}`, e])).values()]; // one of each is enough to test the rules on
  const rules = [...document.styleSheets].flatMap((sheet) => [...sheet.cssRules])
    .filter((r): r is CSSStyleRule => r instanceof CSSStyleRule && (r.selectorText === ':root' || kinds.some((e) => e.matches(r.selectorText))));
  const text = svgs.map((s) => new XMLSerializer().serializeToString(s)).join('');
  const image = new Image();
  image.src = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${viewBox}" style="${style}"><style>${rules.map((r) => r.cssText).join('').replace(/[<&]/g, '')}</style>${text}</svg>`], { type: 'image/svg+xml' }));
  await new Promise((done, failed) => { image.onload = done; image.onerror = failed; }); // not decode(): that would draw it once for nothing
  URL.revokeObjectURL(image.src);
  return image;
}

/** The picture with the small buildings that the map uses, or nothing if it does not arrive. */
export async function smallBuildings(): Promise<HTMLImageElement | null> {
  const url = /url\("(.+?)"\)/.exec(document.querySelector<HTMLElement>('.landmarks')?.style.getPropertyValue('--sprite') ?? '')?.[1];
  if (!url) return null;
  const image = new Image();
  image.src = url;
  return image.decode().then(() => image, () => null);
}

/** The printed side: the page as it stands, without the parts that arrive later, inside the measured border of an old map. */
export async function frontOfSheet({ W, H, m, SW, SH }: Sheet, res: number) {
  const find = <T extends Element>(q: string) => document.querySelector<T>(q)!;
  const [c, g] = canvasOf(SW, SH, res), ink = colour('--ink');
  const stage = find('.stage').getBoundingClientRect(), { a: k, e: x, f: y } = new DOMMatrix(find<HTMLElement>('.plate').style.transform);
  g.fillStyle = colour('--paper'); g.fillRect(0, 0, SW, SH);
  g.translate(m, m); // from here on in pixels of the window

  g.save(); g.beginPath(); g.rect(stage.x, stage.y, stage.width, stage.height); g.clip();
  g.fillStyle = colour('--sea'); g.fillRect(stage.x, stage.y, stage.width, stage.height);
  const map = await pictureOf([...document.querySelectorAll<SVGSVGElement>('.plate-svg')], stage.width * res, stage.height * res,
    `${-x / k} ${-y / k} ${stage.width / k} ${stage.height / k}`, `--z:${find<HTMLElement>('.plate').style.getPropertyValue('--z')}`);
  g.drawImage(map, stage.x, stage.y, stage.width, stage.height);
  g.imageSmoothingQuality = 'high';
  const buildings = await smallBuildings(), px = buildings ? buildings.naturalWidth / (COLUMNS * (CELL + 2 * GAP)) : 0;
  if (buildings) document.querySelectorAll('.landmark').forEach((place, i) => {
    const at = place.getBoundingClientRect(), from = spot(i);
    if (at.right > 0 && at.left < W && at.bottom > stage.y && at.top < H) g.drawImage(buildings, from.x * px, from.y * px, CELL * px, CELL * px * (at.height / at.width), at.x, at.y, at.width, at.height);
  });
  g.restore();

  // the ink lines around the map: the header's, the window's edge, and the frame that the page draws inside it
  g.fillStyle = ink;
  g.fillRect(0, stage.y - 1.6, W, 1.6); g.fillRect(-1.6, stage.y - 1.6, 1.6, H - stage.y + 3.2); g.fillRect(W, stage.y - 1.6, 1.6, H - stage.y + 3.2); g.fillRect(0, H, W, 1.6);
  const n = find('.neatline').getBoundingClientRect();
  g.fillRect(n.x, n.y + 6, n.width, 1.6); g.fillRect(n.x, n.bottom - 7.6, n.width, 1.6); g.fillRect(n.x + 6, n.y, 1.6, n.height); g.fillRect(n.right - 7.6, n.y, 1.6, n.height);

  // the title, exactly where the header has it
  const title = find<HTMLElement>('.wordmark'), logo = title.querySelector('svg')!, mark = logo.getBoundingClientRect(), words = document.createRange();
  g.drawImage(await pictureOf([logo], mark.width * res, mark.height * res, `0 0 ${mark.width} ${mark.height}`), mark.x, mark.y, mark.width, mark.height);
  words.selectNode(title.lastChild!);
  const at = words.getBoundingClientRect(), { fontWeight, fontSize, fontFamily } = getComputedStyle(title);
  g.fillStyle = ink; g.font = `${fontWeight} ${fontSize} ${fontFamily}`;
  g.fillText(title.lastChild!.textContent!, at.x, at.y + g.measureText('S').fontBoundingBoxAscent);

  // the measured border, in the margin that the window does not show
  g.translate(-m, -m);
  const b = m * 0.42, t = Math.max(4, m * 0.14);
  g.lineWidth = 1.3; g.strokeStyle = ink;
  g.strokeRect(b, b, SW - 2 * b, SH - 2 * b); g.strokeRect(b + t, b + t, SW - 2 * (b + t), SH - 2 * (b + t));
  const steps = (length: number) => Math.max(4, Math.round(length / 74 / 2) * 2);
  const nx = steps(SW - 2 * b), ny = steps(SH - 2 * b), dx = (SW - 2 * b) / nx, dy = (SH - 2 * b) / ny;
  for (let i = 0; i < nx; i += 2) { g.fillRect(b + i * dx, b, dx, t); g.fillRect(b + (i + 1) * dx, SH - b - t, dx, t); }
  for (let i = 0; i < ny; i += 2) { g.fillRect(b, b + (i + 1) * dy, t, dy); g.fillRect(SW - b - t, b + i * dy, t, dy); }
  return c;
}

/** The outside of the roll: plain paper of uneven tone, with the name along the tube. Everything is measured from the middle, in parts
 *  of the height, so that it matches the still picture that shows while the page loads (scripts/still.mjs) in a window of any width. */
export function backOfRoll({ SW, SH, narrow }: Sheet, res: number) {
  const [c, g] = canvasOf(SW, SH, res), chance = dice(7);
  g.fillStyle = '#efdbb5'; g.fillRect(0, 0, SW, SH);
  for (let i = 0; i < 110; i++) {
    const x = SW / 2 + (chance() - 0.5) * SH * 2.6, y = chance() * SH, r = (0.05 + chance() * 0.16) * SH, soft = g.createRadialGradient(x, y, 0, x, y, r), tone = chance() < 0.5 ? '255,244,214' : '182,140,86';
    soft.addColorStop(0, `rgba(${tone},.15)`); soft.addColorStop(1, `rgba(${tone},0)`);
    g.fillStyle = soft; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  const R = SH * ROLL.outer, middle = R * (2.45 - LIP), px = Math.min(narrow ? SH * 0.041 : R * 1.12, SW * 0.1);
  g.save(); g.translate(SW / 2, middle); g.scale(1, -1); // read from outside, the sheet's back is upside down
  g.fillStyle = colour('--ink'); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.font = `800 ${px}px "Sofia Sans Extra Condensed"`; g.letterSpacing = `${px * 0.16}px`;
  g.fillText('STRUCTBASE', px * 0.08, px * 0.35);
  g.restore();
  return c;
}

/** Numbers that look random but are the same every time. */
const dice = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/** The fibres in the paper, drawn one by one. Red: raised fibres. Green: dark ones. Blue: specks. The edges fit together.
 *  It lets the page work in between: this takes a slow computer a while. */
export async function fibres(px: number) {
  const [c, g] = canvasOf(TILE, TILE, px / TILE), chance = dice(11);
  g.fillStyle = '#000'; g.fillRect(0, 0, TILE, TILE); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  const around = (x: number, y: number, far: number, paint: () => void) => { for (const dx of [-TILE, 0, TILE]) for (const dy of [-TILE, 0, TILE]) if (x + dx > -far && x + dx < TILE + far && y + dy > -far && y + dy < TILE + far) { g.save(); g.translate(x + dx, y + dy); paint(); g.restore(); } };
  let since = performance.now();
  for (let i = 0; i < 9000; i++) {
    if (i % 100 === 0 && performance.now() - since > 8) { await new Promise((next) => { setTimeout(next); }); since = performance.now(); }
    const dark = i % 9 === 0, l = dark ? 3 + chance() * 9 : 4 + chance() * chance() * 26, a = chance() * 6.283, bend = (chance() - 0.5) * 1.5, sway = (chance() - 0.5) * 1.5, v = Math.round(60 + chance() * 150);
    const x1 = Math.cos(a) * l * 0.4, y1 = Math.sin(a) * l * 0.4, x2 = x1 + Math.cos(a + bend) * l * 0.35, y2 = y1 + Math.sin(a + bend) * l * 0.35, x3 = x2 + Math.cos(a + bend + sway) * l * 0.35, y3 = y2 + Math.sin(a + bend + sway) * l * 0.35;
    g.strokeStyle = dark ? `rgb(0,${v},0)` : `rgb(${v},0,0)`; g.lineWidth = dark ? 0.4 + chance() * 0.3 : 0.4 + chance() * 0.5;
    around(chance() * TILE, chance() * TILE, 60, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(x1, y1, x2, y2, x3, y3); g.stroke(); });
  }
  for (let i = 0; i < 620; i++) {
    const size_ = 0.35 + chance() ** 3 * 1.5, a = chance() * 3, v = Math.round(90 + chance() * 165);
    g.fillStyle = `rgb(0,0,${v})`; around(chance() * TILE, chance() * TILE, 6, () => { g.rotate(a); g.beginPath(); g.ellipse(0, 0, size_ * 1.5, size_ * 0.8, 0, 0, 6.3); g.fill(); });
  }
  return c;
}
