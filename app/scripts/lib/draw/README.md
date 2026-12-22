# How the little buildings are drawn

Every entry has one line in `config/drawings.json`. The build turns that line into `public/data/draw/<id>.svg`,
which the map, the previews, the cards and the entry pages all use.

```
"1:NL-1": "row n=4 s=3/4/3/4 w=5.2 d=9 b=2 roof=stepped/neck/spout/bell wall=brick top=tile; water y=13 d=5"
```

`;` starts another object. Sizes are metres: **x** runs to the lower right, **y** to the lower left (towards the
viewer), **z** up. The order of the objects does not matter, because they are solids and are sorted in space.

To try a line, write it in `config/drawings.json`, run `npm run data` and open the SVG. A word the tool does not know
for an object, a colour, a window or a roof stops the build with its name.

## Rules that keep the drawings good

- **Nothing hovers.** A part with `z` must rest on something. `npm test` checks it; `hung` marks the few things that
  really hang, such as a gondola.
- **What stands in front is painted in front.** Solids are cut and sorted in space; trees, lamps and finials are sorted by the
  upright from their foot to their top. `npm test` looks through the paint of every drawing for a mistake. Use `tip=none` on a
  roof that carries a lantern.
- **Keep it simple.** About 40 windows at most: use fewer, larger bays (`b`, `bs`) than the real building has.
- **Show walls.** Eaves hide as many metres of wall as they stick out, so low houses need `eaves=.6` and `sh=3.3`.
- **One idea.** Draw the thing that gives the style away. Leave the rest out.

## Objects

| Word | What it is | Its own options |
|---|---|---|
| `house` | A box with a roof: nearly everything | see below |
| `row` | `n` houses side by side. Values split by `/` go from house to house; `x` means "not on this one" | `n`, and all of `house` |
| `tower` | A slim house with one window a side | as `house` |
| `drum` | Round or many-sided, with a turned roof | `r h s sides every wide` |
| `apse` | A round end | `r h sides` |
| `spirelet` | A ridge turret; `x y` is its middle | `w h` |
| `portico`, `canopy` | Columns under a roof; `canopy` is open all round | `n nd h r post beam` |
| `gallery` | A wooden gallery on posts | `n z d posts` |
| `steps` | Steps that climb towards the building, `side` for along it | `n h go land` |
| `wall`, `hedge` | A yard wall with an optional `gate=arch` or `flat`, or a `fence`; `side` runs it back | `w h gate gateAt gatew cap` |
| `stack`, `kiln`, `tank` | A chimney, a brick bottle, a tank | `r h smoke bands` |
| `viaduct` | Arches with a deck: bridges, dams | `n w h d pier rise rail` |
| `lattice`, `net` | A steel tower; Shukhov's towers | `h n top` · `r top tiers` |
| `cable`, `wheel`, `crane`, `sails`, `waterwheel` | Things on machines and mills | |
| `block` | Any box: piers, girders (`truss`), plinths | `w d h` |
| `slope` | A hillside behind a building | `h flat pipes` |
| `tree` | `kind=` round, fir, poplar, cypress, pine, palm, birch, bush | `k` for size |
| `boat`, `lamp`, `haystack`, `well` | Small things that give a place away | |
| `water`, `street`, `grass` | Laid on the ground first | `x y w d` |
| `ground` | What it all stands on: `kind=` town, earth, sand, grass, snow, stone, dock | |

## A house

- **Size**: `x y z w d`, `s` storeys, `sh` storey height, `gh` ground floor height, or `h` for the whole wall.
- **Walls**: `wall`, `upper` with `upperFrom`, `base` (ground floor), `plinth` with `plinthH`, `trim`, `belt`, `quoin`,
  `pilaster`, `rustic`, `stripes`, `pattern`, `tiles`, `timber` with `timberFrom` and `brace`, `jetty`, `infill`, `corner` (cut off).
- **Windows**: `b` and `bs` bays on the front and the side; `win`, `win0`, `wintop`, `sidewin` = sash, cross, tall, small, wide,
  band, grid, pair, twin, arch, seg, point, keel, horseshoe, trap, lunette, round, slit, none; `winw`, `winh`, `frame`, `shut`, `head`, `glass`.
- **Ground floor**: `ground` = shop, arcade, gate, garage; `sideground`; `door` (its bay, or none), `doorkind`, `doorCol`, `stoop`, `awning`, `shopcol`, `archcol`.
- **Roof**: `roof` = eaves, gable, hip, halfhip, low, thatch, chalet, mansard, shed, saw, barrel, pyramid, spire, flat, battlement,
  merlon, attic, wave, none; show gables stepped, neck, bell, spout, scroll, swoop, peak, pediment, round, bellcote, pinnacle, kokoshnik;
  turned roofs dome, onion, bulb, bell (with `sides`), helmet, cone, needle, ogee. `rh` is its height, `top` its cover, then `eaves`, `near`, `clip`, `deck`, `tip`, `gild`.
- **On the roof and the front**: `dorm` with `dormk dormw dormh dormAt dormCol`; `chim` with `chimAt chimCol pots`; `oriel` with
  `orielAt orielFrom orielCol orielRoof`; `balcony` with `balw balcol`; `clock`, `rose`, `sign`, `hoist`.

Positions such as `orielAt` are shares of the front, from 0 to 1; lists use `+` (`orielAt=.2+.8`). Colours are the names in
`PAINT` in `pen.mjs`.

## The files

`solid.mjs` holds the geometry: closed solids, the seams where they meet, and their order. `pen.mjs` holds the colours and
the hand: every line wobbles a little, and outlines swell and thin like ink. `walls.mjs`, `roofs.mjs` and `houses.mjs` build
houses; `props.mjs` builds everything around them.
