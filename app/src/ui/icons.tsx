import type { Category, KitClass } from '../data';
import { PATHS } from './paths';

export type IconName = keyof typeof PATHS;

export const Icon = ({ name, size = 20 }: { name: IconName; size?: number }) => (
  <svg class="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[name]} /></svg>
);

export const StarIcon = ({ on = false, size = 20 }: { on?: boolean; size?: number }) => (
  <svg class={on ? 'icon star-on' : 'icon'} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3.2 14.7 8.9 20.9 9.7 16.3 14 17.5 20.2 12 17.1 6.5 20.2 7.7 14 3.1 9.7 9.3 8.9Z" />
  </svg>
);

const CATEGORY: Record<Category, string> = {
  urban: 'M4 21V9l4-4.5L12 9v12M12 21V11.5h8V21M2.5 21h19M7 12h2M7 16h2M15 15h2M15 18h2',
  vernacular: 'M2.5 12.5 12 4.5l9.5 8M5 11v10h14V11M2.5 21h19M10 21v-5.5h4V21',
  expressive: 'M4 21V12a8 8 0 0 1 16 0v9M8.5 21v-8a3.5 3.5 0 0 1 7 0v8M2.5 21h19M12 4V1.8M6 6 4.5 4.5M18 6l1.5-1.5',
  industrial: 'M3 21V11l5-3.5V11l5-3.5V11l3.5-2.5V21M16.5 12V3h3v18M1.5 21h21M6 16h2M11 16h2',
  village: 'M10 21V9l2-6 2 6v12M10 13H3.5v8M14 13h6.5v8M1.5 21h21M3.5 13l3.2-3 3.3 3M14 13l3.2-3 3.3 3',
};
export const CategoryIcon = ({ cat, size = 18 }: { cat: Category; size?: number }) => (
  <svg class="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={CATEGORY[cat]} /></svg>
);

/** A wall piece measured against the 350 cm line: level with it, above it, below it, or unknown. */
export function KitIcon({ kit, size = 18 }: { kit: KitClass; size?: number }) {
  const top = { fits: 9, tall: 3, low: 14, hero: 3, keep: 9, open: 9 }[kit];
  return (
    <svg class={`icon kit-${kit}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {kit === 'hero'
        ? <path d="M5 21V11a7 7 0 0 1 14 0v10M9.5 21v-9a2.5 2.5 0 0 1 5 0v9M2 21h20" />
        : <path class="block" d={`M7 21V${top}h10V21Z`} stroke-dasharray={kit === 'open' || kit === 'keep' ? '2.5 2' : undefined} />}
      <path d="M1.5 21h21" />
      <path class="line-350" d="M1.5 9h21" stroke-dasharray={kit === 'open' ? '1.5 2.5' : undefined} />
    </svg>
  );
}
