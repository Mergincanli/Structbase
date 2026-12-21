// Icon shapes and navigation, kept free of components so the pre-render script can read them too.
export const LOGO = `<path d="M4 14 10 7l6 7v14H4Z" fill="#b9553c"/><path d="M16 11h12v17H16Z" fill="#dba94e"/><path d="M14.5 11 18 5h8l3.5 6Z" fill="#5f8f7d"/><path d="M4 14 10 7l6 7v14H4ZM16 11h12v17H16ZM14.5 11 18 5h8l3.5 6ZM8 28v-6h4v6M8 16.5h4M19.5 15.5h2v3h-2ZM24 15.5h2v3h-2ZM19.5 22h2v3h-2ZM24 22h2v3h-2ZM2 28h28" fill="none" stroke="#33221a" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>`;

export const PATHS = {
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

export const NAV = [
  { view: 'atlas', to: '', icon: 'atlas', name: 'Atlas' },
  { view: 'catalog', to: 'catalog/', icon: 'catalog', name: 'Catalog' },
  { view: 'board', to: 'moodboard/', icon: 'board', name: 'Moodboard' },
  { view: 'about', to: 'about/', icon: 'about', name: 'About' },
] as const;
