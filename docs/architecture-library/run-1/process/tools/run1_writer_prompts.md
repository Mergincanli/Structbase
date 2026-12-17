# Run 1 chapter-writer prompts (seven writers, launched together after round 2)

Send one `general-purpose` agent per block below, all in one message so they run in parallel, with effort max and no `model` override (every agent inherits the session's model; never Fable). Writers need no web access. `{SKILL_DIR}` is the deep-research skill's base directory: `/root/.claude/skills/synced/b7ff02f3-e523-46b0-b9cc-a0eb77838a8d_eda0b7a3-d7b4-40c5-8625-d985b230c565/deep-research`.

Before launching: check that the round-2 files exist in the notes folder, that `commons_verified.md` has the round-2 additions, and apply any swap Musti asked for to both `run1_style_list.md` and these prompts.

## Common text (paste at the top of every prompt, then the writer's own block)

Read the notes in /home/claude/research_notes/North Sea and West building styles/ and synthesize one chapter of a research report. The full report answers: "What are the most distinctive real building styles of the Netherlands, Belgium, Luxembourg, France and Denmark (mainly 1500 to 1939, emphasising 1850 to 1930 and especially 1870 to 1939), and the styles they share with neighbouring countries, described visually and against a 400 × 350 cm modular kit grid, so that a game designer can draw them and build them as kits?"

Earlier research in this conversation to build on: none

**As a first step, you must read {SKILL_DIR}/references/report-writer.md for instructions on how to write your research report.** Then read /home/claude/tools/run1_writer_brief.md in full (the reader's binding rules, how the notes work, the strict 14-field template that a script parses, the link placeholders and the link check) and /mnt/project-files/research/run-1/run1_style_list.md (the fixed list, with each code's round-1 source code). Where they differ from report-writer.md on structure, the brief and this message win.

Use only URLs from "LINK LOG — OPENED" sections of the notes folder (this includes `commons_verified.md` and `run4_opened_links.md`). Never use a URL from a "NOT OPENED" section, never build or repair a URL, never cite from memory. Write Google links only as `{{MAPS: …}}` and `{{IMAGES: …}}` placeholders. Do not edit the notes and do not create files outside your chapter path and /tmp.

Work one entry at a time and append to your chapter file as you go. Before you finish, run the link check from the brief on your file until it reports "0 not in any opened log", check the structure, then report back in under 250 words as the brief says.

## Writer 1: Netherlands

Save your chapter to this exact path: /home/claude/reports/run1_parts/10_netherlands.md
Chapter heading: `## Netherlands`
Entries, in this order: NL-1, NL-2, NL-3, NL-4, NL-5, NL-6, NL-7, NL-8.
Considered and not given a slot: Dudok's brick cubism (NL-08), Dutch Classicism, Cuypers Neo-Gothic, the stolp farmhouse, Marken pile houses, Thorn's white village, the brick water tower, the Westergasfabriek gasworks, the Tilburg wool mills.
Notes: `netherlands.md`, `netherlands_r2.md`; `industrial.md` and `industrial_r2.md` for NL-8 and the industrial "considered" items; `commons_verified.md` (Netherlands section).

## Writer 2: Belgium

Save your chapter to this exact path: /home/claude/reports/run1_parts/11_belgium.md
Chapter heading: `## Belgium`
Entries, in this order: BE-1, BE-2, BE-3, BE-4, BE-5, BE-6, BE-7, BE-8.
Considered and not given a slot: the Condroz courtyard farm, Leopoldian Beaux-Arts, the Logis-Floréal garden city, the Ghent textile mills, the Kempen long-front farm, the Eifel-Venn farm. (The De Haan Concessie belongs inside BE-6.)
Notes: `belgium_luxembourg.md`, `belgium_luxembourg_r2.md`; `industrial.md` and `industrial_r2.md` for BE-8 and the Ghent mills; `commons_verified.md` (Belgium section). BE-4 needs a taller storey variant: give the sourced ceiling heights and the estimate.

## Writer 3: France

Save your chapter to this exact path: /home/claude/reports/run1_parts/13_france.md
Chapter heading: `## France`
Entries, in this order: FR-1, FR-2, FR-3, FR-4, FR-5, FR-6, FR-7, FR-8.
Considered and not given a slot (one compact paragraph each, about 80 to 120 words): Paris brick HBM blocks, Troyes timber frame, Picardy brick and chalk, Mers-les-Bains seaside villas, Toulouse brick, Loire tufa, Périgord lauze roofs, Breton granite, the Lyon canut workshop house, the Bordeaux échoppe, Côte Fleurie villas, the cast-iron market hall, the Menier chocolate works at Noisiel, the Kembs hydro station, the Jura farm, Piedmontese arcades (Chambéry), Catalan Roussillon, Pyrenean stone.
Notes: `france_north_east.md`, `france_north_east_r2.md`, `france_west_south.md`, `france_west_south_r2.md`; `industrial.md` and `industrial_r2.md` for FR-8 and the industrial "considered" items; `commons_verified.md` (France section). FR-4 and FR-8 need taller storey variants if the sources support them.

## Writer 4: Denmark

Save your chapter to this exact path: /home/claude/reports/run1_parts/14_denmark.md
Chapter heading: `## Denmark`
Entries, in this order: DK-1, DK-2, DK-3, DK-4, DK-5, DK-6, DK-7, DK-8.
Considered and not given a slot: Bedre Byggeskik houses, the Kartoffelrækkerne terraces, Frederiksstaden Rococo, the cooperative dairy, the Tange hydro station, the Bornholm round church, the Tønder gable house, North Schleswig Wilhelmine brick.
Notes: `denmark.md`, `denmark_r2.md`; `industrial.md` and `industrial_r2.md` for DK-8, the dairy and Tange; `commons_verified.md` (Denmark section). Say in DK-1 that Børsen burned in April 2024.

## Writer 5: Luxembourg, and shared styles of the Low Countries and Germany

Save two files:
1. /home/claude/reports/run1_parts/12_luxembourg.md with chapter heading `## Luxembourg`: entries LU-1, LU-2, LU-3; considered: the Moselle wine village; then "Not documented online: Luxembourg".
2. /home/claude/reports/run1_parts/20_shared_low_countries_germany.md with chapter heading `## Shared styles: the Low Countries and Germany`: **Netherlands and Belgium** NLBE-1; **Netherlands and Germany** NLDE-1, NLDE-2, NLDE-3; **Belgium and Luxembourg** BELU-1; **Luxembourg and Germany** LUDE-1. No "Considered" section; end with "Not documented online: the Low Countries and Germany".
Notes: `belgium_luxembourg.md`, `belgium_luxembourg_r2.md`, `netherlands.md`, `netherlands_r2.md`; `industrial.md` and `industrial_r2.md` for LU-3 and NLDE-3; `commons_verified.md`. For BELU-1 you may also read Run 4's Ardennes notes, `/mnt/project-files/research/run-4/notes/ardennes_belgium_luxembourg.md`, citing only URLs from its OPENED log.

## Writer 6: shared styles of France's northern and eastern borders

Save your chapter to this exact path: /home/claude/reports/run1_parts/21_shared_france_north_east.md
Chapter heading: `## Shared styles: France's northern and eastern borders`
Entries, in this order: **Belgium and France** BEFR-1, BEFR-2; **Luxembourg and France** LUFR-1; **France and Germany** FRDE-1, FRDE-2, FRDE-3. No "Considered" section; end with "Not documented online: France's northern and eastern borders".
Notes: `france_north_east.md`, `france_north_east_r2.md`, `belgium_luxembourg.md`, `belgium_luxembourg_r2.md`; `industrial.md` and `industrial_r2.md` for BEFR-2 and LUFR-1; `commons_verified.md`. You may also read Run 4's notes `/mnt/project-files/research/run-4/notes/picardy_nord_pas_de_calais.md` (its "NOT KEPT" section on the coal-basin mining town, for BEFR-2) and `/mnt/project-files/research/run-4/notes/alsace_lorraine.md` (for FRDE-1 and FRDE-3), citing only URLs from their OPENED logs.

## Writer 7: shared styles of France's Alpine and southern borders and of Denmark and Germany, plus the local spotlights

Save two files:
1. /home/claude/reports/run1_parts/22_shared_south_and_north.md with chapter heading `## Shared styles: the Alps, the Riviera, the Basque coast and the Danish border`: **France and Switzerland** FRCH-1; **France and Italy** FRIT-1; **France and Spain** FRES-1; **France and Monaco** FRMC-1; **Denmark and Germany** DKDE-1, DKDE-2. No "Considered" section; end with "Not documented online: the Alps, the Riviera, the Basque coast and the Danish border".
2. /home/claude/reports/run1_parts/30_spotlights.md with chapter heading `## Local spotlights`: SP-1, SP-2, SP-3, SP-4, each with all 14 fields kept short (300 to 500 words). End with "Not documented online: local spotlights".
Notes: `france_west_south.md`, `france_west_south_r2.md`, `denmark.md`, `denmark_r2.md`, `netherlands.md` and `netherlands_r2.md` (DKDE-2 includes the IJssel towns); `industrial.md` and `industrial_r2.md` for SP-1; `commons_verified.md`. For SP-3 follow the style list and round 2: if round 2 found Villeurbanne's Gratte-Ciel to be stepped Art Deco, write it; if round 2 says it reads as white-box modernism, write the Marken pile houses instead and say why.

## Added at launch (17 Dec 2026, about 20:55 UTC)

Appended to the common text of every writer:

Saving (Musti asked that no work gets lost): after you finish each entry, copy your chapter file to the project folder with `cp "<your chapter path>" /mnt/project-files/research/run-1/parts/`, so the saved copy is never more than about 20 minutes old. That folder is a network mount: copy only your own chapter files there, never search or list the whole of /mnt/project-files, and after your final copy wait about ten seconds and check with `cmp` that the copy matches.

Commons links: `commons_verified.md` has the round-1 sections and a "Round 2 additions" part; round-2 rows sit under the country where they were checked, so search the whole file for your codes (for example `grep -n "BEFR-"`). Respect its "do not use" lists: never use File:Antwerp V-2.jpg, Category:Solgården, Category:Rawe (Nordhorn) or Category:Laforêt. Describe each Commons link only by its caption or category name, because nobody has looked at the pictures.

Writer 7 only: SP-3 stays Villeurbanne. Round 2 found the Gratte-Ciel stepped Art Deco (stepped towers and an Art Deco town hall; the housing blocks are pale and plain but stepped, not white-box modernism). Write it with that caveat.
