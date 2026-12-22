# Fact check: Bulgaria and Serbia (BG-1 to BG-5, SR-1 to SR-3)

- **Compared:** about 415 cited statements (261 Bulgaria, 154 Serbia), about 100 estimates, inferences and "not documented" lines, 32 examples with their map queries, 8 art prompts, both overview tables, and the "Considered" and "Not documented online" sections.
- **Against:** `bulgaria.md`, `serbia.md`, `bulgaria_r2.md`, `capitals_r2.md`, `industry_r2.md` (BG-6), `gap_balkans.md`, and `industry_east.md` (IE-5, IE-S2) for two "Considered" paragraphs. No web page was opened, so an error inside the notes would not show here.
- **Result:** 13 fixes, 14 doubtful points left unchanged.
- **Links:** `check_links.py` reports 0 problems before and after (Bulgaria 314 URLs before, 315 after, one citation repeated; Serbia 198).
- **Follow-up:** `process/parts/run7_digest.md` was cut from the old text. Build it again, since BG-2, BG-4 and SR-3 changed in fields it copies.

## Fixed

BG-4 | overview table | "Tall stone block of two to four low storeys with a light top floor jutting over it" | Ganeva's top floor is one of the storeys, not an extra one: yard, stone first floor, lath-and-plaster top floor (bulgaria.md, BG-4 F5); counts of 2 to 3 and 3 to 4 are totals (bulgaria.md F4; bulgaria_r2.md BG-4 Kit numbers) | fixed: "Tall house of two to four low storeys, stone below with a light top floor". **Kit number: storey count**
BG-4 | At a glance | stone block of two, three or four storeys, "and a lighter plastered top floor" on top | same as above | fixed: the top floor is now part of the count. **Kit number: storey count**
BG-4 | 11, Parashinkov House | "Three storeys with a symmetrical front" | "symmetrical, three storeys, built for brothers" (bulgaria.md, BG-4 F11); front or plan is not said | fixed: "Three storeys, symmetrical, built for brothers"
BG-2 | 6, lily frieze | no place given, "a blue ribbon framing the cornice" | "Dome cornice: blue lilies on an ochre ground ... framed by a blue ribbon" (bulgaria.md, BG-2 F6); the gap reading does not contradict it | fixed: "On the dome cornice". Changes where the trim piece goes
BG-2 | 12 | "a blue ribbon along the cornice" | same | fixed: "along the dome cornice"
BG-3 | 12 | the Kotel scene had "an oak door and forged iron fittings" in the yard wall | both are sourced for Bozhentsi only (bulgaria_r2.md, BG-3 F2 to F6), as the entry's own field 6 says | fixed: cut, the high stone wall stays
BG-5 | 2, Pomorie | "A smaller group of old houses" | "the Old Pomorie houses reserve" (bulgaria_r2.md, BG-5 Examples); no size or count is given | fixed: "A reserve of old houses"
BG-5 | 7, opening line | Tulev house without its caution | "No address, and no word on whether it stands today" (bulgaria_r2.md, BG-5 F2 to F6) | fixed: caution restored
BG-5 | 14 | "The boards, stone base and oriels are sourced for three towns" | boards and stone base for Nessebar, Sozopol and Pomorie; oriels for Nessebar only (bulgaria.md BG-5 F5; bulgaria_r2.md BG-5 F2 to F6) | fixed
SR-3 | 7, Kit fit | "five to seven log courses of 30–40 cm (estimate: ...)" | plank heights come from log churches (gap_balkans.md, SR-3, "Read this first"); log size of a house is not documented (capitals_r2.md, SR-3 Kit numbers) | fixed: "estimate from the church planks". **Kit number: course height**
SR-3 | 7, Kit fit | "The logs are far thinner than the 40 cm wall", stated as fact for houses | only the church planks are known, from 5 cm, upper figure garbled (gap_balkans.md, SR-3 Kit numbers); house log thickness "not found" (serbia.md, SR-3 F7) | fixed: now an estimate from the church planks. **Kit number: wall thickness**
SR-2 | 14 | "Mass, stone, sizes and damage are sourced for all four buildings to some degree" | no stone and no size for the Ministry of Finance (serbia.md, SR-2 F5 and F7; capitals_r2.md) | fixed: the Ministry is named as the exception
Considered, Bulgaria | tobacco warehouses | "Long, undivided ... side by side" cited to Margaritov only | "undivided", side by side: Delgyanski 2023 (industry_east.md, IE-5 F4) | fixed: Delgyanski citation added

## Points to settle

BG-1 | 4, roof pitch | 18 to 22 degrees (Cherneva), 23–25 % = 13 to 14 degrees (Plovdiv study, doubtful), use 20 | bulgaria.md BG-1 F4; bulgaria_r2.md general table; sums checked (arctan 0.23 = 13.0, arctan 0.25 = 14.0) | right, unchanged
BG-3 | 4, roof pitch | Kotel sizes give 16 to 17 degrees, the same study says 20 to 25; tile 18 to 22; slabs 15 to 18 or 20 to 22; use 20 | bulgaria.md BG-3 F4; bulgaria_r2.md; gap_balkans.md Kit numbers. Sums checked for the pairs 1.50 over 10 m (16.7) and 1.70 over 12 m (15.8); the widest mix of the four figures would be 14 to 19 | right, unchanged. The gap pass replaced round 2's separate 16 degree slab roof with one roof of 20
BG-4 | 4, roof pitch | slabs 15 to 18 (Cherneva) or 20 to 22 (Gekov), use 20 | bulgaria_r2.md BG-4; gap_balkans.md Kit numbers | right, unchanged. Both are general or mountain figures, not measured at a Rhodope house
BG-2 | 8, lost wing of the baths | southern wing lost (Hidden Architecture) against north wing damaged and restored (Wikipedia), "one side wing" | bulgaria.md BG-2 F8; capitals_r2.md BG-2 F8, "not settled". The title of the city's report of 2018 names the north and east wings, but nobody could read it | conflict stays open, chapter right
SR-2 | 2, 4, 7, Palace Albanija | dates 1938–39 or 1937 to 1939–40; 52 m to the cornice (builder, 1939) or 53 m; 13 floors; tower of five floors or four; 4.0 m a floor | serbia.md SR-2 F4, F7; capitals_r2.md SR-2 F2, Kit numbers; 52 ÷ 13 = 4.0, 13 × 3.5 = 45.5 | right, both figures given, unchanged
SR-3 | 4, 5, 7, church figures | roof ratios 0.86 and 0.26, eaves up to 1.5 m, planks, footings, shingles, low doors, whitewash and ornament colours | all from log churches (gap_balkans.md, SR-3); already labelled so in fields 4, 5 and 7, except the two Kit fit sentences above. From houses or huts: wall of about 2 m, 4.70 × 3.25 m, 3–4 m square, 30 × 40 cm and 30 × 15 cm openings | settled. Sums checked: about 60 and 27 degrees; 3 m × tan 50 = 3.6 m; 5.6 ÷ 3.5 = 1.6
BG-4 | 4, storeys of Kovachevitsa | three and four (travel page) or two and three (estate agent) | later reading: 3 and 4 (bulgaria_r2.md), supported by the BNR page, which calls so many storeys rare in Revival houses; earlier: 2 or 3 (bulgaria.md) | both given in field 4. The art prompt uses the later reading. Three is the only count that both pages share

## Doubtful, left unchanged

BG-1 | 1 | *erker*, and "the late town house of the National Revival", cited to In Your Pocket | the notes credit that page with *hayet* and *alafranga* only (bulgaria.md, BG-1 F1) | left: harmless, probably on the same page
BG-5 | 1 | "the Black Sea house of the National Revival" cited to Gekov | no source is named for it in bulgaria.md, BG-5 F1; the link log credits Gekov with the regional types | left
BG-2 | 11, Holy Synod | colour samples of 1922 belong to the Synod | round 1 gave them to the Theological School, the gap pass gives them to the Synod, both from Ivanova | left: the later reading wins
BG-2 | 10 | only Tachev is named for the friezes of the baths | a second page adds St. Dimitrov as co-designer of the ceramics (capitals_r2.md, BG-2 F6) | left: an omission, not an error
BG-4 | 12 | grey-brown stone walls below the top floor | Ganeva has the first floor in plastered stone masonry (field 5) | left: Kovachevitsa is described as stone houses, plaster there is not mentioned
BG-5 | 7, Kit fit | two floors, 5.5 m | the Tulev house has a half-basement, a first floor and a living floor (bulgaria_r2.md); it is not said on which level the cart doors are | left: the sum is right for the two-storey type
BG-5 | 12 | two windows bricked up in the late 1930s | sourced only as "by the 1950s" (bulgaria_r2.md, BG-5) | left: may be too early for the scene
BG-5 | 12 | balcony with a "timber" railing | the notes give a balcony with a railing, no material | left: likely, not sourced
SR-1 | 12 | Vranje under "a simple pitched roof in clay tile", sashes of timber | both sourced for Belgrade buildings in general (serbia.md, SR-1 F4, F5); the roof of the Vranje office is not described anywhere | left: check a photograph before modelling this roof
SR-1 | 12 | a blank panel over the entrance at Vranje | such a panel is sourced for Vuk Foundation House and the Patriarchate, not for Vranje | left: draws nothing definite
SR-2 | 12 | neighbours on Terazije with set-back top floors, four and five storeys | general rule for 1930s flats, examples in other streets; named Terazije neighbours include Palace Atina, two floors and a loft (capitals_r2.md, SR-2 F4, F5) | left: the type is right, the street is a guess
SR-2 | 11, Niš | no word on the damage of 1999 | roof and upper floor of the library damaged in 1999, roof repaired in 2003 (gap_balkans.md, SR-2) | left: an omission; the later copper roofs are flagged
SR-3 | 12 | "large split shingles" | size of shingles known from churches only (gap_balkans.md, SR-3) | left: no figure is given in the prompt
SR-3 | table, At a glance, 12 | roof taller than the walls | reasoning, no source gives a ratio (serbia.md, SR-3 F14) | left: field 4 marks it as an estimate
