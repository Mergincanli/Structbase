# Run 5: how to carry on

State on 22 December 2026: research, chapters, CSVs and style files are finished on branch `feat/run-5-uk-nordics-baltics`. Read `run5_plan.md` for the log and `run5_style_list.md` for the list.

**To change an entry:** edit the chapter in `parts/`, then from `tools/` run

1. `python3 run5_build.py --parts ../parts --build /tmp/run5_build --expect 102`
2. `python3 check_links.py /tmp/run5_build/run5_report.md` (0 links outside the opened logs)
3. `python3 run5_publish.py` (writes only inside `run-5/`)

Never edit the chapters, `styles/` or CSVs at the top of `run-5/` by hand: they are generated.

**The United Kingdom was widened on 22 December 2026** to 16 styles with 20 or 21 buildings each. What was added, what was not found and every page that was opened: `research-notes/uk_depth_1.md`; the regional surveys with the candidates that were not used: `research-notes/uk_survey_*.md`.

**Sweden was widened on 22 December 2026** to 16 styles with 20 or 21 buildings each (308 more). What was added, what was not found and every page that was opened: `research-notes/se_depth_1.md`; the two regional surveys with the candidates that were not used: `research-notes/se_survey_south.md` and `se_survey_north.md`. Tools and texts: `research/dk-se-1/` of the project files.

**Lithuania was widened on 23 December 2026** to 16 styles with 20 buildings each (296 more). What was added, what was not found and every page that was opened: `research-notes/lt_depth_1.md`; the four surveys with the candidates that were not used: `research-notes/lt_survey_*.md`. Tools and texts: `research/lt-1/` of the project files.

**Norway was widened on 23 December 2026** to 16 styles with 20 buildings each (300 more). What was added, what was not found and every page that was opened: `research-notes/no_depth_1.md`; the four surveys with the candidates that were not used: `research-notes/no_survey_*.md`. Tools and texts: `research/no-1/` of the project files.

**Sweden was widened again on 23 December 2026** to 24 styles: SE-17 to SE-24, 20 buildings each. What was added, what was not found and every page that was opened: `research-notes/se_depth_2.md`; the building lists of what is still unused are in the two surveys of 22 December. Tools and texts: `research/dkse-2/` of the project files.

**Left for whoever owns the shared files** (Run 5 was not allowed to touch them):

- Add Run 5 to `RUNS` in `docs/architecture-library/process/publish_library.py` (copy `RUN` from `tools/run5_publish.py`) and run it, so that `library.json`, the library README and the root README name the run. Its `COUNTRIES` list also needs the seven new countries.
- `app/config/names.json`: short card names for UK-6, NO-2, SE-4, UKIE-2 and NOSE-2.
- `app/config/regions.json`: names for the borders GB-IE, NO-SE, SE-FI and EE-LV.
- `app/config/drawings.json`: a drawing line for each of the 56 entries; until then the app draws them from keywords.
- The Photo index workflow has to run once on `main` before Run 5's cards show photographs.

**Gaps worth another round:** measured storey heights almost everywhere; Narva's Baroque house (EE-6), Low confidence; seven examples without a Commons category (listed in `parts/00_method.md`).

**Next run:** Run 6 (Italy, Spain, Portugal) starts only when Musti says so, on its own branch, in `run-6/`.
