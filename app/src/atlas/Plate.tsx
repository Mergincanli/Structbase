import { memo } from './memo';
import type { MapData } from '../data';

/** The printed map itself. It is drawn once; only the highlight layer on top ever changes. */
export const Plate = memo(function Plate({ map, regionOf }: { map: MapData; regionOf: (iso: string) => string }) {
  const { width: w, height: h } = map;
  const covered = Object.entries(map.countries);
  return (
    <svg class="plate-svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden="true">
      <defs>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(42)"><path d="M0 0V7" class="hatch-line" /></pattern>
        <pattern id="pencil" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><path d="M0 0V5" class="pencil-line" /></pattern>
        <path id="other-land" d={map.other} />
        {covered.map(([iso, c]) => <path key={iso} id={`c-${iso}`} d={c.d} />)}
        <g id="all-land"><use href="#other-land" />{covered.map(([iso]) => <use key={iso} href={`#c-${iso}`} />)}</g>
      </defs>
      <path class="graticule" d={map.graticule} />
      <use href="#all-land" class="waterline w4" />
      <use href="#all-land" class="waterline w3" />
      <use href="#all-land" class="waterline w2" />
      <use href="#all-land" class="waterline w1" />
      <use href="#all-land" class="coast" />
      <use href="#other-land" class="uncovered" />
      <use href="#other-land" fill="url(#hatch)" />
      <path class="faint-border" d={map.faint} />
      <g class="countries">
        {covered.map(([iso, c]) => <use key={iso} href={`#c-${iso}`} class={`country tint-${c.colour}`} data-region={regionOf(iso)} />)}
      </g>
      <path class="river" d={map.rivers} />
      <path class="lake" d={map.lakes} />
      <path class="border" d={map.borders} />
    </svg>
  );
});
