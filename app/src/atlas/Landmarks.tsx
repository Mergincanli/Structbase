import { useEffect, useRef, useState } from 'preact/hooks';
import { drawingUrl, spriteUrl, type MapData } from '../data';
import { memo } from '../ui/memo';
import { CELL, COLUMNS, enough, GAP, SIZES, spot } from './sprite';

const WIDE = 86; // pixels, at the size that atlas.css gives a building
const unit = WIDE / CELL;

/**
 * The small buildings on the map. From afar they come from one small picture; the drawings load when somebody zooms in,
 * and only those in view.
 * @param k the scale at which the map came to rest
 * @param grow how much larger than WIDE pixels a building of size 1 stands on a map of scale 1
 * @param view the part of the map on show: left, top, right, bottom, and the scale; also while it still moves
 */
export const Landmarks = memo(function Landmarks({ map, k, grow, view }: { map: MapData; k: number; grow: number; view: string }) {
  const [size] = useState(() => (enough() ? SIZES[0] : SIZES[1]));
  const [drawn, setDrawn] = useState<ReadonlySet<string>>(new Set());
  const asked = useRef(new Set<string>()).current;
  const isClose = (scale: number) => WIDE * grow * scale * devicePixelRatio > size * 0.9, close = isClose(k);
  useEffect(() => {
    if (!view) return;
    const [left, top, right, bottom, scale] = view.split(' ').map(Number);
    if (!isClose(scale)) return;
    for (const [id, x, y, s] of map.landmarks) {
      const room = 60 * s;
      if (asked.has(id) || x < left - room || x > right + room || y < top - room || y > bottom + room) continue;
      asked.add(id);
      const image = new Image();
      image.src = drawingUrl(id);
      image.decode().then(() => setDrawn((now) => new Set(now).add(id)), () => asked.delete(id)); // the small picture stays until then
    }
  }, [view]);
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
