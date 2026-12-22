# Reference library Run 8: building styles of Turkey, 1905 to 1935

## How to read this library

This is Run 8 of the reference library: 24 real building styles of Turkey as its streets stood between 1905 and 1935, from the last years of the Ottoman Empire to the first of the Republic, described so that they can be drawn and built as modular kits for an alt-history dieselpunk "living comic" city. The research and the report were done on 22 December 2026.

### What is in it

- **Three chapters.** City streets (10 styles: Istanbul, İzmir, Ankara), the regions (9) and railways, piers and industry (5). Each style has the same fourteen fields: name and local term; regions and period; building types; silhouette and roof; facade, with its palette; signature details, with street furniture; typical proportions against the kit grid; damaged and ruined look; weathering and vegetation; architects; seven to ten real buildings with links; a Nano Banana 3 prompt; sources; and confidence. Each chapter ends with the candidates that were considered and not given a slot.
- **Finish.** Three street mixes of buildings that stood in the same city in the same years (Istanbul about 1912, İzmir about 1930, Ankara about 1930), more mixes from the regions, mixes to avoid, the ten styles to build first and why, and for each of the ten a Nano Banana 3 concept-sheet prompt and an Astra kit prompt with the kit rules.
- **Not documented online.** Everything the research looked for and could not find, with the archive, thesis or street where it may be found.
- **Two CSV files.** `run8_styles.csv` has one row per style and one column per field; `run8_examples.csv` has one row per real building, 213 in all. Both have exactly the columns of the files of the other runs.

### The styles at a glance

| Code | Style | Category | Chapter | Real storey vs 350 cm | Confidence | Build first |
|---|---|---|---|---|---|---|
| TR-1 | National-style civic palace, Ankara and the provinces (*Birinci Ulusal Mimarlık*, *hükümet konağı*) | Expressive 1870–1939 | City streets | About 400 to 450 cm (estimate), so 350 cm is too low | Medium | 3 |
| TR-2 | Istanbul national-style office block (*han*) | Expressive 1870–1939 | City streets | Upper floors fit (about 350 cm, estimate); ground floor 480 to 500 cm (estimate), or about 840 cm at the First Vakıf Han, probably with its mezzanine | High | 1 |
| TR-3 | National-style apartment block, Istanbul and Ankara (*apartman*, *vakıf apartmanı*) | Urban or civic | City streets | Fits above a 500 cm shop floor in Istanbul (estimate: 23 m over six storeys); no figure for Ankara | Medium |  |
| TR-4 | Istanbul Art Nouveau apartment house (*Art Nouveau apartmanı*) | Expressive 1870–1939 | City streets | Fits: about 348 cm per level in the one measured house, or 406 cm if its basement is not counted (both estimates) | Medium | 6 |
| TR-5 | Wooden summer mansion and waterside house (*köşk* and *yalı*) | Expressive 1870–1939 | City streets | Much taller: about 430 to 460 cm (estimate from one measured house) | High |  |
| TR-6 | Istanbul row house with bay window (*cumbalı sıra ev*) | Urban or civic | City streets | Not documented; keep 350 cm as an assumption | Medium |  |
| TR-7 | İzmir bay-window terrace (*Sakız tipi ev*) | Urban or civic | City streets | Not documented; keep 350 cm as an assumption | Medium | 8 |
| TR-8 | İzmir boulevard bank and han (*banka*, *han*) | Expressive 1870–1939 | City streets | Not measured; borrowed from Istanbul: about 350 cm above a 480 cm ground floor (estimate) | Medium | 4 |
| TR-9 | Istanbul Art Deco apartment house (*Art Deco apartmanı*) | Expressive 1870–1939 | City streets | No storey height documented; keep 350 cm (five floors = 17.5 m, estimate) | Medium |  |
| TR-10 | Ankara state block (*bakanlık binası*) | Expressive 1870–1939 | City streets | Taller: 400 to 500 cm in the original drawings of one ministry | Medium | 7 |
| TR-11 | Timber-frame Anatolian town house (*hımış ev*) | Regional or vernacular | The regions | Small house lower than 350 cm (about 275 and 320 cm), mansion taller (about 370 to 405 cm), both estimates | High | 5 |
| TR-12 | Black Sea timber-cell house with granary (*göz dolma ev*) | Regional or vernacular | The regions | Not documented; probably lower than 350 cm (estimate: 300 cm on a 250 cm stone base) | Medium |  |
| TR-13 | Mardin and Midyat carved limestone house, with Gaziantep and Urfa as the flat-land variant (*Mardin evi, taş konak*) | Regional or vernacular | The regions | Taller: upper-floor ceilings in Midyat mostly 400 to 500 cm | High | 9 |
| TR-14 | Diyarbakır black basalt courtyard house (*Diyarbakır evi, bazalt avlulu ev*) | Regional or vernacular | The regions | Taller: open rooms 418 to 537 cm high, storey heights not found online | Medium |  |
| TR-15 | Russian-built stone town of Kars and Ardahan (*Rus dönemi yapıları*) | Urban or civic | The regions | Not documented; 3 m doors point to 350 to 400 cm (estimate) | Medium |  |
| TR-16 | Carved stone mansion of Cappadocia and Kayseri (*taş konak*) | Regional or vernacular | The regions | Not documented online; keep 350 cm as an assumption | Medium |  |
| TR-17 | Aegean Greek stone town house (*Rum evi, taş ev*) | Regional or vernacular | The regions | Fits closely: 350 cm or more on the floor people live on, 190 to 200 cm for the service floor | Medium |  |
| TR-18 | Antakya courtyard house and avenue front of the 1920s and 1930s (*Antakya evi, manda dönemi konutu*) | Urban or civic | The regions | Ground floor taller: 420 to 432 cm clear in one house | Medium |  |
| TR-22 | Erzurum stone house with timber bands (*Erzurum evi*) | Regional or vernacular | The regions | Upper floor fits (about 350 cm on average, if that runs floor to floor); ground floor about 30 cm more | High | 10 |
| TR-19 | Railway station of 1905 to 1915 (*istasyon binası*, *gar*) | Industrial or infrastructure 1870–1939 | Railways, piers and industry | 336 cm and a 355 cm room height, only from one office at Çumra: roughly fits; the terminus is far taller | Medium |  |
| TR-20 | National-style ferry pier and station (*vapur iskelesi*, *istasyon*) | Industrial or infrastructure 1870–1939 | Railways, piers and industry | 436 to 442 cm on the ground floor of the one measured pier; about 470 cm with the floor (estimate), a third taller | Medium |  |
| TR-21 | Power station, gasworks and works hall, with the first sugar factories as a variant (*elektrik santrali*, *gazhane*, *şeker fabrikası*) | Industrial or infrastructure 1870–1939 | Railways, piers and industry | Clear rooms of 300 to 400 cm, office storeys of about 417 cm: a fifth taller | Medium | 2 |
| TR-23 | Soviet-designed textile works, Kayseri and Nazilli (*Sümerbank bez fabrikası*, *basma fabrikası*) | Industrial or infrastructure 1870–1939 | Railways, piers and industry | Halls 5 to 9.15 m high, about one and a half to two and a half storeys; housing heights unknown | Medium |  |
| TR-24 | Aegean stone oil and soap works with chimney (*zeytinyağı fabrikası*, *sabunhane*) | Industrial or infrastructure 1870–1939 | Railways, piers and industry | About 375 to 400 cm a storey (estimate): 25 to 50 cm taller | Medium |  |

### Codes, categories and the rules for the list

- **Codes.** TR is Turkey. The numbers run by chapter except TR-22, the Erzurum house, which took over a code that became free.
- **Categories.** Regional or vernacular (7 styles), urban or civic (5), expressive 1870–1939 (7) and industrial or infrastructure 1870–1939 (5).
- **More than eight.** Other countries have at most eight styles. Turkey has 24, because it has a run of its own.
- **Period.** 1905 to 1935. A regional type counts when it was still being built or was the ordinary street picture in those years. Buildings that are a little older or undated are marked "stand-in" in the example lists.
- **Modernism, sorted by look.** In: the First National style, Art Nouveau, Art Deco with bays, curves or ornament, heavy stone state buildings, and factories in brick or concrete. Out: plain white boxes. TR-9 gives three visible rules for the border between Art Deco and a plain flat of the 1930s.
- **Today's borders.** Kars and Ardahan were Russian until the end of the First World War, and Antakya was under French mandate until 1938–39. Both are in.
- **Who built it.** Many of these streets were built and lived in by Greek, Armenian, Jewish, Levantine, Syriac, Kurdish and Russian people as well as Turks. The entries say so where the sources do.
- **Flags and insignia.** Every prompt keeps flags, emblems, monograms and portraits blank or blurred, and the kit prompts ask for blank panels only.

### How the research was done

- **Two rounds.** Six researchers in round 1 covered Istanbul, Ankara with Central Anatolia, İzmir with the Aegean, the Black Sea with Kars and Erzurum, the south and south-east, and railways with industry. After round 1 the list was fixed with the help of about 200 photographs. Seven assignments in round 2 then looked only for what the fixed list lacked: measurements, dated buildings with an address, damage, colours and street furniture. Round 1 used 166 web searches and about 270 page reads, round 2 used 181 and about 280.
- **Turkish sources first.** Most pages were in Turkish. The best ground were theses with measured drawings from Istanbul Technical University, Middle East Technical University, Fatih Sultan Mehmet, Uludağ and Gebze universities, and journal articles on DergiPark, the national journal platform; about four in ten of the pages cited are DergiPark articles. The Goethe-Institut's Ankara pages carry the state blocks. Salt Research, the largest open image archive for this period, was used almost only for leads, because its pictures may not be copied; one photocard from Kars is cited (TR-15).
- **How pages were read.** Pages were read through a tool that returns a summary rather than the exact words, and very long theses only up to about 100,000 characters. "Not given" therefore means "not in the part that could be read". Check a figure against the page before you print it.
- **Photographs.** About 550 small pictures on Wikimedia Commons were looked at for colours, storey counts and outlines. Colours are today's, often after a restoration. What was seen is in `research-notes/photo_notes.md`.
- **Fact check.** Six separate readers compared about 2,450 statements with the research notes, entry by entry, and corrected 143: mostly dropped cautions, a few wrong sizes and misplaced citations. A seventh reader then compared the finish and this chapter with the corrected entries (about 1,130 statements, 36 edits). The logs, with the doubtful points left open, are in `process/fact-check/`.

### Links

- **Only opened pages.** Every link to a source points to a page that a researcher actually opened. A script checked all 2,124 links to sources and Wikimedia Commons in this document against the logs; none falls outside them.
- **Search links.** The Google Maps and Google Images links are searches built from building names or addresses. They were not opened, and the Maps links never use coordinates.
- **Photo links.** Every Wikimedia Commons category was checked through the Commons database on 22 December 2026. Of the 213 buildings, 81 link to a category or file of their own, 57 to a wider one (their street, quarter, or type of house; the line says which) and 75 have none. Commons categories that turned out to show later buildings, such as the ones for Ankara's Court of Cassation and Court of Accounts, are left out.

### Confidence, gaps and the kit grid

- **Ratings.** Five entries are High: Istanbul's office block (TR-2), the wooden mansion (TR-5), the timber-frame town house (TR-11), the Mardin house (TR-13) and the Erzurum house (TR-22). The other 19 are Medium. Each rating says which fields are solid and which are thin.
- **Thin everywhere.** Window sizes of the civic palaces, İzmir's banks and the state blocks, storey heights of the ordinary apartment houses, weathering, and street furniture. Lamps, paving and kiosks have hardly been written about.
- **Dates.** Four types have no house with both an address and a year after 1905: Istanbul's row house (TR-6), İzmir's terrace (TR-7, whose one house of 1911 has no known address), the Aegean stone house (TR-17) and, among private houses, Diyarbakır (TR-14). They are in because the sources say the type carried on, and the entries say how sure that is.
- **6 February 2023.** The earthquakes destroyed or damaged much of old Antakya (TR-18) and hurt Gaziantep (TR-13). The entries describe the streets as they stood before 1935 and give the state of each building as far as it was found.
- **The kit grid.** The kit uses a 400 cm bay, a 350 cm storey and a 40 cm wall. Istanbul's office block (upper floors), the Art Nouveau house and the upper floor in Erzurum fit it well. Taller pieces are needed for the civic palace and the state block (400 to 450 cm), for Mardin (about 525 cm for the main floor) and for the piers (about 440 to 470 cm); lower ones for the timber-frame house (about 275 and 320 cm). Many of these figures are estimates, and the entries show the sum.

## City streets

Ten styles of Istanbul, İzmir and Ankara between 1905 and 1935. Four belong to one movement, the First National style, with its pointed arches, tile panels and deep eaves, and show it on four different bodies: the civic palace (TR-1), the office block of Istanbul (TR-2), the apartment block (TR-3) and the low corner bank of İzmir (TR-8). Beside them stand Istanbul's Art Nouveau and Art Deco apartment houses (TR-4, TR-9), its wooden mansions and its row houses (TR-5, TR-6), İzmir's bay-window terrace (TR-7) and the heavy state blocks of the new capital (TR-10).

| Code | Style | Category | Silhouette in one line | Real storey vs 350 cm | Confidence |
|---|---|---|---|---|---|
| TR-1 | National-style civic palace, Ankara and the provinces | Expressive 1870–1939 | Long symmetrical block, low tiled hipped roof on wide eaves; dome or corner towers in Ankara | About 400 to 450 cm (estimate), so 350 cm is too low | Medium |
| TR-2 | Istanbul national-style office block | Expressive 1870–1939 | Tall, tight stone or rendered block: arched base, bay on consoles, tile panels, deep eaves, sometimes a corner dome or tower | Upper floors fit (about 350 cm, estimate); ground floor 480 to 500 cm (estimate), or about 840 cm at the First Vakıf Han, probably with its mezzanine | High |
| TR-3 | National-style apartment block, Istanbul and Ankara | Urban or civic | Four to seven storeys over shops, bays or half-round projections, wide tiled eaves; courts and lanes in Istanbul | Fits above a 500 cm shop floor in Istanbul (estimate: 23 m over six storeys); no figure for Ankara | Medium |
| TR-4 | Istanbul Art Nouveau apartment house | Expressive 1870–1939 | Five or six storeys in one flat masonry wall, broken by bays and iron balconies, plant relief above a stone ground floor, sometimes a rounded corner | Fits: about 348 cm per level in the one measured house, or 406 cm if its basement is not counted (both estimates) | Medium |
| TR-5 | Wooden summer mansion and waterside house | Expressive 1870–1939 | Boarded timber house on a masonry base, with a broken roof, a turret or raised gable and deep eaves hung with fretwork | Much taller: about 430 to 460 cm (estimate from one measured house) | High |
| TR-6 | Istanbul row house with bay window | Urban or civic | Narrow party-wall front of three or four storeys, with a closed bay on the first floor and a balcony above it | Not documented; keep 350 cm as an assumption | Medium |
| TR-7 | İzmir bay-window terrace | Urban or civic | Two-storey terrace house on a raised basement, with a recessed iron door to one side and a timber bay on iron brackets in the middle | Not documented; keep 350 cm as an assumption | Medium |
| TR-8 | İzmir boulevard bank and han | Expressive 1870–1939 | Long, low corner block of two to four storeys with a dome or round or octagonal tower on the corner and wide eaves | Not measured; borrowed from Istanbul: about 350 cm above a 480 cm ground floor (estimate) | Medium |
| TR-9 | Istanbul Art Deco apartment house | Expressive 1870–1939 | Five-floor rendered block with a stepped parapet, a closed bay stack that is often off the axis, cut corners and an ornamental iron-and-glass door | No storey height documented; keep 350 cm (five floors = 17.5 m, estimate) | Medium |
| TR-10 | Ankara state block | Expressive 1870–1939 | Very long, low, flat-topped stone and render block with equal windows and a stone centre; Egli's schools show a tiled roof | Taller: 400 to 500 cm in the original drawings of one ministry | Medium |

### TR-1 · National-style civic palace, Ankara and the provinces (*Birinci Ulusal Mimarlık*, *hükümet konağı*)

**Category:** Expressive 1870–1939
**At a glance:** A long, symmetrical public block with a stepped-forward centre, pointed arches, turquoise tile and a low tiled roof on very wide eaves; in Ankara a dome or corner towers can sit on top.

#### 1. Name and local term
- **Names in use:** *Birinci Ulusal Mimarlık Dönemi* (First National Architecture Period) and, in the provinces, *hükümet konağı* (government house) ([Trabzon Government House article](https://dergipark.org.tr/en/download/article-file/3978295); [Aşit Büyükkırcalı 2021, HKU thesis](https://openaccess.hku.edu.tr/bitstreams/28cb3c8e-5eef-417e-9af8-dd056e8002bb/download)).

Style, not building type: one body, wide eaves, pointed arches and tile inserts make the style, and it covers parliaments, museums, hotels, banks, schools and government houses.

#### 2. Regions and period
- **Ankara:** 1920 to 1930, among them the domed and towered palaces ([Gür 2019, Periodica Polytechnica](https://pp.bme.hu/ar/article/download/12159/8313); [Aşit Büyükkırcalı 2021, HKU thesis](https://openaccess.hku.edu.tr/bitstreams/28cb3c8e-5eef-417e-9af8-dd056e8002bb/download)).
- **Provinces:** from Mesudiye, 1907 to 1910 ([Mesudiye Government House](https://dergipark.org.tr/tr/download/article-file/5293517)), to Trabzon, opened on 29 October 1933 ([Trabzon Government House article](https://dergipark.org.tr/en/download/article-file/3978295)).
- **Peak:** eight of the ten examples in field 11 date from 1923 to 1933.

#### 3. Building types
- **Government house:** eight windows across the front and five on each side in Trabzon ([Trabzon Government House article](https://dergipark.org.tr/en/download/article-file/3978295)).
- **Parliament and hotel:** the Second Assembly and Ankara Palas have two floors over a basement ([Aşit Büyükkırcalı 2021, HKU thesis](https://openaccess.hku.edu.tr/bitstreams/28cb3c8e-5eef-417e-9af8-dd056e8002bb/download)).

#### 4. Silhouette and roof
- **Body:** a symmetrical rectangle whose entrance and side parts step forward ([Trabzon Government House article](https://dergipark.org.tr/en/download/article-file/3978295)). In the Türk Ocağı the centre rises to three storeys between two-storey sides ([five Ankara works of Koyunoğlu](https://dergipark.org.tr/tr/download/article-file/2692468)).
- **Provincial roof:** hipped, in Marseille tiles with wide eaves in Trabzon ([Trabzon Government House article](https://dergipark.org.tr/en/download/article-file/3978295)), in curved *alaturka* tiles in Mesudiye ([Mesudiye Government House](https://dergipark.org.tr/tr/download/article-file/5293517)). Konya's high school adds a corner tower at each end ([Küçükköroğlu 2014, Konya tiles](https://dergipark.org.tr/download/article-file/260952)).
- **Ankara roof:** Ankara Palas has towers with hipped roofs ([Aşit Büyükkırcalı 2021, HKU thesis](https://openaccess.hku.edu.tr/bitstreams/28cb3c8e-5eef-417e-9af8-dd056e8002bb/download)) and a lead-covered timber dome that carries nothing ([Gür 2019, Periodica Polytechnica](https://pp.bme.hu/ar/article/download/12159/8313)). Photographs show two low square corner towers and a pale ribbed dome over the entrance ([Commons: Ankara Palas](https://commons.wikimedia.org/wiki/Category:Ankara_Palas)).
- **Chimneys:** eight tall rectangular ones on Ankara's Survey Directorate in old photographs ([Sunay 2018, Harita Umum Müdürlüğü](https://dergipark.org.tr/en/download/article-file/2153745)).

#### 5. Facade
- **Stone:** pink Ankara stone on the Second Assembly ([Gür 2019, Periodica Polytechnica](https://pp.bme.hu/ar/article/download/12159/8313)), two-coloured cut stone in Konya ([Küçükköroğlu 2014, Konya tiles](https://dergipark.org.tr/download/article-file/260952)).
- **Stone below, plaster above:** andesite, then imitation-stone plaster and limestone, with marble columns and window frames, at the Ethnography Museum ([Ceylan & Aydın 2024, Ethnography Museum columns](https://dergipark.org.tr/en/download/article-file/3905083)).
- **Render:** the Survey Directorate is plastered brick, once grey, now a pinkish light red ([Sunay 2018, Harita Umum Müdürlüğü](https://dergipark.org.tr/en/download/article-file/2153745)). Ankara Palas is mustard-yellow today, as photographs show ([Commons: Ankara Palas](https://commons.wikimedia.org/wiki/Category:Ankara_Palas)).
- **Windows:** flat-arched below, low pointed above, a larger one over the door in Trabzon ([Trabzon Government House article](https://dergipark.org.tr/en/download/article-file/3978295)).

**Palette:** pink-grey andesite, mustard-yellow, pale red or white render, lead grey, orange-red roof tile, with turquoise, cobalt and brick-red wall tile (reading of the sources; the mustard-yellow is from photographs).

#### 6. Signature details
- ***Saçak* (wide eaves):** on Kemalettin's drawing of 1913 for Bandırma, never built, *eli belinde* corbels (literally "hands on hips") stand between every two windows and at each corner ([Bandırma Government House design](https://acikerisim.alanya.edu.tr/bitstreams/8a6870cd-915f-46aa-b768-9118f6590404/download)).
- ***Sivri kemer* (pointed arch):** one big arch with turquoise tiles marks the door of Ankara Palas ([Commons: Ankara Palas](https://commons.wikimedia.org/wiki/Category:Ankara_Palas)); the Ethnography Museum has a porch of three arches on four columns ([Ceylan & Aydın 2024, Ethnography Museum columns](https://dergipark.org.tr/en/download/article-file/3905083)).
- ***Çini* (tile):** plain turquoise at the corners of Trabzon's upper windows, none at the rear ([Trabzon Government House article](https://dergipark.org.tr/en/download/article-file/3978295)).
- ***Mukarnas* (stalactite) capitals:** at Konya's high school ([Küçükköroğlu 2014, Konya tiles](https://dergipark.org.tr/download/article-file/260952)) and the Eskişehir bank ([Eskişehir Ziraat Bankası article](https://dergipark.org.tr/en/download/article-file/1233420)).
- **Medallion over the door:** leave it as a blank relief field.

**Street furniture:** Ankara's streets were mostly unpaved about 1920, trees were planted around the town from that year, and in 1923 only 200 lamps could be lit ([TÜBA chapter on Ankara 1919–23](https://tuba.gov.tr/files/yayinlar/tarih-serisi/TUBA-978-625-8352-74-0_ch07.pdf)). Estimate for the 1920s: rolled earth, stone kerbs on the main street only, young trees, very few lamps.

#### 7. Typical proportions

| Element | Figure | Building |
|---|---|---|
| Front width | about 21 m | Bandırma drawing, never built ([Bandırma Government House design](https://acikerisim.alanya.edu.tr/bitstreams/8a6870cd-915f-46aa-b768-9118f6590404/download)) |
| Front width | 24.7 m | Mesudiye ([Mesudiye Government House](https://dergipark.org.tr/tr/download/article-file/5293517)) |
| Overall size | about 43 × 33 m, 12 m high, three levels | Survey Directorate ([Sunay 2018, Harita Umum Müdürlüğü](https://dergipark.org.tr/en/download/article-file/2153745)) |
| Eaves; ground-floor wall | about 100 cm; 50 cm | Bandırma drawing, never built ([Bandırma Government House design](https://acikerisim.alanya.edu.tr/bitstreams/8a6870cd-915f-46aa-b768-9118f6590404/download)) |
| Plinth | about 60 cm; 75 cm | Bandırma drawing, never built ([Bandırma Government House design](https://acikerisim.alanya.edu.tr/bitstreams/8a6870cd-915f-46aa-b768-9118f6590404/download)); Balıkesir school ([Ağan 2025, Balıkesir](https://acikerisim.balikesir.edu.tr/bitstreams/34fb4931-6884-4148-b9c3-d5090020e1bd/download)) |
| Step in the front | centre back 150 cm, sides forward 150 cm | Konya high school ([Küçükköroğlu 2014, Konya tiles](https://dergipark.org.tr/download/article-file/260952)) |
| Porch columns | 455 cm high, 252 cm between capitals | Ethnography Museum ([Ceylan & Aydın 2024, Ethnography Museum columns](https://dergipark.org.tr/en/download/article-file/3905083)) |
| Main door | 230 cm wide | Mesudiye ([Mesudiye Government House](https://dergipark.org.tr/tr/download/article-file/5293517)) |

No window size is documented online for this style. For comparison only: the neo-classical Greek school of 1905 in Kırklareli has first-floor windows 128 to 132 cm wide ([Demirli 2010, Kırklareli Greek school](https://polen.itu.edu.tr/bitstream/11527/4395/1/11173.pdf)).

**Kit fit:** 350 cm is too low. Estimate: 12 m ÷ 3 levels = 4.0 m a level at the Survey Directorate, if the 12 m runs to the eaves; so use a 400 to 450 cm main floor, and 350 cm plus a 50 cm tile band (400 cm) above. Fronts, also estimates: 21 ÷ 4 = 5.25, so five bays; 24.7 ÷ 4 = 6.2, so six; 43 ÷ 4 = 10.75, so eleven.

#### 8. Damaged and ruined look
- **Ruin model, a comparison:** the Greek school in Kırklareli burned on 14 December 2005. The timber roof went completely, most timber floors fell in, and stone and brick walls stand over rubble and soil ([Demirli 2010, Kırklareli Greek school](https://polen.itu.edu.tr/bitstream/11527/4395/1/11173.pdf)).
- **Under the surface:** brick at the Survey Directorate ([Sunay 2018, Harita Umum Müdürlüğü](https://dergipark.org.tr/en/download/article-file/2153745)), a concrete frame at Ankara Palas ([Gür 2019, Periodica Polytechnica](https://pp.bme.hu/ar/article/download/12159/8313)).
- **First losses:** chipped, cracked and spalling tiles on Konya's post office ([Küçükköroğlu 2014, Konya tiles](https://dergipark.org.tr/download/article-file/260952)); in Eskişehir the cornice was later removed ([Eskişehir Ziraat Bankası article](https://dergipark.org.tr/en/download/article-file/1233420)).

#### 9. Weathering and vegetation
- **Patched tiles:** Konya's high school had tiles replaced over time in another turquoise ([Küçükköroğlu 2014, Konya tiles](https://dergipark.org.tr/download/article-file/260952)).
- **Stains and plants:** not documented online.

#### 10. Architects and builders
- **Vedat Tek:** Second Assembly ([Aşit Büyükkırcalı 2021, HKU thesis](https://openaccess.hku.edu.tr/bitstreams/28cb3c8e-5eef-417e-9af8-dd056e8002bb/download)).
- **Kemalettin:** finished Ankara Palas ([Yavuz 1981, Mimar Kemalettin](https://open.metu.edu.tr/bitstream/handle/11511/51190/53-76.pdf)).
- **Arif Hikmet Koyunoğlu:** Ethnography Museum ([five Ankara works of Koyunoğlu](https://dergipark.org.tr/tr/download/article-file/2692468)).
- **Giulio Mongeri:** the Eskişehir bank ([Eskişehir Ziraat Bankası article](https://dergipark.org.tr/en/download/article-file/1233420)).
- **Mimar Muzaffer:** Konya high school ([Küçükköroğlu 2014, Konya tiles](https://dergipark.org.tr/download/article-file/260952)).

#### 11. Real examples
- **Second Grand National Assembly, Ulus, Ankara**. By Vedat Tek, 1923, now a museum ([Aşit Büyükkırcalı 2021, HKU thesis](https://openaccess.hku.edu.tr/bitstreams/28cb3c8e-5eef-417e-9af8-dd056e8002bb/download)). Three pointed arches step forward under a low tiled roof, as photographs show ([Commons: Museum of the Republic](https://commons.wikimedia.org/wiki/Category:Museum_of_the_Republic)).
  - Maps: [Google Maps: Cumhuriyet Müzesi, Ulus, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Cumhuriyet+M%C3%BCzesi,+Ulus,+Ankara,+Turkey)
  - Commons: [Commons: Museum of the Republic](https://commons.wikimedia.org/wiki/Category:Museum_of_the_Republic) (category for the building)
  - Images: [Google Images: İkinci Meclis binası Ulus Ankara](https://www.google.com/search?tbm=isch&q=%C4%B0kinci+Meclis+binas%C4%B1+Ulus+Ankara)
- **Ankara Palas, Ulus, Ankara**. The domed and towered version, begun by Vedat Tek and completed by Kemalettin in 1927 ([Yavuz 1981, Mimar Kemalettin](https://open.metu.edu.tr/bitstream/handle/11511/51190/53-76.pdf)); one thesis gives 1924 ([Aşit Büyükkırcalı 2021, HKU thesis](https://openaccess.hku.edu.tr/bitstreams/28cb3c8e-5eef-417e-9af8-dd056e8002bb/download)).
  - Maps: [Google Maps: Ankara Palas, Ulus, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Ankara+Palas,+Ulus,+Ankara,+Turkey)
  - Commons: [Commons: Ankara Palas](https://commons.wikimedia.org/wiki/Category:Ankara_Palas) (category for the building)
  - Images: [Google Images: Ankara Palas Ankara](https://www.google.com/search?tbm=isch&q=Ankara+Palas+Ankara)
- **Ethnography Museum, Namazgâh Tepesi, Ankara**. One storey on a high plinth with a dome, 1925 to 1926, by Koyunoğlu ([five Ankara works of Koyunoğlu](https://dergipark.org.tr/tr/download/article-file/2692468)). Still a museum; its court is now roofed ([Ceylan & Aydın 2024, Ethnography Museum columns](https://dergipark.org.tr/en/download/article-file/3905083)).
  - Maps: [Google Maps: Etnografya Müzesi, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Etnografya+M%C3%BCzesi,+Ankara,+Turkey)
  - Commons: [Commons: Ethnography Museum of Ankara](https://commons.wikimedia.org/wiki/Category:Ethnography_Museum_of_Ankara) (category for the building)
  - Images: [Google Images: Etnografya Müzesi Ankara](https://www.google.com/search?tbm=isch&q=Etnografya+M%C3%BCzesi+Ankara)
- **Türk Ocağı, now the Painting and Sculpture Museum, Ankara**. The one with the taller middle and marble stairs, by Koyunoğlu, 1927 to 1930 ([five Ankara works of Koyunoğlu](https://dergipark.org.tr/tr/download/article-file/2692468)).
  - Maps: [Google Maps: Ankara Resim ve Heykel Müzesi, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Ankara+Resim+ve+Heykel+M%C3%BCzesi,+Ankara,+Turkey)
  - Commons: [Commons: Ankara Painting and Sculpture Museum](https://commons.wikimedia.org/wiki/Category:Ankara_Painting_and_Sculpture_Museum) (category for the building)
  - Images: [Google Images: Ankara Resim ve Heykel Müzesi Ankara](https://www.google.com/search?tbm=isch&q=Ankara+Resim+ve+Heykel+M%C3%BCzesi+Ankara)
- **Old Foreign Ministry, Atatürk Bulvarı, Ankara**. A plain two-storey block with an arcaded entrance, by Koyunoğlu, 1926 to 1927, still used as a ministry ([five Ankara works of Koyunoğlu](https://dergipark.org.tr/tr/download/article-file/2692468)); a photograph of the 1930s shows it white, with a taller middle and a stepped top ([Commons: Headquarter of the Ministry of Culture and Tourism (Turkey)](https://commons.wikimedia.org/wiki/Category:Headquarter_of_the_Ministry_of_Culture_and_Tourism_%28Turkey%29)).
  - Maps: [Google Maps: Kültür ve Turizm Bakanlığı, Atatürk Bulvarı, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=K%C3%BClt%C3%BCr+ve+Turizm+Bakanl%C4%B1%C4%9F%C4%B1,+Atat%C3%BCrk+Bulvar%C4%B1,+Ankara,+Turkey)
  - Commons: [Commons: Headquarter of the Ministry of Culture and Tourism (Turkey)](https://commons.wikimedia.org/wiki/Category:Headquarter_of_the_Ministry_of_Culture_and_Tourism_%28Turkey%29) (category for the building)
  - Images: [Google Images: eski Hariciye Vekaleti binası Ankara](https://www.google.com/search?tbm=isch&q=eski+Hariciye+Vekaleti+binas%C4%B1+Ankara)
- **Government House, Hükümet Meydanı, Aksaray**. Stone, three storeys over a basement with a false dome, 1927 to 1929, restored in 2014 ([Aksaray city buildings 2017](https://fbe.cu.edu.tr/storage/fbeyedek/makaleler/2017/AKSARAY%20%C4%B0L%C4%B0%20KENT.pdf)). That it belongs to this style is an estimate from the ornament and tile panels the paper mentions at some entrances, not the paper's statement, and needs checking on photographs.
  - Maps: [Google Maps: Aksaray Valiliği, Hükümet Meydanı, Aksaray, Turkey](https://www.google.com/maps/search/?api=1&query=Aksaray+Valili%C4%9Fi,+H%C3%BCk%C3%BCmet+Meydan%C4%B1,+Aksaray,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Government House, Hükümet Meydanı, Aksaray".
  - Images: [Google Images: Aksaray Hükümet Konağı Aksaray](https://www.google.com/search?tbm=isch&q=Aksaray+H%C3%BCk%C3%BCmet+Kona%C4%9F%C4%B1+Aksaray)
- **Old Government House, Oktay Ekşi Caddesi, Mesudiye**. The best-measured provincial body, 1907 to 1910, now a vocational school ([Mesudiye Government House](https://dergipark.org.tr/tr/download/article-file/5293517)). Reading of the source: Corinthian capitals, and no pointed arch or tile mentioned, make it a forerunner, so use the body, not the ornament.
  - Maps: [Google Maps: Oktay Ekşi Caddesi, Mesudiye, Ordu, Turkey](https://www.google.com/maps/search/?api=1&query=Oktay+Ek%C5%9Fi+Caddesi,+Mesudiye,+Ordu,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Old Government House, Oktay Ekşi Caddesi, Mesudiye".
  - Images: [Google Images: Mesudiye Hükümet Konağı Mesudiye](https://www.google.com/search?tbm=isch&q=Mesudiye+H%C3%BCk%C3%BCmet+Kona%C4%9F%C4%B1+Mesudiye)
- **Government House, Mimar Sinan Street, Trabzon**. The plain hipped version, tendered in 1925, architect unknown; listed, restored after 2019 and a provincial building again ([Trabzon Government House article](https://dergipark.org.tr/en/download/article-file/3978295)).
  - Maps: [Google Maps: Trabzon Valiliği, Mimar Sinan Street, Ortahisar, Trabzon, Turkey](https://www.google.com/maps/search/?api=1&query=Trabzon+Valili%C4%9Fi,+Mimar+Sinan+Street,+Ortahisar,+Trabzon,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Government House, Mimar Sinan Street, Trabzon".
  - Images: [Google Images: Trabzon Hükümet Konağı Trabzon](https://www.google.com/search?tbm=isch&q=Trabzon+H%C3%BCk%C3%BCmet+Kona%C4%9F%C4%B1+Trabzon)
- **High school of 1917, Anıt Meydanı, Konya**. Dated by its inscription, with eight-pointed stars on the balconies and tiled window heads ([Küçükköroğlu 2014, Konya tiles](https://dergipark.org.tr/download/article-file/260952)).
  - Maps: [Google Maps: Gazi Lisesi, Anıt Meydanı, Konya, Turkey](https://www.google.com/maps/search/?api=1&query=Gazi+Lisesi,+An%C4%B1t+Meydan%C4%B1,+Konya,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "High school of 1917, Anıt Meydanı, Konya".
  - Images: [Google Images: Konya Gazi Lisesi Konya](https://www.google.com/search?tbm=isch&q=Konya+Gazi+Lisesi+Konya)
- **Ziraat Bankası, İki Eylül Caddesi, Eskişehir**. The small provincial bank, hall below and lodgings above, begun in 1928 and opened on 29 October 1930; listed and still a bank, with its entrance altered ([Eskişehir Ziraat Bankası article](https://dergipark.org.tr/en/download/article-file/1233420)).
  - Maps: [Google Maps: Ziraat Bankası, İki Eylül Caddesi, Eskişehir, Turkey](https://www.google.com/maps/search/?api=1&query=Ziraat+Bankas%C4%B1,+%C4%B0ki+Eyl%C3%BCl+Caddesi,+Eski%C5%9Fehir,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Ziraat Bankası, İki Eylül Caddesi, Eskişehir".
  - Images: [Google Images: tarihi Ziraat Bankası Eskişehir](https://www.google.com/search?tbm=isch&q=tarihi+Ziraat+Bankas%C4%B1+Eski%C5%9Fehir)

#### 12. Nano Banana 3 prompt
> Ankara Palas, a national-style hotel in Ulus, Ankara, in 1928. Draw a long symmetrical front of two storeys over a raised base; mustard-yellow render; two low square corner towers with tiled hipped caps; very wide eaves; a pale ribbed lead dome over the middle; one big pointed entrance arch framed in turquoise tiles; a blank relief medallion above the door; orange-red roof tiles; a rolled-earth street with stone kerbs; a few young trees; a single plain street lamp. Leave out later extensions, plastic windows and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Sunay 2018, Harita Umum Müdürlüğü](https://dergipark.org.tr/en/download/article-file/2153745): size, chimneys, render and brick of the Survey Directorate.
- [Trabzon Government House article](https://dergipark.org.tr/en/download/article-file/3978295): roof, windows, tiles, dates and restoration.
- [Mesudiye Government House](https://dergipark.org.tr/tr/download/article-file/5293517): front, door, roof tiles and the date 1907 to 1910.
- [Bandırma Government House design](https://acikerisim.alanya.edu.tr/bitstreams/8a6870cd-915f-46aa-b768-9118f6590404/download): eaves, wall, plinth and corbels on Kemalettin's unbuilt drawing of 1913.
- [Five Ankara works of Koyunoğlu](https://dergipark.org.tr/tr/download/article-file/2692468): plans, dates and changes.
- [Ceylan & Aydın 2024, Ethnography Museum columns](https://dergipark.org.tr/en/download/article-file/3905083): porch sizes and materials.
- [Küçükköroğlu 2014, Konya tiles](https://dergipark.org.tr/download/article-file/260952): Konya high school and post office.
- [Aşit Büyükkırcalı 2021, HKU thesis](https://openaccess.hku.edu.tr/bitstreams/28cb3c8e-5eef-417e-9af8-dd056e8002bb/download): dates, architects and storeys of the Ankara palaces.
- [Gür 2019, Periodica Polytechnica](https://pp.bme.hu/ar/article/download/12159/8313): materials and structure in Ankara.
- [Yavuz 1981, Mimar Kemalettin](https://open.metu.edu.tr/bitstream/handle/11511/51190/53-76.pdf): who built Ankara Palas and when it was finished.
- [Eskişehir Ziraat Bankası article](https://dergipark.org.tr/en/download/article-file/1233420): materials, dates and changes of the bank.
- [Aksaray city buildings 2017](https://fbe.cu.edu.tr/storage/fbeyedek/makaleler/2017/AKSARAY%20%C4%B0L%C4%B0%20KENT.pdf): Aksaray's government house.
- [Ağan 2025, Balıkesir](https://acikerisim.balikesir.edu.tr/bitstreams/34fb4931-6884-4148-b9c3-d5090020e1bd/download): plinth of the Gazi school.
- [Demirli 2010, Kırklareli Greek school](https://polen.itu.edu.tr/bitstream/11527/4395/1/11173.pdf): fire damage and window widths, for comparison.
- [TÜBA chapter on Ankara 1919–23](https://tuba.gov.tr/files/yayinlar/tarih-serisi/TUBA-978-625-8352-74-0_ch07.pdf): lamps, streets and trees.
- [Commons: Ankara Palas](https://commons.wikimedia.org/wiki/Category:Ankara_Palas), [Commons: Museum of the Republic](https://commons.wikimedia.org/wiki/Category:Museum_of_the_Republic) and [Commons: Headquarter of the Ministry of Culture and Tourism (Turkey)](https://commons.wikimedia.org/wiki/Category:Headquarter_of_the_Ministry_of_Culture_and_Tourism_%28Turkey%29): outline and colours in photographs.

#### 14. Confidence
**Confidence: Medium.** Look, dates and materials rest on several articles and theses. Window sizes and roof pitch are missing, storey height is an estimate, and the eaves depth comes from a drawing that was never built.

### TR-2 · Istanbul national-style office block (*han*)

**Category:** Expressive 1870–1939
**At a glance:** A tall office block in a narrow business street, with a high arched base, a bay on consoles, turquoise and blue tile and deep eaves; some corner blocks add a dome or tower.

#### 1. Name and local term
- **Turkish terms.** *Han* here means a block of offices, not a caravan inn. The movement is called *I. Ulusal Mimarlık Akımı*, First National architecture ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)).
- Style, not building type: it is one dress of pointed arches, tile and deep eaves, worn here by office blocks and shared with civic buildings.

#### 2. Regions and period
- **Where.** Istanbul's business quarters: Karaköy, along Bankalar (Voyvoda) Caddesi and Kemeraltı Caddesi ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)), and Eminönü with Bahçekapı ([Yavuz 1981, Mimar Kemalettin Bey](https://open.metu.edu.tr/bitstream/handle/11511/51190/53-76.pdf)).
- **When.** From Tütün Han, 1910–11, to Karaköy Palas, 1920 ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)). The Fourth Vakıf Han, stopped by the war, was finished in 1926 ([Şuta & Zencirkıran 2024, 4th Vakıf Han](https://dergipark.org.tr/en/download/article-file/3799938)).

#### 3. Building types
- **Narrow office han.** Muradiye Han stands on a plot of only 196.58 m² ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)).
- **Foundation han (*vakıf han*).** A block owned by a charitable foundation; the First Vakıf Han has three street fronts ([Dabanlı 2021, 1st Vakıf Han and Hennebique](https://core.ac.uk/download/484977036.pdf)).
- **Civic relatives.** The Grand Post Office and the land registry (*Defter-i Hakani*), four storeys each ([Erdoğan & Eynallı, Architect Vedat Tek](https://acikerisim.fsm.edu.tr/bitstreams/33b8f4d2-be66-4cc4-b7e0-d24e31e9a8e0/download)).

#### 4. Silhouette and roof
- **Outline A, narrow han.** Muradiye Han has a ground floor and five upper floors, and the insurance map of 1914 already marks it with six storeys. Zinc-clad timber eaves crown the fourth upper floor; the fifth stands above them. The first top was a flat concrete terrace with a hipped roof on the lift shaft only; the raised, tiled roof storey is later ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)).
- **Outline B, corner han.** The Fourth Vakıf Han has six floors above a basement, a hipped roof on steel trusses, and domes on its top-floor corners ([Şuta & Zencirkıran 2024, 4th Vakıf Han](https://dergipark.org.tr/en/download/article-file/3799938)). Tütün Han has a taller corner tower with a lead-covered, dome-like roof ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)).
- **Pitch and eaves (*saçak*).** The First Vakıf Han's hipped concrete roof slopes at about 45%, or about 24 degrees; a wide eaves band on steel brackets runs round every front ([Dabanlı 2021, 1st Vakıf Han and Hennebique](https://core.ac.uk/download/484977036.pdf)). No source gives its depth.
- **Original height.** Before additions, four storeys at Tütün Han and five at Ankara Han ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)).

#### 5. Facade
- **Stone skin.** Limestone (*küfeki*) over brick on the First Vakıf Han ([Dabanlı 2021, 1st Vakıf Han and Hennebique](https://core.ac.uk/download/484977036.pdf)); cut stone in front and plain brick behind on the Fourth ([Şuta & Zencirkıran 2024, 4th Vakıf Han](https://dergipark.org.tr/en/download/article-file/3799938)).
- **Rendered skin.** Muradiye Han has a marble-faced ground floor and render above with string courses; when surveyed the render was painted yellow and the marble white ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)). The original paint colour is not given.
- **Ground floor.** Three flattened arches at Muradiye Han ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)); five pointed arches at the Ottoman Insurance han; a wide goods door at Ankara Han ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)).
- **Colours today.** Photographs show pale grey-beige stone on the Fourth Vakıf Han ([Commons: Istanbul 4th Vakıf Han, Istanbul](https://commons.wikimedia.org/wiki/Category:Istanbul_4th_Vak%C4%B1f_Han,_Istanbul)), cream stone with red-and-white shop arches on Liman Han ([Commons: Liman Han, Hobyar](https://commons.wikimedia.org/wiki/Category:Liman_Han,_Hobyar)), and blue-grey render with white trim on the Third Vakıf Han ([Commons: Üçüncü Vakıf Han](https://commons.wikimedia.org/wiki/Category:%C3%9C%C3%A7%C3%BCnc%C3%BC_Vak%C4%B1f_Han)).

**Palette:** pale grey-beige or cream stone, soft yellow or blue-grey render, white marble, tiles in turquoise, dark blue, yellow and white, grey lead and zinc, dull copper (tiles and metals from the sources, stone and render as they look today).

#### 6. Signature details
- **Tile (*çini*) panels.** Muradiye Han has small square tiles in dark blue, turquoise and yellow at street level, and turquoise panels between the bay windows. Its lettered panel on the fourth floor should become a blank one ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)). Tütün Han's panels are blue and white ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)).
- **Bay on consoles (*cumba*).** One central bay with cut corners at Muradiye Han, starting at the first upper floor ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)); two bays on each street front of the First Vakıf Han ([Dabanlı 2021, 1st Vakıf Han and Hennebique](https://core.ac.uk/download/484977036.pdf)).
- **Stalactite capitals (*mukarnas*).** On the pilasters of Ankara Han. Copper-clad bosses (*kabara*) stud Tütün Han, which also carries Art Nouveau garlands, so mixed ornament is right ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)).

**Street furniture:** Gas lamps (3,238 in the old city and 1,988 in Beyoğlu in 1912), probably still in side streets in the early 1920s; single strong electric lamps at Sirkeci from 1924; no overhead tram wire before 11 February 1914 ([History of Istanbul, electric lighting](https://istanbultarihi.ist/assets/uploads/pdf/istanbulun-aydinlatilmasinda-elektrik-donemi-357.pdf)); trams in dark red and lead grey by a decision of 1912, later red and green ([Arısal 2022, trams by class 1920–30](https://openaccess.marmara.edu.tr/bitstreams/8bf116aa-4479-495d-a87d-f022c0305951/download)).

#### 7. Typical proportions
Muradiye Han has the fullest figures, so it is the kit model ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)):

| Element | Muradiye Han (1914), as surveyed for the thesis of 2007 |
|---|---|
| Clear ceiling, ground floor | 4.50 m; 4.74 m in one shop |
| Clear ceiling, floors 1 to 5 | 3.18 to 3.20 m |
| Windows | 95 to 175 cm wide, 196 to 210 cm high; side windows on the front 190 cm wide |
| Bay glazing | 125 cm in front, 50 cm on each slanted side |
| One room | 378 × 406 cm |
| Outer walls | front 75 cm at street level with its marble; floors 1 to 4 36 cm; floor 5 25 cm |

- **First Vakıf Han.** Footprint about 22 × 20 m, ground floor about 8.40 m high (probably with its mezzanine), bays 0.90 m deep ([Dabanlı 2021, 1st Vakıf Han and Hennebique](https://core.ac.uk/download/484977036.pdf)).
- **Fourth Vakıf Han.** Load-bearing walls of 70 cm ([Şuta & Zencirkıran 2024, 4th Vakıf Han](https://dergipark.org.tr/en/download/article-file/3799938)).

**Kit fit:** Upper floors fit the 350 cm storey (estimate: 3.20 m clear height + about 0.30 m of floor, a thickness worked out from [a measured house in Yeşilköy](https://polen.itu.edu.tr/bitstream/11527/4322/1/8827.pdf), = 3.50 m). The ground floor needs a 480 to 500 cm variant (4.50 to 4.74 + 0.30 = 4.80 to 5.04 m). Eaves then stand near 18.8 m (estimate: 4.80 + 4 × 3.50). One room matches one 400 cm bay. The 40 cm wall is close to the real 36 cm; add a 75 cm base.

#### 8. Damaged and ruined look
- **Cracks at every floor line.** At Muradiye Han the render has burst in level lines because the steel behind it rusts, and tiles have fallen from the fourth-floor cornice ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)).
- **What lies under the skin.** Brick walls with steel beams at Muradiye Han ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)); a concrete frame with brick infill at Liman Han ([Erdoğan & Eynallı, Architect Vedat Tek](https://acikerisim.fsm.edu.tr/bitstreams/33b8f4d2-be66-4cc4-b7e0-d24e31e9a8e0/download)).
- **Corroded roof slab.** On the First Vakıf Han some of the concrete cover has fallen, bars are bare and the skylight glass is gone ([Dabanlı 2021, 1st Vakıf Han and Hennebique](https://core.ac.uk/download/484977036.pdf)).
- **A leaning block.** Liman Han slid towards the water on poor ground before its restoration ([DHA 2022, Liman Han restored](https://www.dha.com.tr/kultur-sanat/tarihi-liman-hanin-restorasyonu-tamamlandi-2128136)).

#### 9. Weathering and vegetation
Only damaged zinc on Muradiye Han's eaves is recorded ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)); soot, stains and plants are not documented online.

#### 10. Architects and builders
- **Vedat Tek.** Muradiye Han ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)).
- **Kemaleddin.** First Vakıf Han ([Dabanlı 2021, 1st Vakıf Han and Hennebique](https://core.ac.uk/download/484977036.pdf)).
- **Giulio Mongeri.** Karaköy Palas, with Vedat Tek and Kemaleddin also taking part. The same study names no architect for Tütün Han, Ankara Han or the Ottoman Insurance han ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)).

#### 11. Real examples
- **Muradiye Han, Galata Şarap İskelesi Sokak 10, Istanbul**. The kit model, by Vedat Tek, 1914, also called *Sabit Bey Hanı* ([ITU record, Muradiye Han](https://polen.itu.edu.tr/handle/11527/4308)). When surveyed for the thesis of 2007 it had a later roof storey and some plastic windows ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)).
  - Maps: [Google Maps: Muradiye Han, Galata Şarap İskelesi Sokak 10, Karaköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Muradiye+Han,+Galata+%C5%9Earap+%C4%B0skelesi+Sokak+10,+Karak%C3%B6y,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Muradiye Han, Galata Şarap İskelesi Sokak 10, Istanbul".
  - Images: [Google Images: Muradiye Han Karaköy Istanbul](https://www.google.com/search?tbm=isch&q=Muradiye+Han+Karak%C3%B6y+Istanbul)
- **Liman Han, Yalı Köşkü Caddesi, Istanbul**. Vedat Tek's concrete frame dressed in pointed arches and tile, dated 1912 ([Erdoğan & Eynallı, Architect Vedat Tek](https://acikerisim.fsm.edu.tr/bitstreams/33b8f4d2-be66-4cc4-b7e0-d24e31e9a8e0/download)) or 1915–16 ([Taşer, buildings of Mehmed Reşad's reign](https://dergipark.org.tr/tr/download/article-file/5579451)). Restored in 2022 with its front kept ([DHA 2022, Liman Han restored](https://www.dha.com.tr/kultur-sanat/tarihi-liman-hanin-restorasyonu-tamamlandi-2128136)).
  - Maps: [Google Maps: Liman Han, Yalı Köşkü Caddesi, Eminönü, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Liman+Han,+Yal%C4%B1+K%C3%B6%C5%9Fk%C3%BC+Caddesi,+Emin%C3%B6n%C3%BC,+Istanbul,+Turkey)
  - Commons: [Commons: Liman Han, Hobyar](https://commons.wikimedia.org/wiki/Category:Liman_Han,_Hobyar) (category for the building)
  - Images: [Google Images: Liman Han Eminönü Istanbul](https://www.google.com/search?tbm=isch&q=Liman+Han+Emin%C3%B6n%C3%BC+Istanbul)
- **First Vakıf Han, Vakıf Han Sokağı, Istanbul**. Paired bays and deep eaves, drawn by Kemaleddin in 1911 and 1917 and finished not before 1918 by the study's estimate. Largely original; its conversion to a hotel began in 2019 ([Dabanlı 2021, 1st Vakıf Han and Hennebique](https://core.ac.uk/download/484977036.pdf)).
  - Maps: [Google Maps: Birinci Vakıf Han, Vakıf Han Sokağı, Eminönü, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Birinci+Vak%C4%B1f+Han,+Vak%C4%B1f+Han+Soka%C4%9F%C4%B1,+Emin%C3%B6n%C3%BC,+Istanbul,+Turkey)
  - Commons: [Commons: 1.Vakıf Han](https://commons.wikimedia.org/wiki/Category:1.Vak%C4%B1f_Han) (category for the building)
  - Images: [Google Images: Birinci Vakıf Han Istanbul](https://www.google.com/search?tbm=isch&q=Birinci+Vak%C4%B1f+Han+Istanbul)
- **Fourth Vakıf Han, Hamidiye Caddesi, Istanbul**. Kemaleddin's domed corner block, 1911/12–1926, listed in 1983 and a hotel since 2007 ([Şuta & Zencirkıran 2024, 4th Vakıf Han](https://dergipark.org.tr/en/download/article-file/3799938)). Another article gives 1916–26 ([Yavuz 1981, Mimar Kemalettin Bey](https://open.metu.edu.tr/bitstream/handle/11511/51190/53-76.pdf)).
  - Maps: [Google Maps: Dördüncü Vakıf Han, Hamidiye Caddesi, Eminönü, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=D%C3%B6rd%C3%BCnc%C3%BC+Vak%C4%B1f+Han,+Hamidiye+Caddesi,+Emin%C3%B6n%C3%BC,+Istanbul,+Turkey)
  - Commons: [Commons: Istanbul 4th Vakıf Han, Istanbul](https://commons.wikimedia.org/wiki/Category:Istanbul_4th_Vak%C4%B1f_Han,_Istanbul) (category for the building)
  - Images: [Google Images: Dördüncü Vakıf Han Istanbul](https://www.google.com/search?tbm=isch&q=D%C3%B6rd%C3%BCnc%C3%BC+Vak%C4%B1f+Han+Istanbul)
- **Tütün Han, Bankalar Caddesi 12, Istanbul**. The corner-tower type, 1910–11. Two floors have been added to the tower ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)).
  - Maps: [Google Maps: Tütün Han, Bankalar Caddesi 12, Karaköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=T%C3%BCt%C3%BCn+Han,+Bankalar+Caddesi+12,+Karak%C3%B6y,+Istanbul,+Turkey)
  - Commons: [Commons: Bankalar Caddesi](https://commons.wikimedia.org/wiki/Category:Bankalar_Caddesi) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Tütün Han Bankalar Caddesi Istanbul](https://www.google.com/search?tbm=isch&q=T%C3%BCt%C3%BCn+Han+Bankalar+Caddesi+Istanbul)
- **Ankara Han, Bankalar Caddesi 16, Istanbul**. A pilastered front of 1911–12 on the next plot. Two storeys have been added ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)).
  - Maps: [Google Maps: Ankara Han, Bankalar Caddesi 16, Karaköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Ankara+Han,+Bankalar+Caddesi+16,+Karak%C3%B6y,+Istanbul,+Turkey)
  - Commons: [Commons: Ankara Han](https://commons.wikimedia.org/wiki/Category:Ankara_Han) (category for the building) · [Commons: Bankalar Caddesi](https://commons.wikimedia.org/wiki/Category:Bankalar_Caddesi) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Ankara Han Bankalar Caddesi Istanbul](https://www.google.com/search?tbm=isch&q=Ankara+Han+Bankalar+Caddesi+Istanbul)
- **Ottoman Insurance han, Bankalar Caddesi 27, Istanbul**. Arches below and a gallery on top, 1918. A bank since 1953, with a roof terrace added ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)).
  - Maps: [Google Maps: Bankalar Caddesi 27, Karaköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Bankalar+Caddesi+27,+Karak%C3%B6y,+Istanbul,+Turkey)
  - Commons: [Commons: Bankalar Caddesi](https://commons.wikimedia.org/wiki/Category:Bankalar_Caddesi) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Assurances Ottomanes Han Bankalar Caddesi Istanbul](https://www.google.com/search?tbm=isch&q=Assurances+Ottomanes+Han+Bankalar+Caddesi+Istanbul)
- **Karaköy Palas, Kemeraltı Caddesi, Istanbul**. The round-arched variant, 1920. A fifth storey was added, and only the west front is open to the street ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)).
  - Maps: [Google Maps: Karaköy Palas, Kemeraltı Caddesi, Karaköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Karak%C3%B6y+Palas,+Kemeralt%C4%B1+Caddesi,+Karak%C3%B6y,+Istanbul,+Turkey)
  - Commons: [Commons: Karaköy Palas](https://commons.wikimedia.org/wiki/Category:Karak%C3%B6y_Palas) (category for the building)
  - Images: [Google Images: Karaköy Palas Istanbul](https://www.google.com/search?tbm=isch&q=Karak%C3%B6y+Palas+Istanbul)
- **Third Vakıf Han, Beyoğlu, Istanbul**. By Kemaleddin, 1911–19 ([Yavuz 1981, Mimar Kemalettin Bey](https://open.metu.edu.tr/bitstream/handle/11511/51190/53-76.pdf)). Photographs show a six-storey corner with polygonal bays ([Commons: Üçüncü Vakıf Han](https://commons.wikimedia.org/wiki/Category:%C3%9C%C3%A7%C3%BCnc%C3%BC_Vak%C4%B1f_Han)); its street was not found.
  - Maps: [Google Maps: Üçüncü Vakıf Han, Beyoğlu, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=%C3%9C%C3%A7%C3%BCnc%C3%BC+Vak%C4%B1f+Han,+Beyo%C4%9Flu,+Istanbul,+Turkey)
  - Commons: [Commons: Üçüncü Vakıf Han](https://commons.wikimedia.org/wiki/Category:%C3%9C%C3%A7%C3%BCnc%C3%BC_Vak%C4%B1f_Han) (category for the building)
  - Images: [Google Images: Üçüncü Vakıf Han Beyoğlu Istanbul](https://www.google.com/search?tbm=isch&q=%C3%9C%C3%A7%C3%BCnc%C3%BC+Vak%C4%B1f+Han+Beyo%C4%9Flu+Istanbul)
- **Grand Post Office, Büyük Postane Caddesi, Istanbul**. A civic relative, not a han: cut stone and marble by Vedat Tek, 1905–09, now a post office and museum ([Erdoğan & Eynallı, Architect Vedat Tek](https://acikerisim.fsm.edu.tr/bitstreams/33b8f4d2-be66-4cc4-b7e0-d24e31e9a8e0/download)); another study begins it in 1903 ([Taşer, buildings of Mehmed Reşad's reign](https://dergipark.org.tr/tr/download/article-file/5579451)).
  - Maps: [Google Maps: Büyük Postane, Büyük Postane Caddesi, Sirkeci, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=B%C3%BCy%C3%BCk+Postane,+B%C3%BCy%C3%BCk+Postane+Caddesi,+Sirkeci,+Istanbul,+Turkey)
  - Commons: [Commons: Grand Post Office, Istanbul](https://commons.wikimedia.org/wiki/Category:Grand_Post_Office,_Istanbul) (category for the building)
  - Images: [Google Images: Büyük Postane Sirkeci Istanbul](https://www.google.com/search?tbm=isch&q=B%C3%BCy%C3%BCk+Postane+Sirkeci+Istanbul)

#### 12. Nano Banana 3 prompt
> One narrow office block in the Turkish national style, modelled on Muradiye Han in Galata Şarap İskelesi Sokak, Karaköy, Istanbul, in 1920. A tall ground floor of three flattened arches faced in white marble, then five upper floors in soft yellow render with string courses. One central bay with slanted sides, on consoles, from the first upper floor. Small dark blue, turquoise and yellow tiles at street level, turquoise tile panels between the bay windows. Deep zinc-clad timber eaves on the fourth upper floor, one more floor above them, a flat terrace and a small hipped roof on the lift shaft. Plain street with one gas lamp. Leave out the later tiled roof, plastic windows, air-conditioning boxes and all lettering. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Karahan 2007, ITU thesis: Muradiye (Sabit Bey) Han](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf): ceilings, windows, walls, tiles, roof history and decay of the kit model.
- [Aktemur & Arslan: First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492): addresses, dates and fronts of the Karaköy hans.
- [Dabanlı 2021: First Vakıf Han and the Hennebique system](https://core.ac.uk/download/484977036.pdf): footprint, bays, eaves, structure and condition.
- [Şuta & Zencirkıran 2024: Fourth Vakıf Han](https://dergipark.org.tr/en/download/article-file/3799938): dates, storeys, domes, walls and use.
- [Erdoğan & Eynallı: Architect Vedat Tek](https://acikerisim.fsm.edu.tr/bitstreams/33b8f4d2-be66-4cc4-b7e0-d24e31e9a8e0/download): Grand Post Office, land registry and Liman Han.
- [Yavuz 1981, METU: Mimar Kemalettin Bey](https://open.metu.edu.tr/bitstream/handle/11511/51190/53-76.pdf): dates and quarters of the foundation hans.
- [Taşer: buildings of Mehmed Reşad's reign](https://dergipark.org.tr/tr/download/article-file/5579451): second dates for Liman Han and the Grand Post Office.
- [Gümülcinelioğlu 2008, ITU thesis: Şengör Evi, Yeşilköy](https://polen.itu.edu.tr/bitstream/11527/4322/1/8827.pdf): the 30 cm floor thickness borrowed for the storey estimate.
- [History of Istanbul: electric lighting](https://istanbultarihi.ist/assets/uploads/pdf/istanbulun-aydinlatilmasinda-elektrik-donemi-357.pdf): gas and electric lamps, tram dates.
- [Arısal 2022, Marmara University: trams by class 1920–30](https://openaccess.marmara.edu.tr/bitstreams/8bf116aa-4479-495d-a87d-f022c0305951/download): tram colours.
- [ITU record: Muradiye Han](https://polen.itu.edu.tr/handle/11527/4308): address, date and architect.
- [DHA 2022: Liman Han restored](https://www.dha.com.tr/kultur-sanat/tarihi-liman-hanin-restorasyonu-tamamlandi-2128136): tilt, restoration and use today.
- [Commons: Istanbul 4th Vakıf Han, Istanbul](https://commons.wikimedia.org/wiki/Category:Istanbul_4th_Vak%C4%B1f_Han,_Istanbul): colour today.
- [Commons: Liman Han, Hobyar](https://commons.wikimedia.org/wiki/Category:Liman_Han,_Hobyar): colour today.
- [Commons: Üçüncü Vakıf Han](https://commons.wikimedia.org/wiki/Category:%C3%9C%C3%A7%C3%BCnc%C3%BC_Vak%C4%B1f_Han): outline and colour today.

#### 14. Confidence
**Confidence: High.** Look, dates, addresses and construction are solid. Window and storey figures come from one building, Muradiye Han; eaves depth, paving and plants are not documented.

### TR-3 · National-style apartment block, Istanbul and Ankara (*apartman*, *vakıf apartmanı*)

**Category:** Urban or civic
**At a glance:** An upright rental block of four to seven storeys over shops, with bays or half-round projections, arches and wide tiled eaves; the big ones stand round open courts.

#### 1. Name and local term
- **Istanbul:** *Harikzedegân Katevleri* (by its wording, flats for people who lost their homes to fire), called *Tayyare Apartmanları* after the aviation society that received them in 1925 ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)).
- **Ankara:** *apartman*, and *vakıf* or *evkaf apartmanı* when a pious foundation built it ([Second Evkaf Apartment article](https://dergipark.org.tr/tr/download/article-file/3831192)).

Style, not building type: national-style eaves, arches and ornament on a tall street front make the style, and it covers foundation blocks, family houses over a shop and staff lodgings.

#### 2. Regions and period
- **Istanbul:** Laleli, one complex, designed in 1919, begun on 20 June 1920 and opened on 4 July 1922 ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)). No other Istanbul block of this style was found.
- **Ankara:** Ulus and Yenişehir, 1922 to 1930, the peak years ([Avcı Hosanlı & Altan 2018, Ankara housing](https://open.metu.edu.tr/bitstream/handle/11511/84154/index.pdf); [Avcı Hosanlı 2021, first apartments of Ankara](https://repository.bilkent.edu.tr/bitstreams/7e468e1d-f928-4707-82cf-a5db8d139ae8/download)).

#### 3. Building types
- **Rental flats over shops:** 124 flats and 25 shops in Istanbul's Tayyare blocks ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)).
- **Mixed foundation block:** Ankara's Second Evkaf also holds offices, a coffeehouse and a theatre hall ([Second Evkaf Apartment article](https://dergipark.org.tr/tr/download/article-file/3831192)).
- **Family house over a shop:** four attached fronts of 1924 in Mevsim Street, Ankara ([Genç 2022, Mevsim Street apartments](https://open.metu.edu.tr/bitstream/handle/11511/101960/%C4%B0laydaGen%C3%A7_MSThesis.pdf)).

#### 4. Silhouette and roof
- **Istanbul block:** four symmetrical six-storey blocks round inner courts, divided by two crossing lanes, with wide eaves and a tiled roof on reinforced concrete ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)).
- **Ankara foundation block:** seven storeys counting basement and attic, chamfered corners, wide eaves and a large open court ([Second Evkaf Apartment article](https://dergipark.org.tr/tr/download/article-file/3831192)).
- **Ankara street house:** four to five storeys, narrow, attached or half-attached, with towers, projections and arched openings ([Genç 2022, Mevsim Street apartments](https://open.metu.edu.tr/bitstream/handle/11511/101960/%C4%B0laydaGen%C3%A7_MSThesis.pdf)).
- **Gable variant:** in Mevsim Street a tiled gable roof ends the front, and its slope cuts the top balcony door and side windows into triangles ([Genç 2022, Mevsim Street apartments](https://open.metu.edu.tr/bitstream/handle/11511/101960/%C4%B0laydaGen%C3%A7_MSThesis.pdf)). Reading of the source: the gable faces the street.
- **Corner variant:** photographs show a rounded corner under a curly gable ([Commons: Hasan Fehmi Ataç Apartment](https://commons.wikimedia.org/wiki/Category:Hasan_Fehmi_Ata%C3%A7_Apartment)) and a narrow five-storey corner with a round balcony on every floor between two bays ([Commons: Erzurumlu Nafiz Bey Apartment](https://commons.wikimedia.org/wiki/Category:Erzurumlu_Nafiz_Bey_Apartment)).
- **Skyline of Ulus:** a report of 1924 on the town plan asked for three storeys in the centre and four only at single points ([Belleten 2003, Lörcher plan](https://belleten.gov.tr/tam-metin/3573/tur)). Several blocks stand taller.

#### 5. Facade
- **Istanbul front:** three horizontal bands, six-sided bays, flat-arched shop openings and round-arched openings on the second floor; the shops of the front blocks are two storeys high ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)). Render is cream to pinkish with maroon trim today, as photographs show ([Commons: Crowne Plaza Old City, Istanbul](https://commons.wikimedia.org/wiki/Category:Crowne_Plaza_Old_City,_Istanbul)).
- **Second Evkaf, Ankara:** pink render made to look like cut stone, Bursa arches (flat heads with rounded shoulders) and basket-handle arches instead of pointed ones, and Baroque plaster reliefs ([Yeni Ankara, 4 August 2026](https://www.yeniankara.com.tr/ankara/ankaranin-tehlike-altindaki-ikonik-mirasi-ii-evkaf-apartmani-ve-acil-restorasyon-cagrisi-178036)).
- **Mevsim Street, Ankara:** an open shop floor with tall windows between columns and entrances at the sides, a low mezzanine, a moulding, then floors with a half-round projection. Brick walls, stone only for mouldings and sills, timber windows and shopfronts, iron doors ([Genç 2022, Mevsim Street apartments](https://open.metu.edu.tr/bitstream/handle/11511/101960/%C4%B0laydaGen%C3%A7_MSThesis.pdf)).

**Palette:** cream to pinkish render with maroon trim in Istanbul; pink stone-coloured render, buff and grey stone in Ankara; red-brown roof tile (from photographs, with the pink sourced for the Second Evkaf; the tile colour is an estimate).

#### 6. Signature details
- ***Cumba* (bay):** six-sided on the Tayyare blocks ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)).
- **Garlands and cornices:** garlands on the third floor and Baroque-type cornices on the top floor echo the Laleli mosque next door ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)).
- **Balconies, Second Evkaf:** columns with *mukarnas* (stalactite) heads, decorated iron railings and wavy stone consoles ([Second Evkaf Apartment article](https://dergipark.org.tr/tr/download/article-file/3831192)).
- ***Asma kat* (mezzanine):** over the shops of Mevsim Street ([Avcı Hosanlı 2021, first apartments of Ankara](https://repository.bilkent.edu.tr/bitstreams/7e468e1d-f928-4707-82cf-a5db8d139ae8/download)), whose balconies have a concrete parapet in a geometric pattern ([Genç 2022, Mevsim Street apartments](https://open.metu.edu.tr/bitstream/handle/11511/101960/%C4%B0laydaGen%C3%A7_MSThesis.pdf)).

**Street furniture:** Istanbul: the Tayyare blocks had electricity and water from 1921 ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)); electric lamps at the shops are an estimate. Trams had red first-class and green second-class cars in the 1920s ([Arısal 2022, trams by class 1920–30](https://openaccess.marmara.edu.tr/bitstreams/8bf116aa-4479-495d-a87d-f022c0305951/download)). Ankara: mostly unpaved streets about 1920, and only 200 lamps lit in 1923 ([TÜBA chapter on Ankara 1919–23](https://tuba.gov.tr/files/yayinlar/tarih-serisi/TUBA-978-625-8352-74-0_ch07.pdf)). Paving, kiosks and signs are not documented online.

#### 7. Typical proportions
- **Height, Istanbul:** about 23 m for six storeys ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)).
- **Storeys, Ankara:** four at Alataş Street 1, five over a basement at Çocuk Sarayı ([Avcı Hosanlı 2021, first apartments of Ankara](https://repository.bilkent.edu.tr/bitstreams/7e468e1d-f928-4707-82cf-a5db8d139ae8/download)), seven at the Second Evkaf ([Second Evkaf Apartment article](https://dergipark.org.tr/tr/download/article-file/3831192)).
- **Window rhythm, Mevsim Street:** two, three, two on each upper floor, with the three on the half-round projection ([Genç 2022, Mevsim Street apartments](https://open.metu.edu.tr/bitstream/handle/11511/101960/%C4%B0laydaGen%C3%A7_MSThesis.pdf)).
- **Missing:** storey height, front width and window size are not documented online for any Ankara block.

**Kit fit:** Istanbul, estimate: 23 ÷ 6 = 3.83 m a storey on average, so one 500 cm shop floor plus five storeys of 350 cm (5.0 + 17.5 = 22.5 m) comes close, and the 350 cm storey fits the flats. For Ankara the same heights are borrowed from Istanbul. Estimate for Mevsim Street: three 400 cm bays, two windows in each side bay and three in the half-round middle.

#### 8. Damaged and ruined look
- **Istanbul:** a reinforced-concrete frame with brick infill ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)). Estimate: a ruin is an open concrete grid with brick panels falling out.
- **Mevsim Street:** a steel frame with brick infill in one study ([Avcı Hosanlı 2021, first apartments of Ankara](https://repository.bilkent.edu.tr/bitstreams/7e468e1d-f928-4707-82cf-a5db8d139ae8/download)), concrete columns and slabs with steel beams in another ([Genç 2022, Mevsim Street apartments](https://open.metu.edu.tr/bitstream/handle/11511/101960/%C4%B0laydaGen%C3%A7_MSThesis.pdf)); both have brick walls.
- **Alataş Street 1:** stone walls with concrete slabs ([Avcı Hosanlı 2021, first apartments of Ankara](https://repository.bilkent.edu.tr/bitstreams/7e468e1d-f928-4707-82cf-a5db8d139ae8/download)).
- **What falls first:** in August 2026 stones were falling from the front of the Second Evkaf and it was wrapped in safety netting ([Yeni Ankara, 4 August 2026](https://www.yeniankara.com.tr/ankara/ankaranin-tehlike-altindaki-ikonik-mirasi-ii-evkaf-apartmani-ve-acil-restorasyon-cagrisi-178036)).

#### 9. Weathering and vegetation
- **Darkened fronts:** the Second Evkaf is a dark grey-pink today ([Commons: II. Evkaf Apartmanı](https://commons.wikimedia.org/wiki/Category:II._Evkaf_Apartman%C4%B1)), and the grey stone of the Nafiz Bey corner is dark too ([Commons: Erzurumlu Nafiz Bey Apartment](https://commons.wikimedia.org/wiki/Category:Erzurumlu_Nafiz_Bey_Apartment)), as photographs show.
- **Plants:** not documented online.

#### 10. Architects and builders
- **Kemalettin:** the Tayyare blocks ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)) and the Second Evkaf, built after his death ([Second Evkaf Apartment article](https://dergipark.org.tr/tr/download/article-file/3831192)).
- **Arif Hikmet Koyunoğlu:** Çocuk Sarayı Apartment ([Avcı Hosanlı 2021, first apartments of Ankara](https://repository.bilkent.edu.tr/bitstreams/7e468e1d-f928-4707-82cf-a5db8d139ae8/download)).
- **Giulio Mongeri:** the Ziraat Bank lodgings ([Avcı Hosanlı 2021, first apartments of Ankara](https://repository.bilkent.edu.tr/bitstreams/7e468e1d-f928-4707-82cf-a5db8d139ae8/download)).
- **Master builders:** most Ulus apartments had no architect, and Bulgarian, Greek and Armenian craftsmen worked on the ornament ([Genç 2022, Mevsim Street apartments](https://open.metu.edu.tr/bitstream/handle/11511/101960/%C4%B0laydaGen%C3%A7_MSThesis.pdf)).

#### 11. Real examples
- **Tayyare Apartments, Ordu Caddesi, Istanbul**. The big court type, 1919 to 1922, by Kemalettin. A hotel since 1986 to 1987, with glass over the courts and the lanes closed: use the state of 1922 ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)).
  - Maps: [Google Maps: Tayyare Apartmanları, Ordu Caddesi, Laleli, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Tayyare+Apartmanlar%C4%B1,+Ordu+Caddesi,+Laleli,+Istanbul,+Turkey)
  - Commons: [Commons: Crowne Plaza Old City, Istanbul](https://commons.wikimedia.org/wiki/Category:Crowne_Plaza_Old_City,_Istanbul) (category for the building)
  - Images: [Google Images: Tayyare Apartmanları Laleli Istanbul](https://www.google.com/search?tbm=isch&q=Tayyare+Apartmanlar%C4%B1+Laleli+Istanbul)
- **Second Evkaf Apartment, İstiklal Caddesi, Ankara**. The big Ankara block, designed in 1926 to 1927 and built from 1928 to 1930 ([Second Evkaf Apartment article](https://dergipark.org.tr/tr/download/article-file/3831192)). It houses the State Theatres ([Yeni Ankara, 4 August 2026](https://www.yeniankara.com.tr/ankara/ankaranin-tehlike-altindaki-ikonik-mirasi-ii-evkaf-apartmani-ve-acil-restorasyon-cagrisi-178036)).
  - Maps: [Google Maps: İkinci Evkaf Apartmanı, İstiklal Caddesi, Ulus, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=%C4%B0kinci+Evkaf+Apartman%C4%B1,+%C4%B0stiklal+Caddesi,+Ulus,+Ankara,+Turkey)
  - Commons: [Commons: II. Evkaf Apartmanı](https://commons.wikimedia.org/wiki/Category:II._Evkaf_Apartman%C4%B1) (category for the building)
  - Images: [Google Images: İkinci Evkaf Apartmanı Ankara](https://www.google.com/search?tbm=isch&q=%C4%B0kinci+Evkaf+Apartman%C4%B1+Ankara)
- **Mevsim Street 6 to 8a, Ulus, Ankara**. Four houses of 1924 with half-round projections that read as one front, architect unknown; listed in 1986 and still in use as shops and flats ([Genç 2022, Mevsim Street apartments](https://open.metu.edu.tr/bitstream/handle/11511/101960/%C4%B0laydaGen%C3%A7_MSThesis.pdf)).
  - Maps: [Google Maps: Mevsim Sokak 6, Ulus, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Mevsim+Sokak+6,+Ulus,+Ankara,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Mevsim Street 6 to 8a, Ulus, Ankara".
  - Images: [Google Images: Mevsim Sokak apartmanları Ulus Ankara](https://www.google.com/search?tbm=isch&q=Mevsim+Sokak+apartmanlar%C4%B1+Ulus+Ankara)
- **Çocuk Sarayı Apartment, Anafartalar Street 68, Ankara**. A rental block of 1926 for the Children's Protection Agency, concrete frame with brick infill ([Avcı Hosanlı 2021, first apartments of Ankara](https://repository.bilkent.edu.tr/bitstreams/7e468e1d-f928-4707-82cf-a5db8d139ae8/download)). Photographs show a cream corner with round iron balconies ([Commons: Çocuk Sarayı Apartment](https://commons.wikimedia.org/wiki/Category:%C3%87ocuk_Saray%C4%B1_Apartment)).
  - Maps: [Google Maps: Çocuk Sarayı Apartmanı, Anafartalar Caddesi 68, Ulus, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=%C3%87ocuk+Saray%C4%B1+Apartman%C4%B1,+Anafartalar+Caddesi+68,+Ulus,+Ankara,+Turkey)
  - Commons: [Commons: Çocuk Sarayı Apartment](https://commons.wikimedia.org/wiki/Category:%C3%87ocuk_Saray%C4%B1_Apartment) (category for the building)
  - Images: [Google Images: Çocuk Sarayı Apartmanı Ankara](https://www.google.com/search?tbm=isch&q=%C3%87ocuk+Saray%C4%B1+Apartman%C4%B1+Ankara)
- **Erzurumlu Nafiz Bey Apartment, Işıklar Street 27, Ankara**. The earliest dated Ankara block here, 1922, by Koyunoğlu ([Avcı Hosanlı & Altan 2018, Ankara housing](https://open.metu.edu.tr/bitstream/handle/11511/84154/index.pdf)). Its state today was not found.
  - Maps: [Google Maps: Işıklar Caddesi 27, Ulus, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=I%C5%9F%C4%B1klar+Caddesi+27,+Ulus,+Ankara,+Turkey)
  - Commons: [Commons: Erzurumlu Nafiz Bey Apartment](https://commons.wikimedia.org/wiki/Category:Erzurumlu_Nafiz_Bey_Apartment) (category for the building)
  - Images: [Google Images: Erzurumlu Nafiz Bey Apartmanı Ankara](https://www.google.com/search?tbm=isch&q=Erzurumlu+Nafiz+Bey+Apartman%C4%B1+Ankara)
- **Hasan Fehmi Ataç Apartment, Anafartalar Street, Ankara**. A private block of 1925 that later became a hotel; no architect is named ([Avcı Hosanlı & Altan 2018, Ankara housing](https://open.metu.edu.tr/bitstream/handle/11511/84154/index.pdf)).
  - Maps: [Google Maps: Hasan Fehmi Ataç Apartmanı, Anafartalar Caddesi, Ulus, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Hasan+Fehmi+Ata%C3%A7+Apartman%C4%B1,+Anafartalar+Caddesi,+Ulus,+Ankara,+Turkey)
  - Commons: [Commons: Hasan Fehmi Ataç Apartment](https://commons.wikimedia.org/wiki/Category:Hasan_Fehmi_Ata%C3%A7_Apartment) (category for the building)
  - Images: [Google Images: Hasan Fehmi Ataç Apartmanı Ankara](https://www.google.com/search?tbm=isch&q=Hasan+Fehmi+Ata%C3%A7+Apartman%C4%B1+Ankara)
- **Alataş Street 1, Hisarönü, Ankara**. The stone-walled version of 1924 to 1926, architect unknown, photographed in 2019 ([Avcı Hosanlı 2021, first apartments of Ankara](https://repository.bilkent.edu.tr/bitstreams/7e468e1d-f928-4707-82cf-a5db8d139ae8/download)).
  - Maps: [Google Maps: Alataş Sokak 1, Ulus, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Alata%C5%9F+Sokak+1,+Ulus,+Ankara,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Alataş Street 1, Hisarönü, Ankara".
  - Images: [Google Images: Alataş Sokak Ulus Ankara](https://www.google.com/search?tbm=isch&q=Alata%C5%9F+Sokak+Ulus+Ankara)
- **Ziraat Bank lodgings, Adakale Street, Ankara**. The low, wide variant of two storeys, 1925 to 1926, photographed in 2017 ([Avcı Hosanlı 2021, first apartments of Ankara](https://repository.bilkent.edu.tr/bitstreams/7e468e1d-f928-4707-82cf-a5db8d139ae8/download)).
  - Maps: [Google Maps: Adakale Sokak, Yenişehir, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Adakale+Sokak,+Yeni%C5%9Fehir,+Ankara,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Ziraat Bank lodgings, Adakale Street, Ankara".
  - Images: [Google Images: Ziraat Bankası lojmanları Adakale Sokak Ankara](https://www.google.com/search?tbm=isch&q=Ziraat+Bankas%C4%B1+lojmanlar%C4%B1+Adakale+Sokak+Ankara)

#### 12. Nano Banana 3 prompt
> One corner of the Tayyare Apartments on Ordu Caddesi, Laleli, Istanbul, in 1923. Draw two of the four matching six-storey blocks with an open lane between them; an open inner court behind; wide eaves under a red-brown tiled roof; six-sided bays; a tall shop floor with flat-arched openings; round-arched openings on the second floor; garlands on the third floor; a heavy Baroque cornice at the top; cream to pinkish render with maroon trim; three clear horizontal bands; an electric lamp by a shop door; blank shop signs. Leave out glass roofs over the courts, hotel signs and plastic windows. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Genç 2022, Mevsim Street apartments](https://open.metu.edu.tr/bitstream/handle/11511/101960/%C4%B0laydaGen%C3%A7_MSThesis.pdf): the Ankara street house floor by floor, materials, builders.
- [Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793): height, layout, front, structure and changes of the Istanbul blocks.
- [Avcı Hosanlı 2021, first apartments of Ankara](https://repository.bilkent.edu.tr/bitstreams/7e468e1d-f928-4707-82cf-a5db8d139ae8/download): addresses, dates, storeys and structures.
- [Avcı Hosanlı & Altan 2018, Ankara housing](https://open.metu.edu.tr/bitstream/handle/11511/84154/index.pdf): dates and architects of Ankara blocks.
- [Second Evkaf Apartment article](https://dergipark.org.tr/tr/download/article-file/3831192): storeys, eaves, balconies and dates.
- [Yeni Ankara, 4 August 2026](https://www.yeniankara.com.tr/ankara/ankaranin-tehlike-altindaki-ikonik-mirasi-ii-evkaf-apartmani-ve-acil-restorasyon-cagrisi-178036): pink render, arches and the state of the Second Evkaf.
- [Belleten 2003, Lörcher plan](https://belleten.gov.tr/tam-metin/3573/tur): storey rules proposed for Ankara in 1924.
- [Arısal 2022, trams by class 1920–30](https://openaccess.marmara.edu.tr/bitstreams/8bf116aa-4479-495d-a87d-f022c0305951/download): Istanbul tram colours.
- [TÜBA chapter on Ankara 1919–23](https://tuba.gov.tr/files/yayinlar/tarih-serisi/TUBA-978-625-8352-74-0_ch07.pdf): Ankara's streets and lamps.
- [Commons: Crowne Plaza Old City, Istanbul](https://commons.wikimedia.org/wiki/Category:Crowne_Plaza_Old_City,_Istanbul), [Commons: II. Evkaf Apartmanı](https://commons.wikimedia.org/wiki/Category:II._Evkaf_Apartman%C4%B1), [Commons: Hasan Fehmi Ataç Apartment](https://commons.wikimedia.org/wiki/Category:Hasan_Fehmi_Ata%C3%A7_Apartment), [Commons: Çocuk Sarayı Apartment](https://commons.wikimedia.org/wiki/Category:%C3%87ocuk_Saray%C4%B1_Apartment) and [Commons: Erzurumlu Nafiz Bey Apartment](https://commons.wikimedia.org/wiki/Category:Erzurumlu_Nafiz_Bey_Apartment): colours and outlines in photographs.

#### 14. Confidence
**Confidence: Medium.** Names, dates, addresses and the look of three blocks are solid. The only height is Istanbul's 23 m; Ankara's storey heights, fronts and windows are missing, and its kit figures are borrowed.

### TR-4 · Istanbul Art Nouveau apartment house (*Art Nouveau apartmanı*)

**Category:** Expressive 1870–1939
**At a glance:** A tall, flat street wall of five or six storeys in grey or honey stone, with carved or moulded plants, wrought-iron balconies and a local bay window; Vlora Han shows the same skin on an office block.

#### 1. Name and local term
- **Turkish terms.** *Apartman* is an apartment house, *han* an office block. Vlora Han is also called *Feruh Han* ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).
- **Mixed labels.** Tevfik Tura Apartmanı is called eclectic, because it mixes Art Nouveau with Baroque ([ITU record, Tevfik Tura Apartmanı](https://polen.itu.edu.tr/items/f587ddae-852b-42dc-8764-a907e913a3ab)).
- Style, not building type: it is a skin of plant relief and ironwork, mostly on rental flats over shops and, at Vlora Han, on an office block.

#### 2. Regions and period
- **Where.** Beyoğlu along İstiklal and Meşrutiyet Caddesi, Osmanbey in Şişli ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)), and Yeldeğirmeni in Kadıköy ([Kayhan Tunalı 2026, Yeldeğirmeni apartments](https://dergipark.org.tr/tr/download/article-file/4675135)).
- **When.** The dated houses here were finished between 1905 and 1910. Casa Botter of 1900–01 is the forerunner ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)). On Taksim's north slope, ornamented blocks of the 1910s give way to Art Deco ([History of Istanbul, architecture in the Republic](https://istanbultarihi.ist/assets/uploads/pdf/cumhuriyet-doneminde-istanbulda-mimarlik-326.pdf)).

#### 3. Building types
- **Flats over a shop.** Maksud Şahbaz Apartmanı had a shop below, Casa Botter a fashion house ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).
- **Rental block.** Yeldeğirmeni's blocks have two flats per floor ([Kayhan Tunalı 2026, Yeldeğirmeni apartments](https://dergipark.org.tr/tr/download/article-file/4675135)).
- **Office variant.** Vlora Han, a six-storey corner block ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).

#### 4. Silhouette and roof
- **Height.** Azaryan Palas shows five storeys to the street ([Günhan 2023, the Azaryan family](https://dergipark.org.tr/tr/download/article-file/3441830)). Tevfik Tura has a basement, a ground floor, four equal floors and a roof level ([ITU record, Tevfik Tura Apartmanı](https://polen.itu.edu.tr/items/f587ddae-852b-42dc-8764-a907e913a3ab)).
- **Mısır Apartmanı, then and now.** It was designed with six storeys; the two terraced ones on top are later ([Taşer, buildings of Mehmed Reşad's reign](https://dergipark.org.tr/tr/download/article-file/5579451)). Another study counts a ground floor, a mezzanine, five floors and a set-back floor with a terrace ([Bayram & Turgut 2021, Mısır and Ceylan apartments](https://dergipark.org.tr/tr/download/article-file/1646427)).
- **Outline.** One flat front, symmetrical at Mısır ([Bayram & Turgut 2021, Mısır and Ceylan apartments](https://dergipark.org.tr/tr/download/article-file/1646427)) and at the Italian Apartmanı; Kehribarcı takes a corner ([Kayhan Tunalı 2026, Yeldeğirmeni apartments](https://dergipark.org.tr/tr/download/article-file/4675135)). Photographs show rounded corners on Frej Apartmanı ([Commons: Frej Apartment](https://commons.wikimedia.org/wiki/Category:Frej_Apartment)) and Vlora Han ([Commons: Vlora Han](https://commons.wikimedia.org/wiki/Category:Vlora_Han)).
- **Roof.** No source read gives a roof covering, pitch or chimney. A plain cornice with a roof hidden from the street is an estimate, not a finding.

#### 5. Facade
- **Ground floor.** Cut stone with horizontal joints at Mısır, and moulded plaster ornament on the floors above ([Bayram & Turgut 2021, Mısır and Ceylan apartments](https://dergipark.org.tr/tr/download/article-file/1646427)).
- **Walls.** Brick, stone and marble together at Kehribarcı ([Kayhan Tunalı 2026, Yeldeğirmeni apartments](https://dergipark.org.tr/tr/download/article-file/4675135)); white limestone ornament, brought from Europe, at Azaryan Palas ([Günhan 2023, the Azaryan family](https://dergipark.org.tr/tr/download/article-file/3441830)).
- **Windows.** Arched on the third floor at Mısır ([Bayram & Turgut 2021, Mısır and Ceylan apartments](https://dergipark.org.tr/tr/download/article-file/1646427)); arched on the ground and top floors with flat lintels between at Celal Muhtar Apartmanı ([Kayhan Tunalı 2026, Yeldeğirmeni apartments](https://dergipark.org.tr/tr/download/article-file/4675135)). Vlora Han has oval and horseshoe-shaped ones, as photographs show ([Commons: Vlora Han](https://commons.wikimedia.org/wiki/Category:Vlora_Han)).
- **Rhythm.** The fronts of Pera (Beyoğlu) repeat one window arrangement, with cornices, pilasters and wrought-iron balcony railings ([Özbek 2020, İstiklal Street after 1970](https://acikerisim.fsm.edu.tr/bitstreams/38ed35d5-fdba-407c-89e2-b77258960ea0/download)).
- **Little colour.** Colour sits mainly in stained glass, says a thesis on Büyükada ([Selvi 2020, Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download)).

**Palette:** grey stone at Mısır ([Commons: Mısır Apartment](https://commons.wikimedia.org/wiki/Category:M%C4%B1s%C4%B1r_Apartment)), white and grey at Azaryan Palas ([Commons: Gümüşsuyu Palas](https://commons.wikimedia.org/wiki/Category:G%C3%BCm%C3%BC%C5%9Fsuyu_Palas)), honey stone at Yazıcızade Apartmanı ([Commons: Yazıcızade Apartment](https://commons.wikimedia.org/wiki/Category:Yaz%C4%B1c%C4%B1zade_Apartment)), all from photographs of today; dark iron is a design choice, and no paint name is documented.

#### 6. Signature details
- **Roses.** Stone roses and large female heads on Casa Botter ([Daily Sabah 2016, Art Nouveau in Beyoğlu](https://www.dailysabah.com/feature/2016/01/30/stories-from-the-art-nouveau-buildings-of-beyoglu)); high rose reliefs, round medallions and French balconies on Vlora Han ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).
- **Ironwork.** An elliptical balcony with a floral railing on Casa Botter; angular, Vienna-type iron on Baudouy ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)); wrought railings on Mısır ([Bayram & Turgut 2021, Mısır and Ceylan apartments](https://dergipark.org.tr/tr/download/article-file/1646427)).
- **Bay window (*cumba*).** Kehribarcı joins the local bay to Art Nouveau carving and has a recessed, half-private entrance ([Kayhan Tunalı 2026, Yeldeğirmeni apartments](https://dergipark.org.tr/tr/download/article-file/4675135)). This is the most local version. At Mısır one bay runs only from the second to the fourth floor ([Bayram & Turgut 2021, Mısır and Ceylan apartments](https://dergipark.org.tr/tr/download/article-file/1646427)).
- **A new dress per floor.** At Maksud Şahbaz the first floor is Art Nouveau, the second neoclassical, the third Baroque ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).

**Street furniture:** Gas lamps, 1,988 in Beyoğlu and 2,644 in Üsküdar and Kadıköy in 1912; no overhead tram wire before 11 February 1914; iron poles for the overhead lines asked for on the Anatolian side, lit from 1927 ([History of Istanbul, electric lighting](https://istanbultarihi.ist/assets/uploads/pdf/istanbulun-aydinlatilmasinda-elektrik-donemi-357.pdf)). D'Aronco's street fountain at Yıldız, 1903–05, has a cast-iron grille of triangles and squares ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).

#### 7. Typical proportions
- **Only measured height.** Tevfik Tura is 24.34 m high over seven levels, on a plot of 463.55 m² ([ITU record, Tevfik Tura Apartmanı](https://polen.itu.edu.tr/items/f587ddae-852b-42dc-8764-a907e913a3ab)).
- **Landmark plot.** Mısır stands on 919 m² ([Bayram & Turgut 2021, Mısır and Ceylan apartments](https://dergipark.org.tr/tr/download/article-file/1646427)).
- **Windows, bays, balconies, front widths.** Not documented online. As stand-ins, Muradiye Han, an office block of 1914, has windows 95 to 115 cm wide and about 2 m high ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)).
- **Legal height.** The building law of 1882 was back in force from 1892 to the end of the Ottoman state ([Turan 2025, 1894 earthquake and building rules](https://dergipark.org.tr/tr/download/article-file/4662989)). It allowed 15 to 20 *zirâ* on a 10-*zirâ* street, and 12 to 18 on an 8-*zirâ* one ([Özcan 2006, urban reforms of the Tanzimat](https://dergipark.org.tr/tr/download/article-file/13268)). At 7.5 m for 10 *zirâ* ([Aksoylu 2017, urban patterns of Istanbul](https://scispace.com/pdf/transformation-of-the-urban-patterns-of-istanbul-under-the-23bztsw3re.pdf)), that is 11.25 to 15 m on a 7.5 m street and 9 to 13.5 m on a 6 m street.
- **Projections.** One study says the same law banned building out over the street ([Özcan 2006, urban reforms of the Tanzimat](https://dergipark.org.tr/tr/download/article-file/13268)), yet houses of 1909 and 1910 have bays, so the full rule is unclear.

**Kit fit:** The 350 cm storey fits the one measured house (estimate: 24.34 / 7 = 3.48 m per level). If its basement lies mostly below the street, the levels are taller (24.34 / 6 = 4.06 m), so a 400 cm variant is worth having. Five storeys make 17.5 m (5 × 3.50), more than the 15 m allowed on a 7.5 m street, so set these houses on wider streets (estimate). No real bay width is known; the 400 cm bay is a free choice.

#### 8. Damaged and ruined look
- **Ruin model.** Vlora Han is severely neglected, with deep cracks and crumbling fronts over a steel frame with masonry walls ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).
- **Under the ornament.** Brick walls with iron lintels and ties, and shallow brick arches between iron beams as floors, at Tevfik Tura ([ITU record, Tevfik Tura Apartmanı](https://polen.itu.edu.tr/items/f587ddae-852b-42dc-8764-a907e913a3ab)). A broken floor edge should show those arches (estimate).

#### 9. Weathering and vegetation
- **Damp and rust.** Tevfik Tura shows damp, salt bloom, rust stains from its metal, damaged render and surface dirt ([ITU record, Tevfik Tura Apartmanı](https://polen.itu.edu.tr/items/f587ddae-852b-42dc-8764-a907e913a3ab)).
- **Blackened stone.** Vlora Han's grey stone is blackened today, as photographs show ([Commons: Vlora Han](https://commons.wikimedia.org/wiki/Category:Vlora_Han)). Plants are not documented online.

#### 10. Architects and builders
- **Hovsep Aznavur.** Mısır Apartmanı ([Bayram & Turgut 2021, Mısır and Ceylan apartments](https://dergipark.org.tr/tr/download/article-file/1646427)); Baudouy Apartmanı (attribution uncertain) ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).
- **Léon Gurekian.** Azaryan Palas ([Günhan 2023, the Azaryan family](https://dergipark.org.tr/tr/download/article-file/3441830)).
- **Konstantinos P. Kyriakidis.** Frej Apartmanı ([Grande Flânerie, Art Nouveau in Istanbul](https://grandeflanerie.com/istanbulartnouveau/)).
- **Giulio Mongeri.** Vlora Han (attribution uncertain): proposed in 2023, earlier given to Raimondo D'Aronco, the architect of Casa Botter ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).

#### 11. Real examples
- **Tevfik Tura Apartmanı, Karakolhane Caddesi 19, Istanbul**. The kit model for size, about 1909, once called Demirciyan; architect unknown. Listed in 1981 and well preserved ([ITU record, Tevfik Tura Apartmanı](https://polen.itu.edu.tr/items/f587ddae-852b-42dc-8764-a907e913a3ab)).
  - Maps: [Google Maps: Tevfik Tura Apartmanı, Karakolhane Caddesi 19, Kadıköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Tevfik+Tura+Apartman%C4%B1,+Karakolhane+Caddesi+19,+Kad%C4%B1k%C3%B6y,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Tevfik Tura Apartmanı, Karakolhane Caddesi 19, Istanbul".
  - Images: [Google Images: Tevfik Tura Apartmanı Yeldeğirmeni Istanbul](https://www.google.com/search?tbm=isch&q=Tevfik+Tura+Apartman%C4%B1+Yelde%C4%9Firmeni+Istanbul)
- **Frej Apartmanı, Okçu Musa Caddesi 1, Istanbul**. Dated 1905–06 by a traveller's list ([Grande Flânerie, Art Nouveau in Istanbul](https://grandeflanerie.com/istanbulartnouveau/)); a newspaper leaves it open between 1890 and 1910 ([Daily Sabah 2016, Art Nouveau in Beyoğlu](https://www.dailysabah.com/feature/2016/01/30/stories-from-the-art-nouveau-buildings-of-beyoglu)).
  - Maps: [Google Maps: Frej Apartmanı, Okçu Musa Caddesi 1, Şişhane, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Frej+Apartman%C4%B1,+Ok%C3%A7u+Musa+Caddesi+1,+%C5%9Ei%C5%9Fhane,+Istanbul,+Turkey)
  - Commons: [Commons: Frej Apartment](https://commons.wikimedia.org/wiki/Category:Frej_Apartment) (category for the building)
  - Images: [Google Images: Frej Apartmanı Şişhane Istanbul](https://www.google.com/search?tbm=isch&q=Frej+Apartman%C4%B1+%C5%9Ei%C5%9Fhane+Istanbul)
- **Meşrutiyet Caddesi 68, Tepebaşı, Istanbul**. An ordinary street house of 1906 by Stefanos and Dimosthenis Georgiadis ([Grande Flânerie, Art Nouveau in Istanbul](https://grandeflanerie.com/istanbulartnouveau/)). Its state today was not found.
  - Maps: [Google Maps: Meşrutiyet Caddesi 68, Tepebaşı, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Me%C5%9Frutiyet+Caddesi+68,+Tepeba%C5%9F%C4%B1,+Istanbul,+Turkey)
  - Commons: [Commons: Meşrutiyet Street, Beyoğlu](https://commons.wikimedia.org/wiki/Category:Me%C5%9Frutiyet_Street,_Beyo%C4%9Flu) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Meşrutiyet Caddesi 68 Tepebaşı Istanbul](https://www.google.com/search?tbm=isch&q=Me%C5%9Frutiyet+Caddesi+68+Tepeba%C5%9F%C4%B1+Istanbul)
- **Azaryan Palas, İnönü Caddesi 18, Istanbul**. A symmetrical front for the Azaryan family, begun in 1903, halted by the government and lived in from 1909. Standing and in private use; its light well and south terrace are later ([Günhan 2023, the Azaryan family](https://dergipark.org.tr/tr/download/article-file/3441830)).
  - Maps: [Google Maps: Gümüşsuyu Palas, İnönü Caddesi 18, Gümüşsuyu, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=G%C3%BCm%C3%BC%C5%9Fsuyu+Palas,+%C4%B0n%C3%B6n%C3%BC+Caddesi+18,+G%C3%BCm%C3%BC%C5%9Fsuyu,+Istanbul,+Turkey)
  - Commons: [Commons: Gümüşsuyu Palas](https://commons.wikimedia.org/wiki/Category:G%C3%BCm%C3%BC%C5%9Fsuyu_Palas) (category for the building)
  - Images: [Google Images: Gümüşsuyu Palas Azaryan Istanbul](https://www.google.com/search?tbm=isch&q=G%C3%BCm%C3%BC%C5%9Fsuyu+Palas+Azaryan+Istanbul)
- **Mısır Apartmanı, İstiklal Caddesi, Istanbul**. The landmark version, 1910, at İstiklal Caddesi 303–305 ([Bayram & Turgut 2021, Mısır and Ceylan apartments](https://dergipark.org.tr/tr/download/article-file/1646427)); another address list gives no. 163. A newspaper says it was begun in 1905 and took 5 to 10 years, and that in 2016 it held restaurants, galleries and offices ([Daily Sabah 2016, Art Nouveau in Beyoğlu](https://www.dailysabah.com/feature/2016/01/30/stories-from-the-art-nouveau-buildings-of-beyoglu)).
  - Maps: [Google Maps: Mısır Apartmanı, İstiklal Caddesi, Beyoğlu, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=M%C4%B1s%C4%B1r+Apartman%C4%B1,+%C4%B0stiklal+Caddesi,+Beyo%C4%9Flu,+Istanbul,+Turkey)
  - Commons: [Commons: Mısır Apartment](https://commons.wikimedia.org/wiki/Category:M%C4%B1s%C4%B1r_Apartment) (category for the building)
  - Images: [Google Images: Mısır Apartmanı Beyoğlu Istanbul](https://www.google.com/search?tbm=isch&q=M%C4%B1s%C4%B1r+Apartman%C4%B1+Beyo%C4%9Flu+Istanbul)
- **Kehribarcı Apartmanı, Yeldeğirmeni, Istanbul**. The bay-window version, 1909, by the builder Levhi Kehribarcı, at the corner of İskele and Akif Bey streets. It survives ([Kayhan Tunalı 2026, Yeldeğirmeni apartments](https://dergipark.org.tr/tr/download/article-file/4675135)).
  - Maps: [Google Maps: Kehribarcı Apartmanı, İskele Sokak, Yeldeğirmeni, Kadıköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Kehribarc%C4%B1+Apartman%C4%B1,+%C4%B0skele+Sokak,+Yelde%C4%9Firmeni,+Kad%C4%B1k%C3%B6y,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Kehribarcı Apartmanı, Yeldeğirmeni, Istanbul".
  - Images: [Google Images: Kehribarcı Apartmanı Yeldeğirmeni Istanbul](https://www.google.com/search?tbm=isch&q=Kehribarc%C4%B1+Apartman%C4%B1+Yelde%C4%9Firmeni+Istanbul)
- **Italian Apartmanı, Yeldeğirmeni, Istanbul**. A symmetrical rental block of 1909, also called Valpreda Apartmanı. It survives; its architect is not named ([Kayhan Tunalı 2026, Yeldeğirmeni apartments](https://dergipark.org.tr/tr/download/article-file/4675135)).
  - Maps: [Google Maps: Valpreda Apartmanı, Yeldeğirmeni, Kadıköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Valpreda+Apartman%C4%B1,+Yelde%C4%9Firmeni,+Kad%C4%B1k%C3%B6y,+Istanbul,+Turkey)
  - Commons: [Commons: Valpreda Apartment](https://commons.wikimedia.org/wiki/Category:Valpreda_Apartment) (category for the building)
  - Images: [Google Images: Valpreda Apartmanı Yeldeğirmeni Istanbul](https://www.google.com/search?tbm=isch&q=Valpreda+Apartman%C4%B1+Yelde%C4%9Firmeni+Istanbul)
- **Baudouy Apartmanı, Meşrutiyet Caddesi, Istanbul**. Rows of large rectangular windows, 1907. A painting museum since 2021 ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).
  - Maps: [Google Maps: Türkiye İş Bankası Resim Heykel Müzesi, Meşrutiyet Caddesi, Beyoğlu, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=T%C3%BCrkiye+%C4%B0%C5%9F+Bankas%C4%B1+Resim+Heykel+M%C3%BCzesi,+Me%C5%9Frutiyet+Caddesi,+Beyo%C4%9Flu,+Istanbul,+Turkey)
  - Commons: [Commons: Baudouy Building](https://commons.wikimedia.org/wiki/Category:Baudouy_Building) (category for the building)
  - Images: [Google Images: Baudouy Apartmanı Meşrutiyet Caddesi Istanbul](https://www.google.com/search?tbm=isch&q=Baudouy+Apartman%C4%B1+Me%C5%9Frutiyet+Caddesi+Istanbul)
- **Maksud Şahbaz Apartmanı, Halaskargazi Caddesi, Istanbul**. A corner house with a shop, by Léon Gurekian, 1905. It is a private home with a maintained front ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).
  - Maps: [Google Maps: Halaskargazi Caddesi and Rumeli Caddesi corner, Osmanbey, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Halaskargazi+Caddesi+and+Rumeli+Caddesi+corner,+Osmanbey,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Maksud Şahbaz Apartmanı, Halaskargazi Caddesi, Istanbul".
  - Images: [Google Images: Maksud Şahbaz Apartmanı Osmanbey Istanbul](https://www.google.com/search?tbm=isch&q=Maksud+%C5%9Eahbaz+Apartman%C4%B1+Osmanbey+Istanbul)
- **Vlora Han, Büyük Postane Caddesi 18, Istanbul**. The office variant, dated 1904–05 ([Grande Flânerie, Art Nouveau in Istanbul](https://grandeflanerie.com/istanbulartnouveau/)) or 1904–08. A protected monument of the first degree, but badly neglected, with small shops at the entrance ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).
  - Maps: [Google Maps: Vlora Han, Büyük Postane Caddesi 18, Sirkeci, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Vlora+Han,+B%C3%BCy%C3%BCk+Postane+Caddesi+18,+Sirkeci,+Istanbul,+Turkey)
  - Commons: [Commons: Vlora Han](https://commons.wikimedia.org/wiki/Category:Vlora_Han) (category for the building)
  - Images: [Google Images: Vlora Han Sirkeci Istanbul](https://www.google.com/search?tbm=isch&q=Vlora+Han+Sirkeci+Istanbul)

#### 12. Nano Banana 3 prompt
> One Art Nouveau apartment house in İstiklal Caddesi, Beyoğlu, Istanbul, in 1912, modelled on Mısır Apartmanı alone. A flat, symmetrical street wall of six storeys in grey stone. Ground floor of cut stone with strong horizontal joints, any sign left blank. Moulded plaster ornament on the floors above. One repeated window arrangement, with arched windows on the third floor. A bay window running only from the second to the fourth floor on the north-east side. Wrought-iron balcony railings, pilasters and a top cornice. A little stained glass. A plain street surface with gas lamps. Leave out the two later terraced storeys, overhead tram wires, plastic windows and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [ITU record: Tevfik Tura Apartmanı, conservation project](https://polen.itu.edu.tr/items/f587ddae-852b-42dc-8764-a907e913a3ab): height, levels, structure and decay of the only measured house.
- [Bayram & Turgut 2021: Mısır and Ceylan apartments](https://dergipark.org.tr/tr/download/article-file/1646427): address, date, floors and front of Mısır Apartmanı.
- [Kayhan Tunalı 2026: Yeldeğirmeni apartments](https://dergipark.org.tr/tr/download/article-file/4675135): Kehribarcı, Italian and Celal Muhtar apartments.
- [Günhan 2023: the Azaryan family](https://dergipark.org.tr/tr/download/article-file/3441830): Azaryan Palas.
- [Taşer: buildings of Mehmed Reşad's reign](https://dergipark.org.tr/tr/download/article-file/5579451): Mısır designed with six storeys.
- [Özcan 2006: urban reforms of the Tanzimat](https://dergipark.org.tr/tr/download/article-file/13268): street classes and heights in the law of 1882.
- [Turan 2025: 1894 earthquake and building rules](https://dergipark.org.tr/tr/download/article-file/4662989): which building law was in force.
- [Aksoylu 2017: urban patterns of Istanbul](https://scispace.com/pdf/transformation-of-the-urban-patterns-of-istanbul-under-the-23bztsw3re.pdf): street widths in metres and *zirâ*.
- [Özbek 2020: İstiklal Street after 1970](https://acikerisim.fsm.edu.tr/bitstreams/38ed35d5-fdba-407c-89e2-b77258960ea0/download): general look of the fronts.
- [Selvi 2020: Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download): where colour is used.
- [Karahan 2007, ITU thesis: Muradiye Han](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf): borrowed window sizes.
- [History of Istanbul: electric lighting](https://istanbultarihi.ist/assets/uploads/pdf/istanbulun-aydinlatilmasinda-elektrik-donemi-357.pdf): lamps, poles and tram dates.
- [History of Istanbul: architecture in the Republic](https://istanbultarihi.ist/assets/uploads/pdf/cumhuriyet-doneminde-istanbulda-mimarlik-326.pdf): the change to Art Deco north of Taksim.
- [ArtDog Istanbul: Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/): Vlora Han, Casa Botter, Baudouy and Şahbaz.
- [Daily Sabah 2016: Art Nouveau in Beyoğlu](https://www.dailysabah.com/feature/2016/01/30/stories-from-the-art-nouveau-buildings-of-beyoglu): newspaper; Casa Botter's ornament, and the use of Mısır in 2016.
- [Grande Flânerie: Art Nouveau in Istanbul](https://grandeflanerie.com/istanbulartnouveau/): traveller's list with addresses, dates and architects.
- [Commons: Vlora Han](https://commons.wikimedia.org/wiki/Category:Vlora_Han): windows, corner and blackened stone today.
- [Commons: Frej Apartment](https://commons.wikimedia.org/wiki/Category:Frej_Apartment): rounded corner.
- [Commons: Mısır Apartment](https://commons.wikimedia.org/wiki/Category:M%C4%B1s%C4%B1r_Apartment): colour today.
- [Commons: Gümüşsuyu Palas](https://commons.wikimedia.org/wiki/Category:G%C3%BCm%C3%BC%C5%9Fsuyu_Palas): colour and storeys of Azaryan Palas today.
- [Commons: Yazıcızade Apartment](https://commons.wikimedia.org/wiki/Category:Yaz%C4%B1c%C4%B1zade_Apartment): colour today.

#### 14. Confidence
**Confidence: Medium.** Look, dates and most addresses are solid. Sizes are thin: one total height, no window, bay or front widths, and no roof covering; two dates rest on a traveller's list.

### TR-5 · Wooden summer mansion and waterside house (*köşk* and *yalı*)

**Category:** Expressive 1870–1939
**At a glance:** A boarded timber house on a masonry base, under a broken roof with a turret or raised gable, where the ornament hangs from deep eaves and balconies and the wall faces stay plain.

#### 1. Name and local term
- **English:** wooden summer mansion, or waterside house on the shore.
- **Turkish:** *köşk* (villa in a garden), *yalı* (house on the water) and *şale* (chalet type). The house measured for this entry is called Western eclectic with Art Nouveau parts, of chalet type ([Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)).

Style, not building type: boards, a broken roof and hanging fretwork make it a style, and it covers garden villas, waterside houses and very large mansions.

#### 2. Regions and period
- **Where:** the garden suburbs of the Kadıköy side, such as Erenköy, Göztepe and Bostancı ([Erarslan 2023, Kadıköy summerhouses](https://www.az.itu.edu.tr/jfa/article/download/712/656/3893)), the Maden quarter of Büyükada ([Selvi 2020, Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download)) and the Bosphorus shore at Yeniköy ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).
- **When:** the six examples with a building year were finished between 1906 and about 1910 (sources in field 11). Many Büyükada houses have no date and may be older; the study that describes them covers 19th-century façades by its title ([Selvi 2020, Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download)).

#### 3. Building types
- **Garden villa:** the kiosks (*köşk*) of Kadıköy ([Erarslan 2023, Kadıköy summerhouses](https://www.az.itu.edu.tr/jfa/article/download/712/656/3893)).
- **Pairs:** waterside twins at Yeniköy ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)), and the undated twin house Sofia Evi on Büyükada ([Selvi 2020, Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download)).
- **Very large mansion:** Ziyaeddin Efendi Köşkü, about 440 m² a floor ([Bildiş 2023, Ziyaeddin Efendi Köşkü](https://ada.atilim.edu.tr/bitstreams/ff2a96de-a503-46da-b457-391bb4c6bf7d/download)).
- **Neighbours, not examples:** Hıdiv Kasrı, whose source names façade stones and no timber wall ([GZT, Hıdiv Kasrı](https://www.gzt.com/mimari/hidiv-kasri-istanbulda-art-nouveau-mirasi-ve-restorasyon-hikyesi-3799820)), and the red-brick Perili Köşk ([Wikipedia, Perili Köşk](https://en.wikipedia.org/wiki/Perili_K%C3%B6%C5%9Fk)) and Bulgur Palas ([Wikipedia, Bulgur Palas](https://en.wikipedia.org/wiki/Bulgur_Palas)).

#### 4. Silhouette and roof
- **Mass:** one or two boarded timber floors plus an attic, over a masonry basement or ground floor ([Erarslan 2023, Kadıköy summerhouses](https://www.az.itu.edu.tr/jfa/article/download/712/656/3893); [Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)). Ziyaeddin Efendi Köşkü rises to a ground floor, three upper floors and an attic ([Bildiş 2023, Ziyaeddin Efendi Köşkü](https://ada.atilim.edu.tr/bitstreams/ff2a96de-a503-46da-b457-391bb4c6bf7d/download)).
- **Broken roof:** Gezeryan Köşkü has a barrel roof over the main mass and hipped roofs over two side wings ([Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)). Usulcuoğlu Köşkü II has a steep pointed roof with a curved, lace-worked eave ([Selvi 2020, Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download)). No source gives a pitch in degrees.
- **Turrets and lookouts:** Mihran Efendi's kiosk in Erenköy has a mansard roof and a lookout room (*cihannüma*) under a crested cone ([Erarslan 2023, Kadıköy summerhouses](https://www.az.itu.edu.tr/jfa/article/download/712/656/3893)). Photographs show a red metal mansard cap with iron cresting on Ragıp Paşa Köşkü ([Commons: Ragıp Pasha Mansion](https://commons.wikimedia.org/wiki/Category:Rag%C4%B1p_Pasha_Mansion)) and two octagonal turrets on the undated Ahmed Afif Paşa Yalısı ([Commons: Ahmed Afif Paşa Yalısı](https://commons.wikimedia.org/wiki/Category:Ahmed_Afif_Pa%C5%9Fa_Yal%C4%B1s%C4%B1)).
- **Covering:** Marseille tile (flat interlocking clay tile), with zinc on the balcony roofs, at Ziyaeddin Efendi, laid new in 2012 and 2013 to match the old tiles ([Bildiş 2023, Ziyaeddin Efendi Köşkü](https://ada.atilim.edu.tr/bitstreams/ff2a96de-a503-46da-b457-391bb4c6bf7d/download)); lead at Abdülmecid Efendi Köşkü ([Serhadoğlu 1987, Abdülmecid Efendi Köşkü](https://nek.istanbul.edu.tr/ekos/TEZ/18212.pdf)).
- **Eaves:** at Gezeryan 90 to 120 cm on the hipped roofs and 100, 150 and 200 cm on the sides of the barrel roof ([Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)).

#### 5. Facade
- **Boards:** 10 to 32 cm wide on Istanbul's wooden houses, with cover battens on boards wider than 20 to 24 cm ([DergiPark, elements of Istanbul wooden houses](https://dergipark.org.tr/en/download/article-file/859388)); about 25 cm at Gezeryan ([Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)).
- **Base:** Gezeryan's rendered ground floor has joints cut 25 cm apart, so that both floors read as one pattern ([Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)).
- **Openings:** on Büyükada, tall double-leaf windows with timber shutters, arched attic windows, and a door on the axis, up a flight of steps and under a balcony on two posts ([Selvi 2020, Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download)).
- **Colours:** boards were painted white, yellow, pink, red and other tones ([DergiPark, elements of Istanbul wooden houses](https://dergipark.org.tr/en/download/article-file/859388)). Gezeryan is white with a pink kitchen wing, its neighbours yellow and green ([Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)). The Huber Mansion shows cream boards, white trim and orange-red tile-hung gables today ([Commons: Huber Kiosk](https://commons.wikimedia.org/wiki/Category:Huber_Kiosk)).

**Palette:** white or cream boards, or pale yellow, pink, red or green ones; white trim; orange-red tile; grey zinc on balcony roofs (a reading of the sources and photographs; no paint names are documented).

#### 6. Signature details
- **Fretwork (*ahşap dantel*, "timber lace"):** openwork and timber festoons hang from Gezeryan's gable eaves ([Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)), and drop shapes from the eaves on Büyükada ([Selvi 2020, Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download)).
- **Where ornament sits:** on balconies, railings, brackets and eaves, not on wall faces ([Selvi 2020, Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download)). This is the main rule for the kit.
- **Balconies:** wide arched ones on the Yeniköy twins ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)), arched attic balconies on timber posts in Kadıköy ([Erarslan 2023, Kadıköy summerhouses](https://www.az.itu.edu.tr/jfa/article/download/712/656/3893)), and S and C curves in the railings on Büyükada ([Selvi 2020, Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download)).
- **Glazed porch (*rüzgârlık*):** Ziyaeddin Efendi has a marble T-shaped stair under a canopy with square panes in four colours and a zinc roof ([Bildiş 2023, Ziyaeddin Efendi Köşkü](https://ada.atilim.edu.tr/bitstreams/ff2a96de-a503-46da-b457-391bb4c6bf7d/download)).

**Street furniture:** gas lamps, 2,644 of them in Üsküdar and Kadıköy in 1912 (the district figures of the source do not add up to its total); strong single electric lamps on the quays of Büyükdere and Sarıyer in 1924; electric lighting on the Anatolian side from 1927 ([History of Istanbul, electric lighting](https://istanbultarihi.ist/assets/uploads/pdf/istanbulun-aydinlatilmasinda-elektrik-donemi-357.pdf)). Garden walls, gates and paving are not documented online.

#### 7. Typical proportions
Ceilings are clear heights. The house figures without another name are Gezeryan's ([Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)).

| Element | Figure |
|---|---|
| Ceilings, ground and first floor | about 4.00 m and 4.30 m; smaller rooms 3.60 m and 3.00 m |
| Floor to floor, comparisons | 4.00 m in the masonry Şengör House, Yeşilköy ([Gümülcinelioğlu 2008, Şengör House](https://polen.itu.edu.tr/bitstream/11527/4322/1/8827.pdf)); floors at 0, +4 and +8 m in the Yılmaz Yalçın house, Ereğli ([Kızmaz 2021, Yılmaz Yalçın house, Ereğli](https://acikerisim.fsm.edu.tr/bitstreams/c757825a-634e-4d2a-b1f5-c1a4b4253403/download)) |
| Plinth | 1.00 m; 0.60 m on the north-west side |
| Windows | 112 × 235 cm; narrow sashes 70 × 180 and 70 × 223 cm |
| Entrance | 346 × 311 cm, four leaves |
| Walls | about 25 cm masonry below, 20 cm timber above |

**Kit fit:** Gezeryan's ceilings plus an assumed 30 cm floor give 400 + 30 = 430 cm and 430 + 30 = 460 cm from floor to floor, so the 350 cm storey is 80 to 110 cm too low; a tall 440 cm storey is a fair variant (estimate). Two 112 cm windows fit a 400 cm bay and leave 176 cm of wall.

#### 8. Damaged and ruined look
- **First losses:** Gezeryan has flaking paint, missing eaves pieces and festoons, lost gutters, broken shutters and one balcony without a railing ([Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)).
- **Under the boards:** a timber frame with laths 5 to 6 cm wide under about 1 cm of plaster (*bağdadi*) ([Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)). In the smaller timber houses of Zeyrek the main posts stand every 1.5 to 2 m ([METU JFA 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf)).
- **Fire:** the men's house (*selamlık*) of Ziyaeddin Efendi burned and was not rebuilt ([Bildiş 2023, Ziyaeddin Efendi Köşkü](https://ada.atilim.edu.tr/bitstreams/ff2a96de-a503-46da-b457-391bb4c6bf7d/download)), and the Rosolato and Ralli houses on Büyükada burned too ([METU thesis on Büyükada summer houses](https://etd.lib.metu.edu.tr/upload/12618649/index.pdf)).
- **Ruin model:** Ragıp Paşa Köşkü, with peeling cream-grey timber and a three-storey carved balcony tower, as photographs show ([Commons: Ragıp Pasha Mansion](https://commons.wikimedia.org/wiki/Category:Rag%C4%B1p_Pasha_Mansion)).

#### 9. Weathering and vegetation
- **Moss:** on Gezeryan's north-west side, where a downpipe is gone, and on the shed roof ([Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)).
- **Bare boards:** some Büyükada houses show unpainted grey-brown boards today ([Commons: Houses in Büyükada](https://commons.wikimedia.org/wiki/Category:Houses_in_B%C3%BCy%C3%BCkada)), and balconies there are often closed in later with shutters ([Selvi 2020, Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download)).

#### 10. Architects and builders
- **Raimondo D'Aronco:** the Yeniköy twins ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).
- **August Carl Friedrich Jasmund:** Ragıp Paşa Köşkü ([Wikipedia, Ragıp Pasha Mansion](https://en.wikipedia.org/wiki/Rag%C4%B1p_Pasha_Mansion)).
- **Mimar Kemaleddin:** Ahmet Ratip Paşa Köşkü ([Bildiş 2023, Ziyaeddin Efendi Köşkü](https://ada.atilim.edu.tr/bitstreams/ff2a96de-a503-46da-b457-391bb4c6bf7d/download)).
- **Vedat Tek:** Ziyaeddin Efendi Köşkü (attribution uncertain) ([Bildiş 2023, Ziyaeddin Efendi Köşkü](https://ada.atilim.edu.tr/bitstreams/ff2a96de-a503-46da-b457-391bb4c6bf7d/download)).
- **Evdokimos:** builder of Usulcuoğlu Köşkü II ([Selvi 2020, Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download)).

#### 11. Real examples
- **Faik and Bekir Bey yalıs, Köybaşı Caddesi, Istanbul**. Waterside twins of 1906 beside Yeniköy pier. They are private homes; the timber structure was reinforced later and much outside detail was kept ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)).
  - Maps: [Google Maps: Faik ve Bekir Bey Yalısı, Köybaşı Caddesi, Yeniköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Faik+ve+Bekir+Bey+Yal%C4%B1s%C4%B1,+K%C3%B6yba%C5%9F%C4%B1+Caddesi,+Yenik%C3%B6y,+Istanbul,+Turkey)
  - Commons: [Commons: İkiz Yalı (Yeniköy)](https://commons.wikimedia.org/wiki/Category:%C4%B0kiz_Yal%C4%B1_%28Yenik%C3%B6y%29) (category for the building)
  - Images: [Google Images: Faik ve Bekir Bey Yalısı Yeniköy Istanbul](https://www.google.com/search?tbm=isch&q=Faik+ve+Bekir+Bey+Yal%C4%B1s%C4%B1+Yenik%C3%B6y+Istanbul)
- **Usulcuoğlu Köşkü II, Yılmaz Türk Caddesi 100, Büyükada**. Built in 1908, with the steep roof of field 4. It was repaired in 1985 and gained a stair on the north side ([Selvi 2020, Büyükada Maden façades](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download)).
  - Maps: [Google Maps: Yılmaz Türk Caddesi 100, Büyükada, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Y%C4%B1lmaz+T%C3%BCrk+Caddesi+100,+B%C3%BCy%C3%BCkada,+Istanbul,+Turkey)
  - Commons: [Commons: Houses in Büyükada](https://commons.wikimedia.org/wiki/Category:Houses_in_B%C3%BCy%C3%BCkada) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Usulcuoğlu Köşkü Büyükada](https://www.google.com/search?tbm=isch&q=Usulcuo%C4%9Flu+K%C3%B6%C5%9Fk%C3%BC+B%C3%BCy%C3%BCkada)
- **Ziyaeddin Efendi Köşkü, Kadıköy, Istanbul**. Built in 1909 and finished about 1910, with a plastered base, timber cladding, hexagonal bays and five balconies. It was a school, stood empty, was restored in 2012 and 2013 and is now a company head office; how much old timber was kept is not clear ([Bildiş 2023, Ziyaeddin Efendi Köşkü](https://ada.atilim.edu.tr/bitstreams/ff2a96de-a503-46da-b457-391bb4c6bf7d/download)).
  - Maps: [Google Maps: Şehzade Ziyaeddin Efendi Köşkü, Kadıköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=%C5%9Eehzade+Ziyaeddin+Efendi+K%C3%B6%C5%9Fk%C3%BC,+Kad%C4%B1k%C3%B6y,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Ziyaeddin Efendi Köşkü, Kadıköy, Istanbul".
  - Images: [Google Images: Ziyaeddin Efendi Köşkü Kadıköy](https://www.google.com/search?tbm=isch&q=Ziyaeddin+Efendi+K%C3%B6%C5%9Fk%C3%BC+Kad%C4%B1k%C3%B6y)
- **Ragıp Paşa Köşkü, Cemil Topuzlu Caddesi, Istanbul**. Built in 1906 on the Marmara shore: a basement and three storeys, in masonry covered with wood above the basement. It is neglected and has lost its pavilion and an outbuilding ([Wikipedia, Ragıp Pasha Mansion](https://en.wikipedia.org/wiki/Rag%C4%B1p_Pasha_Mansion)).
  - Maps: [Google Maps: Ragıp Paşa Köşkü, Cemil Topuzlu Caddesi, Caddebostan, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Rag%C4%B1p+Pa%C5%9Fa+K%C3%B6%C5%9Fk%C3%BC,+Cemil+Topuzlu+Caddesi,+Caddebostan,+Istanbul,+Turkey)
  - Commons: [Commons: Ragıp Pasha Mansion](https://commons.wikimedia.org/wiki/Category:Rag%C4%B1p_Pasha_Mansion) (category for the building)
  - Images: [Google Images: Ragıp Paşa Köşkü Caddebostan](https://www.google.com/search?tbm=isch&q=Rag%C4%B1p+Pa%C5%9Fa+K%C3%B6%C5%9Fk%C3%BC+Caddebostan)
- **Huber Mansion, Tarabya, Istanbul**. In 1906 Raimondo D'Aronco added three three-storey blocks, joined to the older house by a bridge. It is a presidential residence ([Wikipedia, Huber Mansion](https://en.wikipedia.org/wiki/Huber_Mansion)). The page names no wall material; photographs show boards.
  - Maps: [Google Maps: Huber Köşkü, Tarabya, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Huber+K%C3%B6%C5%9Fk%C3%BC,+Tarabya,+Istanbul,+Turkey)
  - Commons: [Commons: Huber Kiosk](https://commons.wikimedia.org/wiki/Category:Huber_Kiosk) (category for the building)
  - Images: [Google Images: Huber Köşkü Tarabya](https://www.google.com/search?tbm=isch&q=Huber+K%C3%B6%C5%9Fk%C3%BC+Tarabya)
- **Ahmet Ratip Paşa Köşkü, Çamlıca, Istanbul**. Built from 1903 to 1908, with timber floors on a masonry basement ([Bildiş 2023, Ziyaeddin Efendi Köşkü](https://ada.atilim.edu.tr/bitstreams/ff2a96de-a503-46da-b457-391bb4c6bf7d/download)). The source does not give its state today.
  - Maps: [Google Maps: Ahmet Ratip Paşa Köşkü, Çamlıca, Üsküdar, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Ahmet+Ratip+Pa%C5%9Fa+K%C3%B6%C5%9Fk%C3%BC,+%C3%87aml%C4%B1ca,+%C3%9Csk%C3%BCdar,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Ahmet Ratip Paşa Köşkü, Çamlıca, Istanbul".
  - Images: [Google Images: Ahmet Ratip Paşa Köşkü Çamlıca](https://www.google.com/search?tbm=isch&q=Ahmet+Ratip+Pa%C5%9Fa+K%C3%B6%C5%9Fk%C3%BC+%C3%87aml%C4%B1ca)
- **Gezeryan Köşkü, Tüccarbaşı Sokak, Istanbul**. The measured house, dated to the first quarter of the 20th century, or more loosely between 1909 and 1942, without a building year. It was decayed when a thesis of 2015 surveyed it ([Sağıroğlu Gökçınar 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf)).
  - Maps: [Google Maps: Tüccarbaşı Sokak, 19 Mayıs Mahallesi, Kadıköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=T%C3%BCccarba%C5%9F%C4%B1+Sokak,+19+May%C4%B1s+Mahallesi,+Kad%C4%B1k%C3%B6y,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Gezeryan Köşkü, Tüccarbaşı Sokak, Istanbul".
  - Images: [Google Images: Gezeryan Köşkü Kadıköy](https://www.google.com/search?tbm=isch&q=Gezeryan+K%C3%B6%C5%9Fk%C3%BC+Kad%C4%B1k%C3%B6y)
- **Abdülmecid Efendi Köşkü, Bağlarbaşı, Istanbul**. Stand-in, undated: one tile carries the year 1903 and the gate was rebuilt in the 1900s. It has two timber floors on a masonry basement and projections on all four fronts; its state today is not given ([Serhadoğlu 1987, Abdülmecid Efendi Köşkü](https://nek.istanbul.edu.tr/ekos/TEZ/18212.pdf)).
  - Maps: [Google Maps: Abdülmecid Efendi Köşkü, Bağlarbaşı, Üsküdar, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Abd%C3%BClmecid+Efendi+K%C3%B6%C5%9Fk%C3%BC,+Ba%C4%9Flarba%C5%9F%C4%B1,+%C3%9Csk%C3%BCdar,+Istanbul,+Turkey)
  - Commons: [Commons: Abdülmecid Efendi Köşkü](https://commons.wikimedia.org/wiki/Category:Abd%C3%BClmecid_Efendi_K%C3%B6%C5%9Fk%C3%BC) (category for the building)
  - Images: [Google Images: Abdülmecid Efendi Köşkü Bağlarbaşı](https://www.google.com/search?tbm=isch&q=Abd%C3%BClmecid+Efendi+K%C3%B6%C5%9Fk%C3%BC+Ba%C4%9Flarba%C5%9F%C4%B1)

#### 12. Nano Banana 3 prompt
> A wooden summer mansion in its garden in Erenköy, on the Kadıköy side of Istanbul, in 1912. Draw a rendered ground floor with horizontal joints on a one-metre plinth, one boarded timber floor above it and an attic; a central barrel roof between two hipped wings; orange-red Marseille tiles; eaves about a metre deep; openwork timber festoons hanging from the gable; white boards with a pink kitchen wing; tall double windows with timber shutters; an arched attic balcony on timber posts; a marble stair under a glazed porch with square panes in four colours; one gas lamp in the lane. Leave out concrete additions, plastic windows and electric wires. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Sağıroğlu Gökçınar, Istanbul Technical University thesis, 2015, Gezeryan Köşkü](https://polen.itu.edu.tr/bitstream/11527/14394/1/10067010.pdf): the measured house, with rooms, windows, eaves, colours and decay.
- [Bildiş, Atılım University thesis, 2023, Ziyaeddin Efendi Köşkü](https://ada.atilim.edu.tr/bitstreams/ff2a96de-a503-46da-b457-391bb4c6bf7d/download): roof, porch, restoration, and dates of Ahmet Ratip Paşa Köşkü.
- [Selvi, thesis, 2020, façades of the Maden quarter, Büyükada](https://openaccess.gedik.edu.tr/bitstreams/266520c2-de00-4eb0-b41f-52dab25f0239/download): roofs, ornament, Usulcuoğlu Köşkü II.
- [Erarslan, ITU A/Z journal, 2023, summerhouses of Kadıköy](https://www.az.itu.edu.tr/jfa/article/download/712/656/3893): mass, towers, balconies.
- [DergiPark article, elements of Istanbul's late Ottoman wooden houses](https://dergipark.org.tr/en/download/article-file/859388): board widths and paint colours.
- [METU Journal of the Faculty of Architecture, 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf): posts of timber houses.
- [Serhadoğlu, Istanbul University thesis, 1987, Abdülmecid Efendi Köşkü](https://nek.istanbul.edu.tr/ekos/TEZ/18212.pdf): form, lead roof, uncertain date.
- [Gümülcinelioğlu, Istanbul Technical University thesis, 2008, Şengör House, Yeşilköy](https://polen.itu.edu.tr/bitstream/11527/4322/1/8827.pdf): a floor-to-floor height for comparison.
- [Kızmaz, FSM University thesis, 2021, Yılmaz Yalçın house, Ereğli](https://acikerisim.fsm.edu.tr/bitstreams/c757825a-634e-4d2a-b1f5-c1a4b4253403/download): floor levels for comparison.
- [METU thesis on Büyükada summer houses](https://etd.lib.metu.edu.tr/upload/12618649/index.pdf): houses lost to fire.
- [ArtDog Istanbul, Istanbul and its Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/): the Yeniköy twins.
- [History of Istanbul, electric lighting](https://istanbultarihi.ist/assets/uploads/pdf/istanbulun-aydinlatilmasinda-elektrik-donemi-357.pdf): gas and electric street lamps.
- [GZT, Hıdiv Kasrı](https://www.gzt.com/mimari/hidiv-kasri-istanbulda-art-nouveau-mirasi-ve-restorasyon-hikyesi-3799820): why it is not an example.
- [Wikipedia, Ragıp Pasha Mansion](https://en.wikipedia.org/wiki/Rag%C4%B1p_Pasha_Mansion): date, architect, structure, state.
- [Wikipedia, Huber Mansion](https://en.wikipedia.org/wiki/Huber_Mansion): extension of 1906, use today.
- [Wikipedia, Perili Köşk](https://en.wikipedia.org/wiki/Perili_K%C3%B6%C5%9Fk): brick neighbour.
- [Wikipedia, Bulgur Palas](https://en.wikipedia.org/wiki/Bulgur_Palas): brick neighbour.
- [Wikimedia Commons, Ragıp Pasha Mansion](https://commons.wikimedia.org/wiki/Category:Rag%C4%B1p_Pasha_Mansion): turret, balcony tower, peeling timber.
- [Wikimedia Commons, Huber Kiosk](https://commons.wikimedia.org/wiki/Category:Huber_Kiosk): colours today.
- [Wikimedia Commons, Ahmed Afif Paşa Yalısı](https://commons.wikimedia.org/wiki/Category:Ahmed_Afif_Pa%C5%9Fa_Yal%C4%B1s%C4%B1): turrets.
- [Wikimedia Commons, Houses in Büyükada](https://commons.wikimedia.org/wiki/Category:Houses_in_B%C3%BCy%C3%BCkada): bare and painted boards.

#### 14. Confidence
**Confidence: High.** Outline, ornament and colours rest on several theses and photographs; the dates come from two theses, a web article and, for two houses, Wikipedia. Room heights and opening sizes come from one timber house, and roof pitch and street furniture are thin.

### TR-6 · Istanbul row house with bay window (*cumbalı sıra ev*)

**Category:** Urban or civic
**At a glance:** A row of narrow party-wall fronts, one house to one bay, each with a small closed bay window on the first floor and a balcony above it, in masonry or in boarded timber.

#### 1. Name and local term
- **Turkish:** *cumbalı sıra ev*, from *sıra ev* (row house) and *cumba* (closed bay on an upper floor).

Style, not building type: the repeated narrow front with its stack of bay and balcony is the style; it covers family houses and long planned rows, in masonry or boards.

#### 2. Regions and period
- **Where:** Fener and Balat, Kumkapı, Arnavutköy, Elmadağ, and Yeldeğirmeni in Kadıköy ([Batur, Yücel & Fersan 1979, Istanbul row houses](https://open.metu.edu.tr/bitstream/handle/11511/51214/185-205.pdf)); boarded rows in Zeyrek ([METU JFA 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf)); related houses in Kuzguncuk ([DergiPark, Kuzguncuk doors](https://dergipark.org.tr/tr/download/article-file/1540027)).
- **When:** a type that carried over from the 1890s. It was the usual urban form by the end of the 19th century and was given up by the late 1910s ([Yücel 2004, row house in Istanbul](https://www.az.itu.edu.tr/jfa/article/download/529/479/1415)). **No example here has an exact building year after 1905**: these are older streets that stood through 1905 to 1935.
- **Fires:** the fires of 1887 and 1908 shaped today's streets in Arnavutköy ([Nayır 1978, Arnavutköy](https://open.metu.edu.tr/bitstream/handle/11511/51234/159-177.pdf)). After the İshakpaşa fire of 1912 (about 900 buildings), only 24 new ones stood nine years after the new plan was approved ([Gürses Söğüt 2019, İshakpaşa fire](https://open.metu.edu.tr/bitstream/handle/11511/50616/metujfa2019103.pdf)), so a cleared, burned block is true to the period.

#### 3. Building types
- **Family house:** one room to the front and one to the back on each floor, with a small back yard ([Yücel 2004, row house in Istanbul](https://www.az.itu.edu.tr/jfa/article/download/529/479/1415)).
- **Planned rows:** some rows were raised by the palace or by foundations, such as Akaretler in Beşiktaş ([Yücel 2004, row house in Istanbul](https://www.az.itu.edu.tr/jfa/article/download/529/479/1415)).
- **Two skins, one plan:** in Kuzguncuk the ground floor is masonry; Greek houses have timber upper floors and Armenian houses are masonry throughout ([DergiPark, Kuzguncuk doors](https://dergipark.org.tr/tr/download/article-file/1540027)).

#### 4. Silhouette and roof
- **Height:** three or four storeys ([Yücel 2004, row house in Istanbul](https://www.az.itu.edu.tr/jfa/article/download/529/479/1415)), or two storeys on a partly masonry basement in the boarded rows of Zeyrek ([METU JFA 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf)).
- **The stack:** a closed bay on the first floor and a front balcony on the second ([Yücel 2004, row house in Istanbul](https://www.az.itu.edu.tr/jfa/article/download/529/479/1415)). On the Bosphorus, timber balconies stand on top of the bays ([Batur, Yücel & Fersan 1979, Istanbul row houses](https://open.metu.edu.tr/bitstream/handle/11511/51214/185-205.pdf)). This is the mark of the type.
- **Roof:** Marseille tile (flat interlocking clay tile) on the timber houses of Zeyrek ([METU JFA 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf)). Roof pitch, ridge direction and the covering of the masonry rows were not found.
- **Other marks:** a roof terrace (*tahtaboş*), a showpiece front, a plain back and no front garden ([Archnet, Rowhouses of Istanbul](https://archnet.org/sites/2919)).
- **Eaves:** narrow, with brick decoration, on the masonry houses of Ayvansaray ([Kösebay Erkan & Alioğlu 2011, renewal projects](https://www.az.itu.edu.tr/jfa/article/download/640/613/1779)).
- **Stepped streets:** photographs of Merdivenli Yokuşu in Fener show narrow three-storey houses, each with one bay on two floors ([Commons: Houses on Merdivenli Slope](https://commons.wikimedia.org/wiki/Category:Houses_on_Merdivenli_Slope)).

#### 5. Facade
- **Skins:** plastered and decorated masonry fronts, beside timber houses on masonry bases ([Kösebay Erkan & Alioğlu 2011, renewal projects](https://www.az.itu.edu.tr/jfa/article/download/640/613/1779)). The boards are 25 cm high and painted with earth or plant colours or oil paint ([METU JFA 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf)).
- **Windows:** single, double and triple vertical sash modules, with brick sills on the entrance floor ([Kösebay Erkan & Alioğlu 2011, renewal projects](https://www.az.itu.edu.tr/jfa/article/download/640/613/1779)); the sliding sash is called *giyotin* ([METU JFA 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf)).
- **Colours on boards:** blue, green and white paint layers were found on a timber house in Süleymaniye ([KUDEB article, Süleymaniye timber house](https://dergipark.org.tr/en/download/article-file/806651)); white, yellow, pink and red are named for Istanbul's wooden houses ([DergiPark, elements of Istanbul wooden houses](https://dergipark.org.tr/en/download/article-file/859388)).
- **Colours on masonry:** no source gives period colours, and Kuzguncuk is described only as lime-washed ([DergiPark, Kuzguncuk doors](https://dergipark.org.tr/tr/download/article-file/1540027)). Today photographs show salmon-pink, rose and grey renders in Fener ([Commons: Houses on Merdivenli Slope](https://commons.wikimedia.org/wiki/Category:Houses_on_Merdivenli_Slope)), and in Yeldeğirmeni one front in bare red brick ([Commons: Yeldeğirmeni 13](https://commons.wikimedia.org/wiki/Category:Konut_%E2%80%94_Rasimpa%C5%9Fa,_Yelde%C4%9Firmeni,_13)) and one in red render with white surrounds ([Commons: Yeldeğirmeni 15](https://commons.wikimedia.org/wiki/Category:Konut_%E2%80%94_Rasimpa%C5%9Fa,_Yelde%C4%9Firmeni,_15)).

**Palette:** boards in white, yellow, pink, red, blue or green; masonry in lime white, or in salmon, rose, grey and brick red from photographs of today; no paint names are documented.

#### 6. Signature details
- **Bay (*cumba*):** usually one to each house; photographs show paired polygonal bays on brackets in grey stone at Yeldeğirmeni 4 and 6 ([Commons: Yeldeğirmeni 4-6](https://commons.wikimedia.org/wiki/Category:Konut_-_Rasimpa%C5%9Fa,_Yelde%C4%9Firmeni,_4-6)).
- **Street door:** two timber leaves, 5 cm thick, on strap or butt hinges ([DergiPark, Kuzguncuk doors](https://dergipark.org.tr/tr/download/article-file/1540027)).
- **Steps and fire walls:** in Cibali, marble entrance steps, and brick walls between timber neighbours ([Güzelaydın 2022, Salihpaşa Caddesi, Cibali](https://acikerisim.fsm.edu.tr/bitstreams/148f8241-a0a7-4804-99cf-19ef9df1cd7a/download)).
- **Tall entrance:** some houses of the minority communities have an entrance part two storeys high ([Batur, Yücel & Fersan 1979, Istanbul row houses](https://open.metu.edu.tr/bitstream/handle/11511/51214/185-205.pdf)).

**Street furniture:** gas lamps, 3,238 of them in the old city in 1912, and electric trams from February 1914 ([History of Istanbul, electric lighting](https://istanbultarihi.ist/assets/uploads/pdf/istanbulun-aydinlatilmasinda-elektrik-donemi-357.pdf)), later with red first-class and green second-class cars ([Arısal 2022, trams by class](https://openaccess.marmara.edu.tr/bitstreams/8bf116aa-4479-495d-a87d-f022c0305951/download)). Paving and kiosks are not documented online.

#### 7. Typical proportions
No storey height, window size or wall thickness was found.

| Element | Figure | Where |
|---|---|---|
| Frontage, masonry rows | no wider than 4 to 5 m | Istanbul in general ([Yücel 2004, row house in Istanbul](https://www.az.itu.edu.tr/jfa/article/download/529/479/1415)) |
| Plot, boarded rows | 5 to 6 m wide, 8 to 10 m deep | Haydar quarter, Zeyrek ([METU JFA 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf)) |
| Bay depth | about 80 to 100 cm | Haydar quarter, Zeyrek ([METU JFA 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf)) |
| Street door, width | 106 to 155 cm, average 129 cm | 27 doors, Kuzguncuk ([DergiPark, Kuzguncuk doors](https://dergipark.org.tr/tr/download/article-file/1540027)); averages are our arithmetic |
| Street door, height | 199.5 to 355.5 cm, average 285 cm | the same doors |
| Legal height, 1882 law | 12 to 18 *zirâ* on a street of 8 *zirâ* ([Özcan 2006, urban reforms of the Tanzimat](https://dergipark.org.tr/tr/download/article-file/13268)) | about 9 to 13.5 m on a 6 m street, at 0.75 m to the *zirâ* ([Aksoylu 2017, urban patterns of Istanbul](https://scispace.com/pdf/transformation-of-the-urban-patterns-of-istanbul-under-the-23bztsw3re.pdf)) |

**Kit fit:** the real storey is unknown, so 350 cm stays an assumption; three storeys give 3 × 350 = 10.5 m, inside the 9 to 13.5 m allowed on a 6 m street, and four give 14 m, just over it. As an estimate, a masonry house is one 400 cm bay, a boarded house one and a half bays (600 cm), and the bay box is 90 cm deep (known only from the boarded rows).

#### 8. Damaged and ruined look
- **Masonry front:** Merdivenli Yokuşu Sokak 20 has a cracked arch and lintel, stains where the cornice drips and blistered paint on the sashes ([DergiPark, seven houses in Fener and Balat](https://dergipark.org.tr/tr/download/article-file/936027)).
- **Boarded front:** on Salihpaşa Caddesi in Cibali the boards, windows and lattices rot and the marble steps are worn; behind the boards stands a timber frame on a masonry basement ([Güzelaydın 2022, Salihpaşa Caddesi, Cibali](https://acikerisim.fsm.edu.tr/bitstreams/148f8241-a0a7-4804-99cf-19ef9df1cd7a/download)).
- **Frame to show:** main posts of about 12 × 12 cm every 1.5 to 2 m, with lath and plaster ([METU JFA 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf)).
- **Gaps in the row:** in Zeyrek 38 registered parcels stand empty beside 339 registered buildings ([METU JFA 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf)), a recent count, not one of 1935.
- **Party walls (estimate):** they should outlast floors and fronts, so a ruin reads as an empty slot 4 to 5 m wide.
- **Ruin model:** 15 Ağa Külhanı Street in Fatih, where photographs show a collapsed timber upper floor ([Commons: 15 Ağa Külhanı Street](https://commons.wikimedia.org/wiki/Category:15_A%C4%9Fa_K%C3%BClhan%C4%B1_Street)).

#### 9. Weathering and vegetation
- **Plants:** on one front and in roof gutters in Cibali ([Güzelaydın 2022, Salihpaşa Caddesi, Cibali](https://acikerisim.fsm.edu.tr/bitstreams/148f8241-a0a7-4804-99cf-19ef9df1cd7a/download)).
- **Bare boards:** unpainted and brown, with blue window frames, on a house in Fatih, as photographs show ([Commons: 39 Çukur Mescit Street](https://commons.wikimedia.org/wiki/Category:39_%C3%87ukur_Mescit_Street)).
- **Later changes to remove:** added storeys and terraces, steel doors, plastic downpipes, cables and dishes ([Güzelaydın 2022, Salihpaşa Caddesi, Cibali](https://acikerisim.fsm.edu.tr/bitstreams/148f8241-a0a7-4804-99cf-19ef9df1cd7a/download)).

#### 10. Architects and builders
No architect or builder is named for any of these houses. The thesis on Ayan Caddesi supposes Greek Orthodox owners, and calls this a guess ([Verdön 2007, Ayan Caddesi row houses](https://polen.itu.edu.tr/items/a7d14f36-d1c0-4354-a8a2-693dba29199d/full)).

#### 11. Real examples
- **Ayan Caddesi 14, 18 and 22, Balat, Istanbul**. Stand-in, estimated late 19th or early 20th century. Three masonry row houses with measured drawings; by a thesis of 2007, no. 22 is the best kept and no. 14 kept only its street front after work in 1999 ([Verdön 2007, Ayan Caddesi row houses](https://polen.itu.edu.tr/items/a7d14f36-d1c0-4354-a8a2-693dba29199d/full)).
  - Maps: [Google Maps: Ayan Caddesi 22, Balat, Fatih, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Ayan+Caddesi+22,+Balat,+Fatih,+Istanbul,+Turkey)
  - Commons: [Commons: Balat (Istanbul)](https://commons.wikimedia.org/wiki/Category:Balat_%28Istanbul%29) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Ayan Caddesi sıra evler Balat](https://www.google.com/search?tbm=isch&q=Ayan+Caddesi+s%C4%B1ra+evler+Balat)
- **Merdivenli Yokuşu Sokak 20, Fener, Istanbul**. Stand-in, dated only before 1930. A registered three-storey masonry house, with the damage of field 8 ([DergiPark, seven houses in Fener and Balat](https://dergipark.org.tr/tr/download/article-file/936027)).
  - Maps: [Google Maps: Merdivenli Yokuşu Sokak 20, Fener, Fatih, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Merdivenli+Yoku%C5%9Fu+Sokak+20,+Fener,+Fatih,+Istanbul,+Turkey)
  - Commons: [Commons: Houses on Merdivenli Slope](https://commons.wikimedia.org/wiki/Category:Houses_on_Merdivenli_Slope) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Merdivenli Yokuş evleri Fener Balat](https://www.google.com/search?tbm=isch&q=Merdivenli+Yoku%C5%9F+evleri+Fener+Balat)
- **Simitçi Tahir Sokak 4 to 20, Kuzguncuk, Istanbul**. Stand-in, late 19th to early 20th century. Registered neighbours at nos. 4, 6, 18 and 20 with measured two-leaf doors; the article does not call them a row ([DergiPark, Kuzguncuk doors](https://dergipark.org.tr/tr/download/article-file/1540027)).
  - Maps: [Google Maps: Simitçi Tahir Sokak 18, Kuzguncuk, Üsküdar, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Simit%C3%A7i+Tahir+Sokak+18,+Kuzguncuk,+%C3%9Csk%C3%BCdar,+Istanbul,+Turkey)
  - Commons: [Commons: Kuzguncuk](https://commons.wikimedia.org/wiki/Category:Kuzguncuk) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Simitçi Tahir Sokak Kuzguncuk](https://www.google.com/search?tbm=isch&q=Simit%C3%A7i+Tahir+Sokak+Kuzguncuk)
- **Üryanizade Sokak 15 to 29, Kuzguncuk, Istanbul**. Stand-in, late 19th to early 20th century. The longest run of neighbouring numbers in the same study, all registered ([DergiPark, Kuzguncuk doors](https://dergipark.org.tr/tr/download/article-file/1540027)).
  - Maps: [Google Maps: Üryanizade Sokak 22, Kuzguncuk, Üsküdar, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=%C3%9Cryanizade+Sokak+22,+Kuzguncuk,+%C3%9Csk%C3%BCdar,+Istanbul,+Turkey)
  - Commons: [Commons: Kuzguncuk](https://commons.wikimedia.org/wiki/Category:Kuzguncuk) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Üryanizade Sokak Kuzguncuk](https://www.google.com/search?tbm=isch&q=%C3%9Cryanizade+Sokak+Kuzguncuk)
- **Abdülhak Molla Sokağı 42, Arnavutköy, Istanbul**. Stand-in, undated. An article of 1978 shows it as a row of houses in a timber quarter; its state today is not given ([Nayır 1978, Arnavutköy](https://open.metu.edu.tr/bitstream/handle/11511/51234/159-177.pdf)).
  - Maps: [Google Maps: Abdülhak Molla Sokağı 42, Arnavutköy, Beşiktaş, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Abd%C3%BClhak+Molla+Soka%C4%9F%C4%B1+42,+Arnavutk%C3%B6y,+Be%C5%9Fikta%C5%9F,+Istanbul,+Turkey)
  - Commons: [Commons: Arnavutköy](https://commons.wikimedia.org/wiki/Category:Arnavutk%C3%B6y) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Abdülhak Molla Sokağı Arnavutköy Istanbul](https://www.google.com/search?tbm=isch&q=Abd%C3%BClhak+Molla+Soka%C4%9F%C4%B1+Arnavutk%C3%B6y+Istanbul)
- **Sekbanlar Sokak 28, Arnavutköy, Istanbul**. Stand-in, undated. The same article picks it as the quarter's Art Nouveau house; its state today is not given ([Nayır 1978, Arnavutköy](https://open.metu.edu.tr/bitstream/handle/11511/51234/159-177.pdf)).
  - Maps: [Google Maps: Sekbanlar Sokak 28, Arnavutköy, Beşiktaş, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Sekbanlar+Sokak+28,+Arnavutk%C3%B6y,+Be%C5%9Fikta%C5%9F,+Istanbul,+Turkey)
  - Commons: [Commons: Arnavutköy](https://commons.wikimedia.org/wiki/Category:Arnavutk%C3%B6y) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Sekbanlar Sokak Arnavutköy Istanbul](https://www.google.com/search?tbm=isch&q=Sekbanlar+Sokak+Arnavutk%C3%B6y+Istanbul)
- **Timber rows of the Haydar quarter, Zeyrek, Istanbul**. Stand-in, dated as a group before 1930. The source of the boarded kit sizes; 66 of the 339 registered buildings are in good condition ([METU JFA 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf)).
  - Maps: [Google Maps: Haydar Caddesi, Zeyrek, Fatih, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Haydar+Caddesi,+Zeyrek,+Fatih,+Istanbul,+Turkey)
  - Commons: [Commons: Zeyrek](https://commons.wikimedia.org/wiki/Category:Zeyrek) (category for the street or quarter, not for this building alone) · [Commons: Haydar Street, Fatih](https://commons.wikimedia.org/wiki/Category:Haydar_Street,_Fatih) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Zeyrek Haydar ahşap sıra evler](https://www.google.com/search?tbm=isch&q=Zeyrek+Haydar+ah%C5%9Fap+s%C4%B1ra+evler)
- **Timber house on Kayserili Ahmet Paşa Sokağı, Süleymaniye, Istanbul**. Stand-in, estimated late 19th to early 20th century. A half basement, two floors and an attic; it leaned to the rear, and the conservation office KUDEB restored it in place, piece by piece ([KUDEB article, Süleymaniye timber house](https://dergipark.org.tr/en/download/article-file/806651)).
  - Maps: [Google Maps: Kayserili Ahmet Paşa Sokağı, Süleymaniye, Fatih, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Kayserili+Ahmet+Pa%C5%9Fa+Soka%C4%9F%C4%B1,+S%C3%BCleymaniye,+Fatih,+Istanbul,+Turkey)
  - Commons: [Commons: Wooden houses in Fatih](https://commons.wikimedia.org/wiki/Category:Wooden_houses_in_Fatih) (category for the type, not for this building alone)
  - Images: [Google Images: Kayserili Ahmet Paşa Sokağı ahşap ev Süleymaniye](https://www.google.com/search?tbm=isch&q=Kayserili+Ahmet+Pa%C5%9Fa+Soka%C4%9F%C4%B1+ah%C5%9Fap+ev+S%C3%BCleymaniye)

#### 12. Nano Banana 3 prompt
> A short row of five houses on the stepped street Merdivenli Yokuşu in Fener, Istanbul, in 1920. Draw narrow party-wall fronts, one bay wide and three storeys high; one shallow closed bay window on each house, running over two floors on most, and on two of the houses a first-floor bay with a railed balcony above it; plastered masonry in salmon pink, rose, grey and lime white; one boarded timber house on a masonry base at the end of the row; vertical sash windows in ones, twos and threes; brick sills on the entrance floor; tall two-leaf timber doors; narrow eaves with brick decoration; one gas lamp. Leave out added top storeys, steel doors, plastic downpipes and satellite dishes. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Yücel, ITU A/Z journal, 2004, row house in Istanbul](https://www.az.itu.edu.tr/jfa/article/download/529/479/1415): frontage, storeys, stack of bay and balcony, end of the type.
- [METU Journal of the Faculty of Architecture, 2018, Haydar quarter, Zeyrek](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-1/metujfa2018102.pdf): plots, bay depth, posts, boards, counts.
- [Batur, Yücel and Fersan, METU, 1979, Istanbul row houses](https://open.metu.edu.tr/bitstream/handle/11511/51214/185-205.pdf): the basic study, with streets and materials.
- [DergiPark article, street doors of Kuzguncuk](https://dergipark.org.tr/tr/download/article-file/1540027): 27 measured doors with addresses.
- [Kösebay Erkan and Alioğlu, ITU A/Z journal, 2011, renewal projects in Fener and Balat](https://www.az.itu.edu.tr/jfa/article/download/640/613/1779): windows, sills, eaves.
- [Güzelaydın, FSM University thesis, 2022, Salihpaşa Caddesi, Cibali](https://acikerisim.fsm.edu.tr/bitstreams/148f8241-a0a7-4804-99cf-19ef9df1cd7a/download): decay, fire walls, later changes.
- [Verdön, Istanbul Technical University thesis record, 2007, Ayan Caddesi row houses](https://polen.itu.edu.tr/items/a7d14f36-d1c0-4354-a8a2-693dba29199d/full): dates and state.
- [DergiPark article, seven houses in Fener and Balat](https://dergipark.org.tr/tr/download/article-file/936027): damage at Merdivenli Yokuşu Sokak 20.
- [Nayır, METU, 1978, Arnavutköy](https://open.metu.edu.tr/bitstream/handle/11511/51234/159-177.pdf): fires and named houses.
- [Gürses Söğüt, METU, 2019, İshakpaşa fire](https://open.metu.edu.tr/bitstream/handle/11511/50616/metujfa2019103.pdf): how long burned ground stayed empty.
- [DergiPark article on KUDEB's restoration in Süleymaniye](https://dergipark.org.tr/en/download/article-file/806651): paint layers and restoration.
- [DergiPark article, elements of Istanbul's late Ottoman wooden houses](https://dergipark.org.tr/en/download/article-file/859388): paint colours.
- [Archnet, Rowhouses of Istanbul](https://archnet.org/sites/2919): roof terrace, plain back.
- [Özcan, 2006, urban reforms of the Tanzimat](https://dergipark.org.tr/tr/download/article-file/13268): building heights in the law of 1882.
- [Aksoylu, 2017, urban patterns of Istanbul](https://scispace.com/pdf/transformation-of-the-urban-patterns-of-istanbul-under-the-23bztsw3re.pdf): the *zirâ* in metres.
- [History of Istanbul, electric lighting](https://istanbultarihi.ist/assets/uploads/pdf/istanbulun-aydinlatilmasinda-elektrik-donemi-357.pdf): gas lamps and electric trams.
- [Arısal, Marmara University, 2022, trams by class](https://openaccess.marmara.edu.tr/bitstreams/8bf116aa-4479-495d-a87d-f022c0305951/download): tram colours.
- [Wikimedia Commons, Houses on Merdivenli Slope](https://commons.wikimedia.org/wiki/Category:Houses_on_Merdivenli_Slope): stepped street and colours.
- [Wikimedia Commons, Yeldeğirmeni 4-6](https://commons.wikimedia.org/wiki/Category:Konut_-_Rasimpa%C5%9Fa,_Yelde%C4%9Firmeni,_4-6): polygonal bays.
- [Wikimedia Commons, Yeldeğirmeni 13](https://commons.wikimedia.org/wiki/Category:Konut_%E2%80%94_Rasimpa%C5%9Fa,_Yelde%C4%9Firmeni,_13): bare brick.
- [Wikimedia Commons, Yeldeğirmeni 15](https://commons.wikimedia.org/wiki/Category:Konut_%E2%80%94_Rasimpa%C5%9Fa,_Yelde%C4%9Firmeni,_15): red render.
- [Wikimedia Commons, 39 Çukur Mescit Street](https://commons.wikimedia.org/wiki/Category:39_%C3%87ukur_Mescit_Street): bare boards.
- [Wikimedia Commons, 15 Ağa Külhanı Street](https://commons.wikimedia.org/wiki/Category:15_A%C4%9Fa_K%C3%BClhan%C4%B1_Street): the ruin model.

#### 14. Confidence
**Confidence: Medium.** The outline, the frontage and the boarded kit sizes are solid. The type carried over from the 1890s, no example has an exact year after 1905, and storey heights, window sizes and period render colours are missing.

### TR-7 · İzmir bay-window terrace (*Sakız tipi ev*)

**Category:** Urban or civic
**At a glance:** A two-storey terrace house on a raised basement, with a double iron door set back in a tall niche at one side and a light timber bay on iron brackets in the middle of the stone or rendered front.

#### 1. Name and local term
- **Turkish:** *Sakız tipi ev* ("Chios-type house"; *Sakız* is the Turkish name of Chios, and what the word means for the house type is not settled) ([Wikipedia, Sakız house](https://en.wikipedia.org/wiki/Sak%C4%B1z_house)).
- **Other names:** *İzmir evi* (İzmir house) and *Levanten evi* (Levantine house) ([Kemeraltı restoration paper, 2015](https://hiberatlas.eurac.edu/smartedit/projects/208/COner%20Kutlu%20Bilginperk_Proceedings_2015.pdf)).

Style, not building type: the lopsided ground floor under a symmetrical upper floor with one bay is the style; it covers row houses, corner houses, houses over shops and small workers' houses.

#### 2. Regions and period
- **Where:** Alsancak, Basmane, Hilal, Karataş, Kemeraltı and Karşıyaka in İzmir, with related houses in Bergama, Foça, Çeşme and Alaçatı ([Wikipedia, Sakız house](https://en.wikipedia.org/wiki/Sak%C4%B1z_house)).
- **When:** the houses of the Punta quarter, the oldest known examples, date from about 1876 to 1911 ([Çıkış, METU JFA, İzmir house form](https://open.metu.edu.tr/bitstream/handle/11511/50931/211-233.pdf)). Most of the studied houses in Hilal carry the dates 1901 and 1905 ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)). Only three of the examples below are dated in the period, one of them loosely.
- **Fire of September 1922:** no source read says which streets it spared. Four streets in Alsancak still hold 52 registered houses of the type ([Megaron 2015, Alsancak houses](https://pdf.journalagent.com/megaron/pdfs/MEGARON_10_1_57_69.pdf)), so they probably lay outside the burned area (our inference).

#### 3. Building types
- **Row house:** two storeys, usually on a basement, with a long narrow hall behind the door ([Megaron 2015, Alsancak houses](https://pdf.journalagent.com/megaron/pdfs/MEGARON_10_1_57_69.pdf)).
- **House over shops:** the drawing of the Kikiras house of 1911 has two shops at street level ([Çıkış, METU JFA, İzmir house form](https://open.metu.edu.tr/bitstream/handle/11511/50931/211-233.pdf)).
- **Worker's house:** in Hilal, a single storey on a basement ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)).
- **Detached cousin:** Löhner Mansion in Karşıyaka has the same timber bay on iron consoles ([İzmir municipality, Löhner Mansion](https://testvisitizmir.izmir.bel.tr/en/Destinasyon/11648)).

#### 4. Silhouette and roof
- **Mass:** two unequal parts, a narrow one with the door and a wide one with the windows; lopsided at street level, symmetrical upstairs, with the bay on the centre line ([Çıkış, METU JFA, İzmir house form](https://open.metu.edu.tr/bitstream/handle/11511/50931/211-233.pdf)).
- **Roof in the row:** gabled (*beşik çatı*) ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)), with imported Marseille tiles (flat interlocking clay tiles) ([Çıkış, METU JFA, İzmir house form](https://open.metu.edu.tr/bitstream/handle/11511/50931/211-233.pdf)).
- **Roof on the corner:** hipped (*kırma çatı*), falling three ways ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)).
- **Bay roof:** a sloping cap covered with zinc ([Akyüz Levi, İzmir inventory](https://dergipark.org.tr/en/download/article-file/1343415)).
- **Older neighbours:** the Kemeraltı houses have hipped roofs with wide eaves and round *alaturka* tiles over a timber upper floor ([Uçar and Uçar 2013, Kemeraltı façades](https://dergipark.org.tr/en/download/article-file/152518)).
- **On the slope:** photographs of Karataş from 1919 and earlier show dense, low tiled roofs stepping up the hill behind the bay of İzmir ([Commons: Karataş, İzmir](https://commons.wikimedia.org/wiki/Category:Karata%C5%9F,_%C4%B0zmir)).

Roof pitch, ridge direction and eaves depth were not found.

#### 5. Facade
- **Walls:** cut, polygonal or rubble stone, or lime plaster, with moulded stone surrounds (*söve*) ([Çıkış, METU JFA, İzmir house form](https://open.metu.edu.tr/bitstream/handle/11511/50931/211-233.pdf)). In Alsancak the front is stone cladding with andesite surrounds and mouldings ([Tepe 2018, Alsancak row houses](https://izmirkentbellegi.yasar.edu.tr/wp-content/uploads/2021/08/Tez_3.pdf)).
- **Windows:** sashes (*giyotin*) or casements; basement windows are nearly square ([Akyüz Levi, İzmir inventory](https://dergipark.org.tr/en/download/article-file/1343415)).
- **Carving:** profiled cornices over the windows, and keystones with acanthus, scrolls or shells ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)).
- **Facing:** some Hilal houses have ceramic facing up to the first-floor sills and green stone-look facing above ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)).
- **Colours:** the sources name materials rather than colours. In Buca, yellow tones are given as the original paint ([Uğur and Kaya 2022, Buca houses](https://dergipark.org.tr/en/download/article-file/2564486)). Photographs show pink, ochre and cream renders today, and a white timber bay on a darker front ([Commons: Houses in İzmir](https://commons.wikimedia.org/wiki/Category:Houses_in_%C4%B0zmir)).

**Palette:** pink, ochre, cream and yellow render, natural stone, white timber bay, grey zinc cap, orange-red tile (render and bay from photographs, stone, zinc and tile a reading of the sources; no paint names are documented).

#### 6. Signature details
- **Bay (*cumba*):** timber sides on cast-iron brackets ([Akyüz Levi, İzmir inventory](https://dergipark.org.tr/en/download/article-file/1343415)); the brackets were mass-produced ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)).
- **Entrance:** five or six steps up ([Megaron 2015, Alsancak houses](https://pdf.journalagent.com/megaron/pdfs/MEGARON_10_1_57_69.pdf)), set back in a niche, with a double iron door and a fanlight behind an iron grille ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)).
- **Shutters:** sheet-steel roller shutters ([Çıkış, METU JFA, İzmir house form](https://open.metu.edu.tr/bitstream/handle/11511/50931/211-233.pdf)), and timber shutters upstairs in Alsancak ([Tepe 2018, Alsancak row houses](https://izmirkentbellegi.yasar.edu.tr/wp-content/uploads/2021/08/Tez_3.pdf)).
- **Bands:** brick string courses between the floors and under the eaves, and stone or brick corner pilasters ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)).
- **Shop lettering:** owners' initials in Greek letters over shop doors in Hilal ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)).

**Street furniture:** horse trams in Karşıyaka from 1906, and pink electric cars in İzmir from 1927 ([Wikipedia, Trams in İzmir](https://en.wikipedia.org/wiki/Trams_in_%C4%B0zmir)). Lamps, kiosks and paving are not documented online.

#### 7. Typical proportions
- **Front:** 6.8 m wide and 14 m deep at one late 19th-century house in Karataş, with a door part of 2.5 m and a window part of 4.3 m ([CIPA paper, Karataş house](https://www.cipaheritagedocumentation.org/wp-content/uploads/2018/12/Buyukkilic-e.a.-Documentation-of-the-architectural-characteristics-of-a-historical-house.pdf)). That 6.8 m is the front is our inference, from 2.5 + 4.3 = 6.8.
- **Door opening:** about a third of the front in Hilal ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)).
- **Windows:** about 1:1.5 or 1:2, width to height ([Akyüz Levi, İzmir inventory](https://dergipark.org.tr/en/download/article-file/1343415)). No sizes in centimetres were found.
- **Walls:** about 60 cm for bearing walls and 20 cm for partitions, with floor joists about every 35 cm, in a restored building in Kemeraltı ([Kemeraltı restoration paper, 2015](https://hiberatlas.eurac.edu/smartedit/projects/208/COner%20Kutlu%20Bilginperk_Proceedings_2015.pdf)).
- **Bay depth:** not documented for the terraces. Rural houses in İzmir province have bays up to 80 cm deep ([Tunçoku et al. 2015, rural houses of İzmir](https://core.ac.uk/download/324142624.pdf)), so 80 cm is a borrowed figure.
- **Storey height:** not documented online for any İzmir terrace house.

**Kit fit:** one 400 cm bay plus a special 250 cm door bay gives 650 cm, 30 cm less than the measured 680 cm. The 350 cm storey is an assumption. Five or six steps at an assumed 17 cm give 85 to 102 cm, so raise the ground floor by 100 cm (estimate). The bay sits across the joint of the two pieces and should be a separate part.

#### 8. Damaged and ruined look
- **Under the front:** a timber frame, mostly filled with rubble ([Megaron 2015, Alsancak houses](https://pdf.journalagent.com/megaron/pdfs/MEGARON_10_1_57_69.pdf)), or with mud brick or brick behind the stone face ([Tepe 2018, Alsancak row houses](https://izmirkentbellegi.yasar.edu.tr/wp-content/uploads/2021/08/Tez_3.pdf)).
- **Hollowed out:** of the 52 Alsancak houses about 42 per cent have lost their plan entirely and about 41 per cent have serious structural problems, while the street fronts were largely kept ([Megaron 2015, Alsancak houses](https://pdf.journalagent.com/megaron/pdfs/MEGARON_10_1_57_69.pdf)).
- **A house left empty:** the Karataş house was struck by lightning, abandoned and cut into three flats, and lost most door and window leaves and the stair balusters ([CIPA paper, Karataş house](https://www.cipaheritagedocumentation.org/wp-content/uploads/2018/12/Buyukkilic-e.a.-Documentation-of-the-architectural-characteristics-of-a-historical-house.pdf)).
- **Lost bays:** many bays and balconies in Hilal are gone ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)). A front with bare iron brackets and a blocked upper door is a believable ruin (our inference).

#### 9. Weathering and vegetation
- **Lost edges:** eaves and floor mouldings had gone from one Alsancak house, and its bay had been turned into a balcony before it was rebuilt ([Tepe 2018, Alsancak row houses](https://izmirkentbellegi.yasar.edu.tr/wp-content/uploads/2021/08/Tez_3.pdf)).
- **Plants:** no source describes them.

#### 10. Architects and builders
- **Nikolaos Kikiras:** architect of the Kikiras house of 1911 ([Çıkış, METU JFA, İzmir house form](https://open.metu.edu.tr/bitstream/handle/11511/50931/211-233.pdf)).
- **Amedee Lochner:** builder of Löhner Mansion ([İzmir municipality, Löhner Mansion](https://testvisitizmir.izmir.bel.tr/en/Destinasyon/11648)).
- **Other builders:** not named.

#### 11. Real examples
- **Kikiras house, İzmir**. Completed in 1911 by the architect Nikolaos Kikiras, and known from the only surviving original drawing of the type. Its address and state today are not given ([Çıkış, METU JFA, İzmir house form](https://open.metu.edu.tr/bitstream/handle/11511/50931/211-233.pdf)).
  - Maps: [Google Maps: Kikiras evi, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Kikiras+evi,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Houses in İzmir](https://commons.wikimedia.org/wiki/Category:Houses_in_%C4%B0zmir) (category for the type, not for this building alone)
  - Images: [Google Images: Kikiras evi Sakız tipi ev İzmir](https://www.google.com/search?tbm=isch&q=Kikiras+evi+Sak%C4%B1z+tipi+ev+%C4%B0zmir)
- **Anadolu Apartmanı, Mithatpaşa Caddesi, İzmir**. Begun in 1905 for two Egyptian merchants and still standing in Göztepe, without its garden ([Yeni Asır, İzmir apartments](https://www.yeniasir.com.tr/izmir/2026/11/30/izmirin-hafizasinda-sakli-apartmanlar-apartmanlarindan-izmiri-okuyun)). It is an apartment block, called the first in İzmir ([Çıkış, METU JFA, national-style houses in İzmir](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-28-2/45-61.pdf)), so a neighbour of the type and not a terrace house.
  - Maps: [Google Maps: Anadolu Apartmanı, Mithatpaşa Caddesi, Göztepe, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Anadolu+Apartman%C4%B1,+Mithatpa%C5%9Fa+Caddesi,+G%C3%B6ztepe,+%C4%B0zmir,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Anadolu Apartmanı, Mithatpaşa Caddesi, İzmir".
  - Images: [Google Images: Anadolu Apartmanı Mithatpaşa Caddesi İzmir](https://www.google.com/search?tbm=isch&q=Anadolu+Apartman%C4%B1+Mithatpa%C5%9Fa+Caddesi+%C4%B0zmir)
- **1120 Sokak 20, Hilal, İzmir**. Stand-in, 1901, the date on its fanlight grille. A basement and two floors with a central hall; its state today is not given, and the article once prints the street as 1220 ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)).
  - Maps: [Google Maps: 1120 Sokak 20, Hilal, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=1120+Sokak+20,+Hilal,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Houses in İzmir](https://commons.wikimedia.org/wiki/Category:Houses_in_%C4%B0zmir) (category for the type, not for this building alone)
  - Images: [Google Images: Hilal 1120 Sokak eski evler İzmir](https://www.google.com/search?tbm=isch&q=Hilal+1120+Sokak+eski+evler+%C4%B0zmir)
- **1226 Sokak 4, Hilal, İzmir**. Stand-in, 1901, read from a damaged plaster date. The small version, one floor on a basement, with a shop ([Uçar and Bubur 2018, Hilal houses](https://dergipark.org.tr/tr/download/article-file/510456)).
  - Maps: [Google Maps: 1226 Sokak 4, Hilal, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=1226+Sokak+4,+Hilal,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Houses in İzmir](https://commons.wikimedia.org/wiki/Category:Houses_in_%C4%B0zmir) (category for the type, not for this building alone)
  - Images: [Google Images: Hilal 1226 Sokak eski evler İzmir](https://www.google.com/search?tbm=isch&q=Hilal+1226+Sokak+eski+evler+%C4%B0zmir)
- **Muzaffer İzgü Sokak 7, Alsancak, İzmir**. Stand-in, beginning of the 20th century, no exact year. The door is at the side and the bay in the centre; it is a café and bar. The street is 1482 Sokak, which the thesis also prints as 1453 ([Tepe 2018, Alsancak row houses](https://izmirkentbellegi.yasar.edu.tr/wp-content/uploads/2021/08/Tez_3.pdf)).
  - Maps: [Google Maps: Muzaffer İzgü Sokak 7, Alsancak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Muzaffer+%C4%B0zg%C3%BC+Sokak+7,+Alsancak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Houses in İzmir](https://commons.wikimedia.org/wiki/Category:Houses_in_%C4%B0zmir) (category for the type, not for this building alone)
  - Images: [Google Images: Muzaffer İzgü Sokak Alsancak cumbalı ev](https://www.google.com/search?tbm=isch&q=Muzaffer+%C4%B0zg%C3%BC+Sokak+Alsancak+cumbal%C4%B1+ev)
- **1469 Sokak 5, Alsancak, İzmir**. Stand-in, beginning of the 20th century, no exact year. Only the front is old; the inside is new reinforced concrete ([Tepe 2018, Alsancak row houses](https://izmirkentbellegi.yasar.edu.tr/wp-content/uploads/2021/08/Tez_3.pdf)).
  - Maps: [Google Maps: 1469 Sokak 5, Alsancak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=1469+Sokak+5,+Alsancak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Houses in İzmir](https://commons.wikimedia.org/wiki/Category:Houses_in_%C4%B0zmir) (category for the type, not for this building alone)
  - Images: [Google Images: 1469 Sokak Alsancak cumbalı ev](https://www.google.com/search?tbm=isch&q=1469+Sokak+Alsancak+cumbal%C4%B1+ev)
- **Löhner Mansion, Cemal Gürsel Caddesi 264, İzmir**. Early 1900s, no exact year. A detached house, useful for its bay, its brick-faced corners and its hipped roof with carved timber eaves. It was restored in 2003 and 2004 and is a kindergarten ([İzmir municipality, Löhner Mansion](https://testvisitizmir.izmir.bel.tr/en/Destinasyon/11648)).
  - Maps: [Google Maps: Löhner Köşkü, Cemal Gürsel Caddesi 264, Karşıyaka, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=L%C3%B6hner+K%C3%B6%C5%9Fk%C3%BC,+Cemal+G%C3%BCrsel+Caddesi+264,+Kar%C5%9F%C4%B1yaka,+%C4%B0zmir,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Löhner Mansion, Cemal Gürsel Caddesi 264, İzmir".
  - Images: [Google Images: Löhner Köşkü Karşıyaka İzmir](https://www.google.com/search?tbm=isch&q=L%C3%B6hner+K%C3%B6%C5%9Fk%C3%BC+Kar%C5%9F%C4%B1yaka+%C4%B0zmir)
- **Bay-window house in Karataş, İzmir**. Stand-in, late 19th century. The only house here with a measured front, with a central timber bay and an iron door; the paper gives no address ([CIPA paper, Karataş house](https://www.cipaheritagedocumentation.org/wp-content/uploads/2018/12/Buyukkilic-e.a.-Documentation-of-the-architectural-characteristics-of-a-historical-house.pdf)).
  - Maps: [Google Maps: Karataş, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Karata%C5%9F,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Karataş, İzmir](https://commons.wikimedia.org/wiki/Category:Karata%C5%9F,_%C4%B0zmir) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Karataş cumbalı ev İzmir](https://www.google.com/search?tbm=isch&q=Karata%C5%9F+cumbal%C4%B1+ev+%C4%B0zmir)

#### 12. Nano Banana 3 prompt
> A terrace of four houses with a corner house on the street now called Muzaffer İzgü Sokak in Alsancak, İzmir, in 1912. Draw two storeys on a raised basement with nearly square windows; a narrow door part and a wide window part in each house; five steps up to a double iron door set back in a tall niche, with a fanlight; a white timber bay on cast-iron brackets in the middle of each upper floor, under a sloping zinc cap; stone fronts with andesite surrounds, beside pink, ochre and cream render; tall windows with timber shutters; brick bands under the eaves; gabled roofs, hipped on the corner house, in orange-red Marseille tiles. Leave out café awnings, modern signs and air conditioners. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Çıkış, METU Journal of the Faculty of Architecture, 2011, İzmir house form](https://open.metu.edu.tr/bitstream/handle/11511/50931/211-233.pdf): materials, layout, the Kikiras drawing of 1911.
- [Uçar and Bubur, 2018, houses of the Hilal quarter](https://dergipark.org.tr/tr/download/article-file/510456): dates, doors, brackets, bands, roofs.
- [Megaron journal, 2015, Alsancak](https://pdf.journalagent.com/megaron/pdfs/MEGARON_10_1_57_69.pdf): four streets, 52 houses, steps, bay, damage.
- [Tepe, Yaşar University city archive, 2018, Alsancak row houses](https://izmirkentbellegi.yasar.edu.tr/wp-content/uploads/2021/08/Tez_3.pdf): stone fronts, shutters, named houses.
- [CIPA paper on a house in Karataş](https://www.cipaheritagedocumentation.org/wp-content/uploads/2018/12/Buyukkilic-e.a.-Documentation-of-the-architectural-characteristics-of-a-historical-house.pdf): the only measured front.
- [Akyüz Levi, inventory of İzmir, 2002 and 2003](https://dergipark.org.tr/en/download/article-file/1343415): windows, bay, zinc roof.
- [Restoration paper on a building in Kemeraltı, 2015](https://hiberatlas.eurac.edu/smartedit/projects/208/COner%20Kutlu%20Bilginperk_Proceedings_2015.pdf): wall thickness, joists, names of the type.
- [Uçar and Uçar, 2013, Kemeraltı façades](https://dergipark.org.tr/en/download/article-file/152518): the older houses.
- [Tunçoku and others, 2015, rural houses of İzmir province](https://core.ac.uk/download/324142624.pdf): bay depth for comparison.
- [Uğur and Kaya, 2022, houses in Buca](https://dergipark.org.tr/en/download/article-file/2564486): original yellow paint.
- [İzmir municipality, Löhner Mansion](https://testvisitizmir.izmir.bel.tr/en/Destinasyon/11648): address, bay, eaves, restoration.
- [Yeni Asır newspaper, 30 November 2026, İzmir apartments](https://www.yeniasir.com.tr/izmir/2026/11/30/izmirin-hafizasinda-sakli-apartmanlar-apartmanlarindan-izmiri-okuyun): Anadolu Apartmanı.
- [Çıkış, METU Journal of the Faculty of Architecture, 2011, national-style houses in İzmir](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-28-2/45-61.pdf): Anadolu Apartmanı as the first block.
- [Wikipedia, Sakız house](https://en.wikipedia.org/wiki/Sak%C4%B1z_house): name and spread.
- [Wikipedia, Trams in İzmir](https://en.wikipedia.org/wiki/Trams_in_%C4%B0zmir): dates and colour.
- [Wikimedia Commons, Houses in İzmir](https://commons.wikimedia.org/wiki/Category:Houses_in_%C4%B0zmir): colours today.
- [Wikimedia Commons, Karataş, İzmir](https://commons.wikimedia.org/wiki/Category:Karata%C5%9F,_%C4%B0zmir): old views of the roofs.

#### 14. Confidence
**Confidence: Medium.** Form, materials and details are solid. Only three examples are dated in the period, the front width comes from one house, bay and window sizes are thin, and no storey height was found.

### TR-8 · İzmir boulevard bank and han (*banka*, *han*)

**Category:** Expressive 1870–1939
**At a glance:** A long, low corner block on İzmir's boulevards, two to four storeys high, with a small dome or a tiled tower on the cut corner, wide eaves and bright tile panels.

#### 1. Name and local term
- **Style:** *Birinci Ulusal Mimarlık* (First National Architecture) or *Milli Mimari Rönesansı* (National Architecture Renaissance) ([Özel 2015](https://dergipark.org.tr/tr/download/article-file/593614)).
- **Building:** *banka*, a bank; *han*, here an office block with shops.

Style, not building type: a low street-line block with an accented corner, stone-like render, arches and tile make the style, and it covers banks, office hans, an exchange, a cinema, a library and a club house.

#### 2. Regions and period
- **Where:** Konak in İzmir, on Gazi Bulvarı, Fevzi Paşa Bulvarı, Cumhuriyet Bulvarı (*İkinci Kordon*) and Mimar Kemalettin Caddesi ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543); [Berkant and Bayazıt 2024](https://dergipark.org.tr/en/download/article-file/3601492); [İzmir culture directorate](https://izmir.ktb.gov.tr/EN-243129/izmirs-inns.html)).
- **Why there:** Gazi Bulvarı was one of the main streets rebuilt after the fire of 1922, under a plan of 1925 ([Çıkış 2011, pages 45–61](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-28-2/45-61.pdf)).
- **When:** the National Cinema and the library were begun in 1915, and the library opened in 1933 ([Özel 2015](https://dergipark.org.tr/tr/download/article-file/593614)). Peak: 1925 to 1930, when most examples in field 11 were built.

#### 3. Building types
- **Bank and office han:** mostly three storeys (field 7), with a basement at the Ottoman Bank ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)).
- **Cinema and library:** neighbours, the library with two storeys ([Özel 2015](https://dergipark.org.tr/tr/download/article-file/593614)).
- **Club house:** two floors over a basement ([İzmir Türk Ocağı tiles](https://dergipark.org.tr/en/download/article-file/3338155)).

#### 4. Silhouette and roof
- **Corner dome:** at Akseki Han the corner is cut off and raised into a dome, octagonal and pointed in the study of its tiles ([Akseki Han tiles](https://dergipark.org.tr/tr/download/article-file/409943)), but photographs show it small and round ([Commons: Akseki Han](https://commons.wikimedia.org/wiki/Category:Akseki_Han)). Büyük Kardıçalı Han has two metal domes on its corners, with glazed tile panels below them ([İzmir culture directorate](https://izmir.ktb.gov.tr/EN-243129/izmirs-inns.html)). Photographs show an onion dome on the corner of the Exchange ([Commons: Stock Exchange Palace, İzmir](https://commons.wikimedia.org/wiki/Category:Stock_Exchange_Palace,_%C4%B0zmir)).
- **Corner tower:** the Ottoman Bank has an octagonal tower with a loggia at its top, a pyramidal tiled cap and a chimney on each side ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)); in photographs the cap looks flat ([Commons: Ottoman Bank Building (İzmir)](https://commons.wikimedia.org/wiki/Category:Ottoman_Bank_Building_%28%C4%B0zmir%29)). Silahçıoğlu Han has a round tower with wide eaves, as photographs show ([Commons: Silahçıoğlu Han](https://commons.wikimedia.org/wiki/Category:Silah%C3%A7%C4%B1o%C4%9Flu_Han)).
- **Long low front:** the Banca Commerciale Italiana has two storeys, five bays and wide eaves ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)).
- **Screen front:** the National Cinema rises in the middle as a screen wall with a false dome behind it, over a hipped tile roof; the library has two corner towers with lead pyramids and a hipped roof in Marseille tiles ([Özel 2015](https://dergipark.org.tr/tr/download/article-file/593614)).

#### 5. Facade
- **Wall:** reinforced concrete at the Ottoman Bank, masonry at the Italian bank, both rendered to look like cut stone ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)).
- **Arches in layers:** from bottom to top, the Ottoman Bank has segmental, pointed and Bursa arches (flat heads with rounded shoulders) ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)).
- **Akseki Han, floor by floor:** a recessed entrance and relief panels below; triple windows and balconies on brackets on the two upper floors; tiled window pediments; a large tile panel right under the dome; patterned eaves ([Akseki Han tiles](https://dergipark.org.tr/tr/download/article-file/409943)).
- **Italian bank:** four projecting pilasters, round arches on both floors and a rusticated lower wall ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)).
- **Colours today, from photographs:** white with grey trim at Akseki Han ([Commons: Akseki Han](https://commons.wikimedia.org/wiki/Category:Akseki_Han)), salmon-pink at the Ottoman Bank ([Commons: Ottoman Bank Building (İzmir)](https://commons.wikimedia.org/wiki/Category:Ottoman_Bank_Building_%28%C4%B0zmir%29)), ochre-orange at Silahçıoğlu Han ([Commons: Silahçıoğlu Han](https://commons.wikimedia.org/wiki/Category:Silah%C3%A7%C4%B1o%C4%9Flu_Han)), yellow-cream at the library ([Commons: İzmir National Library](https://commons.wikimedia.org/wiki/Category:%C4%B0zmir_National_Library)). The Exchange is ochre in older photographs and white later ([Commons: Stock Exchange Palace, İzmir](https://commons.wikimedia.org/wiki/Category:Stock_Exchange_Palace,_%C4%B0zmir)).

**Palette:** white, grey, salmon-pink, ochre-orange and yellow-cream render (from photographs); lead grey, red roof tile, turquoise, cobalt, green, yellow and red wall tile (reading of the sources).

#### 6. Signature details
- ***Çini* (tile panels):** green, red, turquoise, yellow and blue on a blue ground at Akseki Han, with plain turquoise and cobalt tiles under the dome ([Akseki Han tiles](https://dergipark.org.tr/tr/download/article-file/409943)); cobalt, turquoise, red and green on white with black outlines at the Türk Ocağı ([İzmir Türk Ocağı tiles](https://dergipark.org.tr/en/download/article-file/3338155)).
- **Portal and stonework:** a tall portal under a lead-covered canopy on brackets, stone rosettes and *mukarnas* (stalactite carving) on Mongeri's İzmir banks ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)).
- **Dragon frieze:** plants and two facing dragons under the eaves of the Italian bank ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)).

**Street furniture:** electric trams with pink cars ran in İzmir from 1927 ([Wikipedia: Trams in İzmir](https://en.wikipedia.org/wiki/Trams_in_%C4%B0zmir)); their boulevards were not checked. A monument was set up in Cumhuriyet Meydanı in 1932 ([Berkant and Bayazıt 2024](https://dergipark.org.tr/en/download/article-file/3601492)): show a blank plinth. Lamps, kiosks and paving are not documented online.

#### 7. Typical proportions
- **Facades:** no measured dimensions were found online for this style.
- **Storeys:** three is the standard: Akseki Han ([Akseki Han tiles](https://dergipark.org.tr/tr/download/article-file/409943)), Silahçıoğlu Han and the Ziraat Bankası ([İzmir cement tiles](https://dergipark.org.tr/en/download/article-file/4003766)).
- **Tiles:** wall tiles 18.5 or 19.5 cm square at Akseki Han ([Akseki Han tiles](https://dergipark.org.tr/tr/download/article-file/409943)); cement floor tiles mostly 20 cm square ([İzmir cement tiles](https://dergipark.org.tr/en/download/article-file/4003766)).
- **Borrowed from Istanbul (TR-2):** Muradiye Han, 1914, has clear ceilings of 4.50 m on the ground floor and 3.18 to 3.20 m above, and windows about 2 m high and 95 to 175 cm wide ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)).

**Kit fit:** estimate on the borrowed ceilings: 3.20 m plus an assumed 30 cm floor gives 3.50 m, so the 350 cm storey fits upstairs; 4.50 + 0.30 = 4.80 m asks for a ground-floor variant of 480 cm. Three storeys then reach 4.8 + 3.5 + 3.5 = 11.8 m at the eaves. One 400 cm bay can hold a triple window: 400 less two 50 cm piers and two 20 cm posts leaves 260, or about 87 cm a light.

#### 8. Damaged and ruined look
- **What fails first:** the tiles. Akseki Han has damaged, broken and missing ones ([Akseki Han tiles](https://dergipark.org.tr/tr/download/article-file/409943)), and loosened mortar may let tiles fall at the Türk Ocağı ([İzmir Türk Ocağı tiles](https://dergipark.org.tr/en/download/article-file/3338155)).
- **Under the render:** reinforced concrete at the Ottoman Bank ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)), mixed rubble and brick at the National Cinema ([Özel 2015](https://dergipark.org.tr/tr/download/article-file/593614)). Çatalkaya Han, for which no date was found, shows bare stone during works in photographs ([Commons: Çatalkaya Hanı](https://commons.wikimedia.org/wiki/Category:%C3%87atalkaya_Han%C4%B1)).
- **Earthquake:** the İş Bankası of 1929 to 1931 was badly damaged in 1974 and pulled down in 1975 ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)).

#### 9. Weathering and vegetation
- **Dirt:** traffic grime darkens the tiles of the Türk Ocağı ([İzmir Türk Ocağı tiles](https://dergipark.org.tr/en/download/article-file/3338155)).
- **Later changes, Ottoman Bank:** glazed-in upper openings ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)), plastic windows and new plaster of 2010 ([gzt, Ottoman Bank İzmir](https://www.gzt.com/mimari/izmir-osmanli-bankasi-subesi-mongerinin-tasarimi-ve-tarihi-yolculugu-3772821)).
- **Plants:** not documented online.

#### 10. Architects and builders
- **Giulio Mongeri:** Ottoman Bank and Banca Commerciale Italiana ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)).
- **Tahsin Sermet:** the Exchange ([Berkant and Bayazıt 2024](https://dergipark.org.tr/en/download/article-file/3601492)); the National Cinema and library with the engineer Galip Bey ([İzmir cement tiles](https://dergipark.org.tr/en/download/article-file/4003766)).
- **Mehmet Fesçi:** Büyük Kardıçalı Han ([İzmir culture directorate](https://izmir.ktb.gov.tr/EN-243129/izmirs-inns.html)).
- **Necmettin Emre:** Türk Ocağı ([İzmir Türk Ocağı tiles](https://dergipark.org.tr/en/download/article-file/3338155)).
- **Hayrettin Bey:** Silahçıoğlu Han ([İzmir cement tiles](https://dergipark.org.tr/en/download/article-file/4003766)).

#### 11. Real examples
- **Akseki Han, Mimar Kemalettin Caddesi, İzmir**. The model corner han. Its building year is not stated, but its tiles were ordered in 1916; it holds wedding-dress shops today ([Akseki Han tiles](https://dergipark.org.tr/tr/download/article-file/409943)).
  - Maps: [Google Maps: Akseki Han, Mimar Kemalettin Caddesi, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Akseki+Han,+Mimar+Kemalettin+Caddesi,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Akseki Han](https://commons.wikimedia.org/wiki/Category:Akseki_Han) (category for the building)
  - Images: [Google Images: Akseki Han İzmir](https://www.google.com/search?tbm=isch&q=Akseki+Han+%C4%B0zmir)
- **Ottoman Bank, corner of Cumhuriyet and Fevzi Paşa Bulvarı, İzmir**. The tower type, begun in 1926 and opened on 11 February 1928; restored in 1987 and 2010 and still a bank branch ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)).
  - Maps: [Google Maps: Osmanlı Bankası binası, Cumhuriyet Bulvarı and Fevzi Paşa Bulvarı, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Osmanl%C4%B1+Bankas%C4%B1+binas%C4%B1,+Cumhuriyet+Bulvar%C4%B1+and+Fevzi+Pa%C5%9Fa+Bulvar%C4%B1,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Ottoman Bank Building (İzmir)](https://commons.wikimedia.org/wiki/Category:Ottoman_Bank_Building_%28%C4%B0zmir%29) (category for the building)
  - Images: [Google Images: Osmanlı Bankası binası İzmir](https://www.google.com/search?tbm=isch&q=Osmanl%C4%B1+Bankas%C4%B1+binas%C4%B1+%C4%B0zmir)
- **Exchange, Gazi Bulvarı, İzmir**. Pointed arches and floral reliefs ([Visit İzmir: Commodity Exchange](https://www.visitizmir.org/en/Destinasyon/12699)), 1926 to 1928 ([İzmir cement tiles](https://dergipark.org.tr/en/download/article-file/4003766)). The exchange moved out in 2021 ([Visit İzmir: Commodity Exchange](https://www.visitizmir.org/en/Destinasyon/12699)); the present use was not found.
  - Maps: [Google Maps: İzmir Ticaret Borsası, Gazi Bulvarı, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=%C4%B0zmir+Ticaret+Borsas%C4%B1,+Gazi+Bulvar%C4%B1,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Stock Exchange Palace, İzmir](https://commons.wikimedia.org/wiki/Category:Stock_Exchange_Palace,_%C4%B0zmir) (category for the building)
  - Images: [Google Images: İzmir Ticaret Borsası tarihi bina İzmir](https://www.google.com/search?tbm=isch&q=%C4%B0zmir+Ticaret+Borsas%C4%B1+tarihi+bina+%C4%B0zmir)
- **Büyük Kardıçalı Han, Mimar Kemalettin Caddesi, İzmir**. The two-domed han of 1928, among the first concrete buildings in Turkey, with art centres inside ([İzmir culture directorate](https://izmir.ktb.gov.tr/EN-243129/izmirs-inns.html)); its state today needs checking.
  - Maps: [Google Maps: Büyük Kardıçalı Han, Mimar Kemalettin Caddesi, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=B%C3%BCy%C3%BCk+Kard%C4%B1%C3%A7al%C4%B1+Han,+Mimar+Kemalettin+Caddesi,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Kardiçalı Han](https://commons.wikimedia.org/wiki/Category:Kardi%C3%A7al%C4%B1_Han) (category for the building)
  - Images: [Google Images: Büyük Kardıçalı Han İzmir](https://www.google.com/search?tbm=isch&q=B%C3%BCy%C3%BCk+Kard%C4%B1%C3%A7al%C4%B1+Han+%C4%B0zmir)
- **Silahçıoğlu Han, Gazi Bulvarı 48, İzmir**. A three-storey office han of 1928 to 1930, used by a bridal-wear firm since 2018 ([İzmir cement tiles](https://dergipark.org.tr/en/download/article-file/4003766)).
  - Maps: [Google Maps: Silahçıoğlu Han, Gazi Bulvarı 48, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Silah%C3%A7%C4%B1o%C4%9Flu+Han,+Gazi+Bulvar%C4%B1+48,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Silahçıoğlu Han](https://commons.wikimedia.org/wiki/Category:Silah%C3%A7%C4%B1o%C4%9Flu_Han) (category for the building)
  - Images: [Google Images: Silahçıoğlu Han İzmir](https://www.google.com/search?tbm=isch&q=Silah%C3%A7%C4%B1o%C4%9Flu+Han+%C4%B0zmir)
- **Türk Ocağı, now the State Theatre, Mithatpaşa Caddesi 10, İzmir**. A main dome, a second dome over the entrance and a domed corner tower, 1925 to 1927; a theatre in good condition ([İzmir Türk Ocağı tiles](https://dergipark.org.tr/en/download/article-file/3338155)). Photographs show the tower eight-sided under a wide-eaved cap, not a dome ([Commons: Exterior of Konak Stage](https://commons.wikimedia.org/wiki/Category:Exterior_of_Konak_Stage)).
  - Maps: [Google Maps: Konak Sahnesi, Mithatpaşa Caddesi 10, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Konak+Sahnesi,+Mithatpa%C5%9Fa+Caddesi+10,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Exterior of Konak Stage](https://commons.wikimedia.org/wiki/Category:Exterior_of_Konak_Stage) (category for the building)
  - Images: [Google Images: Konak Sahnesi Türk Ocağı binası İzmir](https://www.google.com/search?tbm=isch&q=Konak+Sahnesi+T%C3%BCrk+Oca%C4%9F%C4%B1+binas%C4%B1+%C4%B0zmir)
- **Elhamra, the National Cinema, Milli Kütüphane Caddesi, İzmir**. The screen-front type, begun on 14 May 1915 and finished in 1926; now a stage of the State Opera and Ballet; the study gives the street as Nadir Nadi Caddesi ([Özel 2015](https://dergipark.org.tr/tr/download/article-file/593614)).
  - Maps: [Google Maps: Elhamra Sahnesi, Milli Kütüphane Caddesi, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Elhamra+Sahnesi,+Milli+K%C3%BCt%C3%BCphane+Caddesi,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Exterior of Elhamra Theatre](https://commons.wikimedia.org/wiki/Category:Exterior_of_Elhamra_Theatre) (category for the building)
  - Images: [Google Images: Elhamra Sineması İzmir](https://www.google.com/search?tbm=isch&q=Elhamra+Sinemas%C4%B1+%C4%B0zmir)
- **National Library, Milli Kütüphane Caddesi, İzmir**. The cinema's neighbour, begun in 1915, opened on 30 October 1933 and still a library ([Özel 2015](https://dergipark.org.tr/tr/download/article-file/593614)). Blue tiles frame its upper windows, as photographs show ([Commons: İzmir National Library](https://commons.wikimedia.org/wiki/Category:%C4%B0zmir_National_Library)).
  - Maps: [Google Maps: İzmir Milli Kütüphane, Milli Kütüphane Caddesi, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=%C4%B0zmir+Milli+K%C3%BCt%C3%BCphane,+Milli+K%C3%BCt%C3%BCphane+Caddesi,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: İzmir National Library](https://commons.wikimedia.org/wiki/Category:%C4%B0zmir_National_Library) (category for the building)
  - Images: [Google Images: İzmir Milli Kütüphane İzmir](https://www.google.com/search?tbm=isch&q=%C4%B0zmir+Milli+K%C3%BCt%C3%BCphane+%C4%B0zmir)
- **Banca Commerciale Italiana, Cumhuriyet Bulvarı 66, İzmir**. The long low type of 1928, a bank office again after restoration ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)).
  - Maps: [Google Maps: Cumhuriyet Bulvarı 66, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Cumhuriyet+Bulvar%C4%B1+66,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Banca Commerciale Italiana, Cumhuriyet Bulvarı 66, İzmir".
  - Images: [Google Images: Banca Commerciale Italiana binası İzmir](https://www.google.com/search?tbm=isch&q=Banca+Commerciale+Italiana+binas%C4%B1+%C4%B0zmir)

#### 12. Nano Banana 3 prompt
> Akseki Han, a national-style office block with shops on a corner of Mimar Kemalettin Caddesi, İzmir, in 1928. Draw a three-storey corner building; a cut corner raised into a small round dome; white render with grey trim; a recessed ground-floor entrance between relief panels; triple windows on the two upper floors; balconies on brackets; tiled window pediments in turquoise, cobalt, yellow, red and green; a large tile panel right under the dome; patterned eaves; blank shop signs; a plain street surface. Leave out plastic windows, wedding-dress displays and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543): the Ottoman, Italian and İş banks: fronts, dates, changes and losses.
- [Akseki Han tiles](https://dergipark.org.tr/tr/download/article-file/409943): front floor by floor, dome, tile colours, sizes and damage.
- [Özel 2015](https://dergipark.org.tr/tr/download/article-file/593614): National Cinema and National Library.
- [İzmir Türk Ocağı tiles](https://dergipark.org.tr/en/download/article-file/3338155): domes, dates, tiles and state.
- [İzmir cement tiles](https://dergipark.org.tr/en/download/article-file/4003766): dates, architects and storeys of six buildings, floor tiles.
- [Çıkış 2011, pages 45–61](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-28-2/45-61.pdf): the rebuilding after the fire of 1922.
- [Berkant and Bayazıt 2024](https://dergipark.org.tr/en/download/article-file/3601492): Tahsin Sermet's works.
- [Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf): the ceilings and windows borrowed from Istanbul.
- [İzmir culture directorate](https://izmir.ktb.gov.tr/EN-243129/izmirs-inns.html): Büyük Kardıçalı Han.
- [Visit İzmir: Commodity Exchange](https://www.visitizmir.org/en/Destinasyon/12699): the Exchange and its move.
- [gzt, Ottoman Bank İzmir](https://www.gzt.com/mimari/izmir-osmanli-bankasi-subesi-mongerinin-tasarimi-ve-tarihi-yolculugu-3772821): later changes to the Ottoman Bank.
- [Wikipedia: Trams in İzmir](https://en.wikipedia.org/wiki/Trams_in_%C4%B0zmir): tram date and colour.
- [Commons: Akseki Han](https://commons.wikimedia.org/wiki/Category:Akseki_Han), [Commons: Ottoman Bank Building (İzmir)](https://commons.wikimedia.org/wiki/Category:Ottoman_Bank_Building_%28%C4%B0zmir%29), [Commons: Silahçıoğlu Han](https://commons.wikimedia.org/wiki/Category:Silah%C3%A7%C4%B1o%C4%9Flu_Han), [Commons: Stock Exchange Palace, İzmir](https://commons.wikimedia.org/wiki/Category:Stock_Exchange_Palace,_%C4%B0zmir), [Commons: İzmir National Library](https://commons.wikimedia.org/wiki/Category:%C4%B0zmir_National_Library), [Commons: Exterior of Konak Stage](https://commons.wikimedia.org/wiki/Category:Exterior_of_Konak_Stage) and [Commons: Çatalkaya Hanı](https://commons.wikimedia.org/wiki/Category:%C3%87atalkaya_Han%C4%B1): colours and outlines in photographs.

#### 14. Confidence
**Confidence: Medium.** Silhouettes, dates, architects and tile colours are well sourced. No building has been measured online, so every height and window size is borrowed from an Istanbul han, and wall colours come from photographs.

### TR-9 · Istanbul Art Deco apartment house (*Art Deco apartmanı*)

**Category:** Expressive 1870–1939
**At a glance:** A five-floor rendered block on a narrow plot, with a stepped top, one closed bay stack beside open balconies, cut-off window corners and a showpiece door of iron and glass.

#### 1. Name and local term
- **Names.** *Art Deco* is used in Turkish studies too; Cihangir's houses are often called a mix of Art Deco and Bauhaus ([gzt Arkitekt, Art Deco in Cihangir](https://www.gzt.com/arkitekt/cihangir-mahallesindeki-art-deco-konutlar-3713554)). A rental block was a *kira evi*, a rental house, from 1934 ([Tezer 2017, Istanbul apartment façades 1930–40](https://tezara.org/theses/485221)).
- Style, not building type: it is a set of ornaments on the front and side walls of ordinary rental flats, while the plans do not show it ([Gülbahar 1995, Art Deco in Taksim and Ayazpaşa](https://polen.itu.edu.tr/handle/11527/17024)).
- **Test, rule 1: ornament is cut into the front.** Look for relief panels, stylised pilasters, a stepped parapet or a half-round piece above it ([Gülbahar 1995, Art Deco in Taksim and Ayazpaşa](https://polen.itu.edu.tr/handle/11527/17024)). A straight parapet and a bare wall mean a plain 1930s flat, which stays out.
- **Test, rule 2: openings are shaped.** Upper corners are cut off diagonally, the door is ornate and the railings are worked metal ([Gülbahar 1995, Art Deco in Taksim and Ayazpaşa](https://polen.itu.edu.tr/handle/11527/17024)). Square openings point to a plain flat.
- **Test, rule 3: the bay tends to sit off the axis** before 1934 ([Tezer 2017, Istanbul apartment façades 1930–40](https://tezara.org/theses/485221)). This is a tendency, not a rule: Marmara Apartmanı, about 1928–32, has its bay in the middle ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)). Rules 1 and 2 decide; rule 3 only helps to date the front.

#### 2. Regions and period
- **Where.** Taksim, Cihangir, Nişantaşı, Kurtuluş and Şişli ([Dikbaş 1996, Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066)), with early examples in Talimhane and Gümüşsuyu ([History of Istanbul, architecture in the Republic](https://istanbultarihi.ist/assets/uploads/pdf/cumhuriyet-doneminde-istanbulda-mimarlik-326.pdf)).
- **When.** Mainly 1927 to 1940, says a study of 123 buildings, whose percentages below come from the 80 it analysed ([Dikbaş 1996, Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066)); this entry uses the part up to 1935.

#### 3. Building types
- **Corner apartment house.** Pistikas Apartmanı and Meşrutiyet Caddesi 108 ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
- **Row apartment house.** Narrow plots in closed rows; projections belong to the street front, ordinary balconies to the rear ([Tezer 2017, Istanbul apartment façades 1930–40](https://tezara.org/theses/485221)).
- **Landmark block.** Maçka Palas has eight storeys and 68 flats ([Lampoon, Maçka Palas](https://lampoonmagazine.com/park-hyatt-macka-palas-giulio-mongeri-architecture-italian-art-deco-ottoman-design-elements/)).

#### 4. Silhouette and roof
- **Height.** Five floors, entrance level included, in Taksim, Cihangir, Nişantaşı and Şişli; three or four in Kurtuluş ([Dikbaş 1996, Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066)). The architect Pistikas built a ground floor and five upper floors over a basement ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
- **Top.** Stepped parapets in Cihangir ([gzt Arkitekt, Art Deco in Cihangir](https://www.gzt.com/arkitekt/cihangir-mahallesindeki-art-deco-konutlar-3713554)); a hipped roof with eaves at Constantinidi ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)). Both are right; no pitch or covering is given.
- **Off-centre mass.** 69% of the fronts are asymmetrical, though the entrance level tends to be symmetrical ([Dikbaş 1996, Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066)).
- **Closed bays (*kapalı çıkma*).** Straight-edged on 61 to 64% of the buildings in Taksim, Cihangir and Nişantaşı; bow, half-round and "Chicago" bays are the variants ([Dikbaş 1996, Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066)).
- **Corners.** Rounded at Constantinidi, cut at Pistikas, concave at Meşrutiyet Caddesi 108 ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).

#### 5. Facade
- **Render.** Combed marble render (*taraklanmış*) at Mühendis Derviş Bey ([gzt Arkitekt, Art Deco in Cihangir](https://www.gzt.com/arkitekt/cihangir-mahallesindeki-art-deco-konutlar-3713554)); render combed to imitate cut stone at Meşrutiyet Caddesi 108 ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
- **Windows.** Timber frames, and corner windows on 42.5% of the buildings ([Dikbaş 1996, Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066)). Cihangir also has cut-off window heads and round windows ([gzt Arkitekt, Art Deco in Cihangir](https://www.gzt.com/arkitekt/cihangir-mahallesindeki-art-deco-konutlar-3713554)).
- **Balconies.** French balconies stand beside the bay at Marmara Apartmanı ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
- **Colour rules.** Law no. 2290 of 1933 dealt with building colours and balcony heights ([Yaman & Rezafar 2025, Voyvoda and Okçu Musa streets](https://modular.gedik.edu.tr/en/download/article-file/4361602)); its figures were not found.

**Palette:** grey at Pertev Apartmanı ([Commons: Pertev Apartment](https://commons.wikimedia.org/wiki/Category:Pertev_Apartment)) and brown-grey stone at Maçka Palas ([Commons: Maçka Palas](https://commons.wikimedia.org/wiki/Category:Ma%C3%A7ka_Palas)), both from photographs; no source names a render or paint colour, so sand and ochre renders with dark iron doors are an estimate.

#### 6. Signature details
- **The door.** Iron and glass on 92% of the buildings, in 21 basic patterns ([Dikbaş 1996, Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066)). At Yeni Yuva Sokak 6 a curved iron door sits in a stepped frame with cut corners ([gzt Arkitekt, Art Deco in Cihangir](https://www.gzt.com/arkitekt/cihangir-mahallesindeki-art-deco-konutlar-3713554)). It is the key piece of this kit.
- **Motifs.** Geometric forms and sunbursts lead ([Dikbaş 1996, Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066)); then zigzags, chevrons and overlapping squares ([gzt Arkitekt, Art Deco in Cihangir](https://www.gzt.com/arkitekt/cihangir-mahallesindeki-art-deco-konutlar-3713554)). Zigzag brackets carry the bay at Pistikas Apartmanı ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
- **Late mixtures.** Marmara Apartmanı still has Art Nouveau plant consoles ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
- **Signature stone.** Pistikas put his name beside his doors ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)); a small blank plaque does the same job.

**Street furniture:** The street lamps of the Taksim Garden count among Istanbul's Art Deco works ([Gülbahar 1995, Art Deco in Taksim and Ayazpaşa](https://polen.itu.edu.tr/handle/11527/17024)). Trams were red (first class) and green (second class); about 1920 one car in three was first class ([Arısal 2022, trams by class 1920–30](https://openaccess.marmara.edu.tr/bitstreams/8bf116aa-4479-495d-a87d-f022c0305951/download)). Paving and kiosks are not documented online.

#### 7. Typical proportions
No measured dimensions were found online for this style: no storey height, front width, bay depth or window size. Look it up in the full ITU theses of Mine Dikbaş (1996) and Işın Gülbahar (1995). What is known:

- **Street ratio.** In old Talimhane the street was about half as wide as its houses of some five storeys were high ([Yıldız & Kerestecioğlu 2011, Talimhane](https://pdf.journalagent.com/megaron/pdfs/MEGARON_6_3_193_209.pdf)).
- **Front pattern.** Of 55 apartments of 1930 to 1940, those before 1934 set a balcony beside a closed bay, off the axis; from 1934 the group turns symmetrical, and the bay disappears after 1935 ([Tezer 2017, Istanbul apartment façades 1930–40](https://tezara.org/theses/485221)).
- **Bay stacks.** First to fourth floor at Marmara Apartmanı, three floors at Yeşil Palas ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).

**Kit fit:** The real storey and bay are unknown, so keep the 350 cm storey and the 400 cm bay (estimates: five floors × 3.50 = 17.5 m to the parapet, on a street of about 17.5 / 2 = 8.75 m). As a default, build a front of two bays before 1934, one open and one closed (2 × 4 = 8 m), and of three bays from 1934, with the closed one in the middle (3 × 4 = 12 m); Marmara Apartmanı has a central bay earlier.

#### 8. Damaged and ruined look
- **No ruin is documented.** Under the render stand block masonry walls ([Dikbaş 1996, Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066)). Render falling in sheets, with the combed pattern broken at the edges, is an estimate.
- **What gets changed first.** About 8% of the doors had been replaced ([Dikbaş 1996, Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066)); ground-floor windows were enlarged at Meşrutiyet Caddesi 108 ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
- **Lost scale.** By 2011 hotels of about ten storeys stood among Talimhane's houses ([Yıldız & Kerestecioğlu 2011, Talimhane](https://pdf.journalagent.com/megaron/pdfs/MEGARON_6_3_193_209.pdf)).

#### 9. Weathering and vegetation
Not documented online for this style.

#### 10. Architects and builders
- **Apostolos Pistikas.** Pistikas Apartmanı; with F. Partalis, Yeşil Palas ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
- **Vedat Tek.** Pertev Apartmanı ([Yıldız & Kerestecioğlu 2011, Talimhane](https://pdf.journalagent.com/megaron/pdfs/MEGARON_6_3_193_209.pdf)).
- **Giulio Mongeri.** Maçka Palas ([Lampoon, Maçka Palas](https://lampoonmagazine.com/park-hyatt-macka-palas-giulio-mongeri-architecture-italian-art-deco-ottoman-design-elements/)).
- **Many unknown.** The survey of 123 buildings leaves many architects unnamed ([Dikbaş 1996, Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066)).

#### 11. Real examples
- **Pistikas Apartmanı, Meşelik Sokak 12, Istanbul**. Cut corner and zigzag brackets, by Apostolos Pistikas; its plaque says 1932. Restored; the fifth floor was probably added ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
  - Maps: [Google Maps: Pistikas Apartmanı, Meşelik Sokak 12, Beyoğlu, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Pistikas+Apartman%C4%B1,+Me%C5%9Felik+Sokak+12,+Beyo%C4%9Flu,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Pistikas Apartmanı, Meşelik Sokak 12, Istanbul".
  - Images: [Google Images: Pistikas Apartmanı Beyoğlu Istanbul](https://www.google.com/search?tbm=isch&q=Pistikas+Apartman%C4%B1+Beyo%C4%9Flu+Istanbul)
- **Mühendis Derviş Bey Apartmanı, Kumrulu Yokuşu, Istanbul**. Streamlined, with a stepped cornice and combed render, 1932. Its architect and state today are not given ([gzt Arkitekt, Art Deco in Cihangir](https://www.gzt.com/arkitekt/cihangir-mahallesindeki-art-deco-konutlar-3713554)).
  - Maps: [Google Maps: Mühendis Derviş Bey Apartmanı, Kumrulu Yokuşu, Cihangir, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=M%C3%BChendis+Dervi%C5%9F+Bey+Apartman%C4%B1,+Kumrulu+Yoku%C5%9Fu,+Cihangir,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Mühendis Derviş Bey Apartmanı, Kumrulu Yokuşu, Istanbul".
  - Images: [Google Images: Mühendis Derviş Bey Apartmanı Cihangir Istanbul](https://www.google.com/search?tbm=isch&q=M%C3%BChendis+Dervi%C5%9F+Bey+Apartman%C4%B1+Cihangir+Istanbul)
- **Marmara Apartmanı, İnönü Caddesi 45, Istanbul**. A central bay with French balconies beside it, about 1928–32, by Apostolos Pistikas ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
  - Maps: [Google Maps: Marmara Apartmanı, İnönü Caddesi 45, Gümüşsuyu, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Marmara+Apartman%C4%B1,+%C4%B0n%C3%B6n%C3%BC+Caddesi+45,+G%C3%BCm%C3%BC%C5%9Fsuyu,+Istanbul,+Turkey)
  - Commons: [Commons: Marmara Apartmanı, Gümüşsuyu](https://commons.wikimedia.org/wiki/Category:Marmara_Apartman%C4%B1,_G%C3%BCm%C3%BC%C5%9Fsuyu) (category for the building)
  - Images: [Google Images: Marmara Apartmanı Gümüşsuyu Istanbul](https://www.google.com/search?tbm=isch&q=Marmara+Apartman%C4%B1+G%C3%BCm%C3%BC%C5%9Fsuyu+Istanbul)
- **Yeşil Palas, Güneşli Sokak 34, Istanbul**. A half-hexagonal bay and arches with cut corners, built between 1928 and 1936 by Pistikas and F. Partalis ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
  - Maps: [Google Maps: Yeşil Palas, Güneşli Sokak 34, Cihangir, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Ye%C5%9Fil+Palas,+G%C3%BCne%C5%9Fli+Sokak+34,+Cihangir,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Yeşil Palas, Güneşli Sokak 34, Istanbul".
  - Images: [Google Images: Yeşil Palas Güneşli Sokak Cihangir Istanbul](https://www.google.com/search?tbm=isch&q=Ye%C5%9Fil+Palas+G%C3%BCne%C5%9Fli+Sokak+Cihangir+Istanbul)
- **Meşrutiyet Caddesi 108, Şişhane, Istanbul**. The concave corner with an Ionic doorway, after 1932, by Pistikas. Standing, says the study ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
  - Maps: [Google Maps: Meşrutiyet Caddesi 108, Şişhane, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Me%C5%9Frutiyet+Caddesi+108,+%C5%9Ei%C5%9Fhane,+Istanbul,+Turkey)
  - Commons: [Commons: Meşrutiyet Street, Beyoğlu](https://commons.wikimedia.org/wiki/Category:Me%C5%9Frutiyet_Street,_Beyo%C4%9Flu) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Meşrutiyet Caddesi 108 Şişhane Istanbul](https://www.google.com/search?tbm=isch&q=Me%C5%9Frutiyet+Caddesi+108+%C5%9Ei%C5%9Fhane+Istanbul)
- **Constantinidi Apartmanı, Küçükparmakkapı Sokak, Istanbul**. The pitched-roof version with a meander band, built before 1927; attributed to Pistikas. A hotel today ([Gümüş 2025, architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380)).
  - Maps: [Google Maps: Küçükparmakkapı Sokak and Abdullah Sokak corner, Beyoğlu, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=K%C3%BC%C3%A7%C3%BCkparmakkap%C4%B1+Sokak+and+Abdullah+Sokak+corner,+Beyo%C4%9Flu,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Constantinidi Apartmanı, Küçükparmakkapı Sokak, Istanbul".
  - Images: [Google Images: Constantinidi Apartmanı Beyoğlu Istanbul](https://www.google.com/search?tbm=isch&q=Constantinidi+Apartman%C4%B1+Beyo%C4%9Flu+Istanbul)
- **Maçka Palas, Nişantaşı, Istanbul**. Borderline: a Milanese-style palace with Ottoman and Deco details, commissioned in 1922 and finished in the 1920s. A hotel since 2008, with shops below ([Lampoon, Maçka Palas](https://lampoonmagazine.com/park-hyatt-macka-palas-giulio-mongeri-architecture-italian-art-deco-ottoman-design-elements/)).
  - Maps: [Google Maps: Maçka Palas, Nişantaşı, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Ma%C3%A7ka+Palas,+Ni%C5%9Fanta%C5%9F%C4%B1,+Istanbul,+Turkey)
  - Commons: [Commons: Maçka Palas](https://commons.wikimedia.org/wiki/Category:Ma%C3%A7ka_Palas) (category for the building)
  - Images: [Google Images: Maçka Palas Nişantaşı Istanbul](https://www.google.com/search?tbm=isch&q=Ma%C3%A7ka+Palas+Ni%C5%9Fanta%C5%9F%C4%B1+Istanbul)
- **Yeni Yuva Sokak 6, Cihangir, Istanbul**. Stand-in, undated. The clearest case of rules 1 and 2: four floors, stepped parapet, chevron balconies and a curved iron door ([gzt Arkitekt, Art Deco in Cihangir](https://www.gzt.com/arkitekt/cihangir-mahallesindeki-art-deco-konutlar-3713554)).
  - Maps: [Google Maps: Yeni Yuva Sokak 6, Cihangir, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Yeni+Yuva+Sokak+6,+Cihangir,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Yeni Yuva Sokak 6, Cihangir, Istanbul".
  - Images: [Google Images: Yeni Yuva Sokak 6 Cihangir Istanbul](https://www.google.com/search?tbm=isch&q=Yeni+Yuva+Sokak+6+Cihangir+Istanbul)
- **Pertev Apartmanı, Talimhane, Istanbul**. Stand-in, undated. Vedat Tek's house with a shaped corner ([Yıldız & Kerestecioğlu 2011, Talimhane](https://pdf.journalagent.com/megaron/pdfs/MEGARON_6_3_193_209.pdf)).
  - Maps: [Google Maps: Pertev Apartmanı, Talimhane, Beyoğlu, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Pertev+Apartman%C4%B1,+Talimhane,+Beyo%C4%9Flu,+Istanbul,+Turkey)
  - Commons: [Commons: Pertev Apartment](https://commons.wikimedia.org/wiki/Category:Pertev_Apartment) (category for the building)
  - Images: [Google Images: Pertev Apartmanı Talimhane Istanbul](https://www.google.com/search?tbm=isch&q=Pertev+Apartman%C4%B1+Talimhane+Istanbul)

#### 12. Nano Banana 3 prompt
> One Art Deco apartment house on a corner plot at the end of a closed row in Cihangir, Istanbul, in 1932. Five floors, entrance level included, in grey combed marble render. A stepped parapet with a geometric relief panel hides the roof. The front is off-centre: a closed, straight-edged bay stack starts above the entrance level, with open balconies beside it and chevrons and zigzags on their parapets. Timber windows with diagonally cut upper corners, corner windows and one small round window. The showpiece is a curved door of dark iron and glass in a stepped frame with cut corners, with a small blank plaque beside it. A plain, narrow sloping street with one Art Deco street lamp. Leave out added top floors, plastic windows and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Dikbaş 1996, ITU thesis record: Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066): survey of 123 buildings; storeys, bays, doors, motifs.
- [Gülbahar 1995, ITU thesis record: Art Deco in Taksim and Ayazpaşa](https://polen.itu.edu.tr/handle/11527/17024): the features that define the style; Taksim Garden lamps.
- [Tezer 2017, thesis abstract: Istanbul apartment façades 1930–40](https://tezara.org/theses/485221): 55 apartments; front patterns by year.
- [Gümüş 2025: architect Apostolos Pistikas](https://dergipark.org.tr/en/download/article-file/4161380): six houses with addresses, dates and details.
- [Yıldız & Kerestecioğlu 2011, Megaron: Talimhane](https://pdf.journalagent.com/megaron/pdfs/MEGARON_6_3_193_209.pdf): street ratio, architects, later hotels.
- [Yaman & Rezafar 2025: Voyvoda and Okçu Musa streets](https://modular.gedik.edu.tr/en/download/article-file/4361602): what the law of 1933 covered.
- [Arısal 2022, Marmara University: trams by class 1920–30](https://openaccess.marmara.edu.tr/bitstreams/8bf116aa-4479-495d-a87d-f022c0305951/download): tram colours.
- [History of Istanbul: architecture in the Republic](https://istanbultarihi.ist/assets/uploads/pdf/cumhuriyet-doneminde-istanbulda-mimarlik-326.pdf): early examples in Talimhane and Gümüşsuyu.
- [gzt Arkitekt: Art Deco in Cihangir](https://www.gzt.com/arkitekt/cihangir-mahallesindeki-art-deco-konutlar-3713554): named Cihangir houses, render, motifs and doors.
- [Lampoon: Maçka Palas](https://lampoonmagazine.com/park-hyatt-macka-palas-giulio-mongeri-architecture-italian-art-deco-ottoman-design-elements/): date, architect, storeys and use.
- [Commons: Pertev Apartment](https://commons.wikimedia.org/wiki/Category:Pertev_Apartment): colour.
- [Commons: Maçka Palas](https://commons.wikimedia.org/wiki/Category:Ma%C3%A7ka_Palas): colour.

#### 14. Confidence
**Confidence: Medium.** Outline, doors, motifs and the test are solid, but rest on the records and abstracts of three theses and on articles. Dates are fair, but no metric size, wall colour or weathering is documented, and two examples are undated.

### TR-10 · Ankara state block (*bakanlık binası*)

**Category:** Expressive 1870–1939
**At a glance:** A very long, low and heavy block on a rough stone base, with rows of equal windows, no roof to be seen and one tall stone entrance in the middle; schools may show a tiled roof.

#### 1. Name and local term
- **Term:** *bakanlık binası*, a ministry building; the quarter of the Court of Cassation is called *Bakanlıklar*, the Ministries ([Goethe-Institut: Court of Cassation](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/rev/deindex.htm)).

Style, not building type: the long flat outline, the stone base, the equal windows and the stone centre make the style, and it covers ministries, army offices, courts, a central bank and schools.

#### 2. Regions and period
- **Where:** Ankara. One twin is recorded elsewhere, the Government House in Zonguldak, demolished in 1990 ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)).
- **When:** from the Ministry of Health, opened in 1928 ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)), to the Officers' School of 1935 ([Goethe-Institut: Officers' School](https://www.goethe.de/ins/tr/ank/prj/urs/geb/mil/off/deindex.htm)). Peak: 1927 to 1935, when all the others here were built or refaced.

#### 3. Building types
- **State offices:** ministries, army buildings, courts and the central bank (field 11).
- **Schools:** a commercial high school and a school for music teachers, both by Egli, with tiled roofs ([Goethe-Institut: Commercial High School](https://www.goethe.de/ins/tr/ank/prj/urs/geb/bil/han/trindex.htm); [Goethe-Institut: State Conservatory](https://www.goethe.de/ins/tr/ank/prj/urs/geb/bil/kon/trindex.htm)).

#### 4. Silhouette and roof
- **Variant A, hidden roof:** the block looks flat-topped, but the roof is only hidden. At the Ministry of Health it is hipped and made to look flat from the street ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)); it is tiled at Defence ([Goethe-Institut: Ministry of Defence](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/ver/deindex.htm)), the General Staff ([Goethe-Institut: General Staff](https://www.goethe.de/ins/tr/ank/prj/urs/geb/mil/gen/deindex.htm)) and the Interior ([Goethe-Institut: Ministry of the Interior](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/inn/deindex.htm)), and hipped behind parapets at Cassation ([Goethe-Institut: Court of Cassation](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/rev/deindex.htm)).
- **Variant B, tiled roof shown:** the Commercial High School has two storeys, a steep tiled roof and a clock tower with a small balcony ([Goethe-Institut: Commercial High School](https://www.goethe.de/ins/tr/ank/prj/urs/geb/bil/han/trindex.htm)). At the Music Teachers' School the rear block has a wide-eaved tiled roof between four-storey corner towers; the front was first a flat-topped cube ([Goethe-Institut: State Conservatory](https://www.goethe.de/ins/tr/ank/prj/urs/geb/bil/kon/trindex.htm)).
- **Outline from the plan:** an H with half-round ends at the General Staff ([Goethe-Institut: General Staff](https://www.goethe.de/ins/tr/ank/prj/urs/geb/mil/gen/deindex.htm)); two five-storey slabs with lower U-shaped blocks at the Interior ([Goethe-Institut: Ministry of the Interior](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/inn/deindex.htm)).
- **Height:** three storeys over a basement is common: Health ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)), Cassation ([Goethe-Institut: Court of Cassation](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/rev/deindex.htm)) and the Central Bank ([Goethe-Institut: Central Bank](https://www.goethe.de/ins/tr/ank/prj/urs/geb/ban/zen/trindex.htm)).

#### 5. Facade
- **Base:** rustic stone at Defence ([Goethe-Institut: Ministry of Defence](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/ver/deindex.htm)) and the General Staff ([Goethe-Institut: General Staff](https://www.goethe.de/ins/tr/ank/prj/urs/geb/mil/gen/deindex.htm)), Ankara andesite at Cassation ([Goethe-Institut: Court of Cassation](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/rev/deindex.htm)).
- **Wall above:** at the Ministry of Health a ground floor of Ankara stone carries grey render, with stone columns and window bands ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)). The rear of Defence is grey fine render too ([Goethe-Institut: Ministry of Defence](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/ver/deindex.htm)). The Central Bank is clad in stone ([Goethe-Institut: Central Bank](https://www.goethe.de/ins/tr/ank/prj/urs/geb/ban/zen/trindex.htm)).
- **Windows:** equal in size and spacing at the General Staff ([Goethe-Institut: General Staff](https://www.goethe.de/ins/tr/ank/prj/urs/geb/mil/gen/deindex.htm)) and the Interior ([Goethe-Institut: Ministry of the Interior](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/inn/deindex.htm)), square with stone surrounds at the Officers' School ([Goethe-Institut: Officers' School](https://www.goethe.de/ins/tr/ank/prj/urs/geb/mil/off/deindex.htm)). The frames at Health were white, and have been brown since about 2009 ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)).
- **Window groups:** three or four windows form an upside-down T over two floors at Defence ([Goethe-Institut: Ministry of Defence](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/ver/deindex.htm)).
- **Deep relief:** deep horizontal grooves run across the projecting parts of the Court of Accounts, with balconies in the recesses between them ([Goethe-Institut: old Court of Accounts](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/kas/trindex.htm)).

**Palette:** red andesite, grey render, white window frames, tile red for variant B (sources); pale pinkish-buff and dark grey-brown stone (from photographs).

#### 6. Signature details
- **Pillared entrance:** tall, square, stone-clad pillars joined by crossbeams above a flight of steps at Cassation ([Goethe-Institut: Court of Cassation](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/rev/deindex.htm)).
- **Recessed centre:** three bays cut back through every floor under a wide canopy at the Central Bank ([Goethe-Institut: Central Bank](https://www.goethe.de/ins/tr/ank/prj/urs/geb/ban/zen/trindex.htm)).
- **Oriels (bays) on pillars:** fifteen in a row at the Interior ([Goethe-Institut: Ministry of the Interior](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/inn/deindex.htm)).
- **Metalwork:** square-pattern iron grilles in the basement windows of Cassation ([Goethe-Institut: Court of Cassation](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/rev/deindex.htm)).
- **Arcaded court:** arcades on three sides and water in the court at the Music Teachers' School ([Goethe-Institut: State Conservatory](https://www.goethe.de/ins/tr/ank/prj/urs/geb/bil/kon/trindex.htm)).

**Street furniture:** photographs of the 1930s show the Ministry of Health on a wide boulevard with a planted middle strip, young trees and lamp posts ([Commons: Former building of the Ministry of Health (Turkey)](https://commons.wikimedia.org/wiki/Category:Former_building_of_the_Ministry_of_Health_%28Turkey%29)). The Interior opens through a colonnade to a large ceremonial square ([Goethe-Institut: Ministry of the Interior](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/inn/deindex.htm)). A fleet of 100 Soviet ZİS buses started on 1 October 1935 ([Yeni Ankara, 16 July 2026](https://www.yeniankara.com.tr/ankara/baskentte-ilk-toplu-tasima-nasil-basladi-175677)).

#### 7. Typical proportions

| Element | Figure | Building |
|---|---|---|
| Storey height | 4 to 5 m in the original drawings; 3.60 m under today's hung ceilings | Ministry of Health ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)) |
| Front | more than 70 m long, up to 13 m high | Ministry of Health ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)) |
| Inner walls | over 40 cm on the second floor; partitions 14 to 20 cm | Ministry of Health ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)) |
| Entrance | three bays, two supports, full height | Central Bank ([Goethe-Institut: Central Bank](https://www.goethe.de/ins/tr/ank/prj/urs/geb/ban/zen/trindex.htm)); Commercial High School ([Goethe-Institut: Commercial High School](https://www.goethe.de/ins/tr/ank/prj/urs/geb/bil/han/trindex.htm)) |
| Corner parts | three bays, stepping forward | Court of Accounts ([Goethe-Institut: old Court of Accounts](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/kas/trindex.htm)) |

All metric figures come from one building. Window sizes, bay widths and the thickness of the outer wall are not documented online.

**Kit fit:** 350 cm is too low. Estimate from the Ministry of Health: 13 ÷ 3 = 4.3 m a storey, so use 450 cm for the ground floor and 400 cm for two floors above, plus a 50 cm parapet (4.5 + 4.0 + 4.0 + 0.5 = 13.0 m). The front needs 70 ÷ 4 = 17.5 bays, so 17 or 19 for a central entrance, and is over five times as long as it is high (70 ÷ 13 = 5.4). A three-bay entrance piece is 12 m wide.

#### 8. Damaged and ruined look
- **Under the skin:** a concrete frame at Defence ([Goethe-Institut: Ministry of Defence](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/ver/deindex.htm)), the Interior ([Goethe-Institut: Ministry of the Interior](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/inn/deindex.htm)) and the Officers' School ([Goethe-Institut: Officers' School](https://www.goethe.de/ins/tr/ank/prj/urs/geb/mil/off/deindex.htm)). Estimate: render falls first, stone slabs drop from the base, and a broken parapet reveals the tiled roof behind it.
- **An older building inside:** the Court of Accounts was designed in 1925 in the national style and got its cubic front in 1930; a Bursa arch survives inside ([Goethe-Institut: old Court of Accounts](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/kas/trindex.htm)).
- **Lost parts:** the two half-round northern ends of the General Staff building were demolished ([Goethe-Institut: General Staff](https://www.goethe.de/ins/tr/ank/prj/urs/geb/mil/gen/deindex.htm)).

#### 9. Weathering and vegetation
- **Cleaned stone:** the stone at the Ministry of Health was scraped back about 2009, and air conditioners were taken off the front ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)).
- **Stains and plants:** not documented online.

#### 10. Architects and builders
- **Clemens Holzmeister:** six of the ten examples, among them Defence ([Goethe-Institut: Ministry of Defence](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/ver/deindex.htm)).
- **Theodor Jost:** Ministry of Health ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)).
- **Egli:** the Commercial High School ([Goethe-Institut: Commercial High School](https://www.goethe.de/ins/tr/ank/prj/urs/geb/bil/han/trindex.htm)) and the new front of the Court of Accounts ([Goethe-Institut: old Court of Accounts](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/kas/trindex.htm)).

#### 11. Real examples
- **Ministry of Health, Sıhhiye, Ankara**. The long, low model with the best figures, by Jost, designed in 1926 and opened in 1928, though the same article also says building began in 1924; listed in 1986 and used by the Governor's office ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)).
  - Maps: [Google Maps: eski Sağlık Bakanlığı binası, Atatürk Bulvarı and Mithatpaşa Caddesi, Sıhhiye, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=eski+Sa%C4%9Fl%C4%B1k+Bakanl%C4%B1%C4%9F%C4%B1+binas%C4%B1,+Atat%C3%BCrk+Bulvar%C4%B1+and+Mithatpa%C5%9Fa+Caddesi,+S%C4%B1hhiye,+Ankara,+Turkey)
  - Commons: [Commons: Former building of the Ministry of Health (Turkey)](https://commons.wikimedia.org/wiki/Category:Former_building_of_the_Ministry_of_Health_%28Turkey%29) (category for the building)
  - Images: [Google Images: eski Sağlık Bakanlığı binası Sıhhiye Ankara](https://www.google.com/search?tbm=isch&q=eski+Sa%C4%9Fl%C4%B1k+Bakanl%C4%B1%C4%9F%C4%B1+binas%C4%B1+S%C4%B1hhiye+Ankara)
- **Ministry of National Defence, Bakanlıklar, Ankara**. Rough base, hidden tiled roof and a colonnaded garden court, 1927 to 1931 ([Goethe-Institut: Ministry of Defence](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/ver/deindex.htm)).
  - Maps: [Google Maps: Milli Savunma Bakanlığı, Bakanlıklar, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Milli+Savunma+Bakanl%C4%B1%C4%9F%C4%B1,+Bakanl%C4%B1klar,+Ankara,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Ministry of National Defence, Bakanlıklar, Ankara".
  - Images: [Google Images: Milli Müdafaa Vekaleti binası Holzmeister Ankara](https://www.google.com/search?tbm=isch&q=Milli+M%C3%BCdafaa+Vekaleti+binas%C4%B1+Holzmeister+Ankara)
- **General Staff building, Bakanlıklar, Ankara**. Even windows and half-round ends, 1929 to 1930 ([Goethe-Institut: General Staff](https://www.goethe.de/ins/tr/ank/prj/urs/geb/mil/gen/deindex.htm)). Photographs show pale pinkish-buff stone and a very long front ([Commons: General Staff Building (Ankara)](https://commons.wikimedia.org/wiki/Category:General_Staff_Building_%28Ankara%29)).
  - Maps: [Google Maps: Genelkurmay Başkanlığı, Bakanlıklar, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Genelkurmay+Ba%C5%9Fkanl%C4%B1%C4%9F%C4%B1,+Bakanl%C4%B1klar,+Ankara,+Turkey)
  - Commons: [Commons: General Staff Building (Ankara)](https://commons.wikimedia.org/wiki/Category:General_Staff_Building_%28Ankara%29) (category for the building)
  - Images: [Google Images: Genelkurmay binası Holzmeister Ankara](https://www.google.com/search?tbm=isch&q=Genelkurmay+binas%C4%B1+Holzmeister+Ankara)
- **Ministry of the Interior, Bakanlıklar, Ankara**. Even window rows, which its own description calls somewhat monotonous, relieved by the oriels, 1930 to 1934 ([Goethe-Institut: Ministry of the Interior](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/inn/deindex.htm)).
  - Maps: [Google Maps: İçişleri Bakanlığı, Bakanlıklar, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=%C4%B0%C3%A7i%C5%9Fleri+Bakanl%C4%B1%C4%9F%C4%B1,+Bakanl%C4%B1klar,+Ankara,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Ministry of the Interior, Bakanlıklar, Ankara".
  - Images: [Google Images: Dahiliye Vekaleti binası Holzmeister Ankara](https://www.google.com/search?tbm=isch&q=Dahiliye+Vekaleti+binas%C4%B1+Holzmeister+Ankara)
- **Central Bank, Ulus, Ankara**. The stone-clad version, 1931 to 1933 ([Goethe-Institut: Central Bank](https://www.goethe.de/ins/tr/ank/prj/urs/geb/ban/zen/trindex.htm)). Photographs show dark grey-brown stone and a pillared entrance ([Commons: Headquarters of the Central Bank of Turkey](https://commons.wikimedia.org/wiki/Category:Headquarters_of_the_Central_Bank_of_Turkey)).
  - Maps: [Google Maps: Merkez Bankası, Ulus, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Merkez+Bankas%C4%B1,+Ulus,+Ankara,+Turkey)
  - Commons: [Commons: Headquarters of the Central Bank of Turkey](https://commons.wikimedia.org/wiki/Category:Headquarters_of_the_Central_Bank_of_Turkey) (category for the building)
  - Images: [Google Images: Merkez Bankası Ulus Holzmeister Ankara](https://www.google.com/search?tbm=isch&q=Merkez+Bankas%C4%B1+Ulus+Holzmeister+Ankara)
- **Old Court of Cassation, Bakanlıklar, Ankara**. The pillared entrance, 1933 to 1935, round a large court; still a court when its description was written in 2010 ([Goethe-Institut: Court of Cassation](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/rev/deindex.htm)).
  - Maps: [Google Maps: eski Yargıtay binası, Bakanlıklar, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=eski+Yarg%C4%B1tay+binas%C4%B1,+Bakanl%C4%B1klar,+Ankara,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Old Court of Cassation, Bakanlıklar, Ankara".
  - Images: [Google Images: eski Yargıtay binası Holzmeister Ankara](https://www.google.com/search?tbm=isch&q=eski+Yarg%C4%B1tay+binas%C4%B1+Holzmeister+Ankara)
- **Officers' School, Dikmen, Ankara**. Red andesite, fine render and a tower with square windows, 1935 ([Goethe-Institut: Officers' School](https://www.goethe.de/ins/tr/ank/prj/urs/geb/mil/off/deindex.htm)).
  - Maps: [Google Maps: Kara Harp Okulu, Dikmen, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Kara+Harp+Okulu,+Dikmen,+Ankara,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Officers' School, Dikmen, Ankara".
  - Images: [Google Images: Harp Okulu Holzmeister Ankara](https://www.google.com/search?tbm=isch&q=Harp+Okulu+Holzmeister+Ankara)
- **Old Court of Accounts, Ulus, Ankara**. A body of 1925 by Nazım Bey behind Egli's grooved front of 1930, opposite Ankara Palas ([Goethe-Institut: old Court of Accounts](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/kas/trindex.htm)).
  - Maps: [Google Maps: eski Sayıştay binası, Ulus, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=eski+Say%C4%B1%C5%9Ftay+binas%C4%B1,+Ulus,+Ankara,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Old Court of Accounts, Ulus, Ankara".
  - Images: [Google Images: eski Divan-ı Muhasebat Sayıştay binası Ulus Ankara](https://www.google.com/search?tbm=isch&q=eski+Divan-%C4%B1+Muhasebat+Say%C4%B1%C5%9Ftay+binas%C4%B1+Ulus+Ankara)
- **Commercial High School, Sıhhiye, Ankara**. The model of variant B, by Egli, 1928 to 1930, in good condition in 2010 ([Goethe-Institut: Commercial High School](https://www.goethe.de/ins/tr/ank/prj/urs/geb/bil/han/trindex.htm)).
  - Maps: [Google Maps: Ankara Ticaret Lisesi, Sıhhiye, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Ankara+Ticaret+Lisesi,+S%C4%B1hhiye,+Ankara,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Commercial High School, Sıhhiye, Ankara".
  - Images: [Google Images: Ankara Ticaret Lisesi Egli Ankara](https://www.google.com/search?tbm=isch&q=Ankara+Ticaret+Lisesi+Egli+Ankara)
- **Music Teachers' School, Cebeci, Ankara**. The courtyard school, by Egli, 1927 to 1929, extended in 1937 and the 1950s; the tiled top storey at the front is a later addition ([Goethe-Institut: State Conservatory](https://www.goethe.de/ins/tr/ank/prj/urs/geb/bil/kon/trindex.htm)).
  - Maps: [Google Maps: Musiki Muallim Mektebi, Cebeci, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Musiki+Muallim+Mektebi,+Cebeci,+Ankara,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Music Teachers' School, Cebeci, Ankara".
  - Images: [Google Images: Musiki Muallim Mektebi Cebeci Ankara](https://www.google.com/search?tbm=isch&q=Musiki+Muallim+Mektebi+Cebeci+Ankara)

#### 12. Nano Banana 3 prompt
> The Ministry of Health at Sıhhiye, Ankara, in 1930, seen from the corner of its boulevard. Draw a very long, low block, over five times as long as it is high; three storeys over a basement; a flat-looking top with no roof visible; a ground floor of pinkish Ankara stone; grey render above; stone columns on the front; stone bands along the windows; long rows of windows with white frames; a wide boulevard with a planted middle strip; young trees; plain lamp posts. Leave out air conditioners, brown window frames and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087): storey height, front, walls, materials and changes; every metric figure.
- [Goethe-Institut: Court of Cassation](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/rev/deindex.htm): entrance, grilles, base and hidden roof.
- [Goethe-Institut: Ministry of Defence](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/ver/deindex.htm): base, render, window groups and roof.
- [Goethe-Institut: General Staff](https://www.goethe.de/ins/tr/ank/prj/urs/geb/mil/gen/deindex.htm): plan, windows and demolished ends.
- [Goethe-Institut: Ministry of the Interior](https://www.goethe.de/ins/tr/ank/prj/urs/geb/geb/inn/deindex.htm): storeys, oriels and square.
- [Goethe-Institut: Central Bank](https://www.goethe.de/ins/tr/ank/prj/urs/geb/ban/zen/trindex.htm): stone cladding and recessed entrance.
- [Goethe-Institut: Officers' School](https://www.goethe.de/ins/tr/ank/prj/urs/geb/mil/off/deindex.htm): tower, windows, andesite and date.
- [Goethe-Institut: old Court of Accounts](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/kas/trindex.htm): the older body and the grooved front.
- [Goethe-Institut: Commercial High School](https://www.goethe.de/ins/tr/ank/prj/urs/geb/bil/han/trindex.htm): tiled roof and clock tower.
- [Goethe-Institut: State Conservatory](https://www.goethe.de/ins/tr/ank/prj/urs/geb/bil/kon/trindex.htm): courtyard, towers and later storey.
- [Yeni Ankara, 16 July 2026](https://www.yeniankara.com.tr/ankara/baskentte-ilk-toplu-tasima-nasil-basladi-175677): the buses of 1935.
- [Commons: Former building of the Ministry of Health (Turkey)](https://commons.wikimedia.org/wiki/Category:Former_building_of_the_Ministry_of_Health_%28Turkey%29), [Commons: General Staff Building (Ankara)](https://commons.wikimedia.org/wiki/Category:General_Staff_Building_%28Ankara%29) and [Commons: Headquarters of the Central Bank of Turkey](https://commons.wikimedia.org/wiki/Category:Headquarters_of_the_Central_Bank_of_Turkey): street, stone colours and outline in photographs.

#### 14. Confidence
**Confidence: Medium.** Dates, architects and materials are solid, though most rest on one publisher, the Goethe-Institut. All metric figures come from one ministry, and window and bay sizes are missing.

### Considered and not given a slot: City streets

- **Levantine garden mansion of Bornova, Buca and Karşıyaka.** Detached merchants' houses in gardens near İzmir, such as Gavrilli of 1905 with its timber roof gables ([Mumcu and Tunahan 2024, Levantine houses](https://modular.gedik.edu.tr/en/download/article-file/3979596)) and Forbes House, Art Nouveau with a battlement-like roof edge ([Levantine Heritage: Forbes House](https://levantineheritage.com/forbes-house.html)). The houses are fine but look nothing like each other, so there is no single style to build, and no size was found. It could be swapped in as a set of single landmarks.
- **Mecidiyeköy liqueur factory, Istanbul.** Works of 1930 by Robert Mallet-Stevens, demolished in 2012 and plain modern by look ([History of Istanbul: architecture in the Republic](https://istanbultarihi.ist/assets/uploads/pdf/cumhuriyet-doneminde-istanbulda-mimarlik-326.pdf)), so it falls outside the rule for this run.
- **Florya Marine Mansion and the flat-roofed cubic villas.** Left out by rule: plain white modernism was not wanted. Not researched further.

## The regions

Nine ways of building that made the street picture outside the big western cities. They were chosen for their material, because that is what tells one region from another at a glance: timber frame with white plaster (TR-11), timber cells filled with stone (TR-12), honey limestone (TR-13), black basalt (TR-14), dark cut stone under sheet metal (TR-15), pale carved tuff (TR-16), pink volcanic stone and brick by the Aegean (TR-17), plastered stone with louvred shutters (TR-18), and grey stone laced with timber bands (TR-22). Most of them are older types that were still being built, or still filled the streets, between 1905 and 1935; each entry says how firm its dates are.

| Code | Style | Category | Silhouette in one line | Real storey vs 350 cm | Confidence |
|---|---|---|---|---|---|
| TR-11 | Timber-frame Anatolian town house | Regional or vernacular | Stone ground floor, plastered timber upper floor pushed out over the street, low tiled roof with wide eaves | Small house lower than 350 cm (about 275 and 320 cm), mansion taller (about 370 to 405 cm), both estimates | High |
| TR-12 | Black Sea timber-cell house with granary | Regional or vernacular | Timber box of small stone-filled cells on a stone base, dug into a slope, under a low roof with very wide eaves | Not documented; probably lower than 350 cm (estimate: 300 cm on a 250 cm stone base) | Medium |
| TR-13 | Mardin and Midyat carved limestone house, with Gaziantep and Urfa as the flat-land variant | Regional or vernacular | Staircase of flat-roofed honey-coloured stone boxes, each floor set back behind a terrace, with tall narrow open arches | Taller: upper-floor ceilings in Midyat mostly 400 to 500 cm | High |
| TR-14 | Diyarbakır black basalt courtyard house | Regional or vernacular | Low, flat-roofed black block, blank to the lane, with wide open arches and white line patterns round an inner court | Taller: open rooms 418 to 537 cm high, storey heights not found online | Medium |
| TR-15 | Russian-built stone town of Kars and Ardahan | Urban or civic | Low, dark, straight stone fronts without eaves under grey sheet-metal hipped roofs with many chimneys | Not documented; 3 m doors point to 350 to 400 cm (estimate) | Medium |
| TR-16 | Carved stone mansion of Cappadocia and Kayseri | Regional or vernacular | Flat-topped, two-storey box of pale cut stone with carved bands, an arcaded loggia and balconies on stone brackets | Not documented online; keep 350 cm as an assumption | Medium |
| TR-17 | Aegean Greek stone town house | Regional or vernacular | Tall main floor on a half-sunk service floor, with pilasters, sometimes a pediment, and a door set deep in the wall | Fits closely: 350 cm or more on the floor people live on, 190 to 200 cm for the service floor | Medium |
| TR-18 | Antakya courtyard house and avenue front of the 1920s and 1930s | Urban or civic | Two to two and a half storeys of shops, tall shutters and iron balconies under a tiled roof, with older hipped courtyard houses behind | Ground floor taller: 420 to 432 cm clear in one house | Medium |
| TR-22 | Erzurum stone house with timber bands | Regional or vernacular | Flat-topped stone cube with a jutting upper floor, dark timber bands and a short brick chimney | Upper floor fits (about 350 cm on average, if that runs floor to floor); ground floor about 30 cm more | High |

### TR-11 · Timber-frame Anatolian town house (*hımış ev*)

**Category:** Regional or vernacular
**At a glance:** A stone ground floor carries a limewashed timber-frame upper floor that pushes out over the street, with tall windows under a low tiled roof and wide eaves.

#### 1. Name and local term
- **Turkish:** *hımış ev*, a house with a timber frame filled with brick or mud brick; the version with laths and plaster is *bağdadi* ([Aktaş, hımış overview](https://discovery-pp.ucl.ac.uk/id/eprint/1536404/1/accepted_manuscript_AKTAS.pdf)).

Style, not building type: frame, projection and low roof make the style; it covers small town houses, large mansions (*konak*) and, in Edirne, houses on a planned grid.

#### 2. Regions and period
- **Core towns:** Denizli, Afyonkarahisar, Akşehir and Edirne, where houses are dated from 1905 to 1923 (field 11), and Göynük, with houses of the late 19th and early 20th centuries ([Dikmen & Toruk 2015, Göynük houses](https://dergipark.org.tr/en/download/article-file/711546)). Details below also come from older or undated houses in Safranbolu, Mudurnu, Tokat and Bursa.
- **Edirne Kaleiçi (variant):** after the fire of 1903 the quarter was laid out as a right-angled grid in 1908 ([Meriç 2019, Edirne Kaleiçi after 1903](https://acikerisim.uludag.edu.tr/bitstreams/65ccc3d8-ef3b-4bf9-a57a-61b9a0c8807b/download)), with mostly non-Muslim inhabitants ([Meriç 2019, thesis record](https://acikerisim.uludag.edu.tr/items/b1cad51b-1cdd-4df9-9811-91daada5c8c1/full)). One article gives 1905 for the fire ([Dündar 2024, İlhan Koman house, Edirne](https://acikerisim.comu.edu.tr/bitstreams/3a8ea1a1-eaae-4edc-a469-54470b18e5e5/download)). Half of the first ten houses in the thesis are stone or brick, not timber ([Meriç 2019, Edirne Kaleiçi after 1903](https://acikerisim.uludag.edu.tr/bitstreams/65ccc3d8-ef3b-4bf9-a57a-61b9a0c8807b/download)).
- **Antalya (variant):** one registered house is dated 1920s to 1940s ([Çetin Coşkun & Hastemoğlu 2025, Antalya](https://openaccess.iku.edu.tr/bitstreams/fcddaf13-c600-4987-ba5f-313c69ab6fd0/download)).
- **Tirilye (variant):** of 86 houses classed by structure, 69 are timber on stone, 11 timber on brick and 6 stone ([Doğan Tavas 2021, Tirilye](https://open.metu.edu.tr/bitstream/handle/11511/95222/10390010.pdf)).
- **Muğla (variant):** known here from the houses of Ula ([Ayhan 2022, Ula houses](https://dergipark.org.tr/en/download/article-file/2831539)); no dated one was found.

#### 3. Building types
- **Small town house:** in Eskişehir's Odunpazarı quarter about 75 per cent of the houses cover less than 100 m² ([Özkut 2013, Odunpazarı](https://dergipark.org.tr/tr/download/article-file/1358238)).
- **Mansion (*konak*):** the measured one in Tokat has fronts of 14.45 to 16.12 m ([METU thesis, İbrahim Şahin House, Tokat](https://etd.lib.metu.edu.tr/upload/12612405/index.pdf)).

#### 4. Silhouette and roof
- **Height:** in Odunpazarı more than half the houses have two storeys and about 20 per cent three ([Özkut 2013, Odunpazarı](https://dergipark.org.tr/tr/download/article-file/1358238)).
- **Projection (*çıkma*):** the upper floor hangs out by about 75 to 83 cm on three sides in Tokat ([METU thesis, İbrahim Şahin House, Tokat](https://etd.lib.metu.edu.tr/upload/12612405/index.pdf)). A house in Mudurnu has a bay window (*cumba*) on two timber brackets ([Mudurnu inventory sheet 47](https://mudurnu.bel.tr/download_file/view/889/182)).
- **Roof shape:** gabled in Denizli in 1923 ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)), hipped in Edirne in 1908 ([Dündar 2024, İlhan Koman house, Edirne](https://acikerisim.comu.edu.tr/bitstreams/3a8ea1a1-eaae-4edc-a469-54470b18e5e5/download)), and gabled, hipped or lean-to in Afyonkarahisar ([DergiPark, Afyonkarahisar houses](https://dergipark.org.tr/tr/download/article-file/5111396)).
- **Pitch (estimate, for a central ridge):** a rise of 1.55 m over 5.66 m, half the front, gives about 15° in Bursa ([DergiPark, İbrahim Ilıcı house, Bursa](https://dergipark.org.tr/tr/download/article-file/5867003)); the Tokat house gives about 19° ([METU thesis, İbrahim Şahin House, Tokat](https://etd.lib.metu.edu.tr/upload/12612405/index.pdf)).
- **Covering:** round *alaturka* tiles in Denizli ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)), flat Marseille-type tiles in Edirne ([Dündar 2024, İlhan Koman house, Edirne](https://acikerisim.comu.edu.tr/bitstreams/3a8ea1a1-eaae-4edc-a469-54470b18e5e5/download)).
- **Eaves:** about 50 cm on the small Denizli house ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)), 67 to 190 cm on the Tokat mansion ([METU thesis, İbrahim Şahin House, Tokat](https://etd.lib.metu.edu.tr/upload/12612405/index.pdf)).
- **Roof lookout (*cihannüma*):** on some houses in Edirne ([Meriç 2019, Edirne Kaleiçi after 1903](https://acikerisim.uludag.edu.tr/bitstreams/65ccc3d8-ef3b-4bf9-a57a-61b9a0c8807b/download)) and Afyonkarahisar ([DergiPark, Afyonkarahisar houses](https://dergipark.org.tr/tr/download/article-file/5111396)).
- **Variant outlines:** in Edirne 102 of 214 houses have a basement and two floors ([Akansel 2004, Edirne Kaleiçi houses](https://dergipark.org.tr/tr/download/article-file/216076)). Ula has a blank ground floor and one rectangular bay centred over the hall ([Ayhan 2022, Ula houses](https://dergipark.org.tr/en/download/article-file/2831539)). Antalya has a latticed window over the door ([Çetin Coşkun & Hastemoğlu 2025, Antalya](https://openaccess.iku.edu.tr/bitstreams/fcddaf13-c600-4987-ba5f-313c69ab6fd0/download)).

#### 5. Facade
- **Ground floor:** stone, with timber frame and mud brick above, in Denizli ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)) and Tokat ([METU thesis, İbrahim Şahin House, Tokat](https://etd.lib.metu.edu.tr/upload/12612405/index.pdf)).
- **Plastered skin:** straw and mud plaster 2 to 3 cm thick in Bursa ([DergiPark, Hasanağa house, Bursa](https://dergipark.org.tr/en/download/article-file/3531844)); whitewash or a coarse decorative render in Afyonkarahisar ([DergiPark, Afyonkarahisar houses](https://dergipark.org.tr/tr/download/article-file/5111396)).
- **Boarded skin:** the Edirne variant, on a masonry basement, with lead on mouldings and balcony tops ([Dündar 2024, İlhan Koman house, Edirne](https://acikerisim.comu.edu.tr/bitstreams/3a8ea1a1-eaae-4edc-a469-54470b18e5e5/download)).
- **Windows:** tall sliding sashes (*giyotin*), about 1:2, in Çankırı ([Ministry regional housing book 3](https://webdosya.csb.gov.tr/db/yapiisleri/icerikler/yoresel_m-mar-_konut_k-tab-_3-20220323124832.pdf)).
- **Colours:** saffron-yellow wash with green eaves boards in Denizli ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)); white limewash with a red undercoat showing through in Tokat ([METU thesis, İbrahim Şahin House, Tokat](https://etd.lib.metu.edu.tr/upload/12612405/index.pdf)); mustard yellow in Bursa ([DergiPark, İbrahim Ilıcı house, Bursa](https://dergipark.org.tr/tr/download/article-file/5867003)). Photographs show white walls with dark brown or red-brown timber in Safranbolu ([Commons: Houses in Safranbolu](https://commons.wikimedia.org/wiki/Category:Houses_in_Safranbolu)) and Beypazarı ([Commons: Ottoman houses in Beypazarı](https://commons.wikimedia.org/wiki/Category:Ottoman_houses_in_Beypazar%C4%B1)), and pale cream-grey boards in Edirne today ([Commons: Ilhan Koman house](https://commons.wikimedia.org/wiki/Category:Ilhan_Koman_house)).

**Palette:** lime white, saffron or mustard yellow, rust-red undercoat, green eaves boards, dark brown timber, grey stone, orange-brown tile (washes and trim from the sources, timber from photographs, stone and tile a reading; no paint names are documented).

#### 6. Signature details
- **Struts under the bay:** slanting timbers 20 cm thick and 90 to 110 cm long in Bursa ([DergiPark, İbrahim Ilıcı house, Bursa](https://dergipark.org.tr/tr/download/article-file/5867003)).
- **Boarded eaves (*saçak*):** painted green against the yellow wall in Denizli ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)).
- **Year on the house:** three houses in Afyonkarahisar carry a year or an inscription ([DergiPark, Afyonkarahisar houses](https://dergipark.org.tr/tr/download/article-file/5111396)), and one in Denizli has it on the eaves ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)).
- **Garden wall:** 3 to 4 m high in Amasya ([Asan 2022, Amasya houses](https://acikerisim.fsm.edu.tr/bitstreams/06896bbb-5901-4e8a-9123-7823476c0f32/download)), 4.50 m in Kütahya ([Ebeoğlu 2019, Kütahya Konağı](https://acikerisim.fsm.edu.tr/bitstreams/392419fe-450e-4285-a741-0437c3774e08/download)).

**Street furniture:** Not documented online for this style.

#### 7. Typical proportions
Room and ceiling heights are clear heights.

| Element | Figure | Building |
|---|---|---|
| First-floor level | +2.75 m | Enver Soylu Evi, Denizli, 1923 ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)) |
| Ceilings, ground and upper floor | 2.40 to 2.45 m and 2.90 to 3.01 m | the same; the Gencay house, Taraklı, 1902, has 2.40 to 2.48 m and, in the upper hall, 2.89 m ([Bayrak 2020, Gencay house, Taraklı](https://acikerisim.gtu.edu.tr/bitstreams/e4685ea4-30d7-4410-b2ec-d7a14ba34544/download)) |
| Ground-floor rooms, mansion | about 3.37 to 3.84 m | İbrahim Şahin house, Tokat ([METU thesis, İbrahim Şahin House, Tokat](https://etd.lib.metu.edu.tr/upload/12612405/index.pdf)) |
| Street front | about 15.5 m long, 6.5 m high | Enver Soylu Evi ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)) |
| Windows | 95 to 96 × 170 cm and 80 × 165 cm above, 80 × 140 to 145 cm below (two readings of the thesis) | Enver Soylu Evi ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)) |
| Double door | 114 × 200 cm | Enver Soylu Evi ([Enver Soylu Evi thesis, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)) |
| Outer walls | 20 to 25 cm | Enver Soylu Evi ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)) |
| Posts | every 70 to 75 cm with mud brick, every 20 to 25 cm with stone | Safranbolu ([Ministry of Culture, Safranbolu framing](https://ktb.gov.tr/EN-98776/framework-construction-of-safranbolu-houses.html)) |
| Edirne windows | 80 to 230 cm wide, 180 to 290 cm high | Kaleiçi, average range; the dates of the houses in this article are doubtful ([Akansel 2004, Edirne Kaleiçi houses](https://dergipark.org.tr/tr/download/article-file/216076)) |

**Kit fit:** the small house is lower than the grid: 275 cm for the ground floor, then 300 cm plus an assumed 20 cm floor = 320 cm, together 595 cm against 2 × 350 = 700 cm. The Tokat mansion is taller: at least 340 + 30 = 370 cm, by its ceilings and an assumed floor, and at most 478 − 73 = 405 cm, from sill to sill. Suggested storeys (estimates): 275 and 320 cm, or 400 cm for the mansion. A front of 15.5 m is about four 400 cm bays.

#### 8. Damaged and ruined look
- **Plaster first:** a house in Bursa has cracked and lost plaster, rot, missing mud bricks, sagging floors and missing tiles ([DergiPark, Hasanağa house, Bursa](https://dergipark.org.tr/en/download/article-file/3531844)).
- **What shows underneath:** in Safranbolu, either wide mud-brick panels between posts, or close-set posts with stone between them, mostly unplastered; braces stand only above and below openings ([Ministry of Culture, Safranbolu framing](https://ktb.gov.tr/EN-98776/framework-construction-of-safranbolu-houses.html)). Photographs from Kütahya show the mud-brick panels ([Commons: Ottoman houses in Kütahya](https://commons.wikimedia.org/wiki/Category:Ottoman_houses_in_K%C3%BCtahya)).
- **From the top down:** a house on Marmara island is open at the top, with part of its roof gone, while the lower floors are mostly sound ([Kishalı, Metin Doğantimur house, Marmara](https://geo.hogent.be/marmara/assets/reports/14_en.pdf)).
- **Ruin model:** Hulusi Oral Evi in Denizli, photographed in February 2026: burned out, with charred rafters, broken sashes and a three-sided bay still standing ([Commons: Hulusi Oral Evi](https://commons.wikimedia.org/wiki/Category:Hulusi_Oral_Evi)).

#### 9. Weathering and vegetation
- **Patches:** cement repairs on mud plaster in Bursa ([DergiPark, Hasanağa house, Bursa](https://dergipark.org.tr/en/download/article-file/3531844)), and ochre and patched renders in Afyonkarahisar, as photographs show ([Commons: Houses in Afyonkarahisar](https://commons.wikimedia.org/wiki/Category:Houses_in_Afyonkarahisar)).
- **Later scars:** concrete extensions in Mudurnu ([Mudurnu inventory sheet 47](https://mudurnu.bel.tr/download_file/view/889/182)). No source describes plants.

#### 10. Architects and builders
- **Turkish and Armenian craftsmen:** Rüştü Bey Konağı, Akşehir ([Turkish Museums, Akşehir](https://turkishmuseums.com/museum/detail/2124-konya-aksehir-nasreddin-hodja-museum-of-archaeology-and-ethnography/2124/4)).
- **Greek architects, unnamed:** the İlhan Koman house, Edirne ([Dündar 2024, İlhan Koman house, Edirne](https://acikerisim.comu.edu.tr/bitstreams/3a8ea1a1-eaae-4edc-a469-54470b18e5e5/download)).
- **Apostol, a Greek master:** the older Kütahya Konağı (attribution uncertain) ([Ebeoğlu 2019, Kütahya Konağı](https://acikerisim.fsm.edu.tr/bitstreams/392419fe-450e-4285-a741-0437c3774e08/download)).
- **Others:** unknown.

#### 11. Real examples
- **Enver Soylu Evi, 762. Sokak 37, Denizli**. The kit model: built in 1923 by the family's account, with a stone ground floor and a hall that projects over the street. Registered in 2011, repaired in 2019, and let as a craft workshop ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)).
  - Maps: [Google Maps: 762. Sokak 37, 15 Mayıs Mahallesi, Pamukkale, Denizli, Turkey](https://www.google.com/maps/search/?api=1&query=762.+Sokak+37,+15+May%C4%B1s+Mahallesi,+Pamukkale,+Denizli,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Enver Soylu Evi, 762. Sokak 37, Denizli".
  - Images: [Google Images: Enver Soylu Evi Denizli](https://www.google.com/search?tbm=isch&q=Enver+Soylu+Evi+Denizli)
- **Rüştü Bey Konağı, Ulu Cami Sokak 20, Akşehir**. Built in 1914, with two timber storeys on a basement. A museum since July 2007, marked as closed on the museum page ([Turkish Museums, Akşehir](https://turkishmuseums.com/museum/detail/2124-konya-aksehir-nasreddin-hodja-museum-of-archaeology-and-ethnography/2124/4)). Sage green with cream bands today, as photographs show ([Commons: Akşehir museum](https://commons.wikimedia.org/wiki/Category:Nasrettin_Hoca_Arkeoloji_ve_Etnografya_M%C3%BCzesi)).
  - Maps: [Google Maps: Nasreddin Hoca Arkeoloji ve Etnografya Müzesi, Ulu Cami Sokak 20, Akşehir, Konya, Turkey](https://www.google.com/maps/search/?api=1&query=Nasreddin+Hoca+Arkeoloji+ve+Etnografya+M%C3%BCzesi,+Ulu+Cami+Sokak+20,+Ak%C5%9Fehir,+Konya,+Turkey)
  - Commons: [Commons: Nasrettin Hoca Arkeoloji ve Etnografya Müzesi](https://commons.wikimedia.org/wiki/Category:Nasrettin_Hoca_Arkeoloji_ve_Etnografya_M%C3%BCzesi) (category for the building)
  - Images: [Google Images: Rüştü Bey Konağı Akşehir](https://www.google.com/search?tbm=isch&q=R%C3%BC%C5%9Ft%C3%BC+Bey+Kona%C4%9F%C4%B1+Ak%C5%9Fehir)
- **İlhan Koman house, Maarif Caddesi 20, Edirne**. The boarded Edirne variant, built in 1908 for the Greek doctor Dimsa. Registered in 1976, repaired in 2007, and now the office of the conservation board ([Dündar 2024, İlhan Koman house, Edirne](https://acikerisim.comu.edu.tr/bitstreams/3a8ea1a1-eaae-4edc-a469-54470b18e5e5/download)).
  - Maps: [Google Maps: İlhan Koman Evi, Maarif Caddesi 20, Kaleiçi, Edirne, Turkey](https://www.google.com/maps/search/?api=1&query=%C4%B0lhan+Koman+Evi,+Maarif+Caddesi+20,+Kalei%C3%A7i,+Edirne,+Turkey)
  - Commons: [Commons: Ilhan Koman house](https://commons.wikimedia.org/wiki/Category:Ilhan_Koman_house) (category for the building)
  - Images: [Google Images: İlhan Koman Evi Edirne](https://www.google.com/search?tbm=isch&q=%C4%B0lhan+Koman+Evi+Edirne)
- **House of 1907, Kale Caddesi 20, Afyonkarahisar**. It carries the year 1907 in Latin numerals and has three storeys of timber frame with mud brick. Sound, with an altered entrance door, and not registered ([DergiPark, Afyonkarahisar houses](https://dergipark.org.tr/tr/download/article-file/5111396)).
  - Maps: [Google Maps: Kale Caddesi 20, Akmescit, Afyonkarahisar, Turkey](https://www.google.com/maps/search/?api=1&query=Kale+Caddesi+20,+Akmescit,+Afyonkarahisar,+Turkey)
  - Commons: [Commons: Houses in Afyonkarahisar](https://commons.wikimedia.org/wiki/Category:Houses_in_Afyonkarahisar) (category for the type, not for this building alone)
  - Images: [Google Images: Afyonkarahisar Kale Caddesi tarihi ev](https://www.google.com/search?tbm=isch&q=Afyonkarahisar+Kale+Caddesi+tarihi+ev)
- **Mihran Hanım Konağı, Gazipaşa Caddesi 30, Edirne**. Dated 1905 to 1910, with a base of cut stone and brick, *bağdadi* upper walls and a lookout. Restored from 2010 to 2012 as a hotel ([Meriç 2019, Edirne Kaleiçi after 1903](https://acikerisim.uludag.edu.tr/bitstreams/65ccc3d8-ef3b-4bf9-a57a-61b9a0c8807b/download)).
  - Maps: [Google Maps: Mihran Hanım Konağı, Gazipaşa Caddesi 30, Edirne, Turkey](https://www.google.com/maps/search/?api=1&query=Mihran+Han%C4%B1m+Kona%C4%9F%C4%B1,+Gazipa%C5%9Fa+Caddesi+30,+Edirne,+Turkey)
  - Commons: [Commons: Historic houses in Edirne](https://commons.wikimedia.org/wiki/Category:Historic_houses_in_Edirne) (category for the type, not for this building alone)
  - Images: [Google Images: Mihran Hanım Konağı Edirne](https://www.google.com/search?tbm=isch&q=Mihran+Han%C4%B1m+Kona%C4%9F%C4%B1+Edirne)
- **Aksaray Otel, Ortakapı Caddesi 8, Edirne**. Dated 1905 to 1910: a stone base with timber cladding above, a basement and two floors. In business use ([Meriç 2019, Edirne Kaleiçi after 1903](https://acikerisim.uludag.edu.tr/bitstreams/65ccc3d8-ef3b-4bf9-a57a-61b9a0c8807b/download)).
  - Maps: [Google Maps: Aksaray Otel, Ortakapı Caddesi 8, Edirne, Turkey](https://www.google.com/maps/search/?api=1&query=Aksaray+Otel,+Ortakap%C4%B1+Caddesi+8,+Edirne,+Turkey)
  - Commons: [Commons: Historic houses in Edirne](https://commons.wikimedia.org/wiki/Category:Historic_houses_in_Edirne) (category for the type, not for this building alone)
  - Images: [Google Images: Aksaray Otel Ortakapı Caddesi Edirne](https://www.google.com/search?tbm=isch&q=Aksaray+Otel+Ortakap%C4%B1+Caddesi+Edirne)
- **Rabia Sultan Konağı, Kulekapı Caddesi 20, Edirne**. Dated 1905 to 1910, timber and *bağdadi* on a stone base. Restored in 2009 and lived in ([Meriç 2019, Edirne Kaleiçi after 1903](https://acikerisim.uludag.edu.tr/bitstreams/65ccc3d8-ef3b-4bf9-a57a-61b9a0c8807b/download)).
  - Maps: [Google Maps: Rabia Sultan Konağı, Kulekapı Caddesi 20, Edirne, Turkey](https://www.google.com/maps/search/?api=1&query=Rabia+Sultan+Kona%C4%9F%C4%B1,+Kulekap%C4%B1+Caddesi+20,+Edirne,+Turkey)
  - Commons: [Commons: Historic houses in Edirne](https://commons.wikimedia.org/wiki/Category:Historic_houses_in_Edirne) (category for the type, not for this building alone)
  - Images: [Google Images: Rabia Sultan Konağı Edirne](https://www.google.com/search?tbm=isch&q=Rabia+Sultan+Kona%C4%9F%C4%B1+Edirne)
- **Nüzhet Sürücü house, Kuşpınar Mahallesi, Denizli**. Its eaves carry the year H. 1326, about 1908. It is a public education centre; its structure is not stated in the part of the source that was read ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)).
  - Maps: [Google Maps: Nüzhet Sürücü Evi, Kuşpınar Mahallesi, Pamukkale, Denizli, Turkey](https://www.google.com/maps/search/?api=1&query=N%C3%BCzhet+S%C3%BCr%C3%BCc%C3%BC+Evi,+Ku%C5%9Fp%C4%B1nar+Mahallesi,+Pamukkale,+Denizli,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Nüzhet Sürücü house, Kuşpınar Mahallesi, Denizli".
  - Images: [Google Images: Nüzhet Sürücü Evi Denizli](https://www.google.com/search?tbm=isch&q=N%C3%BCzhet+S%C3%BCr%C3%BCc%C3%BC+Evi+Denizli)
- **Gencay house, Santral Sokak, Taraklı**. Stand-in, 1902. A measured house with almost the same room heights as the kit model, studied for restoration in 2020 ([Bayrak 2020, Gencay house, Taraklı](https://acikerisim.gtu.edu.tr/bitstreams/e4685ea4-30d7-4410-b2ec-d7a14ba34544/download)).
  - Maps: [Google Maps: Santral Sokak, Taraklı, Sakarya, Turkey](https://www.google.com/maps/search/?api=1&query=Santral+Sokak,+Tarakl%C4%B1,+Sakarya,+Turkey)
  - Commons: [Commons: Taraklı](https://commons.wikimedia.org/wiki/Category:Tarakl%C4%B1) (category for the whole town)
  - Images: [Google Images: Gencay evi Taraklı](https://www.google.com/search?tbm=isch&q=Gencay+evi+Tarakl%C4%B1)
- **İbrahim Şahin house, Beyhamam Sokak 41, Tokat**. Stand-in, undated. The measured mansion for the large size, surveyed for restoration in 2010 ([METU thesis, İbrahim Şahin House, Tokat](https://etd.lib.metu.edu.tr/upload/12612405/index.pdf)).
  - Maps: [Google Maps: Beyhamam Sokak 41, Soğukpınar, Tokat, Turkey](https://www.google.com/maps/search/?api=1&query=Beyhamam+Sokak+41,+So%C4%9Fukp%C4%B1nar,+Tokat,+Turkey)
  - Commons: [Commons: Historic houses in Tokat](https://commons.wikimedia.org/wiki/Category:Historic_houses_in_Tokat) (category for the type, not for this building alone)
  - Images: [Google Images: İbrahim Şahin evi Tokat](https://www.google.com/search?tbm=isch&q=%C4%B0brahim+%C5%9Eahin+evi+Tokat)

#### 12. Nano Banana 3 prompt
> A timber-frame town house on a street corner in the 15 Mayıs quarter of Denizli in 1925, with a smaller neighbour. Draw a low stone ground floor with short windows and a double door; a taller plastered upper floor whose hall projects over the street; saffron-yellow limewash; tall timber windows, about half as wide as they are high; a three-sided bay on the neighbour; eaves about 50 cm deep with green-painted boards; a low gabled roof of round orange-brown tiles; a year plate left blank on the eaves; on the neighbour, one patch of lost plaster that shows posts, braces and mud brick. Leave out concrete extensions, iron doors, plastic windows and later storeys. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Özderya, FSM University thesis, 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download): the kit model of 1923, with heights, windows, walls, eaves, colours; the Nüzhet Sürücü house.
- [METU thesis, İbrahim Şahin House, Tokat](https://etd.lib.metu.edu.tr/upload/12612405/index.pdf): the measured mansion.
- [Meriç, Bursa Uludağ University thesis, 2019, Edirne Kaleiçi after 1903](https://acikerisim.uludag.edu.tr/bitstreams/65ccc3d8-ef3b-4bf9-a57a-61b9a0c8807b/download): grid, dated houses, addresses.
- [Meriç, 2019, thesis record](https://acikerisim.uludag.edu.tr/items/b1cad51b-1cdd-4df9-9811-91daada5c8c1/full): inhabitants of the quarter.
- [Akansel, 2004, Edirne Kaleiçi houses](https://dergipark.org.tr/tr/download/article-file/216076): houses with basement and two floors, window sizes.
- [Dündar, 2024, İlhan Koman house, Edirne](https://acikerisim.comu.edu.tr/bitstreams/3a8ea1a1-eaae-4edc-a469-54470b18e5e5/download): the boarded variant of 1908.
- [DergiPark article, traditional houses of Afyonkarahisar](https://dergipark.org.tr/tr/download/article-file/5111396): the house of 1907, roofs, renders, damage.
- [Ministry of Culture, framework construction of Safranbolu houses](https://ktb.gov.tr/EN-98776/framework-construction-of-safranbolu-houses.html): post spacing and fillings.
- [Bayrak, 2020, Gencay house, Taraklı](https://acikerisim.gtu.edu.tr/bitstreams/e4685ea4-30d7-4410-b2ec-d7a14ba34544/download): room heights for comparison.
- [DergiPark article, a house in Hasanağa, Bursa](https://dergipark.org.tr/en/download/article-file/3531844): plaster and decay.
- [DergiPark article, İbrahim Ilıcı house, Bursa](https://dergipark.org.tr/tr/download/article-file/5867003): roof levels, struts, colour.
- [Kishalı, Metin Doğantimur house, Marmara island](https://geo.hogent.be/marmara/assets/reports/14_en.pdf): how a house opens from the top.
- [Aktaş, University College London, overview of *hımış*](https://discovery-pp.ucl.ac.uk/id/eprint/1536404/1/accepted_manuscript_AKTAS.pdf): terms.
- [Özkut, 2013, Odunpazarı](https://dergipark.org.tr/tr/download/article-file/1358238): storeys and areas.
- [Dikmen and Toruk, 2015, Göynük houses](https://dergipark.org.tr/en/download/article-file/711546): period.
- [Doğan Tavas, METU thesis, 2021, Tirilye](https://open.metu.edu.tr/bitstream/handle/11511/95222/10390010.pdf): counts by structure.
- [Çetin Coşkun and Hastemoğlu, 2025, Antalya](https://openaccess.iku.edu.tr/bitstreams/fcddaf13-c600-4987-ba5f-313c69ab6fd0/download): the Antalya variant.
- [Ayhan, 2022, Ula houses, Muğla](https://dergipark.org.tr/en/download/article-file/2831539): the Muğla variant.
- [Mudurnu municipality, inventory sheet 47](https://mudurnu.bel.tr/download_file/view/889/182): bay window and extensions.
- [Ebeoğlu, FSM University thesis, 2019, Kütahya Konağı](https://acikerisim.fsm.edu.tr/bitstreams/392419fe-450e-4285-a741-0437c3774e08/download): garden wall, builder.
- [Asan, FSM University thesis, 2022, Amasya houses](https://acikerisim.fsm.edu.tr/bitstreams/06896bbb-5901-4e8a-9123-7823476c0f32/download): garden walls.
- [Ministry of Environment, regional housing book 3](https://webdosya.csb.gov.tr/db/yapiisleri/icerikler/yoresel_m-mar-_konut_k-tab-_3-20220323124832.pdf): window ratio.
- [Turkish Museums, Akşehir](https://turkishmuseums.com/museum/detail/2124-konya-aksehir-nasreddin-hodja-museum-of-archaeology-and-ethnography/2124/4): Rüştü Bey Konağı.
- [Wikimedia Commons, Houses in Safranbolu](https://commons.wikimedia.org/wiki/Category:Houses_in_Safranbolu): colours.
- [Wikimedia Commons, Ottoman houses in Beypazarı](https://commons.wikimedia.org/wiki/Category:Ottoman_houses_in_Beypazar%C4%B1): colours.
- [Wikimedia Commons, Ilhan Koman house](https://commons.wikimedia.org/wiki/Category:Ilhan_Koman_house): colours today.
- [Wikimedia Commons, museum in Akşehir](https://commons.wikimedia.org/wiki/Category:Nasrettin_Hoca_Arkeoloji_ve_Etnografya_M%C3%BCzesi): colours today.
- [Wikimedia Commons, Houses in Afyonkarahisar](https://commons.wikimedia.org/wiki/Category:Houses_in_Afyonkarahisar): patched renders.
- [Wikimedia Commons, Ottoman houses in Kütahya](https://commons.wikimedia.org/wiki/Category:Ottoman_houses_in_K%C3%BCtahya): open wall panels.
- [Wikimedia Commons, Hulusi Oral Evi](https://commons.wikimedia.org/wiki/Category:Hulusi_Oral_Evi): the ruin model.

#### 14. Confidence
**Confidence: High.** Form, frame, sizes and dates are solid, with eight dated houses in four towns, one of them measured and one with its structure not stated. Projection depths come from an undated house, the Antalya and Muğla variants are thin, and street furniture is missing.

### TR-12 · Black Sea timber-cell house with granary (*göz dolma ev*)

**Category:** Regional or vernacular
**At a glance:** A dark timber grid with a grey-green stone in every small cell, standing on a tall stone base on a steep slope, under a low roof with very wide eaves and beside a granary on posts.

#### 1. Name and local term

- **Main term.** *Göz dolma* ("filled eye") is a lattice of dark timber with a local stone in every cell, which gives a speckled wall ([Demirrenk 2017, Aydın thesis: İkizdere](https://acikerisim.aydin.edu.tr/bitstream/11547/2366/1/509468.pdf)). An ITU thesis writes *gözdolgu* ([Cengiz 2015, ITU: Köseoğlu Osman Cengiz House](https://polen.itu.edu.tr/items/c02436b2-7bb1-4811-9a13-1997f9d57396)).
- **Sister walls.** *Muskalı dolma* has triangular cells filled with small or broken stone, and *çantı* is the log wall ([Demirrenk 2017, Aydın thesis: İkizdere](https://acikerisim.aydin.edu.tr/bitstream/11547/2366/1/509468.pdf)).
- **Granary.** *Serender* or *serander* is the store on posts ([Al Şensoy and Kukoğlu 2020: serenders](https://dergipark.org.tr/tr/download/article-file/1165304)).

Style, not building type: the bare stone-filled grid is a way of building and decorating a wall, and it covers farmhouses, mansions and guest houses.

#### 2. Regions and period

- **Where.** Rize: Fındıklı ([Saatçı Köroğlu and Görgülü 2025: Fındıklı mansions](https://dergipark.org.tr/en/download/article-file/4384320)), Çamlıhemşin and Hemşin ([Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/)), İkizdere ([Demirrenk and Erarslan 2018: İkizdere houses](https://dergipark.org.tr/en/download/article-file/651186)). Also Artvin, and Sürmene and Araklı in Trabzon ([Başkan 2008: Eastern Black Sea houses](https://dergipark.org.tr/en/download/article-file/670776)).
- **When.** A type that went on, not a fashion of these years: two examples in field 11 date from 1905 to 1935, the other dated ones from 1895 to 1902. The Aydınoğlu Mansion, estimated to be from soon after the Russian occupation of 1916 to 1918 ([Saatçı Köroğlu and Görgülü 2025: Fındıklı mansions](https://dergipark.org.tr/en/download/article-file/4384320)), suggests that it outlived the war.
- **Money.** The big mansions of Çamlıhemşin were paid for with money earned in Tsarist Russia ([Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/)). Our estimate: their boom ended with the First World War.

#### 3. Building types

- **Farmhouse.** Two or three storeys ([Demirrenk and Erarslan 2018: İkizdere houses](https://dergipark.org.tr/en/download/article-file/651186)), with animals or stores below ([Ministry guide: Rize local architecture](https://webdosya.csb.gov.tr/db/destek/icerikler/r-ze_yoresel-20191127140832.pdf)).
- **Mansion (*konak*).** About 70 in Çamlıhemşin according to some sources ([Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/)).
- **Granary and hay barn (*merek*).** Both stand beside the house ([Ministry guide: Rize local architecture](https://webdosya.csb.gov.tr/db/destek/icerikler/r-ze_yoresel-20191127140832.pdf)).

#### 4. Silhouette and roof

- **On the slope.** The back is dug into the hill, the front looks at the view and the entrance is at the side ([Ministry guide: Rize local architecture](https://webdosya.csb.gov.tr/db/destek/icerikler/r-ze_yoresel-20191127140832.pdf)).
- **Roof shapes.** Gabled (*semer*), hipped, or hipped at one end and gabled at the other ([Pınar 2018: structural details, Pazar](https://dergipark.org.tr/tr/download/article-file/553944)).
- **Pitch.** About 1/3 ([Eskiçırak 2009, ITU thesis: Eastern Black Sea houses](https://polen.itu.edu.tr/bitstream/11527/8204/1/9413.pdf)). Our estimate, reading it as rise to run: 18 degrees. Read as rise to full span it would be 34 degrees, which suits a low roof less well.
- **Eaves.** Very deep: 150 to 250 cm in one study ([Eskiçırak 2009, ITU thesis: Eastern Black Sea houses](https://polen.itu.edu.tr/bitstream/11527/8204/1/9413.pdf)), 80 to 180 cm in another ([Pınar 2018: structural details, Pazar](https://dergipark.org.tr/tr/download/article-file/553944)).
- **Covering.** Tile, wooden shingle or zinc sheet ([Eskiçırak 2009, ITU thesis: Eastern Black Sea houses](https://polen.itu.edu.tr/bitstream/11527/8204/1/9413.pdf)). Older roofs had split-pine shingles (*hartama*) ([Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/)); in Artvin sheet metal came later ([Başkan 2008: Eastern Black Sea houses](https://dergipark.org.tr/en/download/article-file/670776)).
- **Chimney.** At least 75 cm above the roof plane and 50 cm above the ridge ([Eskiçırak 2009, ITU thesis: Eastern Black Sea houses](https://polen.itu.edu.tr/bitstream/11527/8204/1/9413.pdf)).

#### 5. Facade

- **Stone below, timber above.** Photographs show a stone corner or lower floor and upper floors of small dark frames filled with stone ([Commons: Houses in Rize Province](https://commons.wikimedia.org/wiki/Category:Houses_in_Rize_Province)).
- **The cell wall.** Stream stones sit in white lime mortar ([Cengiz 2015, ITU: Köseoğlu Osman Cengiz House](https://polen.itu.edu.tr/items/c02436b2-7bb1-4811-9a13-1997f9d57396)), and the wall is often left bare for its pattern ([Başkan 2008: Eastern Black Sea houses](https://dergipark.org.tr/en/download/article-file/670776)).
- **Windows.** They are cut out of the grid, three cells wide and five to six high ([Eskiçırak 2009, ITU thesis: Eastern Black Sea houses](https://polen.itu.edu.tr/bitstream/11527/8204/1/9413.pdf)). Ortan and Yolkıyı have sash windows (*giyotin pencere*) with iron grilles ([Pamukçu and Güler 2022: Ortan and Yolkıyı](https://tasarimkuram.com/index.php/dtj/article/download/338/326/682)).
- **Doors.** In Gültepe a double house door stands beside a low barn door on the same front ([Dinçer and Kılıçaslan 2024: Gültepe house entrances](https://dergipark.org.tr/en/download/article-file/3462873)).
- **Coast variant.** Plastered masonry, mostly white, sometimes indigo blue, rose or oxide yellow ([Ministry guide: Rize local architecture](https://webdosya.csb.gov.tr/db/destek/icerikler/r-ze_yoresel-20191127140832.pdf)).

**Palette:** dark chestnut timber and white mortar ([Cengiz 2015, ITU: Köseoğlu Osman Cengiz House](https://polen.itu.edu.tr/items/c02436b2-7bb1-4811-9a13-1997f9d57396)), grey and green stones ([Eskiçırak 2009, ITU thesis: Eastern Black Sea houses](https://polen.itu.edu.tr/bitstream/11527/8204/1/9413.pdf)), terracotta tiles (reading of the sources; the dark frames also from photographs).

#### 6. Signature details

- **The tight grid.** The small posts stand 20 to 30 cm apart here, against 45 to 70 cm in Safranbolu ([Erman 2000, METU JFA: timber frames](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/57-76.pdf)); a second study says 15 to 30 cm ([Başkan 2008: Eastern Black Sea houses](https://dergipark.org.tr/en/download/article-file/670776)).
- **Granary with discs.** Round wooden discs on the posts stop rodents ([Ministry guide: Rize local architecture](https://webdosya.csb.gov.tr/db/destek/icerikler/r-ze_yoresel-20191127140832.pdf)). Photographs show a small box of carved dark boards with lattice ([Commons: Serender, Rize](https://commons.wikimedia.org/wiki/Category:Serender,_Rize)).
- **Entrance stair.** A curved stone "baroque" stair at the Şevki Hacaloğlu house ([Eskiçırak 2009, ITU thesis: Eastern Black Sea houses](https://polen.itu.edu.tr/bitstream/11527/8204/1/9413.pdf)); outside stone stairs of 13 to 14 steps in Ortan and Yolkıyı ([Pamukçu and Güler 2022: Ortan and Yolkıyı](https://tasarimkuram.com/index.php/dtj/article/download/338/326/682)).

**Street furniture:** no streets in Ortan and Yolkıyı, only paths one or two people wide ([Pamukçu and Güler 2022: Ortan and Yolkıyı](https://tasarimkuram.com/index.php/dtj/article/download/338/326/682)); a cut-stone garden fountain at Hunhanoğlu Mansion, Çamlıhemşin ([Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/)). Lamps and signs are not documented online.

#### 7. Typical proportions

| Element | Figure | Where |
| --- | --- | --- |
| Cell | 17/22 or 20/25 cm; about 30 cm in a second study | general ([Eskiçırak 2009](https://polen.itu.edu.tr/bitstream/11527/8204/1/9413.pdf)); Pazar ([Pınar 2018](https://dergipark.org.tr/tr/download/article-file/553944)) |
| Small posts | 5 × 10 cm; 10 × 10 cm in a second study | general ([Başkan 2008](https://dergipark.org.tr/en/download/article-file/670776)); Pazar ([Pınar 2018](https://dergipark.org.tr/tr/download/article-file/553944)) |
| Corner posts | 15 × 15 cm | Pazar ([Pınar 2018](https://dergipark.org.tr/tr/download/article-file/553944)) |
| Timber wall | 10 cm, or 15 cm with two or three storeys | general ([Eskiçırak 2009](https://polen.itu.edu.tr/bitstream/11527/8204/1/9413.pdf)) |
| Stone base | about 50 cm thick; 2 to 2.5 m high | general; Şevki Hacaloğlu house ([Eskiçırak 2009](https://polen.itu.edu.tr/bitstream/11527/8204/1/9413.pdf)) |
| Upper-floor overhang | about 1 m | Ortan and Yolkıyı ([Pamukçu and Güler 2022](https://tasarimkuram.com/index.php/dtj/article/download/338/326/682)) |
| Main door, guest door | 135 × 235 cm, 110 × 220 cm | Haşim Ağa Mansion ([Dinçer and Kılıçaslan 2024](https://dergipark.org.tr/en/download/article-file/3462873)) |
| Barn door | 80 × 170 cm | Gültepe ([Dinçer and Kılıçaslan 2024](https://dergipark.org.tr/en/download/article-file/3462873)) |
| Granary | raised 150 to 200 cm on 4, 6 to 8 or 10 to 12 posts; discs 40 to 60 cm wide; eaves 50 to 90 cm | Sürmene, Tonya, Araklı ([Al Şensoy and Kukoğlu 2020](https://dergipark.org.tr/tr/download/article-file/1165304)) |

- **Window size.** Not measured online. Estimate with 20 × 25 cm cells and 5 cm timbers: 3 × 20 + 2 × 5 = 70 cm wide, 5 × 25 + 4 × 5 = 145 cm high.

**Kit fit:** storey heights and bay widths are not documented online. Estimate: a 235 cm door under a 15 cm top plate needs at least 250 cm, so a 300 cm timber storey on a 250 cm stone storey fits better than two of 350 cm (550 against 700 cm). At 25 cm centres a 400 cm bay holds 16 cells. Set a 15 cm timber panel flush with the outer face of the 40 cm wall.

#### 8. Damaged and ruined look

- **What fails first.** At the Cengiz house rot and fungus sit mainly on the north side, and mortar is lost in places ([Cengiz 2015, ITU: Köseoğlu Osman Cengiz House](https://polen.itu.edu.tr/items/c02436b2-7bb1-4811-9a13-1997f9d57396)).
- **What shows (estimate from the wall sections).** Stones drop out of single cells and daylight shows through the grid; heavy corner posts and stone base stay.
- **Ruin model.** Tarakçıoğlu Mansion at the top of Makrevis, Çamlıhemşin: parts are lost and its guest house is badly decayed ([Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/)).

#### 9. Weathering and vegetation

- **Timber.** Chestnut is the main wood ([Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/)); the frames look dark today in photographs ([Commons: Houses in Rize Province](https://commons.wikimedia.org/wiki/Category:Houses_in_Rize_Province)).
- **Setting.** Many mansions stand near the top of the hill above their own fields ([Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/)). Tea gardens surround the Cengiz house in the study of 2015 ([Cengiz 2015, ITU: Köseoğlu Osman Cengiz House](https://polen.itu.edu.tr/items/c02436b2-7bb1-4811-9a13-1997f9d57396)); our sources do not prove them for the period.

#### 10. Architects and builders

- **No architects are named.** Owners are: Kasım and Yunus Firiloğlu for the Firiloğlu Mansion, Hurşit Ağa for Tarakçıoğlu ([Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/)).
- **Masons.** They are said to have come from Russia and the Caucasus, or from the district ([Pamukçu and Güler 2022: Ortan and Yolkıyı](https://tasarimkuram.com/index.php/dtj/article/download/338/326/682)).

#### 11. Real examples

- **Aydınoğlu Mansion, Merkez Mahallesi, Fındıklı**. The latest house of the type that was found, estimated to be from soon after 1916 to 1918. Restored in 2013 to 2015, now a municipal guest house ([Saatçı Köroğlu and Görgülü 2025: Fındıklı mansions](https://dergipark.org.tr/en/download/article-file/4384320)).
  - Maps: [Google Maps: Aydınoğlu Konağı, Merkez Mahallesi, Fındıklı, Rize, Turkey](https://www.google.com/maps/search/?api=1&query=Ayd%C4%B1no%C4%9Flu+Kona%C4%9F%C4%B1,+Merkez+Mahallesi,+F%C4%B1nd%C4%B1kl%C4%B1,+Rize,+Turkey)
  - Commons: [Commons: Houses in Rize Province](https://commons.wikimedia.org/wiki/Category:Houses_in_Rize_Province) (category for the type, not for this building alone)
  - Images: [Google Images: Aydınoğlu Konağı Fındıklı](https://www.google.com/search?tbm=isch&q=Ayd%C4%B1no%C4%9Flu+Kona%C4%9F%C4%B1+F%C4%B1nd%C4%B1kl%C4%B1)
- **Apali Aliağa Mansion, Bahar Mahallesi, Hemşin**. The year 1324 over the fireplace is 1906 or 1907 in the Islamic calendar, about two years later if it is a Rumi year. A basement and two floors to the front, one storey at the back ([Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/)).
  - Maps: [Google Maps: Apali Aliağa Konağı, Bahar Mahallesi, Hemşin, Rize, Turkey](https://www.google.com/maps/search/?api=1&query=Apali+Alia%C4%9Fa+Kona%C4%9F%C4%B1,+Bahar+Mahallesi,+Hem%C5%9Fin,+Rize,+Turkey)
  - Commons: [Commons: Houses in Rize Province](https://commons.wikimedia.org/wiki/Category:Houses_in_Rize_Province) (category for the type, not for this building alone)
  - Images: [Google Images: Apali Aliağa Konağı Hemşin](https://www.google.com/search?tbm=isch&q=Apali+Alia%C4%9Fa+Kona%C4%9F%C4%B1+Hem%C5%9Fin)
- **Firiloğlu Mansion, Aşağıçamlıca, Çamlıhemşin**. Stand-in, 1901 or 1902 (Islamic year 1319). A basement and two floors, with pink, blue, dark red and green walls inside ([Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/)).
  - Maps: [Google Maps: Firiloğlu Konağı, Aşağıçamlıca, Çamlıhemşin, Rize, Turkey](https://www.google.com/maps/search/?api=1&query=Firilo%C4%9Flu+Kona%C4%9F%C4%B1,+A%C5%9Fa%C4%9F%C4%B1%C3%A7aml%C4%B1ca,+%C3%87aml%C4%B1hem%C5%9Fin,+Rize,+Turkey)
  - Commons: [Commons: Houses in Rize Province](https://commons.wikimedia.org/wiki/Category:Houses_in_Rize_Province) (category for the type, not for this building alone)
  - Images: [Google Images: Firiloğlu Konağı Çamlıhemşin](https://www.google.com/search?tbm=isch&q=Firilo%C4%9Flu+Kona%C4%9F%C4%B1+%C3%87aml%C4%B1hem%C5%9Fin)
- **Recep Ağa's mansion, Konaklar Mahallesi, Çamlıhemşin**. Stand-in, late 1890s to 1902. The largest one described: five floors and over 30 rooms ([Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/)).
  - Maps: [Google Maps: Recep Ağa Konağı, Konaklar Mahallesi, Çamlıhemşin, Rize, Turkey](https://www.google.com/maps/search/?api=1&query=Recep+A%C4%9Fa+Kona%C4%9F%C4%B1,+Konaklar+Mahallesi,+%C3%87aml%C4%B1hem%C5%9Fin,+Rize,+Turkey)
  - Commons: [Commons: Houses in Rize Province](https://commons.wikimedia.org/wiki/Category:Houses_in_Rize_Province) (category for the type, not for this building alone)
  - Images: [Google Images: Recep Ağa Konağı Çamlıhemşin](https://www.google.com/search?tbm=isch&q=Recep+A%C4%9Fa+Kona%C4%9F%C4%B1+%C3%87aml%C4%B1hem%C5%9Fin)
- **Erdal Taşkan house, Artvin**. Stand-in, 1901. Described as eclectic ([Başkan 2008: Eastern Black Sea houses](https://dergipark.org.tr/en/download/article-file/670776)). Artvin houses in photographs are a taller cousin: three storeys, grey weathered plaster, a wide front gable ([Commons: Houses in Artvin](https://commons.wikimedia.org/wiki/Category:Houses_in_Artvin)).
  - Maps: [Google Maps: Erdal Taşkan Evi, Artvin, Turkey](https://www.google.com/maps/search/?api=1&query=Erdal+Ta%C5%9Fkan+Evi,+Artvin,+Turkey)
  - Commons: [Commons: Houses in Artvin](https://commons.wikimedia.org/wiki/Category:Houses_in_Artvin) (category for the type, not for this building alone)
  - Images: [Google Images: Erdal Taşkan Evi Artvin](https://www.google.com/search?tbm=isch&q=Erdal+Ta%C5%9Fkan+Evi+Artvin)
- **Haşim Ağa Mansion, Gültepe, Sürmene**. Stand-in, 1895. Two levels under 100 cm eaves, with measured doors; restored in 2003 to 2004, doors changed ([Dinçer and Kılıçaslan 2024: Gültepe house entrances](https://dergipark.org.tr/en/download/article-file/3462873)).
  - Maps: [Google Maps: Haşim Ağa Konağı, Gültepe, Sürmene, Trabzon, Turkey](https://www.google.com/maps/search/?api=1&query=Ha%C5%9Fim+A%C4%9Fa+Kona%C4%9F%C4%B1,+G%C3%BCltepe,+S%C3%BCrmene,+Trabzon,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Haşim Ağa Mansion, Gültepe, Sürmene".
  - Images: [Google Images: Haşim Ağa Konağı Sürmene](https://www.google.com/search?tbm=isch&q=Ha%C5%9Fim+A%C4%9Fa+Kona%C4%9F%C4%B1+S%C3%BCrmene)
- **Köseoğlu Osman Cengiz house, Hara, Fındıklı**. Stand-in, undated. Cell walls and its own granary; lived in in 2015 ([Cengiz 2015, ITU: Köseoğlu Osman Cengiz House](https://polen.itu.edu.tr/items/c02436b2-7bb1-4811-9a13-1997f9d57396)).
  - Maps: [Google Maps: Hara, Fındıklı, Rize, Turkey](https://www.google.com/maps/search/?api=1&query=Hara,+F%C4%B1nd%C4%B1kl%C4%B1,+Rize,+Turkey)
  - Commons: [Commons: Houses in Rize Province](https://commons.wikimedia.org/wiki/Category:Houses_in_Rize_Province) (category for the type, not for this building alone)
  - Images: [Google Images: Köseoğlu Osman Cengiz Evi Fındıklı](https://www.google.com/search?tbm=isch&q=K%C3%B6seo%C4%9Flu+Osman+Cengiz+Evi+F%C4%B1nd%C4%B1kl%C4%B1)
- **Şevki Hacaloğlu house, Çağlayan, Fındıklı**. Stand-in, undated. The kit model: cell walls on all four sides, one living floor and a high open attic on the stone base ([Eskiçırak 2009, ITU thesis: Eastern Black Sea houses](https://polen.itu.edu.tr/bitstream/11527/8204/1/9413.pdf)).
  - Maps: [Google Maps: Hacaloğlu Konağı, Çağlayan, Fındıklı, Rize, Turkey](https://www.google.com/maps/search/?api=1&query=Hacalo%C4%9Flu+Kona%C4%9F%C4%B1,+%C3%87a%C4%9Flayan,+F%C4%B1nd%C4%B1kl%C4%B1,+Rize,+Turkey)
  - Commons: [Commons: Houses in Rize Province](https://commons.wikimedia.org/wiki/Category:Houses_in_Rize_Province) (category for the type, not for this building alone) · [Commons: Serender, Rize](https://commons.wikimedia.org/wiki/Category:Serender,_Rize) (category for the type, not for this building alone)
  - Images: [Google Images: Hacaloğlu Konağı Çağlayan Fındıklı](https://www.google.com/search?tbm=isch&q=Hacalo%C4%9Flu+Kona%C4%9F%C4%B1+%C3%87a%C4%9Flayan+F%C4%B1nd%C4%B1kl%C4%B1)

#### 12. Nano Banana 3 prompt

> A timber-cell farmhouse and its granary on a steep green hillside at Çağlayan, Fındıklı, on the eastern Black Sea coast of Turkey, in 1920. Draw a tall stone base dug into the slope at the back; one timber living floor above it; walls of a tight grid of dark chestnut timbers with a grey or green stone in white mortar in every small cell; heavy square corner posts; narrow upright windows three cells wide and five high; a high open attic; a curved stone stair to a double wooden door; a low terracotta tiled roof with very wide eaves and one chimney; a small granary of dark boards on posts with round wooden discs; a narrow footpath. Leave out paved streets, cars, plastic windows and concrete additions. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources

- [Eskiçırak 2009, ITU thesis: Eastern Black Sea houses](https://polen.itu.edu.tr/bitstream/11527/8204/1/9413.pdf): cells, window rule, pitch, eaves, walls, the Şevki Hacaloğlu house.
- [Cengiz 2015, ITU: Köseoğlu Osman Cengiz House](https://polen.itu.edu.tr/items/c02436b2-7bb1-4811-9a13-1997f9d57396): materials, granary, decay (record page).
- [Demirrenk 2017, Aydın thesis: İkizdere](https://acikerisim.aydin.edu.tr/bitstream/11547/2366/1/509468.pdf): names of the wall types.
- [Pınar 2018: structural details, Pazar](https://dergipark.org.tr/tr/download/article-file/553944): roof shapes, eaves, posts.
- [Başkan 2008: Eastern Black Sea houses](https://dergipark.org.tr/en/download/article-file/670776): post sections, regions, the Artvin house.
- [Dinçer and Kılıçaslan 2024: Gültepe house entrances](https://dergipark.org.tr/en/download/article-file/3462873): door sizes, Haşim Ağa Mansion.
- [Al Şensoy and Kukoğlu 2020: serenders](https://dergipark.org.tr/tr/download/article-file/1165304): all granary sizes.
- [Pamukçu and Güler 2022: Ortan and Yolkıyı](https://tasarimkuram.com/index.php/dtj/article/download/338/326/682): overhang, sash windows, stairs, paths.
- [Saatçı Köroğlu and Görgülü 2025: Fındıklı mansions](https://dergipark.org.tr/en/download/article-file/4384320): Aydınoğlu Mansion.
- [Erman 2000, METU JFA: timber frames](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/57-76.pdf): post spacing by region.
- [Demirrenk and Erarslan 2018: İkizdere houses](https://dergipark.org.tr/en/download/article-file/651186): storeys.
- [Ministry guide: Rize local architecture](https://webdosya.csb.gov.tr/db/destek/icerikler/r-ze_yoresel-20191127140832.pdf): siting, plaster colours, granary.
- [Öymen Gür, Argonotlar: Çamlıhemşin mansions](https://argonotlar.com/camlihemsin-konaklari/): named mansions with years and storeys.
- [Commons: Houses in Rize Province](https://commons.wikimedia.org/wiki/Category:Houses_in_Rize_Province): look of the walls today.
- [Commons: Serender, Rize](https://commons.wikimedia.org/wiki/Category:Serender,_Rize): look of a granary.
- [Commons: Houses in Artvin](https://commons.wikimedia.org/wiki/Category:Houses_in_Artvin): the taller Artvin house.

#### 14. Confidence

**Confidence: Medium.** The wall, the eaves, the doors and the granary are well measured. Dates are thin (two examples from the period), and storey height, window size and roof angle are estimates.

### TR-13 · Mardin and Midyat carved limestone house, with Gaziantep and Urfa as the flat-land variant (*Mardin evi, taş konak*)

**Category:** Regional or vernacular
**At a glance:** A staircase of flat-roofed boxes in honey-coloured limestone, each floor set back behind a terrace, blank to the lane and richly carved on the terrace side.

#### 1. Name and local term

*Mardin evi* means Mardin house, *taş konak* stone mansion. The stone is a yellow limestone (*sarı kalker*) ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)). Gaziantep and Urfa have a related house on level ground, the flat-land variant here.

Style, not building type: one way of vaulting and carving limestone, used for houses, mansions, schools, barracks and a patriarchate ([Kutlu & Şimşek 2024, Lole](https://dergipark.org.tr/en/download/article-file/3812324)).

#### 2. Regions and period

- **Midyat.** Most of the 119 houses studied date from the early and middle 20th century, so the type was still being built in the period ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)).
- **Mardin.** A newer, neoclassical front appears about 1894–96 and is well established by 1907–11 ([Pençe 2024, Mardin fronts](https://www.az.itu.edu.tr/jfa/article/download/817/701/14293)). The latest house found with a name and a year is of 1911.
- **Savur, Gaziantep, Urfa.** The same family of houses, but none was found with a year inside 1905 to 1935.

#### 3. Building types

- **House and mansion.** In Savur most houses have two storeys, mansions three or four ([Halifeoğlu & Dalkılıç 2006, Savur](https://dergipark.org.tr/en/download/article-file/202812)).
- **School.** Mardin's secondary school of 1900 ([Kutlu & Şimşek 2024, Lole](https://dergipark.org.tr/en/download/article-file/3812324)).
- **Flat-land courtyard house.** Two or three storeys round a paved court (*hayat*) with a pool in Gaziantep ([Kaleoğlu Kanalıcı 2012, Gaziantep](https://docs.neu.edu.tr/library/6297508151.pdf)).

#### 4. Silhouette and roof

- **Flat roofs.** They lie on stone barrel, cross or mirror vaults ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170); [Bekleyen et al. 2014, Mardin](https://dergipark.org.tr/en/download/article-file/200982)).
- **Steps.** The clearest model is the Midyat Environment and Culture House (*Midyat Çevre Kültür Evi*): a ground floor and three upper storeys, each smaller and further back than the one below, on a hill ([Columbia University, Midyat](https://mcid.mcah.columbia.edu/node/87340)). Photographs show the same terraces at the Midyat guest house, with a small arcaded top floor ([Commons: Midyat Guest House](https://commons.wikimedia.org/wiki/Category:Midyat_Guest_House,_Midyat); [Commons: Old town scenes, Midyat](https://commons.wikimedia.org/wiki/Category:Old_town_scenes,_Midyat_town)).
- **Parapet, not eaves.** The roof edge is a stone parapet 70 to 90 cm high, with slots of about 50 × 70 cm for pushing off snow ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)).
- **Storeys.** Two to four in the Mardin mansions of the Lole group ([Kutlu & Şimşek 2024, Lole](https://dergipark.org.tr/en/download/article-file/3812324)).
- **Flat-land outline.** Flat earth or stone roofs in Gaziantep ([Kaleoğlu Kanalıcı 2012, Gaziantep](https://docs.neu.edu.tr/library/6297508151.pdf)); in the ministry's type house for Urfa two storeys, about 7.5 m high in all, under vaulted earth roofs ([Ministry booklet, Urfa](https://webdosya.csb.gov.tr/db/destek/icerikler/sanl-urfa_yoresel-20191127140851.pdf)).

#### 5. Facade

- **Two faces.** Mostly tall blank walls to the lane, with decorated windows only upstairs. Arches, arcades and carving face the court or terrace ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)).
- **Walls.** Dressed ashlar in front, coarser stone at the sides and back, no plaster ([Bekleyen et al. 2014, Mardin](https://dergipark.org.tr/en/download/article-file/200982)).
- **Two kinds of ornament.** Medieval revival: recessed portals, half-palmette borders, vine scrolls, teardrop medallions, paired birds. Neoclassical: round-arched windows, windows in small columned frames, gable-like tops, balustraded terraces ([Pençe 2024, Mardin fronts](https://www.az.itu.edu.tr/jfa/article/download/817/701/14293)).
- **Flat-land fronts.** Urfa: a plain ground floor, with corbelled projections and decorated windows above ([Ministry booklet, Urfa](https://webdosya.csb.gov.tr/db/destek/icerikler/sanl-urfa_yoresel-20191127140851.pdf)). Gaziantep: black basalt thresholds and black-and-white court paving ([Kaleoğlu Kanalıcı 2012, Gaziantep](https://docs.neu.edu.tr/library/6297508151.pdf)).

**Palette:** rose-yellow ([Columbia University, Midyat](https://mcid.mcah.columbia.edu/node/87340)) to honey and orange-honey limestone today, from photographs ([Commons: Şahtana Konağı](https://commons.wikimedia.org/wiki/Category:%C5%9Eahtana_Kona%C4%9F%C4%B1); [Commons: Midyat Guest House](https://commons.wikimedia.org/wiki/Category:Midyat_Guest_House,_Midyat)). Fresh repairs are cream, old faces brown-ochre (reading of the sources).

#### 6. Signature details

- **Open room (*eyvan*) and arcade (*revak*).** Both face the court or terrace ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)); the open room is tall and narrow at Akikol Mansion ([Tümer 2024, Akikol Mansion](https://dergipark.org.tr/tr/download/article-file/4091219)).
- **Street tunnel (*abbara*).** A vaulted passage under a house; Mardin has 55 ([Karadağlı 2023, abbaras](https://dergipark.org.tr/en/download/article-file/3356605)). Photographs show stepped lanes running through ([Commons: Abbara](https://commons.wikimedia.org/wiki/Category:Abbara)).
- **Windows.** Set in arched niches, with iron grilles outside ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)).
- **Balcony.** A semicircle on a carved, cone-shaped stone base at the Midyat Environment and Culture House, which also has a leaf border round its gate ([Columbia University, Midyat](https://mcid.mcah.columbia.edu/node/87340)).
- **Outside stair.** Stone, 80 to 133 cm wide ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)).

**Street furniture:** thorn brush lay on courtyard walls against climbers ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)). Mardin's Birinci Cadde is 15 m wide after widenings in 1914–15, 1923 and 1927 ([Düzenli & Düzenli 2019, Birinci Cadde](https://jag.journalagent.com/megaron/pdfs/MEGARON_14_1_103_121.pdf)). Lamps, signs and carts were not found.

#### 7. Typical proportions

- **Ceilings (clear height).** Mostly 4.00 to 5.00 m on Midyat's upper floors, a few 3.00 to 4.00 m; ground floors are only called "low" ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)).
- **Rooms.** 3 to 4 m by 4 to 5 m in Midyat ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)). The open room at Akikol Mansion, one house only, is 3 m wide and 4.88 m high ([Tümer 2024, Akikol Mansion](https://dergipark.org.tr/tr/download/article-file/4091219)).
- **Walls.** 70 to 120 cm in Mardin, up to about 200 cm on the ground floor ([Bekleyen et al. 2014, Mardin](https://dergipark.org.tr/en/download/article-file/200982)); 60 to 70 cm in Gaziantep ([Ararat 2023, Gaziantep](https://openaccess.hku.edu.tr/bitstreams/c8d30282-3098-4a42-9727-853b1468b5ba/download)).
- **Windows.** Usually 80 to 95 cm wide, in niches 18 to 25 cm deep, in Midyat ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)).
- **Gate and court wall.** 120 to 180 by 220 to 250 cm; walls 2 to 3.5 m high, in Midyat ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)).
- **Savur.** Stone courses of 21 to 25 cm and lanes 1.80 to 5.30 m wide ([Halifeoğlu & Dalkılıç 2006, Savur](https://dergipark.org.tr/en/download/article-file/202812)).

**Kit fit:** 350 cm suits the low ground floor, but the main floor needs a variant of 525 cm (estimate: 450 cm clear height + 75 cm for vault and floor = 1.5 × 350). One room is one 400 cm bay, and the real wall is about two kit walls thick (2 × 40 = 80 cm). Set each floor back by one bay (estimate; the real depth is not documented). An Urfa storey is about 375 cm (estimate: 750 ÷ 2), close to the grid.

#### 8. Damaged and ruined look

- **Ruin model: Akikol Mansion, Mardin.** One upper room on the east has collapsed, stairs are walled up and rooms closed ([Tümer 2024, Akikol Mansion](https://dergipark.org.tr/tr/download/article-file/4091219)).
- **What shows.** A rubble core between two dressed skins, and rubble vaults with earth fill above ([Bekleyen et al. 2014, Mardin](https://dergipark.org.tr/en/download/article-file/200982)). So a ruin is a cream shell peeling off a brown core, with earth spilling from broken vaults (reading of the sources).
- **Earthquakes of 6 February 2023.** In Şanlıurfa province 43 registered houses collapsed and 40 were heavily damaged ([Ölçer et al. 2024, Urfa damage](https://dergipark.org.tr/en/download/article-file/3649418)). In Gaziantep the west wall of Bayazhan fell ([Yetkin & Kuyucu 2024, Gaziantep](https://www.tasarimkuram.com/index.php/dtj/article/download/433/429/910)). No list by building was found for Mardin or Midyat.

#### 9. Weathering and vegetation

- **Stone.** Soft and white when quarried, it hardens and darkens in sun and air ([Bekleyen et al. 2014, Mardin](https://dergipark.org.tr/en/download/article-file/200982)).
- **Roof roller (*loğ*).** A stone roller kept the earth roofs tight ([Bekleyen et al. 2014, Mardin](https://dergipark.org.tr/en/download/article-file/200982)). Plants were not documented.

#### 10. Architects and builders

- **Sarkis Lole, Armenian chief architect (*mimarbaşı*).** Fourteen buildings are attributed to him, some uncertainly ([Kutlu & Şimşek 2024, Lole](https://dergipark.org.tr/en/download/article-file/3812324)); Şahtana Konağı is his in a second study too ([Yeşilbaş 2019, Şahtana Konağı](https://dergipark.org.tr/tr/download/article-file/743926)).
- **Midyat masons.** Local people say they built the houses of Savur ([Halifeoğlu & Dalkılıç 2006, Savur](https://dergipark.org.tr/en/download/article-file/202812)).

#### 11. Real examples

- **Şahkulubey Konağı, Birinci Cadde, Mardin**. An arcaded terrace front of 1906/07, with the arcade of 1909, built for the Armenian Chermeyan family ([Pençe 2024, Mardin fronts](https://www.az.itu.edu.tr/jfa/article/download/817/701/14293)). By Lole (attribution uncertain); a restaurant in 2024 ([Kutlu & Şimşek 2024, Lole](https://dergipark.org.tr/en/download/article-file/3812324)).
  - Maps: [Google Maps: Şahkulubey Konağı, Birinci Cadde, Mardin, Turkey](https://www.google.com/maps/search/?api=1&query=%C5%9Eahkulubey+Kona%C4%9F%C4%B1,+Birinci+Cadde,+Mardin,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Şahkulubey Konağı, Birinci Cadde, Mardin".
  - Images: [Google Images: Şahkulubey Konağı Mardin](https://www.google.com/search?tbm=isch&q=%C5%9Eahkulubey+Kona%C4%9F%C4%B1+Mardin)
- **Cebur Mansion, now Gazipaşa Primary School, Mardin**. A mansion of 1907 in the Ulu Cami quarter ([Pençe 2024, Mardin fronts](https://www.az.itu.edu.tr/jfa/article/download/817/701/14293)). By Lole (attribution uncertain); empty and being strengthened in 2024 ([Kutlu & Şimşek 2024, Lole](https://dergipark.org.tr/en/download/article-file/3812324)).
  - Maps: [Google Maps: Gazipaşa İlkokulu, Ulu Cami Mahallesi, Mardin, Turkey](https://www.google.com/maps/search/?api=1&query=Gazipa%C5%9Fa+%C4%B0lkokulu,+Ulu+Cami+Mahallesi,+Mardin,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Cebur Mansion, now Gazipaşa Primary School, Mardin".
  - Images: [Google Images: Gazipaşa İlkokulu Cebur Konağı Mardin](https://www.google.com/search?tbm=isch&q=Gazipa%C5%9Fa+%C4%B0lkokulu+Cebur+Kona%C4%9F%C4%B1+Mardin)
- **Gözü House, Teker Mahallesi, Mardin**. A house of 1907 from the neoclassical phase ([Pençe 2024, Mardin fronts](https://www.az.itu.edu.tr/jfa/article/download/817/701/14293)).
  - Maps: [Google Maps: Teker Mahallesi, Mardin, Turkey](https://www.google.com/maps/search/?api=1&query=Teker+Mahallesi,+Mardin,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Gözü House, Teker Mahallesi, Mardin".
  - Images: [Google Images: Gözü Evi Teker Mahallesi Mardin](https://www.google.com/search?tbm=isch&q=G%C3%B6z%C3%BC+Evi+Teker+Mahallesi+Mardin)
- **Sürücü House, Mardin**. Built in 1911, the latest dated house found, perhaps by Lole (attribution uncertain) ([Pençe 2024, Mardin fronts](https://www.az.itu.edu.tr/jfa/article/download/817/701/14293)).
  - Maps: [Google Maps: Sürücü Evi, Mardin, Turkey](https://www.google.com/maps/search/?api=1&query=S%C3%BCr%C3%BCc%C3%BC+Evi,+Mardin,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Sürücü House, Mardin".
  - Images: [Google Images: Sürücü Evi Mardin](https://www.google.com/search?tbm=isch&q=S%C3%BCr%C3%BCc%C3%BC+Evi+Mardin)
- **Midyat guest house, Midyat**. Stand-in, 1903 ([KÜRE, Midyat guest house](https://kureansiklopedi.com/tr/detay/midyat-devlet-konukevi-fce5e)). A rock-cut room below, terraces and a small bay above; now a museum and guest house ([Mardin culture directorate](https://mardin.ktb.gov.tr/TR-373433/midyat-konuk-evi.html)).
  - Maps: [Google Maps: Midyat Konuk Evi, Midyat, Mardin, Turkey](https://www.google.com/maps/search/?api=1&query=Midyat+Konuk+Evi,+Midyat,+Mardin,+Turkey)
  - Commons: [Commons: Midyat Guest House, Midyat](https://commons.wikimedia.org/wiki/Category:Midyat_Guest_House,_Midyat) (category for the building)
  - Images: [Google Images: Midyat Konuk Evi Midyat](https://www.google.com/search?tbm=isch&q=Midyat+Konuk+Evi+Midyat)
- **Midyat Çevre Kültür Evi, Midyat**. Stand-in, late 19th or early 20th century, no exact year. The best model for four storeys stepping back, bought by the municipality in 2000 and open to visitors ([Columbia University, Midyat](https://mcid.mcah.columbia.edu/node/87340)).
  - Maps: [Google Maps: Midyat Çevre Kültür Evi, Midyat, Mardin, Turkey](https://www.google.com/maps/search/?api=1&query=Midyat+%C3%87evre+K%C3%BClt%C3%BCr+Evi,+Midyat,+Mardin,+Turkey)
  - Commons: [Commons: Old town scenes, Midyat town](https://commons.wikimedia.org/wiki/Category:Old_town_scenes,_Midyat_town) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Midyat Çevre Kültür Evi Midyat](https://www.google.com/search?tbm=isch&q=Midyat+%C3%87evre+K%C3%BClt%C3%BCr+Evi+Midyat)
- **Old secondary school, now Olgunlaşma Enstitüsü, Mardin**. Stand-in, 1900. The style on a public building, by Lole (attribution uncertain) and in use ([Kutlu & Şimşek 2024, Lole](https://dergipark.org.tr/en/download/article-file/3812324)). Photographs show honey stone and a gate with a pediment ([Commons: Olgunlaşma Enstitüler](https://commons.wikimedia.org/wiki/Category:Olgunla%C5%9Fma_Enstit%C3%BCler)).
  - Maps: [Google Maps: Mardin Olgunlaşma Enstitüsü, Mardin, Turkey](https://www.google.com/maps/search/?api=1&query=Mardin+Olgunla%C5%9Fma+Enstit%C3%BCs%C3%BC,+Mardin,+Turkey)
  - Commons: [Commons: Olgunlaşma Enstitüler](https://commons.wikimedia.org/wiki/Category:Olgunla%C5%9Fma_Enstit%C3%BCler) (category for the building)
  - Images: [Google Images: Olgunlaşma Enstitüsü Mardin](https://www.google.com/search?tbm=isch&q=Olgunla%C5%9Fma+Enstit%C3%BCs%C3%BC+Mardin)
- **Şahtana Konağı, Birinci Cadde, Mardin**. Stand-in, 19th century, dated 1890 in one study ([Kutlu & Şimşek 2024, Lole](https://dergipark.org.tr/en/download/article-file/3812324)). A family mansion by Lole, a hospital in 1930, then a hotel; the post office came only in 1953, so keep postal signs off. Restored in 2011–13 ([Yeşilbaş 2019, Şahtana Konağı](https://dergipark.org.tr/tr/download/article-file/743926)).
  - Maps: [Google Maps: Şahtana Konağı, Birinci Cadde, Mardin, Turkey](https://www.google.com/maps/search/?api=1&query=%C5%9Eahtana+Kona%C4%9F%C4%B1,+Birinci+Cadde,+Mardin,+Turkey)
  - Commons: [Commons: Şahtana Konağı](https://commons.wikimedia.org/wiki/Category:%C5%9Eahtana_Kona%C4%9F%C4%B1) (category for the building)
  - Images: [Google Images: Şahtana Konağı Mardin](https://www.google.com/search?tbm=isch&q=%C5%9Eahtana+Kona%C4%9F%C4%B1+Mardin)
- **Bayazhan, Atatürk Bulvarı, Gaziantep**. Stand-in, early 20th century, no exact year: a commercial *han*, not a house, for the flat-land variant. City museum since its restoration of 2009; its west wall collapsed in 2023 ([Yetkin & Kuyucu 2024, Gaziantep](https://www.tasarimkuram.com/index.php/dtj/article/download/433/429/910)).
  - Maps: [Google Maps: Bayazhan, Atatürk Bulvarı, Gaziantep, Turkey](https://www.google.com/maps/search/?api=1&query=Bayazhan,+Atat%C3%BCrk+Bulvar%C4%B1,+Gaziantep,+Turkey)
  - Commons: [Commons: Bayazhan Gaziantep City Museum](https://commons.wikimedia.org/wiki/Category:Bayazhan_Gaziantep_City_Museum) (category for the building)
  - Images: [Google Images: Bayazhan Gaziantep](https://www.google.com/search?tbm=isch&q=Bayazhan+Gaziantep)

#### 12. Nano Banana 3 prompt

> A tall stone mansion on the hill in the centre of Midyat, about 1910. Draw a low ground floor and three upper storeys, each smaller and set further back than the one below; flat roofs with an 80 cm stone parapet and snow slots; walls of rose-yellow limestone in fine even courses; a blank street wall over three metres high with thorn brush on top; a double-leaf gate with a carved leaf border; tall narrow open arches on the terraces; carved stone balustrades; a half-round balcony on a carved cone-shaped base; narrow windows in arched niches with iron grilles; an outside stone stair; a plain narrow lane. Leave out tiled roofs, plastic windows, cables and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources

- [Dalkılıç & Aksulu, 2004: houses of Midyat](https://dergipark.org.tr/tr/download/article-file/76170): 119 houses, dates, roofs, parapets, ceilings, windows, gates, walls and stairs.
- [Pençe, 2024: façades of Mardin houses](https://www.az.itu.edu.tr/jfa/article/download/817/701/14293): dates of the Mardin houses and the two kinds of front.
- [Kutlu & Şimşek, 2024: buildings attributed to Mimarbaşı Lole](https://dergipark.org.tr/en/download/article-file/3812324): the buildings attributed to Lole and their state in 2024.
- [Bekleyen et al., 2014: walls, vaults and stone of Mardin houses](https://dergipark.org.tr/en/download/article-file/200982): walls, vaults, earth roofs and the behaviour of the stone.
- [Halifeoğlu & Dalkılıç, 2006: houses of Savur](https://dergipark.org.tr/en/download/article-file/202812): storeys, stone courses, lanes and masons in Savur.
- [Tümer, 2024: Akikol Mansion, Mardin](https://dergipark.org.tr/tr/download/article-file/4091219): open room, windows and decay of Akikol Mansion.
- [Columbia University (MCID): Midyat Environment and Culture House](https://mcid.mcah.columbia.edu/node/87340): the four stepped storeys and carving of the Midyat house.
- [Yeşilbaş, 2019: Şahtana Konağı](https://dergipark.org.tr/tr/download/article-file/743926): history of Şahtana Konağı.
- [Karadağlı, 2023: review of Erdal's book on the abbaras of Mardin](https://dergipark.org.tr/en/download/article-file/3356605): number and vaults of the street tunnels.
- [Düzenli & Düzenli, 2019: Birinci Cadde in Mardin](https://jag.journalagent.com/megaron/pdfs/MEGARON_14_1_103_121.pdf): widenings and width of the main street.
- [Kaleoğlu Kanalıcı, 2012: stone and building in Gaziantep (thesis)](https://docs.neu.edu.tr/library/6297508151.pdf): stones, court, roofs and storeys in Gaziantep.
- [Ararat, 2023: Gaziantep houses (thesis)](https://openaccess.hku.edu.tr/bitstreams/c8d30282-3098-4a42-9727-853b1468b5ba/download): wall thickness in Gaziantep.
- [Yetkin & Kuyucu, 2024: earthquake damage to historic public buildings in Gaziantep](https://www.tasarimkuram.com/index.php/dtj/article/download/433/429/910): Bayazhan and its damage.
- [Ölçer et al., 2024: earthquake damage to registered buildings in Şanlıurfa](https://dergipark.org.tr/en/download/article-file/3649418): damage counts for Şanlıurfa.
- [Environment ministry: type-house booklet for Şanlıurfa](https://webdosya.csb.gov.tr/db/destek/icerikler/sanl-urfa_yoresel-20191127140851.pdf): height, front and roof of the Urfa house.
- [Mardin culture directorate: Midyat guest house](https://mardin.ktb.gov.tr/TR-373433/midyat-konuk-evi.html): floors and use of the guest house.
- [KÜRE encyclopedia: Midyat guest house](https://kureansiklopedi.com/tr/detay/midyat-devlet-konukevi-fce5e): the year 1903 only (a weak source).
- [Commons: Midyat Guest House, Midyat](https://commons.wikimedia.org/wiki/Category:Midyat_Guest_House,_Midyat): colour, terraces and arcaded top floor.
- [Commons: Old town scenes, Midyat town](https://commons.wikimedia.org/wiki/Category:Old_town_scenes,_Midyat_town): the same terraces in the old town.
- [Commons: Şahtana Konağı](https://commons.wikimedia.org/wiki/Category:%C5%9Eahtana_Kona%C4%9F%C4%B1): colour of the stone.
- [Commons: Olgunlaşma Enstitüler](https://commons.wikimedia.org/wiki/Category:Olgunla%C5%9Fma_Enstit%C3%BCler): colour and gate of the old school.
- [Commons: Abbara](https://commons.wikimedia.org/wiki/Category:Abbara): vaulted, stepped lanes.

#### 14. Confidence

**Confidence: High.** Outline, materials, carving and sizes come from peer-reviewed studies, and four Mardin houses are dated 1906 to 1911. No house with a name and a year after 1911 was found, and addresses, window heights and the Gaziantep and Urfa variant are thin.

### TR-14 · Diyarbakır black basalt courtyard house (*Diyarbakır evi, bazalt avlulu ev*)

**Category:** Regional or vernacular
**At a glance:** A low black stone block with a flat roof, almost blind to the lane, that opens inside onto a court through wide arches traced with white lines.

#### 1. Name and local term

*Geleneksel Diyarbakır evi* means traditional Diyarbakır house. Its stone is black basalt, *bazalt* ([Yarış 2020, Diyarbakır houses](https://dergipark.org.tr/en/download/article-file/1383218)).

Style, not building type: black basalt masonry, wide arched openings and white line ornament, seen on courtyard houses and riverside pavilions, with a formal version on schools and offices.

#### 2. Regions and period

- **Where.** The walled city of Diyarbakır (*Suriçi*), a conservation area since 1988 ([Ergün 2025, four houses](https://informesdelaconstruccion.revistas.csic.es/index.php/informesdelaconstruccion/article/download/6980/8291)), its citadel (*İçkale*) and the bank of the Dicle.
- **Houses.** They still stood in the walled city in 1905 to 1935, but no private house was found with a year inside the period. Those with a date are of 1887 or earlier, or only "late 19th to early 20th century".
- **Dated proof.** The buildings with a year are public: a bank of 1906 ([Yarış 2019, İçkale](https://dergipark.org.tr/en/download/article-file/694967)), a school of 1910 to 1912 ([Ergün & Halifeoğlu 2023, school](https://dergipark.org.tr/en/download/article-file/2760196)) and a girls' school, probably of 1912, whose material is not given ([Ergün 2025, schools](https://dergipark.org.tr/tr/download/article-file/3774459)).
- **End of the type.** Concrete came into use in the town under the Republic ([Payaslı Oğuz & Halifeoğlu 2017](https://dergipark.org.tr/en/download/article-file/432169)).

#### 3. Building types

- **Courtyard house and mansion.** The large Cemil Paşa mansion had men's, women's and service parts round several courts ([KÜRE, Cemil Paşa Konağı](https://kureansiklopedi.com/tr/detay/cemil-pasa-konagi-76b4d)).
- **Summer pavilion (*yazlık köşk*).** On the Dicle bank, with open rooms and pools ([Gürhan Kılıç & Aytaç 2018, pavilions](https://dergipark.org.tr/en/download/article-file/611924)).
- **School.** Basalt masonry, a basement and two floors, with paired windows ([Ergün & Halifeoğlu 2023, school](https://dergipark.org.tr/en/download/article-file/2760196)).
- **Citadel offices.** Bank, army and court buildings in stone ([Yarış 2019, İçkale](https://dergipark.org.tr/en/download/article-file/694967)).

#### 4. Silhouette and roof

- **Flat earth roof.** Round beams, boards, then 30 to 50 cm of earth ([Payaslı Oğuz & Halifeoğlu 2017](https://dergipark.org.tr/en/download/article-file/432169)).
- **A thin eave.** The roof juts out 40 to 50 cm beyond the wall (*sivinek*) ([Payaslı Oğuz & Halifeoğlu 2017](https://dergipark.org.tr/en/download/article-file/432169)); at the Dengbej House it rests on stone corbels ([Dağtekin 2017, Dengbej House](https://dergipark.org.tr/en/download/article-file/432137)). This separates it from Mardin, where the roof ends in a parapet (TR-13).
- **Low, uneven wings.** One and two storeys round the court: one measured house has two on the north and west but one on the south. The walls round four measured courts are 3.4 to 9.4 m high ([Ergün 2025, four houses](https://informesdelaconstruccion.revistas.csic.es/index.php/informesdelaconstruccion/article/download/6980/8291)).
- **From the lane.** A long dark wall with a light timber bay above it (reading of the sources).

#### 5. Facade

- **Street side.** Plain and mostly blind ([Yarış 2020, Diyarbakır houses](https://dergipark.org.tr/en/download/article-file/1383218)). The projecting bay (*cumba*) has its windows on the narrow sides, not in front ([Bekleyen 2019, Hasırlı](https://dergipark.org.tr/tr/download/article-file/692878)).
- **Court side.** Many windows and rich ornament in finely dressed stone ([Yarış 2020, Diyarbakır houses](https://dergipark.org.tr/en/download/article-file/1383218)). Photographs show pointed arches over the windows, white-jointed bands and red-brown doors ([Commons: Esma Ocak Evi](https://commons.wikimedia.org/wiki/Category:Esma_Ocak_Evi); [Commons: Cemil Paşa Konağı](https://commons.wikimedia.org/wiki/Category:Cemil_Pa%C5%9Fa_Kona%C4%9F%C4%B1)).
- **Two grades of basalt.** Dense "male" stone for walls, columns and capitals; porous "female" stone for court paving ([Yarış 2020, Diyarbakır houses](https://dergipark.org.tr/en/download/article-file/1383218)).
- **Formal version.** Symmetry, round arches, pediments, white-painted details and four to six steps up to the door in the citadel ([Yarış 2019, İçkale](https://dergipark.org.tr/en/download/article-file/694967)). The source calls most of these stone, not basalt.

**Palette:** black basalt with white lines and red-brown doors today, from photographs ([Commons: Esma Ocak Evi](https://commons.wikimedia.org/wiki/Category:Esma_Ocak_Evi); [Commons: Cemil Paşa Konağı](https://commons.wikimedia.org/wiki/Category:Cemil_Pa%C5%9Fa_Kona%C4%9F%C4%B1)); grey-brown timber bays and pale lime joints (reading of the sources). No colour values were found.

#### 6. Signature details

- **Wide open room (*eyvan*).** One, two or three to a house, about 15 cm above the court ([Yarış 2020, Diyarbakır houses](https://dergipark.org.tr/en/download/article-file/1383218)). The one at the Dengbej House has two arches on a single pillar ([Dağtekin 2017, Dengbej House](https://dergipark.org.tr/en/download/article-file/432137)).
- **White pattern (*cis*, also *cas*).** Painted round the court windows ([Yarış 2020, Diyarbakır houses](https://dergipark.org.tr/en/download/article-file/1383218)). Not every house has it: tests on one house of about 1900 found none ([Dabanoğlu & Çağlayan 2024, Savaş quarter](https://dergipark.org.tr/tr/download/article-file/3985106)).
- **Timber bay.** Light posts every 50 to 60 cm ([Payaslı Oğuz & Halifeoğlu 2017](https://dergipark.org.tr/en/download/article-file/432169)); where a bay is lost, its stone corbels stay in the wall ([Dağtekin 2017, Dengbej House](https://dergipark.org.tr/en/download/article-file/432137)).
- **Room over the lane (*kabaltı*).** The Mehmed Uzun House had one bridging the street ([Damage report 2016, English](https://hakikatadalethafiza.org/wp-content/uploads/2016/03/2016.03.30-DBB_Surici_HasarTespit_EN.pdf)).

**Street furniture:** the *kabaltı* bridge room ([Damage report 2016, English](https://hakikatadalethafiza.org/wp-content/uploads/2016/03/2016.03.30-DBB_Surici_HasarTespit_EN.pdf)). Lamps, signs, fountains and lane paving were not found online for Diyarbakır.

#### 7. Typical proportions

| Element | Size | Where |
|---|---|---|
| Open room, height | 4.18, 4.68, 5.03 and 5.37 m | four houses ([Ergün 2025, four houses](https://informesdelaconstruccion.revistas.csic.es/index.php/informesdelaconstruccion/article/download/6980/8291)) |
| Open room, front | 6.72 to 9.90 m long, 3.57 to 7.88 m deep | the same four ([Ergün 2025, four houses](https://informesdelaconstruccion.revistas.csic.es/index.php/informesdelaconstruccion/article/download/6980/8291)) |
| Court | 13.37 × 10.97 m to 22.82 × 21.32 m | the same four ([Ergün 2025, four houses](https://informesdelaconstruccion.revistas.csic.es/index.php/informesdelaconstruccion/article/download/6980/8291)) |
| Room walls | 60 to 70 cm | the same four ([Ergün 2025, four houses](https://informesdelaconstruccion.revistas.csic.es/index.php/informesdelaconstruccion/article/download/6980/8291)) |
| Walls in general | basement up to 100 cm, upper floor 40 to 90 cm | Diyarbakır houses ([Payaslı Oğuz & Halifeoğlu 2017](https://dergipark.org.tr/en/download/article-file/432169)) |
| Roof beams | round, 15 to 25 cm thick, every 30 to 50 cm | Diyarbakır houses ([Payaslı Oğuz & Halifeoğlu 2017](https://dergipark.org.tr/en/download/article-file/432169)) |

Storey heights, windows and doors: no measured dimensions were found online.

**Kit fit:** 350 cm is too low for the main floor. A 525 cm wall (1.5 × 350) with the roof on top holds three of the four measured open rooms, all but the one of 537 cm. An open room takes 1.7 to 2.5 bays (672 ÷ 400 and 990 ÷ 400), so draw it two bays wide. Courts run from about 3 × 3 to 6 × 5 bays. The 40 cm kit wall fits only the thinnest upper walls. Make the roof edge about 60 cm thick (estimate: beam 20 + board 2 + earth 40 = 62 cm).

#### 8. Damaged and ruined look

- **Ruin model: Mehmed Uzun House, Hasırlı quarter.** It partly collapsed during the fighting and curfews of 2015–16, and its front fell into the street ([Municipal damage report 2016](https://hdp.org.tr/Images/UserFiles/Documents/Editor/DBBSuriciKulturalMirasHasarTespitRaporu.pdf); [Damage report 2016, English](https://hakikatadalethafiza.org/wp-content/uploads/2016/03/2016.03.30-DBB_Surici_HasarTespit_EN.pdf)). Its state after 2016 was not found.
- **Walled city, 2015–16.** The same report calls the registered houses of blocks 231 and 235 completely destroyed ([Municipal damage report 2016](https://hdp.org.tr/Images/UserFiles/Documents/Editor/DBBSuriciKulturalMirasHasarTespitRaporu.pdf)). It relied largely on press, aerial and satellite pictures and is one side's account.
- **Rebuilt fronts.** Of 311 damaged registered buildings, the state housing agency had finished 117 by October 2025, in basalt, hydraulic lime and *cas* plaster ([Habertürk, 7 October 2025](https://yerel-haberler.haberturk.com/diyarbakir-haberleri/hendek-barikat-olaylarinda-zarar-goren-311-tescilli-yapidan-117si-tamamlanip-sahiplerine-114838147)). One rebuilt house has a wing in reinforced concrete ([Dabanoğlu & Çağlayan 2024, Savaş quarter](https://dergipark.org.tr/tr/download/article-file/3985106)). So a black front there may be new.
- **What shows.** Later repairs in brick and cement ([Dabanoğlu & Çağlayan 2024, Savaş quarter](https://dergipark.org.tr/tr/download/article-file/3985106)); behind the black face, dark rubble, round beam ends and grey-brown roof earth (reading of the sources).

#### 9. Weathering and vegetation

- **Trees in the walls.** One with a 17 cm trunk had grown in the fabric of a house in the Savaş quarter ([Dabanoğlu & Çağlayan 2024, Savaş quarter](https://dergipark.org.tr/tr/download/article-file/3985106)). Nothing else was documented.

#### 10. Architects and builders

No mason or architect is named in any source that was opened. The citadel's buildings are dated by governor, for example Hacı Hasan Paşa and Sırrı Paşa ([Yarış 2019, İçkale](https://dergipark.org.tr/en/download/article-file/694967)).

#### 11. Real examples

- **Agricultural Bank office, İçkale, Diyarbakır**. The formal version, built in 1906: a square stone block with a basement and two floors on the east side of the citadel. Later an ammunition store, now the museum's education unit ([Yarış 2019, İçkale](https://dergipark.org.tr/en/download/article-file/694967)).
  - Maps: [Google Maps: Diyarbakır Müzesi İçkale, Diyarbakır, Turkey](https://www.google.com/maps/search/?api=1&query=Diyarbak%C4%B1r+M%C3%BCzesi+%C4%B0%C3%A7kale,+Diyarbak%C4%B1r,+Turkey)
  - Commons: [Commons: Diyarbakır İçkale](https://commons.wikimedia.org/wiki/Category:Diyarbak%C4%B1r_%C4%B0%C3%A7kale) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: İçkale Müze Kompleksi Ziraat Bankası Diyarbakır](https://www.google.com/search?tbm=isch&q=%C4%B0%C3%A7kale+M%C3%BCze+Kompleksi+Ziraat+Bankas%C4%B1+Diyarbak%C4%B1r)
- **Ziya Gökalp Primary School, Suriçi, Diyarbakır**. The best dated basalt building, begun in 1910 and built in 1912. It is still a school but neglected, and its floors and roof were replaced in concrete in 1962 ([Ergün & Halifeoğlu 2023, school](https://dergipark.org.tr/en/download/article-file/2760196)). The university's thesis page says 19th century instead ([Dicle University, thesis page](https://acikerisim.dicle.edu.tr/items/c2929fdf-6033-4591-803c-882dd495e69c)).
  - Maps: [Google Maps: Ziya Gökalp İlkokulu, Ziya Gökalp Sokağı, Sur, Diyarbakır, Turkey](https://www.google.com/maps/search/?api=1&query=Ziya+G%C3%B6kalp+%C4%B0lkokulu,+Ziya+G%C3%B6kalp+Soka%C4%9F%C4%B1,+Sur,+Diyarbak%C4%B1r,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Ziya Gökalp Primary School, Suriçi, Diyarbakır".
  - Images: [Google Images: Ziya Gökalp İlkokulu Sur Diyarbakır](https://www.google.com/search?tbm=isch&q=Ziya+G%C3%B6kalp+%C4%B0lkokulu+Sur+Diyarbak%C4%B1r)
- **Kuşdili Köşkü, Dicle bank, Diyarbakır**. Stand-in, 1904–05: the only pavilion or house found with a firm year close to the period. Standing in 2018, but closed to the study's authors ([Gürhan Kılıç & Aytaç 2018, pavilions](https://dergipark.org.tr/en/download/article-file/611924)).
  - Maps: [Google Maps: Kuşdili Köşkü, Diyarbakır, Turkey](https://www.google.com/maps/search/?api=1&query=Ku%C5%9Fdili+K%C3%B6%C5%9Fk%C3%BC,+Diyarbak%C4%B1r,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Kuşdili Köşkü, Dicle bank, Diyarbakır".
  - Images: [Google Images: Kuşdili Köşkü Diyarbakır](https://www.google.com/search?tbm=isch&q=Ku%C5%9Fdili+K%C3%B6%C5%9Fk%C3%BC+Diyarbak%C4%B1r)
- **Pamuk Köşkü, Dicle bank, Diyarbakır**. Stand-in, late 19th or early 20th century. A summer pavilion with two pointed-arch open rooms, standing in 2018 ([Gürhan Kılıç & Aytaç 2018, pavilions](https://dergipark.org.tr/en/download/article-file/611924)).
  - Maps: [Google Maps: Pamuk Köşkü, Diyarbakır, Turkey](https://www.google.com/maps/search/?api=1&query=Pamuk+K%C3%B6%C5%9Fk%C3%BC,+Diyarbak%C4%B1r,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Pamuk Köşkü, Dicle bank, Diyarbakır".
  - Images: [Google Images: Pamuk Köşkü Diyarbakır](https://www.google.com/search?tbm=isch&q=Pamuk+K%C3%B6%C5%9Fk%C3%BC+Diyarbak%C4%B1r)
- **Museum administration, İçkale, Diyarbakır**. Stand-in, between 1900 and 1907, because its inscription is destroyed. The former land court beside the citadel gate, in use ([Yarış 2019, İçkale](https://dergipark.org.tr/en/download/article-file/694967)).
  - Maps: [Google Maps: Diyarbakır Arkeoloji Müzesi, İçkale, Diyarbakır, Turkey](https://www.google.com/maps/search/?api=1&query=Diyarbak%C4%B1r+Arkeoloji+M%C3%BCzesi,+%C4%B0%C3%A7kale,+Diyarbak%C4%B1r,+Turkey)
  - Commons: [Commons: Diyarbakır Archaeological Museum](https://commons.wikimedia.org/wiki/Category:Diyarbak%C4%B1r_Archaeological_Museum) (category for the building) · [Commons: Diyarbakır İçkale](https://commons.wikimedia.org/wiki/Category:Diyarbak%C4%B1r_%C4%B0%C3%A7kale) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Diyarbakır Arkeoloji Müzesi İçkale](https://www.google.com/search?tbm=isch&q=Diyarbak%C4%B1r+Arkeoloji+M%C3%BCzesi+%C4%B0%C3%A7kale)
- **Dengbej House, Kılıçlı Sokak 6, Diyarbakır**. Stand-in, undated; the author suggests the 19th century. The model for the two-arch open room and the eave on corbels, restored and in use ([Dağtekin 2017, Dengbej House](https://dergipark.org.tr/en/download/article-file/432137)).
  - Maps: [Google Maps: Dengbej Evi, Kılıçlı Sokak 6, Diyarbakır, Turkey](https://www.google.com/maps/search/?api=1&query=Dengbej+Evi,+K%C4%B1l%C4%B1%C3%A7l%C4%B1+Sokak+6,+Diyarbak%C4%B1r,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Dengbej House, Kılıçlı Sokak 6, Diyarbakır".
  - Images: [Google Images: Dengbej Evi Diyarbakır](https://www.google.com/search?tbm=isch&q=Dengbej+Evi+Diyarbak%C4%B1r)
- **Esma Ocak House, Göçmen Sokak 17, Diyarbakır**. Stand-in, undated. A courtyard house in the Savaş quarter, surveyed in 2009 ([Payaslı Oğuz & Halifeoğlu 2017](https://dergipark.org.tr/en/download/article-file/432169)). Photographs show its black and white court front ([Commons: Esma Ocak Evi](https://commons.wikimedia.org/wiki/Category:Esma_Ocak_Evi)). Its state after 2015–16 was not found.
  - Maps: [Google Maps: Esma Ocak Evi, Göçmen Sokak 17, Diyarbakır, Turkey](https://www.google.com/maps/search/?api=1&query=Esma+Ocak+Evi,+G%C3%B6%C3%A7men+Sokak+17,+Diyarbak%C4%B1r,+Turkey)
  - Commons: [Commons: Esma Ocak Evi](https://commons.wikimedia.org/wiki/Category:Esma_Ocak_Evi) (category for the building)
  - Images: [Google Images: Esma Ocak Evi Diyarbakır](https://www.google.com/search?tbm=isch&q=Esma+Ocak+Evi+Diyarbak%C4%B1r)
- **Cemil Paşa Konağı, Sur, Diyarbakır**. Stand-in, 1887. The large mansion, restored from 2010 and the City Museum since 2013 ([KÜRE, Cemil Paşa Konağı](https://kureansiklopedi.com/tr/detay/cemil-pasa-konagi-76b4d)).
  - Maps: [Google Maps: Cemil Paşa Konağı Kent Müzesi, Sur, Diyarbakır, Turkey](https://www.google.com/maps/search/?api=1&query=Cemil+Pa%C5%9Fa+Kona%C4%9F%C4%B1+Kent+M%C3%BCzesi,+Sur,+Diyarbak%C4%B1r,+Turkey)
  - Commons: [Commons: Cemil Paşa Konağı](https://commons.wikimedia.org/wiki/Category:Cemil_Pa%C5%9Fa_Kona%C4%9F%C4%B1) (category for the building)
  - Images: [Google Images: Cemil Paşa Konağı Diyarbakır](https://www.google.com/search?tbm=isch&q=Cemil+Pa%C5%9Fa+Kona%C4%9F%C4%B1+Diyarbak%C4%B1r)

#### 12. Nano Banana 3 prompt

> A courtyard house in the Savaş quarter of the walled city of Diyarbakır, about 1912, seen from above the lane so that the inner court shows. Draw walls of finely dressed black basalt; a nearly blind street front; a light timber bay on stone corbels with windows only on its narrow sides; a flat earth roof with a thin eave jutting out about 45 cm; one wing of two storeys and one of a single storey; a wide open room of two arches on one pillar facing the court; many court windows under pointed arches; white painted line patterns round them; red-brown wooden doors; porous dark basalt paving in the court. Leave out pitched tiled roofs, concrete repairs and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources

- [Ergün, 2025: open rooms and courts of four Diyarbakır houses](https://informesdelaconstruccion.revistas.csic.es/index.php/informesdelaconstruccion/article/download/6980/8291): sizes of open rooms, courts and walls in four houses.
- [Payaslı Oğuz & Halifeoğlu, 2017: building technique of Diyarbakır houses](https://dergipark.org.tr/en/download/article-file/432169): walls, beams, roof earth, eave, timber bay and the address of the Esma Ocak House.
- [Yarış, 2020: Diyarbakır houses, basalt and ornament](https://dergipark.org.tr/en/download/article-file/1383218): grades of basalt, blank street side, court side and white patterns.
- [Yarış, 2019: official buildings in the İçkale, 1887 to 1907](https://dergipark.org.tr/en/download/article-file/694967): dates, plans and present use of the citadel buildings.
- [Ergün & Halifeoğlu, 2023: Ziya Gökalp Primary School](https://dergipark.org.tr/en/download/article-file/2760196): dates, basalt masonry, windows and repairs of the school.
- [Dağtekin, 2017: Dengbej House](https://dergipark.org.tr/en/download/article-file/432137): open room, eave, corbels and address of the Dengbej House.
- [Gürhan Kılıç & Aytaç, 2018: summer pavilions on the Dicle bank](https://dergipark.org.tr/en/download/article-file/611924): dates and state of the riverside pavilions.
- [Dabanoğlu & Çağlayan, 2024: a rebuilt house in the Savaş quarter](https://dergipark.org.tr/tr/download/article-file/3985106): repairs, tree, paint tests and rebuilding of one house.
- [Bekleyen, 2019: courtyard houses in Hasırlı, old and new](https://dergipark.org.tr/tr/download/article-file/692878): side windows of the projecting bay.
- [Ergün, 2025: the İdadi and other schools of Diyarbakır](https://dergipark.org.tr/tr/download/article-file/3774459): date of the girls' school.
- [Dicle University: thesis page on the Ziya Gökalp Primary School](https://acikerisim.dicle.edu.tr/items/c2929fdf-6033-4591-803c-882dd495e69c): the conflicting date of the school.
- [Diyarbakır municipality, March 2016: damage report on Suriçi (Turkish version)](https://hdp.org.tr/Images/UserFiles/Documents/Editor/DBBSuriciKulturalMirasHasarTespitRaporu.pdf): named losses of 2015–16; one side's account.
- [Diyarbakır municipality, 30 March 2016: damage report on Suriçi (English version)](https://hakikatadalethafiza.org/wp-content/uploads/2016/03/2016.03.30-DBB_Surici_HasarTespit_EN.pdf): the room over the lane at the Mehmed Uzun House.
- [Habertürk, 7 October 2025: repair of registered buildings in Sur](https://yerel-haberler.haberturk.com/diyarbakir-haberleri/hendek-barikat-olaylarinda-zarar-goren-311-tescilli-yapidan-117si-tamamlanip-sahiplerine-114838147): number of buildings repaired by October 2025.
- [KÜRE encyclopedia: Cemil Paşa Konağı](https://kureansiklopedi.com/tr/detay/cemil-pasa-konagi-76b4d): date and parts of the mansion (a weak source).
- [Commons: Esma Ocak Evi](https://commons.wikimedia.org/wiki/Category:Esma_Ocak_Evi): colours and court front.
- [Commons: Cemil Paşa Konağı](https://commons.wikimedia.org/wiki/Category:Cemil_Pa%C5%9Fa_Kona%C4%9F%C4%B1): colours and arches.

#### 14. Confidence

**Confidence: Medium.** Stone, roof, court and open-room sizes are solid. Thin is the period: no private house has a year inside 1905 to 1935, the dated buildings are public, and storey, window and door sizes were not found.

### TR-15 · Russian-built stone town of Kars and Ardahan (*Rus dönemi yapıları*)

**Category:** Urban or civic
**At a glance:** Low, dark blocks of dressed basalt that rise straight from wide grid streets to a grey metal roof without eaves, with cut-off street corners, many chimneys and an arched yard gate beside the house.

#### 1. Name and local term

- **Main term.** *Rus dönemi yapıları* means buildings of the Russian period. The local nickname is *Baltık üslubu*, Baltic style: north European forms blended with Neoclassical, Caucasian and central Russian ones ([Gündoğdu 2007: Baltic style in Kars](https://dergipark.org.tr/en/download/article-file/28481)).
- **The "Dutch" label.** Weak: two studies speak of Dutch builders around 1880 to 1882, but neither names one ([Gündoğdu 2007: Baltic style in Kars](https://dergipark.org.tr/en/download/article-file/28481), [Öztürk 2024: Russian heritage in Kars](https://dergipark.org.tr/en/download/article-file/3469744)).

Style, not building type: one way of cutting stone, framing windows and roofing in metal covers offices, houses, schools, barracks and railway stations alike.

#### 2. Regions and period

- **Kars.** Russian from 1878 to 1917 or 1918 ([Öztürk 2024: Russian heritage in Kars](https://dergipark.org.tr/en/download/article-file/3469744)). The grid town was laid out south of the old settlement by the castle ([Türkan 2017, Uludağ: record](https://acikerisim.uludag.edu.tr/entities/publication/822a8e54-7793-43ab-a4d7-552a2d35443c/full)).
- **Ardahan.** Better dated than Kars: a survey of the centre gives a year of 1910 or 1911 for five buildings ([Oral Patacı 2020: Ardahan buildings](https://dergipark.org.tr/en/download/article-file/1171985)).
- **The railway west of Kars.** Stations at Selim, Çatak, Yağbasan and Benli Ahmet were built in 1910 to 1913 ([Yavuz and Tavukçu, part II: Kars to Erzurum line](https://www.sosyalarastirmalar.com/articles/dogukapiakyakakarssarikamiserzurum-old-railway-line-and-architectural-formation-ii-buildings.pdf)).
- **Later losses.** The old Kars station was demolished in 1970 ([Yavuz and Tavukçu 2012, part I: Doğukapı to Kars line](https://dergipark.org.tr/en/download/article-file/619385)).

#### 3. Building types

- **Public buildings.** Hospital, revenue office, governor's residence and chamber of commerce in Kars ([Görgülü et al. 2021: Kars public fronts](https://dergipark.org.tr/en/download/article-file/1870814)).
- **Town houses.** One-storey fronts with the door off centre in Ardahan ([Oral Patacı 2020: Ardahan buildings](https://dergipark.org.tr/en/download/article-file/1171985)); a yard with outbuilding, coal store and gate at Topçu Evi ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)).
- **Barracks.** One dormitory has seven windows a floor on its long side, three on the short one ([Türkan 2017, Uludağ thesis: Kars fronts](https://acikerisim.uludag.edu.tr/bitstreams/4e72588e-d84e-4a1c-ac46-cc9b5e69db54/download)).
- **Village and small-town houses.** Kağızman has a plastered mudbrick variant on a stone base, with a gable roof and a balcony on posts ([Oral 2014: Kağızman houses](https://dergipark.org.tr/tr/download/article-file/155106)).

#### 4. Silhouette and roof

- **Height.** One to two storeys, rarely three ([Öztürk 2024: Russian heritage in Kars](https://dergipark.org.tr/en/download/article-file/3469744)).
- **Hipped roof (*kırma çatı*) without eaves.** Topçu Evi has galvanised sheet at a pitch of 30 to 40 per cent (17 to 22 degrees by calculation), two roof hatches, four chimneys and snow guards ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)).
- **Railway housing differs.** Its hipped metal roofs have eaves of 50 to 60 cm, and its chimneys swell at the foot and the top ([Yavuz and Tavukçu 2012, part I: Doğukapı to Kars line](https://dergipark.org.tr/en/download/article-file/619385)).
- **Ardahan mixes.** Gabled, flat and hipped roofs stand side by side ([Oral Patacı 2020: Ardahan buildings](https://dergipark.org.tr/en/download/article-file/1171985)).
- **Roof edge.** Some roofs have parapets and railings ([Öztürk 2024: Russian heritage in Kars](https://dergipark.org.tr/en/download/article-file/3469744)); the Health Directorate has a toothed cornice and curved pediments over its entrance bays ([Türkan 2017, Uludağ thesis: Kars fronts](https://acikerisim.uludag.edu.tr/bitstreams/4e72588e-d84e-4a1c-ac46-cc9b5e69db54/download)).

#### 5. Facade

- **Good stone to the street.** Topçu Evi has dressed basalt in front, rubble at the side and back, and andesite for carving ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)). Some fronts are plastered and painted ([Öztürk 2024: Russian heritage in Kars](https://dergipark.org.tr/en/download/article-file/3469744)).
- **Order.** Corners framed in rusticated stone ([Gündoğdu 2007: Baltic style in Kars](https://dergipark.org.tr/en/download/article-file/28481)), with string courses at floor and roof level ([Görgülü et al. 2021: Kars public fronts](https://dergipark.org.tr/en/download/article-file/1870814)).
- **Windows.** Evenly spaced under flat or segmental arches with a carved flower on the keystone at Topçu Evi ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)). Ardahan has double timber frames against the cold ([Oral Patacı 2020: Ardahan buildings](https://dergipark.org.tr/en/download/article-file/1171985)).
- **Door.** Raised above the street ([Görgülü et al. 2021: Kars public fronts](https://dergipark.org.tr/en/download/article-file/1870814)); at the Health Directorate under a sheet-metal canopy between fluted double columns ([Türkan 2017, Uludağ thesis: Kars fronts](https://acikerisim.uludag.edu.tr/bitstreams/4e72588e-d84e-4a1c-ac46-cc9b5e69db54/download)). Leaves are of carved wood at Topçu Evi ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)).
- **Balcony.** Cast iron ([Öztürk 2024: Russian heritage in Kars](https://dergipark.org.tr/en/download/article-file/3469744)) on metal brackets ([Gündoğdu 2007: Baltic style in Kars](https://dergipark.org.tr/en/download/article-file/28481)).

**Palette:** black basalt, brown-grey cut stone with pink-buff window frames, grey zinc and galvanised sheet, ochre-yellow paint on the Revenue Office today (basalt and metals from the sources, the other colours from photographs: [Commons: Ardahan Kongre ve Kent Müzesi.jpg](https://commons.wikimedia.org/wiki/File:Ardahan_Kongre_ve_Kent_M%C3%BCzesi.jpg), [Commons: Kars Board of Revenue](https://commons.wikimedia.org/wiki/Category:Kars_Board_of_Revenue)).

#### 6. Signature details

- **Cut-off corner.** Corner buildings in Kars, such as the Revenue Office, have a chamfered corner ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)).
- **Yard gate (*avlu kapısı*).** A stone arch with wrought-iron leaves beside the house ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)).
- **Year on the keystone.** At Topçu Evi 1908 is written in Armenian script ([Alınak and Aydın 2022: decay of Topçu Evi](https://dergipark.org.tr/en/download/article-file/2688501)); the Abdullah Öğüt House in Ardahan has 1911 with Armenian initials ([Oral Patacı 2020: Ardahan buildings](https://dergipark.org.tr/en/download/article-file/1171985)). For the kit, a blank keystone.
- **Glazed rear veranda (*camekân*).** Timber posts and carved panels, glazed in, on the yard side of Topçu Evi ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)).
- **Wall stove (*peç*).** Brick stoves run through the walls from the basement to the chimneys ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)).

**Street furniture:** a steel bridge of 22.54 × 7.33 m over the Kars river ([Türkan 2017, Uludağ thesis: Kars fronts](https://acikerisim.uludag.edu.tr/bitstreams/4e72588e-d84e-4a1c-ac46-cc9b5e69db54/download)); sleighs, on a photocard from Vladikars, Kars, of December 1931 ([Salt Research: sleigh ride in Kars, December 1931](https://archives.saltresearch.org/handle/123456789/195702?locale=en)); octagonal stone water towers of 16.75 m at Selim and Benli Ahmet stations ([Yavuz and Tavukçu, part II: Kars to Erzurum line](https://www.sosyalarastirmalar.com/articles/dogukapiakyakakarssarikamiserzurum-old-railway-line-and-architectural-formation-ii-buildings.pdf)). Lamps, paving and shop signs are not documented online.

#### 7. Typical proportions

| Element | Figure | Where |
| --- | --- | --- |
| Main and side streets | 21.3 m; 8.5 to 10.6 m | Kars plan of 1881 ([Arslan Çinko and Eres 2021](https://dergipark.org.tr/en/download/article-file/1653936)), not carried out in full ([Türkan 2017](https://acikerisim.uludag.edu.tr/bitstreams/4e72588e-d84e-4a1c-ac46-cc9b5e69db54/download)) |
| Outer wall | about 80 cm | Topçu Evi, ground floor ([Alınak 2022](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)) |
| Outer wall | 60 cm | Çatak station ([Yavuz and Tavukçu, part II](https://www.sosyalarastirmalar.com/articles/dogukapiakyakakarssarikamiserzurum-old-railway-line-and-architectural-formation-ii-buildings.pdf)) |
| Window | 125 × 205 cm | Selim station, side building ([Yavuz and Tavukçu, part II](https://www.sosyalarastirmalar.com/articles/dogukapiakyakakarssarikamiserzurum-old-railway-line-and-architectural-formation-ii-buildings.pdf)) |
| Outer door | 125 × 300 cm | Selim station ([Yavuz and Tavukçu, part II](https://www.sosyalarastirmalar.com/articles/dogukapiakyakakarssarikamiserzurum-old-railway-line-and-architectural-formation-ii-buildings.pdf)) |
| Inner doors | about 3 m high | Topçu Evi ([Alınak 2022](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)) |
| Front | 32.85 × 9.30 m in plan, two storeys | Selim station ([Yavuz and Tavukçu, part II](https://www.sosyalarastirmalar.com/articles/dogukapiakyakakarssarikamiserzurum-old-railway-line-and-architectural-formation-ii-buildings.pdf)) |
| Quoins | 35 cm high, 25 and 45 cm wide in turn | Kars milk powder factory ([Arslan Çinko and Eres 2021](https://dergipark.org.tr/en/download/article-file/1653936)) |

- **Selim only.** The window, the outer door and the front come from Selim station alone ([Yavuz and Tavukçu, part II: Kars to Erzurum line](https://www.sosyalarastirmalar.com/articles/dogukapiakyakakarssarikamiserzurum-old-railway-line-and-architectural-formation-ii-buildings.pdf)). No window size was found for a town house in Kars or Ardahan.
- **Basement of Topçu Evi.** About 3.80 m high in the article ([Alınak and Aydın 2022: decay of Topçu Evi](https://dergipark.org.tr/en/download/article-file/2688501)), but its floor lies only 2.86 m below the ground floor in the thesis ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)).

**Kit fit:** no storey height is documented online. Estimate: the 300 cm inner doors of Topçu Evi (the outer door at Selim station is as high) plus the 35 cm floor beams of Topçu Evi already make 335 cm, so 350 cm is the minimum and a 400 cm variant suits public buildings. One window to a 400 cm bay fits, at the 125 cm width of Selim station: houses in Kağızman give 3.3 to 3.9 m a window by our sum, if the long sides carry them (20 m ÷ 6, 19.5 m ÷ 5; [Oral 2014: Kağızman houses](https://dergipark.org.tr/tr/download/article-file/155106)). Double the 40 cm wall for street fronts.

#### 8. Damaged and ruined look

- **Water first.** At empty Topçu Evi snowmelt has destroyed the painted ceiling, plaster peels, laths rot and most panes are broken, while the shutters survive ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)).
- **Rubble behind the skin.** The milk powder factory has cut basalt over a rubble core ([Arslan Çinko and Eres 2021: Kars milk powder factory](https://dergipark.org.tr/en/download/article-file/1653936)). The rubble back wall of the Abdullah Öğüt House is partly collapsing ([Oral Patacı 2020: Ardahan buildings](https://dergipark.org.tr/en/download/article-file/1171985)).
- **Ruin model.** The railway workshops in Sarıkamış: roof and ceiling gone, timber windows and doors lost, bare earth floor, part of the north-west front missing ([Gökdere and Aydemir 2022: Sarıkamış workshops](https://dergipark.org.tr/en/download/article-file/2328630)).

#### 9. Weathering and vegetation

- **Damp.** It rises into the basement walls of Topçu Evi and opens the rubble joints; stair railings rust ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)).
- **Plants.** They grow at the veranda steps, and dead branches have damaged the veranda ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)).

#### 10. Architects and builders

- **Mostly unnamed.** Our sources name no architect in Kars or Ardahan. The one name is Samoilov, of the Russian engineering department, for houses of 1891 in Kağızman ([Oral 2014: Kağızman houses](https://dergipark.org.tr/tr/download/article-file/155106)).

#### 11. Real examples

- **Topçu Evi, Bedirhan Sokak, Kars**. Built in 1905 to 1908 ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)); the measured town house, empty since the early 2000s and decaying ([Alınak and Aydın 2022: decay of Topçu Evi](https://dergipark.org.tr/en/download/article-file/2688501)).
  - Maps: [Google Maps: Topçu Evi, Bedirhan Sokak, Yeni Mahalle, Kars, Turkey](https://www.google.com/maps/search/?api=1&query=Top%C3%A7u+Evi,+Bedirhan+Sokak,+Yeni+Mahalle,+Kars,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Topçu Evi, Bedirhan Sokak, Kars".
  - Images: [Google Images: Topçu Evi Kars](https://www.google.com/search?tbm=isch&q=Top%C3%A7u+Evi+Kars)
- **Provincial Health Directorate, Haydar Aliyev Caddesi, Kars**. Built in 1907, state hospital from 1923 to 1980, restored in 1980 ([Görgülü et al. 2021: Kars public fronts](https://dergipark.org.tr/en/download/article-file/1870814)). L-shaped, three storeys with the basement ([Türkan 2017, Uludağ thesis: Kars fronts](https://acikerisim.uludag.edu.tr/bitstreams/4e72588e-d84e-4a1c-ac46-cc9b5e69db54/download)).
  - Maps: [Google Maps: İl Sağlık Müdürlüğü, Haydar Aliyev Caddesi, Kars, Turkey](https://www.google.com/maps/search/?api=1&query=%C4%B0l+Sa%C4%9Fl%C4%B1k+M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC,+Haydar+Aliyev+Caddesi,+Kars,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Provincial Health Directorate, Haydar Aliyev Caddesi, Kars".
  - Images: [Google Images: İl Sağlık Müdürlüğü Kars](https://www.google.com/search?tbm=isch&q=%C4%B0l+Sa%C4%9Fl%C4%B1k+M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC+Kars)
- **Revenue Office, corner of Ordu Caddesi, Kars**. Stand-in, late 19th century ([Türkan 2017, Uludağ thesis: Kars fronts](https://acikerisim.uludag.edu.tr/bitstreams/4e72588e-d84e-4a1c-ac46-cc9b5e69db54/download)), for the cut-off corner ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)). Restored in 1983 ([Görgülü et al. 2021: Kars public fronts](https://dergipark.org.tr/en/download/article-file/1870814)); photographs show a balcony on the corner ([Commons: Kars Board of Revenue](https://commons.wikimedia.org/wiki/Category:Kars_Board_of_Revenue)).
  - Maps: [Google Maps: Kars Defterdarlığı, Ordu Caddesi, Kars, Turkey](https://www.google.com/maps/search/?api=1&query=Kars+Defterdarl%C4%B1%C4%9F%C4%B1,+Ordu+Caddesi,+Kars,+Turkey)
  - Commons: [Commons: Kars Board of Revenue](https://commons.wikimedia.org/wiki/Category:Kars_Board_of_Revenue) (category for the building)
  - Images: [Google Images: Defterdarlık binası Kars](https://www.google.com/search?tbm=isch&q=Defterdarl%C4%B1k+binas%C4%B1+Kars)
- **Tat Abdullah Karaca Mansion, Kongre Caddesi, Ardahan**. Dated 1910 on the front: a basement and two floors with a rusticated west front, restored in 2011 to 2012, now offices above shops ([Oral Patacı 2020: Ardahan buildings](https://dergipark.org.tr/en/download/article-file/1171985)).
  - Maps: [Google Maps: Tat Abdullah Karaca Konağı, Kongre Caddesi, Ardahan, Turkey](https://www.google.com/maps/search/?api=1&query=Tat+Abdullah+Karaca+Kona%C4%9F%C4%B1,+Kongre+Caddesi,+Ardahan,+Turkey)
  - Commons: [Commons: Buildings in Ardahan](https://commons.wikimedia.org/wiki/Category:Buildings_in_Ardahan) (category for the type, not for this building alone)
  - Images: [Google Images: Tat Abdullah Karaca Konağı Ardahan](https://www.google.com/search?tbm=isch&q=Tat+Abdullah+Karaca+Kona%C4%9F%C4%B1+Ardahan)
- **Hamşioğlu Mansion, Kongre Caddesi, Ardahan**. Dated 1911 by its inscription: one storey on a U-plan, andesite window frames on basalt, with the north front largely original ([Oral Patacı 2020: Ardahan buildings](https://dergipark.org.tr/en/download/article-file/1171985)).
  - Maps: [Google Maps: Hamşioğlu Konağı, Kongre Caddesi, Ardahan, Turkey](https://www.google.com/maps/search/?api=1&query=Ham%C5%9Fio%C4%9Flu+Kona%C4%9F%C4%B1,+Kongre+Caddesi,+Ardahan,+Turkey)
  - Commons: [Commons: File:Ardahan Kongre ve Kent Müzesi.jpg](https://commons.wikimedia.org/wiki/File:Ardahan_Kongre_ve_Kent_M%C3%BCzesi.jpg) (single file) · [Commons: Buildings in Ardahan](https://commons.wikimedia.org/wiki/Category:Buildings_in_Ardahan) (category for the type, not for this building alone)
  - Images: [Google Images: Hamşioğlu Konağı Ardahan](https://www.google.com/search?tbm=isch&q=Ham%C5%9Fio%C4%9Flu+Kona%C4%9F%C4%B1+Ardahan)
- **Public Library, Kongre Caddesi, Ardahan**. Built in 1910: one storey with eight openings to front and back, partly altered inside ([Oral Patacı 2020: Ardahan buildings](https://dergipark.org.tr/en/download/article-file/1171985)).
  - Maps: [Google Maps: İl Halk Kütüphanesi, Kongre Caddesi, Ardahan, Turkey](https://www.google.com/maps/search/?api=1&query=%C4%B0l+Halk+K%C3%BCt%C3%BCphanesi,+Kongre+Caddesi,+Ardahan,+Turkey)
  - Commons: [Commons: Buildings in Ardahan](https://commons.wikimedia.org/wiki/Category:Buildings_in_Ardahan) (category for the type, not for this building alone)
  - Images: [Google Images: İl Halk Kütüphanesi Ardahan](https://www.google.com/search?tbm=isch&q=%C4%B0l+Halk+K%C3%BCt%C3%BCphanesi+Ardahan)
- **Abdullah Öğüt House, Kars Caddesi, Ardahan**. Dated 1911 on the keystone: one storey of cut basalt with two windows left of the door and three right of it; in use ([Oral Patacı 2020: Ardahan buildings](https://dergipark.org.tr/en/download/article-file/1171985)).
  - Maps: [Google Maps: Abdullah Öğüt Evi, Kars Caddesi, Ardahan, Turkey](https://www.google.com/maps/search/?api=1&query=Abdullah+%C3%96%C4%9F%C3%BCt+Evi,+Kars+Caddesi,+Ardahan,+Turkey)
  - Commons: [Commons: Buildings in Ardahan](https://commons.wikimedia.org/wiki/Category:Buildings_in_Ardahan) (category for the type, not for this building alone)
  - Images: [Google Images: Abdullah Öğüt Evi Ardahan](https://www.google.com/search?tbm=isch&q=Abdullah+%C3%96%C4%9F%C3%BCt+Evi+Ardahan)
- **Selim station, Selim**. Built in 1910 to 1913, two storeys under a hipped roof with many chimneys; altered later ([Yavuz and Tavukçu, part II: Kars to Erzurum line](https://www.sosyalarastirmalar.com/articles/dogukapiakyakakarssarikamiserzurum-old-railway-line-and-architectural-formation-ii-buildings.pdf)).
  - Maps: [Google Maps: Selim Tren İstasyonu, Selim, Kars, Turkey](https://www.google.com/maps/search/?api=1&query=Selim+Tren+%C4%B0stasyonu,+Selim,+Kars,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Selim station, Selim".
  - Images: [Google Images: Selim Tren İstasyonu Kars](https://www.google.com/search?tbm=isch&q=Selim+Tren+%C4%B0stasyonu+Kars)
- **Çatak station, Çatak**. Inscription of 1912: four chimneys on one small hipped zinc roof and a timber porch of 2.65 × 2.65 m ([Yavuz and Tavukçu, part II: Kars to Erzurum line](https://www.sosyalarastirmalar.com/articles/dogukapiakyakakarssarikamiserzurum-old-railway-line-and-architectural-formation-ii-buildings.pdf)).
  - Maps: [Google Maps: Çatak Tren İstasyonu, Kars, Turkey](https://www.google.com/maps/search/?api=1&query=%C3%87atak+Tren+%C4%B0stasyonu,+Kars,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Çatak station, Çatak".
  - Images: [Google Images: Çatak Tren İstasyonu Kars](https://www.google.com/search?tbm=isch&q=%C3%87atak+Tren+%C4%B0stasyonu+Kars)
- **Railway operations building, station quarter, Kars**. Stand-in, dated only "probably early 1900s": dressed stone in two colours with projecting bays and an open balcony, in use as the City Council building ([Yavuz and Tavukçu 2012, part I: Doğukapı to Kars line](https://dergipark.org.tr/en/download/article-file/619385)).
  - Maps: [Google Maps: Kars Kent Konseyi, Kars, Turkey](https://www.google.com/maps/search/?api=1&query=Kars+Kent+Konseyi,+Kars,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Railway operations building, station quarter, Kars".
  - Images: [Google Images: Kent Konseyi binası Kars](https://www.google.com/search?tbm=isch&q=Kent+Konseyi+binas%C4%B1+Kars)

#### 12. Nano Banana 3 prompt

> A street corner on the main avenue of Kars, north-east Turkey, in the snow of December 1931. Draw a two-storey corner building of dressed black basalt with a cut-off corner and a cast-iron balcony there; rusticated corner stones; plain string courses at floor and roof level; evenly spaced tall windows under flat arches with blank keystones; a raised carved wooden door under a sheet-metal canopy; a low hipped roof in grey sheet metal with no eaves, snow guards and four chimneys; beside it a one-storey stone house with rubble side walls, a glazed timber veranda at the back and an arched yard gate with wrought-iron leaves; a very wide, straight street under snow with one sleigh. Leave out cars, plastic windows and modern shop signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources

- [Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download): the measured house, roof, stoves, gate, decay.
- [Türkan 2017, Uludağ thesis: Kars fronts](https://acikerisim.uludag.edu.tr/bitstreams/4e72588e-d84e-4a1c-ac46-cc9b5e69db54/download): fronts, barracks, bridge (read to p. 77 only).
- [Türkan 2017, Uludağ: record](https://acikerisim.uludag.edu.tr/entities/publication/822a8e54-7793-43ab-a4d7-552a2d35443c/full): place of the grid town.
- [Oral Patacı 2020: Ardahan buildings](https://dergipark.org.tr/en/download/article-file/1171985): the dated Ardahan group.
- [Yavuz and Tavukçu, part II: Kars to Erzurum line](https://www.sosyalarastirmalar.com/articles/dogukapiakyakakarssarikamiserzurum-old-railway-line-and-architectural-formation-ii-buildings.pdf): stations of 1910 to 1913 and their sizes.
- [Yavuz and Tavukçu 2012, part I: Doğukapı to Kars line](https://dergipark.org.tr/en/download/article-file/619385): railway housing, operations building, old station.
- [Alınak and Aydın 2022: decay of Topçu Evi](https://dergipark.org.tr/en/download/article-file/2688501): gate inscription, state, basement.
- [Gündoğdu 2007: Baltic style in Kars](https://dergipark.org.tr/en/download/article-file/28481): name and front details.
- [Öztürk 2024: Russian heritage in Kars](https://dergipark.org.tr/en/download/article-file/3469744): storeys, ironwork, roof edges.
- [Görgülü et al. 2021: Kars public fronts](https://dergipark.org.tr/en/download/article-file/1870814): dates and restorations.
- [Arslan Çinko and Eres 2021: Kars milk powder factory](https://dergipark.org.tr/en/download/article-file/1653936): street widths, quoins, wall core.
- [Oral 2014: Kağızman houses](https://dergipark.org.tr/tr/download/article-file/155106): the plastered variant, house plans, Samoilov.
- [Gökdere and Aydemir 2022: Sarıkamış workshops](https://dergipark.org.tr/en/download/article-file/2328630): the ruin model.
- [Salt Research: sleigh ride in Kars, December 1931](https://archives.saltresearch.org/handle/123456789/195702?locale=en): sleighs.
- [Commons: Kars Board of Revenue](https://commons.wikimedia.org/wiki/Category:Kars_Board_of_Revenue): colour and corner balcony.
- [Commons: Ardahan Kongre ve Kent Müzesi.jpg](https://commons.wikimedia.org/wiki/File:Ardahan_Kongre_ve_Kent_M%C3%BCzesi.jpg): colours of the Hamşioğlu Mansion.

#### 14. Confidence

**Confidence: Medium.** Look, walls, roof and dates are solid: eight of ten examples have a year inside the period. Storey heights are missing, and the window, outer door and front sizes come from Selim railway station only.

### TR-16 · Carved stone mansion of Cappadocia and Kayseri (*taş konak*)

**Category:** Regional or vernacular
**At a glance:** A flat-topped, two-storey box of pale cut stone behind a high courtyard wall, with carved bands, an arcaded loggia and a balcony on stepped stone brackets.

#### 1. Name and local term

*Taş konak* means stone mansion; *kargir ev* is a masonry house ([Talas inventory 2007–09](https://dergipark.org.tr/en/download/article-file/1356591); [Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)). Mustafapaşa is the former Sinasos ([Yıldırım, Sinasos houses](https://polen.itu.edu.tr/bitstream/11527/7112/1/2384.pdf)).

Style, not building type: soft local stone cut into bands, arches and brackets on flat-topped blocks. It covers town houses and mansions, schools and a *medrese*, an Islamic college ([Mustafapaşa municipality](https://mustafapasa.bel.tr/en/kulturvarlik)).

#### 2. Regions and period

- **Cappadocia.** Ürgüp and Mustafapaşa. The all-masonry houses of Mustafapaşa are of the late 1800s and early 1900s ([Yıldırım, Sinasos houses](https://polen.itu.edu.tr/bitstream/11527/7112/1/2384.pdf)), and its dated mansions run from 1853 to 1909 ([Mustafapaşa municipality](https://mustafapasa.bel.tr/en/kulturvarlik)).
- **Kayseri side.** Germir ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)) and Talas, where about 412 traditional buildings were recorded in 2007–09 ([Talas inventory 2007–09](https://dergipark.org.tr/en/download/article-file/1356591)).
- **Inside the period.** Four dated buildings: a house of 1908 in Ürgüp ([Dırık & Tekinalp 2022, Ürgüp](https://dergipark.org.tr/en/download/article-file/2147597)), a mansion of 1909 ([Mustafapaşa municipality](https://mustafapasa.bel.tr/en/kulturvarlik)) and two schools of 1911 ([Dırık 2023, Ürgüp school](https://dergipark.org.tr/en/download/article-file/2804256); [Baynal & Turgut 2021, Germir school](https://dergipark.org.tr/en/download/article-file/1692896)). Nothing later was found.

#### 3. Building types

- **House and mansion.** Of 18 houses studied in Ürgüp's Greek quarter, 12 are all masonry and 6 are partly cut into the rock ([Dırık & Tekinalp 2022, Ürgüp](https://dergipark.org.tr/en/download/article-file/2147597)).
- **School.** Ürgüp and Germir, both of 1911 ([Dırık 2023, Ürgüp school](https://dergipark.org.tr/en/download/article-file/2804256); [Baynal & Turgut 2021, Germir school](https://dergipark.org.tr/en/download/article-file/1692896)).

#### 4. Silhouette and roof

- **Low box.** Mostly two storeys: 15 of the 18 houses in Ürgüp ([Dırık & Tekinalp 2022, Ürgüp](https://dergipark.org.tr/en/download/article-file/2147597)), and the usual height in Talas ([Talas inventory 2007–09](https://dergipark.org.tr/en/download/article-file/1356591)). Germir has one or two, with houses touching each other ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)).
- **Kayseri roof.** A flat earth terrace that drains through stone spouts ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)). The Germir school of 1911 has a parapet all round, with the spouts on it ([Baynal & Turgut 2021, Germir school](https://dergipark.org.tr/en/download/article-file/1692896)).
- **Cappadocia roof.** Houses of the Nevşehir area were flat at first ([Solmaz 2013, Nevşehir](https://open.metu.edu.tr/bitstream/handle/11511/22459/index.pdf)). Mustafapaşa's flat earth roofs later gave way to pitched timber ones ([Yıldırım, Sinasos houses](https://polen.itu.edu.tr/bitstream/11527/7112/1/2384.pdf)). Photographs show flat tops on three mansions in Mustafapaşa and Ürgüp ([Commons: Topakoğlu Mansion](https://commons.wikimedia.org/wiki/Category:Topako%C4%9Flu_Mansion,_Mustafapa%C5%9Fa); [Commons: Asmalı Mansion](https://commons.wikimedia.org/wiki/Category:Asmal%C4%B1_Mansion); [Commons: Mehmet İnce Mansion](https://commons.wikimedia.org/wiki/Category:Mehmet_Ince_Mansion,_Mustafapa%C5%9Fa)).
- **Tiled exception.** The Ürgüp school of 1911 has a hipped roof with wide eaves and curved Turkish tiles ([Dırık 2023, Ürgüp school](https://dergipark.org.tr/en/download/article-file/2804256)).
- **Projections.** 12 of the 18 Ürgüp houses have them ([Dırık & Tekinalp 2022, Ürgüp](https://dergipark.org.tr/en/download/article-file/2147597)). In Talas the upper floor juts out on stone consoles ([Talas inventory 2007–09](https://dergipark.org.tr/en/download/article-file/1356591)), in right-angled blocks ([Turgut 2019, Talas](https://www.az.itu.edu.tr/jfa/article/download/164/158/232)).
- **Courtyard wall.** 3 to 5 m high in Ürgüp ([Dırık & Tekinalp 2022, Ürgüp](https://dergipark.org.tr/en/download/article-file/2147597)).

#### 5. Facade

- **Stone.** Mustafapaşa uses porous volcanic tuff ([Yıldırım, Sinasos houses](https://polen.itu.edu.tr/bitstream/11527/7112/1/2384.pdf)), left in its natural colour ([Demirkol 2024, Sinasos](https://dergipark.org.tr/tr/download/article-file/3850178)). Germir uses andesite, with plinths of dark basalt ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)).
- **Ground floor.** Blank or with small openings in Talas ([Talas inventory 2007–09](https://dergipark.org.tr/en/download/article-file/1356591)); in Mustafapaşa small windows sit above eye level ([Yıldırım, Sinasos houses](https://polen.itu.edu.tr/bitstream/11527/7112/1/2384.pdf)).
- **Upper windows.** Tall, about 1:2 or 2:3 in Talas, with stone surrounds, iron grilles and timber shutters ([Talas inventory 2007–09](https://dergipark.org.tr/en/download/article-file/1356591)).
- **Doors.** Double-leaf and arched, some with a wheel or rose medallion above ([Mustafapaşa municipality](https://mustafapasa.bel.tr/en/kulturvarlik)). Leave other relief panels blank.
- **Who built how.** In Germir, Armenian and Greek houses are more decorated, with symmetrical fronts and balconies, and Muslim houses are plainer ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)).

**Palette:** pale cream stone today, from photographs ([Commons: Topakoğlu Mansion](https://commons.wikimedia.org/wiki/Category:Topako%C4%9Flu_Mansion,_Mustafapa%C5%9Fa); [Commons: Asmalı Mansion](https://commons.wikimedia.org/wiki/Category:Asmal%C4%B1_Mansion); [Commons: Mehmet İnce Mansion](https://commons.wikimedia.org/wiki/Category:Mehmet_Ince_Mansion,_Mustafapa%C5%9Fa)); yellow cut stone at the Ürgüp school ([Dırık 2023, Ürgüp school](https://dergipark.org.tr/en/download/article-file/2804256)); grey andesite and near-black basalt plinths around Kayseri (reading of the sources); coloured doors ([Demirkol 2024, Sinasos](https://dergipark.org.tr/tr/download/article-file/3850178)); red-and-white painted arch stones on the Germir school porch ([Baynal & Turgut 2021, Germir school](https://dergipark.org.tr/en/download/article-file/1692896)).

#### 6. Signature details

- **Arcaded loggia and bracketed balcony.** Seen in photographs of mansions in Mustafapaşa and Ürgüp, with carved bands across the front ([Commons: Topakoğlu Mansion](https://commons.wikimedia.org/wiki/Category:Topako%C4%9Flu_Mansion,_Mustafapa%C5%9Fa); [Commons: Asmalı Mansion](https://commons.wikimedia.org/wiki/Category:Asmal%C4%B1_Mansion); [Commons: Mehmet İnce Mansion](https://commons.wikimedia.org/wiki/Category:Mehmet_Ince_Mansion,_Mustafapa%C5%9Fa)).
- **Stone spout (*çörten*).** It throws roof water 40 to 60 cm clear of the wall. In Germir spouts are plain on Muslim houses and carved on Armenian ones ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)).
- **String course (*silme*).** A moulded band at each floor level in Talas ([Talas inventory 2007–09](https://dergipark.org.tr/en/download/article-file/1356591)).
- **Recessed entrance.** At the Ürgüp school the door sits about 1 m deep in a vaulted recess, with an oval window above and small columns beside it ([Dırık 2023, Ürgüp school](https://dergipark.org.tr/en/download/article-file/2804256)).
- **Ironwork.** Window grilles and balcony rails in set patterns in Mustafapaşa ([Demirkol 2024, Sinasos](https://dergipark.org.tr/tr/download/article-file/3850178)).

**Street furniture:** older pieces only: the Ali Saib Paşa Fountain of 1888 in Talas ([Talas inventory 2007–09](https://dergipark.org.tr/en/download/article-file/1356591)) and the Maraşoğlu Bridge of 1865 in Mustafapaşa, cut stone with three pointed arches, 16 m long and 2.5 m wide ([Mustafapaşa municipality](https://mustafapasa.bel.tr/en/kulturvarlik)). Lamps, paving and signs were not found.

#### 7. Typical proportions

- **Rooms.** About 3.50 × 5.50 m in the 18 Ürgüp houses ([Dırık & Tekinalp 2022, Ürgüp](https://dergipark.org.tr/en/download/article-file/2147597)). A floor needs a column beyond a span of 4.5 m ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)).
- **Walls.** Around Kayseri about 50 cm on lower floors and 20 cm on projecting upper walls ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)); thick walls in Mustafapaşa 60 to 100 cm ([Yıldırım, Sinasos houses](https://polen.itu.edu.tr/bitstream/11527/7112/1/2384.pdf)).
- **Windows.** 40 to 45 cm wide (single) or 80 to 90 cm (double), 140 to 160 cm high, sill at about 70 cm, around Kayseri ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)).
- **Doors.** House doors about 100 or 160 cm wide and 210 to 220 cm high; courtyard gates 100 to 120 cm (one leaf) or 160 cm (two leaves) wide and 220 to 240 cm high, around Kayseri ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)).
- **Carved gate frame.** 226 × 360 cm round an opening of 150 × 234 cm, one house in Yeşilburç, Niğde ([Acar Ata 2023, Yeşilburç](https://dergi.neu.edu.tr/index.php/yakinmimarlik/article/download/650/284/2792)).
- **Stairs.** 110 to 120 cm wide, risers of 17 to 18 cm, in Ürgüp ([Dırık & Tekinalp 2022, Ürgüp](https://dergipark.org.tr/en/download/article-file/2147597)); around Kayseri risers are 20 to 25 cm ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)).

**Kit fit:** storey height, front width and projection depth were not found, so 350 cm is an assumption. A stair of 20 Ürgüp risers would fit it (estimate: 20 × 17.5 = 350 cm; the number of steps is not given). One room with its short side to the street fills one 400 cm bay (estimate: 350 cm in Ürgüp + one 50 cm wall as around Kayseri). Two double windows fit a bay (2 × 90 = 180 cm). Keep the 40 cm wall and add 10 cm outside as a plinth. The carved gate frame is 10 cm taller than a 350 cm wall, so trim it or raise the court wall to 400 cm.

#### 8. Damaged and ruined look

- **Mustafapaşa.** Many carved decorations have gone. Some houses were demolished and sold, others fell to time and vandalism ([Demirkol 2024, Sinasos](https://dergipark.org.tr/tr/download/article-file/3850178)).
- **How it fails.** Ground floors have stone vaults and upper floors timber beams ([Dırık & Tekinalp 2022, Ürgüp](https://dergipark.org.tr/en/download/article-file/2147597)), so the vaults should outlast the storey above (reading of the sources).
- **What shows.** The rubble leaf behind the cut stone, and timber beams under a layer of earth (reading of the sources).
- **Ruin model.** None was found by name.

#### 9. Weathering and vegetation

- **Hardening stone.** The local *kepez* stone of the Nevşehir area is soft when quarried and hardens in the air ([Solmaz 2013, Nevşehir](https://open.metu.edu.tr/bitstream/handle/11511/22459/index.pdf)). Stains and plants were not documented.

#### 10. Architects and builders

- **Mevlüt Usta.** Ürgüp school, 1911 ([Dırık 2023, Ürgüp school](https://dergipark.org.tr/en/download/article-file/2804256)).
- **İmamzade Ali Efendi.** Named with the Germir school, 1911 ([Baynal & Turgut 2021, Germir school](https://dergipark.org.tr/en/download/article-file/1692896)).
- **The builders' guild of Ürgüp.** About 700 members; Black Sea craftsmen also worked in Mustafapaşa ([Yıldırım, Sinasos houses](https://polen.itu.edu.tr/bitstream/11527/7112/1/2384.pdf)).

#### 11. Real examples

- **Rüştiye Mektebi, Ahmet Refik Caddesi, Ürgüp**. The style on a school, built in 1911 by Mevlüt Usta in yellow cut stone. Listed in 1987, a school until 2008 and now a teachers' lodge, with its fronts intact and an annex of 2018 ([Dırık 2023, Ürgüp school](https://dergipark.org.tr/en/download/article-file/2804256)).
  - Maps: [Google Maps: İnkılap İlkokulu, Ahmet Refik Caddesi, Ürgüp, Turkey](https://www.google.com/maps/search/?api=1&query=%C4%B0nk%C4%B1lap+%C4%B0lkokulu,+Ahmet+Refik+Caddesi,+%C3%9Crg%C3%BCp,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Rüştiye Mektebi, Ahmet Refik Caddesi, Ürgüp".
  - Images: [Google Images: Ürgüp Rüştiye Mektebi İnkılap İlkokulu Ürgüp](https://www.google.com/search?tbm=isch&q=%C3%9Crg%C3%BCp+R%C3%BC%C5%9Ftiye+Mektebi+%C4%B0nk%C4%B1lap+%C4%B0lkokulu+%C3%9Crg%C3%BCp)
- **İptidai Mektebi, Germir, Kayseri**. The model for the flat roof with parapet and spouts, built in 1911 (its inscription is read as 1913). Restored in 2015 and now a museum ([Baynal & Turgut 2021, Germir school](https://dergipark.org.tr/en/download/article-file/1692896)).
  - Maps: [Google Maps: Germir İptidai Mektebi, Germir, Kayseri, Turkey](https://www.google.com/maps/search/?api=1&query=Germir+%C4%B0ptidai+Mektebi,+Germir,+Kayseri,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "İptidai Mektebi, Germir, Kayseri".
  - Images: [Google Images: Germir İptidai Mektebi Kayseri](https://www.google.com/search?tbm=isch&q=Germir+%C4%B0ptidai+Mektebi+Kayseri)
- **House with a Greek inscription of 1908, Ürgüp**. House no. 7 of the Ürgüp study, dated by the inscription inside; the address is not in the text ([Dırık & Tekinalp 2022, Ürgüp](https://dergipark.org.tr/en/download/article-file/2147597)).
  - Maps: [Google Maps: Ürgüp old town, Ürgüp, Turkey](https://www.google.com/maps/search/?api=1&query=%C3%9Crg%C3%BCp+old+town,+%C3%9Crg%C3%BCp,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "House with a Greek inscription of 1908, Ürgüp".
  - Images: [Google Images: tarihi Rum evi Ürgüp](https://www.google.com/search?tbm=isch&q=tarihi+Rum+evi+%C3%9Crg%C3%BCp)
- **Mehmet İnce Mansion, Mustafapaşa**. The one dated mansion inside the period, 1909 ([Mustafapaşa municipality](https://mustafapasa.bel.tr/en/kulturvarlik)). Its state is not given; photographs show pale cream stone and a flat top ([Commons: Mehmet İnce Mansion](https://commons.wikimedia.org/wiki/Category:Mehmet_Ince_Mansion,_Mustafapa%C5%9Fa)).
  - Maps: [Google Maps: Mehmet İnce Konağı, Mustafapaşa, Ürgüp, Turkey](https://www.google.com/maps/search/?api=1&query=Mehmet+%C4%B0nce+Kona%C4%9F%C4%B1,+Mustafapa%C5%9Fa,+%C3%9Crg%C3%BCp,+Turkey)
  - Commons: [Commons: Mehmet Ince Mansion, Mustafapaşa](https://commons.wikimedia.org/wiki/Category:Mehmet_Ince_Mansion,_Mustafapa%C5%9Fa) (category for the building)
  - Images: [Google Images: Mehmet İnce Konağı Mustafapaşa](https://www.google.com/search?tbm=isch&q=Mehmet+%C4%B0nce+Kona%C4%9F%C4%B1+Mustafapa%C5%9Fa)
- **House dated 1904 on its entrance front, Ürgüp**. Stand-in, 1904. House no. 10 of the Ürgüp study; the address is not in the text ([Dırık & Tekinalp 2022, Ürgüp](https://dergipark.org.tr/en/download/article-file/2147597)).
  - Maps: [Google Maps: Ürgüp old town, Ürgüp, Turkey](https://www.google.com/maps/search/?api=1&query=%C3%9Crg%C3%BCp+old+town,+%C3%9Crg%C3%BCp,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "House dated 1904 on its entrance front, Ürgüp".
  - Images: [Google Images: tarihi taş konak Ürgüp](https://www.google.com/search?tbm=isch&q=tarihi+ta%C5%9F+konak+%C3%9Crg%C3%BCp)
- **Sarı Mansion, Mustafapaşa**. Stand-in, 1896. Its name, yellow mansion, comes from its front; its state is not given ([Mustafapaşa municipality](https://mustafapasa.bel.tr/en/kulturvarlik)).
  - Maps: [Google Maps: Sarı Konak, Mustafapaşa, Ürgüp, Turkey](https://www.google.com/maps/search/?api=1&query=Sar%C4%B1+Konak,+Mustafapa%C5%9Fa,+%C3%9Crg%C3%BCp,+Turkey)
  - Commons: [Commons: Mansions in Mustafapaşa](https://commons.wikimedia.org/wiki/Category:Mansions_in_Mustafapa%C5%9Fa) (category for the type, not for this building alone)
  - Images: [Google Images: Sarı Konak Mustafapaşa](https://www.google.com/search?tbm=isch&q=Sar%C4%B1+Konak+Mustafapa%C5%9Fa)
- **Fırıncıoğlu Konağı, 427. Sokak 74 and 76, Germir, Kayseri**. Stand-in, undated. A named mansion with a street number on the Kayseri side ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)). Its state is not given.
  - Maps: [Google Maps: Germir, 427. Sokak 74, Melikgazi, Kayseri, Turkey](https://www.google.com/maps/search/?api=1&query=Germir,+427.+Sokak+74,+Melikgazi,+Kayseri,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Fırıncıoğlu Konağı, 427. Sokak 74 and 76, Germir, Kayseri".
  - Images: [Google Images: Fırıncıoğlu Konağı Germir Kayseri](https://www.google.com/search?tbm=isch&q=F%C4%B1r%C4%B1nc%C4%B1o%C4%9Flu+Kona%C4%9F%C4%B1+Germir+Kayseri)

#### 12. Nano Banana 3 prompt

> A carved stone mansion on a lane in Mustafapaşa near Ürgüp in Cappadocia, about 1909. Draw a two-storey box of pale cream cut stone with a flat top; carved bands running across the front; an open arcaded loggia; a balcony on stepped stone brackets with a patterned iron rail; upper windows with patterned iron grilles; a nearly blank ground floor with a few small windows above eye level; an arched double-leaf door painted in a strong colour, with a carved rose medallion above; a high courtyard wall of the same stone beside it. Leave out pitched tiled roofs, hotel signs, plastic windows and cables. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources

- [Alparslan, 2022: traditional houses of Germir, Kayseri (FSM thesis)](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download): walls, windows, doors, spouts, spans and roofs around Kayseri.
- [Dırık & Tekinalp, 2022: eighteen houses of the Greek quarter of Ürgüp](https://dergipark.org.tr/en/download/article-file/2147597): storeys, projections, rooms, walls and stairs, and the dates 1904 and 1908.
- [Dırık, 2023: the Ürgüp school of 1911](https://dergipark.org.tr/en/download/article-file/2804256): date, builder, front, roof and state of the Ürgüp school.
- [Baynal & Turgut, 2021: the Germir school of 1911](https://dergipark.org.tr/en/download/article-file/1692896): flat roof with parapet and spouts, date and state of the Germir school.
- [Yıldırım: houses of Sinasos, now Mustafapaşa (ITU thesis)](https://polen.itu.edu.tr/bitstream/11527/7112/1/2384.pdf): tuff, walls, roofs and builders in Mustafapaşa.
- [Talas inventory, 2007–09: traditional buildings](https://dergipark.org.tr/en/download/article-file/1356591): number of buildings, projections, windows and string courses in Talas.
- [Demirkol, 2024: houses of Sinasos](https://dergipark.org.tr/tr/download/article-file/3850178): colour, ironwork and losses in Mustafapaşa.
- [Solmaz, 2013: houses of the Nevşehir area (METU thesis)](https://open.metu.edu.tr/bitstream/handle/11511/22459/index.pdf): first roofs and stone of the Nevşehir area.
- [Acar Ata, 2023: courtyard doors of Yeşilburç, Niğde](https://dergi.neu.edu.tr/index.php/yakinmimarlik/article/download/650/284/2792): gate and frame sizes.
- [Turgut, 2019: plan types of Talas houses](https://www.az.itu.edu.tr/jfa/article/download/164/158/232): right-angled projections.
- [Mustafapaşa municipality: cultural heritage](https://mustafapasa.bel.tr/en/kulturvarlik): years of the mansions, doors and the bridge.
- [Commons: Mehmet Ince Mansion, Mustafapaşa](https://commons.wikimedia.org/wiki/Category:Mehmet_Ince_Mansion,_Mustafapa%C5%9Fa): stone colour, flat top and carving.
- [Commons: Topakoğlu Mansion, Mustafapaşa](https://commons.wikimedia.org/wiki/Category:Topako%C4%9Flu_Mansion,_Mustafapa%C5%9Fa): the same features on a neighbour.
- [Commons: Asmalı Mansion](https://commons.wikimedia.org/wiki/Category:Asmal%C4%B1_Mansion): the same features on another mansion.

#### 14. Confidence

**Confidence: Medium.** Materials, openings, wall sizes and the roof question are solid, and four buildings are dated 1908 to 1911. Thin are storey height, front width, loggia size, addresses in Ürgüp and the state of most houses.

### TR-17 · Aegean Greek stone town house (*Rum evi, taş ev*)

**Category:** Regional or vernacular
**At a glance:** A stone house with a front like a small temple: a tall main floor on a half-sunk service floor, with pilasters, sometimes a triangular gable, and a door set about a metre deep in the wall.

#### 1. Name and local term

*Rum evi* means Greek house, after the Greek townspeople (*Rum*) of the coast; *taş ev* means stone house. The population exchange of 1923 changed who lived in these towns ([Asatekin & Eren 1979, Yenifoça](https://open.metu.edu.tr/bitstream/handle/11511/51240/15-36.pdf)).

Style, not building type: a classical stone front of pilasters, pediment and deep door, used on town houses, twin houses, row houses, shops with a home above and quay warehouses.

#### 2. Regions and period

- **Cunda (Alibey Island, Ayvalık).** Dates on fanlights read 1858, 1887, 1901 and 1905; two quay warehouses are of 1907 and 1909 ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).
- **Yenifoça.** Inscriptions on houses run from 1880 to 1920 ([Asatekin & Eren 1979, Yenifoça](https://open.metu.edu.tr/bitstream/handle/11511/51240/15-36.pdf)).
- **Ayvalık and Urla.** The same fronts in Ayvalık town ([Akın 2015, Ayvalık](https://dergipark.org.tr/en/download/article-file/255014)), and 14 registered buildings on Zafer Caddesi in Urla ([Urla study, Zafer Caddesi](https://dergipark.org.tr/tr/download/article-file/2518197)).
- **Alaçatı.** The whitewashed variant ([Hekimoğlu & Altınörs Çırak 2018, Alaçatı](https://dergipark.org.tr/en/download/article-file/1343076)).
- **A gap.** No house was found with both an address and a year after 1905. The type stands here because it filled these streets in 1905 to 1935.

#### 3. Building types

- **Town house and row house.** In Ayvalık, one or two storeys over a ground floor used as shop or store ([Akın 2015, Ayvalık](https://dergipark.org.tr/en/download/article-file/255014)).
- **Twin house.** Cumhuriyet Caddesi 20 and 22 in Cunda ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).
- **Shop with a home above.** Zafer Caddesi 61 in Urla has two shops below ([Urla study, Zafer Caddesi](https://dergipark.org.tr/tr/download/article-file/2518197)).
- **Quay warehouse.** Cunda, 1907 and 1909 ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).

#### 4. Silhouette and roof

- **Low floor, tall floor.** On Cunda a service floor of 190 to 200 cm, partly below the street, carries a main floor of 350 cm or more ([Cunda inventory 2007](https://dergipark.org.tr/en/download/article-file/1343445)).
- **Upper floors.** Buildings in Ayvalık typically have two or three storeys, with bays upstairs ([Asımgil & Erdoğdu, Ayvalık](https://dergipark.org.tr/tr/download/article-file/236131)). Many Cunda houses had an upper floor until the earthquake of 1944 ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)), so the streets of 1905 to 1935 stood taller than today's (reading of the sources).
- **Roof.** Hipped or gabled ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)), with curved Turkish tiles ([Cunda inventory 2007](https://dergipark.org.tr/en/download/article-file/1343445)). In Yenifoça most roofs were later changed to Marseille tiles above a moulded cornice ([Asatekin & Eren 1979, Yenifoça](https://open.metu.edu.tr/bitstream/handle/11511/51240/15-36.pdf)).
- **Pediment.** Some fronts end in a triangular gable, as at Selamet Caddesi 51 and Hayat Caddesi 10 in Cunda ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).
- **Chimneys.** Brick, on the side walls ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).
- **From the water.** Photographs of Yenifoça show a low front of two-storey houses under red tiled roofs ([Commons: Yenifoça](https://commons.wikimedia.org/wiki/Category:Yenifo%C3%A7a)). Roof pitch is not documented online.

#### 5. Facade

- **Walls.** Rubble, with cut stone at corners and openings. Fronts look symmetrical but usually are not ([Cunda inventory 2007](https://dergipark.org.tr/en/download/article-file/1343445)).
- **Cunda stones.** Pink *sarımsak taşı*, a local volcanic stone, for surrounds and brackets; black local stone for rubble; yellow stone from Lale Island; brick arches ([Cunda inventory 2007](https://dergipark.org.tr/en/download/article-file/1343445)).
- **Ayvalık fronts.** Pilasters with Ionic or Composite capitals, pediments, and a second door for the shop ([Akın 2015, Ayvalık](https://dergipark.org.tr/en/download/article-file/255014)).
- **Alaçatı variant.** Plastered stone, white limewash, indigo-blue doors and windows, red tiles ([Hekimoğlu & Altınörs Çırak 2018, Alaçatı](https://dergipark.org.tr/en/download/article-file/1343076)).
- **Shops.** Iron roller shutters below, timber shutters above, in Yenifoça ([Asatekin & Eren 1979, Yenifoça](https://open.metu.edu.tr/bitstream/handle/11511/51240/15-36.pdf)).

**Palette:** grey-pink stone, pink trims and blue shutters today in Cunda and Ayvalık, with some fronts painted red and white, from photographs ([Commons: Buildings in Cunda](https://commons.wikimedia.org/wiki/Category:Buildings_in_Cunda); [Commons: Ayvalık street views](https://commons.wikimedia.org/wiki/Category:Ayval%C4%B1k_street_views)); ochre, white and bare stone in Yenifoça, from photographs ([Commons: Yenifoça](https://commons.wikimedia.org/wiki/Category:Yenifo%C3%A7a)). The pink stone itself is described as rose-brown and as pinkish red ([Asımgil & Erdoğdu, Ayvalık](https://dergipark.org.tr/tr/download/article-file/236131)).

#### 6. Signature details

- **Deep door.** Set in a niche 90 to 100 cm deep ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)), often with a second, smaller door (*mağaza*) to the service floor ([Cunda inventory 2007](https://dergipark.org.tr/en/download/article-file/1343445)).
- **Dated fanlight.** The window over the door carries the year in Cunda ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).
- **Pilasters.** With acanthus capitals and brick eaves mouldings in Cunda ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).
- **Balcony.** On iron or stone brackets ([Cunda inventory 2007](https://dergipark.org.tr/en/download/article-file/1343445)).
- **Timber bay.** At Zafer Caddesi 59 in Urla it became an iron balcony and was rebuilt in timber ([Urla study, Zafer Caddesi](https://dergipark.org.tr/tr/download/article-file/2518197)).
- **Garden gate.** Double, of timber or iron, between columns and taller than the wall, which has a triangular coping ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).

**Street furniture:** Cunda's lanes are paved in rounded dark volcanic stones, with a central channel of rectangular slabs in double rows, left out on steep streets ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)). The quay's interlocking blocks are of 2005 ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)), so do not copy them. Lamps, signs and fountains were not found.

#### 7. Typical proportions

| Element | Size | Where |
|---|---|---|
| Main floor | 350 cm or more (clear or floor to floor is not certain) | Cunda ([Cunda inventory 2007](https://dergipark.org.tr/en/download/article-file/1343445)) |
| Service floor | 190 to 200 cm high, 80 to 100 cm below the street | Cunda ([Cunda inventory 2007](https://dergipark.org.tr/en/download/article-file/1343445); [Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)) |
| Main floor above street | 60 to 100 cm | Cunda ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)) |
| Steps to the door | 4 or 5; 6 at one house | Yenifoça ([Asatekin & Eren 1979, Yenifoça](https://open.metu.edu.tr/bitstream/handle/11511/51240/15-36.pdf)); Urla ([Urla study, Zafer Caddesi](https://dergipark.org.tr/tr/download/article-file/2518197)) |
| Walls | 50 to 60 cm | Cunda ([Cunda inventory 2007](https://dergipark.org.tr/en/download/article-file/1343445)), Ayvalık ([Asımgil & Erdoğdu, Ayvalık](https://dergipark.org.tr/tr/download/article-file/236131)) |
| Projection (*çıkma*) | 80 to 100 cm at most | Cunda ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)) |
| House window | about 100 × 200 cm | Yenifoça ([Asatekin & Eren 1979, Yenifoça](https://open.metu.edu.tr/bitstream/handle/11511/51240/15-36.pdf)) |
| Shop opening | 175 to 200 × 200 to 250 cm | Yenifoça ([Asatekin & Eren 1979, Yenifoça](https://open.metu.edu.tr/bitstream/handle/11511/51240/15-36.pdf)) |
| Garden wall | 250 to 300 cm in cut stone, about 200 cm in rubble | Cunda ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)) |
| Street | 5 to 6 m, hillside lanes 3 to 4 m | Cunda ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)) |

**Kit fit:** the main floor matches the 350 cm storey. Add a service floor of 200 cm, sunk by half: with 100 cm below the street, the main floor starts at 100 cm and its top at 450 cm (estimate: 200 − 100 + 350). The real wall is 10 to 20 cm thicker than the 40 cm kit wall, so deepen the reveals. The door niche needs its own inset piece. One shop opening or two windows fit a 400 cm bay (2 × 100 = 200 cm). Front widths were not found.

#### 8. Damaged and ruined look

- **Ruin model: Cunda after 1944.** The earthquake took the upper floors of many houses ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)). A tall doorway in a one-storey stump is therefore true to the place (reading of the sources).
- **Decay.** Fallen roofs, rotten doors, shutters, floors and beams ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).
- **What shows.** Rubble with an earth filling and brick partitions ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)); in Ayvalık also timber framing with adobe ([Asımgil & Erdoğdu, Ayvalık](https://dergipark.org.tr/tr/download/article-file/236131)).
- **Earthquake cracks.** In village houses at Ayvacık in 2017, of stone in mud mortar and not this type, walls cracked diagonally from the openings, corners burst and chimneys fell ([Göçer 2020, Ayvacık](https://www.az.itu.edu.tr/jfa/article/download/78/104/151)).

#### 9. Weathering and vegetation

- **Flaking stone.** The pink stone flakes under plastic paint, and damp sits behind cement plaster ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)). Plants were not documented.

#### 10. Architects and builders

No architect or mason is named in the sources that were opened. The Urla study says a Greek family built Zafer Caddesi 61 ([Urla study, Zafer Caddesi](https://dergipark.org.tr/tr/download/article-file/2518197)).

#### 11. Real examples

- **Zafer Caddesi 61 A and B, Urla**. Stand-in, believed to be of the 1900s, no exact year. Built by a Greek family, with two shops below and a home above; a hotel since 2018, with its timber structure rebuilt ([Urla study, Zafer Caddesi](https://dergipark.org.tr/tr/download/article-file/2518197)).
  - Maps: [Google Maps: Zafer Caddesi 61, Urla, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Zafer+Caddesi+61,+Urla,+%C4%B0zmir,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Zafer Caddesi 61 A and B, Urla".
  - Images: [Google Images: Zafer Caddesi Sanat Sokağı tarihi ev Urla](https://www.google.com/search?tbm=isch&q=Zafer+Caddesi+Sanat+Soka%C4%9F%C4%B1+tarihi+ev+Urla)
- **Zafer Caddesi 73, Urla**. Stand-in, 1890s, dated from its capitals. Six steps lead to the door; reworked in 2021, when the iron door was remade ([Urla study, Zafer Caddesi](https://dergipark.org.tr/tr/download/article-file/2518197)).
  - Maps: [Google Maps: Zafer Caddesi 73, Urla, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Zafer+Caddesi+73,+Urla,+%C4%B0zmir,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Zafer Caddesi 73, Urla".
  - Images: [Google Images: Zafer Caddesi 73 Rum evi Urla](https://www.google.com/search?tbm=isch&q=Zafer+Caddesi+73+Rum+evi+Urla)
- **Zafer Caddesi 59, Urla**. Stand-in, late 1800s. The model for the timber bay, which is rebuilt; now a music academy ([Urla study, Zafer Caddesi](https://dergipark.org.tr/tr/download/article-file/2518197)).
  - Maps: [Google Maps: Zafer Caddesi 59, Urla, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Zafer+Caddesi+59,+Urla,+%C4%B0zmir,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Zafer Caddesi 59, Urla".
  - Images: [Google Images: Zafer Caddesi 59 cumbalı ev Urla](https://www.google.com/search?tbm=isch&q=Zafer+Caddesi+59+cumbal%C4%B1+ev+Urla)
- **Hayat Caddesi 10, Cunda**. Stand-in, undated. A triangular pediment and stone-coped walls ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).
  - Maps: [Google Maps: Hayat Caddesi 10, Cunda, Ayvalık, Turkey](https://www.google.com/maps/search/?api=1&query=Hayat+Caddesi+10,+Cunda,+Ayval%C4%B1k,+Turkey)
  - Commons: [Commons: Buildings in Cunda](https://commons.wikimedia.org/wiki/Category:Buildings_in_Cunda) (category for the type, not for this building alone)
  - Images: [Google Images: Hayat Caddesi Rum evi Cunda](https://www.google.com/search?tbm=isch&q=Hayat+Caddesi+Rum+evi+Cunda)
- **Selamet Caddesi 51, Cunda**. Stand-in, undated. The second clear example of the triangular pediment ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).
  - Maps: [Google Maps: Selamet Caddesi 51, Cunda, Ayvalık, Turkey](https://www.google.com/maps/search/?api=1&query=Selamet+Caddesi+51,+Cunda,+Ayval%C4%B1k,+Turkey)
  - Commons: [Commons: Buildings in Cunda](https://commons.wikimedia.org/wiki/Category:Buildings_in_Cunda) (category for the type, not for this building alone)
  - Images: [Google Images: Selamet Caddesi Rum evi Cunda](https://www.google.com/search?tbm=isch&q=Selamet+Caddesi+Rum+evi+Cunda)
- **Cumhuriyet Caddesi 20 and 22, Cunda**. Stand-in, undated. Twin houses whose arched windows have pediments ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).
  - Maps: [Google Maps: Cumhuriyet Caddesi 20, Cunda, Ayvalık, Turkey](https://www.google.com/maps/search/?api=1&query=Cumhuriyet+Caddesi+20,+Cunda,+Ayval%C4%B1k,+Turkey)
  - Commons: [Commons: Buildings in Cunda](https://commons.wikimedia.org/wiki/Category:Buildings_in_Cunda) (category for the type, not for this building alone)
  - Images: [Google Images: Cumhuriyet Caddesi ikiz Rum evi Cunda](https://www.google.com/search?tbm=isch&q=Cumhuriyet+Caddesi+ikiz+Rum+evi+Cunda)
- **Quay warehouses, Cunda**. Dated 1907 and 1909, inside the period, but the source gives no street numbers ([Yaylalı 2006, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)).
  - Maps: [Google Maps: Cunda sahil, Cunda, Ayvalık, Turkey](https://www.google.com/maps/search/?api=1&query=Cunda+sahil,+Cunda,+Ayval%C4%B1k,+Turkey)
  - Commons: [Commons: Buildings in Cunda](https://commons.wikimedia.org/wiki/Category:Buildings_in_Cunda) (category for the type, not for this building alone)
  - Images: [Google Images: Cunda sahil eski depo Cunda](https://www.google.com/search?tbm=isch&q=Cunda+sahil+eski+depo+Cunda)
- **Dated houses of the old town, Yenifoça**. A group with inscriptions of 1880 to 1920, so partly inside the period; the source gives no street numbers ([Asatekin & Eren 1979, Yenifoça](https://open.metu.edu.tr/bitstream/handle/11511/51240/15-36.pdf)).
  - Maps: [Google Maps: Yenifoça old town, Foça, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Yenifo%C3%A7a+old+town,+Fo%C3%A7a,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: Yenifoça](https://commons.wikimedia.org/wiki/Category:Yenifo%C3%A7a) (category for the whole town)
  - Images: [Google Images: tarihi taş evler Yenifoça](https://www.google.com/search?tbm=isch&q=tarihi+ta%C5%9F+evler+Yenifo%C3%A7a)

#### 12. Nano Banana 3 prompt

> A street corner in the old town of Cunda near Ayvalık, about 1909. Draw a stone house with a low service floor half below the street, a tall main floor and one upper floor; a front ending in a triangular pediment; a hipped roof of curved red tiles with a brick chimney on the side wall; grey-pink rubble walls with pink cut-stone corners and window surrounds; pilasters with leafy capitals; a door in a niche one metre deep, up a few steps, with a blank fanlight; a smaller second door to the service floor; a balcony on iron brackets; blue timber shutters; a garden wall with a tall double gate between columns; rounded dark paving stones with a central slab channel. Leave out concrete paving and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources

- [Yaylalı, 2006: houses of Cunda (ITU thesis)](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf): dates, pediments, door niche, walls, streets, paving and decay on Cunda.
- [Erdem, Özakın & Yergün, 2007: inventory of Cunda (TÜBA)](https://dergipark.org.tr/en/download/article-file/1343445): floor heights, walls, stones, doors and balconies on Cunda.
- [Asatekin & Eren, 1979: houses of Yenifoça (METU JFA)](https://open.metu.edu.tr/bitstream/handle/11511/51240/15-36.pdf): inscriptions, windows, shops, steps and roofs in Yenifoça.
- [Study of Zafer Caddesi, Urla: four houses](https://dergipark.org.tr/tr/download/article-file/2518197): four houses in Urla with their state.
- [Akın, 2015: house fronts of Ayvalık](https://dergipark.org.tr/en/download/article-file/255014): orders, shop doors and storeys in Ayvalık.
- [Asımgil & Erdoğdu: survey of about 300 buildings in Ayvalık](https://dergipark.org.tr/tr/download/article-file/236131): storeys, wall thickness and stone colour in Ayvalık.
- [Hekimoğlu & Altınörs Çırak, 2018: inventory of Alaçatı (TÜBA-KED)](https://dergipark.org.tr/en/download/article-file/1343076): the white and indigo variant.
- [Göçer, 2020: stone houses after the Ayvacık earthquakes of 2017 (ITU)](https://www.az.itu.edu.tr/jfa/article/download/78/104/151): how village stone houses failed in 2017; not this type.
- [Commons: Buildings in Cunda](https://commons.wikimedia.org/wiki/Category:Buildings_in_Cunda): colours on Cunda.
- [Commons: Ayvalık street views](https://commons.wikimedia.org/wiki/Category:Ayval%C4%B1k_street_views): colours and cobbled lanes in Ayvalık.
- [Commons: Yenifoça](https://commons.wikimedia.org/wiki/Category:Yenifo%C3%A7a): the waterfront outline and colours.

#### 14. Confidence

**Confidence: Medium.** Form, materials and sizes are solid for Cunda and Yenifoça. Dates are thin: no house has both an address and a year after 1905. Front widths, roof pitch and street lamps were not found.

### TR-18 · Antakya courtyard house and avenue front of the 1920s and 1930s (*Antakya evi, manda dönemi konutu*)

**Category:** Urban or civic
**At a glance:** A pale avenue front of two to two and a half storeys, with shops, tall shuttered windows and iron balconies under a tiled roof, sometimes a new face on an old courtyard house.

#### 1. Name and local term

*Antakya evi* means Antakya house, *manda dönemi konutu* a house of the French mandate years. The entry has two variants: **A**, the avenue front, and **B**, the inward courtyard house behind it.

Style, not building type: one mix of pale limestone, classical detail and iron balconies on houses, shops, a cinema and public buildings ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)).

#### 2. Regions and period

- **Place.** Antakya, under French administration from November 1918 ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)). No dated example of the period was found in İskenderun.
- **Avenue front.** Dated examples run from 1925 to 1937 ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)). When Kurtuluş Caddesi was widened in 1928–35, older houses were cut back and given new fronts ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)).
- **Courtyard house.** Still built in the period: the Kuseyri House got one wing in the 1910s and another in 1924 ([Emir 2006, Kuseyri House](https://polen.itu.edu.tr/server/api/core/bitstreams/356e557d-6e88-49bb-9170-27afc3b1c8c5/content)).
- **What survives.** After the earthquakes of 6 February 2023, 131 of 250 registered buildings inspected had collapsed or been demolished ([Karakuş et al. 2024, damage survey](https://dergipark.org.tr/en/download/article-file/3754811)).

#### 3. Building types

- **House over shops.** Shops below, home above, in a corner building on Hürriyet Caddesi ([Özkan, Hürriyet Caddesi](https://akmb.gov.tr/wp-content/uploads/2026/06/59-Servet-OZKAN.pdf)).
- **Courtyard house.** High ground floor, low upper floor and an inner court ([Yürük 2023, fourteen houses](https://open.metu.edu.tr/bitstream/handle/11511/104522/Final_Tugce_Yuruk_MScThesis_%20%281%29.pdf)).
- **Cinema.** Ciné Empire of 1927 ([Dedeoğlu 2025, Hatay](https://www.mdpi.com/2076-3417/15/17/9704)).
- **Public building.** High school of 1925, municipality of 1932 ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)) and governor's office of 1927–28 ([TRT Haber, 14 December 2023](https://www.trthaber.com/haber/turkiye/hatayin-turkiyeye-katiliminin-oylandigi-valilik-binasi-yeniden-insa-edilecek-820679.html)).

#### 4. Silhouette and roof

- **Avenue front.** Two to two and a half storeys with a terrace level and Marseille-type tiles, at one corner building on Hürriyet Caddesi that was destroyed in 2023 ([Özkan, Hürriyet Caddesi](https://akmb.gov.tr/wp-content/uploads/2026/06/59-Servet-OZKAN.pdf)). The Adalı Mansion has two storeys and an attic ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)).
- **Courtyard house.** Hipped timber roofs in curved Turkish tiles (*alaturka kiremit*). One house joins a hipped and a barrel-shaped roof with a step of 40 cm; another has a double hip ([Dönmez & Uşma 2023, two houses](https://dergipark.org.tr/en/download/article-file/3128517)).
- **Upper floor over the lane.** In variant B it projects towards the street ([Yürük 2023, fourteen houses](https://open.metu.edu.tr/bitstream/handle/11511/104522/Final_Tugce_Yuruk_MScThesis_%20%281%29.pdf)).
- **Corner accents.** Photographs show a rounded corner block on the avenues ([Commons: Saray Caddesi](https://commons.wikimedia.org/wiki/Category:Saray_Caddesi_%28Antakya%29); [Commons: Decorated buildings](https://commons.wikimedia.org/wiki/Category:Decorated_buildings_%28Antakya%29)), a drum-like rounded front on the cinema ([Commons: Assembly of Hatay](https://commons.wikimedia.org/wiki/Category:Building_of_the_National_Assembly_of_Hatay_State)) and a gable with a clock on the governor's office ([Commons: Hatay Valiliği](https://commons.wikimedia.org/wiki/Category:Hatay_Valili%C4%9Fi)). Roof pitch is not documented online.

#### 5. Facade

- **Avenue front.** Mainly neoclassical, with baroque, gothic and Romanesque-like parts: tall rectangular windows, pointed-arched openings, stone carving, wooden shutters, stained glass ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)).
- **Shops.** Photographs show timber shop fronts under grey-white plastered upper floors ([Commons: Saray Caddesi](https://commons.wikimedia.org/wiki/Category:Saray_Caddesi_%28Antakya%29); [Commons: Decorated buildings](https://commons.wikimedia.org/wiki/Category:Decorated_buildings_%28Antakya%29)). One front on Kurtuluş Caddesi has four shops and three doors ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)).
- **Avenue materials.** Local limestone, concrete slabs on iron beams, cement tiles, terrazzo and iron rails ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)); cement render on stone and brick ([Özkan, Hürriyet Caddesi](https://akmb.gov.tr/wp-content/uploads/2026/06/59-Servet-OZKAN.pdf)).
- **Courtyard house walls.** Rubble with a dressed-stone skin below, timber frame with brick infill above ([Dönmez & Uşma 2023, two houses](https://dergipark.org.tr/en/download/article-file/3128517)).

**Palette:** grey-white plaster and pale stone, from photographs of unstated date ([Commons: Saray Caddesi](https://commons.wikimedia.org/wiki/Category:Saray_Caddesi_%28Antakya%29); [Commons: Hatay Valiliği](https://commons.wikimedia.org/wiki/Category:Hatay_Valili%C4%9Fi)); cream limestone, grey cement render and red tile (reading of the sources). Painted wood inside is yellow, red, dark blue, white and gold leaf ([Soysal et al., Antakya timber](https://core.ac.uk/download/267827538.pdf)). Outside paint colours are not documented.

#### 6. Signature details

- **New face, old body.** Behind some new avenue fronts the old courtyard survives ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)).
- **French balconies and shutters.** Iron railings ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)) and slatted shutters ([Commons: Saray Caddesi](https://commons.wikimedia.org/wiki/Category:Saray_Caddesi_%28Antakya%29)) above the shops.
- **Pigeon niches (*kuş takası*).** In courtyard-house walls, 3 to 4 m above the ground ([Emir 2006, Kuseyri House](https://polen.itu.edu.tr/server/api/core/bitstreams/356e557d-6e88-49bb-9170-27afc3b1c8c5/content)).
- **Entrance passage (*aralık*).** 2 to 3 m between two doors, so the court stays hidden ([Emir 2006, Kuseyri House](https://polen.itu.edu.tr/server/api/core/bitstreams/356e557d-6e88-49bb-9170-27afc3b1c8c5/content)).

**Street furniture:** old lanes are stone-paved, with a sunken drain (*tarık*) 50 to 100 cm wide and 6 to 10 cm deep, and footways of 50 to 100 cm ([Emir 2006, Kuseyri House](https://polen.itu.edu.tr/server/api/core/bitstreams/356e557d-6e88-49bb-9170-27afc3b1c8c5/content)). Antakya's power station was finished on 3 November 1931 ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)), so electric street lamps came only after that (reading of the sources). Lamp types, signs and carts were not found.

#### 7. Typical proportions

- **Ceilings (clear height).** 4.20 and 4.315 m in two main ground-floor rooms of the Kuseyri House; 3.325 and 2.315 m in two service rooms ([Emir 2006, Kuseyri House](https://polen.itu.edu.tr/server/api/core/bitstreams/356e557d-6e88-49bb-9170-27afc3b1c8c5/content)).
- **Main rooms.** 4.07 to 4.64 m by 4.93 to 5.25 m in the same house ([Emir 2006, Kuseyri House](https://polen.itu.edu.tr/server/api/core/bitstreams/356e557d-6e88-49bb-9170-27afc3b1c8c5/content)).
- **Windows.** Usually 80 × 120 to 150 cm; up to 100 × 200 cm in later and larger houses ([Soysal et al., Antakya timber](https://core.ac.uk/download/267827538.pdf)).
- **Doors.** Street doors 80 to 90 cm wide, or about 120 cm if double, and at least 200 cm high ([Soysal et al., Antakya timber](https://core.ac.uk/download/267827538.pdf)).
- **Walls.** About 60 cm of rubble plus a stone skin of 12 to 13.5 cm ([Dönmez & Uşma 2023, two houses](https://dergipark.org.tr/en/download/article-file/3128517)); two theses give 60 to 70 cm ([Emir 2006, Kuseyri House](https://polen.itu.edu.tr/server/api/core/bitstreams/356e557d-6e88-49bb-9170-27afc3b1c8c5/content); [Yürük 2023, fourteen houses](https://open.metu.edu.tr/bitstream/handle/11511/104522/Final_Tugce_Yuruk_MScThesis_%20%281%29.pdf)).
- **Civic block.** Walls 9.5 m high on average and 60 cm thick at the "Metropolitan Municipality Building" ([Bozyigit et al., Hatay](https://discovery.ucl.ac.uk/10191887/1/manuscript_R1.pdf)), probably the municipality of 1932.
- **Old lanes.** 1.5 to 5 m wide ([Emir 2006, Kuseyri House](https://polen.itu.edu.tr/server/api/core/bitstreams/356e557d-6e88-49bb-9170-27afc3b1c8c5/content)).

**Kit fit:** 350 cm suits service rooms and should suit upper floors, whose heights were not found. The main ground floor needs about 450 cm (estimate: 350 + a 100 cm insert, which leaves 18 cm for the floor above a 432 cm ceiling). A main room is one 400 cm bay wide and about 1.3 deep. The real wall of 72 to 74 cm is a 40 cm kit wall plus a reveal of about 32 cm (estimate: 60 + 12 to 13.5).

#### 8. Damaged and ruined look

- **Houses and shops, 2023.** Of 206 registered civil buildings, 116 were demolished, 39 heavily, 13 moderately and 19 slightly damaged, and 19 unharmed ([Karakuş et al. 2024, damage survey](https://dergipark.org.tr/en/download/article-file/3754811)).
- **Ruin model: the Assembly building.** Photographs show a broken shell in February 2023 and a fenced site later that year ([Commons: Assembly of Hatay](https://commons.wikimedia.org/wiki/Category:Building_of_the_National_Assembly_of_Hatay_State)).
- **What shows.** A stone skin fallen from its rubble core, thin concrete slabs and iron beams hanging above, tiles in heaps (reading of the sources).
- **Now rebuilt.** The Assembly building and the Adalı Mansion are reconstructions, reopened on 27 December 2025 ([GZT, rebuilt buildings](https://www.gzt.com/tarih/hatayda-depremde-zarar-goren-tarihi-yapilar-yenilendi-4016641)). Of 133 damaged historic buildings owned by foundations in Hatay, 91 were restored by November 2026 ([Euronews, 27 November 2026](https://tr.euronews.com/2026/11/27/hatayin-tarihi-mirasi-yeniden-ayaga-kalkiyor-20-eser-restorasyon-sonrasi-acildi)).

#### 9. Weathering and vegetation

No source describes stains, plants or ageing here. Photographs from before 2023 are the place to look.

#### 10. Architects and builders

- **Léon Benjuda.** Ciné Empire ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)).
- **Jacques De La Boucherie.** Adalı Mansion ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)).
- **M. Kowalski, with the Georges Moussalem company.** High school ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)).
- **Aleppo masons.** Bereket Family House ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)).
- **Armenian master builders.** Kuseyri House ([Emir 2006, Kuseyri House](https://polen.itu.edu.tr/server/api/core/bitstreams/356e557d-6e88-49bb-9170-27afc3b1c8c5/content)).

#### 11. Real examples

- **Ciné Empire, later Hatay Assembly, Cumhuriyet Square, Antakya**. The avenue style at civic size, of 1927 ([Dedeoğlu 2025, Hatay](https://www.mdpi.com/2076-3417/15/17/9704)), by Léon Benjuda ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)). Destroyed in 2023 ([Dedeoğlu 2025, Hatay](https://www.mdpi.com/2076-3417/15/17/9704)); today's building is a reconstruction, reopened on 27 December 2025 for the State Theatres ([GZT, rebuilt buildings](https://www.gzt.com/tarih/hatayda-depremde-zarar-goren-tarihi-yapilar-yenilendi-4016641)).
  - Maps: [Google Maps: Hatay Meclis Binası, Cumhuriyet Meydanı, Antakya, Turkey](https://www.google.com/maps/search/?api=1&query=Hatay+Meclis+Binas%C4%B1,+Cumhuriyet+Meydan%C4%B1,+Antakya,+Turkey)
  - Commons: [Commons: Building of the National Assembly of Hatay State](https://commons.wikimedia.org/wiki/Category:Building_of_the_National_Assembly_of_Hatay_State) (category for the building)
  - Images: [Google Images: Hatay Meclis Binası Antakya](https://www.google.com/search?tbm=isch&q=Hatay+Meclis+Binas%C4%B1+Antakya)
- **Adalı Mansion, Cumhuriyet Square, Antakya**. Two storeys and an attic, by Jacques De La Boucherie, 1930s ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)). It is probably the "Sedat Adalı House" listed as collapsed in 2023 ([Karakuş et al. 2024, damage survey](https://dergipark.org.tr/en/download/article-file/3754811)); today's house is a reconstruction, reopened on 27 December 2025 ([GZT, rebuilt buildings](https://www.gzt.com/tarih/hatayda-depremde-zarar-goren-tarihi-yapilar-yenilendi-4016641)).
  - Maps: [Google Maps: Adalı Konağı, Cumhuriyet Meydanı, Antakya, Turkey](https://www.google.com/maps/search/?api=1&query=Adal%C4%B1+Kona%C4%9F%C4%B1,+Cumhuriyet+Meydan%C4%B1,+Antakya,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Adalı Mansion, Cumhuriyet Square, Antakya".
  - Images: [Google Images: Adalı Konağı Antakya](https://www.google.com/search?tbm=isch&q=Adal%C4%B1+Kona%C4%9F%C4%B1+Antakya)
- **Governor's office, Antakya**. A stone civic block of 1927–28, restored in 2009–11 and partly collapsed in 2023 ([TRT Haber, 14 December 2023](https://www.trthaber.com/haber/turkiye/hatayin-turkiyeye-katiliminin-oylandigi-valilik-binasi-yeniden-insa-edilecek-820679.html)). Its rebuilding was in the last stage in February 2026 ([GZT, rebuilt buildings](https://www.gzt.com/tarih/hatayda-depremde-zarar-goren-tarihi-yapilar-yenilendi-4016641)). The damage survey lists a "Governor's House" as moderately damaged ([Karakuş et al. 2024, damage survey](https://dergipark.org.tr/en/download/article-file/3754811)), which may be another building.
  - Maps: [Google Maps: Hatay Valiliği tarihi bina, Antakya, Turkey](https://www.google.com/maps/search/?api=1&query=Hatay+Valili%C4%9Fi+tarihi+bina,+Antakya,+Turkey)
  - Commons: [Commons: Hatay Valiliği](https://commons.wikimedia.org/wiki/Category:Hatay_Valili%C4%9Fi) (category for the building)
  - Images: [Google Images: Hatay Valiliği tarihi binası Antakya](https://www.google.com/search?tbm=isch&q=Hatay+Valili%C4%9Fi+tarihi+binas%C4%B1+Antakya)
- **Municipality of 1932, Antakya**. Stone walls with concrete slabs ([Bozyigit et al., Hatay](https://discovery.ucl.ac.uk/10191887/1/manuscript_R1.pdf)), built in 1932 ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)) and heavily damaged in 2023 ([Karakuş et al. 2024, damage survey](https://dergipark.org.tr/en/download/article-file/3754811)).
  - Maps: [Google Maps: Antakya Belediyesi tarihi bina, Antakya, Turkey](https://www.google.com/maps/search/?api=1&query=Antakya+Belediyesi+tarihi+bina,+Antakya,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Municipality of 1932, Antakya".
  - Images: [Google Images: Antakya Belediye Binası 1932 Antakya](https://www.google.com/search?tbm=isch&q=Antakya+Belediye+Binas%C4%B1+1932+Antakya)
- **High School, Antakya**. Built in 1925 by M. Kowalski, west of the Asi river ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)). Very heavily damaged in 2023, grade 4 of 5 ([Bozyigit et al., Hatay](https://discovery.ucl.ac.uk/10191887/1/manuscript_R1.pdf)).
  - Maps: [Google Maps: Antakya Lisesi, Antakya, Turkey](https://www.google.com/maps/search/?api=1&query=Antakya+Lisesi,+Antakya,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "High School, Antakya".
  - Images: [Google Images: Antakya Lisesi tarihi bina Antakya](https://www.google.com/search?tbm=isch&q=Antakya+Lisesi+tarihi+bina+Antakya)
- **Kuseyri House, Terziler Sokak 3, Antakya**. The measured courtyard house: late 19th century, with wings of the 1910s and 1924 ([Emir 2006, Kuseyri House](https://polen.itu.edu.tr/server/api/core/bitstreams/356e557d-6e88-49bb-9170-27afc3b1c8c5/content)). A "Kuseyri House" is listed as undamaged in 2023 ([Karakuş et al. 2024, damage survey](https://dergipark.org.tr/en/download/article-file/3754811)), but it is unclear whether that is this house or the next one.
  - Maps: [Google Maps: Terziler Sokak 3, Antakya, Turkey](https://www.google.com/maps/search/?api=1&query=Terziler+Sokak+3,+Antakya,+Turkey)
  - Commons: [Commons: Old style houses in Antakya](https://commons.wikimedia.org/wiki/Category:Old_style_houses_in_Antakya) (category for the type, not for this building alone)
  - Images: [Google Images: Kuseyri Konağı Antakya](https://www.google.com/search?tbm=isch&q=Kuseyri+Kona%C4%9F%C4%B1+Antakya)
- **Kuseyri Building, Hürriyet Caddesi, Antakya**. A corner block with shops, 1929–33 ([Özkan, Hürriyet Caddesi](https://akmb.gov.tr/wp-content/uploads/2026/06/59-Servet-OZKAN.pdf)). Its state after 2023 is equally unclear.
  - Maps: [Google Maps: Kuseyri Apartmanı, Hürriyet Caddesi, Antakya, Turkey](https://www.google.com/maps/search/?api=1&query=Kuseyri+Apartman%C4%B1,+H%C3%BCrriyet+Caddesi,+Antakya,+Turkey)
  - Commons: [Commons: Hürriyet Caddesi (Antakya)](https://commons.wikimedia.org/wiki/Category:H%C3%BCrriyet_Caddesi_%28Antakya%29) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Kuseyri Hürriyet Caddesi Antakya](https://www.google.com/search?tbm=isch&q=Kuseyri+H%C3%BCrriyet+Caddesi+Antakya)
- **Bereket Family House, Antakya**. Begun in 1934 and finished in 1937 by masons from Aleppo ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)). Its address and state were not found. A "Saffet Bereket Konağı" on Hürriyet Caddesi is dated to the 1920s ([Özkan, Hürriyet Caddesi](https://akmb.gov.tr/wp-content/uploads/2026/06/59-Servet-OZKAN.pdf)); it is unclear whether that is the same house.
  - Maps: [Google Maps: Bereket Konağı, Antakya, Turkey](https://www.google.com/maps/search/?api=1&query=Bereket+Kona%C4%9F%C4%B1,+Antakya,+Turkey)
  - Commons: [Commons: Old style houses in Antakya](https://commons.wikimedia.org/wiki/Category:Old_style_houses_in_Antakya) (category for the type, not for this building alone)
  - Images: [Google Images: Bereket Konağı Antakya](https://www.google.com/search?tbm=isch&q=Bereket+Kona%C4%9F%C4%B1+Antakya)
- **House on plot 1223, Kurtuluş Caddesi, Antakya**. A new front on an old body, from the widening of 1928–35 ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)). Its state after 2023 was not found.
  - Maps: [Google Maps: Kurtuluş Caddesi, Antakya, Turkey](https://www.google.com/maps/search/?api=1&query=Kurtulu%C5%9F+Caddesi,+Antakya,+Turkey)
  - Commons: [Commons: Kurtuluş Caddesi (Antakya)](https://commons.wikimedia.org/wiki/Category:Kurtulu%C5%9F_Caddesi_%28Antakya%29) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Kurtuluş Caddesi tarihi evler Antakya](https://www.google.com/search?tbm=isch&q=Kurtulu%C5%9F+Caddesi+tarihi+evler+Antakya)

#### 12. Nano Banana 3 prompt

> A street corner on Hürriyet Caddesi in Antakya, about 1933. Draw a rounded corner block of two and a half storeys; a roof of red Marseille tiles beside a small terrace; grey-white plastered upper walls with cream limestone carving round the openings; tall rectangular windows with slatted wooden shutters; French balconies with iron railings; a high ground floor of timber shop fronts with blank signboards; behind it an older courtyard house, dressed stone below and timber frame above, under a hipped roof of curved tiles; pigeon niches high in its wall; a narrow side lane paved in stone with a sunken drain and thin footways. Leave out later storeys, plastic windows, tram rails and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources

- [Rifaioğlu, 2021: Antakya houses under the French mandate (METU JFA)](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf): dates, architects, fronts, materials and the widening of Kurtuluş Caddesi.
- [Emir, 2006: Kuseyri House, Antakya (ITU thesis)](https://polen.itu.edu.tr/server/api/core/bitstreams/356e557d-6e88-49bb-9170-27afc3b1c8c5/content): rooms, ceilings, dates, lanes and passage of the Kuseyri House.
- [Karakuş et al., 2024: damage survey of registered buildings in Antakya](https://dergipark.org.tr/en/download/article-file/3754811): damage level of each registered building in 2023.
- [Dönmez & Uşma, 2023: two Antakya houses](https://dergipark.org.tr/en/download/article-file/3128517): walls and roofs of two courtyard houses.
- [Soysal et al.: timber parts of Antakya houses](https://core.ac.uk/download/267827538.pdf): sizes of windows and doors, painted wood.
- [Yürük, 2023: fourteen houses in Antakya (METU thesis)](https://open.metu.edu.tr/bitstream/handle/11511/104522/Final_Tugce_Yuruk_MScThesis_%20%281%29.pdf): high ground floors, low upper floors, projecting upper storeys.
- [Bozyigit et al. (UCL): historic buildings of Hatay after the earthquakes](https://discovery.ucl.ac.uk/10191887/1/manuscript_R1.pdf): wall heights, thickness and damage grades.
- [Özkan (Atatürk Kültür Merkezi): a lost corner building on Hürriyet Caddesi](https://akmb.gov.tr/wp-content/uploads/2026/06/59-Servet-OZKAN.pdf): a corner building with shops, its roof and render, and the Kuseyri Building.
- [Dedeoğlu, 2025: earthquake damage to historic buildings in Hatay](https://www.mdpi.com/2076-3417/15/17/9704): date and loss of the cinema, later Assembly building.
- [TRT Haber, 14 December 2023: the governor's office](https://www.trthaber.com/haber/turkiye/hatayin-turkiyeye-katiliminin-oylandigi-valilik-binasi-yeniden-insa-edilecek-820679.html): dates and damage of the governor's office.
- [GZT: historic buildings of Hatay rebuilt](https://www.gzt.com/tarih/hatayda-depremde-zarar-goren-tarihi-yapilar-yenilendi-4016641): reconstructions reopened in 2025.
- [Euronews, 27 November 2026: restorations in Hatay](https://tr.euronews.com/2026/11/27/hatayin-tarihi-mirasi-yeniden-ayaga-kalkiyor-20-eser-restorasyon-sonrasi-acildi): restoration count for Hatay.
- [Commons: Building of the National Assembly of Hatay State](https://commons.wikimedia.org/wiki/Category:Building_of_the_National_Assembly_of_Hatay_State): outline before 2023 and the ruin.
- [Commons: Hatay Valiliği](https://commons.wikimedia.org/wiki/Category:Hatay_Valili%C4%9Fi): pale stone and clock gable.
- [Commons: Saray Caddesi (Antakya)](https://commons.wikimedia.org/wiki/Category:Saray_Caddesi_%28Antakya%29): shutters, balconies and shop fronts.
- [Commons: Decorated buildings (Antakya)](https://commons.wikimedia.org/wiki/Category:Decorated_buildings_%28Antakya%29): plastered fronts and the rounded corner.

#### 14. Confidence

**Confidence: Medium.** Look, dates, architects and the state of the main public buildings after 2023 are well sourced, but the state of the last four examples is unclear or was not found. Sizes are thin: ceiling heights come from one house, and avenue front widths, balcony depths, roof pitch and outside paint colours were not found.

### TR-22 · Erzurum stone house with timber bands (*Erzurum evi*)

**Category:** Regional or vernacular
**At a glance:** A flat-topped cube of rough grey stone tied with dark timber bands, nearly blind below, with a jutting upper floor and a row of beam ends under a heavy roof edge.

#### 1. Name and local term

- **Main term.** *Erzurum evi*, the Erzurum house. The heart of its plan is the *tandırevi*, a kitchen with a floor oven, found in 180 of 224 houses studied ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)).
- **Kitchen roof.** *Kırlangıç kubbe* (swallow dome) or *tüteklikli örtü*: crossed timbers that step up to a smoke hole ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)).

Style, not building type: stone walls with timber bands under a flat earth roof mark plain town houses, large mansions and a coffee house alike.

#### 2. Regions and period

- **Where.** The city of Erzurum; most examples stand in the Rabia Ana and Kazım Karabekir Paşa quarters ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).
- **How long.** Of the 224 houses, 151 are of the 19th century, 49 of 1900 to 1925 and 12 of 1925 to 1950 ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)).
- **Years carved in stone.** Twelve houses have inscriptions of 1905 to 1935. Four are listed as standing, all of 1905 to 1909; only one of the twelve, of 1933, is later than 1912 ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)). The look to copy is therefore that of about 1890 to 1912 (our reading).
- **Full stone fronts.** One study dates them to between 1890 and 1910 ([Sağlam 2022: fronts of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/3952976)).

#### 3. Building types

- **Town house.** Two storeys in 217 of 224 cases ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)); in a later survey 5 of 19 also have a basement ([Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786)).
- **Mansion (*konak*).** Such as Müceldili ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)).
- **Coffee house.** Bıdık Süleyman Kahvehanesi, early 20th century ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)).
- **Attached stable (*ahır*) and hay store (*merek*).** Built until the first half of the 20th century ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)).

#### 4. Silhouette and roof

- **Flat earth roof.** On 202 of 224 fronts; the other 22 have a terrace or a pitched roof. Terraces and roof storeys begin in the early 20th century ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)).
- **Hipped roofs today.** Photographs show low hipped roofs on old houses ([Commons: Traditional houses in Erzurum](https://commons.wikimedia.org/wiki/Category:Traditional_houses_in_Erzurum)). These are mostly later: 18 of 19 surveyed houses had earth roofs at first, and restored ones got hipped roofs of sheet metal ([Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786)).
- **For the kit, flat.** Use the flat earth roof for 1905 to 1935. It covers nine fronts in ten in the large count (202 ÷ 224 = 90 per cent) ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)) and was the first roof of 18 of 19 houses in the later survey ([Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786)); the hipped metal roof mostly came with restoration. Our estimate: at most one house in ten with a low pitched roof.
- **Roof edge.** Beams stick out about 40 cm ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)); profiled stone slabs form the cornice to the street ([Gündoğdu: Erzurum houses in general](https://dergipark.org.tr/en/download/article-file/28525)).
- **Jutting upper floor.** 85 of 224 houses have a whole projecting storey, 54 several projections, 36 a single or corner one, and 49 none ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)).
- **Kitchen dome.** It lies at the back, out of sight of the street ([Sağlam 2022: fronts of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/3952976)), with a skylight at its top ([Kukaraç and Aktemur: modernisation of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/28631)). Our estimate: a low mound on the yard side.
- **Chimney.** Brick in geometric patterns, over the kitchen ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)); a traveller of 1842 saw chimneys rise about 60 cm above the roof ([Tozlu and Küçükuğurlu: Erzurum houses in records](https://dergipark.org.tr/en/download/article-file/32578)).

#### 5. Facade

- **Wall.** Cut stone at the corners and round doors and windows, rubble between ([Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786)).
- **Timber bands (*ahşap hatıl*).** The most common pattern, 6 of 19 houses, has one band below and one above the windows; others have more, or none ([Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786)). Photographs show bands about every 60 to 70 cm in both storeys, judged by eye ([Commons: Traditional houses in Erzurum](https://commons.wikimedia.org/wiki/Category:Traditional_houses_in_Erzurum)). For the kit, take the two-band wall as the standard and the close bands as a variant.
- **Ground floor.** Small slits that widen inwards ([Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786)) in an otherwise blind wall ([Gündoğdu: Erzurum houses in general](https://dergipark.org.tr/en/download/article-file/28525)).
- **Upper windows.** Upright, with two pairs of leaves, one opening in and one out, and an iron grille between them ([Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786)).
- **Door.** Two leaves clad in sheet metal, with a light in the door or above it ([Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786)).

**Palette:** grey *boztaş* walls, black *karataş* base, reddish pink *kamber* stone on wealthier houses ([Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786)), dark bands and window frames ([Sağlam 2022: fronts of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/3952976)), brick chimneys (reading of the sources; grey stone and dark bands also from photographs).

#### 6. Signature details

- **Stone panel.** Over the entrance, in a pair beside it, or under the eaves above the upper windows ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)). For the kit, a blank reddish panel.
- **Underside of the bay.** Wooden brackets ([Gündoğdu: Erzurum houses in general](https://dergipark.org.tr/en/download/article-file/28525)) and a wooden diamond pattern at the Yaşar İkizler House ([Köşklü and Kındığılı 2018: Yaşar İkizler House](https://dergipark.org.tr/en/download/article-file/549056)).
- **Stepped timber dome.** Five tiers at the İkizler House ([Köşklü and Kındığılı 2018: Yaşar İkizler House](https://dergipark.org.tr/en/download/article-file/549056)).
- **Stone water spouts (*çörten*).** Square or round, on some houses ([Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786)).

**Street furniture:** a gas-oil lantern at a house entrance, which a deed of March 1911 binds one owner to keep burning until morning; a plan of 1910 for electric street lights came to nothing ([Küçükuğurlu 2025: lighting in Ottoman Erzurum](https://dergipark.org.tr/en/download/article-file/4838882)). Paving, signs and benches are not documented online.

#### 7. Typical proportions

| Element | Figure | Where |
| --- | --- | --- |
| Ground floor | about 3.80 m (3.82 in the abstract) | average ([Sağlam and Yurttaş 2020](https://dergipark.org.tr/en/download/article-file/956979)) |
| Upper floor | 3.50 m (3.47 in the abstract) | average ([Sağlam and Yurttaş 2020](https://dergipark.org.tr/en/download/article-file/956979)) |
| Upper rooms, clear height | 2.84 to 2.93 m | Yaşar İkizler House ([Köşklü and Kındığılı 2018](https://dergipark.org.tr/en/download/article-file/549056)) |
| Window | 90 × 150 cm | average ([Sağlam and Yurttaş 2020](https://dergipark.org.tr/en/download/article-file/956979)) |
| Depth of the bay | 40 to 100 cm | 19 houses ([Çakıcı and Başaran 2026](https://dergipark.org.tr/tr/download/article-file/4862786)) |
| Round roof beams | 34 cm | general ([Sağlam and Yurttaş 2020](https://dergipark.org.tr/en/download/article-file/956979)) |
| Plot; ground floor; upper floor | 290; 155; 110 m² | averages ([Sağlam and Yurttaş 2020](https://dergipark.org.tr/en/download/article-file/956979)) |

- **Roof thickness.** Clay 10, earth 30, meadow soil 8, matting 5, boards 2.5, battens 5 × 10 and beams 34 cm ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)). By our sum that is about 95 to 100 cm.
- **Walls.** They get thinner from bottom to top ([Kukaraç and Aktemur: modernisation of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/28631)); no thickness is given.

**Kit fit:** the source does not say whether its averages run from floor to floor. If they do, as the lower clear rooms of the İkizler House suggest, the upper floor is exactly one 350 cm storey, and the ground floor is one storey on a 30 cm base (350 + 30 = 380 cm). Estimates: two 90 cm windows fit a 400 cm bay and leave 220 cm of wall; with a 90 cm sill the two timber bands sit at 90 and 240 cm (90 + 150). Use bay pieces of 50 and 100 cm and a roof edge up to 100 cm deep.

#### 8. Damaged and ruined look

- **How many.** Of the 224 houses 49 are derelict and 11 changed beyond recognition ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)).
- **Upper floor first.** The İbrahim Uçar House, Hacı Ali Sokak 42, has lost its upper floor ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).
- **A door front alone.** Of the Korukçular House only the entrance front and part of the garden wall stand ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).
- **Ruin model.** Nusret Gedik House, listed as very ruined ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).
- **Fallen roof (estimate from its layers).** A mound of clay and earth over snapped round beams.

#### 9. Weathering and vegetation

- **Snow.** It was swept off the flat roofs by hand ([Gündoğdu: Erzurum houses in general](https://dergipark.org.tr/en/download/article-file/28525)).
- **Eaves.** At the abandoned İkizler House they survive only in part ([Köşklü and Kındığılı 2018: Yaşar İkizler House](https://dergipark.org.tr/en/download/article-file/549056)).
- **Plants.** Not documented online.

#### 10. Architects and builders

- **No names.** Our sources name no architect or master builder. One study puts the round windows on some fronts down to craftsmen of the minorities ([Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786)).

#### 11. Real examples

- **Saklı Konak, Taş Ambarlar Sokak 11, Erzurum**. Dated 1905 on a reddish panel over the south entrance; listed as standing ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).
  - Maps: [Google Maps: Saklı Konak, Taş Ambarlar Sokak 11, Erzurum, Turkey](https://www.google.com/maps/search/?api=1&query=Sakl%C4%B1+Konak,+Ta%C5%9F+Ambarlar+Sokak+11,+Erzurum,+Turkey)
  - Commons: [Commons: Traditional houses in Erzurum](https://commons.wikimedia.org/wiki/Category:Traditional_houses_in_Erzurum) (category for the type, not for this building alone)
  - Images: [Google Images: Saklı Konak Erzurum](https://www.google.com/search?tbm=isch&q=Sakl%C4%B1+Konak+Erzurum)
- **Kullebiler House, Palandöken Caddesi 10, Erzurum**. Dated 1909, with a pair of panels beside the entrance; listed as standing ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).
  - Maps: [Google Maps: Palandöken Caddesi 10, Erzurum, Turkey](https://www.google.com/maps/search/?api=1&query=Paland%C3%B6ken+Caddesi+10,+Erzurum,+Turkey)
  - Commons: [Commons: Traditional houses in Erzurum](https://commons.wikimedia.org/wiki/Category:Traditional_houses_in_Erzurum) (category for the type, not for this building alone)
  - Images: [Google Images: Kullebiler Evi Erzurum](https://www.google.com/search?tbm=isch&q=Kullebiler+Evi+Erzurum)
- **Terzi Yusuf Efendi House, Şadırlı Sokak 30, Erzurum**. Dated 1907 inside, in the kitchen; restored in 2018 ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).
  - Maps: [Google Maps: Şadırlı Sokak 30, Erzurum, Turkey](https://www.google.com/maps/search/?api=1&query=%C5%9Ead%C4%B1rl%C4%B1+Sokak+30,+Erzurum,+Turkey)
  - Commons: [Commons: Traditional houses in Erzurum](https://commons.wikimedia.org/wiki/Category:Traditional_houses_in_Erzurum) (category for the type, not for this building alone)
  - Images: [Google Images: Terzi Yusuf Efendi Evi Erzurum](https://www.google.com/search?tbm=isch&q=Terzi+Yusuf+Efendi+Evi+Erzurum)
- **Nusret Gedik House, Sadrettin Konevi Sokak 42, Erzurum**. Dated 1908 by a panel under the cornice that is now gone; very ruined ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).
  - Maps: [Google Maps: Sadrettin Konevi Sokak 42, Erzurum, Turkey](https://www.google.com/maps/search/?api=1&query=Sadrettin+Konevi+Sokak+42,+Erzurum,+Turkey)
  - Commons: [Commons: Traditional houses in Erzurum](https://commons.wikimedia.org/wiki/Category:Traditional_houses_in_Erzurum) (category for the type, not for this building alone)
  - Images: [Google Images: Nusret Gedik Evi Erzurum](https://www.google.com/search?tbm=isch&q=Nusret+Gedik+Evi+Erzurum)
- **Hafız Osman Mansion, Kasımpaşa Cami Sokak 10, Erzurum**. Stand-in, 1904. Panel over the door; restored in 2017 to 2020 ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).
  - Maps: [Google Maps: Hafız Osman Konağı, Kasımpaşa Cami Sokak 10, Erzurum, Turkey](https://www.google.com/maps/search/?api=1&query=Haf%C4%B1z+Osman+Kona%C4%9F%C4%B1,+Kas%C4%B1mpa%C5%9Fa+Cami+Sokak+10,+Erzurum,+Turkey)
  - Commons: [Commons: Mansions in Erzurum](https://commons.wikimedia.org/wiki/Category:Mansions_in_Erzurum) (category for the type, not for this building alone)
  - Images: [Google Images: Hafız Osman Konağı Erzurum](https://www.google.com/search?tbm=isch&q=Haf%C4%B1z+Osman+Kona%C4%9F%C4%B1+Erzurum)
- **Boybeyi Hacı Yusuf Bey House, Kurşunlu Cami Sokak 20, Erzurum**. Stand-in, 1904. Limestone panel above the door light; restored in 2020 ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).
  - Maps: [Google Maps: Kurşunlu Cami Sokak 20, Erzurum, Turkey](https://www.google.com/maps/search/?api=1&query=Kur%C5%9Funlu+Cami+Sokak+20,+Erzurum,+Turkey)
  - Commons: [Commons: Traditional houses in Erzurum](https://commons.wikimedia.org/wiki/Category:Traditional_houses_in_Erzurum) (category for the type, not for this building alone)
  - Images: [Google Images: Boybeyi Hacı Yusuf Bey Evi Erzurum](https://www.google.com/search?tbm=isch&q=Boybeyi+Hac%C4%B1+Yusuf+Bey+Evi+Erzurum)
- **Müceldili Mansion, Esatpaşa Cami Sokak 2, Erzurum**. Stand-in, 1901 to 1903. The large mansion, with two panels at the north entrance; listed as standing ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).
  - Maps: [Google Maps: Müceldili Konağı, Esatpaşa Cami Sokak 2, Erzurum, Turkey](https://www.google.com/maps/search/?api=1&query=M%C3%BCceldili+Kona%C4%9F%C4%B1,+Esatpa%C5%9Fa+Cami+Sokak+2,+Erzurum,+Turkey)
  - Commons: [Commons: Müceldili Konağı](https://commons.wikimedia.org/wiki/Category:M%C3%BCceldili_Kona%C4%9F%C4%B1) (category for the building)
  - Images: [Google Images: Müceldili Konağı Erzurum](https://www.google.com/search?tbm=isch&q=M%C3%BCceldili+Kona%C4%9F%C4%B1+Erzurum)
- **Rıza Avcı House, Medine Caddesi 20, Erzurum**. Stand-in, 1901. Arched entrance with a panel; standing but badly ruined ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).
  - Maps: [Google Maps: Medine Caddesi 20, Erzurum, Turkey](https://www.google.com/maps/search/?api=1&query=Medine+Caddesi+20,+Erzurum,+Turkey)
  - Commons: [Commons: Traditional houses in Erzurum](https://commons.wikimedia.org/wiki/Category:Traditional_houses_in_Erzurum) (category for the type, not for this building alone)
  - Images: [Google Images: Rıza Avcı Evi Erzurum](https://www.google.com/search?tbm=isch&q=R%C4%B1za+Avc%C4%B1+Evi+Erzurum)
- **Yaşar İkizler House, 1. Çeşme Sokak, Erzurum**. Stand-in, 1891 or 1892. The measured house: two storeys, four windows in front and narrow ones at the corners of the bay; abandoned ([Köşklü and Kındığılı 2018: Yaşar İkizler House](https://dergipark.org.tr/en/download/article-file/549056)).
  - Maps: [Google Maps: 1. Çeşme Sokak, Rabia Ana Mahallesi, Erzurum, Turkey](https://www.google.com/maps/search/?api=1&query=1.+%C3%87e%C5%9Fme+Sokak,+Rabia+Ana+Mahallesi,+Erzurum,+Turkey)
  - Commons: [Commons: Traditional houses in Erzurum](https://commons.wikimedia.org/wiki/Category:Traditional_houses_in_Erzurum) (category for the type, not for this building alone)
  - Images: [Google Images: Yaşar İkizler Evi Erzurum](https://www.google.com/search?tbm=isch&q=Ya%C5%9Far+%C4%B0kizler+Evi+Erzurum)

#### 12. Nano Banana 3 prompt

> A short row of two-storey stone houses in the Rabia Ana quarter of Erzurum, eastern Turkey, in the winter of 1911. Draw rough grey stone walls with cut corner stones; a nearly blind ground floor with small slit windows; an upper floor jutting out along the whole front on wooden brackets; one dark timber band below and one above the upper windows; four upright windows with dark frames; a double door clad in sheet metal; a blank reddish stone panel over it; a thick flat earth roof with a row of round beam ends; a short patterned brick chimney at the back; one oil lantern beside a door; swept snow in the lane. Leave out pitched metal roofs, electric street lamps and plastic windows. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources

- [Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979): counts, storey heights, windows, roof layers.
- [Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786): bands, bays, stones, doors of 19 houses.
- [Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022): dates, addresses and state of the examples.
- [Köşklü and Kındığılı 2018: Yaşar İkizler House](https://dergipark.org.tr/en/download/article-file/549056): the measured house.
- [Sağlam 2022: fronts of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/3952976): dates of the stone fronts, dark bands, place of the kitchen dome.
- [Gündoğdu: Erzurum houses in general](https://dergipark.org.tr/en/download/article-file/28525): cornice, blind ground floor, brackets, snow.
- [Kukaraç and Aktemur: modernisation of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/28631): walls, skylight.
- [Tozlu and Küçükuğurlu: Erzurum houses in records](https://dergipark.org.tr/en/download/article-file/32578): chimney height in 1842.
- [Küçükuğurlu 2025: lighting in Ottoman Erzurum](https://dergipark.org.tr/en/download/article-file/4838882): lanterns and street lighting.
- [Commons: Traditional houses in Erzurum](https://commons.wikimedia.org/wiki/Category:Traditional_houses_in_Erzurum): look of the walls and roofs today.

#### 14. Confidence

**Confidence: High.** Storeys, windows, roof and bays rest on counts of 224 and 19 houses, and nine examples have an address and a year, four of them in the period. Wall thickness, band size, door sizes and planting are missing.

### Considered and not given a slot: The regions

- **Trabzon merchant's villa.** The strongest candidate without a slot: tall detached villas above the Black Sea. The later Atatürk Köşkü has a basement, two high floors and an attic, with the ridge about 17 m up ([Sağlam 2025: Atatürk Köşkü, Trabzon](https://dergipark.org.tr/tr/download/article-file/3944952)); Kostaki Mansion, with three levels, a basement and an attic, dates from the early 1900s ([Wikipedia: Trabzon Museum](https://en.wikipedia.org/wiki/Trabzon_Museum)). Only a few buildings of the kind are documented and no source gives a window size, a front length or a roof pitch. It could be swapped in as a landmark.
- **Mersin and Adana town house with a lookout room (*cihannümalı ev*).** An attached, deep and narrow house in Mersin: two floors of cut stone with a timber lookout floor on top, under French tiles ([Yılmaz 2005, METU thesis: a house in Mersin](https://etd.lib.metu.edu.tr/upload/12606336/index.pdf)). Its windows are measured, about 91 × 177 cm and 104 × 195 cm in the same thesis, but hardly any house has a firm date. It could be swapped in for a harbour town in the south.
- **Edirne Kaleiçi, Antalya, Tirilye and Muğla houses.** Folded into the timber-frame house as variants (TR-11).
- **Bodrum's cube house and Harran's beehive house.** Dropped after a first look, because nothing was dated to the period. Not researched further.
- **İskenderun.** The only documented block, the People's House of 1939–40, is outside the period and plain ([Harman Aslan and Diker 2025: İskenderun People's House](https://dergipark.org.tr/tr/download/article-file/4883326)).

## Railways, piers and industry

Five building sets for the working side of the period. The railway station of 1905 to 1915 (TR-19) and the tiled ferry pier (TR-20) are the public face; the power station with its first sugar-factory cousins (TR-21), the oil and soap works of the Aegean coast (TR-24) and the Soviet-designed textile works at Kayseri and Nazilli (TR-23) are the machine side. They are archetypes rather than styles, and each takes its sizes mainly from one well-documented building or site.

| Code | Style | Category | Silhouette in one line | Real storey vs 350 cm | Confidence |
|---|---|---|---|---|---|
| TR-19 | Railway station of 1905 to 1915 | Industrial or infrastructure 1870–1939 | Two-storey yellow or cut-stone block under a wide tiled hipped roof, low wings and a platform arcade | 336 cm and a 355 cm room height, only from one office at Çumra: roughly fits; the terminus is far taller | Medium |
| TR-20 | National-style ferry pier and station | Industrial or infrastructure 1870–1939 | Low stone pavilion on the water with pointed arches, wide tiled eaves and a small dome; stations add two towers | 436 to 442 cm on the ground floor of the one measured pier; about 470 cm with the floor (estimate), a third taller | Medium |
| TR-21 | Power station, gasworks and works hall, with the first sugar factories as a variant | Industrial or infrastructure 1870–1939 | Long brick hall with a steep slate gable, tall arched windows and iron chimneys beside a compact brick office block | Clear rooms of 300 to 400 cm, office storeys of about 417 cm: a fifth taller | Medium |
| TR-23 | Soviet-designed textile works (Kayseri, Nazilli) | Industrial or infrastructure 1870–1939 | One enormous, very low concrete hall under a sawtooth or half-vault roof with north light, long stone-filled sheds beside it | Halls 5 to 9.15 m high, about one and a half to two and a half storeys; housing heights unknown | Medium |
| TR-24 | Aegean stone oil and soap works with chimney | Industrial or infrastructure 1870–1939 | Long two-storey shed, stone below and brick above, under a low tiled roof with one slim brick chimney at the wall | About 375 to 400 cm a storey (estimate): 25 to 50 cm taller | Medium |

### TR-19 · Railway station of 1905 to 1915 (*istasyon binası*, *gar*)

**Category:** Industrial or infrastructure 1870–1939
**At a glance:** A compact two-storey block under a wide tiled hipped roof with deep timber eaves, lower wings to the left and right, and an arcade along the platform.

#### 1. Name and local term
- **Terms.** *İstasyon binası* or *yolcu binası* is the passenger building, *gar* a big-city station and *lojman* the staff house; those at Konya are known as *Alman Evleri*, "German houses" ([Yavuzarslan 2023](https://dergipark.org.tr/en/download/article-file/2474200)).
- **Type plans.** The Anatolian and Baghdad railways built to first-class and second-class plans ([Yıldırım 2012](https://dergipark.org.tr/en/download/article-file/43834)); a third-class plan served the small stops ([Kolay et al., Katma station](https://akmb.gov.tr/wp-content/uploads/2024/02/64-Emre-KOLAY-Servet-OZKAN-F.-Mine-TEMIZ-Yok-Olmaya-Yuz-Tutan-Bir-Miras-Afrin-Katma-Tren-Istasyonu.pdf)).

Style, not building type: an industrial archetype built around the railway station, which earns a slot because one manner also covers goods sheds, staff houses, water towers and a company office.

#### 2. Regions and period
- **Regions.** Asian Istanbul, Thrace, Balıkesir, the Konya and Adana plains and the Taurus (field 11).
- **More than one company.** The Smyrna Cassaba Railway built Balıkesir ([Wikipedia, Balıkesir station](https://en.wikipedia.org/wiki/Bal%C4%B1kesir_railway_station)); the Rumeli or Oriental Railways built Kırklareli ([Güven 2022](https://acikerisim.fsm.edu.tr/bitstreams/5c7bef78-e948-4414-a36b-ca68f120ea66/download)).
- **Period.** 1906 to about 1915; most dated examples below fall between 1910 and 1912. The large stations at Ankara and Eskişehir (1889) and Konya (1895) are older parents ([Yıldırım 2012](https://dergipark.org.tr/en/download/article-file/43834)).

#### 3. Building types
- **Line station.** The third-class plan was drawn for the Konya to Bulgurlu section and used at Çumra, Arkören and other stops ([Kolay et al., Katma station](https://akmb.gov.tr/wp-content/uploads/2024/02/64-Emre-KOLAY-Servet-OZKAN-F.-Mine-TEMIZ-Yok-Olmaya-Yuz-Tutan-Bir-Miras-Afrin-Katma-Tren-Istasyonu.pdf)).
- **Suburban station.** Kızıltoprak, Feneryolu, Erenköy, Bostancı, Maltepe and Kartal are close in style and date from about 1910 ([Kösebay Erkan and Ahunbay 2008](https://core.ac.uk/download/230192931.pdf)).
- **Yard set.** Kırklareli had twelve buildings, among them a goods store, engine shed, water tower, engineer's house and laundry ([Yıldız 2017](https://muhendislik.cu.edu.tr/tr/Dergi/(32_4_2017)/05.pdf)).

#### 4. Silhouette and roof
- **Basic outline.** A two-storey middle block stands between two one-storey wings, under hipped roofs in Marseille tile ([Kolay et al.](https://akmb.gov.tr/wp-content/uploads/2024/02/64-Emre-KOLAY-Servet-OZKAN-F.-Mine-TEMIZ-Yok-Olmaya-Yuz-Tutan-Bir-Miras-Afrin-Katma-Tren-Istasyonu.pdf), describing Katma of 1912, now in Syria, and naming the Turkish stations of the same plan). Zeytinli, Dörtyol, Mardin and others have flat terraces on the wings (same source).
- **Deep eaves.** Yenice and Zeytinli are compact boxes with a wide hipped roof on deep timber eaves and a lower goods shed on one side ([Akpolat 2004](https://dergipark.org.tr/tr/download/article-file/619289)). No source gives the depth or the pitch.
- **Gabled variant.** Photographs show Balıkesir gabled ([Commons: Balıkesir railway station](https://commons.wikimedia.org/wiki/Category:Bal%C4%B1kesir_railway_station)) and Kırklareli with a gabled middle ([Commons: Kırklareli railway station](https://commons.wikimedia.org/wiki/Category:K%C4%B1rklareli_railway_station)).
- **Big southern station.** Adana has a symmetrical U plan, tower-like corners and a wide hipped tile roof ([Şenyiğit and Erten 2011](https://dergipark.org.tr/en/download/article-file/211395)).
- **Terminus.** Haydarpaşa has two towers flanking the front and hipped slate roofs over a lopsided U plan ([ICCAUA journal, Haydarpaşa](https://journal.iccaua.com/jiccaua/article/download/381/373/830)).

#### 5. Facade
- **Render and stone.** Adana wears yellow render with white cut-stone corners, and Zeytinli yellow render with white openings ([Şenyiğit and Erten 2011](https://dergipark.org.tr/en/download/article-file/211395)). The third-class plan has rubble walls faced in rough bossed stone ([Kolay et al.](https://akmb.gov.tr/wp-content/uploads/2024/02/64-Emre-KOLAY-Servet-OZKAN-F.-Mine-TEMIZ-Yok-Olmaya-Yuz-Tutan-Bir-Miras-Afrin-Katma-Tren-Istasyonu.pdf)).
- **Burgundy set.** Kırklareli was dark burgundy, yellow and cream before its restoration ([Güven 2022](https://acikerisim.fsm.edu.tr/bitstreams/5c7bef78-e948-4414-a36b-ca68f120ea66/download)); today it is yellow with bright red surrounds and corner strips ([Commons: Kırklareli railway station](https://commons.wikimedia.org/wiki/Category:K%C4%B1rklareli_railway_station)).
- **Openings.** Adana's entrance has three large pointed arches between two tile panels ([Akpolat 2004](https://dergipark.org.tr/tr/download/article-file/619289)). Çumra has flat segmental arches with a raised keystone at ground level ([Sungur and Koç 2025](https://dergipark.org.tr/en/download/article-file/4059356)).
- **Storeys.** Line stations have two; Adana has three towards the square and two towards the platform ([Şenyiğit and Erten 2011](https://dergipark.org.tr/en/download/article-file/211395)).

**Palette:** ochre-yellow render with white trim; a second set of burgundy, yellow and cream; bare cut stone; red Marseille tile; at Haydarpaşa only, slate and a stone that the source calls yellow-green, though photographs show it dark grey-brown today ([Commons: Exterior of Haydarpaşa Terminal](https://commons.wikimedia.org/wiki/Category:Exterior_of_Haydarpa%C5%9Fa_Terminal)). This is a reading of the sources and photographs; no paint names or hex values were found.

#### 6. Signature details
- **Painted eaves.** The *geniş ahşap saçak*, the deep timber eaves, carry painted geometric patterns underneath at Adana and Zeytinli ([Şenyiğit and Erten 2011](https://dergipark.org.tr/en/download/article-file/211395)).
- **Platform arcade.** The *revak*, or arcade, has five piers and four arches at Yenice and Zeytinli ([Akpolat 2004](https://dergipark.org.tr/tr/download/article-file/619289)); Zeytinli's is of brown knotted stone ([Şenyiğit and Erten 2011](https://dergipark.org.tr/en/download/article-file/211395)), and photographs show Yenice's arches pointed ([Commons: Yenice railway station](https://commons.wikimedia.org/wiki/Category:Yenice_railway_station_%28Mersin%29)).
- **Outside stairs.** Yenice has two matching ones at the back ([Akpolat 2004](https://dergipark.org.tr/tr/download/article-file/619289)); photographs show one at Zeytinli ([Commons: Zeytinli railway station](https://commons.wikimedia.org/wiki/Category:Zeytinli_railway_station)).
- **Few canopies.** On the Haydarpaşa suburban line every platform canopy except Erenköy's was built after 1933 ([Kösebay Erkan and Ahunbay 2008](https://core.ac.uk/download/230192931.pdf)). Adana has a zinc one on steel joists ([Şenyiğit and Erten 2011](https://dergipark.org.tr/en/download/article-file/211395)).

**Street furniture:** a station bell on the east front at Kırklareli ([Güven 2022](https://acikerisim.fsm.edu.tr/bitstreams/5c7bef78-e948-4414-a36b-ca68f120ea66/download)); a water tower there with a round stone base and cylindrical metal tank ([Yıldız 2017](https://muhendislik.cu.edu.tr/tr/Dergi/(32_4_2017)/05.pdf)); a clock with Arabic-script numerals at Haydarpaşa, changed after the alphabet reform ([ICCAUA journal, Haydarpaşa](https://journal.iccaua.com/jiccaua/article/download/381/373/830)). Lamps, benches, signals and name boards are not documented online.

#### 7. Typical proportions
No storey height, window or door size of a line station was found online. The footprint, storey heights, windows and doors below come only from one building, the irrigation office at Çumra, which is not a station but is by the same railway works.

| Element | Figure | Building and source |
|---|---|---|
| Footprint | 15.75 × 12.25 m | Çumra office ([Sungur and Koç 2025](https://dergipark.org.tr/en/download/article-file/4059356)) |
| Ground floor; first-floor room height | 336 cm; 355 cm | same |
| Basement; attic | 190 cm; 255 cm | same |
| Windows; doors | 110 to 180 × 190 cm; 240 cm high | same |
| Outer walls | 50 cm; 50 to 60 cm | Çumra office (same); Adana and Yenice ([Şenyiğit and Erten 2011](https://dergipark.org.tr/en/download/article-file/211395)) |
| Goods store, usable area | 96 m² | Kırklareli ([Yıldız 2017](https://muhendislik.cu.edu.tr/tr/Dergi/(32_4_2017)/05.pdf)) |
| Goods shed eaves; ridge; door sill | about 4 m; 5.60 m; 70 cm | Tavşanlı, after 1927; the paper prints the ridge as "5.60 cm" ([Yarar 2019](https://dergipark.org.tr/tr/download/article-file/3666919)) |
| Entrance front; its wall | 71.09 m; 180 cm | Haydarpaşa ([ICCAUA journal](https://journal.iccaua.com/jiccaua/article/download/381/373/830)) |

**Kit fit:** the Çumra office fits 4 × 3 bays (16 × 12 m) and 350 cm storeys; the source calls 355 cm a room height, so with an assumed 30 cm floor that storey is about 385 cm (estimate). Haydarpaşa needs a tall variant: levels of +0.15, +5.45, +8.94 and +14.75 m ([ICCAUA journal](https://journal.iccaua.com/jiccaua/article/download/381/373/830)) give storeys of 530, 349 and 581 cm, so use one and a half kit storeys, 525 cm, for the two tall floors (estimate).

#### 8. Damaged and ruined look
- **Ruin model: Kırklareli before 2020.** After 29 empty years the roof timbers had rotted from wind damage and leaks, ceilings had sagged and fallen, plaster flaked, a timber stair had burned and sheet metal replaced doors ([Güven 2022](https://acikerisim.fsm.edu.tr/bitstreams/5c7bef78-e948-4414-a36b-ca68f120ea66/download)). The engine shed keeps only its walls ([Yıldız 2017](https://muhendislik.cu.edu.tr/tr/Dergi/(32_4_2017)/05.pdf)).
- **Roof loss.** An ammunition explosion on 6 September 1917 wrecked Haydarpaşa's roof, and a fire took it on 28 November 2010 (the paper also prints 15 November); under the slate are timber rafters on a steel truss ([ICCAUA journal, Haydarpaşa](https://journal.iccaua.com/jiccaua/article/download/381/373/830)).

#### 9. Weathering and vegetation
- **Damp from below.** Kırklareli's basement stood partly under water ([Yıldız 2017](https://muhendislik.cu.edu.tr/tr/Dergi/(32_4_2017)/05.pdf)); the Çumra office has a damp, decayed basement ([Sungur and Koç 2025](https://dergipark.org.tr/en/download/article-file/4059356)).
- **Faded render.** Zeytinli's yellow is faded today, as photographs show ([Commons: Zeytinli railway station](https://commons.wikimedia.org/wiki/Category:Zeytinli_railway_station)).
- **Plants.** Not documented for these yards.

#### 10. Architects and builders
- **Otto Ritter and Helmuth Cuno**, with the contractor Philipp Holzmann & Co.: Haydarpaşa ([ICCAUA journal, Haydarpaşa](https://journal.iccaua.com/jiccaua/article/download/381/373/830)).
- **Karl Kellermann, Hellmuth Cuno and Heinrich August Meissner:** the third-class stations, such as Çumra ([Kolay et al.](https://akmb.gov.tr/wp-content/uploads/2024/02/64-Emre-KOLAY-Servet-OZKAN-F.-Mine-TEMIZ-Yok-Olmaya-Yuz-Tutan-Bir-Miras-Afrin-Katma-Tren-Istasyonu.pdf)).
- **Alexandre Vallaury** (attribution uncertain): the Asian-side stations, in a source of 1907 only ([Kösebay Erkan and Ahunbay 2008](https://core.ac.uk/download/230192931.pdf)).

#### 11. Real examples
- **Haydarpaşa station, Kadıköy, Istanbul**. The terminus variant, by Otto Ritter and Helmuth Cuno: begun on 30 May 1906 and completed on 4 November 1909; its roof burned in 2010 and it has been under restoration since 2016 ([ICCAUA journal, Haydarpaşa](https://journal.iccaua.com/jiccaua/article/download/381/373/830)).
  - Maps: [Google Maps: Haydarpaşa Garı, Kadıköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Haydarpa%C5%9Fa+Gar%C4%B1,+Kad%C4%B1k%C3%B6y,+Istanbul,+Turkey)
  - Commons: [Commons: Exterior of Haydarpaşa Terminal](https://commons.wikimedia.org/wiki/Category:Exterior_of_Haydarpa%C5%9Fa_Terminal) (category for the building) · [Commons: History of Haydarpaşa Terminal](https://commons.wikimedia.org/wiki/Category:History_of_Haydarpa%C5%9Fa_Terminal) (category for the building)
  - Images: [Google Images: Haydarpaşa Garı Istanbul](https://www.google.com/search?tbm=isch&q=Haydarpa%C5%9Fa+Gar%C4%B1+Istanbul)
- **Adana station, Adana**. The big southern type, completed in 1912 ([Akpolat 2004](https://dergipark.org.tr/tr/download/article-file/619289)) or built in 1911 to 1916; it is in use, and its middle terrace was built up in the 1950s ([Şenyiğit and Erten 2011](https://dergipark.org.tr/en/download/article-file/211395)).
  - Maps: [Google Maps: Adana Garı, Adana, Turkey](https://www.google.com/maps/search/?api=1&query=Adana+Gar%C4%B1,+Adana,+Turkey)
  - Commons: [Commons: Adana Central Station](https://commons.wikimedia.org/wiki/Category:Adana_Central_Station) (category for the building)
  - Images: [Google Images: Adana Garı Adana](https://www.google.com/search?tbm=isch&q=Adana+Gar%C4%B1+Adana)
- **Yenice station, Yenice, Tarsus**. A line station of 1912 with a five-pier arcade, still in operation; the source calls it cut stone ([Şenyiğit and Erten 2011](https://dergipark.org.tr/en/download/article-file/211395)), while photographs show bright yellow render over dark red-brown piers today ([Commons: Yenice railway station](https://commons.wikimedia.org/wiki/Category:Yenice_railway_station_%28Mersin%29)).
  - Maps: [Google Maps: Yenice Tren İstasyonu, Yenice, Tarsus, Turkey](https://www.google.com/maps/search/?api=1&query=Yenice+Tren+%C4%B0stasyonu,+Yenice,+Tarsus,+Turkey)
  - Commons: [Commons: Yenice railway station (Mersin)](https://commons.wikimedia.org/wiki/Category:Yenice_railway_station_%28Mersin%29) (category for the building)
  - Images: [Google Images: Yenice Tren İstasyonu Tarsus](https://www.google.com/search?tbm=isch&q=Yenice+Tren+%C4%B0stasyonu+Tarsus)
- **Zeytinli station, Seyhan, Adana**. The kit model for the line station: built in 1910, yellow render, arcade and painted eaves, still in operation ([Şenyiğit and Erten 2011](https://dergipark.org.tr/en/download/article-file/211395)).
  - Maps: [Google Maps: Zeytinli Tren İstasyonu, Seyhan, Adana, Turkey](https://www.google.com/maps/search/?api=1&query=Zeytinli+Tren+%C4%B0stasyonu,+Seyhan,+Adana,+Turkey)
  - Commons: [Commons: Zeytinli railway station](https://commons.wikimedia.org/wiki/Category:Zeytinli_railway_station) (category for the building)
  - Images: [Google Images: Zeytinli Tren İstasyonu Adana](https://www.google.com/search?tbm=isch&q=Zeytinli+Tren+%C4%B0stasyonu+Adana)
- **Balıkesir station, Cumhuriyet Meydanı, Balıkesir**. The Aegean relative, built in 1912 by the Smyrna Cassaba Railway and in use ([Wikipedia, Balıkesir station](https://en.wikipedia.org/wiki/Bal%C4%B1kesir_railway_station)); photographs show two storeys of cut stone under a gable ([Commons: Balıkesir railway station](https://commons.wikimedia.org/wiki/Category:Bal%C4%B1kesir_railway_station)).
  - Maps: [Google Maps: Balıkesir Garı, Cumhuriyet Meydanı, Balıkesir, Turkey](https://www.google.com/maps/search/?api=1&query=Bal%C4%B1kesir+Gar%C4%B1,+Cumhuriyet+Meydan%C4%B1,+Bal%C4%B1kesir,+Turkey)
  - Commons: [Commons: Balıkesir railway station](https://commons.wikimedia.org/wiki/Category:Bal%C4%B1kesir_railway_station) (category for the building)
  - Images: [Google Images: Balıkesir Garı Balıkesir](https://www.google.com/search?tbm=isch&q=Bal%C4%B1kesir+Gar%C4%B1+Bal%C4%B1kesir)
- **Kırklareli station, İstasyon Mahallesi, Kırklareli**. The best source for a whole yard and its colours: built in 1910 to 1912, listed in 1990, last used in 1991 and restored in 2020 to 2022 ([Güven 2022](https://acikerisim.fsm.edu.tr/bitstreams/5c7bef78-e948-4414-a36b-ca68f120ea66/download)).
  - Maps: [Google Maps: Kırklareli Tren İstasyonu, İstasyon Mahallesi, Kırklareli, Turkey](https://www.google.com/maps/search/?api=1&query=K%C4%B1rklareli+Tren+%C4%B0stasyonu,+%C4%B0stasyon+Mahallesi,+K%C4%B1rklareli,+Turkey)
  - Commons: [Commons: Kırklareli railway station](https://commons.wikimedia.org/wiki/Category:K%C4%B1rklareli_railway_station) (category for the building) · [Commons: Kırklareli Train Station Water Reservoir](https://commons.wikimedia.org/wiki/Category:K%C4%B1rklareli_Train_Station_Water_Reservoir) (category for the building)
  - Images: [Google Images: Kırklareli Tren İstasyonu Kırklareli](https://www.google.com/search?tbm=isch&q=K%C4%B1rklareli+Tren+%C4%B0stasyonu+K%C4%B1rklareli)
- **Erenköy station, Kadıköy, Istanbul**. A suburban station of about 1910, the only one on its line with a canopy older than 1933 ([Kösebay Erkan and Ahunbay 2008](https://core.ac.uk/download/230192931.pdf)); it was reported closed in 2023 ([Cumhuriyet, 11 July 2023](https://www.cumhuriyet.com.tr/turkiye/marmaray-projesinden-sonra-tarihi-tren-istasyonlari-kapatildi-binalari-copluge-dondu-tarihe-vefasizlik-2098161)).
  - Maps: [Google Maps: Erenköy Tren İstasyonu, Kadıköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Erenk%C3%B6y+Tren+%C4%B0stasyonu,+Kad%C4%B1k%C3%B6y,+Istanbul,+Turkey)
  - Commons: [Commons: Erenköy railway station](https://commons.wikimedia.org/wiki/Category:Erenk%C3%B6y_railway_station) (category for the building)
  - Images: [Google Images: Erenköy Tren İstasyonu Istanbul](https://www.google.com/search?tbm=isch&q=Erenk%C3%B6y+Tren+%C4%B0stasyonu+Istanbul)
- **Göztepe station, Kadıköy, Istanbul**. A suburban station dated 1910 by the railway and 1915 by the historian Şehsuvaroğlu ([Kösebay Erkan and Ahunbay 2008](https://core.ac.uk/download/230192931.pdf)); it was once an art centre and was reported closed in 2023 ([Cumhuriyet, 11 July 2023](https://www.cumhuriyet.com.tr/turkiye/marmaray-projesinden-sonra-tarihi-tren-istasyonlari-kapatildi-binalari-copluge-dondu-tarihe-vefasizlik-2098161)).
  - Maps: [Google Maps: Göztepe Tren İstasyonu, Kadıköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=G%C3%B6ztepe+Tren+%C4%B0stasyonu,+Kad%C4%B1k%C3%B6y,+Istanbul,+Turkey)
  - Commons: [Commons: Göztepe railway station](https://commons.wikimedia.org/wiki/Category:G%C3%B6ztepe_railway_station) (category for the building)
  - Images: [Google Images: Göztepe Tren İstasyonu Istanbul](https://www.google.com/search?tbm=isch&q=G%C3%B6ztepe+Tren+%C4%B0stasyonu+Istanbul)
- **Hacıkırı station, Kiralan Köyü, Karaisalı**. The mountain station near the Varda viaduct, built in 1912, opened in October 1918 and in service ([Wikipedia, Hacıkırı station](https://en.wikipedia.org/wiki/Hac%C4%B1k%C4%B1r%C4%B1_railway_station)); photographs show yellow render and red tiles ([Commons: Hacıkırı railway station](https://commons.wikimedia.org/wiki/Category:Hac%C4%B1k%C4%B1r%C4%B1_railway_station)).
  - Maps: [Google Maps: Hacıkırı Tren İstasyonu, Kiralan, Karaisalı, Adana, Turkey](https://www.google.com/maps/search/?api=1&query=Hac%C4%B1k%C4%B1r%C4%B1+Tren+%C4%B0stasyonu,+Kiralan,+Karaisal%C4%B1,+Adana,+Turkey)
  - Commons: [Commons: Hacıkırı railway station](https://commons.wikimedia.org/wiki/Category:Hac%C4%B1k%C4%B1r%C4%B1_railway_station) (category for the building)
  - Images: [Google Images: Hacıkırı Tren İstasyonu Karaisalı](https://www.google.com/search?tbm=isch&q=Hac%C4%B1k%C4%B1r%C4%B1+Tren+%C4%B0stasyonu+Karaisal%C4%B1)
- **Irrigation-project office, Çumra**. The building that gives the sizes, built in 1907 to 1914, in burgundy render with a white plinth and white brick surrounds (original colour unknown); it is registered and serves as a guest house ([Sungur and Koç 2025](https://dergipark.org.tr/en/download/article-file/4059356)).
  - Maps: [Google Maps: DSİ Misafirhanesi, Çumra, Konya, Turkey](https://www.google.com/maps/search/?api=1&query=DS%C4%B0+Misafirhanesi,+%C3%87umra,+Konya,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Irrigation-project office, Çumra".
  - Images: [Google Images: Çumra DSİ misafirhanesi tarihi bina Çumra](https://www.google.com/search?tbm=isch&q=%C3%87umra+DS%C4%B0+misafirhanesi+tarihi+bina+%C3%87umra)

#### 12. Nano Banana 3 prompt
> Zeytinli railway station near Adana, Turkey, in 1912, seen from the platform side. One small passenger building: a compact two-storey main block under a wide hipped roof of red Marseille tile, deep timber eaves with painted geometric patterns on the underside, and a low wing topped by a flat terrace. Along the platform runs an arcade of four arches on five piers of brown knotted stone. The walls are ochre-yellow render with crisp white surrounds at the doors and windows. An outside stair climbs one wall, and a lower goods shed is attached on one side under the same red tile. A bare platform and one railway track lie in front, without a canopy. Leave out grey modern shutters, plastic windows and modern signs; any board stays blank. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Kolay, Özkan and Temiz: Katma station](https://akmb.gov.tr/wp-content/uploads/2024/02/64-Emre-KOLAY-Servet-OZKAN-F.-Mine-TEMIZ-Yok-Olmaya-Yuz-Tutan-Bir-Miras-Afrin-Katma-Tren-Istasyonu.pdf): the third-class plan, its Turkish stations, walls, roofs and designers.
- [Şenyiğit and Erten 2011: Adana–Mersin stations](https://dergipark.org.tr/en/download/article-file/211395): Adana, Yenice and Zeytinli, with colours, eaves and wall thickness.
- [Akpolat 2004: Adana–Mersin stations](https://dergipark.org.tr/tr/download/article-file/619289): arcades, arches, tile panels and roof tiles.
- [Sungur and Koç 2025: Çumra](https://dergipark.org.tr/en/download/article-file/4059356): measured irrigation office and the station beside it.
- [Güven 2022, FSM thesis: Kırklareli passenger building](https://acikerisim.fsm.edu.tr/bitstreams/5c7bef78-e948-4414-a36b-ca68f120ea66/download): paint colours, decay, bell and restoration.
- [Yıldız 2017: Kırklareli station buildings](https://muhendislik.cu.edu.tr/tr/Dergi/(32_4_2017)/05.pdf): the twelve buildings and their areas.
- [Kösebay Erkan and Ahunbay 2008: Anatolian Railway heritage](https://core.ac.uk/download/230192931.pdf): the suburban stations, their dates and canopies.
- [ICCAUA journal: Haydarpaşa station](https://journal.iccaua.com/jiccaua/article/download/381/373/830): dates, plan, levels, walls, fires and clock.
- [Yıldırım 2012: passenger-building types](https://dergipark.org.tr/en/download/article-file/43834): first-class and second-class plans, older parents.
- [Yavuzarslan 2023: railway and Konya](https://dergipark.org.tr/en/download/article-file/2474200): the staff houses at Konya and their local name.
- [Yarar 2019: Tavşanlı station](https://dergipark.org.tr/tr/download/article-file/3666919): goods-shed sizes.
- [Cumhuriyet, 11 July 2023: closed suburban stations](https://www.cumhuriyet.com.tr/turkiye/marmaray-projesinden-sonra-tarihi-tren-istasyonlari-kapatildi-binalari-copluge-dondu-tarihe-vefasizlik-2098161): state of Erenköy and Göztepe.
- [Commons: Exterior of Haydarpaşa Terminal](https://commons.wikimedia.org/wiki/Category:Exterior_of_Haydarpa%C5%9Fa_Terminal): stone colour today.
- [Commons: Kırklareli railway station](https://commons.wikimedia.org/wiki/Category:K%C4%B1rklareli_railway_station): colours and gable today.
- [Commons: Zeytinli railway station](https://commons.wikimedia.org/wiki/Category:Zeytinli_railway_station): faded render, eaves and outside stair.
- [Commons: Yenice railway station](https://commons.wikimedia.org/wiki/Category:Yenice_railway_station_%28Mersin%29): render and pier colours today.
- [Commons: Balıkesir railway station](https://commons.wikimedia.org/wiki/Category:Bal%C4%B1kesir_railway_station): gable, stone and storeys.
- [Commons: Hacıkırı railway station](https://commons.wikimedia.org/wiki/Category:Hac%C4%B1k%C4%B1r%C4%B1_railway_station): render and tile colour.
- [Wikipedia: Balıkesir station](https://en.wikipedia.org/wiki/Bal%C4%B1kesir_railway_station): address, date and company (Wikipedia).
- [Wikipedia: Hacıkırı station](https://en.wikipedia.org/wiki/Hac%C4%B1k%C4%B1r%C4%B1_railway_station): address and dates (Wikipedia).

#### 14. Confidence
**Confidence: Medium.** Outline, colours, yard and decay rest on several papers, and all ten examples date from 1905 to 1915, though one paper ends Adana in 1916. Sizes are thin: storey heights, windows and doors come only from one sister building at Çumra, not from a station.

### TR-20 · National-style ferry pier and station (*vapur iskelesi*, *istasyon*)

**Category:** Industrial or infrastructure 1870–1939
**At a glance:** A small stone pavilion standing in the water, with pointed arches, wide tiled eaves, turquoise tiles and a small dome or two short towers.

#### 1. Name and local term
- **Terms.** *Vapur iskelesi* is a ferry pier, *istasyon* or *gar* a station and *lojman* a railway staff house.
- **The style.** It is the transport branch of the First National style, *Birinci Ulusal Mimarlık*. A *süs kubbesi* is a small ornamental dome that covers no hall of its own ([Barışta, domed piers](https://core.ac.uk/download/395350551.pdf)).

Style, not building type: an industrial archetype built around the ferry pier and the station, which earns a slot because the national style takes a low, wide shape here that no office block or ministry has.

#### 2. Regions and period
- **Istanbul's shores.** The peak is 1912 to 1917, from Bostancı and Büyükdere (1912 to 1913) to Haydarpaşa (1915 to 1917) ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).
- **Edirne.** One study says Karaağaç station opened in 1910 ([Başar and Erdoğan 2009](https://core.ac.uk/download/229922055.pdf)), another that it was begun in 1909 and halted by the war ([Zencirkıran 2024](https://dergipark.org.tr/en/download/article-file/3799736)).
- **Anatolian lines after 1923.** Staff houses went up at Kayseri, Yerköy, Nazilli, Çankırı, Amasya, Zile and other stops ([Sunay 2022](https://dergipark.org.tr/en/download/article-file/2214959)). Kayseri station is a late member, dated 1933 by a paper ([Başar and Erdoğan 2009](https://core.ac.uk/download/229922055.pdf)) and 1927 by a newspaper ([Sözcü](https://www.sozcu.com.tr/cumhuriyetin-garlari-hala-yolcu-agirliyor-wp7844878)).

#### 3. Building types
- **Ferry pier.** Waiting hall, ticket office and shops; Büyükdere was also a café and entertainment building ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).
- **Big station.** Karaağaç came with a quarantine house, a goods shed and an engine shed ([Zencirkıran 2024](https://dergipark.org.tr/en/download/article-file/3799736)).
- **Staff house.** Two-storey blocks for one, two or four families ([Sunay 2022](https://dergipark.org.tr/en/download/article-file/2214959)).

#### 4. Silhouette and roof
- **Domed pavilion.** One or two storeys under a hipped tile roof, *kırma çatı*, with a small fluted dome above the arcade towards the sea ([Barışta, domed piers](https://core.ac.uk/download/395350551.pdf)). Photographs show Moda and Bostancı this way ([Commons: Moda Pier](https://commons.wikimedia.org/wiki/Category:Moda_Pier); [Commons: Bostancı Pier](https://commons.wikimedia.org/wiki/Category:Bostanc%C4%B1_Pier)).
- **Domed octagon.** Büyükada has an octagonal hall, a flat terrace over the arcade and a dome on a drum clad in turquoise tile ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf); [Barışta, domed piers](https://core.ac.uk/download/395350551.pdf)).
- **Three halls in a row.** At Haydarpaşa the middle hall is taller, and an octagonal ticket bay pushes out in front ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).
- **Two towers.** Beşiktaş is a nearly square two-storey block whose square corner towers once had domes and now have hipped roofs ([Kaya and Adıgüzel 2023](https://dergipark.org.tr/en/download/article-file/3027825)).
- **Towered station.** Karaağaç is long and two-storeyed, with a taller central hall ([Zencirkıran 2024](https://dergipark.org.tr/en/download/article-file/3799736)) between two round towers with lead-grey onion domes ([Commons: Karaağaç railway station](https://commons.wikimedia.org/wiki/Category:Karaa%C4%9Fa%C3%A7_railway_station)).
- **Default roof.** Of 36 working Istanbul piers of all dates, 72 percent have hipped roofs and 85 percent wide eaves ([Yasar and Kaymak Heinz 2024](https://mdpi.com/2075-5309/14/11/3531)). No source gives a pitch or an eaves depth.

#### 5. Facade
- **Pier walls.** Stone-block cladding with Kütahya tiles, plaster and mosaic floors ([Barışta, domed piers](https://core.ac.uk/download/395350551.pdf)). Büyükdere is a concrete frame with brick infill ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).
- **Pier openings.** Beşiktaş has a wide pointed-arched land entrance standing slightly forward, and on the sea side an arcade of pointed arches on four piers ([Kaya and Adıgüzel 2023](https://dergipark.org.tr/en/download/article-file/3027825)). Büyükdere has pointed timber windows of three leaves in the thesis of 2007 ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)), while photographs show round-headed ones today ([Commons: Büyükdere Pier](https://commons.wikimedia.org/wiki/Category:B%C3%BCy%C3%BCkdere_Pier)).
- **Staff houses.** Yellow plaster is scored with false horizontal joints; windows are flat-headed below and pointed above, in Marseille-tiled blocks ([Sunay 2022](https://dergipark.org.tr/en/download/article-file/2214959)).

**Palette:** dark grey stone at Beşiktaş, grey-white at Moda and Bostancı; white at Büyükada and cream at Karaağaç; pink render at Gazi; yellow staff houses; red roof tile; turquoise and dark blue tile with white, green, red, yellow and purple (render and stone from photographs today, tile colours from the sources).

#### 6. Signature details
- **Tile bands.** *Çini* panels at Beşiktaş sit on the entrance, on the towers and under the eaves; most were replaced with new Kütahya tiles in 1987 ([Kaya and Adıgüzel 2023](https://dergipark.org.tr/en/download/article-file/3027825)).
- **Carved trim.** *Mukarnas* (stalactite) cornices, plaster rosettes and balcony rails in star patterns ([Barışta, domed piers](https://core.ac.uk/download/395350551.pdf); [Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)). The *kitabe*, an inscription panel, becomes a blank panel.
- **Boarded eaves.** The Kayseri staff house has timber boarding under the eaves and zinc gutters ([Sunay 2021](https://dergipark.org.tr/en/download/article-file/2040278)).
- **Timber canopy.** Gazi station has one on timber supports ([Başar and Erdoğan 2009](https://core.ac.uk/download/229922055.pdf)).

**Street furniture:** ten small shops under the arcade at Büyükdere, with timber fronts, a window beside two narrow door leaves, transom lights and a stone skirting ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)); long jetties, seen in old photographs of Moda ([Commons: Moda Pier](https://commons.wikimedia.org/wiki/Category:Moda_Pier)). Lamps, benches and ticket kiosks are not documented online.

#### 7. Typical proportions
All sizes but the last two come from one building, Büyükdere pier of 1912 to 1913 ([Başar 2007](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).

| Element | Figure |
|---|---|
| Room height, ground floor (*kat yüksekliği*, given room by room); shops | 436 to 442 cm; 393 and 406 cm |
| Hall door, pointed | 265 × 310 cm |
| Arcade | seven bays |
| Shop front; pier between fronts | 310 × 338 cm; 40 × 45 cm |
| Windows, pointed, three leaves | about 210 × 260 cm |
| Main entrance opening | 600 × 330 cm |
| Walls | 20 to 40 cm, one wall 52 cm |
| Jetty at Bostancı (same source) | 80 m long, on concrete piles |
| Front at Karaağaç ([Zencirkıran 2024](https://dergipark.org.tr/en/download/article-file/3799736)) | 80 m, two storeys, central hall about two and a half storeys |

**Kit fit:** 440 cm is given room by room, so we read it as a clear height; with an assumed 30 cm floor the storey is about 470 cm, 120 cm more than the kit's 350 (if the thesis means floor to floor, it is 440 cm); use a tall ground floor of one and a third kit storeys, 467 cm (estimate). A 310 cm shop front plus a pier of 40 to 45 cm gives 350 to 355 cm, so a 400 cm bay needs 45 to 50 cm of extra wall. Karaağaç's 80 m front is 20 bays.

#### 8. Damaged and ruined look
- **Ruin model: Büyükdere, closed since 2001.** In 2007 the plaster was flaking, a stair roof had fallen and broken the mosaic steps, window frames were rotten, the *mukarnas* cornice crumbled, arcade beams were badly decayed and holes in the floor showed soil. Underneath is a thin concrete frame with brick infill of 20 to 30 cm ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).
- **Lost upper floor.** Moda's vanished in a storm of 1937 or an alteration of 1930, and was rebuilt in 2000 to 2001 (same source).
- **Empty house.** Kayseri's staff house no. 31 stands empty with bent zinc gutters ([Sunay 2021](https://dergipark.org.tr/en/download/article-file/2040278)).

#### 9. Weathering and vegetation
- **Moss.** It grows on the piers at Büyükdere ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).
- **Painted-over tiles.** Some tiles at Büyükada had been painted over ([Barışta, domed piers](https://core.ac.uk/download/395350551.pdf)).
- **Salt and plants.** Not documented.

#### 10. Architects and builders
- **Vedat Tek:** Haydarpaşa and Moda piers ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).
- **Mihran Azaryan of İzmit:** Büyükada pier (same source).
- **Ali Talat Bey:** Beşiktaş and Kuzguncuk piers ([Kaya and Adıgüzel 2023](https://dergipark.org.tr/en/download/article-file/3027825)); Büyükdere is given to him or to Nafilyan (attribution uncertain) ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).
- **Kemalettin:** Karaağaç station, the last of his four station designs ([Büyükdemir 1999](https://polen.itu.edu.tr/handle/11527/10756)).
- **A. Burhanettin Tamcı:** Gazi station ([Başar and Erdoğan 2009](https://core.ac.uk/download/229922055.pdf)).

#### 11. Real examples
- **Beşiktaş pier, İskele Caddesi 1, Istanbul**. The kit model: a cut-stone pier of 1913 to 1914 by Ali Talat Bey with a pointed gate, corner towers and tile bands; standing, with its tower domes replaced by hipped roofs ([Kaya and Adıgüzel 2023](https://dergipark.org.tr/en/download/article-file/3027825)).
  - Maps: [Google Maps: Beşiktaş İskelesi, İskele Caddesi 1, Beşiktaş, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Be%C5%9Fikta%C5%9F+%C4%B0skelesi,+%C4%B0skele+Caddesi+1,+Be%C5%9Fikta%C5%9F,+Istanbul,+Turkey)
  - Commons: [Commons: Beşiktaş Pier](https://commons.wikimedia.org/wiki/Category:Be%C5%9Fikta%C5%9F_Pier) (category for the building)
  - Images: [Google Images: Beşiktaş İskelesi Istanbul](https://www.google.com/search?tbm=isch&q=Be%C5%9Fikta%C5%9F+%C4%B0skelesi+Istanbul)
- **Haydarpaşa pier, Kadıköy, Istanbul**. Three halls and an octagonal ticket bay by Vedat Tek, 1915 to 1917; restored in 1988 and a working pier when the thesis was written ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).
  - Maps: [Google Maps: Haydarpaşa Vapur İskelesi, Kadıköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Haydarpa%C5%9Fa+Vapur+%C4%B0skelesi,+Kad%C4%B1k%C3%B6y,+Istanbul,+Turkey)
  - Commons: [Commons: Haydarpaşa ferry terminal](https://commons.wikimedia.org/wiki/Category:Haydarpa%C5%9Fa_ferry_terminal) (category for the building)
  - Images: [Google Images: Haydarpaşa Vapur İskelesi Istanbul](https://www.google.com/search?tbm=isch&q=Haydarpa%C5%9Fa+Vapur+%C4%B0skelesi+Istanbul)
- **Büyükada pier, Büyükada**. The octagonal hall with a dome, by Mihran Azaryan, 1914 to 1915 ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)); photographs show it white and arcaded today ([Commons: Büyükada Pier](https://commons.wikimedia.org/wiki/Category:B%C3%BCy%C3%BCkada_Pier)).
  - Maps: [Google Maps: Büyükada İskelesi, Büyükada, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=B%C3%BCy%C3%BCkada+%C4%B0skelesi,+B%C3%BCy%C3%BCkada,+Istanbul,+Turkey)
  - Commons: [Commons: Büyükada Pier](https://commons.wikimedia.org/wiki/Category:B%C3%BCy%C3%BCkada_Pier) (category for the building)
  - Images: [Google Images: Büyükada İskelesi Büyükada](https://www.google.com/search?tbm=isch&q=B%C3%BCy%C3%BCkada+%C4%B0skelesi+B%C3%BCy%C3%BCkada)
- **Bostancı pier, Kadıköy, Istanbul**. The one-storey domed pavilion of 1912 to 1913, architect not certain; restored in 2002 ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).
  - Maps: [Google Maps: Bostancı İskelesi, Kadıköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Bostanc%C4%B1+%C4%B0skelesi,+Kad%C4%B1k%C3%B6y,+Istanbul,+Turkey)
  - Commons: [Commons: Bostancı Pier](https://commons.wikimedia.org/wiki/Category:Bostanc%C4%B1_Pier) (category for the building)
  - Images: [Google Images: Bostancı Vapur İskelesi Istanbul](https://www.google.com/search?tbm=isch&q=Bostanc%C4%B1+Vapur+%C4%B0skelesi+Istanbul)
- **Moda pier, Kadıköy, Istanbul**. A pavilion by Vedat Tek dated 1914 to 1917, with its upper floor rebuilt in 2000 to 2001 ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)), or dated 1916 to 1917; now a book café with a library above ([Archello, Moda pier](https://archello.com/project/moda-pier)).
  - Maps: [Google Maps: Moda İskelesi, Kadıköy, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Moda+%C4%B0skelesi,+Kad%C4%B1k%C3%B6y,+Istanbul,+Turkey)
  - Commons: [Commons: Moda Pier](https://commons.wikimedia.org/wiki/Category:Moda_Pier) (category for the building)
  - Images: [Google Images: Moda İskelesi Istanbul](https://www.google.com/search?tbm=isch&q=Moda+%C4%B0skelesi+Istanbul)
- **Büyükdere pier, Sarıyer, Istanbul**. The pier that gives the sizes, built in 1912 to 1913 and registered in 1972; it was closed and decaying in 2007 ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).
  - Maps: [Google Maps: Büyükdere İskelesi, Sarıyer, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=B%C3%BCy%C3%BCkdere+%C4%B0skelesi,+Sar%C4%B1yer,+Istanbul,+Turkey)
  - Commons: [Commons: Büyükdere Pier](https://commons.wikimedia.org/wiki/Category:B%C3%BCy%C3%BCkdere_Pier) (category for the building)
  - Images: [Google Images: Büyükdere İskelesi Sarıyer](https://www.google.com/search?tbm=isch&q=B%C3%BCy%C3%BCkdere+%C4%B0skelesi+Sar%C4%B1yer)
- **Kuzguncuk pier, Üsküdar, Istanbul**. A two-storey stone pier with a hipped tile roof, rebuilt by the ferry company Şirket-i Hayriye in 1913 and renovated in 2011 as a pier and book café ([Yasar and Kaymak Heinz 2024](https://mdpi.com/2075-5309/14/11/3531)).
  - Maps: [Google Maps: Kuzguncuk İskelesi, Üsküdar, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Kuzguncuk+%C4%B0skelesi,+%C3%9Csk%C3%BCdar,+Istanbul,+Turkey)
  - Commons: [Commons: Kuzguncuk Pier](https://commons.wikimedia.org/wiki/Category:Kuzguncuk_Pier) (category for the building)
  - Images: [Google Images: Kuzguncuk İskelesi Istanbul](https://www.google.com/search?tbm=isch&q=Kuzguncuk+%C4%B0skelesi+Istanbul)
- **Karaağaç station, Edirne**. The large towered station by Kemalettin, begun in 1909 and now part of Trakya University ([Zencirkıran 2024](https://dergipark.org.tr/en/download/article-file/3799736)).
  - Maps: [Google Maps: Karaağaç Tren İstasyonu, Karaağaç, Edirne, Turkey](https://www.google.com/maps/search/?api=1&query=Karaa%C4%9Fa%C3%A7+Tren+%C4%B0stasyonu,+Karaa%C4%9Fa%C3%A7,+Edirne,+Turkey)
  - Commons: [Commons: Karaağaç railway station](https://commons.wikimedia.org/wiki/Category:Karaa%C4%9Fa%C3%A7_railway_station) (category for the building)
  - Images: [Google Images: Karaağaç Tren İstasyonu Edirne](https://www.google.com/search?tbm=isch&q=Karaa%C4%9Fa%C3%A7+Tren+%C4%B0stasyonu+Edirne)
- **Gazi station, Yenimahalle, Ankara**. The small station version of 1926, with a square hall, two-storey wings and Kütahya tiles ([Başar and Erdoğan 2009](https://core.ac.uk/download/229922055.pdf)); since converted, a reuse one thesis lists as a bad case ([Sinan 2019](https://core.ac.uk/download/480590744.pdf)).
  - Maps: [Google Maps: Gazi Tren İstasyonu, Yenimahalle, Ankara, Turkey](https://www.google.com/maps/search/?api=1&query=Gazi+Tren+%C4%B0stasyonu,+Yenimahalle,+Ankara,+Turkey)
  - Commons: [Commons: Gazi railway station](https://commons.wikimedia.org/wiki/Category:Gazi_railway_station) (category for the building)
  - Images: [Google Images: Gazi Tren İstasyonu Ankara](https://www.google.com/search?tbm=isch&q=Gazi+Tren+%C4%B0stasyonu+Ankara)
- **Staff house no. 31, Kayseri station, Kayseri**. The housing version of 1928, in yellow render with pointed upper windows; empty when it was studied, architect not named ([Sunay 2021](https://dergipark.org.tr/en/download/article-file/2040278)).
  - Maps: [Google Maps: Kayseri Garı, Kocasinan, Kayseri, Turkey](https://www.google.com/maps/search/?api=1&query=Kayseri+Gar%C4%B1,+Kocasinan,+Kayseri,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Staff house no. 31, Kayseri station, Kayseri".
  - Images: [Google Images: Kayseri Garı lojman binaları Kayseri](https://www.google.com/search?tbm=isch&q=Kayseri+Gar%C4%B1+lojman+binalar%C4%B1+Kayseri)

#### 12. Nano Banana 3 prompt
> Beşiktaş ferry pier on the Bosphorus, Istanbul, in 1914, seen from the land side with the water behind it. One compact, nearly square two-storey building of dark grey cut stone. A wide pointed entrance arch stands slightly forward between two two-storey side units. Two short square corner towers carry small domes. The other roofs are low and hipped, in red tile, with wide eaves. Turquoise tile bands and dark blue tile panels with white, green and yellow patterns frame the entrance, ring the towers and run under the eaves. On the water side, an arcade of pointed arches on four piers opens to a bare quay. A panel above the gate stays blank. Leave out later hipped tower caps, plastic windows and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Başar 2007, ITU thesis: Büyükdere ferry pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf): all pier sizes, decay, dates and architects of the sister piers.
- [Kaya and Adıgüzel 2023: tiles in Beşiktaş](https://dergipark.org.tr/en/download/article-file/3027825): Beşiktaş pier, its form, tiles, address and date.
- [Barışta: domed piers](https://core.ac.uk/download/395350551.pdf): domes, stone, tiles and ornament of five piers.
- [Yasar and Kaymak Heinz 2024: 36 Istanbul piers](https://mdpi.com/2075-5309/14/11/3531): roof statistics and Kuzguncuk.
- [Zencirkıran 2024: Edirne station campus](https://dergipark.org.tr/en/download/article-file/3799736): Karaağaç's length, storeys and yard.
- [Büyükdemir 1999, ITU thesis abstract: Edirne station](https://polen.itu.edu.tr/handle/11527/10756): Kemalettin's four stations.
- [Başar and Erdoğan 2009: Turkish stations](https://core.ac.uk/download/229922055.pdf): Gazi, Edirne and Kayseri stations.
- [Sunay 2022: First National railway lodgings](https://dergipark.org.tr/en/download/article-file/2214959): the staff-house type and its towns.
- [Sunay 2021: Kayseri lodging no. 31](https://dergipark.org.tr/en/download/article-file/2040278): the dated staff house and its state.
- [Sinan 2019, METU thesis: Eğirdir station complex](https://core.ac.uk/download/480590744.pdf): the reuse of Gazi station.
- [Archello: Moda pier](https://archello.com/project/moda-pier): date and present use.
- [Sözcü: stations of the Republic](https://www.sozcu.com.tr/cumhuriyetin-garlari-hala-yolcu-agirliyor-wp7844878): opening year of Kayseri station.
- [Commons: Beşiktaş Pier](https://commons.wikimedia.org/wiki/Category:Be%C5%9Fikta%C5%9F_Pier): dark grey stone and tiled tower caps today.
- [Commons: Moda Pier](https://commons.wikimedia.org/wiki/Category:Moda_Pier): pavilion, dome and jetty.
- [Commons: Bostancı Pier](https://commons.wikimedia.org/wiki/Category:Bostanc%C4%B1_Pier): grey-white stone pavilion with a dome.
- [Commons: Büyükada Pier](https://commons.wikimedia.org/wiki/Category:B%C3%BCy%C3%BCkada_Pier): white arcaded front.
- [Commons: Büyükdere Pier](https://commons.wikimedia.org/wiki/Category:B%C3%BCy%C3%BCkdere_Pier): round-headed windows today.
- [Commons: Karaağaç railway station](https://commons.wikimedia.org/wiki/Category:Karaa%C4%9Fa%C3%A7_railway_station): onion-domed towers and cream front.
- [Commons: Gazi railway station](https://commons.wikimedia.org/wiki/Category:Gazi_railway_station): pink render and tile friezes.

#### 14. Confidence
**Confidence: Medium.** Dates, outlines and tiles are solid for the Istanbul piers, but the architects of Bostancı and Büyükdere are not certain. Sizes rest on one pier, Büyükdere, and no plan, dome or storey height of Beşiktaş, Haydarpaşa, Moda or Büyükada was found online.

### TR-21 · Power station, gasworks and works hall, with the first sugar factories as a variant (*elektrik santrali*, *gazhane*, *şeker fabrikası*)

**Category:** Industrial or infrastructure 1870–1939
**At a glance:** A long brick hall with a steep slate gable, a row of tall arched windows and thin iron chimneys, next to a compact brick office block with pointed arches.

#### 1. Name and local term
- **Terms.** *Elektrik santrali* is a power station, *kazan dairesi* the boiler house, *makine dairesi* the engine hall, *gazhane* a gasworks and *trafo binası* a transformer house.
- **Two manners in one yard.** At Silahtarağa the machine halls look like those of western Europe, while the offices and social buildings carry features of the First National style ([Kurak Açıcı 2020](https://dergipark.org.tr/en/download/article-file/1029840)).

Style, not building type: an industrial archetype built around the power station, which earns a slot because the same steel-and-brick manner also gives workshops, company housing, street transformer houses and the first sugar factories.

#### 2. Regions and period
- **Istanbul.** Silahtarağa on the Golden Horn was planned in 1911, opened in late 1913, supplied current from February 1914 and was extended in 1921; transformer houses in the city date from 1924 and 1931 ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)).
- **İzmir.** The electricity works were begun on 12 May 1926 and opened on 18 October 1928 ([İZKA, industrial heritage](https://izka.org.tr/wp-content/uploads/2021/08/endustriyel-miras.pdf)).
- **Sugar towns.** Alpullu opened on 26 November 1926 and Uşak on 17 December 1926 ([gzt, first sugar factories](https://www.gzt.com/mimari/cumhuriyetin-ilk-seker-fabrikalari-ve-sanayi-mirasi-3648341)); Eskişehir followed in 1933 and Turhal in 1934 ([Durukan Kopuz 2018, Alpullu houses](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-2/metujfa2018207.pdf)).

#### 3. Building types
- **Power station.** Engine hall, boiler house and workshop, with a whole company village inside the wall: offices, manager's house, staff and workers' rows, canteen, baths and guard post ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)).
- **Gasworks.** An older parent. Hasanpaşa in Istanbul was founded in 1892 and gives the shape of the round steel gas holder, one of them dated 1891; its later furnaces and its largest holder date from 1948 to 1961 ([Ural and Sarıman Özen 2022](https://www.az.itu.edu.tr/jfa/article/download/296/34/67)).
- **Brewery.** A relative: Bomonti in Istanbul has brick blocks of 1893 to 1895, enlarged in the 1910s and 1920s ([Tanyeli and İkiz 2009](https://dergipark.org.tr/en/download/article-file/1356567)).
- **Sugar factory (variant).** The works hall comes with staff houses, workers' pavilions, a cinema, a school and a hospital ([Durukan Kopuz 2018, first sugar factories](https://www.az.itu.edu.tr/jfa/article/download/263/238/333)).

#### 4. Silhouette and roof
- **Engine hall.** One clear span under steel trusses and a slate roof, on a T-shaped plan ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)). Photographs show long halls with steep gables and iron chimneys ([Commons: Exterior of Santralistanbul](https://commons.wikimedia.org/wiki/Category:Exterior_of_Santralistanbul)).
- **Workshop.** A long one-storey shed under two parallel slate roofs ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)).
- **Offices and houses.** Compact blocks of two and three storeys; the office roof is slate, the staff row Marseille tile (same source).
- **Chimneys.** The one sourced height is 46.30 m, at the older İzmir gasworks of 1859 to 1867 ([İZKA, industrial heritage](https://izka.org.tr/wp-content/uploads/2021/08/endustriyel-miras.pdf)).
- **Sugar variant.** The first factories have mansard or hipped roofs; Eskişehir has a mansard roof with roof lights ([Durukan Kopuz 2018, first sugar factories](https://www.az.itu.edu.tr/jfa/article/download/263/238/333)). No source gives a pitch.

#### 5. Facade
- **Halls.** Brown-buff brick with rows of tall arched windows, as photographs show today ([Commons: Exterior of Santralistanbul](https://commons.wikimedia.org/wiki/Category:Exterior_of_Santralistanbul)); an old photograph of about 1910 to 1920 shows a pale gabled hall beside a small tiled house ([Commons: History of Silahtarağa Power Station](https://commons.wikimedia.org/wiki/Category:History_of_Silahtara%C4%9Fa_Power_Station)).
- **Office block.** Brick masonry with both pointed and round arches; the canteen has pointed arches upstairs and the baths half-round windows ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)).
- **Sugar factory.** Alpullu is a steel frame filled with brick; Eskişehir has a modern front with small windows ([Durukan Kopuz 2018, first sugar factories](https://www.az.itu.edu.tr/jfa/article/download/263/238/333)).
- **Sugar-town houses.** Stone foundations, brick walls and Marseille tile; one storey in 1926, two from 1934 ([Durukan Kopuz 2018, Alpullu houses](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-2/metujfa2018207.pdf)).

**Palette:** brown-buff brick (from photographs today); grey slate, red Marseille tile and dark iron (estimate from the materials; no source names colours, paints or hex values).

#### 6. Signature details
- **Steel truss.** The *çelik makas* carries the roof of the engine hall in one span, without inner posts ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)).
- **Brick arches.** *Sivri kemer* (pointed) and *yuvarlak kemer* (round) arches share the office front (same source).
- **Diamond slate.** Slate laid in diamonds covers the eaves of transformer house no. 127 at Balat (same source).
- **Coal yard.** A travelling crane runs on a high rail over a coal yard with a low fence, with a 225 m monorail and a quay beside it (same source).

**Street furniture:** the transformer house itself, a small masonry kiosk standing in the street, in reinforced concrete from 1932 ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)). Its size, and the lamps and poles of these streets, are not documented online.

#### 7. Typical proportions
All figures are from Silahtarağa ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)). No size was found for any sugar factory.

| Element | Figure |
|---|---|
| Engine hall | span 19 m, length 25 m, trusses every 5 m, turbine floor at +7.40 m |
| Workshop | 12.02 × 21.24 m, ceiling 4.50 m |
| Office block of 1912 | front 21.50 m, three storeys, 12.50 m high |
| Staff row of 1912 | 42 m long, 9.80 m high, 4.00 m clear storey |
| Manager's house | 10 × 10 m, clear storeys of 3.68 and 3.19 m |
| Single workers' row | 9.26 × 31.84 m, ceiling 3.60 m |
| Guard post | 7.70 × 8 m, 3.50 m clear |
| Coal crane; coal fence | rail at 16 m, reach 8 m; 1.70 m high |

**Kit fit:** the 19 m hall fits five bays (20 m) and the turbine floor two storeys (700 of 740 cm). The office block is 12.50 ÷ 3 = about 417 cm a storey (estimate, roof base included), so offices want a storey of 420 cm, one and a fifth kit storeys. The one-storey workers' row and guard post have clear rooms of 360 and 350 cm, so they come close to one 350 cm storey before the roof is added.

#### 8. Damaged and ruined look
- **Ruin model: the boiler hall at Silahtarağa.** After production ended in 1983 it lost its roof and cladding, and the bare steel frame stood in view in 2001 ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)).
- **Partly demolished.** İzmir's works closed in 1989 and were damaged by fire during demolition; the switch house and side buildings remain ([İZKA, industrial heritage](https://izka.org.tr/wp-content/uploads/2021/08/endustriyel-miras.pdf)).
- **Shrinking town.** Turhal once had about 70 buildings and has about 40 left ([Işıldak and Saka Akın 2026](https://dergipark.org.tr/tr/download/article-file/4480409)).

#### 9. Weathering and vegetation
- **Rust and damp.** Bomonti's concrete parts show heavy corrosion of the steel bars and damp ([Tanyeli and İkiz 2009](https://dergipark.org.tr/en/download/article-file/1356567)).
- **Soot and plants.** Not documented for these sites.

#### 10. Architects and builders
- **Ganz of Budapest:** built the main hall at Silahtarağa; its design goes to "Terziyan Efendi" or to the architect Terzaki (attribution uncertain) ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)).
- **Becker:** signed the office block and manager's house there in 1912 (same source).
- **Maschinenfabrik Buckau R. Wolf, Magdeburg:** Alpullu ([Durukan Kopuz 2018, Alpullu houses](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-2/metujfa2018207.pdf)); its first plans were by Hungarian master builders ([Dilek, Öztürk and Baysan 2021](https://dergipark.org.tr/en/download/article-file/1541351)).
- **Škoda:** Uşak; **Fritz August Breuhaus de Groot:** the buildings of Eskişehir ([Durukan Kopuz 2018, first sugar factories](https://www.az.itu.edu.tr/jfa/article/download/263/238/333)).

#### 11. Real examples
- **Silahtarağa power station, Golden Horn, Istanbul**. The kit model, built in 1911 to 1914 by Ganz of Budapest between the Alibeyköy and Kâğıthane streams ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)); a university campus with an energy museum since 2007 ([Kurak Açıcı 2020](https://dergipark.org.tr/en/download/article-file/1029840)).
  - Maps: [Google Maps: Santralistanbul, Eyüpsultan, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Santralistanbul,+Ey%C3%BCpsultan,+Istanbul,+Turkey)
  - Commons: [Commons: Exterior of Santralistanbul](https://commons.wikimedia.org/wiki/Category:Exterior_of_Santralistanbul) (category for the building) · [Commons: History of Silahtarağa Power Station](https://commons.wikimedia.org/wiki/Category:History_of_Silahtara%C4%9Fa_Power_Station) (category for the building)
  - Images: [Google Images: Silahtarağa Elektrik Santrali Istanbul](https://www.google.com/search?tbm=isch&q=Silahtara%C4%9Fa+Elektrik+Santrali+Istanbul)
- **Office block of 1912, Silahtarağa, Istanbul**. Three storeys of brick with pointed and round arches, signed by Becker; its state is not given ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)).
  - Maps: [Google Maps: Santralistanbul, Eyüpsultan, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Santralistanbul,+Ey%C3%BCpsultan,+Istanbul,+Turkey)
  - Commons: [Commons: Exterior of Santralistanbul](https://commons.wikimedia.org/wiki/Category:Exterior_of_Santralistanbul) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Silahtarağa Elektrik Santrali idare binası Istanbul](https://www.google.com/search?tbm=isch&q=Silahtara%C4%9Fa+Elektrik+Santrali+idare+binas%C4%B1+Istanbul)
- **Staff row of 1912, Silahtarağa, Istanbul**. The company housing: a two-storey row on a half-basement, lengthened and raised later ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)).
  - Maps: [Google Maps: Santralistanbul, Eyüpsultan, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Santralistanbul,+Ey%C3%BCpsultan,+Istanbul,+Turkey)
  - Commons: [Commons: Exterior of Santralistanbul](https://commons.wikimedia.org/wiki/Category:Exterior_of_Santralistanbul) (category for the street or quarter, not for this building alone)
  - Images: [Google Images: Silahtarağa Elektrik Santrali memur evleri Istanbul](https://www.google.com/search?tbm=isch&q=Silahtara%C4%9Fa+Elektrik+Santrali+memur+evleri+Istanbul)
- **Transformer house no. 93, Bomonti, Istanbul**. The small street version, dated 1924; the source also prints the number 93 for a building at Karamürsel, and its state is not given ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)).
  - Maps: [Google Maps: Bomonti, Şişli, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Bomonti,+%C5%9Ei%C5%9Fli,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Transformer house no. 93, Bomonti, Istanbul".
  - Images: [Google Images: Bomonti tarihi trafo binası Istanbul](https://www.google.com/search?tbm=isch&q=Bomonti+tarihi+trafo+binas%C4%B1+Istanbul)
- **Transformer house no. 127, Balat, Istanbul**. The version with diamond slate at the eaves, built in 1931 at the Süreyya Paşa factory; its state is not given ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)).
  - Maps: [Google Maps: Balat, Fatih, Istanbul, Turkey](https://www.google.com/maps/search/?api=1&query=Balat,+Fatih,+Istanbul,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Transformer house no. 127, Balat, Istanbul".
  - Images: [Google Images: Balat tarihi trafo binası Istanbul](https://www.google.com/search?tbm=isch&q=Balat+tarihi+trafo+binas%C4%B1+Istanbul)
- **Electricity works, 1505 Sokak, İzmir**. The dated power station of the 1920s, built in 1926 to 1928, registered in 1998, partly demolished and bought by the city in 2019; the switch house and side buildings remain ([İZKA, industrial heritage](https://izka.org.tr/wp-content/uploads/2021/08/endustriyel-miras.pdf)).
  - Maps: [Google Maps: Tarihi Elektrik Fabrikası, 1505 Sokak, Umurbey, Konak, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Tarihi+Elektrik+Fabrikas%C4%B1,+1505+Sokak,+Umurbey,+Konak,+%C4%B0zmir,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Electricity works, 1505 Sokak, İzmir".
  - Images: [Google Images: Tarihi Elektrik Fabrikası İzmir](https://www.google.com/search?tbm=isch&q=Tarihi+Elektrik+Fabrikas%C4%B1+%C4%B0zmir)
- **Sugar factory, Alpullu**. The variant's best case: a brick-filled steel frame of 1925 to 1926 by Buckau R. Wolf beside Alpullu station; production has stopped ([Durukan Kopuz 2018, first sugar factories](https://www.az.itu.edu.tr/jfa/article/download/263/238/333)).
  - Maps: [Google Maps: Alpullu Şeker Fabrikası, Alpullu, Kırklareli, Turkey](https://www.google.com/maps/search/?api=1&query=Alpullu+%C5%9Eeker+Fabrikas%C4%B1,+Alpullu,+K%C4%B1rklareli,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Sugar factory, Alpullu".
  - Images: [Google Images: Alpullu Şeker Fabrikası Kırklareli](https://www.google.com/search?tbm=isch&q=Alpullu+%C5%9Eeker+Fabrikas%C4%B1+K%C4%B1rklareli)
- **Sugar factory, Uşak**. Alpullu's twin in time, founded on 6 November 1925 and opened in 1926 ([gzt, first sugar factories](https://www.gzt.com/mimari/cumhuriyetin-ilk-seker-fabrikalari-ve-sanayi-mirasi-3648341)), built by Škoda; its state was not found ([Durukan Kopuz 2018, first sugar factories](https://www.az.itu.edu.tr/jfa/article/download/263/238/333)).
  - Maps: [Google Maps: Uşak Şeker Fabrikası, Uşak, Turkey](https://www.google.com/maps/search/?api=1&query=U%C5%9Fak+%C5%9Eeker+Fabrikas%C4%B1,+U%C5%9Fak,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Sugar factory, Uşak".
  - Images: [Google Images: Uşak Şeker Fabrikası Uşak](https://www.google.com/search?tbm=isch&q=U%C5%9Fak+%C5%9Eeker+Fabrikas%C4%B1+U%C5%9Fak)
- **Sugar factory, Eskişehir**. The later version, opened on 5 December 1933 to plans by Breuhaus de Groot ([Durukan Kopuz 2018, first sugar factories](https://www.az.itu.edu.tr/jfa/article/download/263/238/333)), in a settlement of about 100 buildings ([Dilek, Öztürk and Baysan 2021](https://dergipark.org.tr/en/download/article-file/1541351)); its state was not found.
  - Maps: [Google Maps: Eskişehir Şeker Fabrikası, Eskişehir, Turkey](https://www.google.com/maps/search/?api=1&query=Eski%C5%9Fehir+%C5%9Eeker+Fabrikas%C4%B1,+Eski%C5%9Fehir,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Sugar factory, Eskişehir".
  - Images: [Google Images: Eskişehir Şeker Fabrikası Eskişehir](https://www.google.com/search?tbm=isch&q=Eski%C5%9Fehir+%C5%9Eeker+Fabrikas%C4%B1+Eski%C5%9Fehir)

#### 12. Nano Banana 3 prompt
> Silahtarağa power station on the Golden Horn, Istanbul, in 1928. A long engine hall of brown-buff brick stands gable-end to the viewer, with a steep slate roof, a row of tall arched windows along its side and thin iron chimneys behind it. Next to it, a compact three-storey brick office block with pointed and round arches under a slate roof, and a long two-storey staff row on a half-basement, roofed in red Marseille tile. In front, a coal yard behind a low fence, a tall travelling crane on a high rail, a thin monorail track and a bare quay at the water. Plain yard surface, no people. Leave out the second turbine hall of the 1940s, modern glass additions, car parks and modern signs; every board stays blank. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Cengizkan 2000: Silahtarağa power station and its village](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf): every size in field 7, the yard, the transformer houses and the decay.
- [Kurak Açıcı 2020: Silahtarağa](https://dergipark.org.tr/en/download/article-file/1029840): the two manners and the reuse.
- [Durukan Kopuz 2018: first sugar factories](https://www.az.itu.edu.tr/jfa/article/download/263/238/333): makers, frames and roofs of the sugar factories.
- [Durukan Kopuz 2018: Alpullu houses](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-35-2/metujfa2018207.pdf): the settlement, its houses and opening dates.
- [Dilek, Öztürk and Baysan 2021: first sugar factories](https://dergipark.org.tr/en/download/article-file/1541351): size of the Eskişehir settlement, first plans of Alpullu.
- [Işıldak and Saka Akın 2026: Turhal](https://dergipark.org.tr/tr/download/article-file/4480409): demolitions and survivors.
- [Tanyeli and İkiz 2009: Bomonti brewery](https://dergipark.org.tr/en/download/article-file/1356567): brick and concrete blocks, corrosion.
- [Ural and Sarıman Özen 2022: Hasanpaşa gasworks](https://www.az.itu.edu.tr/jfa/article/download/296/34/67): gas holders and their dates.
- [İZKA: industrial heritage of İzmir](https://izka.org.tr/wp-content/uploads/2021/08/endustriyel-miras.pdf): electricity works, gasworks chimney.
- [gzt: first sugar factories](https://www.gzt.com/mimari/cumhuriyetin-ilk-seker-fabrikalari-ve-sanayi-mirasi-3648341): foundation and opening dates.
- [Commons: Exterior of Santralistanbul](https://commons.wikimedia.org/wiki/Category:Exterior_of_Santralistanbul): brick colour, gables, windows and chimneys today.
- [Commons: History of Silahtarağa Power Station](https://commons.wikimedia.org/wiki/Category:History_of_Silahtara%C4%9Fa_Power_Station): the hall in an old photograph.

#### 14. Confidence
**Confidence: Medium.** Silahtarağa is well measured, with dates, sizes and yard equipment from one detailed paper. The sugar variant and İzmir's power station are thin: the dates are sourced, and the makers of the sugar factories, but no sizes and no colours.

### TR-23 · Soviet-designed textile works, Kayseri and Nazilli (*Sümerbank bez fabrikası*, *basma fabrikası*)

**Category:** Industrial or infrastructure 1870–1939
**At a glance:** One enormous, very low concrete hall under a carpet of north-facing roof lights, with long sheds beside it whose slim concrete posts are filled with local stone.

#### 1. Name and local term
- **Terms.** *Sümerbank bez fabrikası* is the cloth works at Kayseri, *basma fabrikası* the printed-cotton works at Nazilli, *şed çatı* or *şet çatı* a sawtooth roof and *bekâr pavyonu* a dormitory block for single staff. Sümerbank is the owner's name.
- **Origin.** The design came from the Soviet architect Ivan Nikolaev and the Turkstroy team in Moscow ([Semiz and Toplu 2019](https://dergipark.org.tr/tr/download/article-file/836386)).

Style, not building type: an industrial archetype built around the textile mill, which earns a slot because Soviet Constructivist design, a bare concrete skeleton and daylight roofs, shapes the hall, sheds, gate and housing alike.

#### 2. Regions and period
- **Kayseri, central Anatolia.** The foundation was laid on 20 May 1934 and the works opened on 16 September 1935 ([Semiz and Toplu 2019](https://dergipark.org.tr/tr/download/article-file/836386)).
- **Nazilli, Aegean inland.** Begun in 1935 and opened on 9 October 1937, so it was finished after the period; a foundation date of 1937 is also in print ([Doğan 2023](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf)).
- **Sister mills.** Sümerbank works at Ereğli, Malatya and Bursa were begun between 1935 and 1939 ([Cirik and Haştemoğlu 2024](https://dergipark.org.tr/en/download/article-file/4364160)). No opened page shows that Soviet designers drew them, so they are left out.

#### 3. Building types
- **Works.** Weaving hall, power and steam station, administration, workshops, warehouses, and a gate building with a police post and a hospital ([Semiz and Toplu 2019](https://dergipark.org.tr/tr/download/article-file/836386)).
- **Housing at Nazilli.** Three two-storey officials' blocks, 14 blocks for married workers with a half-basement and two floors, and pavilions for single workers ([Doğan 2023](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf)).
- **Left out.** The managers' houses at Nazilli are plain white cubes with horizontal rails (same source).

#### 4. Silhouette and roof
- **Sawtooth hall, Kayseri.** A single storey spreads over 232 m of length ([gzt, Kayseri mill](https://www.gzt.com/mimari/erken-cumhuriyette-sanayi-hamlesi-kayseri-sumerbank-bez-fabrikasi-3774871)) under a sawtooth roof lit from the north ([Semiz and Toplu 2019](https://dergipark.org.tr/tr/download/article-file/836386)).
- **Half-vault hall, Nazilli.** The roof is a row of curved concrete half-vaults with north-facing windows, covered in bitumen, not a straight sawtooth ([Doğan 2023](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf)). The two mills need two roof modules.
- **Warehouse, Kayseri.** Long and one storey high, with lower strips along the east and west fronts and a higher middle ([Architizer, Sümer Campus warehouse](https://architizer.com/projects/abdullah-gul-university-sumer-campus-warehouse-building-adaptive-reuse)).
- **Workers' pavilion, Nazilli.** A two-storey entrance block stands between two mirrored one-storey wings ([Doğan 2023](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf)).
- **Tall pieces.** No opened page describes the outline of the power house, the gate or any chimney.

#### 5. Facade
- **Warehouse walls.** A slim concrete skeleton, with outer walls of local tuff, a soft volcanic stone, and inner walls of brick ([Architizer, Sümer Campus warehouse](https://architizer.com/projects/abdullah-gul-university-sumer-campus-warehouse-building-adaptive-reuse)).
- **Warehouse openings.** Iron doors and windows, with strip windows above large door openings (same source).
- **Hall walls.** Windows are opened only where they are needed, and the housing fronts use local stone ([gzt, Kayseri mill](https://www.gzt.com/mimari/erken-cumhuriyette-sanayi-hamlesi-kayseri-sumerbank-bez-fabrikasi-3774871)).
- **Yellow today.** Photographs show long yellow halls with a pillared walk, after the university's conversion ([Commons: Abdullah Gül University](https://commons.wikimedia.org/wiki/Category:Abdullah_G%C3%BCl_University)).

**Palette:** grey concrete, grey-brown tuff and dark iron (estimate from the materials); yellow walls today (from photographs). No source names a colour of 1935.

#### 6. Signature details
- **Shaped beams.** The hall's bays are formed by concave concrete beams, with triangular hollows that serve as air ducts ([gzt, Kayseri mill](https://www.gzt.com/mimari/erken-cumhuriyette-sanayi-hamlesi-kayseri-sumerbank-bez-fabrikasi-3774871)).
- **Railway colonnade.** A row of columns along the west side of the warehouse faces the railway ([Architizer, Sümer Campus warehouse](https://architizer.com/projects/abdullah-gul-university-sumer-campus-warehouse-building-adaptive-reuse)).
- **Machine-like gate.** The entrance is called Constructivist, with a "machinery outlook" ([Asiliskender 2013, Docomomo](https://docomomojournal.com/index.php/journal/article/download/191/299)); no page describes its parts.
- **Vehicle doors.** The fire station is a long rectangle with large vehicle doors ([Architizer, Sümer Campus fire station](https://architizer.com/projects/agu-suemer-campus-fire-station-building-adaptive-reuse)).

**Street furniture:** a small checkpoint cabin with a sloping roof near the station at Nazilli ([Doğan 2023](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf)). Lamps, fences, paving and signs are not documented online for this style.

#### 7. Typical proportions

| Element | Figure | Building and source |
|---|---|---|
| Hall length; height | 232 m; 9.15 m, one storey | Kayseri ([Semiz and Toplu 2019](https://dergipark.org.tr/tr/download/article-file/836386)) |
| Hall width | 143 m in two sources, 132 m in one | Kayseri, 143 m ([Semiz and Toplu 2019](https://dergipark.org.tr/tr/download/article-file/836386); [gzt](https://www.gzt.com/mimari/erken-cumhuriyette-sanayi-hamlesi-kayseri-sumerbank-bez-fabrikasi-3774871)); 132 m ([Asiliskender 2013](https://docomomojournal.com/index.php/journal/article/download/191/299)) |
| Hall frame grid | 8 × 6 m | Kayseri ([gzt](https://www.gzt.com/mimari/erken-cumhuriyette-sanayi-hamlesi-kayseri-sumerbank-bez-fabrikasi-3774871)) |
| Warehouse | about 6,000 m²; 5 to 9 m high inside; spans 5.50 to 8.00 m | Kayseri ([Architizer, warehouse](https://architizer.com/projects/abdullah-gul-university-sumer-campus-warehouse-building-adaptive-reuse)) |
| Fire station | about 550 m² | Kayseri ([Architizer, fire station](https://architizer.com/projects/agu-suemer-campus-fire-station-building-adaptive-reuse)) |
| Officials' block | two storeys, two entrances, eight flats a floor | Nazilli ([Doğan 2023](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf)) |

The 8 × 6 m grid supports the smaller width: 132 ÷ 6 = 22 bays exactly, while 143 ÷ 6 = 23.8 (estimate).

**Kit fit:** one 8 × 6 m frame is 2 × 1.5 kit bays, and the hall is 232 ÷ 4 = 58 bays long, so build it from repeating 8 m pieces. Its 9.15 m equals 2.6 kit storeys; use two and a half, 875 cm. For the warehouse use 525 cm (one and a half storeys) in the low strips and 875 cm in the middle (estimates from the 5 to 9 m inside). Storey heights of the housing were not found.

#### 8. Damaged and ruined look
- **Ruin model: the Kayseri warehouse.** Its stone infill was lost in places, so the concrete skeleton shows; the gaps are glazed today ([Architizer, Sümer Campus warehouse](https://architizer.com/projects/abdullah-gul-university-sumer-campus-warehouse-building-adaptive-reuse)). For a ruin, take out stone panels first and leave slim posts and strip-window frames (estimate).
- **Roofless shed.** The small warehouse at Kayseri lost its roof and was given a new structure; the power-house machines are mostly dismantled ([Asiliskender 2013, Docomomo](https://docomomojournal.com/index.php/journal/article/download/191/299)).
- **Empty mill.** Nazilli shut in 2002; its power station and halls stood empty, and most of the workers' housing is demolished ([Doğan 2023](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf)).

#### 9. Weathering and vegetation
Not documented online for either site: no opened page describes staining, rust or planting. Photographs of the empty halls at Nazilli are the place to look.

#### 10. Architects and builders
- **Ivan Sergeyevich Nikolaev, with Turkstroy:** the Kayseri works ([Semiz and Toplu 2019](https://dergipark.org.tr/tr/download/article-file/836386)) and the Nazilli works ([Doğan 2023](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf)).
- **Abdurrahman Naci (Demirağ):** contractor at Kayseri ([Semiz and Toplu 2019](https://dergipark.org.tr/tr/download/article-file/836386)).

#### 11. Real examples
- **Main hall, Sümerbank cloth works, Kayseri**. The sawtooth hall by Ivan Nikolaev, built in 1934 to 1935; the site was registered in 2003 and is a campus of Abdullah Gül University ([Asiliskender 2013, Docomomo](https://docomomojournal.com/index.php/journal/article/download/191/299)).
  - Maps: [Google Maps: Abdullah Gül Üniversitesi Sümer Kampüsü, Kocasinan, Kayseri, Turkey](https://www.google.com/maps/search/?api=1&query=Abdullah+G%C3%BCl+%C3%9Cniversitesi+S%C3%BCmer+Kamp%C3%BCs%C3%BC,+Kocasinan,+Kayseri,+Turkey)
  - Commons: [Commons: Abdullah Gül University](https://commons.wikimedia.org/wiki/Category:Abdullah_G%C3%BCl_University) (category for the building)
  - Images: [Google Images: Sümerbank Bez Fabrikası Kayseri](https://www.google.com/search?tbm=isch&q=S%C3%BCmerbank+Bez+Fabrikas%C4%B1+Kayseri)
- **Power and steam station, Sümerbank cloth works, Kayseri**. The machine building of the same works, turned into a garment workshop in the 1980s ([Asiliskender 2013, Docomomo](https://docomomojournal.com/index.php/journal/article/download/191/299)) and now a presidential museum and library ([Architizer, former power house](https://architizer.com/projects/abdullah-guel-presidential-museum-and-library)).
  - Maps: [Google Maps: Abdullah Gül Müzesi ve Kütüphanesi, Kocasinan, Kayseri, Turkey](https://www.google.com/maps/search/?api=1&query=Abdullah+G%C3%BCl+M%C3%BCzesi+ve+K%C3%BCt%C3%BCphanesi,+Kocasinan,+Kayseri,+Turkey)
  - Commons: [Commons: Abdullah Gül University](https://commons.wikimedia.org/wiki/Category:Abdullah_G%C3%BCl_University) (category for the building)
  - Images: [Google Images: Sümerbank elektrik santrali Abdullah Gül Müzesi Kayseri](https://www.google.com/search?tbm=isch&q=S%C3%BCmerbank+elektrik+santrali+Abdullah+G%C3%BCl+M%C3%BCzesi+Kayseri)
- **Main gate, Sümerbank cloth works, Kayseri**. The entrance of 1934 to 1935, which the source calls Constructivist; its present state is not given ([Asiliskender 2013, Docomomo](https://docomomojournal.com/index.php/journal/article/download/191/299)).
  - Maps: [Google Maps: Abdullah Gül Üniversitesi Sümer Kampüsü, Kocasinan, Kayseri, Turkey](https://www.google.com/maps/search/?api=1&query=Abdullah+G%C3%BCl+%C3%9Cniversitesi+S%C3%BCmer+Kamp%C3%BCs%C3%BC,+Kocasinan,+Kayseri,+Turkey)
  - Commons: [Commons: Abdullah Gül University](https://commons.wikimedia.org/wiki/Category:Abdullah_G%C3%BCl_University) (category for the building)
  - Images: [Google Images: Sümerbank Bez Fabrikası giriş kapısı Kayseri](https://www.google.com/search?tbm=isch&q=S%C3%BCmerbank+Bez+Fabrikas%C4%B1+giri%C5%9F+kap%C4%B1s%C4%B1+Kayseri)
- **Large warehouse, Sümerbank cloth works, Kayseri**. The kit model for walls, with tuff infill, slim concrete and strip windows; now an architecture school and cafeteria, finished in 2016 ([Architizer, Sümer Campus warehouse](https://architizer.com/projects/abdullah-gul-university-sumer-campus-warehouse-building-adaptive-reuse)).
  - Maps: [Google Maps: Abdullah Gül Üniversitesi Mimarlık Fakültesi, Sümer Kampüsü, Kayseri, Turkey](https://www.google.com/maps/search/?api=1&query=Abdullah+G%C3%BCl+%C3%9Cniversitesi+Mimarl%C4%B1k+Fak%C3%BCltesi,+S%C3%BCmer+Kamp%C3%BCs%C3%BC,+Kayseri,+Turkey)
  - Commons: [Commons: Abdullah Gül University](https://commons.wikimedia.org/wiki/Category:Abdullah_G%C3%BCl_University) (category for the building)
  - Images: [Google Images: AGÜ Sümer Kampüsü ambar binası Kayseri](https://www.google.com/search?tbm=isch&q=AG%C3%9C+S%C3%BCmer+Kamp%C3%BCs%C3%BC+ambar+binas%C4%B1+Kayseri)
- **Fire station, Sümerbank cloth works, Kayseri**. A low shed with vehicle doors; parts were demolished and replaced by a unit in rusting steel, and it has been a campus social building since January 2017 ([Architizer, Sümer Campus fire station](https://architizer.com/projects/agu-suemer-campus-fire-station-building-adaptive-reuse)).
  - Maps: [Google Maps: Abdullah Gül Üniversitesi Sümer Kampüsü, Kocasinan, Kayseri, Turkey](https://www.google.com/maps/search/?api=1&query=Abdullah+G%C3%BCl+%C3%9Cniversitesi+S%C3%BCmer+Kamp%C3%BCs%C3%BC,+Kocasinan,+Kayseri,+Turkey)
  - Commons: [Commons: Abdullah Gül University](https://commons.wikimedia.org/wiki/Category:Abdullah_G%C3%BCl_University) (category for the building)
  - Images: [Google Images: AGÜ Sümer Kampüsü itfaiye binası Kayseri](https://www.google.com/search?tbm=isch&q=AG%C3%9C+S%C3%BCmer+Kamp%C3%BCs%C3%BC+itfaiye+binas%C4%B1+Kayseri)
- **Main hall, Sümerbank cotton works, Nazilli**. The half-vault version by Nikolaev, begun in 1935 and finished in 1937; listed in 1998, closed in 2002 and empty when studied ([Doğan 2023](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf)).
  - Maps: [Google Maps: Sümerbank Basma Fabrikası, Nazilli, Aydın, Turkey](https://www.google.com/maps/search/?api=1&query=S%C3%BCmerbank+Basma+Fabrikas%C4%B1,+Nazilli,+Ayd%C4%B1n,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Main hall, Sümerbank cotton works, Nazilli".
  - Images: [Google Images: Sümerbank Basma Fabrikası Nazilli](https://www.google.com/search?tbm=isch&q=S%C3%BCmerbank+Basma+Fabrikas%C4%B1+Nazilli)
- **Officials' blocks, Sümerbank cotton works, Nazilli**. Three long two-storey slabs with 48 flats, from the first phase of the works of 1935 to 1937; their state is not given ([Doğan 2023](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf)).
  - Maps: [Google Maps: Sümer Kampüsü, Nazilli, Aydın, Turkey](https://www.google.com/maps/search/?api=1&query=S%C3%BCmer+Kamp%C3%BCs%C3%BC,+Nazilli,+Ayd%C4%B1n,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Officials' blocks, Sümerbank cotton works, Nazilli".
  - Images: [Google Images: Sümerbank Nazilli memur lojmanları Nazilli](https://www.google.com/search?tbm=isch&q=S%C3%BCmerbank+Nazilli+memur+lojmanlar%C4%B1+Nazilli)
- **Single workers' pavilions, Sümerbank cotton works, Nazilli**. Two were built in the first phase of the works of 1935 to 1937, each with six dormitories in low wings; they became 19 flats in 1940, and their state is not given ([Doğan 2023](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf)).
  - Maps: [Google Maps: Sümer Kampüsü, Nazilli, Aydın, Turkey](https://www.google.com/maps/search/?api=1&query=S%C3%BCmer+Kamp%C3%BCs%C3%BC,+Nazilli,+Ayd%C4%B1n,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Single workers' pavilions, Sümerbank cotton works, Nazilli".
  - Images: [Google Images: Sümerbank Nazilli işçi pavyonu Nazilli](https://www.google.com/search?tbm=isch&q=S%C3%BCmerbank+Nazilli+i%C5%9F%C3%A7i+pavyonu+Nazilli)

#### 12. Nano Banana 3 prompt
> The Sümerbank cloth works at Kayseri, central Anatolia, Turkey, in late 1935, newly opened. In front, the large warehouse: a long one-storey building with lower strips along both long sides and a higher middle, a slim grey concrete skeleton, wall panels of grey-brown volcanic tuff between the posts, a colonnade along the side that faces a railway track, large iron doors with dark iron strip windows above them. Behind it spreads the huge, very low main hall under a sawtooth roof, row after row of north-facing glass. To one side, a long low fire station with large vehicle doors. Open bare yard, any lettering band left blank. Leave out glazed wall gaps, rusting steel additions, yellow paint and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Asiliskender 2013, Docomomo Journal: Kayseri textile mill](https://docomomojournal.com/index.php/journal/article/download/191/299): hall size, gate, losses, reuse and listing.
- [Semiz and Toplu 2019: Kayseri mill](https://dergipark.org.tr/tr/download/article-file/836386): dates, hall size, building list, designer and contractor.
- [Doğan 2023: Nazilli mill](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf): dates, half-vault roof, housing types and state today.
- [Cirik and Haştemoğlu 2024: Nazilli and sister mills](https://dergipark.org.tr/en/download/article-file/4364160): the other Sümerbank works.
- [gzt: Kayseri mill](https://www.gzt.com/mimari/erken-cumhuriyette-sanayi-hamlesi-kayseri-sumerbank-bez-fabrikasi-3774871): frame grid, beams, air ducts and hall windows.
- [Architizer: Sümer Campus warehouse](https://architizer.com/projects/abdullah-gul-university-sumer-campus-warehouse-building-adaptive-reuse): walls, spans, heights, windows and colonnade.
- [Architizer: Sümer Campus fire station](https://architizer.com/projects/agu-suemer-campus-fire-station-building-adaptive-reuse): area, form and reuse.
- [Architizer: Presidential Museum, former power house](https://architizer.com/projects/abdullah-guel-presidential-museum-and-library): reuse of the power station.
- [Commons: Abdullah Gül University](https://commons.wikimedia.org/wiki/Category:Abdullah_G%C3%BCl_University): wall colour and pillared walk today.

#### 14. Confidence
**Confidence: Medium.** The dates, the designer, the two hall roofs and the Kayseri warehouse are well sourced. The gate, the power house, window sizes, housing heights and every original colour are thin or missing, and the whole style rests on two sites.

### TR-24 · Aegean stone oil and soap works with chimney (*zeytinyağı fabrikası*, *sabunhane*)

**Category:** Industrial or infrastructure 1870–1939
**At a glance:** A long, narrow two-storey works of stone below and brick above, under a low tiled roof, with one slim brick chimney rising from its wall.

#### 1. Name and local term
- **Terms.** *Zeytinyağı fabrikası* is an olive-oil works, *sabunhane* a soap works and *baca* the chimney ([İgüs 2022](https://dergipark.org.tr/en/download/article-file/2406613)).
- **Twins.** Oil and soap works share one form, and the Ertem works in Ayvalık holds a soap block and an oil block side by side ([Yıldız and Şahin Güçhan 2018](https://iris.polito.it/retrieve/handle/11583/2723874/230902)).

Style, not building type: an industrial archetype built around the olive-oil works, which earns a slot because one local mix of stone, brick, low tile roof and single chimney also covers soap works, stores and workshops.

#### 2. Regions and period
- **Region.** Ayvalık and Cunda (Alibey Island) on the northern Aegean, with one tall flour mill in İzmir as a variant.
- **Period.** The first steam press came in 1884, and dated works follow in 1910 and 1911 ([İgüs 2022](https://dergipark.org.tr/en/download/article-file/2406613)). The type is older than 1905 and was the normal picture of the town in our years.
- **Numbers.** Ayvalık had 78 oil works and 26 soap works in 1894, then 32 and 28 in 1923 ([Yıldız and Şahin Güçhan 2018](https://iris.polito.it/retrieve/handle/11583/2723874/230902)), and 18 and 13 by 1938 ([Uçar and Özkan Tekneci 2026](https://dergipark.org.tr/tr/download/article-file/5259579)).

#### 3. Building types
- **Survey count.** One study of the town lists 20 oil works, 4 soap works, 4 combined ones, 34 warehouses with workshops and 23 with shops ([METU thesis, Ayvalık olive-oil industry](https://etd.lib.metu.edu.tr/upload/12609171/index.pdf)).
- **Two-storey works.** The main type, often around a yard ([METU thesis, Ayvalık olive-oil industry](https://etd.lib.metu.edu.tr/upload/12609171/index.pdf)); at Ertem about half the plot is open ([Yıldız and Şahin Güçhan 2018](https://iris.polito.it/retrieve/handle/11583/2723874/230902)).
- **One-storey works.** A plain masonry shed with a triangular pediment, as at Vakıflar ([Aytaç 2024](https://dergipark.org.tr/en/download/article-file/3937973)).
- **Tall variant.** The Tuzakoğlu flour mill in İzmir, four storeys of stone in two joined blocks ([İZKA, industrial heritage](https://izka.org.tr/wp-content/uploads/2021/08/endustriyel-miras.pdf)).

#### 4. Silhouette and roof
- **Roof.** Low hipped or gabled, in Marseille tile ([METU thesis, Ayvalık olive-oil industry](https://etd.lib.metu.edu.tr/upload/12609171/index.pdf)). No source gives the pitch.
- **Three outlines.** One storey with a hipped roof; one storey with a gable and triangular front; two or three storeys mixing hip and gable, sometimes with a rose window in the gable (same source).
- **Chimney of an oil works.** Tall, cylindrical and of brick ([Aytaç 2024](https://dergipark.org.tr/en/download/article-file/3937973)), or conical and plain, with one hexagonal exception in the town ([METU thesis, Ayvalık olive-oil industry](https://etd.lib.metu.edu.tr/upload/12609171/index.pdf)).
- **Chimney of a soap works.** Sources differ: probably smaller and square, says a study of Cunda ([Uçar and Özkan Tekneci 2026](https://dergipark.org.tr/tr/download/article-file/5259579)); cylindrical at the 150 Evler works ([İgüs 2022](https://dergipark.org.tr/en/download/article-file/2406613)).

#### 5. Facade
- **Stone and brick.** The Ertem soap block has stone below and brick above; its oil block is brick with cut-stone corners ([Yıldız and Şahin Güçhan 2018](https://iris.polito.it/retrieve/handle/11583/2723874/230902)).
- **Upstairs windows.** Tall, round-arched, with keystones, at the 150 Evler works ([İgüs 2022](https://dergipark.org.tr/en/download/article-file/2406613)).
- **Cunda front.** A central door, windows about twice as high as wide, and iron balconies ([Uçar and Özkan Tekneci 2026](https://dergipark.org.tr/tr/download/article-file/5259579)).
- **Local stone.** The volcanic *sarımsak taşı* of Ayvalık's houses is called rose-brown and pinkish red ([Asımgil and Erdoğdu](https://dergipark.org.tr/tr/download/article-file/236131)); no source names the stone of the works.
- **Flour mill.** Rough stone, four to five storeys, as photographs show ([Commons: İzmir Meslek Fabrikası](https://commons.wikimedia.org/wiki/Category:%C4%B0zmir_Meslek_Fabrikas%C4%B1)); the İZKA booklet counts four.

**Palette:** dusty rose-brown stone, red-brown brick, red Marseille tile and a brick chimney (estimate from the materials; no source names the colours of a works).

#### 6. Signature details
- **Saw-tooth eaves.** *Kirpi saçak*, eaves of bricks set at an angle like teeth, at the 150 Evler works ([İgüs 2022](https://dergipark.org.tr/en/download/article-file/2406613)).
- **Roof light.** A small one, half the size of the other windows, on the same building (same source).
- **Olive chutes.** Timber chutes dropped the olives from the upstairs store to the presses ([METU thesis, Ayvalık olive-oil industry](https://etd.lib.metu.edu.tr/upload/12609171/index.pdf)).
- **Inside the stores.** Timber trusses, timber mezzanines and iron tension bars ([Özahi Kurt 2019](https://etd.lib.metu.edu.tr/upload/12624413/index.pdf)).

**Street furniture:** paving only, recorded in Cunda: rounded dark volcanic stones with a centre channel of rectangular slabs, and small-pebble courtyards ([Yaylalı, Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf)). Lamps, carts and signs are not documented online for these works.

#### 7. Typical proportions

| Element | Figure | Building and source |
|---|---|---|
| Soap block | 8 × 23.5 m, 7.5 m high, two storeys | Ertem works, 1910 ([Yıldız and Şahin Güçhan 2018](https://iris.polito.it/retrieve/handle/11583/2723874/230902)) |
| Oil block | 8 × 15.9 m, 7.45 m high, two storeys | same |
| Plot; built area | 1,125 m²; 582 m² | same |
| Eaves height; wall | about 7.5 to 8 m (the study's estimate); about 60 cm | Cunda soap works ([Uçar and Özkan Tekneci 2026](https://dergipark.org.tr/tr/download/article-file/5259579)) |
| Main door | about 140 to 160 × 300 cm (estimated from a photograph) | same |
| Chimney base of an oil works | 2.50 to 2.90 m | comparison in the same study |
| Chimney | 12 m high, 3 m across | Tariş works, a rebuild ([Aytaç 2024](https://dergipark.org.tr/en/download/article-file/3937973)) |
| Floor area | 392.94 m² | 150 Evler works ([İgüs 2022](https://dergipark.org.tr/en/download/article-file/2406613)) |

**Kit fit:** the Ertem blocks fit 2 × 6 bays (8 × 24 m) and 2 × 4 bays (8 × 16 m). Two storeys in 7.5 to 8 m make 375 to 400 cm each, 25 to 50 cm over the kit's 350 (estimate; the sources give no clear heights), so 350 works and 400 cm is the truer variant. A chimney of 12 m stands 1.6 times as high as a 7.5 m hall. Window sizes were not found.

#### 8. Damaged and ruined look
- **Ruin model: the 150 Evler soap works.** It is disused, with ground-floor windows partly bricked up and the south door walled ([İgüs 2022](https://dergipark.org.tr/en/download/article-file/2406613)).
- **Fallen chimney.** The chimney of the Tariş works fell in an earthquake dated 1945 ([Aytaç 2024](https://dergipark.org.tr/en/download/article-file/3937973)); the Cunda study dates the one that damaged its soap works to 1944 ([Uçar and Özkan Tekneci 2026](https://dergipark.org.tr/tr/download/article-file/5259579)).
- **Under the surface.** Rubble walls, brick hearths and timber floors at Cunda (same source).
- **Over-restored.** At Vakıflar the stone was plastered and painted and a glass front added ([Aytaç 2024](https://dergipark.org.tr/en/download/article-file/3937973)); leave that look out.

#### 9. Weathering and vegetation
- **Damp.** In the town's old stores damp and loose plaster appear where roof water collects ([Özahi Kurt 2019](https://etd.lib.metu.edu.tr/upload/12624413/index.pdf)).
- **Soot, oil stains and plants.** Not documented.

#### 10. Architects and builders
No architect is named; the sources give owners.
- **Anastasyos Yorgolos:** built the Ertem works ([Yıldız and Şahin Güçhan 2018](https://iris.polito.it/retrieve/handle/11583/2723874/230902)).
- **Yuan Tuzakoğlu and Vasil İstefanidi:** the flour mill in İzmir ([Hürriyet, flour mill](https://www.hurriyet.com.tr/ege/tarihi-bina-bakin-ne-olacak-40061330)).
- **Hadkinson:** the first steam press of 1884 ([İgüs 2022](https://dergipark.org.tr/en/download/article-file/2406613)).

#### 11. Real examples
- **Ertem works, 14. Sokak, Ayvalık**. The kit model, with a soap block and an oil block of 1910 built by Anastasyos Yorgolos; disused since 2000 when studied ([Yıldız and Şahin Güçhan 2018](https://iris.polito.it/retrieve/handle/11583/2723874/230902)). A later article describes a restored "Ertemler Yağhanesi" as the Rahmi Koç Museum, probably the same building ([Aytaç 2024](https://dergipark.org.tr/en/download/article-file/3937973)).
  - Maps: [Google Maps: Ertem Zeytinyağı Fabrikası, 14. Sokak, Sakarya Mahallesi, Ayvalık, Turkey](https://www.google.com/maps/search/?api=1&query=Ertem+Zeytinya%C4%9F%C4%B1+Fabrikas%C4%B1,+14.+Sokak,+Sakarya+Mahallesi,+Ayval%C4%B1k,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Ertem works, 14. Sokak, Ayvalık".
  - Images: [Google Images: Ertem Zeytinyağı Fabrikası Ayvalık](https://www.google.com/search?tbm=isch&q=Ertem+Zeytinya%C4%9F%C4%B1+Fabrikas%C4%B1+Ayval%C4%B1k)
- **Sabuncugil oil works, Ayvalık**. An oil works with the year 1911 on its door arch; its state is not given ([İgüs 2022](https://dergipark.org.tr/en/download/article-file/2406613)).
  - Maps: [Google Maps: Sabuncugil Zeytinyağı Fabrikası, Ayvalık, Turkey](https://www.google.com/maps/search/?api=1&query=Sabuncugil+Zeytinya%C4%9F%C4%B1+Fabrikas%C4%B1,+Ayval%C4%B1k,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Sabuncugil oil works, Ayvalık".
  - Images: [Google Images: Sabuncugil Zeytinyağı Fabrikası Ayvalık](https://www.google.com/search?tbm=isch&q=Sabuncugil+Zeytinya%C4%9F%C4%B1+Fabrikas%C4%B1+Ayval%C4%B1k)
- **150 Evler soap works, Atatürk Bulvarı, Ayvalık**. The best source for details, probably of 1911, with stone below, brick above and a cylindrical chimney; disused ([İgüs 2022](https://dergipark.org.tr/en/download/article-file/2406613)).
  - Maps: [Google Maps: Atatürk Bulvarı, 150 Evler Mahallesi, Ayvalık, Turkey](https://www.google.com/maps/search/?api=1&query=Atat%C3%BCrk+Bulvar%C4%B1,+150+Evler+Mahallesi,+Ayval%C4%B1k,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "150 Evler soap works, Atatürk Bulvarı, Ayvalık".
  - Images: [Google Images: 150 Evler tarihi sabunhane Ayvalık](https://www.google.com/search?tbm=isch&q=150+Evler+tarihi+sabunhane+Ayval%C4%B1k)
- **Tuzakoğlu flour mill, Şehitler Caddesi, İzmir**. The tall variant, dated 1908 and restored from 2014 for vocational courses ([Hürriyet, flour mill](https://www.hurriyet.com.tr/ege/tarihi-bina-bakin-ne-olacak-40061330)); another page says only that it was working in 1908 and may have had earlier owners ([Levantine Heritage](https://levantineheritage.com/dgm.htm)).
  - Maps: [Google Maps: Tarihi Un Fabrikası Meslek Fabrikası, Şehitler Caddesi, Halkapınar, İzmir, Turkey](https://www.google.com/maps/search/?api=1&query=Tarihi+Un+Fabrikas%C4%B1+Meslek+Fabrikas%C4%B1,+%C5%9Eehitler+Caddesi,+Halkap%C4%B1nar,+%C4%B0zmir,+Turkey)
  - Commons: [Commons: İzmir Meslek Fabrikası](https://commons.wikimedia.org/wiki/Category:%C4%B0zmir_Meslek_Fabrikas%C4%B1) (category for the building)
  - Images: [Google Images: Meslek Fabrikası tarihi un fabrikası İzmir](https://www.google.com/search?tbm=isch&q=Meslek+Fabrikas%C4%B1+tarihi+un+fabrikas%C4%B1+%C4%B0zmir)
- **Soap works, Mithat Paşa Mahallesi, Cunda**. Stand-in, building year unknown but standing by 1906: damaged in 1944, gone by the 1960s and rebuilt in 2024 to 2025 as a restaurant, so its sizes are useful but today's building is new ([Uçar and Özkan Tekneci 2026](https://dergipark.org.tr/tr/download/article-file/5259579)).
  - Maps: [Google Maps: Mithat Paşa Mahallesi, Cunda, Ayvalık, Turkey](https://www.google.com/maps/search/?api=1&query=Mithat+Pa%C5%9Fa+Mahallesi,+Cunda,+Ayval%C4%B1k,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Soap works, Mithat Paşa Mahallesi, Cunda".
  - Images: [Google Images: Cunda tarihi sabunhane Ayvalık](https://www.google.com/search?tbm=isch&q=Cunda+tarihi+sabunhane+Ayval%C4%B1k)
- **Vakıflar works, now Olive Museum, Ayvalık**. Stand-in, undated: the one-storey type with a pediment, a museum since 2012, with its stone plastered over ([Aytaç 2024](https://dergipark.org.tr/en/download/article-file/3937973)).
  - Maps: [Google Maps: Vakıflar Zeytin Müzesi, Ayvalık, Turkey](https://www.google.com/maps/search/?api=1&query=Vak%C4%B1flar+Zeytin+M%C3%BCzesi,+Ayval%C4%B1k,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Vakıflar works, now Olive Museum, Ayvalık".
  - Images: [Google Images: Vakıflar Zeytinyağı Fabrikası Zeytin Müzesi Ayvalık](https://www.google.com/search?tbm=isch&q=Vak%C4%B1flar+Zeytinya%C4%9F%C4%B1+Fabrikas%C4%B1+Zeytin+M%C3%BCzesi+Ayval%C4%B1k)
- **Kırlangıç works, Ayvalık**. Stand-in, 19th century: the main building and chimney remain, while the service buildings were replaced in concrete ([Aytaç 2024](https://dergipark.org.tr/en/download/article-file/3937973)).
  - Maps: [Google Maps: Kırlangıç Zeytinyağı Fabrikası, Ayvalık, Turkey](https://www.google.com/maps/search/?api=1&query=K%C4%B1rlang%C4%B1%C3%A7+Zeytinya%C4%9F%C4%B1+Fabrikas%C4%B1,+Ayval%C4%B1k,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Kırlangıç works, Ayvalık".
  - Images: [Google Images: Kırlangıç Zeytinyağı Fabrikası Ayvalık](https://www.google.com/search?tbm=isch&q=K%C4%B1rlang%C4%B1%C3%A7+Zeytinya%C4%9F%C4%B1+Fabrikas%C4%B1+Ayval%C4%B1k)
- **Tariş works, Ayvalık**. Stand-in, 19th century: a group of six buildings, partly rebuilt and reopened in 2019 with a shop and restaurants; its chimney is new ([Aytaç 2024](https://dergipark.org.tr/en/download/article-file/3937973)).
  - Maps: [Google Maps: Tariş Zeytinyağı Fabrikası, Ayvalık, Turkey](https://www.google.com/maps/search/?api=1&query=Tari%C5%9F+Zeytinya%C4%9F%C4%B1+Fabrikas%C4%B1,+Ayval%C4%B1k,+Turkey)
  - Commons: no category or file found for this building. Look up yourself: search Wikimedia Commons for "Tariş works, Ayvalık".
  - Images: [Google Images: Tariş Zeytinyağı Fabrikası Ayvalık](https://www.google.com/search?tbm=isch&q=Tari%C5%9F+Zeytinya%C4%9F%C4%B1+Fabrikas%C4%B1+Ayval%C4%B1k)

#### 12. Nano Banana 3 prompt
> The 150 Evler soap works in Ayvalık, on the Aegean coast of Turkey, in 1912. One two-storey works on a rectangular plan: ground floor of dusty rose-brown rough stone, upper floor of red-brown brick, a neat saw-tooth brick course under the eaves. Upstairs a row of tall round-arched windows with keystones; downstairs a few plain openings and one wide door. A low roof of red Marseille tile with one small roof light. A single slim cylindrical brick chimney rises from the wall, clearly taller than the roof. A small walled yard at the side, on a plain earth street. Leave out bricked-up windows, plastered or painted stone, glass fronts, concrete annexes, plastic windows and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

#### 13. Sources
- [Yıldız and Şahin Güçhan 2018: Ertem works](https://iris.polito.it/retrieve/handle/11583/2723874/230902): block sizes, materials, date, builder and the counts of 1894 and 1923.
- [Uçar and Özkan Tekneci 2026: Cunda soap works](https://dergipark.org.tr/tr/download/article-file/5259579): walls, eaves, door, chimney base, front and rebuilding.
- [İgüs 2022: Ayvalık soap works](https://dergipark.org.tr/en/download/article-file/2406613): the 150 Evler works, its details and the dated works.
- [Aytaç 2024: four Ayvalık works](https://dergipark.org.tr/en/download/article-file/3937973): Vakıflar, Kırlangıç and Tariş, chimneys and alterations.
- [METU thesis: Ayvalık olive-oil industry](https://etd.lib.metu.edu.tr/upload/12609171/index.pdf): survey counts, roof types, chimneys and chutes.
- [Özahi Kurt 2019, METU thesis: Ayvalık depots](https://etd.lib.metu.edu.tr/upload/12624413/index.pdf): inside structure and damp.
- [Asımgil and Erdoğdu: Ayvalık houses](https://dergipark.org.tr/tr/download/article-file/236131): colour of the local stone.
- [Yaylalı, ITU thesis: Cunda](https://polen.itu.edu.tr/bitstream/11527/4293/1/4374.pdf): street paving.
- [İZKA: industrial heritage of İzmir](https://izka.org.tr/wp-content/uploads/2021/08/endustriyel-miras.pdf): the flour mill's storeys and material.
- [Hürriyet: flour mill in İzmir](https://www.hurriyet.com.tr/ege/tarihi-bina-bakin-ne-olacak-40061330): its date, owners and restoration.
- [Levantine Heritage: flour mill in İzmir](https://levantineheritage.com/dgm.htm): the doubt about its date.
- [Commons: İzmir Meslek Fabrikası](https://commons.wikimedia.org/wiki/Category:%C4%B0zmir_Meslek_Fabrikas%C4%B1): stone and storeys of the flour mill.

#### 14. Confidence
**Confidence: Medium.** Outline and materials agree across several studies of Ayvalık; the block sizes come from two works, one of them an estimate. Only four examples carry a date in the period, one of them "probably", and windows, roof pitch, original chimney heights and colours are missing.

### Considered and not given a slot: Railways, piers and industry

- **Concrete grain silo of the early 1930s.** The first four state silos, at Ankara, Konya, Eskişehir and Sivas, were identical and held 4,000 tons each; the bins were cast in slip-formed concrete ([Bulut, METU thesis: grain silos](https://open.metu.edu.tr/bitstream/handle/11511/95439/Nihan_Bulut_MSc_Thesis.pdf)). No outer sizes were found in the part that could be read. It could be swapped in as a landmark beside a station.
- **Tobacco warehouse and cigarette factory.** Istanbul's Cibali and Samsun's works date from the 1880s ([Tunçer and Ateş Can 2022: three tobacco factories](https://dergipark.org.tr/en/download/article-file/2253654)), so they are older than the period; the İzmir warehouse of 1905 is a single two-storey building ([İZKA: industrial heritage of İzmir](https://izka.org.tr/wp-content/uploads/2021/08/endustriyel-miras.pdf)).
- **Sugar-factory town.** Alpullu, Uşak and Eskişehir are a variant inside TR-21, because no source gives the size of any of them.
- **Gasworks.** The gasworks of Istanbul and İzmir are of the 19th century; TR-21 names them as parents.

## Finish: from styles to kits

This chapter turns the 24 entries into a build plan. It shows which styles can share a street in Istanbul about 1912, in İzmir about 1930 and in Ankara about 1930, which pairings look wrong, and which ten styles to build first, with two kit texts for each of the ten.

### 1. Styles that combine in one believable town

#### Street mix: Istanbul about 1912

A street climbs from the bankers' quarter of Karaköy to Beyoğlu, with one lane of old row houses at its side, in 1912. Every dated building below stood by then; colours are today's unless a source gives the old ones. From corner to corner:

- **Lower corner, TR-2.** After Tütün Han, 1910–11: four storeys, a taller corner tower under a lead-covered, dome-like roof, blue and white tile panels ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)).
- **Next plot, TR-2.** After Ankara Han, 1911–12: five storeys, pilasters with stalactite capitals, a wide goods door ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)). Pale grey-beige stone is a choice.
- **Office corner, TR-4.** After Vlora Han, 1904–08: six storeys with high rose reliefs ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)) and a curved corner in grey stone, blackened today ([Commons: Vlora Han](https://commons.wikimedia.org/wiki/Category:Vlora_Han)): paint it clean.
- **Street wall, TR-4.** After Baudouy Apartmanı, 1907: rows of large rectangular windows and angular ironwork ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)). Its storeys are not given; five is a choice.
- **Landmark, TR-4.** After Mısır Apartmanı, 1910 ([Bayram & Turgut 2021, Mısır and Ceylan apartments](https://dergipark.org.tr/tr/download/article-file/1646427)): grey stone, designed with six storeys by one study, without the two terraced ones added later ([Taşer, buildings of Mehmed Reşad's reign](https://dergipark.org.tr/tr/download/article-file/5579451)).
- **Upper corner, TR-4.** After Frej Apartmanı, 1905–06 by a traveller's list ([Grande Flânerie, Art Nouveau in Istanbul](https://grandeflanerie.com/istanbulartnouveau/)): tall and grey, with a rounded corner ([Commons: Frej Apartment](https://commons.wikimedia.org/wiki/Category:Frej_Apartment)).
- **Side lane, TR-6.** Party-wall houses of three storeys, 4 to 5 m wide, each with one closed bay and a balcony above it ([Yücel 2004, row house in Istanbul](https://www.az.itu.edu.tr/jfa/article/download/529/479/1415)), in lime white, salmon and rose, with one boarded neighbour.
- **Street.** Gas lamps, 1,988 of them in Beyoğlu in 1912, and no overhead tram wire, because electric trams began on 11 February 1914 ([History of Istanbul, electric lighting](https://istanbultarihi.ist/assets/uploads/pdf/istanbulun-aydinlatilmasinda-elektrik-donemi-357.pdf)). Shops on the ground floors, blank signs. Paving and lamp shapes are not documented online. The building law allowed at most 15 m of height on a street of 7.5 m ([Özcan 2006, urban reforms of the Tanzimat](https://dergipark.org.tr/tr/download/article-file/13268); [Aksoylu 2017, urban patterns of Istanbul](https://scispace.com/pdf/transformation-of-the-urban-patterns-of-istanbul-under-the-23bztsw3re.pdf)), so give the five- and six-storey fronts a wider street (estimate) and the row houses a lane of about 6 m.

**Documented together:** Tütün Han and Ankara Han are neighbours on Bankalar Caddesi ([Aktemur & Arslan, First National style in Karaköy](https://dergipark.org.tr/en/download/article-file/28492)); Vlora Han ([ArtDog Istanbul, Art Nouveau heritage](https://artdogistanbul.com/en/istanbul-and-its-art-nouveau-heritage/)) shares Büyük Postane Caddesi in Sirkeci with the Grand Post Office of 1905–09 ([Erdoğan & Eynallı, Architect Vedat Tek](https://acikerisim.fsm.edu.tr/bitstreams/33b8f4d2-be66-4cc4-b7e0-d24e31e9a8e0/download)).

**Our combination:** Karaköy, Sirkeci and Beyoğlu are three places drawn as one street, and no source shows these fronts side by side. The row house is an older type: no example has an exact building year after 1905.

#### Street mix: İzmir about 1930

The new boulevards of Konak, such as Gazi Bulvarı, rebuilt after the fire of September 1922 under a plan of 1925 ([Çıkış 2011, pages 45–61](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-28-2/45-61.pdf)), meet the older terraces of Alsancak. From corner to corner:

- **Boulevard corner, TR-8.** After the Ottoman Bank, opened in 1928: a basement and three storeys in stone-like render, an octagonal tower with a loggia and a tiled cap ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)); salmon-pink today ([Commons: Ottoman Bank Building (İzmir)](https://commons.wikimedia.org/wiki/Category:Ottoman_Bank_Building_%28%C4%B0zmir%29)).
- **Next to it, TR-8.** After the Banca Commerciale Italiana, 1928: two storeys, five bays, round arches, wide eaves ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)). Yellow-cream is a choice.
- **Next corner, TR-8.** After Akseki Han, whose tiles were ordered in 1916: three storeys, a cut corner raised into a dome, bright tile panels ([Akseki Han tiles](https://dergipark.org.tr/tr/download/article-file/409943)); white with grey trim today, the dome small and round ([Commons: Akseki Han](https://commons.wikimedia.org/wiki/Category:Akseki_Han)).
- **Second boulevard, TR-8.** After the Exchange, 1926 to 1928 ([İzmir cement tiles](https://dergipark.org.tr/en/download/article-file/4003766)): two to three storeys with an onion dome on the corner, ochre in older photographs ([Commons: Stock Exchange Palace, İzmir](https://commons.wikimedia.org/wiki/Category:Stock_Exchange_Palace,_%C4%B0zmir)).
- **Its neighbour, TR-8.** After Silahçıoğlu Han, 1928 to 1930, three storeys ([İzmir cement tiles](https://dergipark.org.tr/en/download/article-file/4003766)): a round corner tower with wide eaves, ochre-orange today ([Commons: Silahçıoğlu Han](https://commons.wikimedia.org/wiki/Category:Silah%C3%A7%C4%B1o%C4%9Flu_Han)).
- **Round the corner, TR-7.** A terrace of two-storey houses on raised basements, in stone or in pink, ochre and cream render, each with a white timber bay in the middle ([Commons: Houses in İzmir](https://commons.wikimedia.org/wiki/Category:Houses_in_%C4%B0zmir)).
- **End of the street, TR-21.** The electricity works, opened on 18 October 1928 ([İZKA, industrial heritage](https://izka.org.tr/wp-content/uploads/2021/08/endustriyel-miras.pdf)). No source describes its front, so the brick hall of Istanbul's power station stands in for it.
- **Street.** Electric trams with pink cars, running since 1927 ([Wikipedia: Trams in İzmir](https://en.wikipedia.org/wiki/Trams_in_%C4%B0zmir)); whether they used these boulevards was not checked. Shops below, blank signs. Lamps and paving are not documented online. The square's monument came in 1932 ([Berkant and Bayazıt 2024](https://dergipark.org.tr/en/download/article-file/3601492)), so no plinth yet.

**Documented together:** the Exchange and Silahçıoğlu Han stand on Gazi Bulvarı ([Berkant and Bayazıt 2024](https://dergipark.org.tr/en/download/article-file/3601492); [İzmir cement tiles](https://dergipark.org.tr/en/download/article-file/4003766)), the Ottoman Bank and the Italian bank on Cumhuriyet Bulvarı ([Mongeri article](https://dergipark.org.tr/en/download/article-file/5148543)), Akseki Han and Büyük Kardıçalı Han on Mimar Kemalettin Caddesi ([Akseki Han tiles](https://dergipark.org.tr/tr/download/article-file/409943); [İzmir culture directorate](https://izmir.ktb.gov.tr/EN-243129/izmirs-inns.html)).

**Our combination:** bank corner, terrace and power station within one walk. No source read here says which streets the fire spared; that Alsancak's 52 registered houses lay outside it is our inference ([Megaron 2015, Alsancak houses](https://pdf.journalagent.com/megaron/pdfs/MEGARON_10_1_57_69.pdf)). The National Library opened only in 1933 ([Özel 2015](https://dergipark.org.tr/tr/download/article-file/593614)), so show it as a building site or leave it out.

#### Street mix: Ankara about 1930

One avenue leads from Ulus, the parliament quarter, down to the Ministry of Health at Sıhhiye. From corner to corner:

- **Head of the avenue, TR-1.** After the Second Assembly, 1923: two floors over a basement ([Aşit Büyükkırcalı 2021, HKU thesis](https://openaccess.hku.edu.tr/bitstreams/28cb3c8e-5eef-417e-9af8-dd056e8002bb/download)) in pink Ankara stone ([Gür 2019, Periodica Polytechnica](https://pp.bme.hu/ar/article/download/12159/8313)), three pointed arches under a low tiled roof ([Commons: Museum of the Republic](https://commons.wikimedia.org/wiki/Category:Museum_of_the_Republic)).
- **The hotel, TR-1.** After Ankara Palas, completed in 1927 ([Yavuz 1981, Mimar Kemalettin](https://open.metu.edu.tr/bitstream/handle/11511/51190/53-76.pdf)): two floors over a basement, two corner towers, a dome over the entrance; mustard-yellow today ([Commons: Ankara Palas](https://commons.wikimedia.org/wiki/Category:Ankara_Palas)).
- **Facing the hotel, TR-10.** After the old Court of Accounts, a body of 1925 with a cubic, deeply grooved front of 1930 ([Goethe-Institut: old Court of Accounts](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/kas/trindex.htm)). Its storeys and colour are not in our sources; three storeys in grey render is a choice.
- **Shopping street, TR-3.** After the four houses of 1924 in Mevsim Street: four to five storeys, half-round projections, shops with tall windows below ([Genç 2022, Mevsim Street apartments](https://open.metu.edu.tr/bitstream/handle/11511/101960/%C4%B0laydaGen%C3%A7_MSThesis.pdf)).
- **Big block, TR-3.** After the Second Evkaf Apartment, 1928 to 1930: seven storeys counting basement and attic, chamfered corners ([Second Evkaf Apartment article](https://dergipark.org.tr/tr/download/article-file/3831192)), pink render made to look like stone ([Yeni Ankara, 4 August 2026](https://www.yeniankara.com.tr/ankara/ankaranin-tehlike-altindaki-ikonik-mirasi-ii-evkaf-apartmani-ve-acil-restorasyon-cagrisi-178036)).
- **The boulevard, TR-10.** After the Ministry of Health, opened in 1928: three storeys over a basement, more than 70 m long, Ankara stone below and grey render above ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)).
- **Beyond it, TR-10.** After the Commercial High School, 1928 to 1930: two storeys, a steep tiled roof and a clock tower ([Goethe-Institut: Commercial High School](https://www.goethe.de/ins/tr/ank/prj/urs/geb/bil/han/trindex.htm)).
- **Street.** Rolled earth with stone kerbs is an estimate from the mostly unpaved streets of about 1920; in 1923 only 200 lamps could be lit ([TÜBA chapter on Ankara 1919–23](https://tuba.gov.tr/files/yayinlar/tarih-serisi/TUBA-978-625-8352-74-0_ch07.pdf)). The boulevard has a planted middle strip, young trees and lamp posts ([Commons: Former building of the Ministry of Health (Turkey)](https://commons.wikimedia.org/wiki/Category:Former_building_of_the_Ministry_of_Health_%28Turkey%29)). No source read here mentions a tram, and the bus fleet started on 1 October 1935 ([Yeni Ankara, 16 July 2026](https://www.yeniankara.com.tr/ankara/baskentte-ilk-toplu-tasima-nasil-basladi-175677)): draw carts and a few cars (estimate).

**Documented together:** the Court of Accounts stands opposite Ankara Palas, between the two Assembly buildings ([Goethe-Institut: old Court of Accounts](https://www.goethe.de/ins/tr/ank/prj/urs/geb/res/kas/trindex.htm)), so the first three fronts share one real street.

**Our combination:** Ulus and Sıhhiye are pulled together into one short avenue. The Central Bank came in 1931 to 1933 ([Goethe-Institut: Central Bank](https://www.goethe.de/ins/tr/ank/prj/urs/geb/ban/zen/trindex.htm)) and is left out. An old timber-framed lane (TR-11) under the citadel would be plausible, but none of our sources describes Ankara's own.

#### Other mixes the sources support

- **Kadıköy, Istanbul, about 1917 (TR-5, TR-4, TR-19, TR-20).** One district holds the wooden summer mansions of Erenköy ([Erarslan 2023, Kadıköy summerhouses](https://www.az.itu.edu.tr/jfa/article/download/712/656/3893)), apartment houses of 1909 in Yeldeğirmeni ([Kayhan Tunalı 2026, Yeldeğirmeni apartments](https://dergipark.org.tr/tr/download/article-file/4675135)), the terminus of 1909 ([ICCAUA journal, Haydarpaşa](https://journal.iccaua.com/jiccaua/article/download/381/373/830)) and the tiled pier of 1915 to 1917 ([Başar 2007, Büyükdere pier](https://polen.itu.edu.tr/bitstream/11527/4299/1/4814.pdf)).
- **Edirne (TR-11, TR-20).** Timber houses of 1905 to 1910 stand on the grid of Kaleiçi ([Meriç 2019, Edirne Kaleiçi after 1903](https://acikerisim.uludag.edu.tr/bitstreams/65ccc3d8-ef3b-4bf9-a57a-61b9a0c8807b/download)), and the long station with two round towers ([Commons: Karaağaç railway station](https://commons.wikimedia.org/wiki/Category:Karaa%C4%9Fa%C3%A7_railway_station)) stands at Karaağaç, opened in 1910 by one study ([Başar and Erdoğan 2009](https://core.ac.uk/download/229922055.pdf)) and halted by the war by another ([Zencirkıran 2024](https://dergipark.org.tr/en/download/article-file/3799736)).
- **Kayseri in late 1935 (TR-16, TR-20, TR-23).** Flat-roofed stone houses in Germir ([Alparslan 2022, Germir](https://acikerisim.fsm.edu.tr/bitstreams/95079d20-5b43-4ac0-acbd-b14114be4f94/download)), a yellow railway staff house of 1928 ([Sunay 2021](https://dergipark.org.tr/en/download/article-file/2040278)) and the cloth works opened on 16 September 1935 ([Semiz and Toplu 2019](https://dergipark.org.tr/tr/download/article-file/836386)).
- **Ayvalık and Cunda (TR-17, TR-24).** Stone town houses with pilasters and a shop door ([Akın 2015, Ayvalık](https://dergipark.org.tr/en/download/article-file/255014)) in a town that had 32 oil works and 28 soap works in 1923 ([Yıldız and Şahin Güçhan 2018](https://iris.polito.it/retrieve/handle/11583/2723874/230902)).
- **Antakya about 1933 (TR-18, both variants).** New avenue fronts of 1928–35 stand before older courtyard houses, sometimes on the same plot ([Rifaioğlu 2021, mandate-era Antakya](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-38-2/metujfa2021205.pdf)).
- **Ardahan and the Kars railway (TR-15).** Three buildings of 1910 and 1911 share Kongre Caddesi in Ardahan ([Oral Patacı 2020: Ardahan buildings](https://dergipark.org.tr/en/download/article-file/1171985)), and stone stations of 1910 to 1913 follow the line west of Kars ([Yavuz and Tavukçu, part II: Kars to Erzurum line](https://www.sosyalarastirmalar.com/articles/dogukapiakyakakarssarikamiserzurum-old-railway-line-and-architectural-formation-ii-buildings.pdf)).
- **Mardin and Erzurum, one stone each (TR-13; TR-22).** Mardin has carved mansions of 1906 to 1911 ([Pençe 2024, Mardin fronts](https://www.az.itu.edu.tr/jfa/article/download/817/701/14293)) and 55 vaulted street tunnels ([Karadağlı 2023, abbaras](https://dergipark.org.tr/en/download/article-file/3356605)); in Erzurum most dated houses stand in two quarters, Rabia Ana and Kazım Karabekir Paşa ([Köşklü and Kındığılı 2024: house inscriptions of Erzurum](https://dergipark.org.tr/tr/download/article-file/3609022)).

#### Mixes to avoid

- **Later landmarks in the Istanbul of 1912 (TR-2, TR-3).** Muradiye Han is of 1914 ([ITU record, Muradiye Han](https://polen.itu.edu.tr/handle/11527/4308)), the Tayyare blocks opened in 1922 ([Kartal & Kartal 2020, Harikzedegân Apartments](https://dergipark.org.tr/tr/download/article-file/1311793)) and the Fourth Vakıf Han was finished in 1926 ([Şuta & Zencirkıran 2024, 4th Vakıf Han](https://dergipark.org.tr/en/download/article-file/3799938)).
- **Istanbul's tall hans on İzmir's boulevards (TR-2 with TR-8).** Tiles and eaves match, but the scale does not: the Fourth Vakıf Han has six floors above a basement ([Şuta & Zencirkıran 2024, 4th Vakıf Han](https://dergipark.org.tr/en/download/article-file/3799938)), while Silahçıoğlu Han and the Ziraat Bankası in İzmir have three ([İzmir cement tiles](https://dergipark.org.tr/en/download/article-file/4003766)).
- **Wooden summer mansions in a shopping street (TR-5 with TR-2 or TR-4).** They are garden houses of the suburbs ([Erarslan 2023, Kadıköy summerhouses](https://www.az.itu.edu.tr/jfa/article/download/712/656/3893)) and islands: set them behind trees or on the water.
- **Ankara's long ministries in another city (TR-10).** Every example stands in Ankara; the one twin on record was in Zonguldak ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)). None had this look before 1928.
- **Art Deco before the late 1920s (TR-9 with the Istanbul of 1912).** A study of 123 buildings puts it mainly between 1927 and 1940 ([Dikbaş 1996, Istanbul Art Deco](https://polen.itu.edu.tr/items/3b6188e6-c274-456a-9226-788e836f6066)), and all our examples stand in Istanbul.
- **One generic "eastern stone town" (TR-13, TR-14, TR-15, TR-22).** Mardin and Midyat are yellow limestone under stone parapets ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)), Diyarbakır black basalt with a thin eave ([Payaslı Oğuz & Halifeoğlu 2017](https://dergipark.org.tr/en/download/article-file/432169)), Kars dark stone under sheet metal ([Alınak 2022, GTU thesis: Topçu Evi](https://acikerisim.gtu.edu.tr/bitstreams/790210e3-2acf-46bb-8653-8af82f550200/download)). Erzurum's metal roofs mostly came with restoration ([Çakıcı and Başaran 2026: façade types of Erzurum houses](https://dergipark.org.tr/tr/download/article-file/4862786)).
- **The Black Sea farmhouse in a town street (TR-12).** The villages Ortan and Yolkıyı have only paths, one or two people wide ([Pamukçu and Güler 2022: Ortan and Yolkıyı](https://tasarimkuram.com/index.php/dtj/article/download/338/326/682)).
- **The Soviet-designed mills in a scene of 1930 (TR-23).** Kayseri opened in September 1935 ([Semiz and Toplu 2019](https://dergipark.org.tr/tr/download/article-file/836386)) and Nazilli in October 1937 ([Doğan 2023](https://epubl.ktu.edu/object/elaba:186819382/186819382.pdf)).

### 2. The ten styles to build first

| Rank | Code | Style | Why first | Real storey vs 350 cm | Shares pieces with |
|---|---|---|---|---|---|
| 1 | TR-2 | Istanbul national-style office block | The best-measured town block: one narrow han gives ceilings, windows, bay and walls ([Karahan 2007, Muradiye Han thesis](https://polen.itu.edu.tr/bitstream/11527/4308/1/7561.pdf)), and its pieces feed the next national-style kits. | Upper floors fit, about 350 cm; ground floor 480 to 500 cm (estimates from clear heights) | TR-8 (arches, tiles, eaves), TR-1 (tiles, eaves), TR-4 (window walls) |
| 2 | TR-21 | Power station and works hall | The most dieselpunk yard with real sizes: an engine hall of 19 m span, a coal crane, a monorail and a company row on one site ([Cengizkan 2000](https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-20-1-2/29-55.pdf)). | Taller: about 417 cm in the offices (estimate); the turbine floor lies two storeys up | TR-2 (pointed arches), TR-7 (tile roof), later TR-24 and TR-23 (chimney, truss, works walls) |
| 3 | TR-1 | National-style civic palace | The landmark of Ankara and the government house of any provincial town, from one set with a dome, towers and a pointed gate. | Taller: 400 to 450 cm (estimate from [Sunay 2018, Harita Umum Müdürlüğü](https://dergipark.org.tr/en/download/article-file/2153745)) | TR-2 and TR-8 (tiles, eaves), TR-10 (street set), later TR-19 and TR-20 |
| 4 | TR-8 | İzmir boulevard bank and han | İzmir about 1930 cannot be built without it: a corner dome, an octagonal or round tower and a long low front make a whole boulevard. | Not measured; borrowed from TR-2: 350 cm above a 480 cm ground floor (estimate) | TR-2 (most wall pieces), TR-1 (roof, eaves) |
| 5 | TR-11 | Timber-frame Anatolian town house | The timber house of the ten, with one house of 1923 measured ([Özderya 2020, Enver Soylu Evi, Denizli](https://acikerisim.fsm.edu.tr/bitstreams/93d66c56-718a-4704-be38-2b3ccbf51545/download)); it fills the old quarters of inland towns. | Lower: about 275 and 320 cm; the mansion 370 to 405 cm (estimates) | TR-7 (sash windows, tiles), TR-22 (timbers), later TR-6 |
| 6 | TR-4 | Istanbul Art Nouveau apartment house | Four of the seven buildings in the Istanbul street, office block included, with bays, roses and ironwork that read at once. | Fits: about 348 cm a level in the one measured house ([ITU record, Tevfik Tura Apartmanı](https://polen.itu.edu.tr/items/f587ddae-852b-42dc-8764-a907e913a3ab)), or 406 cm without its basement (estimates) | TR-2 (corner, windows), TR-8 (balconies) |
| 7 | TR-10 | Ankara state block | The other half of Ankara: very long, low and heavy, with a real length, height and storey for one ministry ([Ministry of Health article](https://dergipark.org.tr/en/download/article-file/834087)). | Taller: 400 to 500 cm in the original drawings | TR-1 (street set, stone base, hidden hipped roof) |
| 8 | TR-7 | İzmir bay-window terrace | The old İzmir beside the new boulevards: one door part, one window part and one timber bay make whole streets. | Not documented; 350 cm is an assumption | TR-11 (sashes, tiles), TR-8 (street set) |
| 9 | TR-13 | Mardin and Midyat limestone house | The strongest outline of the south-east, a staircase of terraces, with sizes for court walls, gates, stairs and parapets ([Dalkılıç & Aksulu 2004, Midyat](https://dergipark.org.tr/tr/download/article-file/76170)). | Taller: ceilings mostly 400 to 500 cm; a 525 cm main floor (estimate) | TR-22 (flat earth roof), later TR-14 and TR-16 |
| 10 | TR-22 | Erzurum stone house | The snowy east on the safest numbers of the run, averages of 224 houses ([Sağlam and Yurttaş 2020: 224 Erzurum houses](https://dergipark.org.tr/en/download/article-file/956979)). | Upper floor about 350 cm: fits, if the averages run floor to floor; ground floor about 380 cm | TR-13 (flat roof), TR-11 (timbers), later TR-15 (cut corner stones) |

The ten follow the three streets first. Istanbul about 1912 needs only one style from outside the list (the row house, TR-6), İzmir about 1930 none, and Ankara about 1930 one (the apartment block, TR-3), so each street can be built mostly from these kits. Six are expressive or industrial styles of 1870 to 1939 (TR-2, TR-21, TR-1, TR-8, TR-4, TR-10). The other four cover old İzmir, the inland towns from Edirne to Denizli, the south-east and the east. TR-2, TR-11, TR-13 and TR-22 have High confidence, the other six Medium. Next in line: TR-6 and TR-3, which would complete two streets but have no storey height or only an average, then TR-19, the railway station, and TR-5, the wooden mansion.

### 3. Concept-sheet and kit prompts for the ten

Each style gets a concept sheet for Nano Banana 3, to be run with the Townhouse Quarter sheet attached, and a paste-ready Astra kit prompt; the prompts carry no citations, so the line under each names the entry fields it draws on. Sizes marked * are design choices, because no source gives them: change them freely.

#### TR-2 · Istanbul national-style office block (*han*)

##### Nano Banana 3 concept sheet

> One kit sheet on cream paper in a thin ink frame: title "Istanbul Tiled Office Block Kit" top left, a 0 to 10 m scale bar bottom left, a small figure in plain clothes for scale. Part one, intact, Karaköy, Istanbul, about 1920: a narrow office block with a tall white-marble ground floor of three flattened arches; soft yellow render with string courses above; one central bay with slanted sides, on consoles, from the first upper floor; dark blue, turquoise and yellow tiles at street level, turquoise panels between the bay windows; deep zinc-clad timber eaves over the fourth upper floor, one more floor and a flat terrace above; beside it a pale stone corner block with a lead dome; a plain street with one gas lamp. Part two, damaged: render burst in level lines at every floor, rusty steel behind it, tiles fallen, torn zinc. Part three, the enterable ruin: broken brick walls and bare steel beams, the floor plan cut away at 15 per cent of wall height. Part four, labelled kit pieces: arch wall, window wall, bay, console, tile panel, eaves, corner dome, terrace. Leave out later tiled roofs, plastic windows and all lettering. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

##### Astra kit prompt

```text
Build a modular Blender kit for Unreal Engine 5.9 of the Istanbul national-style office block (han), shown between 1912 and 1926. It must assemble Muradiye Han in Karaköy (the model, 1914), Tütün Han with its corner tower and Ankara Han on Bankalar Caddesi (1910 to 1912), the paired bays of the First Vakıf Han and the domed corner of the Fourth Vakıf Han.

Reference
- Walls: white marble at street level, render with string courses above (Muradiye Han); limestone over brick (First Vakıf Han). Front 75 cm thick at street level, 36 cm on floors 1 to 4.
- Roof: flat terrace with a small lift house, or hipped at about 24 degrees (First Vakıf Han). Lead domes, zinc eaves.
- Openings: flattened or pointed ground-floor arches; windows 95 to 175 cm wide, 196 to 210 cm high, side windows on the front 190 cm wide; bay glazing 125 cm in front, 50 cm on each slanted side.
- Forms: ground floor and five upper floors on a plot of 197 m², the eaves above the fourth, a flat terrace on top; four storeys at Tütün Han, five at Ankara Han; about 22 × 20 m at the First Vakıf Han.
- Signature details: central bay on consoles; bays 90 cm deep and wide bracketed eaves (First Vakıf Han); tile panels; stalactite capitals; copper bosses.
- Street: gas lamps; no overhead tram wire before 11 February 1914.
- Damage look: render bursts in level lines as the steel behind it rusts; tiles drop from the cornice; bars show in the roof slab.
- Leave out: later tiled roofs and storeys, plastic windows, lettering.

Pieces. Sizes marked * are design choices. Every piece has intact, damaged and ruined versions: damaged means cracked render, missing tiles, torn zinc; ruined means a broken brick edge, bare steel beams, no roof.
1. Arch wall: 1 bay by 480 cm, opening 300 × 380 cm*, flattened and pointed.
2. Goods-door wall: 1 bay by 480 cm, door 240 × 320 cm*.
3. Marble skin: 1 bay by 480 cm, 35 cm thick, makes the wall 75 cm.
4. Window wall: 1 bay by 1 storey, one opening 175 × 210 cm or two of 95 × 200 cm.
5. Plain wall: 1 bay by 1 storey, render, stone or brick.
6. Bay unit: 1 bay by 1 storey, 90 cm deep, with consoles and cap.
7. Pilaster with stalactite capital: 60 cm*, 1 storey; string course, 1 bay.
8. Tile panels: 100 × 100 cm*, four patterns, one blank.
9. Eaves: 1 bay, 120 cm deep*; bracketed and corner versions.
10. Corner wall, cut and rounded: 1 × 1 bay, 480 and 350 cm high.
11. Corner tower storey with lead cap; dome on a drum: 1 × 1 bay*.
12. Terrace slab with parapet; lift house: 1 × 1 bay.
13. Hipped roof slope, 24 degrees: 1 bay, with hip.
14. Floor on steel beams: 1 × 1 bay; stair 1 × 2 bays*.
15. Street set: gas lamp*, kerb, blank sign board.
16. Rubble: brick, render sheets, tiles, bent beams.

Kit rules
400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant.

Storey height
Clear ceilings are 450 to 474 cm below and 318 to 320 cm above (Muradiye Han). About 30 cm of floor makes that 480 to 504 cm and 350 cm (estimates): use a 480 cm ground floor and keep 350 cm above. The First Vakıf Han's ground floor is about 840 cm, probably with its mezzanine: stack 480 and 350. One measured room, 378 × 406 cm, fills one bay.

Textures: hand-painted in the art style, flat shading, muted warm colours, with the palette: grey-beige or cream stone, soft yellow or blue-grey render, white marble, turquoise, dark blue, yellow and white tile, grey lead and zinc, dull copper; any sign, flag or insignia on a texture stays blank or illegible.
```

Sources: see TR-2, fields 2, 3, 4, 5, 6, 7, 8, 9 and 11.

#### TR-21 · Power station, gasworks and works hall, with the first sugar factories as a variant (*elektrik santrali*, *gazhane*, *şeker fabrikası*)

##### Nano Banana 3 concept sheet

> One kit sheet on cream paper in a thin ink frame: title "Golden Horn Power Station Kit" top left, a 0 to 10 m scale bar bottom left, a small figure in plain clothes for scale. Part one, intact, Silahtarağa, Istanbul, in 1928: a long engine hall of brown-buff brick with a steep slate gable, a row of tall arched windows and thin iron chimneys behind; a compact three-storey brick office block with pointed and round arches; a long two-storey staff row on a half-basement under red Marseille tile; a coal yard with a low fence, a travelling crane on a high rail, a thin monorail and a bare quay; one small masonry transformer house. Part two, damaged: window glass gone, slates sliding, rust streaks, a bent monorail. Part three, the enterable ruin: the boiler hall stripped of roof and cladding, a bare steel frame over rubble, the floor plan cut away at 15 per cent of wall height. Part four, labelled kit pieces: arched hall wall, gable, steel truss, slate roof, chimney, office window wall, crane rail, fence, transformer house. Leave out the second turbine hall of the 1940s, modern glass additions and all signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

##### Astra kit prompt

```text
Build a modular Blender kit for Unreal Engine 5.9 of the early Turkish power station (elektrik santrali), with the first sugar factories as a variant, shown between 1914 and 1933. It must assemble the Silahtarağa works on the Golden Horn in Istanbul (the model, 1911 to 1914) with its office block and staff row of 1912, transformer house no. 127 in Balat (1931) and a brick-filled steel hall for the sugar factory at Alpullu (1926).

Reference
- Walls: brick, brown-buff today; Alpullu is a steel frame filled with brick.
- Roofs: slate on steel trusses over the engine hall, slate on offices and workshop, red Marseille tile on the staff row; mansard or hipped on sugar factories. No pitch is given.
- Openings: rows of tall arched windows in the halls; pointed and round arches on the office front. Sizes are not documented.
- Forms: engine hall 19 m wide, 25 m long, trusses every 5 m, turbine floor at 7.40 m; workshop 12 × 21 m under two parallel roofs, ceiling 4.50 m; office front 21.50 m, three storeys, 12.50 m high; staff row 42 m long, 9.80 m high.
- Yard: crane rail 16 m high, reach 8 m; monorail of 225 m; coal fence 170 cm high; quay.
- Signature details: one clear truss span; diamond-laid slate at the transformer house eaves; thin iron chimneys.
- Damage look: the boiler hall lost roof and cladding down to a bare steel frame.
- Leave out: the 1940s hall, modern glass, car parks, signs.

Pieces. Sizes marked * are design choices. Every piece has intact, damaged and ruined versions: damaged means lost glass, slipped slates, rust; ruined means a ragged brick edge or a bare steel frame.
1. Hall base wall: 1 bay by 2 storeys, small arched opening*.
2. Hall window wall: 1 bay by 2 storeys, arched window 200 × 550 cm*.
3. Hall gable: 5 bays wide, 700 cm rise*.
4. Steel column: 1 storey, stackable; steel truss, 5 bays (2,000 cm) clear.
5. Slate roof slope, 35 degrees*: 1 bay; plain, and with a roof light for the sugar hall.
6. Turbine floor: 1 × 1 bay, steel grid.
7. Steel frame with brick infill: 1 bay by 1 storey.
8. Office window wall: 1 bay by 420 cm, pointed, round and flat heads, opening 120 × 220 cm*.
9. Office door wall: 1 bay by 420 cm.
10. Workshop roof: 3 bays wide, two parallel slopes.
11. Staff-row wall: 1 bay by 420 cm; half-basement 1 bay by 120 cm*.
12. Marseille-tile slope, 25 degrees*: 1 bay, with hip.
13. Iron chimney: 120 cm across*, 350 cm sections.
14. Crane: rail on 16 m posts, 2 bays a section, 8 m arm; monorail, 2 bays.
15. Yard set: coal fence 1 bay by 170 cm, coal heap, quay edge.
16. Transformer house: 1 × 1 bay, 420 cm high*, iron door.
17. Rubble: brick, slates, bent steel, glass.

Kit rules
400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant.

Storey height
The office block has 12.50 m for three storeys, about 417 cm each with its roof base (estimate): use a 420 cm storey for offices and the staff row, whose clear storey is 400 cm. The turbine floor at 740 cm is close to two kit storeys (700 cm). The 19 m span becomes five bays (20 m), the 25 m length six bays (24 m) with a truss on every bay line. Wall thickness is not documented: keep 40 cm.

Textures: hand-painted in the art style, flat shading, muted warm colours, with the palette: brown-buff brick, grey slate, red Marseille tile, dark iron, a little rust (all but the brick are estimates); any sign, flag or insignia on a texture stays blank or illegible.
```

Sources: see TR-21, fields 2, 3, 4, 5, 6, 7, 8, 9 and 11.

#### TR-1 · National-style civic palace, Ankara and the provinces (*Birinci Ulusal Mimarlık*, *hükümet konağı*)

##### Nano Banana 3 concept sheet

> One kit sheet on cream paper in a thin ink frame: title "National-Style Civic Palace Kit" top left, a 0 to 10 m scale bar bottom left, a small figure in plain clothes for scale. Part one, intact, Ulus, Ankara, in 1928: a long symmetrical palace of two storeys over a raised base in mustard-yellow render; two low square corner towers with tiled hipped caps; very wide eaves under an orange-red tiled roof; a pale ribbed lead dome over one big pointed entrance arch framed in turquoise tiles; a blank relief medallion above the door; beside it a smaller public building in pink stone with flat-arched windows below and low pointed ones above; rolled earth, stone kerbs, young trees, one plain lamp. Part two, damaged: chipped and missing tiles, render off the brick. Part three, the enterable ruin: the timber roof burned away, floors fallen in, stone and brick walls standing over rubble, the floor plan cut away at 15 per cent of wall height. Part four, labelled kit pieces: window wall, pointed gate, porch column, tile band, bracketed eaves, hipped roof, corner tower, dome, plinth. Leave out later extensions, plastic windows and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

##### Astra kit prompt

```text
Build a modular Blender kit for Unreal Engine 5.9 of the Turkish national-style civic palace (hükümet konağı, government house, in the provinces), shown between 1923 and 1933. It must assemble the Second Assembly (1923) and Ankara Palas (completed 1927) in Ulus, Ankara, the porch of the Ethnography Museum in Ankara, and the plain hipped Government House in Trabzon (opened 1933).

Reference
- Walls: pink Ankara stone (Second Assembly), plastered brick (Survey Directorate), or andesite below and stone-coloured plaster above (Ethnography Museum). Ground-floor wall 50 cm on a drawing of 1913 that was never built.
- Roof: low, hipped, in Marseille or round tiles; eaves about 100 cm on the same drawing; a lead-covered timber dome. No pitch is given.
- Openings: flat-arched below, low pointed above, a larger one over the door (Trabzon). Main door 230 cm wide (Mesudiye). Window sizes are not documented.
- Forms: two floors over a basement; fronts of 21 m (the drawing) and 24.7 m (Mesudiye); about 43 × 33 m, 12 m high, three levels at the Survey Directorate; plinths of 60 to 75 cm; centre or sides stepping 150 cm (Konya).
- Signature details: pointed gate with turquoise tiles; porch columns 455 cm high, 252 cm apart between capitals; eaves corbels between every two windows; stalactite capitals; blank medallion.
- Street: rolled earth, stone kerbs on the main street, young trees, very few lamps (estimate).
- Damage look: tiles chip and fall first. In a burned school in Kırklareli, the comparison, the timber roof went and most floors fell in between standing walls.
- Leave out: later extensions, plastic windows, signs.

Pieces. Sizes marked * are design choices. Every piece has intact, damaged and ruined versions: damaged means missing tiles, cracks and bare brick; ruined means a jagged wall top, no roof and burned joists.
1. Plinth: 1 bay by 75 cm, basement window.
2. Main-floor window wall: 1 bay by 450 cm, flat-arched opening 130 × 240 cm*.
3. Main-floor plain and door walls: 1 bay by 450 cm, door 230 × 320 cm*.
4. Upper window wall: 1 bay by 350 cm, low pointed opening 120 × 200 cm*.
5. Tile band: 1 bay by 50 cm, turquoise, on top of piece 4.
6. Pointed gate: 2 bays by 850 cm*, tile frame, blank medallion.
7. Porch: 1 bay, column 455 cm, pointed arch.
8. Return wall, 150 cm wide, for stepped fronts: 450 and 350 cm high.
9. Eaves: 1 bay, 100 cm deep, corbels, boarded underside; corner.
10. Tiled roof slope, 25 degrees*: 1 bay, with hip and ridge.
11. Corner tower storey: 2 × 2 bays*, hipped cap.
12. Ribbed lead dome on a drum: 3 × 3 bays*.
13. Tall rectangular chimney: 60 × 120 cm*.
14. Floor: 1 × 1 bay, timber and concrete; marble stair, 1 × 2 bays*.
15. Street set: kerb, young tree, lamp*, blank sign.
16. Rubble: stone, brick, roof tiles, glazed tiles, charred beams.

Kit rules
400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant.

Storey height
350 cm is too low. The Survey Directorate gives 12 m ÷ 3 = 400 cm a level if the 12 m runs to the eaves (estimate). Use a 450 cm main floor, and 350 cm plus the 50 cm tile band (400 cm) above. Fronts become five bays (21 m), six (24.7 m) or eleven (43 m). The one sourced wall, 50 cm, is close to the kit's 40 cm.

Textures: hand-painted in the art style, flat shading, muted warm colours, with the palette: pink-grey andesite, mustard-yellow, pale red or white render, lead grey, orange-red roof tile, turquoise and cobalt wall tile; any sign, flag or insignia on a texture stays blank or illegible.
```

Sources: see TR-1, fields 2, 3, 4, 5, 6, 7, 8 and 11.

#### TR-8 · İzmir boulevard bank and han (*banka*, *han*)

##### Nano Banana 3 concept sheet

> One kit sheet on cream paper in a thin ink frame: title "İzmir Boulevard Bank Kit" top left, a 0 to 10 m scale bar bottom left, a small figure in plain clothes for scale. Part one, intact, Konak, İzmir, about 1930: a long, low corner block of three storeys in white render with grey trim, its cut corner raised into a small round dome over a large tile panel; triple windows, balconies on brackets, tiled window pediments in turquoise, cobalt, yellow, red and green; wide patterned eaves; next to it a salmon-pink bank with an octagonal corner tower, an open loggia under a tiled cap, and a different arch on each floor; shops with blank signs; a pink electric tram on a plain street. Part two, damaged: tiles broken and fallen, stone-like render off the wall, a balcony hanging. Part three, the enterable ruin: broken brick and rubble walls, a bare concrete frame, the floor plan cut away at 15 per cent of wall height. Part four, labelled kit pieces: shop arch, pointed-arch wall, triple window, corner dome, octagonal tower, loggia, balcony, tile panel, eaves. Leave out plastic windows, extra storeys and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

##### Astra kit prompt

```text
Build a modular Blender kit for Unreal Engine 5.9 of the İzmir boulevard bank and han (banka, han), shown about 1930 on the new streets of Konak. It must assemble Akseki Han on Mimar Kemalettin Caddesi, the Ottoman Bank (opened 1928) with its octagonal tower, the long low Banca Commerciale Italiana (1928) on Cumhuriyet Bulvarı, and the Exchange (1926 to 1928) and Silahçıoğlu Han (1928 to 1930) on Gazi Bulvarı.

Reference
- Walls: render made to look like cut stone, over reinforced concrete (Ottoman Bank) or masonry (Italian bank); a rusticated lower wall and four projecting pilasters on the Italian bank.
- Roof: tiled, with wide eaves; metal or lead domes; a tower cap in tile. No pitch is given.
- Openings: segmental arches below, pointed in the middle, Bursa arches (flat heads with rounded shoulders) on top (Ottoman Bank); round arches (Italian bank); triple windows upstairs (Akseki Han).
- Forms: two to four storeys, three as the standard; the Italian bank has two storeys and five bays. No building has been measured: all heights and windows are borrowed from Istanbul.
- Signature details: small dome on a cut corner, onion dome (Exchange), round tower with wide eaves (Silahçıoğlu Han), octagonal tower with loggia; tiles 18.5 or 19.5 cm square; portal under a lead canopy.
- Street: pink electric trams from 1927, though their boulevards were not checked; lamps and paving are not documented.
- Damage look: tiles break and fall first; under the render lies concrete, or rubble and brick.
- Leave out: plastic windows, added storeys, modern signs.

Pieces. Sizes marked * are design choices. Every piece has intact, damaged and ruined versions: damaged means missing tiles, cracked render and a loose balcony; ruined means a broken rubble and brick wall or a bare concrete frame.
1. Shop wall: 1 bay by 480 cm, segmental opening 300 × 360 cm*.
2. Portal: 1 bay by 480 cm, recessed door, relief panels left blank, lead canopy.
3. Rusticated wall: 1 bay by 480 cm, round arch.
4. Triple-window wall: 1 bay by 1 storey, three lights of 87 × 200 cm.
5. Pointed-arch and Bursa-arch window walls: 1 bay by 1 storey, 175 × 210 cm.
6. Plain and party walls: 1 bay by 1 storey and by 480 cm.
7. Pilaster: 60 cm*, 1 storey.
8. Window pediment and tile panels: 1 bay, five colours.
9. Balcony on brackets: 1 bay, 90 cm deep*.
10. Cut corner: 1 × 1 bay, 480 and 350 cm high.
11. Small round dome and onion dome on a drum: 1 × 1 bay*.
12. Octagonal tower storey, loggia and tiled cap: 1 × 1 bay*; round version.
13. Eaves: 1 bay, 120 cm deep*, patterned frieze; corner.
14. Tiled roof slope, 25 degrees*: 1 bay, with hip.
15. Concrete floor: 1 × 1 bay, patterned cement tiles; stair, 1 × 2 bays*.
16. Street set: tram car*, rails, kerb, blank signs.
17. Rubble: render, tiles, concrete lumps with bars.

Kit rules
400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant.

Storey height
Borrowed from Muradiye Han in Istanbul: clear ceilings of 450 cm below and 320 cm above plus an assumed 30 cm floor give 480 and 350 cm (estimates). Three storeys then reach 1,180 cm at the eaves. A triple window fits one bay: two 50 cm piers, two 20 cm posts and three lights of about 87 cm. The Italian bank's five bays make 20 m; its real front is not documented.

Textures: hand-painted in the art style, flat shading, muted warm colours, with the palette: white, grey, salmon-pink, ochre-orange and yellow-cream render, lead grey, red roof tile, turquoise, cobalt, green, yellow and red wall tile; any sign, flag or insignia on a texture stays blank or illegible.
```

Sources: see TR-8, fields 2, 3, 4, 5, 6, 7, 8 and 11.

#### TR-11 · Timber-frame Anatolian town house (*hımış ev*)

##### Nano Banana 3 concept sheet

> One kit sheet on cream paper in a thin ink frame: title "Anatolian Timber-Frame House Kit" top left, a 0 to 10 m scale bar bottom left, a small figure in plain clothes for scale. Part one, intact, the 15 Mayıs quarter of Denizli in 1925: a low grey stone ground floor with short windows and a double door; a taller upper floor in saffron-yellow limewash whose hall projects over the street; tall timber windows, half as wide as high; eaves about 50 cm deep with green-painted boards and a blank year plate; a low gabled roof of round orange-brown tiles; a smaller neighbour in white limewash with a three-sided bay on slanting struts; a plain earth lane. Part two, damaged: plaster fallen in patches, posts, braces and mud brick showing, tiles missing, one sagging floor. Part three, the enterable ruin: burned out, with charred rafters and broken sashes, the bay still standing, the floor plan cut away at 15 per cent of wall height. Part four, labelled kit pieces: stone wall, timber-frame panel, sash window, bay, strut, boarded eaves, tiled roof, lookout room, garden wall. Leave out concrete extensions, plastic windows and later storeys. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

##### Astra kit prompt

```text
Build a modular Blender kit for Unreal Engine 5.9 of the timber-frame Anatolian town house (hımış ev), shown between 1907 and 1925. It must assemble Enver Soylu Evi in Denizli (1923, the measured model), the three-storey house of 1907 at Kale Caddesi 20 in Afyonkarahisar, Rüştü Bey Konağı in Akşehir (1914) and, with a boarded skin, the İlhan Koman house in Edirne (1908).

Reference
- Walls: stone ground floor, timber frame with mud brick above, 20 to 25 cm thick (Denizli); limewash over mud plaster; boards on a masonry basement in Edirne. Posts every 70 to 75 cm with mud-brick filling (Safranbolu).
- Roof: gabled in Denizli, hipped in Edirne; about 15 to 19 degrees (estimate); round tiles, or flat Marseille-type tiles in Edirne. Eaves about 50 cm on the small house, 67 to 190 cm on a mansion in Tokat.
- Openings: windows about 95 × 170 and 80 × 165 cm above, 80 × 140 to 145 cm below, double door 114 × 200 cm (Denizli); tall sliding sashes.
- Forms: two storeys, sometimes three; street front about 15.5 m long and 6.5 m high (Denizli); mansion fronts of 14 to 16 m (Tokat).
- Signature details: upper floor projecting 75 to 83 cm (Tokat); struts 20 cm thick, 90 to 110 cm long (Bursa); boarded eaves in green; a roof lookout on some; a blank year plate.
- Street: not documented. Garden walls 3 to 4 m high (Amasya).
- Damage look: plaster cracks and falls first, then mud bricks and tiles; a burned house in Denizli kept charred rafters and its three-sided bay.
- Leave out: concrete extensions, plastic windows, cement patches.

Pieces. Sizes marked * are design choices. Every piece has intact, damaged and ruined versions: damaged means lost plaster and bare frame; ruined means empty timber cells, charred rafters and a broken stone base.
1. Stone ground wall: 1 bay by 275 cm; plain, and with one or two windows 80 × 145 cm.
2. Street door wall: 1 bay by 275 cm, double door 114 × 200 cm.
3. Upper window wall: 1 bay by 320 cm, two windows 95 × 170 cm.
4. Upper plain wall: 1 bay by 320 cm, plaster outside, frame inside.
5. Bare-frame panel: 1 bay by 320 cm, five post spaces, braces, removable mud-brick fill.
6. Boarded skin for pieces 3 and 4, with window surrounds (Edirne).
7. Projection floor: 1 bay, 80 cm deep, beam ends.
8. Bay unit: three-sided, 1 bay by 320 cm, 80 cm deep*.
9. Strut: 20 cm thick, 100 cm long.
10. Eaves: 1 bay, 50 cm deep; 120 cm version; corner.
11. Tiled roof slope, 17 degrees*: 1 bay, round and flat tiles; gable end, hip.
12. Roof lookout: 1 × 1 bay by 240 cm*.
13. Floor on joists: 1 × 1 bay; timber stair, 1 bay.
14. Garden wall: 1 bay by 300 cm; gate.
15. Rubble: mud brick, plaster, tiles, charred posts.

Kit rules
400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant.

Storey height
The small house is lower than the grid: its first floor lies at 275 cm, and an upper ceiling of about 300 cm plus an assumed 20 cm floor makes 320 cm (estimate). Together that is 595 cm, not 700. The mansion in Tokat is taller, about 370 to 405 cm a storey (estimate): add a 400 cm set. A front of 15.5 m is about four bays. The real 20 to 25 cm wall is thinner than 40 cm: offer a 20 cm timber panel, flush with the outer face, as a variant.

Textures: hand-painted in the art style, flat shading, muted warm colours, with the palette: lime white, saffron or mustard yellow, rust-red undercoat, green eaves boards, dark brown timber, grey stone, orange-brown tile, pale cream-grey boards for Edirne; any sign, flag or insignia on a texture stays blank or illegible.
```

Sources: see TR-11, fields 2, 3, 4, 5, 6, 7, 8 and 11.

#### TR-4 · Istanbul Art Nouveau apartment house (*Art Nouveau apartmanı*)

##### Nano Banana 3 concept sheet

> One kit sheet on cream paper in a thin ink frame: title "Istanbul Art Nouveau Apartment Kit" top left, a 0 to 10 m scale bar bottom left, a small figure in plain clothes for scale. Part one, intact, İstiklal Caddesi, Beyoğlu, in 1912: a flat, symmetrical street wall of six storeys in grey stone; a cut-stone ground floor with strong horizontal joints and blank shop signs; moulded plant ornament above; one repeated window arrangement, arched on the third floor; a bay window from the second to the fourth floor only; wrought-iron balconies; pilasters, a top cornice and a little stained glass; next to it a honey-stone neighbour with a rounded corner; plain paving and gas lamps. Part two, damaged: deep cracks, rust stains under the balconies, rose reliefs broken off, blackened stone. Part three, the enterable ruin: the front crumbling away from its iron beams, floor edges showing shallow brick arches, the floor plan cut away at 15 per cent of wall height. Part four, labelled kit pieces: jointed ground wall, shop front, window wall, arched window, bay, iron balcony, rose relief, rounded corner, cornice. Leave out later terraced storeys, overhead tram wires and plastic windows. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

##### Astra kit prompt

```text
Build a modular Blender kit for Unreal Engine 5.9 of the Istanbul Art Nouveau apartment house (Art Nouveau apartmanı), shown about 1912. It must assemble the six-storey Mısır Apartmanı on İstiklal Caddesi (1910), Tevfik Tura Apartmanı in Kadıköy (about 1909, the one measured height), the corner house Kehribarcı Apartmanı (1909) in Yeldeğirmeni and the rounded corner of Vlora Han in Eminönü (1904 to 1908).

Reference
- Walls: cut stone with horizontal joints below and moulded plaster ornament above (Mısır); brick, stone and marble together (Kehribarcı); brick with iron lintels and ties (Tevfik Tura).
- Roof: no covering, pitch or chimney is documented. A plain cornice with a hidden roof is an estimate.
- Openings: one repeated arrangement; arched on the third floor at Mısır; oval and horseshoe-shaped ones at Vlora Han. Sizes are borrowed from an office block of 1914: 95 to 115 cm wide, about 200 cm high.
- Forms: five or six storeys in one flat front; a rounded corner on some; a bay from the second to the fourth floor only at Mısır.
- Signature details: stone roses, round medallions left blank, wrought-iron railings, a recessed entrance, a little stained glass.
- Street: gas lamps; no overhead tram wires before 11 February 1914.
- Damage look: deep cracks and crumbling fronts over a steel frame with masonry walls (Vlora Han); shallow brick arches between iron beams at the floor edges; damp, salt bloom and rust stains.
- Leave out: the two later storeys on Mısır, plastic windows, modern signs.

Pieces. Sizes marked * are design choices. Every piece has intact, damaged and ruined versions: damaged means cracks, lost relief and rust; ruined means a broken wall with bent iron beams and bare brick.
1. Jointed ground wall: 1 bay by 400 cm*; plain, and with a window 115 × 200 cm.
2. Shop front: 1 bay by 400 cm*, blank sign band, iron shutter*.
3. Recessed entrance: 1 bay by 400 cm*, 120 cm deep*, iron and glass door*.
4. Window wall: 1 bay by 1 storey, two windows 105 × 200 cm.
5. Arched window wall: 1 bay by 1 storey.
6. Plain and party walls: 1 bay by 1 storey, brick inside.
7. Bay window: 1 bay by 1 storey, 80 cm deep*; carved base, top cap.
8. Iron balcony: 1 bay, 80 cm deep*, floral or angular railing.
9. Rounded corner: 1 × 1 bay, 400* and 350 cm high; oval window version.
10. Pilaster: 50 cm*, 1 storey.
11. Relief set: rose, plant band, blank medallion.
12. Floor band and top cornice: 1 bay, 60 cm deep*; corner.
13. Flat roof with parapet*: 1 × 1 bay; stair hut.
14. Floor: 1 × 1 bay, iron beams with shallow brick arches.
15. Stair, 1 × 2 bays*; light well, 1 × 1 bay*.
16. Street set: gas lamp, paving*, blank signs.
17. Rubble: stone, brick, plaster relief, iron beams, railings.

Kit rules
400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant.

Storey height
350 cm fits the one measured house: 24.34 m ÷ 7 levels = 348 cm (estimate). If its basement does not count, 24.34 ÷ 6 = 406 cm, so make a 400 cm variant of pieces 4 to 7. The 400 cm ground floor and the bay width are design choices: neither is documented. Five storeys make 17.5 m, more than the law allowed on a street 7.5 m wide, so use wider streets (estimate).

Textures: hand-painted in the art style, flat shading, muted warm colours, with the palette: grey stone, honey stone, white and light grey plaster, blackened stone, brick red, dark iron, a little coloured glass; any sign, flag or insignia on a texture stays blank or illegible.
```

Sources: see TR-4, fields 3, 4, 5, 6, 7, 8, 9 and 11.

#### TR-10 · Ankara state block (*bakanlık binası*)

##### Nano Banana 3 concept sheet

> One kit sheet on cream paper in a thin ink frame: title "Ankara State Block Kit" top left, a 0 to 10 m scale bar bottom left, a small figure in plain clothes for scale. Part one, intact, the Ministry of Health at Sıhhiye, Ankara, in 1930: a very long, low block; three storeys over a basement; no roof to be seen; a ground floor of pinkish Ankara stone, grey render above; stone columns, long rows of equal white-framed windows; a wide boulevard with a planted middle strip, young trees and plain lamp posts; behind it a smaller school of two storeys with a steep tiled roof and a clock tower with a blank dial. Part two, damaged: render fallen in sheets, stone slabs dropped from the base, a broken parapet showing roof tiles behind it. Part three, the enterable ruin: a bare concrete frame, collapsed hipped roof, the tall entrance still standing, the floor plan cut away at 15 per cent of wall height. Part four, labelled kit pieces: basement wall, stone wall, rendered wall, three-bay entrance, parapet, half-round end, oriel on pillars, tiled roof. Leave out air conditioners, brown window frames and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

##### Astra kit prompt

```text
Build a modular Blender kit for Unreal Engine 5.9 of the Ankara state block (bakanlık binası, ministry building), shown between 1928 and 1935. It must assemble the Ministry of Health at Sıhhiye (opened 1928, the only one with figures), the General Staff building (1929 to 1930) with its half-round ends, the entrance of the Central Bank (1931 to 1933) in Ulus and, as variant B, the Commercial High School (1928 to 1930) with its tiled roof and clock tower.

Reference
- Walls: a ground floor of pinkish Ankara stone with grey render above (Health); rustic stone bases at Defence and the General Staff; stone cladding all over at the Central Bank. Inner walls over 40 cm, partitions 14 to 20 cm.
- Roof: variant A looks flat, but a hipped or tiled roof hides behind a parapet. Variant B shows a steep tiled roof. No pitch is given.
- Openings: equal windows in long rows, white frames; square with stone surrounds at the Officers' School (1935). Sizes are not documented.
- Forms: front over 70 m long and up to 13 m high, three storeys over a basement (Health); an H plan with half-round ends (General Staff).
- Signature details: a recessed centre of three bays under a wide canopy (Central Bank); tall square pillars with crossbeams above steps (Court of Cassation); oriels on pillars (Interior); deep horizontal grooves (Court of Accounts, front of 1930).
- Street: wide boulevard, planted middle strip, young trees, lamp posts.
- Damage look (estimate): render falls first, then stone slabs from the base; a broken parapet shows the tiled roof. The frame is concrete at Defence and the Interior.
- Leave out: air conditioners, brown window frames, later storeys.

Pieces. Sizes marked * are design choices. Every piece has intact, damaged and ruined versions: damaged means lost render and missing slabs; ruined means an open concrete frame with broken infill.
1. Basement wall: 1 bay by 100 cm*, low window with a square-pattern grille.
2. Stone ground wall: 1 bay by 450 cm, two windows 120 × 200 cm*; plain version of pieces 2 and 3.
3. Rendered wall: 1 bay by 400 cm, two windows 120 × 180 cm*, stone bands.
4. Grooved stone wall: 1 bay by 450 and 400 cm; balcony in the recess.
5. Three-bay entrance: 12 m wide by 850 cm*, pillars, crossbeams, canopy.
6. Steps: 3 bays wide, 100 cm high*.
7. Stone column: 1 storey.
8. Parapet: 1 bay by 50 cm; corner.
9. Hidden roof: 1 bay, tiled slope of 15 degrees*, gutter behind the parapet.
10. Corner and return wall: 450 and 400 cm high.
11. Half-round end: 3 bays across*, 450 and 400 cm high.
12. Oriel on two pillars: 1 bay by 400 cm.
13. Variant B roof: 1 bay, 40 degrees*, eaves, hip.
14. Clock tower: 1 × 1 bay*, small balcony, blank dial.
15. Concrete frame and floor: 1 × 1 bay; stair, 1 × 2 bays*.
16. Street set: kerb, planted strip, young tree, lamp post*.
17. Rubble: render, stone slabs, concrete with bars, tiles.

Kit rules
400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant.

Storey height
350 cm is too low: the original drawings of the Ministry of Health give 400 to 500 cm. Use 450 cm for the ground floor, 400 cm for each of two floors above and a 50 cm parapet: 1,300 cm, the real maximum (estimate). A front of 70 m is 17.5 bays, so use 17 or 19 to keep the entrance in the middle. Outer wall thickness is not documented.

Textures: hand-painted in the art style, flat shading, muted warm colours, with the palette: pinkish and red andesite, pale pinkish-buff stone, dark grey-brown stone, grey render, white window frames, tile red for variant B; any sign, flag or insignia on a texture stays blank or illegible.
```

Sources: see TR-10, fields 2, 3, 4, 5, 6, 7, 8 and 11.

#### TR-7 · İzmir bay-window terrace (*Sakız tipi ev*)

##### Nano Banana 3 concept sheet

> One kit sheet on cream paper in a thin ink frame: title "İzmir Bay-Window Terrace Kit" top left, a 0 to 10 m scale bar bottom left, a small figure in plain clothes for scale. Part one, intact, a street in Alsancak, İzmir, in 1912: four terrace houses and a corner house, two storeys on a raised basement; each front split into a narrow door part and a wide window part; steps up to a double iron door set back in a tall niche under a fanlight; a white timber bay on cast-iron brackets in the middle of each upper floor, under a sloping zinc cap; one stone front beside pink, ochre and cream render; brick bands; low gabled roofs in orange-red Marseille tiles, hipped on the corner. Part two, damaged: render off the rubble, a tilted bay. Part three, the enterable ruin: the street front standing with bare brackets and a blocked upper door, the inside hollow, the floor plan cut away at 15 per cent of wall height. Part four, labelled kit pieces: door wall, window wall, basement wall, steps, bay, bracket, cornice, party wall, roof. Leave out café awnings, air conditioners and modern signs. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

##### Astra kit prompt

```text
Build a modular Blender kit for Unreal Engine 5.9 of the İzmir bay-window terrace (Sakız tipi ev), shown between 1911 and 1930. It must assemble the house by Nikolaos Kikiras (1911) with its two shops, a row like Muzaffer İzgü Sokak 7 in Alsancak (early 20th century, a stand-in), and the small one-storey house on a basement at 1226 Sokak 4 in Hilal (1901, a stand-in).

Reference
- Walls: cut, polygonal or rubble stone, or lime plaster, with moulded stone surrounds. Bearing walls about 60 cm, partitions 20 cm (a restored building in Kemeraltı).
- Roof: gabled in the row, hipped on the corner, Marseille tiles; pitch and eaves are not documented. A zinc cap on the bay.
- Openings: windows about 1:1.5 or 1:2, width to height; nearly square in the basement; double iron door with a fanlight behind an iron grille.
- Forms: two storeys, usually on a basement; front about 680 cm wide, a 250 cm door part and a 430 cm window part (Karataş, late 19th century).
- Signature details: central timber bay on cast-iron brackets; door in a deep niche, five or six steps up; steel roller shutters; carved keystones; brick bands between floors and under the eaves.
- Street: pink electric trams from 1927; lamps and paving are not documented.
- Damage look: bays go missing and leave bare brackets; behind the stone face stands a timber frame filled with rubble, mud brick or brick; many fronts stand while the plan behind is lost.
- Leave out: café awnings, air conditioners, modern signs.

Pieces. Sizes marked * are design choices. Every piece has intact, damaged and ruined versions: damaged means lost render, broken sashes and rust; ruined means an open timber frame, loose rubble and bare brackets.
1. Basement wall: 100 cm high, 250 and 400 cm wide, one nearly square window*.
2. Door wall: 250 cm by 1 storey, niche 80 cm deep*, double iron door 130 × 230 cm*, fanlight.
3. Steps: six of 17 cm, inside the niche and in front.
4. Window wall: 1 bay by 1 storey, two windows 100 × 180 cm*.
5. Upper walls: 250 cm with one window, 400 cm with one or two; each also with a cut for the bay.
6. Timber bay: 220 cm wide*, 80 cm deep, 1 storey, zinc cap; separate, sits across the joint.
7. Cast-iron bracket; open balcony on brackets.
8. Shop front: 250 and 400 cm by 1 storey, roller shutter, blank sign.
9. Party wall: 1 bay by 1 storey, half-bay end; gable top.
10. Brick band and cornice: 250 and 400 cm; corner pilaster.
11. Roof slope, 25 degrees*: 250 and 400 cm wide; ridge, corner hip.
12. Partition, 20 cm; long hall with a timber stair, 250 cm wide.
13. Floor: 250 and 400 cm by 1 bay, joists every 35 cm.
14. Street set: kerb, plain paving*, tram car for 1927 and later.
15. Rubble: stone, brick, tiles, bay timbers, sashes.

Kit rules
400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant.

Storey height
No storey height is documented for any İzmir terrace house; 350 cm is an assumption. Raise the ground floor by 100 cm: five or six steps at an assumed 17 cm give 85 to 102 cm. The front is one 400 cm bay plus a special 250 cm door bay, 650 cm, 30 cm less than the measured 680 cm. The 80 cm bay depth is borrowed from rural houses.

Textures: hand-painted in the art style, flat shading, muted warm colours, with the palette: pink, ochre, cream and yellow render, natural stone, white timber, grey zinc, orange-red tile; any sign, flag or insignia on a texture stays blank or illegible.
```

Sources: see TR-7, fields 2, 3, 4, 5, 6, 7, 8 and 11.

#### TR-13 · Mardin and Midyat carved limestone house, with Gaziantep and Urfa as the flat-land variant (*Mardin evi, taş konak*)

##### Nano Banana 3 concept sheet

> One kit sheet on cream paper in a thin ink frame: title "Mardin Terraced Stone House Kit" top left, a 0 to 10 m scale bar bottom left, a small figure in plain clothes for scale. Part one, intact, a hill in Midyat about 1910: a low ground floor and three upper storeys, each smaller and set back behind a terrace; flat roofs with stone parapets and snow slots; honey-coloured limestone in fine even courses; a blank street wall with thorn brush on top; a double-leaf gate with a carved leaf border; tall narrow open arches; a half-round balcony on a carved cone-shaped base; narrow windows in arched niches with iron grilles; an outside stone stair; a vaulted Mardin-type tunnel over a stepped lane. Part two, damaged: cream repair stones beside brown-ochre old ones, a pale shell peeling off a brown rubble core. Part three, the enterable ruin: an upper room collapsed, earth spilling from broken vaults, thick double walls, the floor plan cut away at 15 per cent of wall height. Part four, labelled kit pieces: street wall, gate, open arch, arcade, window niche, vault, parapet, stair, tunnel, balcony. Leave out tiled roofs, plastic windows and cables. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

##### Astra kit prompt

```text
Build a modular Blender kit for Unreal Engine 5.9 of the carved limestone house of Mardin and Midyat (Mardin evi, taş konak), shown between 1905 and 1911. It must assemble the arcaded terrace front of Şahkulubey Konağı (1906/07) on Birinci Cadde and Cebur Mansion (1907) in Mardin, and the four storeys stepping back of Midyat Çevre Kültür Evi (late 19th or early 20th century, a stand-in).

Reference
- Walls: dressed limestone in front, coarser stone at the sides and back, no plaster; a rubble core; 70 to 120 cm thick in Mardin. Courses of 21 to 25 cm (Savur).
- Roof: flat, earth over stone vaults; parapet 70 to 90 cm high with slots of 50 × 70 cm for snow; a stone roof roller.
- Openings: windows 80 to 95 cm wide in arched niches 18 to 25 cm deep, iron grilles outside; gate 120 to 180 cm wide, 220 to 250 cm high. Window heights are not documented.
- Forms: two to four storeys, each floor set back; rooms 3 to 4 m by 4 to 5 m; blank to the lane, arcades towards the terrace.
- Signature details: tall open room (300 cm wide, 488 cm high in one house); half-round balcony on a carved cone; carved portal with vine scrolls and leaf borders; street tunnel under a house.
- Street: lanes 180 to 530 cm wide (Savur), some stepped; thorn brush on court walls 200 to 350 cm high. Lamps are not documented.
- Damage look: an upper room collapses, the dressed skin peels off the brown core, earth spills from broken vaults.
- Leave out: tiled roofs, plastic windows, cables, modern signs.

Pieces. Sizes marked * are design choices. Every piece has intact, damaged and ruined versions: damaged means cracks, patches and lost facing; ruined means a jagged double wall with its rubble core and no vault.
1. Blank street wall: 1 bay by 350 cm.
2. Gate wall: 1 bay by 350 cm, double-leaf gate 160 × 240 cm, carved border.
3. Main-floor window wall: 1 bay by 525 cm, two niches, windows 90 × 180 cm*, grilles.
4. Main-floor blank wall: 1 bay by 525 cm.
5. Open room front: 1 bay by 525 cm, arch 300 × 440 cm*.
6. Arcade: 1 bay by 525 and 350 cm, column, arch.
7. Inner wall leaf: 1 bay, doubles pieces 1 to 5 to 80 cm.
8. Stone vault and roof: 1 × 1 bay, 75 cm deep.
9. Parapet: 1 bay by 80 cm, snow slot; corner.
10. Terrace balustrade: 1 bay by 100 cm*, carved.
11. Half-round balcony: 200 cm across*, cone base.
12. Outside stair: 100 cm wide, 1 storey.
13. Court wall: 1 bay by 300 cm, thorn brush card.
14. Street tunnel: 1 × 2 bays by 350 cm*, vaulted.
15. Lane: stepped paving*, 1 bay; stone roof roller.
16. Rubble: limestone blocks, brown core, earth.

Kit rules
400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant.

Storey height
350 cm suits the low ground floor, whose height is not documented. Upper ceilings in Midyat are mostly 400 to 500 cm clear, so the main floor needs a 525 cm variant (estimate: 450 + 75 cm for vault and floor). One room is one 400 cm bay. The real wall is about two kit walls thick (80 cm). Set each floor back by one bay (estimate).

Textures: hand-painted in the art style, flat shading, muted warm colours, with the palette: rose-yellow, honey and orange-honey limestone, cream repairs, brown-ochre old faces, dark iron; any sign, flag or insignia on a texture stays blank or illegible.
```

Sources: see TR-13, fields 2, 4, 5, 6, 7, 8, 9 and 11.

#### TR-22 · Erzurum stone house with timber bands (*Erzurum evi*)

##### Nano Banana 3 concept sheet

> One kit sheet on cream paper in a thin ink frame: title "Erzurum Stone House Kit" top left, a 0 to 10 m scale bar bottom left, a small figure in plain clothes for scale. Part one, intact, the Rabia Ana quarter of Erzurum in the winter of 1911: a flat-topped cube of rough grey stone on a black stone base; a nearly blind ground floor with slits; an upper floor jutting out on wooden brackets; one dark timber band below and one above four upright windows; a double door clad in sheet metal under a blank reddish stone panel; round beam ends under a thick flat earth roof; a short patterned brick chimney and a low stepped timber dome at the back; an oil lantern by the door. Part two, damaged: broken eaves, loose rubble between the bands. Part three, the enterable ruin: the upper floor gone, the door front standing alone, clay and earth over snapped beams, the floor plan cut away at 15 per cent of wall height. Part four, labelled kit pieces: slit wall, banded wall, window wall, door, bay, roof edge, dome, chimney. Leave out pitched metal roofs, electric lamps and plastic windows. Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.

##### Astra kit prompt

```text
Build a modular Blender kit for Unreal Engine 5.9 of the Erzurum stone house with timber bands (Erzurum evi), shown between 1905 and 1912. It must assemble Saklı Konak (1905) at Taş Ambarlar Sokak 11, the Kullebiler House (1909) on Palandöken Caddesi, the Terzi Yusuf Efendi House (1907) and the Müceldili Mansion (1901 to 1903, a stand-in for the large size).

Reference
- Walls: rubble with cut stone at corners and openings, tied with timber bands; most often (6 of 19 houses) one band below and one above the windows, close bands every 60 to 70 cm as a variant (judged by eye). Thickness is not documented.
- Roof: flat earth roof on round beams of 34 cm, about 95 to 100 cm thick in all; beams stick out about 40 cm; stone cornice to the street.
- Openings: upper windows 90 × 150 cm with iron grilles; small slits below that widen inwards. Door sizes are not documented.
- Forms: two storeys; ground area 155 m² on average; the upper floor juts out 40 to 100 cm, often along the whole front.
- Signature details: stepped timber kitchen dome of five tiers at the back; patterned brick chimney; double door clad in sheet metal; blank reddish panel; stone water spouts.
- Street: an oil lantern at a door (1911), swept snow. Paving is not documented.
- Damage look: the upper floor goes first; an entrance front can stand alone; the fallen roof is clay and earth over snapped beams (estimate).
- Leave out: pitched metal roofs, electric lamps, plastic windows.

Pieces. Sizes marked * are design choices. Every piece has intact, damaged and ruined versions: damaged means lost stones, split bands and broken eaves; ruined means a ragged wall with hanging bands and no roof.
1. Base: 1 bay by 30 cm, black stone.
2. Slit wall: 1 bay by 350 cm, one slit 20 × 60 cm*; blind version.
3. Door wall: 1 bay by 350 cm, double door 150 × 240 cm*, light above, blank panel.
4. Upper window wall: 1 bay by 350 cm, two windows 90 × 150 cm, bands at 90 and 240 cm.
5. Upper blind wall: 1 bay by 350 cm, two bands.
6. Close-band version of pieces 2, 4 and 5.
7. Jutting floor: 1 bay, 50 and 100 cm deep, wooden brackets, boarded underside.
8. Bay side wall: 50 and 100 cm wide, narrow window.
9. Cut-stone corner: 1 storey.
10. Roof edge: 1 bay, 100 cm high, beam ends 40 cm out; stone cornice version.
11. Flat earth roof: 1 × 1 bay, beams below; hatch*.
12. Stepped timber dome: 1 × 1 bay*, five tiers, smoke hole.
13. Brick chimney: 60 cm above the roof; stone water spout.
14. Floor on round beams: 1 × 1 bay; timber stair, 1 bay*.
15. Yard wall: 1 bay by 250 cm*; oil lantern; snow heap card.
16. Rubble: grey stone, bands, beams, clay and earth.

Kit rules
400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant.

Storey height
The averages of 224 houses are about 380 cm for the ground floor and 350 cm for the upper floor. The source does not say whether they run from floor to floor; if they do, the upper floor is exactly one kit storey and the ground floor is one storey on a 30 cm base. Two 90 cm windows leave 220 cm of wall in a 400 cm bay. The average ground area is close to 3 × 3 bays. The bands at 90 and 240 cm are an estimate.

Textures: hand-painted in the art style, flat shading, muted warm colours, with the palette: grey stone, black base stone, reddish pink stone, dark timber bands, brick red chimney, earth brown, snow white; any sign, flag or insignia on a texture stays blank or illegible.
```

Sources: see TR-22, fields 1, 2, 3, 4, 5, 6, 7, 8, 9 and 11.

## Not documented online: things to research on the street yourself

These are the things the research looked for and could not find on any page it could open, gathered from every chapter. Each line says where you could look instead: archives, books, local societies, or the street itself.

### City streets

- **TR-1:** Window sizes and storey heights of a national-style public building: the measured ITU thesis of 2011 on the school in Pınarhisar, Kırklareli, begun in 1914 (Istanbul Technical University repository, record 11527/4347, a file of about 100 MB).
- **TR-1:** Wall thicknesses in Trabzon: the restitution report made for the government house.
- **TR-1:** Roof pitch, and stains or plants on the fronts: photographs and drawings in Salt Research and in the VEKAM archive in Ankara.
- **TR-1:** Shapes of Ankara's lamp posts, kiosks and signs in the 1920s: VEKAM and Salt photographs of Ulus Meydanı.
- **TR-2:** Eaves depth, axis spacing and front length of any han: look in the drawings of the Muradiye Han thesis (Karahan 2007, ITU), or measure on the street.
- **TR-2:** Original paint colour of the rendered fronts: look in Salt Research postcards and in the restoration files of the Foundations Directorate (*Vakıflar Genel Müdürlüğü*).
- **TR-2:** Street of the Third Vakıf Han: look in the Kadir Has University thesis *İstanbul Vakıf Hanları ve Koruma Sorunları*.
- **TR-2:** Paving, kiosks and lamp-post sizes in Karaköy and Eminönü: look in the collections of the tram company İETT and the Rahmi M. Koç Museum.
- **TR-3:** Storey heights, front widths and window sizes of Ankara's apartments of the 1920s: appendices A and B (from pages 377 and 411) of Deniz Avcı Hosanlı's METU doctoral thesis of 2018, "Housing the modern nation".
- **TR-3:** Sizes of the Mevsim Street houses: tables 3.1 to 3.9 and the drawings in İlayda Genç's METU thesis of 2022.
- **TR-3:** Window and bay sizes of the Tayyare blocks: the hotel conversion drawings of 1986 to 1987 and the conservation board in Istanbul.
- **TR-3:** Roof pitch, and stains or plants on the fronts: photographs in the VEKAM archive and Salt Research.
- **TR-3:** Street paving, kiosks and shop signs in Laleli and Ulus: photographs in Salt Research and VEKAM.
- **TR-4:** Window, balcony and storey sizes: look in the measured drawings of Vlora Han (Hacer Görkem Kurt, *Eminönü Vlora Han Restorasyon Projesi*, ITU 2008, a very large file) and of Tevfik Tura Apartmanı (Canay Tunçer, ITU 2016).
- **TR-4:** Roof coverings and pitches: look at the Pervititch insurance maps of 1922 to 1945 and at old aerial photographs.
- **TR-4:** Original wall colours: look in the façade theses of ITU on Kadıköy, Moda and Yeldeğirmeni, and in Salt Research photographs.
- **TR-4:** Height limits of the law of 1882 on streets wider than 7.5 m: look in *Mecelle-i Umur-ı Belediye*, volume IV, pages 1715 to 1731.
- **TR-4:** Address, date and architect of Yazıcızade and Papadopulos apartments: look at the architects' plaques on the street and in the Istanbul municipality's heritage files.
- **TR-4:** Paving and lamp-post sizes in Beyoğlu and Kadıköy: look in the collections of the tram company İETT and the Atatürk Kitaplığı.
- **TR-5:** Roof pitch in degrees: the section drawings in the Gezeryan Köşkü thesis (Istanbul Technical University, 2015).
- **TR-5:** A second measured timber mansion in Istanbul: university theses on Huber Köşkü and on Ziyaeddin Efendi Köşkü, in the national thesis centre (tez.yok.gov.tr).
- **TR-5:** Which Büyükada houses stood in the period: Raymund's map of 1912 at 1:1200, which marks each house as timber, masonry or mixed.
- **TR-5:** Date and sizes of Ahmed Afif Paşa Yalısı: the Bosphorus conservation board and Salt Research.
- **TR-5:** Garden walls, gates and paving of the summer suburbs: old photographs in Salt Research and the Istanbul Metropolitan Municipality's Atatürk Library.
- **TR-5:** State today of Ahmet Ratip Paşa Köşkü and Abdülmecid Efendi Köşkü: the conservation board for Üsküdar.
- **TR-6:** Storey heights, window sizes, wall thickness and brick size of the masonry rows: İrem Verdön's thesis on Ayan Caddesi 14, 18 and 22 (Istanbul Technical University, 2007), with drawings at 1:50 and 1:10.
- **TR-6:** A row house with a building year after 1905: compare the Goad insurance map of 1905 with the Pervititch maps of 1922 to 1945, starting with Arnavutköy after the fire of 1908.
- **TR-6:** Roof pitch and roof covering of the masonry rows: the same thesis, and the thesis of 2001 on the Surp Agop row houses in Elmadağ.
- **TR-6:** Period colours of rendered fronts: conservation reports of the Fener and Balat houses at the Istanbul conservation boards.
- **TR-6:** Paving, kiosks and lamp posts of the side streets: Salt Research photographs and the İETT collection.
- **TR-7:** Storey heights, window sizes and bay width and depth: restoration theses in the repository of the İzmir Institute of Technology (İYTE), and the files of the İzmir No. 1 conservation board on the 52 houses in Alsancak.
- **TR-7:** Which streets the fire of September 1922 spared: a burned-area map in the city archive APİKAM.
- **TR-7:** Address and state of the Kikiras house: the drawing published by Çıkış in the METU journal, and the İzmir branch of the Chamber of Architects.
- **TR-7:** Roof pitch and eaves depth: the same theses.
- **TR-7:** Period colours of the fronts: conservation reports for Alsancak and Karataş.
- **TR-7:** Street lamps, kiosks and paving: APİKAM and Salt Research photographs.
- **TR-8:** Storey heights, front widths, eaves and window sizes of İzmir's hans and banks: measured drawings at the İzmir No. 1 conservation board and at Konak municipality; Salt Research for bank drawings.
- **TR-8:** Dates, architects and addresses of Çatalkaya Han, Yeni Kavaflar Çarşısı, Atlas Hotel, the fire station and the Gazi school: the Ege University thesis "İzmir'de Erken Cumhuriyet Dönemi eserleri" and the İzmir building guide of the Chamber of Architects.
- **TR-8:** The building year and architect of Akseki Han: Konak municipality and the İzmir No. 1 conservation board.
- **TR-8:** Original render colours: paint layers in conservation reports, not today's photographs.
- **TR-8:** Lamps, kiosks and paving on the boulevards: photographs in the city archive APİKAM and in Salt Research.
- **TR-9:** Storey height, front width, bay depth and window sizes: look in the full theses of Mine Dikbaş (ITU 1996) and Işın Gülbahar (ITU 1995), of which only the records were read, or measure on the street in Cihangir.
- **TR-9:** Original render and paint colours: look in the magazine *Mimar / Arkitekt*, 1931 to 1935, and in Salt Research photographs.
- **TR-9:** The rules of law no. 2290 of 1933 on colours and balcony heights: look in the *Resmî Gazete* of 1933.
- **TR-9:** Dates of Pertev Apartmanı and Yeni Yuva Sokak 6: look at the Pervititch insurance maps of 1922 to 1945 and in the Beyoğlu municipality's files.
- **TR-9:** Weathering and decay of combed marble render: look in restoration reports for Beyoğlu apartment houses.
- **TR-9:** Paving, kiosks and lamp-post sizes: look in the collections of the tram company İETT and the Atatürk Kitaplığı.
- **TR-10:** Window sizes, bay widths, outer walls and base heights of the state blocks: Holzmeister's drawings, the ministries' building departments and the Central Bank.
- **TR-10:** Street addresses and present state of the Holzmeister buildings: Çankaya municipality and the Ankara conservation boards.
- **TR-10:** Stains and plants on the fronts: photographs in the VEKAM archive and Salt Research.
- **TR-10:** Lamp posts, kiosks and signs on Atatürk Bulvarı in the 1930s: VEKAM and Salt photographs.

### The regions

- **TR-11:** Storey heights of the Edirne houses: the comparison chapter of Meriç's thesis (Bursa Uludağ University, 2019).
- **TR-11:** Depth of the projection on a dated house: the section drawings in the Enver Soylu Evi thesis (FSM University, 2020).
- **TR-11:** Dated houses in Safranbolu, Kastamonu, Kula, Göynük, Beypazarı and Muğla: the inventory sheets of the Mudurnu municipality as a model, and the national thesis centre (tez.yok.gov.tr).
- **TR-11:** Sizes and dates of the Antalya, Tirilye and Muğla variants: Oral's thesis of 1996 on two Antalya houses (Istanbul Technical University), the appendices of Doğan Tavas's thesis (METU, 2021), and the thesis on construction techniques of Muğla houses in the national thesis centre.
- **TR-11:** Street lamps, paving and signs of the Anatolian towns: Salt Research photographs and municipal archives.
- **TR-12:** Storey heights and measured windows of a Rize house: the ITU theses on the Şerif Reyhan Mansion (2011), the Köseoğlu Osman Cengiz house (2015) and three houses of Çağlayan (Eskiçırak 2009, pp. 65 to 84); open the drawings in a normal browser.
- **TR-12:** Houses with a year between 1907 and 1935: the YÖK thesis on the houses of Of (record 623554) and the METU thesis on timber-frame houses in Arhavi.
- **TR-12:** Years on the mansions of Ortan and Yolkıyı: Pamukçu and Güler say that inscriptions exist but print none; try the YÖK thesis on the two villages.
- **TR-12:** Photographs of the named houses: Wikimedia Commons has only pictures of the type; try the Rize culture office.
- **TR-13:** A named and dated house after 1911 in Mardin or Midyat: the thesis "Geleneksel Mardin şehir dokusu ve evleri üzerine bir deneme" in the YÖK thesis centre, and Mardin's conservation office (KUDEB).
- **TR-13:** Width, height and length of the street tunnels: Zekai Erdal, Mardin Abbaraları, Kriter, Istanbul 2020.
- **TR-13:** Depth of the set-back terraces and window heights: a measured Mardin house, such as the Hasan Kalyoncu University thesis on the Ferit Koç House in Artuklu.
- **TR-13:** Damage in Mardin and Midyat after 6 February 2023, building by building: the Diyarbakır or Mardin conservation board.
- **TR-13:** Dates of Gaziantep and Urfa houses, such as the Nazaretyan and Cenani mansions: the two city museums and A. Cihat Kürkçüoğlu's books on Urfa houses.
- **TR-13:** Street lamps, shop signs and carts in these towns: Salt Research street views, for example Suburcu Caddesi in Gaziantep.
- **TR-14:** A private courtyard house dated 1905 to 1935: the YÖK thesis on conserving traditional Diyarbakır houses ("Geleneksel Diyarbakır evlerinin korunmasına ilişkin bir yöntem araştırması") and Doğan Erginbaş's book on Diyarbakır houses.
- **TR-14:** Storey, window and door sizes: the 2009 drawings of the Esma Ocak House, and Şule Ergün's Dicle University thesis on the Ziya Gökalp Primary School.
- **TR-14:** Dates of the Esma Ocak House, Taş Mahal and İskender Paşa Mansion: the Diyarbakır conservation board, or the City Museum in Cemil Paşa Konağı.
- **TR-14:** Names of masons: the same conservation files.
- **TR-14:** Street lamps, shop signs and carts: Salt Research street views of Gazi Caddesi.
- **TR-15:** Storey heights and front lengths in Kars: the section drawings in chapter 5 of Gül Helin Alınak's thesis (Gebze 2022) and pp. 78 to 176 of Sait Türkan's thesis (Uludağ 2017); open both files in a normal browser.
- **TR-15:** Kars schools with a year after 1905: Türkan's thesis, pp. 127 to 142.
- **TR-15:** Colours of the two stones of the railway operations building: a photograph of the Kars City Council building (*Kent Konseyi*).
- **TR-15:** Lamps, paving and shop signs in Kars and Ardahan: old postcards at Salt Research and in the municipal archives.
- **TR-15:** Russian-period buildings in Iğdır: a study at the university of Van (Yüzüncü Yıl) was seen but not opened.
- **TR-16:** Storey heights and drawn fronts in Mustafapaşa: the ITU thesis of 2009 on the Haralambos Sultanidis House, a PDF too large for most readers.
- **TR-16:** Addresses and sizes of the 18 Ürgüp houses: the catalogue plates in Dırık and Tekinalp 2022.
- **TR-16:** Dated houses in Talas and Kayseri: the Hrant Dink Foundation book Kayseri with its Armenian and Greek Cultural Heritage, and the lot table of the Talas inventory.
- **TR-16:** A house dated 1912 to 1935: the conservation board files for Ürgüp, Mustafapaşa and Germir.
- **TR-16:** A named ruin, and stains or plants on the stone: photographs in the files of the Nevşehir and Kayseri conservation boards.
- **TR-16:** Street lamps, paving and signs: the municipal archives of Ürgüp and Kayseri.
- **TR-17:** A house with an address and a year from 1905 to 1935: the Çanakkale university thesis "Ayvalık evleri" and the restoration project for a group of buildings in Ayvalık, both in the YÖK thesis centre.
- **TR-17:** Street numbers of the quay warehouses of 1907 and 1909 and of the dated Yenifoça houses: the plates of Yaylalı 2006 and of Asatekin and Eren 1979.
- **TR-17:** Front widths and roof pitch: the drawings in the same two studies, and the YÖK thesis on doors and windows of Foça and Çeşme.
- **TR-17:** Names of masons and architects: the İzmir and Balıkesir conservation boards.
- **TR-17:** Street lamps, signs and fountains: old postcards of Ayvalık and Foça in Salt Research.
- **TR-18:** Front widths, balcony depths and storey heights on Kurtuluş and Hürriyet avenues: the 1929 cadastral plans used by Rifaioğlu, and the YÖK thesis on Kurtuluş Caddesi.
- **TR-18:** Upper floor, fronts and roof of the Kuseyri House: the later chapters and drawings of Emir's ITU thesis of 2006.
- **TR-18:** Roof pitch and outside colours of render and shutters: photographs from before 2023 and the files of the Hatay conservation board.
- **TR-18:** State of the Kuseyri House, Kuseyri Building, Bereket House and plot 1223 after 6 February 2023: the Hatay conservation board.
- **TR-18:** İskenderun's courthouse and arcaded blocks of the 1920s and 1930s: the İYTE thesis on the urban heritage of İskenderun.
- **TR-18:** Street lamps, shop signs and carts: French photographs of the mandate years in MédiHAL.
- **TR-22:** Wall thickness and the height and spacing of the timber bands: the studies by Karpuz (1979 and 1993) and Sağlam (2019) that the inscription article cites, and tables 2 to 12 of Çakıcı and Başaran 2026.
- **TR-22:** Door sizes: Table 11 in Sağlam and Yurttaş 2020; our copy of that table was not readable enough to print.
- **TR-22:** Houses built between 1912 and 1933: no dated one was found; try the Erzurum conservation board.
- **TR-22:** Paving, signs and benches in Erzurum: old postcards at Salt Research.

### Railways, piers and industry

- **TR-19:** Storey heights, window sizes, eaves depth and roof pitch of a line station: the measured plates of Aybüge Güven's thesis on Kırklareli (FSM 2022) and the last pages of Ali Sinan's thesis on Eğirdir station (METU 2019).
- **TR-19:** Plans and sizes of the Istanbul suburban stations: Yonca Kösebay Erkan's doctoral thesis (ITU 2007), a very large file in the ITU repository.
- **TR-19:** Architects of Adana, Yenice and Zeytinli: Philipp Holzmann's archive in Frankfurt and the archive of the Turkish State Railways.
- **TR-19:** Platform lamps, benches, signals and name boards: the Istanbul Railway Museum in Sirkeci station and the Ankara railway museum.
- **TR-20:** Plans, storey heights and dome sizes of Beşiktaş, Haydarpaşa, Moda and Büyükada piers: the restoration files of the Istanbul ferry company and the heritage boards in Istanbul.
- **TR-20:** Heights, walls and windows of Karaağaç station: Özlem Büyükdemir's thesis (ITU 1999), a scan in the ITU repository that has to be read by eye.
- **TR-20:** Sizes of the railway staff houses: the survey plates printed in Sunay 2021 and Sunay 2022.
- **TR-20:** Lamps, benches and ticket kiosks on the piers: old photographs in the Salt Research archive.
- **TR-21:** Sizes, storey heights, chimneys and colours of the Alpullu, Uşak, Eskişehir and Turhal sugar factories: the archive of the state sugar company Türkşeker, and university theses on the Eskişehir and Turhal settlements.
- **TR-21:** Plan, height and facade of the İzmir electricity works: Ece Erdoğan's diploma thesis (TU Wien 2024) and a thesis in the Politecnico di Torino repository.
- **TR-21:** Size of a street transformer house: the photographs and drawings in the Silahtarağa Archive at Istanbul Bilgi University.
- **TR-21:** Diameter and height of the gas holders: the restoration files of Müze Gazhane (Hasanpaşa) in Istanbul.
- **TR-21:** Height of the Silahtarağa chimneys: the Silahtarağa Archive.
- **TR-23:** Form and height of the gate and the power house at Kayseri: the ITU thesis on the maintenance workshop and the METU thesis on conservation principles for the Kayseri mill, both to be read by hand.
- **TR-23:** Window sizes at both mills: worth measuring on photographs against the 8 m frame grid.
- **TR-23:** Original colours of render, stone and iron: the campus conservation office of Abdullah Gül University.
- **TR-23:** Storey heights of the housing at Nazilli: the drawings in Doğan 2023 and the archive of the Nazilli campus.
- **TR-23:** Weathering and planting at both sites: photographs of the empty Nazilli halls.
- **TR-24:** Full measured drawings of the Ertem works, with windows and roof pitch: Gözde Yıldız's thesis (METU 2017), to be opened by hand.
- **TR-24:** Sizes of the town's old stores: Aslı Özahi Kurt's thesis (METU 2019), chapter 3 and appendix A.
- **TR-24:** Heights of the original chimneys: old photographs of the Ayvalık shore, and the building catalogue of the METU thesis on the olive-oil industry.
- **TR-24:** Colours, soot and planting of the works: worth photographing on the street in Ayvalık and Cunda.
- **TR-24:** The year of the earthquake that broke the chimneys, printed as 1944 and as 1945: the national earthquake catalogue.
