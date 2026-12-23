// Pan, zoom and fly-to for the map plate. Works on a plain element: the plate is moved with one CSS
// transform, the marks above it with another, and the marks read the scale from --k.
export interface View { k: number; x: number; y: number }
export interface Padding { top: number; right: number; bottom: number; left: number }
type Box = readonly [number, number, number, number];

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

export class Camera {
  view: View = { k: 1, x: 0, y: 0 };
  minK = 0.2;
  maxK = 14;
  /** Whether somebody moved the map since the page last placed it. */
  moved = false;
  private frame = 0;
  private settle = 0;

  /**
   * @param bounds the middle of the stage stays over this box
   * @param drawn the stage never shows more than this box, as long as it fits inside
   */
  constructor(private stage: HTMLElement, private onChange: (v: View, moving: boolean) => void, private bounds: Box, private drawn: Box) {}

  get size() { return { w: this.stage.clientWidth, h: this.stage.clientHeight }; }

  private apply(v: View, moving: boolean) {
    const { w, h } = this.size;
    const k = Math.min(this.maxK, Math.max(this.minK, v.k));
    const [x0, y0, x1, y1] = this.bounds, [left, top, right, bottom] = this.drawn;
    const keep = (at: number, size: number, b0: number, b1: number, d0: number, d1: number) => {
      const middle = Math.min(size / 2 - b0 * k, Math.max(size / 2 - b1 * k, at));
      return size > (d1 - d0) * k ? (size - (d0 + d1) * k) / 2 : Math.min(-d0 * k, Math.max(size - d1 * k, middle));
    };
    const x = keep(v.x, w, x0, x1, left, right), y = keep(v.y, h, y0, y1, top, bottom);
    this.view = { k, x, y };
    this.onChange(this.view, moving);
    if (moving) {
      clearTimeout(this.settle);
      this.settle = window.setTimeout(() => this.onChange(this.view, false), 140);
    }
  }

  stop() { cancelAnimationFrame(this.frame); }
  destroy() { this.stop(); clearTimeout(this.settle); }

  set(v: View) { this.stop(); this.moved = true; this.apply(v, true); }
  jump(v: View) { this.stop(); clearTimeout(this.settle); this.apply(v, false); }
  pan(dx: number, dy: number) { this.set({ ...this.view, x: this.view.x + dx, y: this.view.y + dy }); }

  /** Zooms about a point given in stage pixels. */
  zoomAt(factor: number, px: number, py: number) { this.set(this.zoomed(factor, px, py)); }
  private zoomed(factor: number, px: number, py: number): View {
    const k = Math.min(this.maxK, Math.max(this.minK, this.view.k * factor));
    const f = k / this.view.k;
    return { k, x: px - (px - this.view.x) * f, y: py - (py - this.view.y) * f };
  }
  zoomBy(factor: number) { const { w, h } = this.size; this.moved = true; this.fly(this.zoomed(factor, w / 2, h / 2), 260); }

  /** The view that shows a box of the map inside the stage, clear of whatever covers its edges. */
  fit([x0, y0, x1, y1]: Box, pad: Padding, most = this.maxK): View {
    const { w, h } = this.size;
    const iw = Math.max(80, w - pad.left - pad.right), ih = Math.max(80, h - pad.top - pad.bottom);
    const k = Math.min(most, Math.max(this.minK, Math.min(iw / Math.max(1, x1 - x0), ih / Math.max(1, y1 - y0))));
    return { k, x: pad.left + iw / 2 - ((x0 + x1) / 2) * k, y: pad.top + ih / 2 - ((y0 + y1) / 2) * k };
  }

  fly(to: View, ms = 850) {
    this.stop();
    if (reduced()) { this.jump(to); return; }
    const from = this.view, start = performance.now(), { w, h } = this.size;
    // move the point under the stage's middle in a straight line while the scale changes evenly
    const centre = (v: View) => [(w / 2 - v.x) / v.k, (h / 2 - v.y) / v.k] as const;
    const [ax, ay] = centre(from), [bx, by] = centre(to);
    const lift = Math.min(0.55, Math.hypot(bx - ax, by - ay) * Math.min(from.k, to.k) / (w * 2.2)); // a long hop pulls back first
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms), e = ease(t);
      const even = Math.exp(Math.log(from.k) + (Math.log(to.k) - Math.log(from.k)) * e);
      const g = Math.abs(to.k / from.k - 1) < 0.02 ? e : (1 / from.k - 1 / even) / (1 / from.k - 1 / to.k);
      const k = even * (1 - lift * Math.sin(Math.PI * t));
      const cx = ax + (bx - ax) * g, cy = ay + (by - ay) * g;
      this.apply({ k, x: w / 2 - cx * k, y: h / 2 - cy * k }, true);
      if (t < 1) this.frame = requestAnimationFrame(step);
      else this.jump(to);
    };
    this.frame = requestAnimationFrame(step);
  }

  /** Mouse, touch and wheel. Returns a function that removes the listeners. */
  listen(): () => void {
    const el = this.stage;
    const down = new Map<number, { x: number; y: number }>();
    let moved = 0, vx = 0, vy = 0, last = 0;
    const local = (e: PointerEvent | WheelEvent) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const onDown = (e: PointerEvent) => {
      if (e.button || (e.target as Element).closest('[data-panel]')) return;
      this.stop();
      down.set(e.pointerId, local(e));
      moved = 0; vx = vy = 0; last = performance.now();
    };
    const onMove = (e: PointerEvent) => {
      const before = down.get(e.pointerId);
      if (!before) return;
      const now = local(e);
      const dx = now.x - before.x, dy = now.y - before.y;
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved < 5 && down.size === 1) return;
      if (!el.hasPointerCapture(e.pointerId)) { el.setPointerCapture(e.pointerId); el.classList.add('dragging'); }
      if (down.size === 1) {
        const t = performance.now(), dt = Math.max(1, t - last);
        vx = vx * 0.7 + (dx / dt) * 0.3; vy = vy * 0.7 + (dy / dt) * 0.3; last = t;
        this.pan(dx, dy);
      } else {
        const other = [...down].find(([id]) => id !== e.pointerId)![1];
        const was = Math.hypot(before.x - other.x, before.y - other.y), is = Math.hypot(now.x - other.x, now.y - other.y);
        this.pan(dx / 2, dy / 2);
        if (was > 0) this.zoomAt(is / was, (now.x + other.x) / 2, (now.y + other.y) / 2);
      }
      down.set(e.pointerId, now);
    };
    const onUp = (e: PointerEvent) => {
      if (!down.delete(e.pointerId)) return;
      el.classList.remove('dragging');
      if (moved >= 5) {
        const swallow = (c: Event) => { c.stopPropagation(); c.preventDefault(); };
        el.addEventListener('click', swallow, { capture: true, once: true });
        setTimeout(() => el.removeEventListener('click', swallow, { capture: true }), 60);
        if (!down.size && performance.now() - last < 60 && !reduced()) this.glide(vx, vy);
      }
    };
    const onWheel = (e: WheelEvent) => {
      if ((e.target as Element).closest('[data-panel]')) return;
      e.preventDefault();
      const p = local(e);
      const unit = e.deltaMode === 1 ? 24 : e.deltaMode === 2 ? 200 : 1;
      this.zoomAt(Math.exp(-Math.max(-160, Math.min(160, e.deltaY * unit)) * (e.ctrlKey ? 0.011 : 0.0022)), p.x, p.y);
    };
    const onDouble = (e: MouseEvent) => {
      if ((e.target as Element).closest('[data-panel],a,button')) return;
      const r = el.getBoundingClientRect();
      this.moved = true;
      this.fly(this.zoomed(1.9, e.clientX - r.left, e.clientY - r.top), 300);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.target !== el) return;
      const step = 90;
      const act: Record<string, () => void> = {
        ArrowLeft: () => this.pan(step, 0), ArrowRight: () => this.pan(-step, 0), ArrowUp: () => this.pan(0, step), ArrowDown: () => this.pan(0, -step),
        '+': () => this.zoomBy(1.5), '=': () => this.zoomBy(1.5), '-': () => this.zoomBy(1 / 1.5),
      };
      if (act[e.key]) { e.preventDefault(); act[e.key](); }
    };
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('dblclick', onDouble);
    el.addEventListener('keydown', onKey);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('dblclick', onDouble);
      el.removeEventListener('keydown', onKey);
    };
  }

  private glide(vx: number, vy: number) {
    let t = performance.now();
    const step = (now: number) => {
      const dt = Math.min(40, now - t); t = now;
      vx *= 0.94 ** (dt / 16); vy *= 0.94 ** (dt / 16);
      this.apply({ ...this.view, x: this.view.x + vx * dt, y: this.view.y + vy * dt }, true);
      if (Math.hypot(vx, vy) > 0.03) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }
}

/** `weight` says how firmly a mark holds its place against the others; 1 when left out. */
export interface Mark { x: number; y: number; w: number; h: number; weight?: number }

/** Nudges marks apart so none covers another. Positions are in screen pixels; returns the offsets. */
export function spread(marks: Mark[], pull = 0.06, rounds = 260): [number, number][] {
  const at = marks.map((m, i) => ({ x: m.x + Math.cos(i * 2.4) * 0.5, y: m.y + Math.sin(i * 2.4) * 0.5 }));
  for (let r = 0; r < rounds; r++) {
    let still = true;
    for (let i = 0; i < marks.length; i++) for (let j = i + 1; j < marks.length; j++) {
      const a = marks[i], b = marks[j];
      const dx = at[j].x - at[i].x, dy = at[j].y - at[i].y;
      const ox = (a.w + b.w) / 2 - Math.abs(dx), oy = (a.h + b.h) / 2 - Math.abs(dy);
      if (ox <= 0 || oy <= 0) continue;
      still = false;
      const share = (b.weight ?? 1) / ((a.weight ?? 1) + (b.weight ?? 1));
      // push along the axis that needs the shorter move
      const [px, py] = ox < oy ? [(dx < 0 ? -1 : 1) * ox, 0] : [0, (dy < 0 ? -1 : 1) * oy];
      at[i].x -= px * share; at[i].y -= py * share;
      at[j].x += px * (1 - share); at[j].y += py * (1 - share);
    }
    if (still) break;
    if (r < rounds * 0.6) marks.forEach((m, i) => { at[i].x += (m.x - at[i].x) * pull; at[i].y += (m.y - at[i].y) * pull; });
  }
  return marks.map((m, i) => [Math.round(at[i].x - m.x), Math.round(at[i].y - m.y)]);
}
