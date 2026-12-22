# Run 6, research round 2 — Portugal, assignment I: PT-1, PT-2, PT-3, PT-4

**Assignment:** I (PT-1 Pombaline block, PT-2 Porto narrow tiled house, PT-3 Lisbon azulejo-fronted apartment house, PT-4 Algarve flat-roof town). Only new facts; round 1 is in `portugal.md`.

**Calls used:** 16 of 19 searches (all "standard"); 40 of 40 fetch calls. Of the 40: 23 returned text, 9 were refused because the shared fetch budget was empty (retried after waits of 45 seconds to 4 minutes, never more than three tries on one address), 5 failed or gave no content, 1 was a redirect, 1 hit a bot check (left alone) and 1 asked for text past the end of a document. Two pages (WCEE 2854 and the World Housing Encyclopedia report) were once asked for in the same step instead of one after the other.

**Opened well:** fenix.tecnico.ulisboa.pt (two theses and one summary), arct.cam.ac.uk, comum.rcaap.pt (two of three), iris.unige.it, repositorio.ipl.pt, recipp.ipp.pt, cm-viana-castelo.pt, stqry.app, lifecooler.com.

**Did not open:** monumentos.gov.pt (its robots file could not be read; the record number was a guess), diariodarepublica.pt detail pages (need JavaScript), repositorio-aberto.up.pt, scholar.tecnico.ulisboa.pt (one file). **So there is still no Portuguese register sheet behind any entry**; listing data comes from lifecooler.com.

**Reading note:** WebFetch gives a summary, not the page, and long files stop at about 120,000 characters. "Not documented online" below means "not in the pages read". Street furniture was not researched in this round. No page contained instructions aimed at the reader.

# PT-1 — Pombaline block (Lisbon's Baixa; Vila Real de Santo António)

## F2 Region and period
Vila Real de Santo António was laid out in the 1760s and 1770s as a grid of seven by six blocks around a central square, with blocks of about 53 × 22 m and streets 9 m wide ([Tesi RP, Técnico Lisboa: Vila Real de Santo António block](https://fenix.tecnico.ulisboa.pt/downloadFile/1126295043835732/Tesi%20RP.pdf)). Lisbon's own rules date from 1755–58 ([World Housing Encyclopedia report 92](https://world-housing.net/wp-content/uploads/2024/09/record_92.pdf)).

## F4 Silhouette and roof
- The eaves have a name and a shape: the building contract of 1760 asks for eaves *à mouriscado*, which the authors gloss as corbelled and sprocketed, "with good tiles" (the word is garbled in the scan; the reading *mouriscado* is mine, check) ([Penn, Wild and Mascarenhas 1996](https://www.arct.cam.ac.uk/system/files/documents/chs-vol.11-pp.3-to-17.pdf)). Inference: the roof slope flattens at the foot and the tiles run out over a small stepped cornice, a softer edge than a boxed eaves.
- Dormers: the same contract has their exposed faces limewashed, so the dormers read as small white boxes ([Penn, Wild and Mascarenhas 1996](https://www.arct.cam.ac.uk/system/files/documents/chs-vol.11-pp.3-to-17.pdf)).
- Roof on timber trusses with ceramic tile ([World Housing Encyclopedia report 92](https://world-housing.net/wp-content/uploads/2024/09/record_92.pdf)). Pitch angle: still not documented online in the pages read.
- **Two heights, one kit.** Lisbon: ground floor, *piso nobre*, two upper floors and attic ([Cruz, Técnico Lisboa thesis](https://fenix.tecnico.ulisboa.pt/downloadFile/1689244997258352/TESE%20-%20Jose%20Miguel%20Cruz.pdf)). Vila Real de Santo António: only two floors plus attic, shops below and flats above, about 6.8 m to the last floor without the roof ([Tesi RP, Técnico Lisboa: Vila Real de Santo António block](https://fenix.tecnico.ulisboa.pt/downloadFile/1126295043835732/Tesi%20RP.pdf)).

## F5 Façade
- 3 to 6 openings per floor. On a front with six openings, windows take about 26% of the wall and doors about 38% on the floors above (inference: the 38% is a balcony floor), and doors about 50% at street level ([World Housing Encyclopedia report 92](https://world-housing.net/wp-content/uploads/2024/09/record_92.pdf)). Inference: the wall gets heavier towards the top, a rule worth keeping in the kit.
- Openings were set out in whole palms of 225 mm ([Penn, Wild and Mascarenhas 1996](https://www.arct.cam.ac.uk/system/files/documents/chs-vol.11-pp.3-to-17.pdf)). A two-window house is a double square in plan and a four-window house a square ([Penn, Wild and Mascarenhas 1996](https://www.arct.cam.ac.uk/system/files/documents/chs-vol.11-pp.3-to-17.pdf)).

## F6 Signature details
Arched shop door beside a narrower arched stair door; wrought-iron stair balusters; dressed-stone surrounds on rubble walls ([Penn, Wild and Mascarenhas 1996](https://www.arct.cam.ac.uk/system/files/documents/chs-vol.11-pp.3-to-17.pdf)).

## F8 Damaged and ruined
- Vila Real de Santo António's outer walls are rubble with schist, lime mortar and stone from Castro Marim; inner walls are solid brick; joists 11 × 10 cm stand at 50 cm under a 4 cm floor ([Tesi RP, Técnico Lisboa: Vila Real de Santo António block](https://fenix.tecnico.ulisboa.pt/downloadFile/1126295043835732/Tesi%20RP.pdf)). Inference: a broken wall there shows grey-brown schist and red brick, not Lisbon's pale limestone.
- In Lisbon the ground floor can have clay-tile vaults on stone arches under the timber cage ([World Housing Encyclopedia report 92](https://world-housing.net/wp-content/uploads/2024/09/record_92.pdf)). Inference: the vaulted ground floor is what stays standing in a ruin.
- Later changes: a survey of 2008 found only about 155 to 164 buildings in Vila Real de Santo António still with Pombaline features; yards were built over and floors added ([Tesi RP, Técnico Lisboa: Vila Real de Santo António block](https://fenix.tecnico.ulisboa.pt/downloadFile/1126295043835732/Tesi%20RP.pdf)).

## Kit numbers

| Element | Figure | Source | Kit consequence |
|---|---|---|---|
| Palm | 0.225 m | [Penn, Wild and Mascarenhas 1996](https://www.arct.cam.ac.uk/system/files/documents/chs-vol.11-pp.3-to-17.pdf) | Settles round 1's conflict: 16 palms = 3.60 m, not 3.52 or 3.70 (inference, arithmetic) |
| Storey, typical | 3.5 to 4 m | [World Housing Encyclopedia report 92](https://world-housing.net/wp-content/uploads/2024/09/record_92.pdf) | 350 cm fits the low end |
| Ceiling, *piso nobre* | about 4 m | [Cruz, Técnico Lisboa thesis](https://fenix.tecnico.ulisboa.pt/downloadFile/1689244997258352/TESE%20-%20Jose%20Miguel%20Cruz.pdf) | One taller piece: 350 + 50 cm |
| Ceiling, upper floors | about 3 m | [Cruz, Técnico Lisboa thesis](https://fenix.tecnico.ulisboa.pt/downloadFile/1689244997258352/TESE%20-%20Jose%20Miguel%20Cruz.pdf) | Close to 350 cm floor to floor once the floor is added |
| Height to last floor, Vila Real de Santo António (two floors) | about 6.8 m | [Tesi RP, Técnico Lisboa: Vila Real de Santo António block](https://fenix.tecnico.ulisboa.pt/downloadFile/1126295043835732/Tesi%20RP.pdf) | Inference: 3.4 m a storey, so two 350 cm storeys fit almost exactly |
| House front, Lisbon | 8 to 16 m long, 10 to 12 m deep | [World Housing Encyclopedia report 92](https://world-housing.net/wp-content/uploads/2024/09/record_92.pdf) | 2 to 4 bays |
| House front, contract of 1760 | 28 × 40 palms = 6.30 × 9.00 m | [Penn, Wild and Mascarenhas 1996](https://www.arct.cam.ac.uk/system/files/documents/chs-vol.11-pp.3-to-17.pdf) | Narrowest house, about 1.5 bays |
| Window axis | Inference: 8 m ÷ 3 = 16 m ÷ 6 = 2.67 m | from [World Housing Encyclopedia report 92](https://world-housing.net/wp-content/uploads/2024/09/record_92.pdf) | Three axes in two 400 cm bays (8 m), or one axis per 267 cm |
| Shop door | 6 × 10 palms = 1.35 × 2.25 m, plus arch | [Penn, Wild and Mascarenhas 1996](https://www.arct.cam.ac.uk/system/files/documents/chs-vol.11-pp.3-to-17.pdf) | Door piece |
| Stair door | 4 × 8.5 palms = 0.90 × 1.91 m, plus arch | same | Narrow door piece |
| French window, first floor | 6 × 12 palms = 1.35 × 2.70 m | same | Tall balcony window; needs a storey of 350 cm or more |
| Upper window (contract of 1776) | 5 × 6 palms = 1.13 × 1.35 m; others 4 × 5 palms = 0.90 × 1.13 m | same | Small sill window |
| Cage post module | 0.90 m at Rua da Conceição 75; 0.83 m at Rua de São Nicolau 110; 0.90, 1.13 and 1.35 m at Rua do Ouro 60 | same | Ruin lattice at 90 cm |
| Outer wall, Lisbon | ground 1.0 to 1.2 m, first 0.8 to 1.0 m, top 0.5 to 0.8 m | [World Housing Encyclopedia report 92](https://world-housing.net/wp-content/uploads/2024/09/record_92.pdf) | 40 cm wall is thin; show depth in the window reveals |
| Outer wall, Vila Real de Santo António | ground 0.70 m, first 0.59 m; inner brick 0.45 m | [Tesi RP, Técnico Lisboa: Vila Real de Santo António block](https://fenix.tecnico.ulisboa.pt/downloadFile/1126295043835732/Tesi%20RP.pdf) | Inner wall fits the grid |
| Block, Vila Real de Santo António | about 55 × 21 m on the square; streets 9 m | same | 14 × 5 bays |
| Roof pitch, dormer size | not documented online | — | — |

## Examples to use

| Example | Town | Why | Source | Commons category |
|---|---|---|---|---|
| Rua da Conceição 75 | Lisbon | Measured cage on the exact 4-palm module | [Penn, Wild and Mascarenhas 1996](https://www.arct.cam.ac.uk/system/files/documents/chs-vol.11-pp.3-to-17.pdf) | Category:Rua da Conceição (Lisboa) (guess) |
| Rua do Ouro 60 | Lisbon | Cage posts at 4, 5 and 6 palms, so window rhythm set by the timber | same | Category:Rua Áurea (Lisboa) (guess) |
| Rua de São Nicolau 110 | Lisbon | Cross-street house, module of 831 mm | same | Category:Rua de São Nicolau (Lisboa) (guess) |
| Block on Praça Marquês de Pombal, between Rua Dr. Sousa Martins, Rua Dr. Teófilo Braga and Rua 5 de Outubro | Vila Real de Santo António | Two floors plus attic, shops below; late 18th century; altered, a floor added on several sides | [Tesi RP, Técnico Lisboa: Vila Real de Santo António block](https://fenix.tecnico.ulisboa.pt/downloadFile/1126295043835732/Tesi%20RP.pdf) | Category:Praça Marquês de Pombal (Vila Real de Santo António) (guess) |

The dates and present state of the three Lisbon houses are not given by the source; it only places them in the Pombaline quarter.

# PT-2 — Porto narrow tiled house (Porto, with Viana do Castelo)

Short names for the two tile sources: the **tile sheets** are the annex of 35 identification sheets of tiled fronts in Porto (author and title not printed in the file) ([Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download)); the **Viana route** is the town's tile guide of 2017 ([Roteiro do Azulejo, Viana do Castelo](https://www.cm-viana-castelo.pt/wp-content/uploads/2022/11/roteiro_do_azulejo_2017.pdf)).

## F2 Region and period
Not only Porto: Viana do Castelo has the same tiled street fronts, dated from the 19th century to about 1930 ([Roteiro do Azulejo, Viana do Castelo](https://www.cm-viana-castelo.pt/wp-content/uploads/2022/11/roteiro_do_azulejo_2017.pdf)). In Porto the sheets run from the mid-19th century to 1920 ([Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download)).

## F4 Silhouette and roof
- Four storeys is the norm: 30 of the 35 sheets, all given as about 13 m high; four are about 10 m high (three storeys where the count is given) and one is two-storey at about 7 m (my count from the summary) ([Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download)).
- Skylight: circular, a dome of timber ribs set about 20 cm apart, in others about 50 cm ([Osório 2020, Porto thesis](https://comum.rcaap.pt/bitstreams/7fe16403-4ce0-4985-bb57-47a0377e9b7d/download)); types are flat, structural and complex ([Rego 2016, ISEP report](https://recipp.ipp.pt/bitstreams/2313d4db-5ba0-4a0d-b2c5-6d430120596f/download)).
- Roof pitch: not documented online in the pages read.

## F5 Façade
- 5 to 6 m wide, three to four floors (sometimes five), **two to three windows per floor** ([Osório 2020, Porto thesis](https://comum.rcaap.pt/bitstreams/7fe16403-4ce0-4985-bb57-47a0377e9b7d/download)).
- Tile finishes of the sheets, two families: (a) stencilled or relief flower patterns on white; (b) from the late 19th century, plain bevelled tiles in one strong colour, often with a figured frieze ([Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download)).
- **Palette, each with an address** ([Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download)): white with blue flowers (Rua Entreparedes 63); sky blue, ribbed (Rua Alexandre Herculano 169); blue and white high relief (Rua das Fontainhas 127–139); yellow and white with vine border (Rua das Fontainhas 191); amber (Rua Pinto Bessa 513); dark green (Rua Ferreira Cardoso 72); red (Rua do Sol 248); blood red (Rua Duque de Palmela 91); dark red (Avenida Rodrigues de Freitas 287); sky blue veined with Bordeaux as false marble (Rua Pinto Bessa 263). Inference, screen values: sky blue #7FA9C9, cobalt #2F4E8C, yellow #D9B24A, amber #B8752A, dark green #23483A, blood red #7A1F1F, dark red #5E2320, white ground #EEECE4.
- Factories named: Devesas, Massarelos, Miragaia, Santo António do Vale da Piedade ([Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download)).
- Viana adds green bevelled tile, Art Nouveau friezes of about 1910–20 and Art Deco friezes of about 1926–30 on the same kind of street front ([Roteiro do Azulejo, Viana do Castelo](https://www.cm-viana-castelo.pt/wp-content/uploads/2022/11/roteiro_do_azulejo_2017.pdf)).

## F8 Damaged and ruined
Now documented, no longer inference: missing tiles, whole panels bulging off the wall, mortar crumbling, tile bodies cracked and glaze flaking from salt, wrong replacement tiles, and holes filled with Portland cement ([Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download)). Worst at the top under a leaking roof (Rua Ferreira Cardoso 72) or beside a broken downpipe (Rua do Sol 200–204) ([Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download)).

## F9 Weathering and vegetation
Iron-oxide stains below railings, a dark traffic crust, plant and algae growth ([Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download)).

## Kit numbers

| Element | Figure | Source | Kit consequence |
|---|---|---|---|
| Height, four storeys | about 13 m | [Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download) | Inference: 3.25 m a storey; four 350 cm storeys give 14 m, 1 m more. The figures repeat, so they are the author's estimates |
| Height, three storeys / two storeys | about 10 m / about 7 m | same | Inference: 3.33 and 3.5 m a storey |
| Ceiling height, first floor, Rua Ferreira Borges 57 | Inference: volume ÷ area = 3.35 to 3.38 m (123.33 ÷ 36.82; 59.29 ÷ 17.54; 108.50 ÷ 32.10) | [Infiltration study, Informes de la Construcción](https://informesdelaconstruccion.revistas.csic.es/index.php/informesdelaconstruccion/article/download/3489/3928?inline=1) | Floor to floor about 3.6 m; 350 cm fits. Late 19th century, single-building evidence, a larger building than the narrow house |
| Ceiling height, second floor, same building | Inference: 3.42 m (57.46 ÷ 16.80) | same | Same storey piece again |
| Ceiling height, Rua João das Regras house | Inference: 2.75 m (42.76 ÷ 15.55) | same | Top or lesser floors: 300 cm piece |
| Balcony door, Rua Ferreira Borges 57 | Inference: 1.16 × 3.02 m, solved from area 3.51 m² and perimeter 8.36 m (doubtful, check) | same | Tall, narrow leaf pair; almost full storey |
| Share of glass in the room front | 28 to 60% | same | Very open front: use pier strips, not wall panels |
| Front width | 5 to 6 m; plots about 6 × 20 to 30 m | [Osório 2020, Porto thesis](https://comum.rcaap.pt/bitstreams/7fe16403-4ce0-4985-bb57-47a0377e9b7d/download); [Rego 2016, ISEP report](https://recipp.ipp.pt/bitstreams/2313d4db-5ba0-4a0d-b2c5-6d430120596f/download) | 1.5 bays: make one 600 cm front piece |
| Window axis | Inference: 6 m ÷ 3 = 2.0 m | from the two above | Two axes per 400 cm bay |
| Wall at the shutters / under and beside the windows | about 45 cm / about 20 cm | [Osório 2020, Porto thesis](https://comum.rcaap.pt/bitstreams/7fe16403-4ce0-4985-bb57-47a0377e9b7d/download) | 40 cm wall fits; window niches cut back inside |
| Main walls / party walls | 30 to 70 cm / about 35 cm | [Osório 2020, Porto thesis](https://comum.rcaap.pt/bitstreams/7fe16403-4ce0-4985-bb57-47a0377e9b7d/download); [Rego 2016, ISEP report](https://recipp.ipp.pt/bitstreams/2313d4db-5ba0-4a0d-b2c5-6d430120596f/download) | 40 cm fits |
| Rear balcony with privy | about 85 cm, up to 120 cm | [Osório 2020, Porto thesis](https://comum.rcaap.pt/bitstreams/7fe16403-4ce0-4985-bb57-47a0377e9b7d/download) | 100 cm balcony piece |
| Tile | 14 × 14 cm | [Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download) | 25 tiles to a 350 cm storey exactly; a 2 × 2 repeat is 28 cm |
| Roof pitch, skylight diameter | not documented online | — | — |

## Examples to use

| Example | Town | Why | Source | Commons category |
|---|---|---|---|---|
| Rua Alexandre Herculano 169 | Porto | Four storeys, about 13 m, sky-blue relief tile from Devesas, second half of the 19th century | [Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download) | Category:Rua de Alexandre Herculano (Porto) (guess) |
| Rua das Fontainhas 191 | Porto | Four storeys, yellow-and-white relief tile with vine border, Devesas | same | Category:Rua das Fontainhas (Porto) (guess) |
| Rua Manuel Espregueira 190, Casa Manuel Espregueira e Oliveira | Viana do Castelo | Front and lobby in hand-painted stencil tile, about 1890; now a guest house after rehabilitation | [Roteiro do Azulejo, Viana do Castelo](https://www.cm-viana-castelo.pt/wp-content/uploads/2022/11/roteiro_do_azulejo_2017.pdf) | Category:Rua Manuel Espregueira (Viana do Castelo) (guess) |
| Rua do Almada 255 (round 1) | Porto | Four floors, shop below, two skylights | round 1 | Category:Rua do Almada (Porto) (guess) |

Reserves: Rua Pinto Bessa 375 (white flower tile from Massarelos) and Rua Ferreira Cardoso 72 (dark green, figured frieze), Porto ([Porto tiled-front sheets, Anexo I](https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download)); Rua Manuel Espregueira 104–112, about 1890, and Rua General Luís do Rego 121, about 1900, Viana do Castelo ([Roteiro do Azulejo, Viana do Castelo](https://www.cm-viana-castelo.pt/wp-content/uploads/2022/11/roteiro_do_azulejo_2017.pdf)); a measured house of 1889–92 in Rua Visconde de Bóbeda 106, Porto (tile not mentioned) ([Rego 2016, ISEP report](https://recipp.ipp.pt/bitstreams/2313d4db-5ba0-4a0d-b2c5-6d430120596f/download)).

# PT-3 — Lisbon azulejo-fronted apartment house (*gaioleiro*)

## F3 Building types
Four plan types: small front with one flat per floor; medium front with one flat; medium to large front with two flats; and the **corner block** with one or two flats per floor ([Simões et al. 2019](https://iris.unige.it/retrieve/e268c4cc-5ab7-a6b7-e053-3a05fe0adea1/Sim%c3%83%c2%b5es2019_Article_SeismicAssessmentOfNineteenthA.pdf)). Inference: a ready kit split into three fronts and one corner piece.

## F4 Silhouette and roof
- Five storeys as a rule, from four to six; pitched roof with ceramic tile behind a parapet ([Simões et al. 2019](https://iris.unige.it/retrieve/e268c4cc-5ab7-a6b7-e053-3a05fe0adea1/Sim%c3%83%c2%b5es2019_Article_SeismicAssessmentOfNineteenthA.pdf)). Round 1 had the parapet as unsourced; it is now sourced.
- Corner variant with a **large dome** on a semicircular corner body, neo-Baroque ornament, over a triangular plan: Avenida Almirante Reis 2 ([Pardal Monteiro: Hotel 1908](https://pardalmonteiro.com/en/portfolio_page/hotel1908-avenida-almirante-reis/)). The restoration recovered "worked zinc" on the building ([Pardal Monteiro: Hotel 1908](https://pardalmonteiro.com/en/portfolio_page/hotel1908-avenida-almirante-reis/)); that the dome itself is zinc is not stated. This is the nearest thing to the target scene's metal-roofed corner block in this file.

## F5 Façade
- Limestone, ceramic tile and steel balconies on street and rear fronts; the rear is plainer, mostly rendered and painted ([Simões et al. 2019](https://iris.unige.it/retrieve/e268c4cc-5ab7-a6b7-e053-3a05fe0adea1/Sim%c3%83%c2%b5es2019_Article_SeismicAssessmentOfNineteenthA.pdf)).
- Shops with large entrance doors at street level; piers were later cut out for shop windows ([Simões et al. 2019](https://iris.unige.it/retrieve/e268c4cc-5ab7-a6b7-e053-3a05fe0adea1/Sim%c3%83%c2%b5es2019_Article_SeismicAssessmentOfNineteenthA.pdf)).
- Art Nouveau version: many-coloured tile panels with peacocks and flowers, stone, sinuous forged iron ([Pardal Monteiro: Hotel 1908](https://pardalmonteiro.com/en/portfolio_page/hotel1908-avenida-almirante-reis/)).

## F6 Signature details
- Rear: steel and cast-iron balconies with stairs down to the yard ([Simões et al. 2019](https://iris.unige.it/retrieve/e268c4cc-5ab7-a6b7-e053-3a05fe0adea1/Sim%c3%83%c2%b5es2019_Article_SeismicAssessmentOfNineteenthA.pdf)). Inference: this is the iron frame behind the glazed *marquise*; no page read describes the glazing.
- Painted false architecture in tile, such as statue niches, on the front of Rua da Trindade 28–34 ([Edifício do Ferreira das Tabuletas](https://lifecooler.com/artigo/atividades/edifcio-do-ferreira-das-tabuletas/296499)).

## F8 Damaged and ruined
Layers, now sourced: rubble stone in lime mortar at front and back, **clay brick** party walls and inner walls, shallow brick relieving arches over every opening, timber joists 7 to 8 × 16 to 22 cm at 35 to 45 cm, partitions of brick or of upright boards with laths ([Simões et al. 2019](https://iris.unige.it/retrieve/e268c4cc-5ab7-a6b7-e053-3a05fe0adea1/Sim%c3%83%c2%b5es2019_Article_SeismicAssessmentOfNineteenthA.pdf)). Inference: a broken gable shows brick, a broken front shows stone with brick arches: two different ruin textures on one house.

## F10 Architects and builders
Arnaldo Redondo Adães Bermudes, Avenida Almirante Reis 2 ([Edifício na Avenida Almirante Reis 2](https://lifecooler.com/artigo/comer/edifcio-na-avenida-almirante-reis-2-2k/296311)). Luís Ferreira, "Ferreira das Tabuletas" (1807–1870), artistic director of the Viúva Lamego works ([Edifício do Ferreira das Tabuletas](https://lifecooler.com/artigo/atividades/edifcio-do-ferreira-das-tabuletas/296499)).

## Kit numbers

| Element | Figure | Source | Kit consequence |
|---|---|---|---|
| Storeys | five as a rule, four to six | [Simões et al. 2019](https://iris.unige.it/retrieve/e268c4cc-5ab7-a6b7-e053-3a05fe0adea1/Sim%c3%83%c2%b5es2019_Article_SeismicAssessmentOfNineteenthA.pdf) | Inference: with round 1's 3.60 m storey, 5 × 3.60 = 18 m to the eaves; five 350 cm storeys give 17.5 m, so the grid fits |
| Storeys, one case | seven floors, Rua Capitão Renato Baptista | [Pereira 2013, ISEL thesis](https://repositorio.ipl.pt/bitstreams/0680f9c8-556a-4dec-b11b-1c78e0c34f13/download) | Upper limit |
| Front wall | 0.60 to 0.90 m at ground, 5 to 10 cm less on each floor; 0.40 m on the top floor in the model | [Simões et al. 2019](https://iris.unige.it/retrieve/e268c4cc-5ab7-a6b7-e053-3a05fe0adea1/Sim%c3%83%c2%b5es2019_Article_SeismicAssessmentOfNineteenthA.pdf) | 40 cm is right at the top; deeper reveals at street level |
| Front wall, second source | up to 0.70 m at ground, 0.50 m at the top | [Pereira 2013, ISEL thesis](https://repositorio.ipl.pt/bitstreams/0680f9c8-556a-4dec-b11b-1c78e0c34f13/download) | Agrees |
| Party wall | brick, 0.20 to 0.50 m, same on all floors; second source 0.50 m at ground, 0.40 m at the top | [Simões et al. 2019](https://iris.unige.it/retrieve/e268c4cc-5ab7-a6b7-e053-3a05fe0adea1/Sim%c3%83%c2%b5es2019_Article_SeismicAssessmentOfNineteenthA.pdf); [Pereira 2013, ISEL thesis](https://repositorio.ipl.pt/bitstreams/0680f9c8-556a-4dec-b11b-1c78e0c34f13/download) | 40 cm fits |
| Parapet | 0.80 m high, 0.15 m thick (model) | [Simões et al. 2019](https://iris.unige.it/retrieve/e268c4cc-5ab7-a6b7-e053-3a05fe0adea1/Sim%c3%83%c2%b5es2019_Article_SeismicAssessmentOfNineteenthA.pdf) | One 80 cm parapet piece |
| Joists | 7 to 8 × 16 to 22 cm, at 35 to 45 cm; second source 20 to 40 cm | the same two sources | Ruin dressing |
| Inner cage wall / boards / brick partition | 0.16 m / under 0.10 m / 0.10 to 0.15 m | [Pereira 2013, ISEL thesis](https://repositorio.ipl.pt/bitstreams/0680f9c8-556a-4dec-b11b-1c78e0c34f13/download) | Thin inner walls in ruins |
| Front width, window size, axis | only round 1's prototype: 9.45 m front, inferred opening 1.1 × 2.2 m at 2.4 m | round 1 | Five axes in three bays (12 m) |
| Roof pitch, *marquise* depth, dome size | not documented online | — | — |

## Examples to use

| Example | Town | Why | Source | Commons category |
|---|---|---|---|---|
| Edifício do Ferreira das Tabuletas, Rua da Trindade 28–34 | Lisbon | 1865; front painted in tile with false niches by Luís Ferreira; listed (decree 95/78) | [Edifício do Ferreira das Tabuletas](https://lifecooler.com/artigo/atividades/edifcio-do-ferreira-das-tabuletas/296499) | Category:Casa do Ferreira das Tabuletas (guess) |
| Avenida Almirante Reis 2 (Hotel 1908) | Lisbon | Corner block with dome, peacock tile panels; Adães Bermudes, built 1905 by one page and from 1908 by the other; Prémio Valmor 1908; listed (decree 28/82); restored 2016–17 and later additions removed | [Edifício na Avenida Almirante Reis 2](https://lifecooler.com/artigo/comer/edifcio-na-avenida-almirante-reis-2-2k/296311); [Pardal Monteiro: Hotel 1908](https://pardalmonteiro.com/en/portfolio_page/hotel1908-avenida-almirante-reis/) | Category:Avenida Almirante Reis, 2 (Lisboa) (guess) |
| Viúva Lamego works, Largo do Intendente 25 (round 1) | Lisbon | 1865, whole front in tile; the same square as the block above, so two examples in one view | round 1 | Category:Fábrica de Cerâmica Viúva Lamego (guess) |

**Second town:** none sourced with a house number. The four plan types are described for Lisbon only, so this entry has all its examples in Lisbon; round 1's tiled front in Rua Gonçalo Velho, Olhão, has no number. Avenida da República 23 and 38, Lisbon, appeared in search titles but were not opened.

# PT-4 — Algarve flat-roof town (Olhão)

The **Olhão tour** is a published architecture walk with 25 addressed stops; stop 16 is a new build and stop 19 dates from the early 1950s, so neither is used here ([ArchiTour Algarve: Olhão cubist walk](https://stqry.app/projects/1674/tour/54898/preview)). Its figures come from owners and architects: treat each as single-building evidence.

## F2 Region and period
Addressed houses run from 1715 (documented) through the 19th century to 1920 and 1940 ([ArchiTour Algarve: Olhão cubist walk](https://stqry.app/projects/1674/tour/54898/preview)).

## F4 Silhouette and roof
- Many of the old houses have **two floors**, not one, with a set-back upper piece or look-out on the terrace ([ArchiTour Algarve: Olhão cubist walk](https://stqry.app/projects/1674/tour/54898/preview)). Round 1 said mostly one storey. Inference: use one floor for the fishermen's lanes and two floors for the merchants' streets, both with a stepped roof on top.
- Look-outs (*mirantes*) are named at Rua Teófilo Braga 38–42 and Rua dos Micanos 26, a roof observation deck at Rua de São Sebastião 31 ([ArchiTour Algarve: Olhão cubist walk](https://stqry.app/projects/1674/tour/54898/preview)).
- Fuseta: one floor, a flat terrace and often a *telhado de tesouro* ("treasure roof") over the front room ([Pacheco 2009, Fuseta](https://fenix.tecnico.ulisboa.pt/downloadFile/395139480735/a%20evolu%C3%A7ao%20urbana%20e%20arquitectonica%20da%20fuseta%20Resumo%20PT%20ING.pdf)). Inference: a second roofline for the same kit, small pyramid roof in front, terrace behind. The spelling varies between *tesouro* and *tesoura* in the sources (check).
- Some Algarve roofs are scissor roofs (*de tesoura*) instead ([UBI thesis 2018 on Algarve and Olhão houses](https://ubibliorum.ubi.pt/bitstreams/a3d31dc6-e3b1-4417-9ac9-ab2a1c9a8519/download)).

## F5 Façade
- White lime render as the rule; dark-blue timber doors at Rua de São Sebastião 31; white with decorative parapets at Rua das Lavadeiras 46–50; an iron balcony at Rua Teófilo Braga 19–23 ([ArchiTour Algarve: Olhão cubist walk](https://stqry.app/projects/1674/tour/54898/preview)).
- **Palette, now sourced for the region:** older houses sometimes had coloured limewash in ochre, blue, brown and terracotta red ([UBI thesis 2018 on Algarve and Olhão houses](https://ubibliorum.ubi.pt/bitstreams/a3d31dc6-e3b1-4417-9ac9-ab2a1c9a8519/download)). Round 1's inferred ochre, blue and oxide red stand; add brown #7A5638 (inference, screen value).
- Limestone mainly for door and window surrounds ([UBI thesis 2018 on Algarve and Olhão houses](https://ubibliorum.ubi.pt/bitstreams/a3d31dc6-e3b1-4417-9ac9-ab2a1c9a8519/download)).

## F8 Damaged and ruined
- Walls in the region are mostly rammed earth (*taipa*) or adobe on a stone footing, rendered and limewashed; brick and stone less often ([UBI thesis 2018 on Algarve and Olhão houses](https://ubibliorum.ubi.pt/bitstreams/a3d31dc6-e3b1-4417-9ac9-ab2a1c9a8519/download)). Inference: ruins melt into rounded ochre-brown stumps on a stone base; Olhão's own walls are stone at the base in round 1.
- A real fire case: the corner house of the late 19th century at Rua Doutor António Baptista Delgado 45 ([ArchiTour Algarve: Olhão cubist walk](https://stqry.app/projects/1674/tour/54898/preview)).
- The terrace can rest on barrel or sail vaults ([Pacheco 2009, Fuseta](https://fenix.tecnico.ulisboa.pt/downloadFile/395139480735/a%20evolu%C3%A7ao%20urbana%20e%20arquitectonica%20da%20fuseta%20Resumo%20PT%20ING.pdf)). Vaulted ceilings are recorded at Rua Gaibéu 34–38, Largo São João de Deus 4–8 and Largo da Fábrica Velha ([ArchiTour Algarve: Olhão cubist walk](https://stqry.app/projects/1674/tour/54898/preview)). Inference: in a ruin the vaulted rooms survive while the beamed terrace falls.
- What today is new: roof pools, pergolas and extra upper floors at many stops; leave them out ([ArchiTour Algarve: Olhão cubist walk](https://stqry.app/projects/1674/tour/54898/preview)).

## Kit numbers

| Element | Figure | Source | Kit consequence |
|---|---|---|---|
| Ceiling height, early 19th-century house, Largo São João de Deus 4–8 | 3.10 m | [ArchiTour Algarve: Olhão cubist walk](https://stqry.app/projects/1674/tour/54898/preview) | Inference: about 3.4 to 3.5 m with the terrace build-up, so 350 cm fits |
| Wall, Rua Teófilo Braga 38–42 | 1.60 m (doubtful, check; perhaps 0.60 m or a double wall) | same | Do not build from this figure |
| Plot, Rua de São Sebastião 31 | 90 m² | same | Inference: 5.5 × 16.5 m (round 1's average plot) = 91 m², so one real plot is consistent with the average; its width is not given |
| Front | Inference: 5.5 m, about 1.4 bays | round 1 plus the row above | A 550 cm front piece, or one bay and a 150 cm filler |
| Total height, one floor and parapet | Inference: 3.5 + 1.0 (round 1's parapet) = 4.5 m; two floors 8 m | from the rows above | One or two 350 cm storeys plus a 100 cm parapet |
| Wall thickness, door, window, look-out size | not documented online in the pages read | — | — |

## Examples to use

| Example | Town | Why | Source | Commons category |
|---|---|---|---|---|
| Casa Pires, Rua Teófilo Braga 19–23 | Olhão | Documented from 1715, renovated 1848 and 2020; two old floors with shop below; the upper structure is new | [ArchiTour Algarve: Olhão cubist walk](https://stqry.app/projects/1674/tour/54898/preview) | Category:Rua Teófilo Braga (Olhão) (guess) |
| Rua dos Micanos 26 | Olhão | Ground floor, look-out level, flat roof used as terrace: the textbook stack | same | Category:Olhão (guess) |
| Casa Artística, Rua das Lavadeiras 46–50 | Olhão | Two floors, white render, decorative parapets; restored | same | Category:Buildings in Olhão (guess) |
| Rua Serpa Pinto 18 (round 1) | Olhão | Measured case-study house in the old centre | round 1 | Category:Olhão (guess) |

**Second town: Fuseta**, as a street, not a house. Stone houses replaced fishermen's huts there in the 19th century and the first half of the 20th; the surveyed houses are single-storey, with terraces on barrel or sail vaults and often a *telhado de tesouro* over the front room; main streets are Rua da Liberdade, Rua Dr. Teófilo Braga (once Rua dos Mestres) and Largo da República ([Pacheco 2009, Fuseta](https://fenix.tecnico.ulisboa.pt/downloadFile/395139480735/a%20evolu%C3%A7ao%20urbana%20e%20arquitectonica%20da%20fuseta%20Resumo%20PT%20ING.pdf)). No house numbers. Nothing with an address was found for Faro or Tavira.

# Verdicts

- **PT-1 stay.** Best-documented of the four; door and window sizes are now sourced.
- **PT-2 stay.** Real beyond Porto: Viana do Castelo has the same tiled fronts. One front piece of 600 cm, four storeys.
- **PT-3 stay**, but only Lisbon is documented. It differs from PT-2 in width (about 9.5 m against 5 to 6 m), five storeys against four, parapet, and the domed corner block.
- **PT-4 stay.** One and two floors, not only one. Fuseta is the second town, without house numbers.

## NOT FOUND ONLINE — LOOK UP YOURSELF

1. **Roof pitch and dormer size, PT-1 to PT-3.** Not in any page read. Mascarenhas's *Sistemas de Construção* drawings; Lisbon's *Cartulário Pombalino*.
2. **PT-1 window axis measured on a real front.** Only the arithmetic of 2.67 m; the drawings in Penn, Wild and Mascarenhas 1996 (figures 6a and 6b) would settle it.
3. **PT-2 window sizes and skylight diameter.** Joaquim Teixeira's Porto thesis (repositorio-aberto.up.pt did not open here).
4. **PT-3 front width, window size, *marquise* depth, and prize-winning blocks with addresses.** Simões et al. 2019, figure 4b, has the plan with sizes; the Prémio Valmor list on timeout.pt was refused three times for lack of budget and is worth one more try.
5. **PT-3 in a second town with a house number.** Setúbal, Almada and Santarém gave no usable result.
6. **PT-4 wall thickness, door, window and look-out sizes.** The floor plans of Casa Saudade, Casa Xadrez and Casa Mirante are in the 2018 UBI thesis (figures 124 to 132), which the tool cannot show; sapientia.ualg.pt was refused twice for lack of budget.
7. **PT-4 houses with numbers in Fuseta, Faro and Tavira.**
8. **SIPA sheets for every example:** search by building name on monumentos.gov.pt in a normal browser.
9. **Street furniture of the 1930s in Lisbon, Porto and Olhão:** nothing beyond round 1.

## COMMONS CANDIDATES (not opened)

No opened page named a category, so all are guesses.

PT-1 | Rua da Conceição 75, Lisbon | Category:Rua da Conceição (Lisboa) (guess)
PT-1 | Rua do Ouro 60, Lisbon | Category:Rua Áurea (Lisboa) (guess)
PT-1 | Rua de São Nicolau 110, Lisbon | Category:Rua de São Nicolau (Lisboa) (guess)
PT-1 | Praça Marquês de Pombal, Vila Real de Santo António | Category:Praça Marquês de Pombal (Vila Real de Santo António) (guess)
PT-2 | Rua Alexandre Herculano 169, Porto | Category:Rua de Alexandre Herculano (Porto) (guess)
PT-2 | Rua das Fontainhas 191, Porto | Category:Rua das Fontainhas (Porto) (guess)
PT-2 | Rua Manuel Espregueira 190, Viana do Castelo | Category:Rua Manuel Espregueira (Viana do Castelo) (guess)
PT-2 | Rua do Almada 255, Porto | Category:Rua do Almada (Porto) (guess)
PT-3 | Rua da Trindade 28–34, Lisbon | Category:Casa do Ferreira das Tabuletas (guess)
PT-3 | Avenida Almirante Reis 2, Lisbon | Category:Avenida Almirante Reis, 2 (Lisboa) (guess)
PT-3 | Largo do Intendente 25, Lisbon | Category:Fábrica de Cerâmica Viúva Lamego (guess)
PT-4 | Rua Teófilo Braga 19–23, Olhão | Category:Rua Teófilo Braga (Olhão) (guess)
PT-4 | Rua dos Micanos 26, Olhão | Category:Olhão (guess)
PT-4 | Rua das Lavadeiras 46–50, Olhão | Category:Buildings in Olhão (guess)
PT-4 | Rua Serpa Pinto 18, Olhão | Category:Olhão (guess)
PT-4 | Fuseta | Category:Fuseta (guess)

## LINK LOG — OPENED

- https://fenix.tecnico.ulisboa.pt/downloadFile/1689244997258352/TESE%20-%20Jose%20Miguel%20Cruz.pdf | J. M. Cruz, Pombaline building thesis (first 100,000 characters): ceiling heights, storeys
- https://www.iitk.ac.in/nicee/wcee/article/WCEE2012_2854.pdf | Pombaline building model: 18 m front only; not cited
- https://world-housing.net/wp-content/uploads/2024/09/record_92.pdf | storey height, plan size, walls, openings, roof
- https://fenix.tecnico.ulisboa.pt/downloadFile/1126295043835732/Tesi%20RP.pdf | block in Vila Real de Santo António (read in two parts): height, walls, blocks, streets, alterations
- https://www.arct.cam.ac.uk/system/files/documents/chs-vol.11-pp.3-to-17.pdf | Penn, Wild and Mascarenhas 1996 (read twice): palm, doors, windows, contracts of 1760 and 1776, three measured houses
- https://recipp.ipp.pt/bitstreams/2313d4db-5ba0-4a0d-b2c5-6d430120596f/download | C. Ramalho Rego 2016: plot, party wall, house of 1889–92
- https://informesdelaconstruccion.revistas.csic.es/index.php/informesdelaconstruccion/article/download/3489/3928?inline=1 | Porto infiltration tests: volumes, areas, window areas
- https://comum.rcaap.pt/bitstreams/f09456ed-b2bb-4938-8b08-c1942cde55bc/download | 35 sheets of tiled fronts in Porto (read twice): address, height, storeys, colour, factory, damage
- https://www.cm-viana-castelo.pt/wp-content/uploads/2022/11/roteiro_do_azulejo_2017.pdf | tiled fronts of Viana do Castelo with addresses and dates
- https://comum.rcaap.pt/bitstreams/7fe16403-4ce0-4985-bb57-47a0377e9b7d/download | P. Osório 2020: front width, windows, walls, skylight
- https://iris.unige.it/retrieve/e268c4cc-5ab7-a6b7-e053-3a05fe0adea1/Sim%c3%83%c2%b5es2019_Article_SeismicAssessmentOfNineteenthA.pdf | Simões et al. 2019: *gaioleiro* types, storeys, walls, parapet, joists
- https://lifecooler.com/artigo/comer/edifcio-na-avenida-almirante-reis-2-2k/296311 | address, architect, prize, listing
- https://pardalmonteiro.com/en/portfolio_page/hotel1908-avenida-almirante-reis/ | dome, tile, iron, restoration
- https://lifecooler.com/artigo/atividades/edifcio-do-ferreira-das-tabuletas/296499 | address, 1865, painter, listing
- https://repositorio.ipl.pt/bitstreams/0680f9c8-556a-4dec-b11b-1c78e0c34f13/download | C. Pereira 2013, ISEL (read in two parts): walls, joists, storeys
- https://ubibliorum.ubi.pt/bitstreams/a3d31dc6-e3b1-4417-9ac9-ab2a1c9a8519/download | UBI thesis, October 2018, author not given by the summary (read in two parts): walls, limewash colours, roofs
- https://stqry.app/projects/1674/tour/54898/preview | Olhão architecture walk: 25 addressed stops
- https://fenix.tecnico.ulisboa.pt/downloadFile/395139480735/a%20evolu%C3%A7ao%20urbana%20e%20arquitectonica%20da%20fuseta%20Resumo%20PT%20ING.pdf | M. Pacheco 2009, summary: Fuseta houses, vaults, streets

## LINK LOG — NOT OPENED

- http://www.monumentos.gov.pt/Site/APP_PagesUser/SIPA.aspx?id=5966 | tried, robots file unreachable; the number was a guess for the Baixa
- https://diariodarepublica.pt/dr/detalhe/portaria/740-dv-2012-2213954 | tried, empty page that needs JavaScript
- https://repositorio-aberto.up.pt/bitstream/10216/76978/2/33062.pdf | tried, client error; Porto houses
- https://fenix.tecnico.ulisboa.pt/downloadFile/281870113705624/Documento%20Final%20Teresa%20Castel-Branco.pdf | tried, client error; Lisbon apartment houses
- https://scholar.tecnico.ulisboa.pt/api/records/BPr2ciX3noZm5TMhHsQSzrySghFwh8cJPDKP/file/b87991f1ae3d109334c83d8d3a0155d061aed59e0dc5ee0d6d21564edfd751ca.pdf | tried, client error
- https://comum.rcaap.pt/bitstreams/a12a46b0-238c-4be5-b47c-74d077ff2852/download | tried, bot-check page only
- https://www.timeout.pt/lisboa/pt/atraccoes/premio-valmor-siga-o-roteiro-dos-edificios-distinguidos-em-lisboa | three tries, refused for lack of shared budget; Prémio Valmor list
- https://sapientia.ualg.pt/bitstreams/a04fa2d9-b130-479e-9e74-e7dce6f867d4/download | two tries, refused for lack of shared budget; Algarve houses
- https://core.ac.uk/download/385856374.pdf | asked for the text past round 1's reading; the tool's copy ends at 120,000 characters
- https://pocketsights.stqry.com/tour/54898/preview | redirects to the stqry.app page above
- https://lifecooler.com/artigo/atividades/edifcio-na-avenida-da-repblica-23/296444 | seen in search; Avenida da República 23, Lisbon
- https://lifecooler.com/artigo/comer/edifcio-na-avenida-da-repblica-38-38a/296343 | seen in search; Avenida da República 38, Lisbon
- https://lifecooler.com/artigo/comer/casa-ventura-terra/296324 | seen in search; Casa Ventura Terra, Lisbon
- https://recrutamento.cm-lisboa.pt/cmlisboa-wirerecruit/uploads/writer_file/document/259/anexo_iii_regulamento_do_pdml.pdf | seen in search; Lisbon's municipal heritage list
- https://accessibleportugal.com/wp-content/uploads/2021/02/brochura-ovar-web.pdf | seen in search; Ovar tiled fronts
- https://impactum-journals.uc.pt/kairos/article/download/9473/7077/38534 | seen in search; Algarve houses
- https://www.ccdr-alg.pt/site/sites/default/files/publicacoes/aa_livro.pdf | seen in search; Algarve architecture
