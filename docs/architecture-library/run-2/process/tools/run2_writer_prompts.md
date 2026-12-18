# Run 2 chapter-writer prompts (six writers, launched together after round 2)

Send one `general-purpose` agent per block below, all in one message so they run in parallel, foreground, with model opus and effort max (Musti asked for every agent on Opus 5.5 at max effort). Writers need no web access. `{SKILL_DIR}` is the deep-research skill's base directory: `/root/.claude/skills/synced/85fd2a1b-fef3-443e-aa97-6222941807cb_452a534d-4af7-4e20-a07b-9e7827879a96/deep-research`.

Before launching: check that the eight round-2 files exist in the notes folder (local and project copies), that `commons_verified.md` has the round-2 additions, that `/home/claude/tools/` holds `run2_writer_brief.md` and `check_links.py`, and apply any swap Musti asked for to both `run2_style_list.md` and these prompts.

## Common text (paste at the top of every prompt, then the writer's own block)

Read the notes in /home/claude/research_notes/Run 2 Germany Austria Switzerland/ and synthesize one chapter of a research report. The full report answers: "What are the most distinctive real building styles of Germany, Austria and Switzerland (mainly 1500 to 1939, emphasising 1870 to 1939 expressive, civic, interwar and industrial architecture), as they looked in the 1940s, and the styles they share with neighbouring countries, described visually and against a 400 × 350 cm modular kit grid, so that a game designer can draw them and build them as kits?"

Earlier research in this conversation to build on: Runs 1 and 4 of the same library, published in /home/claude/Structbase/docs/architecture-library/run-1/ and run-4/. Do not repeat their entries; point to them in plain words as the brief says.

**As a first step, you must read {SKILL_DIR}/references/report-writer.md for instructions on how to write your research report.** Then read /home/claude/tools/run2_writer_brief.md in full (the reader's binding rules, how the notes work, the strict 14-field template that a script parses, the link placeholders and the link check) and /mnt/project-files/structbase/research/run-2/run2_style_list.md (the fixed list, with each code's round-1 source code). Where they differ from report-writer.md on structure, the brief and this message win.

Use only URLs from "LINK LOG — OPENED" sections of the notes folder (this includes `commons_verified.md` and `prior_opened_links.md`). Never use a URL from a "NOT OPENED" section, never build or repair a URL, never cite from memory. Write Google links only as `{{MAPS: …}}` and `{{IMAGES: …}}` placeholders. Do not edit the notes and do not create files outside your chapter path and /tmp.

Work one entry at a time and append to your chapter file as you go. Saving (Musti asked that no work gets lost): after you finish each entry, copy your chapter file to the project folder with `cp "<your chapter path>" /mnt/project-files/structbase/research/run-2/parts/`, so the saved copy is never more than about 20 minutes old. That folder is a network mount: copy only your own chapter files there, never search or list the whole of /mnt/project-files, and after your final copy wait about ten seconds and check with `cmp` that the copy matches.

Commons links: `commons_verified.md` has the round-1 sections and a "Round 2 additions" part; search the whole file for your codes (for example `grep -n "DECZ-"`). Respect its "Do not use" list. Describe each Commons link only by its caption or category name, because nobody has looked at the pictures.

Before you finish, run the link check from the brief on your file until it reports "0 not in any opened log", check the structure, then report back in under 250 words as the brief says.

## Writer 1: Germany

Save your chapter to this exact path: /home/claude/reports/run2_parts/10_germany.md
Chapter heading: `## Germany`
Entries, in this order: DE-1, DE-2, DE-3, DE-4, DE-5, DE-6, DE-7, DE-8.
Considered and not given a slot (one compact paragraph each, about 60 to 100 words, from the style list's Germany line): the Black Forest farmhouse (could be swapped in), Weser Renaissance, Munich Jugendstil (kept as fronts in DE-4 and as SP-3), the Rhineland three-window house, the Schinkel school and Berlin round-arch brick, the Wilhelmine Neo-Renaissance civic building, the Bremen terraced house, Munich Rundbogenstil and Maximilianstil, Würzburg Baroque, the Leipzig trade-fair houses and arcades (not researched), Potsdam's Dutch Quarter, Fischland-Darß, the Augsburg Fuggerei, the Berlin electrical-industry works and the AEG turbine hall, the Leipzig Hauptbahnhof train shed, the Alpine high-head power stations, the Friedrichshafen Zeppelin sheds.
Notes: `germany_north_east.md`, `germany_north_east_r2.md`, `germany_south_west.md`, `germany_south_west_r2.md`; `industrial.md` and `industrial_r2.md` for DE-7, DE-8 and the industrial "considered" items; `commons_verified.md` (Germany section and round-2 additions). DE-4 needs the Jugendstil fronts (Berlin and the Munich ones from DS-3) as a variant inside the entry. DE-3 is Dresden as it stood before 13 February 1945. Give taller storey variants wherever the sourced storeys exceed 350 cm (the round-1 notes put Berlin's main floors above 4 m).

## Writer 2: Austria

Save your chapter to this exact path: /home/claude/reports/run2_parts/11_austria.md
Chapter heading: `## Austria`
Entries, in this order: AT-1, AT-2, AT-3, AT-4, AT-5, AT-6.
Considered and not given a slot: the Graz and Styrian Renaissance arcade-court town house, the Viennese Biedermeier suburban house and the Wachau wine-town house (none researched: say so), the Tyrolean and Salzburg Alpine farms (near-duplicates of Run 4's BAV-2), the Überetsch manor house (South Tyrol only), and the Fellner & Helmer theatres (a building type, folded into AT-1).
Notes: `austria.md`, `vienna_habsburg_r2.md`; `alpine_r2.md` for AT-5; `east_rural_r2.md` for AT-4; `east_pairs.md` for the Brno and Bratislava pointers in AT-1 (S-ATCZ-4) and the Ljubljana pointers in AT-2 (S-ATSI-1); `industrial.md` and `industrial_r2.md` for AT-6; `commons_verified.md` (Austria section and round-2 additions). AT-1 needs a taller storey variant from the sourced Viennese storey heights and building-code limits. The Habsburg yellow itself is ATCZ-1 (another writer): mention it in AT-1's palette in one line and point to ATCZ-1.

## Writer 3: Switzerland

Save your chapter to this exact path: /home/claude/reports/run2_parts/12_switzerland.md
Chapter heading: `## Switzerland`
Entries, in this order: CH-1, CH-2, CH-3, CH-4, CH-5, CH-6, CH-7.
Considered and not given a slot: Swiss federal historicism (Bundeshaus, ETH), Thurgau and Zurich half-timber (covered by Run 1's FRDE-1), the Alpine Rhine valley house (no source shows one type on both banks), the Zurich and Basel guild houses, the Goetheanum in Dornach, the St. Gallen embroidery palaces and the Zurich Oberland textile mills (the last three not researched: say so), and the Jura farmhouse (an FR–CH style that Run 1 listed as considered). Remember that Run 1's FRCH-1 Alpine timber chalet already covers the Valais and Bernese Oberland chalet: point to it where CH-2 or CH-6 come close.
Notes: `switzerland.md`, `switzerland_towns_r2.md`, `alpine_houses_r2.md`; `industrial.md` and `industrial_r2.md` for CH-7; `commons_verified.md` (Switzerland section and round-2 additions).

## Writer 4: shared styles of Germany, Austria and Switzerland

Save your chapter to this exact path: /home/claude/reports/run2_parts/20_shared_dach.md
Chapter heading: `## Shared styles: Germany, Austria and Switzerland`
Entries, in this order: **Germany and Austria** DEAT-1 (with South Tyrol in Italy as a third side), DEAT-2, DEAT-3, DEAT-4; **Germany and Switzerland** DECH-1, DECH-2; **Austria and Switzerland** ATCH-1. No "Considered" section; end with "Not documented online: Germany, Austria and Switzerland".
Notes: `germany_south_west.md` (S-DEAT-1 to S-DEAT-3), `austria.md` (S-ATIT-1 and the Engadin-type farmhouse it set aside), `alpine_r2.md`, `switzerland.md` (S-DECH-1 and CH-03), `germany_south_west_r2.md` (DECH-1), `alpine_houses_r2.md` (ATCH-1); `industrial.md` and `industrial_r2.md` for DEAT-4 and DECH-2; `commons_verified.md`. DEAT-3 is a façade kit that sits on Run 4's BAV-2 houses: point to BAV-2 and do not repeat the farmhouse itself.

## Writer 5: shared styles of the southern Alps and the Baltic coast, plus the local spotlights

Save two files:
1. /home/claude/reports/run2_parts/21_shared_south_and_baltic.md with chapter heading `## Shared styles: the southern Alps and the Baltic coast`: **Switzerland and Italy** CHIT-1, CHIT-2; **Germany and Poland** DEPL-1, DEPL-2. No "Considered" section; end with "Not documented online: the southern Alps and the Baltic coast".
2. /home/claude/reports/run2_parts/30_spotlights.md with chapter heading `## Local spotlights`: SP-1, SP-2, SP-3, SP-4, each with all 14 fields kept short (300 to 500 words). End with "Not documented online: local spotlights".
Notes: `switzerland.md` (S-CHIT-1, S-CHIT-2, CH-sp1), `switzerland_towns_r2.md` (CHIT-2, SP-4), `alpine_houses_r2.md` (CHIT-1); `east_pairs.md` (S-DEPL-1), `germany_north_east.md` and `germany_north_east_r2.md` (DEPL-1, DEPL-2, SP-2), `germany_south_west.md` and `germany_south_west_r2.md` (SP-3); `industrial.md` and `industrial_r2.md` (SP-1); `commons_verified.md`. For DEPL-1 and DEPL-2, field 2 says which towns were German until 1945 and are Polish today; use the period names with today's names in brackets. SP-4 is the Kapellbrücke as it stood before the fire of 1993.

## Writer 6: shared styles of Germany and Austria with Czechia and Hungary

Save your chapter to this exact path: /home/claude/reports/run2_parts/22_shared_central_europe.md
Chapter heading: `## Shared styles: Germany and Austria with Czechia and Hungary`
Entries, in this order: **Germany and Czechia** DECZ-1 (with the Polish side of Upper Lusatia), DECZ-2; **Austria and Czechia** ATCZ-1 (with Slovakia, Hungary and Slovenia as pointers), ATCZ-2 (with the Hungarian and Slovak cellar villages where the notes have them), ATCZ-3 (with Germany's and Austria's spa towns); **Austria and Hungary** ATHU-1. Then a section `### Considered and not given a slot: eastern pairs` with one compact paragraph each for the style list's "Eastern pairs" line (the Ore Mountains slate-clad mining-town house, the Rust and Sopron wine-town burgher house, the Styrian vineyard cottage with wind-rattle, the Upper Silesian coal basin, and the Run 3 styles it names), and end with "Not documented online: Germany and Austria with Czechia and Hungary".
Notes: `east_pairs.md`, `east_rural_r2.md`, `vienna_habsburg_r2.md` (ATCZ-1, ATCZ-3), `austria.md` (AT-02 Habsburg Baroque and yellow, AT-07 Kellergasse); `commons_verified.md`. Places that changed names: give the 1930s name in use locally with today's name in brackets, for example Karlsbad (Karlovy Vary), and say which was used where.

## Added at launch (18 Dec, about 19:31 UTC; pasted after the common text in every prompt)

**Added at launch.** Round 2 is done: the eight `*_r2.md` files are in the notes folder. `commons_verified.md` now has, after its round-1 parts, a `# Round 2 additions` part (sections `## Round 2: Germany` and so on, its own photo-date scan, and its own do-not-use, empty and not-found lists); all its URLs are in the file's LINK LOG — OPENED. Respect both do-not-use lists. Settled in round 2 (use these, and where round 1 differs say so in one sentence): the Südbahnhotel's architect is Wilhelm von Flattich; the Karl-Marx-Hof is 1,100 m long (the owner's figure); the Prosper II Malakow tower dates from 1875; the Bratislava theatre from 1886; the Werther Brücke Schwebebahn station is a 2013 copy; no source dates the Inn-Salzach "guild colours". Read the opening verdicts and conflicts of your round-2 files first, as the brief says.
