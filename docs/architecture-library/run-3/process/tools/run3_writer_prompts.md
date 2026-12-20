# Run 3 chapter-writer prompts (eight writers, launched together after round 2)

Send one `general-purpose` agent per block below, all in one message so they run in parallel, foreground, with model opus and effort max (Musti asked for every agent on Opus 5.5 at max effort). Writers need no web access. `{SKILL_DIR}` is the deep-research skill's base directory: `/root/.claude/skills/synced/85fd2a1b-fef3-443e-aa97-6222941807cb_452a534d-4af7-4e20-a07b-9e7827879a96/deep-research`.

Before launching: check that the nine round-2 files and `commons_verified.md` exist in the local notes folder, that `/home/claude/tools/` holds `run3_writer_brief.md` and `check_links.py`, and that `/home/claude/reports/run3_parts/` exists.

## Common text (paste at the top of every prompt, then the writer's own block)

Read the notes in /home/claude/research_notes/Run 3 Central and Eastern Europe/ and synthesize one chapter of a research report. The full report answers: "What are the most distinctive real building styles of Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia and Latvia (mainly 1500 to 1939, emphasising 1870 to 1939 expressive, civic, interwar and industrial architecture), as they looked in the 1940s, and the styles these countries share with each other, described visually and against a 400 × 350 cm modular kit grid, so that a game designer can draw them and build them as kits?"

Earlier research in this conversation to build on: Runs 1, 2 and 4 of the same library, published in /home/claude/Structbase/docs/architecture-library/run-1/, run-2/ and run-4/. Do not repeat their entries; point to them in plain words as the brief says.

**As a first step, you must read {SKILL_DIR}/references/report-writer.md for instructions on how to write your research report.** Then read /home/claude/tools/run3_writer_brief.md in full (the reader's binding rules, how the notes work, the strict 14-field template that a script parses, the link placeholders and the link check) and /mnt/project-files/structbase/research/run-3/run3_style_list.md (the fixed list as updated after round 2, with each code's round-1 source code, and the "considered" lists). Where they differ from report-writer.md on structure, the brief and this message win.

Use only URLs from "LINK LOG — OPENED" sections of the notes folder (this includes `commons_verified.md` and `prior_opened_links.md`). Never use a URL from a "NOT OPENED" section, never build or repair a URL, never cite from memory. Write Google links only as `{{MAPS: …}}` and `{{IMAGES: …}}` placeholders. Do not edit the notes and do not create files outside your chapter path and /tmp.

Work one entry at a time and append to your chapter file as you go. Saving (Musti asked that no work gets lost): after you finish each entry, copy your chapter file to the project folder with `cp "<your chapter path>" /mnt/project-files/structbase/research/run-3/parts/`, so the saved copy is never more than about 20 minutes old. That folder is a network mount: copy only your own chapter files there, never search or list the whole of /mnt/project-files, and after your final copy wait about ten seconds and check with `cmp` that the copy matches.

Commons links: `commons_verified.md` holds only Commons category titles found by an API title search; file counts, parent categories and photo dates were not read, and Latvia, the shared styles and the spotlights were not searched at all (the browser went offline). So write each Commons line as `  - Commons: [Commons: <category title>](<URL from commons_verified.md>) (category found by title search; pick photographs from before 1945)`, use only lines listed there for that building or entry, respect its "Do not use" list, and where it has nothing write `  - Commons: none verified. Look up yourself: search Wikimedia Commons for "<name>".` Never describe what a picture shows.

Settled in round 2 (use these; where round 1 differs, say so in one sentence with both sources): PL-1 and SK-1 are two archetypes, not one shared style, and may share one crown kit piece with a Polish and a Spiš skin; Zamość's Armenian houses had no parapets in 1940 (removed in 1850–87, not rebuilt in Zaremba's restoration of 1937–38; today's date from 1979–89); CZ-7 (the Czech sugar refinery) left the list and goes in Czechia's considered list; there is no LV-5 (Riga's 1930s civic style goes in Latvia's considered list, pointing to PL-7); HUHR-1's Zagreb and Rijeka fronts are rendered with stucco ornament, while Karlovac and Osijek are brick; HU-5, HU-7 and HR-3 stay; SK-2 stays at low confidence. Read the opening verdicts and conflicts of your round-2 files first, as the brief says.

Before you finish, run the link check from the brief on your file (each file, if you write two) until it reports "0 not in any opened log", check the structure, then report back in under 250 words as the brief says.

## Writer 1: Poland

Save your chapter to this exact path: /home/claude/reports/run3_parts/10_poland.md
Chapter heading: `## Poland`
Entries, in this order: PL-1, PL-2, PL-3, PL-4, PL-5, PL-6, PL-7, PL-8.
Considered and not given a slot (one compact paragraph each, about 60 to 100 words, from the style list's Poland line): the Łódź–Żyrardów textile company town (could be swapped in), Gdynia's maritime modernism and Warsaw Neoclassicism (not researched), Warsaw's 1870–1914 apartment houses (AT-1 and DE-4 look-alikes), Toruń's Gothic houses (Run 1's DKDE-2), Poznań's Imperial District (Run 1's FRDE-2 and Run 2's DEPL-1), Warsaw Baroque (Run 2's DE-3), Sopot (Run 2's DEPL-2), and the wooden Gothic churches of Lesser Poland (a building type).
Notes: `poland.md`, `poland_north_r2.md`, `renaissance_towns_r2.md` (PL-1 and the attic verdict), `carpathian_r2.md` (PL-5, PL-6), `industrial_north.md` (IN-PL-1 for PL-8, IN-PL-2 for the Łódź paragraph), `commons_verified.md` (Poland section). PL-2 is Danzig as it stood before March 1945 (a Free City until 1939): use the period names with today's in brackets where the notes give them, and point to LV-1 for Riga's Hanseatic houses. PL-1 points to SK-1. PL-7 may say in one line that Riga's 1930s civic buildings are the same kit in another stone (see Latvia's considered list).

## Writer 2: Czechia

Save your chapter to this exact path: /home/claude/reports/run3_parts/11_czechia.md
Chapter heading: `## Czechia`
Entries, in this order: CZ-1, CZ-2, CZ-3, CZ-4, CZ-5, CZ-6.
Considered and not given a slot: the Czech sugar refinery (CZ-7 until round 2: give its sourced chimney figures and surviving refineries, and say why it left the list), Czech Neo-Renaissance painted fronts (AT-1's block with CZ-1's sgraffito skin), Gočár's interwar Hradec Králové (a cousin of DE-5 and NL-6), Santini's Baroque Gothic (spotlight candidate), the Slovácko painted house and the Wallachian log house (not researched), the Ostrava–Vítkovice coal and iron district (pitheads as DE-8, furnaces as LUFR-1), and Brno and Prague functionalism (white-box).
Notes: `czechia.md`, `prague_r2.md` (CZ-2, CZ-4, CZ-5, CZ-6), `renaissance_towns_r2.md` (CZ-1), `czech_slovak_r2.md` (CZ-3 and the sugar refinery), `industrial_north.md` (IN-CZ-1 for the refinery paragraph), `commons_verified.md` (Czechia section). Use the 1886 Prague building code figures from `prague_r2.md` in field 7 of the Prague entries. Moravian and Silesian towns keep their Czech names, with the German names used in the 1930s in brackets only where the notes give them.

## Writer 3: Slovakia, plus the local spotlights

Save two files:
1. /home/claude/reports/run3_parts/12_slovakia.md with chapter heading `## Slovakia`: SK-1, SK-2, SK-3, SK-4. Considered and not given a slot: the High Tatra resort (a variant of Run 2's AT-5 unless a distinct look is documented), Košice's main street (thin), the articular churches (a building type), Bratislava's interwar housing (white-box), Bratislava's Winter Port Warehouse No. 7 (spotlight candidate, rebuilt 1947–48), the Danube ship mill (only reconstructions stand). End with "Not documented online: Slovakia".
2. /home/claude/reports/run3_parts/30_spotlights.md with chapter heading `## Local spotlights`: SP-1 Wrocław's Centennial Hall, SP-2 Prague's Industrial Palace as it stood before its 2008 fire, SP-3 Riga Central Market, SP-4 the Lemko wooden church, each with all 14 fields kept short (300 to 500 words). End with "Not documented online: local spotlights".
Notes: `slovakia.md`, `renaissance_towns_r2.md` (SK-1, SK-2), `carpathian_r2.md` (SK-3, SP-4), `czech_slovak_r2.md` (SK-4), `industrial_south.md` (IS-SK-1, and IS-SK-S1 and IS-SKHU-S1 for the considered paragraphs), `poland.md` and `poland_north_r2.md` (SP-1), `industrial_north.md` and `prague_r2.md` (SP-2), `industrial_north.md` and `latvia_r2.md` (SP-3), `cross_pairs.md` and `carpathian_r2.md` (SP-4), `commons_verified.md` (Slovakia section; the spotlights were not searched). SK-1 points to PL-1. Southern Slovakia was under Hungary in 1938–45: say so where it touches an example. SP-1 is Breslau's Jahrhunderthalle, German until 1945: give the span conflict (65 m against 69 m) with both sources.

## Writer 4: Hungary

Save your chapter to this exact path: /home/claude/reports/run3_parts/13_hungary.md
Chapter heading: `## Hungary`
Entries, in this order: HU-1, HU-2, HU-3, HU-4, HU-5, HU-6, HU-7.
Considered and not given a slot: the Baroque market town (Győr, Eger; thin), Budapest's 1930s apartment houses (borderline white-box), the *kúria* (not researched), Budapest's thermal baths (spotlight candidate, barely researched), Buda Castle Hill's Zsolnay-roofed historicism (a set of monuments), and the Óbuda gasworks and the steam mills (not researched).
Notes: `hungary.md`, `hungary_r2.md` (HU-1 to HU-5), `industrial_south.md` and `industrial_south_r2.md` (HU-6, HU-7), `commons_verified.md` (Hungary section). HU-3 includes the Blue Church in Bratislava as a cross-border example. HU-1 needs a taller storey variant only if the notes give a figure; otherwise say the storey heights are not documented online and where to look. The siege of Budapest (1944–45) belongs in field 8 with the sourced figures, giving both where the notes conflict.

## Writer 5: Slovenia and Croatia

Save two files:
1. /home/claude/reports/run3_parts/14_slovenia.md with chapter heading `## Slovenia`: SI-1, SI-2. The chapter's opening paragraph says that Slovenia's coast and Karst are in the shared SI–HR entries (SIHR-1 to SIHR-3) and that its Secession is in Run 2's AT-2. Considered and not given a slot: Vurnik's Cooperative Bank (spotlight candidate), the Nebotičnik (borderline), the Idrija miner's house (one source), the Baroque towns (not researched), the Zasavje coal valley and the Fala power station (no description found), the Solkan bridge (Run 1's LU-3). End with "Not documented online: Slovenia".
2. /home/claude/reports/run3_parts/15_croatia.md with chapter heading `## Croatia`: HR-1, HR-2, HR-3. The opening paragraph says that Croatia's coast, Istria and Dalmatia are in the shared SI–HR entries, and that Zagreb's Lower Town is the type of Run 2's AT-1. Considered and not given a slot: Raša (borderline white-box), Zagreb's interwar modernism, the Lika house and Zadar's Italian buildings (not researched), Osijek's Tvrđa (Run 2's ATCZ-1). End with "Not documented online: Croatia".
Notes: `slovenia_croatia.md`, `adriatic_slovenia_r2.md` (SI-1, SI-2, HR-1), `industrial_south.md` and `industrial_south_r2.md` (HR-2, HR-3; IS-HR-S1 for Raša, IS-SI-S1 for Solkan), `commons_verified.md` (Slovenia and Croatia sections). Rijeka was Italian Fiume between the wars: use the period name with today's in brackets where the notes give it.

## Writer 6: Latvia

Save your chapter to this exact path: /home/claude/reports/run3_parts/16_latvia.md
Chapter heading: `## Latvia`
Entries, in this order: LV-1, LV-2, LV-3, LV-4.
The opening paragraph says that Latvia borders none of the other Run 3 countries, so it has no shared styles here, and that Riga's Central Market is spotlight SP-3. Considered and not given a slot: the 1930s national-traditionalist civic style (round 2: PL-7's kit in another stone), the farmstead with its log granary and the Baltic German manor (look not documented), Courland Baroque (one or two palaces), Kuldīga's old town (spotlight candidate), the boulevard ring (Run 2's AT-1), the Spīķeri warehouses (Run 2's DE-7), the Ķegums power station and Liepāja's Karosta (look not documented), and functionalism (white-box).
Notes: `latvia.md`, `latvia_r2.md`, `industrial_north.md` (the Spīķeri, Ķegums and Karosta paragraphs), `commons_verified.md` (Latvia was not searched, so every Commons line reads "none verified"). LV-1 is Old Riga as it stood before June 1941 and points to PL-2. LV-3 needs the taller storey variant the round-2 ceiling heights support, labelled as an estimate with the arithmetic.

## Writer 7: shared styles of Poland, Czechia, Slovakia and Hungary

Save your chapter to this exact path: /home/claude/reports/run3_parts/20_shared_north.md
Chapter heading: `## Shared styles: Poland, Czechia, Slovakia and Hungary`
Entries, in this order: **Poland and Slovakia** PLSK-1; **Czechia and Slovakia** CZSK-1 (with Poland as a third side), CZSK-2 (with Chełmek in Poland as a third side); **Slovakia and Hungary** SKHU-1. Then a section `### Considered and not given a slot: northern pairs` with one compact paragraph each: the Beskid log house (CZ–SK, not researched; may duplicate PLSK-1), the Sudeten arcaded square (PL–CZ: documented on the Silesian side only, where Jelenia Góra is mostly rebuilt), the Upper Silesian and Ostrava basins (they do not form one PL–CZ archetype), and the Polish and Spiš attic towns (round 2: two archetypes, PL-1 and SK-1). End with "Not documented online: Poland, Czechia, Slovakia and Hungary".
Notes: `cross_pairs.md` (XP-PLSK-1, XP-CZSK-1, XP-SKHU-1 and the PL–CZ leads), `carpathian_r2.md` (PLSK-1), `czech_slovak_r2.md` (CZSK-1, CZSK-2, SKHU-1), `industrial_north.md` (IN-CZSK-1), `renaissance_towns_r2.md` (the attic verdict), `commons_verified.md` (the shared styles were not searched, so every Commons line reads "none verified"). The Lemko church is spotlight SP-4, not part of PLSK-1: point to it. For CZSK-1 use Maměnka rather than Libušín as the Pustevny example of pre-war fabric, as `czech_slovak_r2.md` advises.

## Writer 8: shared styles of Hungary, Croatia and Slovenia

Save your chapter to this exact path: /home/claude/reports/run3_parts/21_shared_south.md
Chapter heading: `## Shared styles: Hungary, Croatia and Slovenia`
Entries, in this order: **Hungary and Croatia** HUHR-1 (with Slovakia as a third side: Bratislava); **Slovenia and Croatia** SIHR-1, SIHR-2, SIHR-3 (Italy, outside every run, is a further side for SIHR-1 and SIHR-2: name it in one line). Then a section `### Considered and not given a slot: southern pairs` with one compact paragraph each: the vineyard cottage with the *klopotec* wind-rattle (SI–HR, a building type, not researched), Hungary and Slovenia (the Prekmurje and Goričko houses are Run 2's ATHU-1 type; Bogojina is in SI-2), and a second Hungary–Croatia style (Međimurje, Osijek's Secession and Rijeka's Hungarian-era civic buildings were not researched, or read as Run 2's AT-1 and AT-2 types). End with "Not documented online: Hungary, Croatia and Slovenia".
Notes: `industrial_south.md` and `industrial_south_r2.md` (HUHR-1), `cross_pairs.md` (XP-SIHR-1, XP-SIHR-2, XP-SIHR-3 and the southern leads), `slovenia_croatia.md` (SC-HR-1 for SIHR-1's Dalmatian variants, SC-SI-3 and SC-HR-3 for SIHR-2), `adriatic_slovenia_r2.md` (SIHR-1 to SIHR-3), `commons_verified.md` (not searched for these entries: every Commons line reads "none verified"). HUHR-1 carries two skins: rendered with stucco ornament (Zagreb, Rijeka) and brick (Karlovac, Osijek). The Istrian and Littoral towns were Italian between the wars: give the period name with today's in brackets where the notes give it (for example Fiume for Rijeka, Abbazia for Opatija, Portorose for Portorož), and Dalmatia's Zara was Italian too.
