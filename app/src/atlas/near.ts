/** What Escape or the drawer's cross has just closed: an entry's id or a region's key. The map takes it once, to stay near that place. */
let closed: string | null = null;

export const near = {
  leave: (what: string | null) => { closed = what; },
  take: () => { const what = closed; closed = null; return what; },
};
