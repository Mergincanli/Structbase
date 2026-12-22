# Fact check: process/parts/11_spain.md (ES-1 to ES-8) and process/parts/20_shared_iberia.md (ESPT-1, ESPT-2)

**Compared:** about 547 cited statements (every inline citation outside field 13, counted by script: 456 in the Spain chapter, 91 in the shared one), the 40 examples with a Maps line, 167 source lines, 10 chapter-table rows, 10 "Kit fit" sums, 10 prompts, and the "Considered" and "Not documented online" lists. Compared against `catalonia_r2`, `spain_catalonia_east`, `spain_north_r2`, `spain_north_castile`, `spain_south_r2`, `spain_south`, `spain_modern_r2`, `spain_1890_1939`, `iberia_shared_r2`, `gap_spain`, `gap_portugal`, `portugal` and `industry_italy_iberia`. A script also searched the note lines for the figures in each cited statement; the misses I followed up were differences of format (cm against m, shortened years).
**Result:** 18 corrections in the Spain chapter, 1 in the shared chapter. `check_links.py`: Spain 610 URLs and 0 problems before, 611 and 0 after; shared 117 and 0 before, 116 and 0 after. Headings and placeholders are unchanged; all ten prompts are 160 to 170 words.
**Not possible here:** the notes come from page summaries, so an error in a summary cannot be seen in this check. No picture was looked at.
**Numbering:** ESPT-2 in the chapter is ESPT-3 in `iberia_shared_r2`.

## The four doubtful points

- ES-3 | 11 | Casa Rey, A Coruña: Puerta Real 1, also given as Plaza de María Pita 12, "probably one house with two fronts (inference)" | Quintana 12 gives Puerta Real 1 and the Oviedo paper gives María Pita 12; the notes infer one through-plot (spain_north_r2, "Conflict settled"). Round 1 also had a third address, Avenida de la Marina, from Garrido Moreno 1998 (spain_north_castile) | left: correct, both addresses and the inference are there
- ES-7 | 11 | Casas de Félix Sáenz, Málaga: "The listing calls it historicist ... placed here by its look (inference)" | The decree says historicist; "regionalist by look" is the researcher's reading (gap_spain, ES-7) | left: correct. A place under ES-7 stays a judgement
- ES-1 | 7 | Eixample cut corner 21.2 m, with 15 m and 20 m from other studies | Same three figures. The notes read 15 m as the cut on each street, 15 × 1.414 = 21.2, and say to draw the front 21.2 m long (catalonia_r2, ES-1 kit table) | left: correct. The kit should use 21.2 m; 20 m fits neither reading and stays as a variant
- ESPT-1 | 11 | Calle Bóvedas 9, Arcos: "Its street front is not described" | Same (gap_portugal, ESPT-1 examples) | left: correct but a weak example, since nothing in the notes shows that its front fits the type. Better described in the notes: Casa del Mayorazgo, Calle Sancho IV, Vejer

## Fixed

- ES-1 | 4 | Casa Navàs "carries a stone turret" | No note names the turret's material (catalonia_r2, ES-1) | fixed: "a turret"
- ES-1 | 7 (kit number) | "Typical buildings: ground floor 420 cm", upper 340, top 330 | The figures come from three typical building models of seven levels, "not of named houses" (spain_catalonia_east, EA-1 F7) | fixed: caution restored, figures unchanged
- ES-1 | 12 | long balcony on the main floor, single ones at the top, together with a glazed bay in the middle | With a glazed bay the order is the reverse: single low down, double above, one long balcony at the top (catalonia_r2, ES-1 F5, Viladomat 126-128; the entry's own field 5) | fixed: order turned round
- ES-1 | 12 | "patterned grey pavement tiles" | Cement tiles; their colour was not found (spain_catalonia_east, section 6) | fixed: "patterned cement pavement tiles"
- ES-2 | 4 | Barberà winery "has two unequal naves" | The BOE listing says two; Fuguet 1984 says three naves in a 21 m width (industry_italy_iberia, IN-ES1 F7) | fixed: conflict given with both counts
- ES-2 | 7 (kit number) | Rocafort roof slope 30%, about 17° | 30% at first and 58%, about 30°, later or higher up; wording unclear (catalonia_r2, ES-2 kit table) | fixed: second figure added. The notes say to use 17° for the tiled nave roof
- ES-3 | 5 | "Ferrol." Rubble walls and timber bays at Picavía 4-8 | The notes name no town for Picavía; the study covers A Coruña, Ferrol and Santiago (spain_north_r2, ES-3 F5) | fixed: headed "Mixed materials", town marked to check
- ES-3 | 13 | the same study described as "Ferrol's houses of the 1890s" | It covers three towns, 1876-1899 (spain_north_r2, link log) | fixed
- ES-3 | 7 Kit fit (kit number) | 300 cm a storey in A Coruña, from 9 m over three storeys | "The page does not pair that height with a storey count" (spain_north_r2, ES-3 kit table) | fixed: caution restored
- ES-3 | 11 | Capitanía, Ferrol: "galleries of 1863 and eleven window axes on the south front" | Three galleries; where they stood is not stated (spain_north_r2, ES-3 examples) | fixed
- ES-4 | 4 (kit number) | Aranda: most houses have three levels | Whether the arcade counts as one of the levels is an assumption (gap_spain, ES-4 F4) | fixed: caution restored
- ES-4 | 5 Palette | La Alberca: clay-coloured infill "in dark frames" | Chestnut frames; no dark colour is given (spain_north_r2, ES-4 F5) | fixed: "chestnut frames"
- ES-4 | 7 (kit number) | "Narrow plot. 6½ × 26 varas at Garrovillas" | It was a granary, 1753, not a house (spain_north_r2, ES-4 kit table) | fixed
- ES-4 | 7 Kit fit (kit number) | bracket 50 cm over a 400 cm bay | Whether that is one arm or the whole piece is not clear (gap_spain, ES-4 kit table) | fixed: caution restored
- ES-4 | 11 | Plaza Mayor 7, Aranda: five arches on granite columns | The sheet seems to put them on the first floor (*planta primera*); the notes infer the street arcade and ask for a photograph (gap_spain, ES-4 F5) | fixed: caution restored
- ES-5 | 12 | "a base of rough shelly limestone" | Cut stone on the front, rubble elsewhere (spain_south, AN-3 F5; the entry's own field 5) | fixed: "cut shelly limestone"
- ES-6 | 4 | small houses: curved tile or a walkable flat roof, as if both were general | Curved tile is recorded at one church, Nuestra Señora de las Victorias in Tetuán, and the flat roof at one house, Concordia 7 in Vallecas (spain_1890_1939, SX-1 F4) | fixed: both named, the tiled house roof marked as an inference
- ES-6 | 7 (kit number) | school windows of 1.80 × 2.40 m | The summary does not say which figure is the width (gap_spain, ES-6 kit table) | fixed: caution restored
- ESPT-2 | 3 | Jerez building list cited to the Madrid thesis | The notes do not credit the thesis with it; the only citation in that paragraph is the Jerez catalogue, sector 4 (spain_south, AN-5 F3) | fixed: wrong citation removed, the list now runs into the Jerez catalogue citation

## Left, with the reason

- ES-1 | 11 | Casa Navàs corner crown rebuilt in 2025-26 | Arquitectura Catalana still calls it pending; Wikipedia says rebuilt (catalonia_r2, ES-1) | left: the newer reading is used
- ES-1 | 2, 4 | Casa Teixidor, Girona, as a late case and for its cone | Its structure was radically changed after 1979, fronts kept (catalonia_r2, ES-1 alternates) | left: used for its date and tower, not as an example
- ES-2 | 11 | Terrassa mill, 1907-08 | The heritage register gives these dates; Lacuesta gives 1906-09 (industry_italy_iberia, IN-ES2) | left: a conflict of one year at each end, nothing to settle it
- ES-2 | 7, 12 | Terrassa chimney, 42 m | 42 m in one place and 41 m in another on one register page (spain_catalonia_east, EA-2) | left: Lacuesta also gives 42 m
- ES-2 | 11 | Casaramona 1909-12, Colònia Güell begun 1890 | Ruta del Modernisme gives 1910-13; Lacuesta gives 1891 (industry_italy_iberia, IN-ES2; catalonia_r2, ES-2) | left: one year apart, each date has its source
- ES-2 | 12 | "tall" skylights, bales in the yard, a street block of plain brick | Skylight height and bales are not in the notes; the register gives the walls as stone, and the notes ask for a check on a photograph (spain_catalonia_east, EA-2) | left: check a photograph of the street block before drawing
- ES-4 | 12 | "iron" balconies | Iron is not named in the Castilian sources (spain_north_r2, spain_north_castile, gap_spain) | left: plausible, check on a photograph of the square
- ES-6 | 12 | tram rails in a Tetuán street | The dated captions name Sol, Alcalá, Las Ventas and Cibeles, not Tetuán (gap_spain, street furniture) | left: plausible, not sourced for that street
- ES-7 | 4 | "elsewhere in Seville a round corner tower ... and a square lookout tower on a chapel" | The notes name the Marqués de Villamarta's house and the Capilla de los Luises, but not their town (spain_1890_1939, SX-2) | left: check
- ES-7 | 12 | glazed eaves and ceramic vases on a parapet on one front; arcade on the top floor | Each is sourced, but on different houses (vases: La Bouganvilla, Málaga, gap_spain ES-7); the arcaded attic of Constitución 24-26 belongs to the first design of 1926, and a second design was built (spain_south_r2, ES-7) | left: a composite drawing, contradicts no field. Choosing one roof edge would be cleaner
- ES-8 | 12 | "slate dome touched with gold" on the corner like the Metrópolis | The notes give gold leaf but no covering under it; slate is sourced only for Casa Ernesto Ferrer, Valencia (spain_modern_r2, ES-8). The entry's own confidence line says the covering is missing | left: check a photograph before drawing
- ES-8 | 12 | tram rails "set flush" | Read from the concession of 1869, an inference (gap_spain, street furniture) | left
- ESPT-1 | 12 | one- and two-storey houses on Rua Direita, Mértola | One floor at the edge of town, two or three in the lower trading town; the notes do not say in which part Rua Direita lies (spain_south_r2, ESPT-1 F4) | left: a reviewer may want "two- and three-storey" for this street
- ESPT-1 | 7 Kit fit (kit number) | 265 to 320 cm floor to floor | The upper end rests on the 2.90 m ceiling made in 1972; the older ceiling of 2.40 m gives about 265 to 270 cm (spain_south_r2, ESPT-1 kit table) | left: the chapter dates both ceilings, and the advised 300 cm storey lies inside the range. For a strict 1930s house use the low end
- ESPT-2 | 2 | Gaia lodges line the bank since the 18th century | Pereira 2008 takes the Taylor and Romariz lodges back to the 17th (iberia_shared_r2, ESPT-3) | left: Vasconcelos supports the general statement, the two are exceptions
