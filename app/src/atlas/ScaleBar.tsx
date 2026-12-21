// One map unit is about 2.3 km at 50 degrees north on this plate (conic projection, scale 2750).
const KM_PER_UNIT = 6371 / 2750;

export function ScaleBar({ k }: { k: number }) {
  const steps = [5, 10, 20, 50, 100, 200, 500, 1000];
  const km = steps.findLast((s) => (s / KM_PER_UNIT) * k <= 150) ?? 5;
  const width = (km / KM_PER_UNIT) * k;
  return (
    <div class="scale-bar" aria-hidden="true">
      <div style={{ width: `${width}px` }}><i /><i /><i /><i /></div>
      <span>0</span><span style={{ left: `${width}px` }}>{km} km</span>
    </div>
  );
}
