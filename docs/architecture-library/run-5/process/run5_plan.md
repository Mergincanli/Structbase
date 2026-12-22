# Run 5 plan and log

Musti's brief: message of 21 December 2026, 23:42 Amsterdam time, in the project thread. Countries: UK, Ireland, Norway, Sweden, Finland, Estonia, Lithuania. Branch `feat/run-5-uk-nordics-baltics`; only `docs/architecture-library/run-5/` is written, plus new entries in `app/config/places.json` and `regions.json` if the build needs them, plus the fixed counts in `app/tests/` (Musti approved on a decision card, 21 December, 23:46). After the pull request: stop, and wait for Musti's go before Run 6 (Italy, Spain, Portugal).

Steps: 1 round 1 (ten researchers) · 2 fix the list (`run5_style_list.md`) · 3 round 2 (eleven researchers, `tools/run5_round2_prompts.md`) · 4 Commons check through the API in the built-in browser, saved as `research-notes/commons_verified.md` · 5 chapter writers (`tools/run5_writer_brief.md`) into `parts/` · 6 digest, then the finish writer (`tools/run5_finish_brief.md`) · 7 `parts/00_method.md`, `tools/run5_build.py`, `tools/check_links.py` · 8 split into chapters and `styles/` with the publish script's own functions, run-5 folder only · 9 app tests and build, map pins · 10 pull request and report.

## Facts to report at the end
- The styles CSVs of Runs 1 to 3 have 34 columns, not 35; Run 5 matches the 34.
- `library.json`, the library README and `publish_library.py` are not touched, so the app shows Run 5 as "Run 5" until someone adds its title there.

## Log (UTC)
- 21 Dec 22:43: brief received. 22:47–22:57: round 1, 181 searches and 364 fetches. 22:59: list fixed (57 IDs, 8 provisional).
- 21 Dec 23:03–23:15: round 2, eleven researchers; the page-reading limit (400 an hour, shared, one refilled every 9 seconds) ran out and nine stopped early. 23:24–23:43: gap pass, four researchers, 160 pages (`tools/run5_round2b_prompts.md`). 23:45: list final, 56 entries (`run5_style_list.md`).
- 21 Dec 23:00–23:52: Commons check, 255 categories, in the built-in browser on Musti's computer (`research-notes/commons_verified.md`).
- 21 Dec 23:55: ten chapter writers started; each saves its chapter to `parts/`.
- 22 Dec 00:04: all chapters written; the two halves of the United Kingdom chapter merged. An independent reader compared about 1,000 cited statements with the notes: two wrong statements, two dropped cautions and several inferred "standing" remarks, all corrected. 00:15: finish written by two writers.
- 22 Dec, from 00:14: method chapter, first full build (56 styles, 34 columns; 0 links outside the opened logs). One more example each for SP-1 and SP-4 (`research-notes/top_up_spotlights.md`): 214 examples.
- 22 Dec: split into chapters and style files with `tools/run5_publish.py`. 35 new places in `app/config/places.json`; the app build reports 223 entries, 791 examples, 0 dropped, 0 off the map. Fixed counts in `app/tests/` updated.
- 22 Dec 00:25: 27 of 30 data tests pass. The other three, two browser checks and what would fix them were put to Musti on a decision card, because they need more than a new count. The pull request waits for that answer.
