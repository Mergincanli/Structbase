# Run 6: how to carry on

State on 22 December 2026: research, chapters, fact check, CSVs and style files are finished on branch `feat/run-6-southern-europe`, which is stacked on Run 5's branch. The list and its reasons are in `run6_style_list.md`, the fact-check logs in `fact-check/`.

**To change an entry:** edit the chapter in `parts/`, then from `tools/` run

1. `python3 run6_build.py --expect 29`
2. `python3 check_links.py /tmp/run6_build/run6_report.md` (0 links outside the opened logs)
3. `python3 run6_publish.py` (writes only inside `run-6/`)

Never edit the chapters, `styles/` or CSVs at the top of `run-6/` by hand: they are generated.

**Commons.** The categories were found by web searches limited to Commons (`tools/commons_brief.md` explains how), because the container cannot reach Commons and the desktop app's browser was offline. The app's Photo index workflow then read the Commons API for every link of the CSVs, and `tools/note_photo_index.py` folded its result into `research-notes/commons_verified.md` (empty redirects dropped, years of old pictures added). After new links: push the CSVs, wait for the workflow, run that script and `fill_commons.py`, then build again. The doubtful matches are listed in `commons_verified.md`.

**Left for whoever owns the shared files** (Run 6 was not allowed to touch them): add Run 6 to `RUNS` and its three countries to `COUNTRIES` in `docs/architecture-library/process/publish_library.py` (copy `RUN` from `tools/run6_publish.py`) and run it, so that `library.json`, the library README and the root README name the run; short card names, border name ES-PT and a drawing line per entry in `app/config/`.

**Gaps worth another round:** window sizes and roof pitches almost everywhere; the halls of the Portuguese works (PT-7, Low confidence); storey heights of the arcaded houses above the arcade (IT-3), of Seville's Regionalist houses (ES-7) and of Lisbon's Streamline buildings (PT-6).

## Portugal, widened (23 December 2026)
- PT-8 to PT-16 are new, with 20 examples each; PT-1 to PT-7 have 20 each (113 more). Build with `run6_build.py --expect 68`; `run6_examples.csv` gained 293 rows.
- Method: nine surveys (`research-notes/pt_survey_*.md`), one writer per style, then a second reader for every entry, all first photographs on contact sheets. Tools, briefs, entry texts and the scripts that put them in the chapter are in `research/pt-hu-hr-cz-1/` of the project files; the list, the open points and the pages opened are in `research-notes/pt_depth_1.md`.
- Next candidates if the chapter grows: the buttress church of the Alentejo, the black-stone front of São Miguel, the Romanesque church of the Tâmega. Their building lists are in the survey notes.

## Spain, widened (31 December 2026)
- ES-9 to ES-28 are new; ES-1 to ES-8 got 110 more buildings. Build with `run6_build.py --expect 88`; `run6_examples.csv` gained 467 rows.
- The new entries stand in `parts/11_spain.md` like all others, so edit them there. The compact sheets, building lists and scripts they were made from are in `research/spain-iceland-malta/` of the project files; the pages opened are in `research-notes/es_depth_1.md`.
- Thin spots: storey heights and window sizes of nearly all new styles; buildings of ES-22 (11) and ES-9 (13); Commons pages for the houses of El Cabanyal (ES-12), the emigrants' villas (ES-15) and Ferrol (ES-3), where searches found none.
- Next candidates if the chapter grows: the *barraca* of Valencia, the cave houses of Guadix, Toledo's brick-and-rubble houses, the *colonias* of cheap houses.
