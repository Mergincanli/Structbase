# Run 7: how to carry on

State on 22 December 2026: research, chapters, fact check, CSVs and style files are finished on branch `feat/run-7-eastern-europe`, which is stacked on Run 6's branch. The list and its reasons are in `run7_style_list.md` (read its "From" column before you open a round-1 note: RS codes are Russian Soviet types, not Serbia), the fact-check logs in `fact-check/`.

**To change an entry:** edit the chapter in `parts/`, then from `tools/` run

1. `python3 run7_build.py --expect 42`
2. `python3 check_links.py /tmp/run7_build/run7_report.md` (0 links outside the opened logs)
3. `python3 run7_publish.py` (writes only inside `run-7/`)

Never edit the chapters, `styles/` or CSVs at the top of `run-7/` by hand: they are generated.

**Commons.** The categories were found by web searches limited to Commons (`tools/commons_brief.md` explains how), because the container cannot reach Commons and the desktop app's browser was offline. The app's Photo index workflow reads the Commons API for every link of the CSVs after a push, and `tools/note_photo_index.py` folds its result into `research-notes/commons_verified.md` (empty redirects dropped, years of old pictures added). After new links: push the CSVs, wait for the workflow, run that script and `fill_commons.py`, then build again. The doubtful matches are listed in `commons_verified.md`.

**Left for whoever owns the shared files** (Run 7 was not allowed to touch them): add Run 7 to `RUNS` and its five countries to `COUNTRIES` in `docs/architecture-library/process/publish_library.py` (copy `RUN` from `tools/run7_publish.py`) and run it, so that `library.json`, the library README and the root README name the run; short card names, border names and a drawing line per entry in `app/config/`.

**Gaps worth another round:** window sizes and roof pitches almost everywhere; Derzhprom's real storey height (UA-1, now a guess); hall heights and a second site for the interwar works (RO-8, Low confidence); storeys of the national styles of Sofia and Belgrade (BG-2, SR-1); a full-size Dinaric log house with a plan (SR-3); any sawtooth hall or green copper mansard that stood in the 1930s in the five countries.

## The Romanian casinos (30 December 2026)
- RO-9 (spa and seaside casino, 6 examples) is new; Constanța left the "considered" list. `run7_styles.csv` went from 41 to 42 rows. Notes and pages: `research-notes/casino_kurhaus_1.md`.
- The sea casinos of Burgas and Varna are in Bulgaria's "considered" list.
