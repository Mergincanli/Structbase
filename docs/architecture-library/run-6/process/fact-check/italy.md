# Fact check: process/parts/10_italy.md (IT-1 to IT-8)

**Compared:** about 420 cited statements (every inline citation outside field 13), the 32 example addresses and dates, the 125 source lines, the chapter table, all eight "Kit fit" sums, the 20 "Considered" paragraphs and the "Not documented" list, against `italy_centre`, `italy_northeast`, `italy_northwest`, `italy_south_islands`, `italy_1890_1943`, `industry_italy_iberia`, `italy_historic_r2`, `italy_south_r2`, `italy_modern_r2`, `italy_industry_r2` and `gap_italy`. About 715 figures were also run through a script that looks for each number near the same link in the notes; every remaining difference was a unit change (5.40 m for 540 cm) or a date written another way.
**Result:** 32 corrections in the chapter. `check_links.py`: 541 URLs and 0 problems before, 542 URLs and 0 problems after (one citation added).
**Not possible here:** the notes come from page summaries, so an error in a summary cannot be seen in this check.

## The four doubtful points

- IT-5 | 11 | Palazzo Utveggio's second front "via Siracusa or via Carducci" | The University of Palermo study of the building counts 3 bays on via Siracusa (italy_modern_r2, IT-5 Kit numbers and Examples); the regional Liberty guide says via Carducci (italy_south_islands, SO-5 F11) | fixed: via Siracusa now comes first with its reason, via Carducci stays as the other source's version
- IT-6 | 7 | EUR palace 51.6 m a side, or 57.75 m | One Wikipedia page gives both; the notes use 51.6 × 51.6 m for the outline and the bay, and mark 57.75 as doubtful (italy_1890_1943, IX-2 F4, F7) | left: the chapter already gives both, marks 57.75 as doubtful and calculates with 51.6
- IT-7 | 7, 11 | Sabaudia tower about 46 m (one source) | Wikipedia only; three more pages gave no height (italy_modern_r2, IT-7, note under Kit numbers) | left: the caution is in place
- IT-6 | 8, 11 | Naples post office partly destroyed in 1943 and rebuilt, parts not stated | Same; the notes do not say which parts (italy_modern_r2, IT-6 F8) | left: correct. It cannot be settled from the notes

## Fixed

- IT-1 | 5 Palette | "no page names the paints" | Centauro's article lists recurring façade paints, but only as codes (italy_centre, CE-1 F5) | fixed
- IT-1 | 6 Street furniture | stone slabs "are the traditional paving in Arezzo" | From today's rules, not a 1930s source (gap_italy, Paving) | fixed: "By today's city rules"
- IT-1 | 7 Kit fit | 8.0 m a floor, "cornice included" | The summary does not say whether the height includes the cornice (italy_historic_r2, IT-1 F4) | fixed: caution restored
- IT-1 | 7 Kit fit | stray space before a colon | typing slip | fixed
- IT-2 | 3 | small house "two to four windows across" | Types A to B1 have 2 to 5 window columns (italy_northeast, NE-2 F5 table) | fixed: two to five
- IT-3 | 6 Street furniture | two historic lamp types | "Their date is not given" (italy_historic_r2, IT-3 F6) | fixed: caution restored
- IT-3 | 7 | "Posts of 8.25 m at Casa Isolani and 7.60 m under Palazzo d'Accursio" | 7.60 m is the ceiling height, not a post (italy_northeast, NE-1 F7; italy_historic_r2, IT-3 Kit numbers) | fixed
- IT-3 | 9 | fronts "uncovered only from the 1970s on" | "uncovered or restored only from the 1970s on" (italy_northeast, NE-3 F9) | fixed
- IT-3 | 11 | Via Calmaggiore 25 and 27, no word on war damage | The card does not mention it, and Treviso was heavily bombed in 1944 (gap_italy, IT-3) | fixed: caution restored
- IT-3 | 12 | four-storey houses "standing on" an arcade (could be read as five levels) | Ground floor with arcade plus three upper floors (italy_historic_r2, IT-3 F4; gap_italy, IT-3) | fixed: the ground floor is the arcade
- IT-4 | 4 | Palazzo Trigona: terraces on the main body, pitched roofs "on the wings" | Terrace on the central body and the west wing, pitched on the other wings (italy_south_r2, IT-4 F4) | fixed
- IT-4 | 4 | "the tallest accents" are San Domenico and the two San Giorgio churches | ICOMOS calls them the peaks of the type, with no height given (italy_south_islands, SO-2 F4) | fixed: "the high points of the type"
- IT-4 | 5 | the show front cited to the Marzamemi card | That card covers the plainer walls; the show front is on the Sant'Eligio card (italy_south_islands, SO-2 F5; italy_south_r2, IT-4 F8) | fixed: citation added
- IT-4 | 6 Street furniture | asphalt stone "on Ragusa's list" | A list in today's plan rules (italy_south_islands, SO-2 F6) | fixed: "today's Ragusa plan"
- IT-4 | 7 Kit fit | storey at least 460 cm, then "add a 450 cm storey piece" | 240 + 20 + 200 = 460 | fixed: the piece stays 450 cm, and the text says it is 10 cm under the estimate
- IT-4 | 7 Kit fit | "Outer walls need 60 cm" | The survey average is 65 cm (italy_south_r2, IT-4 Kit numbers) | fixed: about 65 cm, the Catania average
- IT-5 | 2 | "the named houses" were built 1901 to 1906 | Casa Battaini is also named and has no building date, only a journal of 1910 (italy_modern_r2, IT-5 F4) | fixed: "the dated houses"
- IT-5 | 5 | ordinary Turin blocks, no date | "last years of the 1800s, eclectic or Liberty in detail" (italy_modern_r2, IT-5 F5) | fixed: "of the late 1800s"
- IT-5 | 7 Kit fit | "Rich Milan houses average 5.5 m a storey" | One house, single-building evidence (italy_1890_1943, IX-1 F7) | fixed
- IT-5 | 12 | "zinc-roofed kiosk" | The kiosk is covered in zinc (gap_italy, Newspaper kiosks), as field 6 says | fixed: "zinc-covered"
- IT-6 | 6, 12 | "deep square piers" of 120 cm by about 2 m | 120 cm wide and 193–210 cm deep, so not square in plan (italy_1890_1943, IX-2 F7) | fixed: "deep, square-cut piers"
- IT-6 | 7 Kit fit | EUR tier "about 8.3 m" | Base and top band are included, so the true tier is somewhat less (italy_1890_1943, IX-2 F7) | fixed: "at most about 8.3 m"
- IT-6 | 8 | cause of the Naples explosion | Poste Italiane says a German dynamite attack; Wikipedia says it is thought to have been timed mines (italy_1890_1943, IX-2 F8) | fixed: both are given
- IT-7 | 4, 12 | Grosseto's stair tower "between" two wings | The notes list two nearly symmetrical wings and a stair tower, without its position (italy_1890_1943, IX-3 F4) | fixed in both fields
- IT-7 | 8 | Latina's travertine blocks more than 10 cm thick | "estimated at" (italy_1890_1943, IX-3 F8) | fixed: caution restored
- IT-8 | table | shed columns 250–300 cm high | Measured in Friuli; none in Lombardy (italy_industry_r2, IT-8 Kit numbers) | fixed: place added, marked as an estimate
- IT-8 | 5 | pointed windows "between battlements" at Busto Arsizio | Large pointed windows, and a front with battlements (italy_industry_r2, IT-8 F5) | fixed
- IT-8 | 7 | Turin grids listed beside the sawtooth sizes | It is not clear which halls had the sawtooth (gap_italy, Found for other entries) | fixed: caution restored
- Considered | Umbertine block | Rome's blocks "of the same decades" reached 24 m by the rules of 1907–09 | Most of them were built under the rules of 1873 and 1887, which were not found (italy_centre, CE-4 F7) | fixed
- Considered | Colonie | "most of" Le Navi's pavilions demolished in the 1960s | About six and a half, early 1960s; how many there were is unclear, since a thesis counts five at first (italy_1890_1943, IX-7) | fixed: the source's figure
- Not documented | IT-4 | Ragusa's project page "opens only in a browser" | It "may" open in a browser (italy_south_r2, Not found) | fixed

## Left, doubtful

- IT-1 to IT-7 | 12 | the scene sets details of several towns in one named street | IT-1: benches of Palazzo Rucellai and a stone tower beside Palazzo Strozzi. IT-3: Bologna's brick, salmon wash, lanterns and edge slab in Treviso, and round arches (the Calmaggiore card gives no arch shape). IT-4: the Scicli corner in Noto. IT-5: Turin's oriel and kiosk and Casa Campanini's figures in via Malpighi. IT-6: Ferrara's posting slots and Bergamo's lamps in Brescia. IT-7: a stone tower with balcony (Sabaudia) and a clock (Massa) behind Grosseto's post office | left: each detail is sourced and belongs to the style, but no picture should be read as a portrait of that street. IT-7 is the boldest: no note puts a square tower in Grosseto
- IT-5 | 12 | shops in the base of the Casa Galimberti type | Round 1 was not sure that the "ground floor of shops" sentence is about this house (italy_1890_1943, IX-1 F4) | left: the chapter states it only in field 12
- IT-6 | 12 | arches "in pale stone" in Brescia | Base in *cornabò* stone and granite; no colour given (italy_1890_1943, IX-2 F5) | left: a photograph settles it
- IT-6 | 2, 11 | Naples 1928–36 | The Poste Italiane article says "built from 1936"; the notes say to keep 1928–36 (italy_modern_r2, IT-6 Examples) | left: follows the notes
- IT-6, IT-8 | 12 | "before wartime damage" for Brescia and Crespi | No war damage to either is in the notes | left: standard wording of the writer brief
- IT-3 | 2 | Trento was Austrian until 1918 | No citation in the entry; it comes from the writer brief, and the notes say it only of Trieste | left: true, but uncited
- IT-8 | 4, 7 | Crespi chimney 70 m | One source, no second found (italy_industry_r2, IT-8 Kit numbers) | left: cited to that source
- IT-4 | at a glance, 4 | "long, low palaces" | The two-storey, long form is sourced for upper Ragusa; Nicolaci and Trigona have four levels (italy_south_r2, IT-4 F4, Kit numbers) | left: field 4 gives "elsewhere two to four"
