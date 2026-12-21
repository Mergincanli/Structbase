import type { Category, KitClass } from '../data';

const PATHS = {
  atlas: 'M3 5.5 9 3l6 2.5L21 3v15.5L15 21l-6-2.5L3 21ZM9 3v15.5M15 5.5V21',
  catalog: 'M3.5 4h7v7h-7ZM13.5 4h7v7h-7ZM3.5 14h7v6.5h-7ZM13.5 14h7v6.5h-7Z',
  board: 'M4 4h16v13.5H4ZM8 21l1.5-3.5M16 21l-1.5-3.5M7.5 7.5h4v5h-4ZM14 7.5h2.8M14 10h2.8',
  about: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 11v5.5M12 7.4v.4',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 21 21',
  close: 'M5 5l14 14M19 5 5 19',
  plus: 'M12 4.5v15M4.5 12h15',
  minus: 'M4.5 12h15',
  whole: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  copy: 'M8 8h12v12.5H8ZM16 8V3.5H4V16h4',
  check: 'M4.5 12.5 10 18 20 6.5',
  out: 'M13 4h7v7M20 4l-9 9M9 5H4v15h15v-5',
  left: 'M15 4.5 7.5 12l7.5 7.5',
  right: 'M9 4.5 16.5 12 9 19.5',
  photo: 'M3.5 6h4L9 3.5h6L16.5 6h4v13.5h-17ZM12 9a3.6 3.6 0 1 0 0 7.2A3.6 3.6 0 0 0 12 9Z',
  pin: 'M12 21c-4.5-5.5-6.5-8.6-6.5-11.5a6.5 6.5 0 0 1 13 0c0 2.9-2 6-6.5 11.5ZM12 7.2a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6Z',
  filter: 'M3.5 5h17M6.5 12h11M10 19h4',
  download: 'M12 3.5v11.5M7 10.5l5 5 5-5M4.5 20.5h15',
  trash: 'M5 7h14M9.5 7V4h5v3M7 7l1 13.5h8L17 7',
  link: 'M10 14a4 4 0 0 0 5.7 0l3.3-3.3a4 4 0 0 0-5.7-5.7L12 6.3M14 10a4 4 0 0 0-5.7 0L5 13.3A4 4 0 0 0 10.7 19L12 17.7',
  layers: 'M12 3.5 21 8l-9 4.5L3 8ZM3.5 12.3 12 16.5l8.5-4.2M3.5 16.5 12 20.7l8.5-4.2',
  text: 'M4 6h16M4 10.5h16M4 15h16M4 19.5h9',
  up: 'M4.5 15 12 7.5 19.5 15',
  down: 'M4.5 9 12 16.5 19.5 9',
} as const;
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
