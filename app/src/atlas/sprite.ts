// How the picture with the small buildings is laid out. scripts/sprite.mjs prints it, Landmarks.tsx and the opening read it.
export const SIZES = [64, 128]; // the width of one building in each version, in pixels
/** When the small version is sharp enough to start with: a building on the whole map is at most 50 screen dots wide then. The page's first lines ask it too. */
export const ENOUGH = 'innerWidth > 760 && innerWidth * devicePixelRatio < 2600';
export const enough = () => innerWidth > 760 && innerWidth * devicePixelRatio < 2600;
export const COLUMNS = 8;
/** One building's place and the empty rim around it, in units of the small version. No drawing is taller than TALL times its width. */
export const CELL = 64, TALL = 1.25, GAP = 2;

/** Where building number i stands, in the same units. */
export const spot = (i: number) => ({ x: (i % COLUMNS) * (CELL + 2 * GAP) + GAP, y: Math.floor(i / COLUMNS) * (CELL * TALL + 2 * GAP) + GAP });
