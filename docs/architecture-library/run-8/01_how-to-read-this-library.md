[Architecture library](../README.md) › [Run 8](README.md) › How to read this library

# How to read this library

This is Run 8 of the reference library: 24 real building styles of Turkey as its streets stood between 1905 and 1935, from the last years of the Ottoman Empire to the first of the Republic, described so that they can be drawn and built as modular kits for an alt-history dieselpunk "living comic" city. The research and the report were done on 22 December 2026.

## What is in it

- **Three chapters.** City streets (10 styles: Istanbul, İzmir, Ankara), the regions (9) and railways, piers and industry (5). Each style has the same fourteen fields: name and local term; regions and period; building types; silhouette and roof; facade, with its palette; signature details, with street furniture; typical proportions against the kit grid; damaged and ruined look; weathering and vegetation; architects; seven to ten real buildings with links; a Nano Banana 3 prompt; sources; and confidence. Each chapter ends with the candidates that were considered and not given a slot.
- **Finish.** Three street mixes of buildings that stood in the same city in the same years (Istanbul about 1912, İzmir about 1930, Ankara about 1930), more mixes from the regions, mixes to avoid, the ten styles to build first and why, and for each of the ten a Nano Banana 3 concept-sheet prompt and an Astra kit prompt with the kit rules.
- **Not documented online.** Everything the research looked for and could not find, with the archive, thesis or street where it may be found.
- **Two CSV files.** `run8_styles.csv` has one row per style and one column per field; `run8_examples.csv` has one row per real building, 213 in all. Both have exactly the columns of the files of the other runs.

## The styles at a glance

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

## Codes, categories and the rules for the list

- **Codes.** TR is Turkey. The numbers run by chapter except TR-22, the Erzurum house, which took over a code that became free.
- **Categories.** Regional or vernacular (7 styles), urban or civic (5), expressive 1870–1939 (7) and industrial or infrastructure 1870–1939 (5).
- **More than eight.** Other countries have at most eight styles. Turkey has 24, because it has a run of its own.
- **Period.** 1905 to 1935. A regional type counts when it was still being built or was the ordinary street picture in those years. Buildings that are a little older or undated are marked "stand-in" in the example lists.
- **Modernism, sorted by look.** In: the First National style, Art Nouveau, Art Deco with bays, curves or ornament, heavy stone state buildings, and factories in brick or concrete. Out: plain white boxes. TR-9 gives three visible rules for the border between Art Deco and a plain flat of the 1930s.
- **Today's borders.** Kars and Ardahan were Russian until the end of the First World War, and Antakya was under French mandate until 1938–39. Both are in.
- **Who built it.** Many of these streets were built and lived in by Greek, Armenian, Jewish, Levantine, Syriac, Kurdish and Russian people as well as Turks. The entries say so where the sources do.
- **Flags and insignia.** Every prompt keeps flags, emblems, monograms and portraits blank or blurred, and the kit prompts ask for blank panels only.

## How the research was done

- **Two rounds.** Six researchers in round 1 covered Istanbul, Ankara with Central Anatolia, İzmir with the Aegean, the Black Sea with Kars and Erzurum, the south and south-east, and railways with industry. After round 1 the list was fixed with the help of about 200 photographs. Seven assignments in round 2 then looked only for what the fixed list lacked: measurements, dated buildings with an address, damage, colours and street furniture. Round 1 used 166 web searches and about 270 page reads, round 2 used 181 and about 280.
- **Turkish sources first.** Most pages were in Turkish. The best ground were theses with measured drawings from Istanbul Technical University, Middle East Technical University, Fatih Sultan Mehmet, Uludağ and Gebze universities, and journal articles on DergiPark, the national journal platform; about four in ten of the pages cited are DergiPark articles. The Goethe-Institut's Ankara pages carry the state blocks. Salt Research, the largest open image archive for this period, was used almost only for leads, because its pictures may not be copied; one photocard from Kars is cited (TR-15).
- **How pages were read.** Pages were read through a tool that returns a summary rather than the exact words, and very long theses only up to about 100,000 characters. "Not given" therefore means "not in the part that could be read". Check a figure against the page before you print it.
- **Photographs.** About 550 small pictures on Wikimedia Commons were looked at for colours, storey counts and outlines. Colours are today's, often after a restoration. What was seen is in `research-notes/photo_notes.md`.
- **Fact check.** Six separate readers compared about 2,450 statements with the research notes, entry by entry, and corrected 143: mostly dropped cautions, a few wrong sizes and misplaced citations. A seventh reader then compared the finish and this chapter with the corrected entries (about 1,130 statements, 36 edits). The logs, with the doubtful points left open, are in `process/fact-check/`.

## Links

- **Only opened pages.** Every link to a source points to a page that a researcher actually opened. A script checked all 2,124 links to sources and Wikimedia Commons in this document against the logs; none falls outside them.
- **Search links.** The Google Maps and Google Images links are searches built from building names or addresses. They were not opened, and the Maps links never use coordinates.
- **Photo links.** Every Wikimedia Commons category was checked through the Commons database on 22 December 2026. Of the 213 buildings, 81 link to a category or file of their own, 57 to a wider one (their street, quarter, or type of house; the line says which) and 75 have none. Commons categories that turned out to show later buildings, such as the ones for Ankara's Court of Cassation and Court of Accounts, are left out.

## Confidence, gaps and the kit grid

- **Ratings.** Five entries are High: Istanbul's office block (TR-2), the wooden mansion (TR-5), the timber-frame town house (TR-11), the Mardin house (TR-13) and the Erzurum house (TR-22). The other 19 are Medium. Each rating says which fields are solid and which are thin.
- **Thin everywhere.** Window sizes of the civic palaces, İzmir's banks and the state blocks, storey heights of the ordinary apartment houses, weathering, and street furniture. Lamps, paving and kiosks have hardly been written about.
- **Dates.** Four types have no house with both an address and a year after 1905: Istanbul's row house (TR-6), İzmir's terrace (TR-7, whose one house of 1911 has no known address), the Aegean stone house (TR-17) and, among private houses, Diyarbakır (TR-14). They are in because the sources say the type carried on, and the entries say how sure that is.
- **6 February 2023.** The earthquakes destroyed or damaged much of old Antakya (TR-18) and hurt Gaziantep (TR-13). The entries describe the streets as they stood before 1935 and give the state of each building as far as it was found.
- **The kit grid.** The kit uses a 400 cm bay, a 350 cm storey and a 40 cm wall. Istanbul's office block (upper floors), the Art Nouveau house and the upper floor in Erzurum fit it well. Taller pieces are needed for the civic palace and the state block (400 to 450 cm), for Mardin (about 525 cm for the main floor) and for the piers (about 440 to 470 cm); lower ones for the timber-frame house (about 275 and 320 cm). Many of these figures are estimates, and the entries show the sum.

---

Next: [City streets](02_city-streets.md)
