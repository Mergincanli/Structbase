// The front page opens with a paper map that rolls out and becomes the page. The page itself is ready underneath from the
// start, so any click, key or scroll ends the opening at once, and so does anything that goes wrong here.
// The script in index.html decides whether it plays and covers the page until then; the styles are in styles/opening.css.
import { measure } from './paper';
import { HANDOVER } from './roll';
import { Scene } from './scene';

const PATIENCE = 4000; // milliseconds after the visit began: a page that is not ready by then shows without the opening
const wait = (ms: number) => new Promise<void>((done) => { setTimeout(done, ms); });

export async function play(rendered: Promise<unknown>) {
  const root = document.documentElement, box = document.createElement('div'), canvas = document.createElement('canvas'), listening = new AbortController();
  if (performance.now() > PATIENCE) { root.classList.remove('opening'); return; }
  root.classList.add('held'); // from here on the cover stays until this function takes it away
  let began = 0;
  if (document.hidden) { // opened in a background tab: it plays when somebody looks
    await new Promise<void>((seen) => { document.addEventListener('visibilitychange', () => seen(), { once: true }); });
    began = performance.now();
  }
  box.className = 'opening-scene'; box.setAttribute('aria-hidden', 'true'); box.append(canvas);
  document.body.append(box);
  const w = innerWidth, h = innerHeight, how = { signal: listening.signal, capture: true, passive: true };
  const skipped = new Promise<void>((done) => {
    for (const type of ['pointerdown', 'keydown', 'wheel']) addEventListener(type, () => done(), how);
    addEventListener('resize', () => { if (innerWidth !== w || innerHeight !== h) done(); }, how); // the paper no longer fits
  });
  let scene: Scene | null = null;
  try {
    scene = Scene.on(canvas);
    const ready = scene && rendered.then(pageReady).then(async (there) => { if (there) await scene!.lay(measure(box)); return there; });
    if (await Promise.race([ready, skipped, wait(began + PATIENCE - performance.now())])) await run(scene!, box, skipped);
  } catch (e) { console.warn(e); }
  listening.abort();

  spreadArrivals();
  root.classList.remove('opening', 'held'); root.classList.add('arriving');
  box.classList.add('gone');
  await wait(300);
  scene?.end(); box.remove();
  await wait(1200);
  root.classList.remove('arriving');
}

/** Whether the map, its letters and its little buildings are there to be printed. */
async function pageReady() {
  for (let i = 0; i < 40 && !document.querySelector('.stage.ready'); i++) await wait(25);
  const buildings = [...document.querySelectorAll<HTMLImageElement>('.landmark')];
  await Promise.all([document.fonts.load('800 30px "Sofia Sans Extra Condensed"'), ...buildings.map((i) => i.decode().catch(() => {}))]);
  return !!document.querySelector('.stage.ready');
}

function run(scene: Scene, box: HTMLElement, skipped: Promise<void>) {
  return new Promise<void>((done) => {
    let time = 0, last = 0, late = 0, over = false;
    void skipped.then(() => { over = true; done(); });
    const step = (now: number) => {
      if (over) return;
      const took = last && now - last;
      last = now;
      time += took > 400 ? 50 : took; // after a look at another tab it goes on where it was
      late = Math.max(0, late + (took > 250 ? 3 : took > 40 ? 1 : -1));
      if (late > 5) { // a slow graphics card first gets a softer picture; if that is not enough, the page shows at once
        if (scene.sharpness < 0.6) { done(); return; }
        late = 0; scene.sharpness *= 0.75; scene.resize();
      }
      if (time / 1000 >= HANDOVER) { done(); return; }
      scene.draw(time / 1000);
      box.classList.add('on');
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/** The names and badges appear from the middle of the map outwards. */
function spreadArrivals() {
  const marks = [...document.querySelectorAll<HTMLElement>('.marks a.mark')], far = Math.hypot(innerWidth, innerHeight) / 2;
  const at = marks.map((m) => m.getBoundingClientRect()); // all read first, then all written
  marks.forEach((m, i) => m.style.setProperty('--wait', `${(80 + 420 * Math.min(1, Math.hypot(at[i].x - innerWidth / 2, at[i].y - innerHeight / 2) / far)).toFixed(0)}ms`));
}
