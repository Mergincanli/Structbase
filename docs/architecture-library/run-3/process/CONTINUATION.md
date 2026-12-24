# Continuation after Run 3 (written 20 December 2026, about 03:20 UTC; Commons check finished about 15:10 UTC)

## Commons check: finished (20 December 2026)
- Musti wrote "Continue" (09:06 UTC) and "Continue your work, once you're done push it to main" (12:43 UTC). The built-in browser froze whenever its pane was hidden, so Musti approved a personal cloud environment, "Structbase library (Commons access)" (`env_01MEipkgQeashPJVEvi74NXC`), selected it for the project's new threads, and later set its network to full.
- Wikimedia has limited anonymous API requests since March 2026 and the cloud address is shared, so the first cloud run got HTTP 429. The scripts now wait out Retry-After, resume, and sign in with a bot password: Musti made a Commons account and a bot password and stored it as `COMMONS_BOT_USER` and `COMMONS_BOT_PASSWORD` in that environment's variables. Helper threads on that environment ran `tools/commons-check/collect_all.py` (14:00–14:55 UTC; signed in from 14:42); its raw output is in `tools/commons-check/live/` (info 501 lines, search 111, files 14, dates 450).
- Result: 158 of 173 examples link a Commons category (64 choices in `tools/commons-check/work/choices.txt`); 15 stay "none found". Each line gives the file count and how many files are dated before 1946 (19,829 files read in 450 categories; 777 dated 1839–1945, in 151 categories). The chapter bullets, Hungary's "(title only)" lines, the Slovene and Croatian "found by title search only" lines, Bogojina and the method chapter were updated (`manual_edits.py`, `chapter_bullets.py`). Notes and link log: `notes/commons_verified_2.md` (822 opened links). Rebuilt report: 123,225 words; `check_links.py` found 3,533 URLs, none outside the opened logs. The Claude Doc's tab now shows the new import (body node `de64132a-6cac`; the old body is stored out of view). Published with PR https://github.com/Mergincanli/Structbase/pull/3.
- The section below, "Commons: unfinished", is history now.

## Where things stand
- **Run 3 delivered** (20 Dec, about 03:25 UTC, 04:25 in Amsterdam). Claude Doc "Reference library Run 3: building styles of Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia and Latvia": https://claude.ai/artifact/HwJj6kuRqMmjzj3bSEHkKj (doc id `89274e5b-6d5e-4985-a49c-7f63fb5ae7ba`; one tab, file `173a10d2-0da1`, body node `3116de39-1b26` imported from `run3_report.docx`; the birth title node `5d69a4ab-b551` is stored out of view). The import dropped one comment part, the empty one pandoc writes; headings, tables and links came through, down to the closing chapter.
- Files in this folder: `run3_report.md` and `.docx` (121,421 words; 3,103 checked links in the report; `check_links.py` on the build found 3,449 URLs, none outside the opened logs and no Google link in the wrong form), `run3_styles.csv` (46 rows, 34 columns) and `run3_examples.csv` (173 rows), both with exactly Run 1's columns, `parts/` (00_method, 10–16 countries, 20–21 shared, 30 spotlights, 40 finish, `run3_digest.md`), `notes/` (nine round-1 files, nine round-2 `*_r2.md`, `commons_search_hits.md`, `commons_verified.md`, `prior_opened_links.md`), `tools/`, `run3_plan.md` (status log) and `run3_style_list.md` (the fixed list).
- 46 entries: Poland 8, Czechia 6, Slovakia 4, Hungary 7, Slovenia 2, Croatia 3, Latvia 4, 8 shared (PLSK-1, CZSK-1 and 2, SKHU-1, HUHR-1, SIHR-1 to 3) and 4 spotlights (SP-1 Wrocław's Centennial Hall, SP-2 Prague's Industrial Palace before its 2008 fire, SP-3 Riga Central Market, SP-4 the Lemko wooden church). Categories: regional or vernacular 12, urban or civic 9, expressive 15, industrial 10. Confidence: High for CZSK-2, Low for SK-2, HU-5 and HR-2, Medium for the other 42.
- Ten to build first: 1 CZSK-2 Baťa company town, 2 HU-1 Budapest gallery-courtyard apartment house, 3 CZ-4 Prague Art Nouveau, 4 LV-3 Riga Art Nouveau apartment house, 5 PL-8 Nikiszowiec miners' estate, 6 PL-6 Kraków's Young Poland and Talowski's clinker-brick houses, 7 HU-6 Budapest iron-and-steel hall behind a masonry front, 8 HUHR-1 MÁV state-railway station, 9 PL-7 Warsaw's interwar reduced classicism and Art Deco, 10 HR-3 Rijeka port warehouse.
- Sources: 600 distinct opened pages, 518 of them cited, on 216 sites. Round 1: 143 searches and 346 fetches; round 2: 179 searches and 342 fetches; 76 pages are logged as failed or empty. Commons: a category title search only (next section): 172 categories found for PL to HR, 134 of them used, no single files. **Nobody has looked at any photograph yet.**
- Published to the repo under `docs/architecture-library/run-3/` (see "Publishing" below).
- **All four runs of the original plan are now delivered. Paused until Musti says what is next.**

## Commons: unfinished, to do when the built-in browser is back (done on 20 December; see above)
The built-in browser on Musti's PC ("MSI") went offline at 00:49 UTC on 20 December, partway through the first of Run 2's two Commons steps, and was still offline when the run ended. So:
1. Done: a category title search (Commons API, `list=search` in the category namespace, every word as an `intitle:` term) for PL, CZ, SK, HU, SI and HR: 172 hits in `notes/commons_verified.md`, each marked "file count not read", with "Do not use" and "Not found" lists.
2. Not done: the same search for LV-1 to LV-4, the eight shared styles, the four spotlights and the names in the COMMONS CANDIDATES section of each `*_r2.md`. Their Commons lines read "none verified", with a search to make.
3. Not done: file counts (`prop=categoryinfo`), parent categories and redirects for every hit, and the pre-1946 photo-date scan that Run 2 made with `run-2/tools/run2_commons_dates.py`.
4. Then: rebuild `commons_verified.md` with `tools/run3_commons_build.py` (its DATA block is `code|title|what`), update the Commons lines of the chapters and examples (a writer pass or a script), rebuild with `run3_build.py`, run `check_links.py`, import the new .docx into the Doc (a new tab), republish, and change `commons_note`, `commons_note_none` and `photo_caveat` for Run 3 in `publish_library.py`.
- How: the browser pane needs the Claude desktop app open on the MSI. Use same-origin `fetch` calls to the Commons API from a commons.wikimedia.org tab; set `window.setTimeout` to fire at once, and run the calls one at a time.
- Prepared on 20 Dec, 09:10–09:20 UTC, after Musti wrote "Continue" (09:06 UTC) while the browser was still offline: `tools/commons-check/` holds the browser script (`commons_api.js`, tested offline against a mock API with `test_mock.js`), the work lists (`prep_todo.py`, `todo_candidates.txt`, `work/todo.json` and the three `work/browser_*.json` arrays: 244 categories to check, 111 searches, 14 single files), the line updater (`commons_update.py`) and the notes builder (`commons_notes2.py`). **Start with `tools/commons-check/RUNSHEET.md`.**

## Decisions made in Run 3
- Musti, 19 December 2026 (decision card, "Own entries, with pointers"): no Gdańsk–Riga shared style; PL-2 and LV-1 point to each other.
- After round 2 (20 Dec, 01:36 UTC): CZ-7, the Czech sugar refinery, moved to the considered list, because its 1870–1914 brick look is documented only through the Slovak proxy Sládkovičovo. No LV-5: Riga's 1930s civic style reads as PL-7's kit in another stone. PL-1 and SK-1 are two archetypes that may share one crown kit piece. SK-2 stays at Low. HU-5, HU-7 and HR-3 stay. HUHR-1 carries two skins, rendered (Zagreb, Rijeka) and brick (Karlovac, Osijek).
- Caps not filled where the looks are not distinct: Czechia 6, Hungary 7, Slovakia 4, Latvia 4, Croatia 3, Slovenia 2. No entry for PL–CZ, HU–SI or a second HU–HR style; the reasons are in the method chapter and `run3_style_list.md`.
- No Run 3 entry covers a sawtooth factory or a green copper corner roof. The finish points to Run 1's NLDE-3, BE-8, FR-8 and DK-5 and Run 2's DE-5 for those, and labels the copper mansard a designer's choice.
- The writers ran over their word targets (Poland 16,211 words, Czechia 14,264, Slovakia 9,355, Hungary 16,408, Slovenia 5,864, Croatia 7,592, Latvia 10,253, shared north 9,196, shared south 9,992, spotlights 4,563, finish 12,407), as in Runs 1 and 2, and that was accepted.
- `run3_build.py` keeps the next pair's bold heading (such as "**Czechia and Slovakia**") out of the last entry's confidence cell. Run 1's and Run 2's published CSVs still carry it at the end of nine and five `f14_confidence` cells (for example Run 2's DEAT-4 ends with "**Germany and Switzerland**"). Fixing them means rebuilding those runs with the same change: ask Musti first.
- `publish_library.py` now takes a Commons note per run (`commons_note`, `commons_note_none`, `photo_caveat`), so Run 3's entry pages, the browser's photo panel and the library README say that its categories were found by a title search only.

## Flagged for Musti to look up
- The report's last chapter, "Not documented online: things to research on the street yourself", has 135 bullet points in ten groups. The common gaps: measured storey heights (most entries keep 350 cm as a placeholder), roof pitches, bay widths, the colours buildings wore in the 1930s, and the wartime state of several examples.
- Sources the research could not read or did not try, good for dated photographs and records: the Fortepan photo archive, the Polish National Digital Archive, polska-org.pl, fotopolska.eu, the Czech heritage catalogue (pamatkovykatalog.cz) and Latvia's heritage register (mantojums.lv, which returns only a script shell to the research tools).
- Every Commons link is a category found by its title only. Check the pictures before using them as reference.

## Tool notes from Run 3
- The fetch tool could not open the Polish, Czech, Slovak, Hungarian and Slovene Wikipedias by direct URL (url_not_found); the Latvian one failed on its only try. The English Wikipedia opens only with the exact title. Also unreadable: mantojums.lv (JavaScript shell), the RIHA Journal and digi.ub.uni-heidelberg.de (bot check), digilib.phil.muni.cz (CAPTCHA), and one TU Wien thesis on Budapest courtyards (client_error twice).
- Round sizes that fit the shared limits: nine researchers per round, with 17 to 24 searches and 32 to 44 fetches each in round 1 and 20 and 38 each in round 2.

## Timings in Run 3 (UTC; Amsterdam is one hour later)
19 Dec 23:45 Musti wrote "continue with run 3". 20 Dec: plan, brief and prompts 00:00; round 1 with nine researchers 00:01–00:30; list fixed 00:40; Commons title search about 00:40–00:49 (browser offline at 00:49); round-2 brief 00:55; round 2 with nine researchers 01:09–01:31; list updated 01:36; eight chapter writers 01:40–02:19; digest 02:20; finish writer 02:20–03:06; method chapter, build, link check and pandoc 03:13–03:14; Word import about 03:16; publishing 03:19–03:25.

## START HERE: after Run 3
1. Read project memory (`structbase-library.md`) and this note. All four runs of the original plan (`docs/architecture-library/process/original-plan.md`) are delivered. The plan's next steps (curating the links, concept sheets for Musti's picks, kits by Astra) are Musti's own; this project is the Structbase library only.
2. If Musti asks for the Commons follow-up, work through "Commons: unfinished" above.
3. For anything else, such as a new run or corrections to earlier runs, ask Musti first.
4. Working folder: `/mnt/project-files/structbase/`. If it is gone, rebuild it with `docs/architecture-library/process/restore_research.py`, which restores every `run-*` folder.

## Publishing
- Run 3's dict is in RUNS in `docs/architecture-library/process/publish_library.py`, and PLANNED is empty. To republish: `python3 docs/architecture-library/process/publish_library.py <repo> --research /mnt/project-files/structbase/research` until it ends with "no problems found", update the root README table by hand, and commit.
- Run 3 was committed on this project's session branch `claude/project-thread-pcazxl`, opened as draft pull request https://github.com/Mergincanli/Structbase/pull/2, and then pushed to main as for Run 2 (20 Dec, about 03:25 UTC), which GitHub counts as merging the pull request. The pull request is opened under Musti's own GitHub account, so it is assigned to Musti instead of carrying a review request, which GitHub refuses.

## Depth pass 1 (21 December 2026)
- 60 new examples in 10 styles (CZSK-2, HU-1, CZ-4, LV-3, PL-8, PL-6, HU-6, HUHR-1, PL-7, CZ-1); `run3_examples.csv` went from 173 to 233 rows. Existing examples keep their text.
- The rows were added to field 11 in `parts/`, then the run was rebuilt with `tools/run3_build.py`; its "want 2 to 4" warnings for these styles are expected.
- Row data, helper scripts and the photo check are in `research/depth-pass-1/` of the project files; the list is in `notes/depth_pass_1.md`.
- The library's front page, `library.json` and `library-data.js` were not regenerated: another session owned them. Run `publish_library.py` to refresh their counts.

## Depth pass 2 (22 December 2026)
- 52 new examples in 9 styles (PL-2, CZ-5, CZ-6, HU-3, HU-7, SI-2, HR-3, LV-1, LV-4); `run3_examples.csv` went from 233 to 285 rows. Existing examples keep their text.
- Same method as pass 1. Row data, helper scripts and the photo check are in `research/depth-pass-2/` of the project files; the list is in `notes/depth_pass_2.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Depth pass 3 (22 December 2026)
- 53 new examples in 9 styles (PL-1, PL-4, PL-5, CZ-2, SK-1, HU-4, LV-2, CZSK-1, SIHR-1); `run3_examples.csv` went from 285 to 338 rows. Every number and name in the new texts was checked against the cited pages. Existing examples keep their text.
- Same method as pass 1. Row data, helper scripts and the photo check are in `research/depth-pass-3/` of the project files; the list is in `notes/depth_pass_3.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Depth pass 4 (22 December 2026)
- 52 new examples in 9 styles (PL-3, SK-2, SK-4, HU-5, SI-1, HR-2, PLSK-1, SIHR-2, SIHR-3); `run3_examples.csv` went from 338 to 390 rows. Every number and name in the new texts was checked against the cited pages. Existing examples keep their text.
- Same method as pass 1. Row data, helper scripts and the photo check are in `research/depth-pass-4/` of the project files; the list is in `notes/depth_pass_4.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Depth pass 5 (22 December 2026)
- 31 new examples in 5 styles (CZ-3, SK-3, HU-2, HR-1, SKHU-1); `run3_examples.csv` went from 390 to 421 rows. Every number and name in the new texts was checked against the cited pages. Existing examples keep their text.
- Same method as pass 1. Row data, helper scripts and the photo check are in `research/depth-pass-5/` of the project files; the list is in `notes/depth_pass_5.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Pass 7, period photographs (22 December 2026)
- 23 of the 253 examples that linked only modern pictures now link period pictures (33 files), first in the photo line where they show the whole building or street. 11 examples that had no Commons picture at all now link one. No example was added or removed, and no other column changed.
- The search results, the picks and the scripts are in `research/depth-pass-7/` of the project files; the list, with the examples that still have none, is in `notes/depth_pass_7.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Pass 8, source check (22 December 2026)
- 510 cited pages requested again: 10 links repaired (5 of them to Internet Archive copies), 7 pages marked as removed, 17 passages corrected. No example was added or removed.
- 75 pages could not be read from the cloud machine and are listed in `notes/depth_pass_8.md`, with every correction. The scripts are in `research/depth-pass-8/` of the project files.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Pass 9, numbers in the style texts (22 December 2026)
- 844 statements with a number compared with their cited pages, 5 passages corrected or settled, 33 working notes taken out. No example was added or removed. Details in `notes/depth_pass_9.md`; scripts in `research/depth-pass-9/` of the project files.
- Numbers read from old scans deserve a look at the page image: the text layer misread one Dutch window pane (21½ for 27½ inches).

## Pass 10, map pins and exact pictures (22 December 2026)
- 391 pins compared with the coordinates on Commons; 19 examples now link the building itself, 21 have a new period picture. No example was added or removed. Details in `notes/depth_pass_10.md`; scripts in `research/depth-pass-10/` of the project files.
- When a building has no Commons category under its own name, look through the files and subcategories of its street and town: about sixty exact pictures were hidden there.

## Pass 11, what the buildings look like (22 December 2026)
- 54 of 77 short example texts now describe the building; 23 stay short because their pages say no more. No example was added or removed, and no link to a map or a picture changed. Details in `notes/depth_pass_11.md`; scripts in `research/depth-pass-11/` of the project files.

## Pass 12, open remarks (22 December 2026)
- 16 of 33 example texts with an open remark now give the answer; 17 keep it. No example was added or removed and no picture link changed. Details in `notes/depth_pass_12.md`; scripts in `research/depth-pass-12/` of the project files.

## Pass 13, building records (22 December 2026)
- 467 linked Commons categories compared with the texts; 8 texts and 3 photo lines changed. No example was added or removed. Details in `notes/depth_pass_13.md`; scripts in `research/depth-pass-13/` of the project files.

## Pass 14, what the photographs show (22 December 2026)
- 58 example texts gained a sentence on materials, colours, roof and shape, written from the linked photographs; 2 photo lines changed. No example was added or removed. Details in `notes/depth_pass_14.md`; scripts in `research/depth-pass-14/` of the project files.

## Pass 15, more of what the photographs show (22 December 2026)
- 84 example texts gained one to three sentences on materials, colours, roof and shape, written from the linked photographs; 4 photo lines changed. No example was added or removed. Details in `notes/depth_pass_15.md`; scripts in `research/depth-pass-15/` of the project files.

## Pass 16, real colour photographs of 1910 to 1929 (22 December 2026)
- 1 example now links colour photographs from the Musée Albert-Kahn collection on Commons, and 1 text says what they show. No example was added or removed and no link was taken away. Details in `notes/depth_pass_16.md`; scripts in `research/depth-pass-16/` of the project files.

## Pass 17, the war years (22 December 2026)
- 46 texts have a sentence on 1939 to 1946, and 27 examples link chosen photographs of those years. No example was added or removed and no link was taken away. Details in `notes/depth_pass_17.md`; scripts in `research/depth-pass-17/` of the project files.

## Pass 18, plain wording (22 December 2026)
- 14 example texts reworded; no example, picture or source link was added or removed. Details in `notes/depth_pass_18.md`; scripts in `research/depth-pass-18/` of the project files.

## Pass 19, sizes measured from the air (22 December 2026)
- 45 example texts and 7 styles carry measured sizes; no example, picture or source link was removed. Details in `notes/depth_pass_19.md`; scripts and raw counts in `research/depth-pass-19/` of the project files.

## Pass 20, the first photograph (22 December 2026)
- 124 examples now show the building itself in their first photograph. One link was replaced: the old one for the World Heritage church at Kwiatoń led to the newer Orthodox church of the same name, and the text cited that church too. Details in `notes/depth_pass_20.md`; scripts in `research/depth-pass-20/` of the project files.

## Pass 21, measured sizes in the Astra prompts (22 December 2026)
- 1 kit prompt changed: CZ-4. Old and new text in `notes/depth_pass_21.md`; scripts in `research/depth-pass-21/` of the project files.

## Slovenia, widened (23 December 2026)
- SI-3 to SI-16 are new, with 20 examples each; SI-1 and SI-2 have 20 each (20 more). `run3_styles.csv` went from 46 to 60 rows, and `run3_examples.csv` gained 300 rows. Build with `run3_build.py --expect 60`.
- Method: three surveys (`notes/si_survey_*.md`), one writer per style, then a second reader for every entry, all first photographs on contact sheets. Tools, briefs, entry texts and the scripts that put them in the chapter are in `research/at-ch-si-1/` of the project files; the list, the open points and the pages opened are in `notes/si_depth_1.md`.
- Next candidates if the chapter grows: the Ljubljana Baroque town house, the painted stone granary and hill farm, the Lower Styrian market-town house. Their building lists are in the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Poland, widened (23 December 2026)
- PL-9 to PL-24 are new, with 20 examples each; PL-1 to PL-8 are unchanged. `run3_styles.csv` went from 60 to 76 rows and `run3_examples.csv` from 721 to 1041. Build with `run3_build.py --expect 76`.
- Method: ten surveys (`notes/pl_survey_*.md`), one writer per style, a second reader for every text, all first photographs looked at. Tools, briefs and entry texts are in `research/be-fr-pl-1/` of the project files; the list, the open points and the pages opened are in `notes/pl_depth_1.md`.
- The five candidates named here at first (the domed Greek Catholic church, the Silesian Renaissance manor, the Białystok bare-brick town, the Lublin Renaissance church and the hop farm of Nowy Tomyśl) were added later the same day; see the next section.
- zabytek.pl answered with an error during the whole work: the record links were built from the open files of the institute and should be tried once when the site is back.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Poland, twenty buildings everywhere (23 December 2026, evening)
- PL-25 to PL-29 are new, with 20 examples each; PL-1 to PL-8 went from 10 to 20 each. Run 3 has 81 rows in `run3_styles.csv` and 1221 in `run3_examples.csv` after it. Build with `run3_build.py --expect 81`.
- Method: one writer per new style and four for the older ones, numbers compared with the cited pages by script, all first photographs looked at, no second reader. Tools, briefs and texts are in `research/pl-2/` of the project files; the list, the weak points and the pages opened are in `notes/pl_depth_2.md`.
- Next candidates if the chapter grows: the timber Uniate church of the Bug, the timber spa villa of the Carpathians, the crag castles of the Jura and the brick town gates of Pomerania; see "Considered" and the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Latvia, widened to 16 styles (23 December 2026)
- LV-5 to LV-16 are new, with 20 examples each; LV-1 to LV-4 went from 10 to 20 each. Run 3 has 93 rows in `run3_styles.csv` and 1501 in `run3_examples.csv` after it. Build with `run3_build.py --expect 93`.
- Method: three surveys, one writer per new style, two for the older ones, numbers compared with the cited pages by script, all first photographs looked at, and a second reader for every text. Tools, briefs and texts are in `research/lv-1/` of the project files; the list, the weak points and the pages opened are in `notes/lv_depth_1.md`, the surveys in `notes/lv_survey_*.md`.
- Next candidates if the chapter grows: the red-brick Liepāja of Paul Max Bertschy, the Lutheran country church of Courland, Daugavpils Fortress and the naval port Karosta; see "Considered" and the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Hungary, widened to 16 styles (24 December 2026)
- HU-8 to HU-16 are new, with 20 examples each; HU-1 to HU-7 have 20 each (75 more, three of them in place of examples without a photograph). Run 3 has 102 rows in `run3_styles.csv` and 1753 in `run3_examples.csv` after it. Build with `run3_build.py --expect 102`.
- Method: nine surveys (`notes/hu_survey_*.md`), one writer per new style, then a second reader for every text, all first photographs on contact sheets. Tools, briefs, entry texts and the scripts that put them in the chapter are in `research/pt-hu-hr-cz-1/` of the project files; the list, the open points and the pages opened are in `notes/hu_depth_1.md`.
- Next candidates if the chapter grows: the brick gas, light and power works of Budapest, the great Protestant church of the Plain, the corner-balcony town of Győr. Their building lists are in the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Croatia, widened to 16 styles (24 December 2026)
- HR-4 to HR-16 are new, with 20 examples each; HR-1 to HR-3 have 20 each (35 more, one of them in place of the grain store in Trieste). Run 3 has 115 rows in `run3_styles.csv` and 2047 in `run3_examples.csv` after it. Build with `run3_build.py --expect 115`.
- Method: eight surveys (`notes/hr_survey_*.md`), one writer per new style, then a second reader for every text, all first photographs on contact sheets. The state register can be searched offline with `hr.py`. Tools, briefs, entry texts and the scripts that put them in the chapter are in `research/pt-hu-hr-cz-1/` of the project files; the list, the open points and the pages opened are in `notes/hr_depth_1.md`.
- Next candidates if the chapter grows: the rock fortresses of the frontier, Varaždin's palaces, Bollé's neo-Gothic. Their building lists are in the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Czechia, widened to 16 styles (24 December 2026)
- CZ-7 to CZ-16 are new, with 20 examples each; CZ-1 to CZ-6 have 20 each (60 more). Run 3 has 125 rows in `run3_styles.csv` and 2307 in `run3_examples.csv` after it. Build with `run3_build.py --expect 125`. The code CZ-7 meant the sugar refinery in the notes of 20 December; it is now the border fortress.
- Method: eight surveys (`notes/cz_survey_*.md`), one writer per style, then a second reader for every text, all first photographs on contact sheets. The monument lists can be searched offline with `cz.py`; `czsize.py` measures buildings. Tools, briefs, entry texts and the scripts that put them in the chapter are in `research/pt-hu-hr-cz-1/` of the project files; the list, the open points and the pages opened are in `notes/cz_depth_1.md`.
- Next candidates if the chapter grows: the storeyed log house of the Kokořín country, the stone lookout tower with inn, the Haná farm with porch granary. Their building lists are in the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.
