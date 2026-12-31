# The Structbase app

A static web app over the research in [`docs/architecture-library/`](../docs/architecture-library/README.md): an atlas, a searchable catalog, a sheet for every style and village type, and a moodboard. No server, no keys, no tracking. GitHub Pages hosts it.

## Go live

1. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Merge to `main`, or start the **Pages** workflow by hand under **Actions**.

The site is then at `https://mergincanli.github.io/Structbase/`. Every later push to `main` that touches `app/` or the research rebuilds it.

## Add Run 5

1. Put the CSVs in `docs/architecture-library/run-5/`: one entries file and one examples file. File names are free. The header row decides the schema: `styles` (Runs 1 to 3) or `village_types` (Run 4).
2. Push to `main`.

That is all. New countries get a colour, a label and their styles on the map; new border pairs get a ribbon; photos are looked up by the **Photo index** workflow and arrive a little later. `publish_library.py` still writes the titles in `library.json`, and the app reads them when they are there.

The build stops if a row would be dropped or could not go on the map. It prints a `note:` when something works but could look better, and these files take the improvement:

| File in `app/config/` | What it holds |
| --- | --- |
| `names.json` | Short names for cards, where the research name is long |
| `places.json` | Towns the gazetteer does not know, or knows twice. `at` is the exact spot of a village (from the full GeoNames list), `near` the listed town it lies by; without `at` the pin stands on `near` and the sheet calls it approximate. The build stops when the two are more than 55 km apart |
| `runs.json` | Title and date of a run that `library.json` does not name yet. A new run needs a line here or there, or a test fails |
| `regions.json` | Country colours and label positions, names of border regions, front zones, the buildings on the overview (`landmarks` by hand, or `faces`: which styles stand for a country that places its own) |
| `photos.json` | The photo each card opens with, picked by eye, and pictures that never show |
| `years.json` | When a style older than the year 1000 was built, or one whose text names years that are not its own building time. The build reads all other years from the research text. Years before Christ are negative |
| `unsaid.json` | Remarks about the AI prompts, or written to the owner by name, that the pages leave out (`"words"`) or word differently (`["words", "better words"]`) |
| `hidden.json` | Countries the site leaves out although the research covers them. Take a name off the list and it is back |
| `drawings.json` | One line per entry that describes its inked building, such as `row n=3 s=4 roof=neck wall=brick top=tile`. The words are listed in [`scripts/lib/draw/README.md`](scripts/lib/draw/README.md) |

An entry without a line in `drawings.json` is drawn from the words in its silhouette and façade text.

## Work on it

Node 22.18 or later.

```sh
cd app
npm ci
npm run dev        # http://localhost:5173/Structbase/
npm test           # counts every row, tries a run-5 folder, checks search and links
npm run build      # CSV to JSON, type check, bundle, one HTML page per address
npm run preview    # serves dist/ the way GitHub Pages does
npm run e2e        # clicks through the build on a desktop, a phone and a tablet held both ways (after npm run build)
```

## How it fits together

- `scripts/build-data.mjs` reads the CSVs and writes `public/data/` (not in git). It never writes to `docs/`.
  - `index.json` holds one light card per entry and loads first. `map.json` holds the map.
  - `entry/<id>.json` loads when a sheet opens, `search.json` at the first search.
- `scripts/prerender.mjs` writes a real page for every address, so links and refreshes answer 200. `404.html` is the app too.
- `scripts/photos.mjs` keeps `data/photos.json`: which Commons pictures belong to which link, with year, author and licence. A page missing from it is looked up live in the visitor's browser. Refresh it with the **Photo index** workflow.
- `scripts/look.mjs` runs after it and keeps `data/looks.json`: what each picture shows. See below.
- `scripts/sprite.mjs` prints the small buildings of the map on one picture, in two sizes.
- `src/` is Preact and plain CSS. The map is one SVG with no map library.

## How it stays fast

Drawing the map was once nine tenths of all the work, so a slow computer stuttered. Keep these when you change something:

- **Short lines.** A browser draws in tiles, and for every tile it works through each line that touches it from end to end. The map file holds every stretch of line once, shared by the countries on both sides (`scripts/lib/arcs.mjs`). `src/atlas/shapes.ts` cuts the coasts, borders and rivers into short pieces, so a tile only meets the pieces around it.
- **Three layers.** The printed map, a clear film with the highlights and small buildings, and the names (`styles/atlas.css`). Pointing at a country redraws the film only. The film itself must never move or grow, or its lines turn soft: what lies on it does.
- **Load what is looked at.** The front page loads the small buildings as one picture of 140 KB. A building's own drawing (10 KB) loads when somebody zooms in on it or opens its country, a style's text and photos when it is opened, the search list at the first search, and the front page's buildings not at all for a visitor who comes for one country. A card far below the window holds only its words, for the browser's own search and for screen readers; its drawing, photo and buttons come when somebody scrolls near (`useNear` in `src/ui/bits.tsx`).
- **Send what can be shown.** A page shows at most 24 photos and the first two of each building. `src/photo-choice.ts` makes that choice for the page and for the build, so `entry/<id>.json` carries those photos, as many spares for pictures that fail to load, and no others.
- **Redraw what changed.** Moving the pointer or the map does not run the components again; `memo` keeps the map, the buildings and the cards as they are while their input is the same.

The test `the first visit stays light` prints what a first visit weighs.

## How it fits every screen

- A country's styles lie in a sheet along the foot of a phone or an upright tablet, and in a drawer beside the map everywhere else. `SHEET` in `src/atlas/Atlas.tsx` and the media query in `styles/atlas.css` split at the same sizes: change both together. `SHORT` says where the map key starts folded up, because it would cover a country.
- The map fits itself to what is free of the key, the drawer or the sheet, and does so again when a tablet is turned or a window changes shape. A view that somebody chose stays until the tablet is turned.
- Where a country is too narrow for its buildings on a phone, `atlas/groups.ts` leaves one marker with a number for those that would overlap. A tap zooms in until they come apart, or lays out the buildings of one town around it. `camera.ts` can push the map up by the height of the sheet, so that a southern country does not lie behind it.
- The small map under "Real places" shows one pin per town, with a number when several buildings stand there, and writes only the names that fit (`entry/locator.ts`). The list beside it names them all.
- Buildings of one town stand in a round group around it, and groups that touch push each other aside (`src/atlas/spread.ts`).
- On a touch screen everything to tap is at least 44 pixels high (`@media (pointer: coarse)` in each style file). A mouse keeps the smaller sizes.
- `tests/e2e/tablet.spec.ts` checks all of this at 820 x 1180 and 1180 x 820.

## Only photos that show a building

Commons categories also hold pots, plaques, portraits, maps and rooms. `data/looks.json` gives every picture one letter:

| Letter | The picture shows | On the site |
| --- | --- | --- |
| `b` | a building, a street or a village, from outside | yes |
| `d` | a close-up of the outside: a door, a gable, a carving | yes, after the whole buildings |
| `i` | a room, a stair, a church nave | no |
| `n` | no building, or one too small, dark or hidden to learn from | no |

A capital letter was given by eye, by Claude on contact sheets; a small one by an image model that learned from the capitals (`config/look-model.json`). The capitals cover nearly every picture that a sheet showed on 22 December 2026. The **Photo index** workflow looks at new pictures by itself, so a new run needs nothing extra. To overrule a letter, change it in `data/looks.json` to the right capital; nothing overwrites it.

Buildings of one town often link to the same Commons category. `scripts/lib/owners.mjs` then says whose photo it is: the building that links to the picture by its own file name, else the one whose name or address is in the file name, else the one with a much smaller category, else the first. To overrule it, put a `File:` link first in that building's row in the CSV.

## The opening

The front page starts with a paper map that rolls out over a wooden floor and becomes the page (`src/opening/`, plain WebGL 2, 13 KB, loaded on its own).

- It plays when the front page itself is opened or refreshed, and lasts 3.2 seconds. Any click, key, scroll or touch ends it at once.
- A still of its first moment, the closed roll, covers the page from the start, ahead of everything else that loads. The moving picture starts exactly where the still is, in any window. `npm run still` takes the two stills (`roll-wide.avif`, `roll-tall.avif`) again; do that after a change to how the opening starts.
- It waits for a page that loads slowly, up to 8 seconds, and a page that is ready waits at most 5 seconds for it: on a first visit some graphics cards need a while to translate the programs. Nothing in its preparation holds up the page.
- It stays away on every other address, after the back button, and for visitors who asked their computer for less movement. Without a graphics card the still fades into the page. A slow graphics card gets a softer picture; if that is not enough, the page shows early.
- The page is ready underneath from the start. `paper.ts` prints it on the sheet as it is at that moment, so a new country or drawing needs no work here. A change to the header or the frame of the map does: look at the last frame and the page after it.
- `roll.ts` holds the movement and the shadows, `shaders.ts` the paper, the floor and the light, `scene.ts` the drawing, `play.ts` when it starts and stops. The script in `index.html` covers the page until it starts.

## Secret options

Press `]` on any page. The menu holds two switches, remembered per browser. **Opening** turns the paper map on the front page off. **AI prompts** is off by default. While it is off, a visitor meets nothing about them:

- no prompt bar on the sheets, no prompt buttons on the moodboard, no prompts in its exports
- no links to the research files on GitHub, because those files hold the prompts
- no remarks about a prompt inside the research text; `config/unsaid.json` lists the words the build leaves out, and the build says so when a new run needs more

The prompts sit in `public/data/prompts/`, which the browser only asks for once the switch is on. This hides them, it does not protect them: the repository is public. The menu is `src/ui/Secret.tsx`.

## Credits

Coast and borders: Natural Earth (public domain). Towns: GeoNames (CC BY 4.0) through `cities.json`. Photos: their authors on Wikimedia Commons. Typefaces: Sofia Sans Extra Condensed and Alegreya Sans (SIL Open Font License).
