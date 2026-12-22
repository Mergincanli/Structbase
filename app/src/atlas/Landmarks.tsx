import { useEffect, useState } from 'preact/hooks';
import { drawingUrl, spriteUrl, type MapData } from '../data';
import { memo } from './memo';
import { CELL, COLUMNS, GAP, SIZES, spot } from './sprite';

const WIDE = 86; // pixels, at the size that atlas.css gives a building
const unit = WIDE / CELL;

/**
 * The small buildings on the map. From afar they come from one small picture; the drawings load when somebody zooms in,
 * and only those in view.
 * @param grow how much larger than WIDE pixels a building of size 1 is shown
 * @param view the part of the map on show: left, top, right, bottom
 */
export const Landmarks = memo(function Landmarks({ map, grow, view }: { map: MapData; grow: number; view: string }) {
  const [small] = useState(() => WIDE * grow * 1.05 * devicePixelRatio < SIZES[0] * 0.95);
  const size = small ? SIZES[0] : SIZES[1];
  const [drawn, setDrawn] = useState<ReadonlySet<string>>(new Set());
  const close = WIDE * grow * devicePixelRatio > size * 0.9;
  useEffect(() => {
    if (!close) return;
    let on = true;
    const [left, top, right, bottom] = view.split(' ').map(Number);
    for (const [id, x, y, s] of map.landmarks) {
      const room = 60 * s;
      if (drawn.has(id) || x < left - room || x > right + room || y < top - room || y > bottom + room) continue;
      const image = new Image();
      image.src = drawingUrl(id);
      image.decode().then(() => on && setDrawn((now) => new Set(now).add(id)), () => {}); // the small picture stays until then
    }
    return () => { on = false; };
  }, [close, view]);
  return (
    <div class="landmarks" aria-hidden="true" style={{ '--sprite': `url("${spriteUrl(size)}")`, '--sprite-width': `${COLUMNS * (CELL + 2 * GAP) * unit}px` }}>
      {map.landmarks.map(([id, x, y, s, ratio], i) => {
        const at = spot(i), sharp = close && drawn.has(id);
        return (
          <i key={id} class={sharp ? 'landmark drawn' : 'landmark'} style={{ height: `${WIDE * ratio}px`, '--mx': x, '--my': y, '--s': s, backgroundPosition: `${-at.x * unit}px ${-at.y * unit}px` }}>
            {sharp && <img src={drawingUrl(id)} alt="" draggable={false} />}
          </i>
        );
      })}
    </div>
  );
});
