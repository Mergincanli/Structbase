# Continuation after Run 1 (written 17 December 2026, about 22:50 UTC)

## Where things stand
- **Run 1 delivered at checkpoint 3** (17 Dec, about 22:50 UTC). Claude Doc "Reference library Run 1: building styles of the Low Countries, France and Denmark": https://claude.ai/artifact/UoSTCgNXYUpFkxSCw7Ef5L (doc id `e122a476-b6fa-49db-8790-6a86a344c6bb`; one tab, file `eb6423ce-09cc`, body node `6d50e4a0-482d` imported from `run1_report.docx`; the birth title node `43ef79a1-3228` is stored out of view).
- Files in this folder: `run1_report.md` and `.docx` (121,731 words; 3,549 checked links, none outside the opened logs), `run1_styles.csv` (57 rows, 34 columns), `run1_examples.csv` (178 rows), `parts/` (00_method, 10–14 countries, 20–22 shared, 30 spotlights, 40 finish, digest), `notes/` (round 1, round 2, `commons_verified.md` with 206 checked Commons links), `tools/`.
- Ten to build first: BE-4, FR-8, DK-5, FR-4, NL-4, FR-7, BE-5, NL-6, BEFR-2, LU-3. No source documents a green copper mansard corner as such; the finish treats it as a design choice (FR-4) beside DK-5's copper corner crowns.
- **Paused until Musti says continue.** Next is Run 2 (Germany, Austria, Switzerland).
- Also done on 17 Dec: Run 4's `run4_village_types.csv` had 41 source links cut at a parenthesis; rebuilt and replaced, and `run-4/tools/run4_build.py` fixed.

## START HERE: Run 2
1. Read project memory (`research-runs.md`, `research-tooling.md`, `commons-browser-route.md`, `working-preferences.md`, `art-style-and-kit-spec.md`), then `/mnt/project-files/research/runs-1-3-rules.md` (binding) and the Run 2 block of `/mnt/project-files/research/runs-1-3-base-prompt.md`.
2. Scope after the rules: Germany, Austria, Switzerland; at most 8 archetypes each, fewer if not truly distinct; up to 4 shared styles per pair; up to 4 spotlights; same era rules as Run 1. Run 2 owns the pairs among DE, AT and CH and their pairs with PL, CZ, SK, HU and SI (northern Italy only through genuine overlaps such as Ticino or South Tyrol). Pairs with NL, BE, LU, FR and DK are Run 1's: point back to them (NLDE-1 to 3, LUDE-1, FRDE-1 to 3, FRCH-1, DKDE-1 and 2) rather than repeat them.
3. Reuse Run 1's machinery, renamed for Run 2 (`tools/`): research brief, round-2 brief, writer brief and prompts, finish brief, `run1_build.py` (change ENTRY_FILES, TITLE and the expected count), `run1_digest.py`, `run1_commons_build.py`, and `check_links.py` (in `/home/claude/tools/`; if the container was reset, copy it from `run-4/tools/`). Notes go in a new folder under `/home/claude/research_notes/` and are copied to `/mnt/project-files/research/run-2/notes/` as soon as they exist.
4. What worked: round 1 with six researchers (about 30 searches and 55 fetches each); fix the list and show it to Musti without waiting; check Commons candidates through the Commons API in the cloud browser (pace the calls: about 17 quick calls hit the rate limit); round 2 in a fresh turn; chapter writers in parallel (35 to 56 minutes each; all ran 20 to 40 per cent over their word targets, which was accepted); digest; finish writer (about 45 minutes); the coordinator writes `00_method.md`; build, link check, pandoc, then Word import into a new Claude Doc (guide topic.imports: birth batch with a title line, upload the .docx to the doc, blob, one batch that creates the prose node from the blob and points the tab at it).
5. Saving: Musti asked on 17 Dec for a save to project files at least every 30 minutes. Writers copy their chapter to `run-N/parts/` after each entry; the coordinator copies notes and outputs to project files as soon as they exist.
6. Publishing (since 18 Dec): after each run's checkpoint, and after any fix to an earlier run, publish to the GitHub repo Structbase (https://github.com/Mergincanli/Structbase, attached to the project; see memory `github-repo.md`). Add the run to RUNS in `/mnt/project-files/repo-sync/publish_library.py` (and take it out of PLANNED), run `python3 publish_library.py <clone>`, update the hand-written root README table (copy in `repo-sync/README.md`), commit with the session attribution lines and push. Musti's rule: everything under `docs/architecture-library/run-N/`, chapter files with the CSVs beside them. The repo is public: Musti chose to keep it public on 18 Dec.

## 20 December 2026: Commons check through the Commons API
- Every Commons category and file on the photo lines was read again through the Commons API from a cloud helper signed in to Commons (16:00 to 16:22 UTC), and Commons was searched for every example with no link. Counts were refreshed, each category's note now gives how many files carry a year before 1946 in their date field and the latest such year, and subcategories whose titles mark old views were added. 59 of the 83 examples that had no Commons link now link a category (24 say "none found"); 154 of 178 examples link Commons. The build now keeps the next pair's bold heading out of the last `f14_confidence` cell (9 cells changed).
- New notes file: `notes/commons_verified_2.md` (with its LINK LOG); new bullet in `parts/00_method.md`. Link check: 0 URLs outside the opened logs. Nobody has looked at the photographs.
- Tools, choices and the line-by-line review: `research/commons-gaps/` (README there; published under `process/commons-gaps/`). This run's Claude Doc is in Musti's other account and was not updated; the repo copy and the project files were.

## Depth pass 1 (21 December 2026)
- 79 new examples in 12 styles (NL-1, NL-4, NL-6, BE-4, BE-5, FR-4, FR-7, FR-8, DK-5, NLDE-3, BEFR-2, FRDE-1); `run1_examples.csv` went from 178 to 257 rows. Existing examples keep their text.
- The rows were added to field 11 in `parts/`, then the run was rebuilt with `tools/run1_build.py`; its "want 2 to 4" warnings for these styles are expected.
- Row data, helper scripts and the photo check are in `research/depth-pass-1/` of the project files; the list is in `notes/depth_pass_1.md`.
- The library's front page, `library.json` and `library-data.js` were not regenerated: another session owned them. Run `publish_library.py` to refresh their counts.

## Depth pass 2 (22 December 2026)
- 75 new examples in 12 styles (NL-5, NL-7, BE-2, BE-7, BE-8, LU-2, LU-3, FR-6, DK-6, DK-7, LUFR-1, FRDE-2); `run1_examples.csv` went from 257 to 332 rows. Existing examples keep their text.
- Same method as pass 1. Row data, helper scripts and the photo check are in `research/depth-pass-2/` of the project files; the list is in `notes/depth_pass_2.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Depth pass 3 (22 December 2026)
- 79 new examples in 12 styles (NL-2, BE-1, BE-3, LU-1, FR-1, FR-2, FR-5, DK-1, DK-3, DK-8, BEFR-1, FRMC-1); `run1_examples.csv` went from 332 to 411 rows. Every number and name in the new texts was checked against the cited pages. Existing examples keep their text.
- Same method as pass 1. Row data, helper scripts and the photo check are in `research/depth-pass-3/` of the project files; the list is in `notes/depth_pass_3.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Depth pass 4 (22 December 2026)
- 77 new examples in 12 styles (NL-3, NL-8, BE-6, FR-3, DK-2, DK-4, NLBE-1, BELU-1, FRCH-1, FRIT-1, FRES-1, DKDE-2); `run1_examples.csv` went from 411 to 488 rows. Every number and name in the new texts was checked against the cited pages. Existing examples keep their text.
- Same method as pass 1. Row data, helper scripts and the photo check are in `research/depth-pass-4/` of the project files; the list is in `notes/depth_pass_4.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Depth pass 5 (22 December 2026)
- 35 new examples in 5 styles (NLDE-1, NLDE-2, LUDE-1, FRDE-3, DKDE-1); `run1_examples.csv` went from 488 to 523 rows. Every number and name in the new texts was checked against the cited pages. Existing examples keep their text.
- Same method as pass 1. Row data, helper scripts and the photo check are in `research/depth-pass-5/` of the project files; the list is in `notes/depth_pass_5.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Pass 7, period photographs (22 December 2026)
- 35 of the 247 examples that linked only modern pictures now link period pictures (48 files), first in the photo line where they show the whole building or street. 10 examples that had no Commons picture at all now link one. No example was added or removed, and no other column changed.
- The search results, the picks and the scripts are in `research/depth-pass-7/` of the project files; the list, with the examples that still have none, is in `notes/depth_pass_7.md`.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Pass 8, source check (22 December 2026)
- 537 cited pages requested again: 26 links repaired (11 of them to Internet Archive copies), 6 pages marked as removed, 22 passages corrected. No example was added or removed.
- 42 pages could not be read from the cloud machine and are listed in `notes/depth_pass_8.md`, with every correction. The scripts are in `research/depth-pass-8/` of the project files.
- The library's front page, `library.json` and `library-data.js` were again not regenerated.

## Pass 9, numbers in the style texts (22 December 2026)
- 922 statements with a number compared with their cited pages, 9 passages corrected or settled, 2 working notes taken out. No example was added or removed. Details in `notes/depth_pass_9.md`; scripts in `research/depth-pass-9/` of the project files.
- Numbers read from old scans deserve a look at the page image: the text layer misread one Dutch window pane (21½ for 27½ inches).

## Pass 10, map pins and exact pictures (22 December 2026)
- 469 pins compared with the coordinates on Commons; 29 examples now link the building itself, 46 have a new period picture. No example was added or removed. Details in `notes/depth_pass_10.md`; scripts in `research/depth-pass-10/` of the project files.
- When a building has no Commons category under its own name, look through the files and subcategories of its street and town: about sixty exact pictures were hidden there.

## Pass 11, what the buildings look like (22 December 2026)
- 70 of 101 short example texts now describe the building; 31 stay short because their pages say no more. No example was added or removed, and no link to a map or a picture changed. Details in `notes/depth_pass_11.md`; scripts in `research/depth-pass-11/` of the project files.

## Pass 12, open remarks (22 December 2026)
- 14 of 40 example texts with an open remark now give the answer; 26 keep it. No example was added or removed and no picture link changed. The Enschede mill is now named Jannink mill, with a corrected map link. Details in `notes/depth_pass_12.md`; scripts in `research/depth-pass-12/` of the project files.

## Pass 13, building records (22 December 2026)
- 549 linked Commons categories compared with the texts; 4 texts and 11 photo lines changed. No example was added or removed. Details in `notes/depth_pass_13.md`; scripts in `research/depth-pass-13/` of the project files.

## Pass 14, what the photographs show (22 December 2026)
- 70 example texts gained a sentence on materials, colours, roof and shape, written from the linked photographs; 3 photo lines changed. No example was added or removed. Details in `notes/depth_pass_14.md`; scripts in `research/depth-pass-14/` of the project files.

## Pass 15, more of what the photographs show (22 December 2026)
- 73 example texts gained one to three sentences on materials, colours, roof and shape, written from the linked photographs; 4 photo lines changed. No example was added or removed. Details in `notes/depth_pass_15.md`; scripts in `research/depth-pass-15/` of the project files.

## Pass 16, real colour photographs of 1910 to 1929 (22 December 2026)
- 50 examples now link colour photographs from the Musée Albert-Kahn collection on Commons, and 49 texts say what they show. No example was added or removed and no link was taken away. Details in `notes/depth_pass_16.md`; scripts in `research/depth-pass-16/` of the project files.

## Pass 17, the war years (22 December 2026)
- 43 texts have a sentence on 1939 to 1946, and 28 examples link chosen photographs of those years. No example was added or removed and no link was taken away. Details in `notes/depth_pass_17.md`; scripts in `research/depth-pass-17/` of the project files.

## Pass 18, plain wording (22 December 2026)
- 27 example texts reworded; no example, picture or source link was added or removed. Details in `notes/depth_pass_18.md`; scripts in `research/depth-pass-18/` of the project files.

## Pass 19, sizes measured from the air (22 December 2026)
- 172 example texts and 41 styles carry measured sizes; no example, picture or source link was removed. Details in `notes/depth_pass_19.md`; scripts and raw counts in `research/depth-pass-19/` of the project files.

## Pass 20, the first photograph (22 December 2026)
- 143 examples now show the building itself in their first photograph. No link was removed. Details in `notes/depth_pass_20.md`; scripts in `research/depth-pass-20/` of the project files.

## Pass 21, measured sizes in the Astra prompts (22 December 2026)
- 8 kit prompts changed: NL-4, NL-6, BE-4, BE-5, FR-4, FR-7, FR-8, BEFR-2. Old and new text in `notes/depth_pass_21.md`; scripts in `research/depth-pass-21/` of the project files.

## The Netherlands, widened (22 December 2026)
- NL-9 to NL-20 are new, with 20 examples each; NL-1 to NL-8 have 20 each (82 more). `run1_styles.csv` went from 57 to 69 rows and `run1_examples.csv` from 523 to 845. Build with `run1_build.py --expect 69`.
- Method: seven surveys (`notes/nl_survey_*.md`), one writer per style, a second reader for every text, all first photographs on contact sheets, every photo year compared with Commons. Tools, briefs and entry texts are in `research/netherlands-1/` of the project files; the list and the open points are in `notes/nl_depth_1.md`.
- Next candidates if the chapter grows: Dudok's brick cubism, the mill town, the fortress town, the water tower; their building lists are in the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Denmark, widened (22 December 2026)
- DK-9 to DK-16 are new, with 20 or 21 examples each; DK-1 to DK-8 have 20 or 21 each (87 more). `run1_styles.csv` went from 69 to 77 rows and `run1_examples.csv` from 845 to 1098. Build with `run1_build.py --expect 77`.
- Method: two surveys (`notes/dk_survey_jutland.md`, `notes/dk_survey_islands.md`), one writer per style, a check of every number against the cited page, all first photographs on contact sheets. Tools, briefs and entry texts are in `research/dk-se-1/` of the project files; the list, the open points and the pages opened are in `notes/dk_depth_1.md`.
- Next candidates if the chapter grows: the manor on its moat, the Fanø skipper's house, Dragør, the railway station; their building lists are in the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Belgium, widened (23 December 2026)
- BE-9 to BE-24 are new, with 20 examples each; BE-1 to BE-8 are unchanged. `run1_styles.csv` went from 77 to 93 rows and `run1_examples.csv` from 1098 to 1418. Build with `run1_build.py --expect 93`.
- Method: eight surveys (`notes/be_survey_*.md`), one writer per style, a second reader for every text, all first photographs looked at. Tools, briefs and entry texts are in `research/be-fr-pl-1/` of the project files; the list, the open points and the pages opened are in `notes/be_depth_1.md`.
- Next candidates if the chapter grows: the drying kiln (*ast*), the Scheldt Gothic crossing-tower church, the flint church of the County of Loon, the welfare colony of Merksplas and Wortel; their building lists are in the survey notes.
- BEFR-1 now points to BE-19: Tournai does have whole rows of brick and limestone houses of the late 17th century.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## France, widened (23 December 2026)
- FR-9 to FR-24 are new, with 20 examples each; FR-1 to FR-8 are unchanged. `run1_styles.csv` went from 93 to 109 rows and `run1_examples.csv` from 1418 to 1738. Build with `run1_build.py --expect 109`.
- Method: ten surveys (`notes/fr_survey_*.md`), one writer per style, a second reader for every text, all first photographs looked at. Tools, briefs and entry texts are in `research/be-fr-pl-1/` of the project files; the list, the open points and the pages opened are in `notes/fr_depth_1.md`.
- Next candidates if the chapter grows: the southern brick Gothic fortress-church, the black lava-stone town, Toulouse, the bell-domed church of the Franche-Comté, the Canal du Midi; their building lists are in the survey notes.
- The search service of the heritage data platform (`api.pop.culture.gouv.fr`) asks robots to stay away and was not used; several regional inventory sites refuse automated readers and were left alone.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Luxembourg, widened (23 December 2026)
- LU-4 to LU-21 are new, with 20 examples each (LU-14 has 16); LU-1 to LU-3 grew to 20 each (31 more). `run1_styles.csv` went from 109 to 127 rows and `run1_examples.csv` from 1738 to 2125. Build with `run1_build.py --expect 127`.
- Method: nine surveys (`notes/lu_survey_*.md`), one writer per style, a second reader for every text, all first photographs looked at. Tools, briefs and entry texts are in `research/lu-ch-fr-1/` of the project files; the list, the open points and the pages opened are in `notes/lu_depth_1.md`.
- Next candidates if the chapter grows: the Mondorf spa town, the village presbytery, the interwar house with bay window, the parish church of the state architects; their building lists are in the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## Denmark, widened again (23 December 2026)
- DK-17 to DK-24 are new, with 20 examples each; DK-1 to DK-16 are unchanged. `run1_styles.csv` went from 127 to 135 rows and `run1_examples.csv` from 2125 to 2285. Build with `run1_build.py --expect 135`.
- Method: the two surveys of 22 December, one writer per style, a second reader for every text, all first photographs looked at. Tools, briefs and entry texts are in `research/dkse-2/` of the project files; the list, the open points and the pages opened are in `notes/dk_depth_2.md`.
- The three churches Østerlars, Sankt Ols (Olsker) and Horne stand in both DK-10 and DK-20, so that DK-20 shows all seven round churches.
- DK-24 was first meant for the seaweed-roofed farm of Læsø; too few of those houses have a free photograph.
- Next candidates if the chapter grows: the water tower, the harbour warehouses of Copenhagen, the brick classicism of Varde and Ribe, the dune farm of West Jutland; their building lists are in the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## France, widened again (24 December 2026)
- FR-25 to FR-31 are new, with 20 examples each; FR-1 to FR-8 grew to 20 each (84 more), and a few of their sentences were corrected on the way. `run1_styles.csv` went from 135 to 142 rows and `run1_examples.csv` from 2285 to 2509. Build with `run1_build.py --expect 142`.
- Method: the ten surveys of 23 December, one writer per style, a second reader for every text, all first photographs looked at. Tools, briefs and entry texts are in `research/lu-ch-fr-1/` of the project files; the list, the open points and the pages opened are in `notes/fr_depth_2.md`.
- Next candidates if the chapter grows: the white stone house with stepped gables of the Soissonnais, the granite merchant's house of Brittany; their building lists are in the survey notes.
- The library's front page, `library.json` and `library-data.js` were not regenerated.

## The grand casino and the Kurhaus (30 December 2026)
- New: FRDE-4 (12 examples), FR-32 (20) and NLBE-2 (7). `run1_styles.csv` went from 142 to 145 rows. Build with `run1_build.py --expect 145`.
- `40_finish.md` has a section 4 with Astra kit prompts for FRDE-4 and FR-32. `run1_build.py` puts them in the CSV without a build-first rank and without a concept sheet; the ten of section 3 stay as they are.
- Notes, open points and pages: `notes/casino_kurhaus_1.md`. Entry texts and tools: `research/casino-kurhaus-1/` of the project files.
