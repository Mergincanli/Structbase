# Continuation after Run 2 (written 18 December 2026, about 21:20 UTC)

## Where things stand
- **Run 2 delivered** (18 Dec, about 21:25 UTC). Claude Doc "Reference library Run 2: building styles of Germany, Austria and Switzerland": https://claude.ai/artifact/PrsurkegkJp5YKbaxkxta4 (doc id `b91fded7-b115-453e-a66e-4c3c9975be91`; one tab, file `7cf4bcef-09e9`, body node `2e0f25db-2bf5` imported from `run2_report.docx`; the birth title node `98a0b23b-b466` is stored out of view). The import dropped one comment part, the empty one pandoc writes; headings, tables and links came through.
- Files in this folder: `run2_report.md` and `.docx` (100,328 words; 2,774 checked links in the report; `check_links.py` on the build found 3,062 URLs, none outside the opened logs and no Google link in the wrong form), `run2_styles.csv` (42 rows, 34 columns) and `run2_examples.csv` (144 rows), both with exactly Run 1's columns, `parts/` (00_method, 10–12 countries, 20–22 shared, 30 spotlights, 40 finish, `run2_digest.md`), `notes/` (round 1, round 2 `*_r2.md`, `commons_verified.md`, `prior_opened_links.md`), `tools/`, `run2_plan.md` (status log) and `run2_style_list.md` (the fixed list).
- 42 entries: 8 Germany, 6 Austria, 7 Switzerland, 17 shared (DEAT-1 to 4, DECH-1 and 2, ATCH-1, CHIT-1 and 2, DEPL-1 and 2, DECZ-1 and 2, ATCZ-1 to 3, ATHU-1) and 4 spotlights (SP-1 Wuppertal Schwebebahn, SP-2 Böttcherstraße, SP-3 Mathildenhöhe, SP-4 Kapellbrücke before the 1993 fire). Categories: regional or vernacular 15, urban or civic 11, expressive 9, industrial 7. Confidence: High for AT-1 and DECZ-1, Low for CHIT-2, Medium for the other 39.
- Ten to build first: 1 AT-1 Viennese Ringstraße and Gründerzeit apartment house, 2 DE-8 Ruhr colliery, 3 DE-5 Hamburg Kontorhaus and Brick Expressionism, 4 DE-4 Berlin Gründerzeit tenement block, 5 DEAT-4 brick-encased gasholder, 6 DEPL-1 Prussian state red-brick public building, 7 AT-3 Red Vienna housing court, 8 CH-5 Jura watchmaking-town house, 9 AT-2 Vienna Secession and the Wagner school, 10 DE-7 Speicherstadt canal warehouse.
- Sources: 545 distinct opened pages, 492 of them cited, on 173 sites. Round 1 about 123 searches and 323 fetches; round 2 about 161 searches and 320 fetches, 31 of which failed. Commons: about 800 pages checked by caption and metadata only, 216 used (176 categories, 40 files). **Nobody has looked at any photograph yet.**
- Published to the repo under `docs/architecture-library/run-2/` (see "Publishing" below).
- **Paused until Musti says continue.** Next is Run 3.

## Decisions made in Run 2
- Caps: Austria 6 and Switzerland 7, not 8, because the other candidates were near-duplicates or shared styles listed under their pairs; nothing padded. No separate AT–IT, AT–SK or AT–SI entries: South Tyrol sits inside DEAT-1, Bratislava points to AT-1 and ATCZ-1, Ljubljana to AT-2 and ATCZ-1. Run 1's pairs (NLDE-1 to 3, LUDE-1, FRDE-1 to 3, FRCH-1, DKDE-1 and 2) and Run 4's RHL and BAV types and German street furniture are pointed to, not repeated. The "considered" lists are in `run2_style_list.md` and in each chapter.
- Conflicts settled in round 2: Südbahnhotel architect Wilhelm von Flattich; Karl-Marx-Hof 1,100 m long; Prosper II Malakow tower 1875; Bratislava theatre 1886; the Werther Brücke Schwebebahn station is a 2013 copy; the Inn-Salzach "guild colours" are undated online (render light pastels after 1850).
- Kit variants against the 400 cm bay and 350 cm storey grid: 250 cm bay (Berlin), about 300 cm bay (Inn-Salzach), two 200 cm window axes per 400 cm bay (Vienna), about 280 cm storey (1930s Stuttgart), 250 cm storey (Bernese farmhouse).
- Borders for DEPL-1 and DEPL-2: no opened page dates the 1945 border for the towns now in Poland (the notes give Bromberg as Polish from 1920 and Gleiwitz as German until 1945 without a source), so the entries say "German when these buildings went up and Polish today" and the gap list asks Musti to check a historical atlas.
- The CH-6 heading became "Swiss homeland style, with the fir-tree style of La Chaux-de-Fonds (*Heimatstil*, *Style Sapin*)".
- The writers ran over their word targets (Germany 20,568 words, Austria 13,315, Switzerland 13,111, DACH shared 14,962, south and Baltic 5,537, spotlights 4,049, Central Europe 12,458, finish 11,952), as in Run 1, and that was accepted.
- No Run 2 entry covers a sawtooth factory roof or a green copper mansard; the finish points to Run 1's NLDE-3, BE-8, DK-5 and FR-4 for those.

## Flagged for Musti to look up
- The report's last chapter, "Not documented online: things to research on the street yourself", has 88 bullet points, grouped by chapter. The common gaps: measured storey heights, roof pitches, arcade spans, weathering, and the colours buildings actually wore in the 1930s.
- Every Commons link was chosen by caption and metadata only. Check the pictures before using them as reference.

## Timings in Run 2 (18 Dec, UTC)
Plan and briefs 17:11–17:35; round 1 with six researchers 17:35–18:05; list fixed 18:05; Commons check of round 1 18:00–18:20 and the pre-1946 photo scan 18:20–18:35; round 2 with eight researchers 18:51–19:15; Commons check of round 2 19:18–19:30; six chapter writers 19:31–20:26 (41 to 55 minutes each); digest 20:26; finish writer about 20:27–21:09; method chapter, build, link check and pandoc 21:11; Word import 21:15; publishing after that.

## START HERE: Run 3
1. Read project memory (`structbase-library.md`), then `docs/architecture-library/process/handover-runs-2-3.md`, `research/runs-1-3-rules.md` (binding) and the Run 3 block of `research/runs-1-3-base-prompt.md`. The rules replace that block's "up to 20 styles per country" and "up to 5 overlaps per pair": at most 8 archetypes per country, at most 4 shared styles per bordering pair, at most 4 spotlights, never padded.
2. Working folder: `/mnt/project-files/structbase/`. If it is gone, rebuild it with `docs/architecture-library/process/restore_research.py`, which restores every `run-*` folder, Run 2 included. Work in `research/run-3/` with Run 2's layout; save to project files at least every 30 minutes.
3. Scope: Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia and Latvia (mainly Riga). Run 3 owns the pairs among its own countries (PL–CZ, PL–SK, CZ–SK, SK–HU, HU–SI, HU–HR, SI–HR). Its pairs with Germany and Austria are Run 2's: point to DEPL-1, DEPL-2, DECZ-1, DECZ-2, ATCZ-1 to ATCZ-3 and ATHU-1, and to AT-1 (Brno, Bratislava) and AT-2 (Ljubljana), instead of repeating them.
4. Decided by Musti on 19 December 2026, 16:15 Amsterdam time (decision card): there is no Gdańsk–Riga shared style, because Latvia borders none of the other Run 3 countries and shared styles stay limited to bordering pairs, as `runs-1-3-rules.md` says. Hanseatic brick goes in Poland's own entries (Gdańsk) and in Latvia's (Riga), each pointing to the other.
5. Handed on from Run 2's considered lists as Run 3's own: the Upper Silesian coal basin, Silesian and Bohemian arcaded market squares, Danzig's gabled houses, the Vistula delta arcaded house, South Bohemian folk Baroque and the Slovenian hayrack.
6. Reuse Run 2's tools from `tools/`, renamed for Run 3: the research, round-2, writer and finish briefs and their prompts; `run2_build.py` (change TITLE, ENTRY_FILES and the expected count); `run2_digest.py`; `run2_commons_build.py`, `run2_commons_r2_build.py`, `run2_commons_dates.py` and `run2_r2_commons_candidates.py`; `check_links.py`; and `run2_prior_links.py`, extended to read `run-2/notes/` as well, so that `prior_opened_links.md` covers Runs 1, 2 and 4.
7. Commons: the container's shell cannot reach Commons or Wikipedia. Use the built-in browser of Musti's desktop app, with same-origin `fetch` calls to the Commons API from a commons.wikimedia.org tab. The hidden browser pane throttles `setTimeout`, so set `window.setTimeout` to fire at once and run the calls one after another, never in parallel.
8. Doc import: birth batch with a title line; upload the .docx to the doc's slug; create a blob from it; then one batch that creates the prose node from the blob (as docx) under the tab file and points the tab at it.

## Publishing
- To publish a run: add it to RUNS in `docs/architecture-library/process/publish_library.py` by copying Run 2's dict, take it out of PLANNED, run `python3 docs/architecture-library/process/publish_library.py <repo> --research /mnt/project-files/structbase/research` until it ends with "no problems found", update the root README table by hand, and commit.
- Run 2 was committed on this project's session branch `claude/project-thread-pcazxl`, opened as draft pull request https://github.com/Mergincanli/Structbase/pull/1, and then pushed to main as the handover says (18 Dec, about 21:25 UTC). The pull request was opened under Musti's own GitHub account, so GitHub refuses a review request from Musti on it; it is assigned to Musti instead.

## 20 December 2026: Commons check through the Commons API
- Every Commons category and file on the photo lines was read again through the Commons API from a cloud helper signed in to Commons (16:00 to 16:22 UTC), and Commons was searched for every example with no link. Counts were refreshed, each category's note now gives how many files carry a year before 1946 in their date field and the latest such year, and subcategories whose titles mark old views were added. 7 of the 14 examples that had no Commons link now link a category (7 say "none found"); 137 of 144 examples link Commons. The build now keeps the next pair's bold heading out of the last `f14_confidence` cell (5 cells changed).
- New notes file: `notes/commons_verified_2.md` (with its LINK LOG); new bullet in `parts/00_method.md`. Link check: 0 URLs outside the opened logs. Nobody has looked at the photographs.
- Tools, choices and the line-by-line review: `research/commons-gaps/` (README there; published under `process/commons-gaps/`). The Claude Doc (https://claude.ai/artifact/PrsurkegkJp5YKbaxkxta4) was re-imported from the new .docx.

## Depth pass 1 (21 December 2026)
- 50 new examples in 8 styles (DE-4, DE-5, DE-8, AT-1, AT-2, AT-3, DEAT-1, DEPL-1); `run2_examples.csv` went from 144 to 194 rows. Existing examples keep their text.
- The rows were added to field 11 in `parts/`, then the run was rebuilt with `tools/run2_build.py`; its "want 2 to 4" warnings for these styles are expected.
- Row data, helper scripts and the photo check are in `research/depth-pass-1/` of the project files; the list is in `notes/depth_pass_1.md`.
- The library's front page, `library.json` and `library-data.js` were not regenerated: another session owned them. Run `publish_library.py` to refresh their counts.

## Depth pass 2 (22 December 2026)
- 57 new examples in 9 styles (DE-6, DE-7, AT-6, CH-4, CH-5, CH-6, DEAT-4, DECH-2, ATCZ-3); `run2_examples.csv` went from 194 to 251 rows. Existing examples keep their text.
- Same method as pass 1. Row data, helper scripts and the photo check are in `research/depth-pass-2/` of the project files; the list is in `notes/depth_pass_2.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Depth pass 3 (22 December 2026)
- 58 new examples in 9 styles (DE-1, DE-2, DE-3, CH-1, CH-7, DEAT-2, DECH-1, DEPL-2, ATCZ-1); `run2_examples.csv` went from 251 to 309 rows. Every number and name in the new texts was checked against the cited pages. Existing examples keep their text.
- Same method as pass 1. Row data, helper scripts and the photo check are in `research/depth-pass-3/` of the project files; the list is in `notes/depth_pass_3.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Depth pass 4 (22 December 2026)
- 58 new examples in 9 styles (AT-5, CH-2, CH-3, DEAT-3, ATCH-1, CHIT-1, CHIT-2, DECZ-1, ATCZ-2); `run2_examples.csv` went from 309 to 367 rows. Every number and name in the new texts was checked against the cited pages. Existing examples keep their text.
- Same method as pass 1. Row data, helper scripts and the photo check are in `research/depth-pass-4/` of the project files; the list is in `notes/depth_pass_4.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Depth pass 5 (22 December 2026)
- 18 new examples in 3 styles (AT-4, DECZ-2, ATHU-1); `run2_examples.csv` went from 367 to 385 rows. Every number and name in the new texts was checked against the cited pages. Existing examples keep their text.
- Same method as pass 1. Row data, helper scripts and the photo check are in `research/depth-pass-5/` of the project files; the list is in `notes/depth_pass_5.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Pass 7, period photographs (22 December 2026)
- 19 of the 171 examples that linked only modern pictures now link period pictures (26 files), first in the photo line where they show the whole building or street. 4 examples that had no Commons picture at all now link one. No example was added or removed, and no other column changed.
- The search results, the picks and the scripts are in `research/depth-pass-7/` of the project files; the list, with the examples that still have none, is in `notes/depth_pass_7.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Pass 8, source check (22 December 2026)
- 465 cited pages requested again: 20 links repaired (16 of them to Internet Archive copies), 4 pages marked as removed, 14 passages corrected. No example was added or removed.
- 44 pages could not be read from the cloud machine and are listed in `notes/depth_pass_8.md`, with every correction. The scripts are in `research/depth-pass-8/` of the project files.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Pass 9, numbers in the style texts (22 December 2026)
- 723 statements with a number compared with their cited pages, 11 passages corrected or settled, 27 working notes taken out. No example was added or removed. Details in `notes/depth_pass_9.md`; scripts in `research/depth-pass-9/` of the project files.
- Numbers read from old scans deserve a look at the page image: the text layer misread one Dutch window pane (21½ for 27½ inches).

## Pass 10, map pins and exact pictures (22 December 2026)
- 375 pins compared with the coordinates on Commons; 11 examples now link the building itself, 28 have a new period picture. No example was added or removed. Details in `notes/depth_pass_10.md`; scripts in `research/depth-pass-10/` of the project files.
- When a building has no Commons category under its own name, look through the files and subcategories of its street and town: about sixty exact pictures were hidden there.

## Pass 11, what the buildings look like (22 December 2026)
- 45 of 66 short example texts now describe the building; 21 stay short because their pages say no more. No example was added or removed, and no link to a map or a picture changed. Details in `notes/depth_pass_11.md`; scripts in `research/depth-pass-11/` of the project files.

## Pass 12, open remarks (22 December 2026)
- 15 of 21 example texts with an open remark now give the answer; 6 keep it. No example was added or removed and no picture link changed. Details in `notes/depth_pass_12.md`; scripts in `research/depth-pass-12/` of the project files.

## Pass 13, building records (22 December 2026)
- 438 linked Commons categories compared with the texts; 3 texts and 6 photo lines changed. No example was added or removed. Details in `notes/depth_pass_13.md`; scripts in `research/depth-pass-13/` of the project files.

## Pass 14, what the photographs show (22 December 2026)
- 55 example texts gained a sentence on materials, colours, roof and shape, written from the linked photographs; 3 photo lines changed. No example was added or removed. Details in `notes/depth_pass_14.md`; scripts in `research/depth-pass-14/` of the project files.

## Pass 15, more of what the photographs show (22 December 2026)
- 73 example texts gained one to three sentences on materials, colours, roof and shape, written from the linked photographs; 1 photo line changed. No example was added or removed. Details in `notes/depth_pass_15.md`; scripts in `research/depth-pass-15/` of the project files.

## Pass 16, real colour photographs of 1910 to 1929 (22 December 2026)
- 6 examples now link colour photographs from the Musée Albert-Kahn collection on Commons, and 5 texts say what they show. No example was added or removed and no link was taken away. Details in `notes/depth_pass_16.md`; scripts in `research/depth-pass-16/` of the project files.

## Pass 17, the war years (22 December 2026)
- 51 texts have a sentence on 1939 to 1946, and 18 examples link chosen photographs of those years. No example was added or removed and no link was taken away. Details in `notes/depth_pass_17.md`; scripts in `research/depth-pass-17/` of the project files.

## Pass 18, plain wording (22 December 2026)
- 12 example texts reworded; no example, picture or source link was added or removed. Details in `notes/depth_pass_18.md`; scripts in `research/depth-pass-18/` of the project files.

## Pass 19, sizes measured from the air (22 December 2026)
- 149 example texts and 33 styles carry measured sizes; no example, picture or source link was removed. Details in `notes/depth_pass_19.md`; scripts and raw counts in `research/depth-pass-19/` of the project files.

## Pass 20, the first photograph (22 December 2026)
- 104 examples now show the building itself in their first photograph. No link was removed. Details in `notes/depth_pass_20.md`; scripts in `research/depth-pass-20/` of the project files.

## Pass 21, measured sizes in the Astra prompts (22 December 2026)
- 7 kit prompts changed: DE-4, DE-8, AT-1, AT-2, AT-3, CH-5, DEAT-4. Old and new text in `notes/depth_pass_21.md`; scripts in `research/depth-pass-21/` of the project files.

## Germany, widened (23 December 2026)
- DE-9 to DE-16 are new, with 20 examples each; DE-1 to DE-8 have 20 each (80 more). `run2_styles.csv` went from 42 to 50 rows and `run2_examples.csv` from 385 to 625. Build with `run2_build.py --expect 50`.
- Method: four surveys (`notes/de_survey_north.md`, `_west`, `_south`, `_east`), one writer per style, a check of every number against the cited page, all first photographs on contact sheets. Tools, briefs and entry texts are in `research/de-1/` of the project files; the list, the open points and the pages opened are in `notes/de_depth_1.md`.
- Next candidates if the chapter grows: the Upper Harz mining town, Berlin's brick power stations and substations, the Altes Land farm with its show gate, Freudenberg and the Siegerland; their building lists are in the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Austria and Switzerland, widened (23 December 2026)
- AT-7 to AT-16 and CH-8 to CH-16 are new, with 20 examples each; AT-1 to AT-6 and CH-1 to CH-7 have 20 each (131 more). `run2_styles.csv` went from 50 to 69 rows and `run2_examples.csv` from 625 to 1136. Build with `run2_build.py --expect 69`.
- Method: six surveys (`notes/at_survey_*.md`, `notes/ch_survey_*.md`), one writer per style, then a second reader for every entry, all first photographs on contact sheets. Tools, briefs, entry texts and the scripts that put them in the chapters are in `research/at-ch-si-1/` of the project files; the list, the open points and the pages opened are in `notes/at_ch_depth_1.md`.
- Next candidates if the chapters grow: the Viennese suburb house with gallery court, the brick-lattice barn (with Slovenia), the wartime housing courts of Linz; the St. Gallen embroidery palaces, the Savoyard castle, the Dornach colony. Their building lists are in the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Switzerland, widened again (23 December 2026)
- CH-17 to CH-31 are new, with 20 examples each. `run2_styles.csv` went from 69 to 84 rows and `run2_examples.csv` from 1136 to 1436. Build with `run2_build.py --expect 84`.
- Method: eight surveys (`notes/ch2_survey_*.md`), one writer per style, a second reader for every text, all first photographs looked at. Tools, briefs, entry texts and the scripts that put them in the chapter are in `research/lu-ch-fr-1/` of the project files; the list, the open points and the pages opened are in `notes/ch_depth_2.md`.
- The eastern red-framed house and the relatives of the St. Gallen embroidery palaces, reserves until now, became CH-29 and part of CH-30.
- Next candidates if the chapter grows: the Bernese Oberland church with timber bell chamber, the Capuchin friary, the Savoyard castle, the Basel mansion, the weavers' row of the Zurich Oberland; their building lists are in the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.
