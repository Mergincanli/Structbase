# Musti's base prompt for Runs 1 to 3 (exact words)

Copied on 17 December 2026 from Musti's first message in the thread "Research European architecture reference library" (13 December 2026), so writers can quote it word for word. Musti's rules of 16 December 2026 (`runs-1-3-rules.md`) replace "Up to 20 styles per country" and "up to 5 shared styles per overlapping pair" with up to 8 archetypes per country and up to 4 shared styles per pair, and refine the era rule.

## For each style

For each style, give:
1. Name in English and the local term.
2. Region(s) and period.
3. Building types it appears in (row house, corner shop, villa, farmhouse, factory and so on).
4. Silhouette and roof: shape, material, colour.
5. Facade: materials, colours, window and door shapes, gables, storey count.
6. Signature details, using the correct terms (for example Dutch gable stones (gevelstenen), keystones, cartouches, bay or oriel windows, shutters, cornices, ironwork).
7. Typical proportions: ceiling height and facade bay width, where sources give them.
8. How it looks damaged or ruined, and what is exposed underneath (timber frame, brick under render and so on).
9. Typical weathering and vegetation (copper patina, moss, ivy).
10. Notable architects or builders, including local and regional ones, such as in North Brabant. Mark uncertain attributions.
11. Two to four real examples (specific towns, streets or buildings), each with:
   - a Google Maps search link built from the exact address or building name, in the form https://www.google.com/maps/search/?api=1&query=Street+Name+Town, never with guessed coordinates
   - a Wikimedia Commons category or photo link with freely licensed images, only if you opened it and it actually shows this building or style
   - a Google Images search link for the style name plus the place
12. A one-paragraph Nano Banana 3 prompt that paints this style in my art style (described below).
13. Sources, preferring heritage registers (Rijksmonumentenregister, the Flemish Inventaris Onroerend Erfgoed, the French Mérimée database, national monument lists) and Wikimedia Commons.
14. Confidence: high, medium or low.

My art style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, like the attached Townhouse Quarter kit sheet.

Rules: cite a source for every factual claim. Include only links you actually opened, except the Google Maps and Google Images search links, which you build from names. Say plainly when something isn't documented online, and flag it as something I should research on the street myself. Distinguish a style from a building type.

Finish with:
1. A short section on which styles combine naturally in one believable town, like my target scene.
2. A shortlist of the 10 styles you'd build as game kits first, and why.
3. For each of those 10, two ready-to-paste prompts:
   a. A Nano Banana 3 prompt for a concept sheet in my style: the building intact, damaged and as an enterable ruin, plus its modular kit pieces laid out on paper, like the attached Townhouse Quarter sheet.
   b. An Astra prompt that turns that concept sheet into a modular Blender kit for Unreal Engine 5.9, using these rules: 400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant.

Deliver one document organised by country, then the overlap section, then the finish, plus a CSV with one row per style and one column per field above, with each kind of link in its own column.

## Run 1 — North Sea and West

Scope:
- Countries: the Netherlands, Belgium, Luxembourg, France (all of it, weighted toward the north and east) and Denmark.
- Up to 20 styles per country. If a country genuinely has fewer distinct styles, list fewer. Never pad or invent.
- Overlaps: where a style is shared across a border, list it once in an overlap section, with up to 5 shared styles per overlapping pair. Include overlaps with Germany as well (for example Alsace, or Danish and North German brick).
- Mainly 1500 to 1939, emphasising 1850 to 1930. Include vernacular houses, townhouses, shops, civic buildings, stations and industrial buildings.

## Run 2 — German-speaking and Alpine

Scope:
- Countries: Germany, Austria and Switzerland. Include northern Italy only through genuine overlaps (for example Ticino or South Tyrol).
- Up to 20 styles per country. If a country genuinely has fewer distinct styles, list fewer. Never pad or invent.
- Overlaps: where a style is shared across a border, list it once in an overlap section, with up to 5 shared styles per overlapping pair, including pairs with France, the Low Countries, Denmark, Poland, Czechia and Slovenia.
- Mainly 1500 to 1939, emphasising 1850 to 1930. Include vernacular houses, townhouses, shops, civic buildings, stations and industrial buildings.

## Run 3 — Central and Eastern Europe

Scope:
- Countries: Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia and Latvia (mainly Riga).
- Up to 20 styles per country. If a country genuinely has fewer distinct styles, list fewer. Never pad or invent.
- Overlaps: where a style is shared across a border, list it once in an overlap section, with up to 5 shared styles per overlapping pair, including pairs with Germany and Austria (for example the shared Habsburg look of the old Austro-Hungarian towns, or Hanseatic brick in Gdańsk and Riga).
- Mainly 1500 to 1939, emphasising 1850 to 1930. Include vernacular houses, townhouses, shops, civic buildings, stations and industrial buildings.
