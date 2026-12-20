[Structbase](../../README.md) › Architecture library

# Architecture library

A reference library of real European building styles and WW2-era village types, researched for a hand-painted "living comic" game set in an alt-history dieselpunk Europe. Each entry says how a style or village type looked in the 1940s, closely enough to draw it and to build it as a modular kit on a 400 × 350 cm grid, and links to real places, to Wikimedia Commons pages and to its sources.

## Runs

| Run | Scope | Status | Entries | Folder |
| --- | --- | --- | --- | --- |
| 1 | Netherlands, Belgium, Luxembourg, France and Denmark | Done, 17 December 2026 | 57 styles, 178 example places | [run-1/](run-1/README.md) |
| 2 | Germany, Austria and Switzerland | Done, 18 December 2026 | 42 styles, 144 example places | [run-2/](run-2/README.md) |
| 3 | Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia and Latvia | Done, 20 December 2026 | 46 styles, 173 example places | [run-3/](run-3/README.md) |
| 4 | WW2 Western Front villages, 1944–45 | Done, 16 December 2026 | 22 village types, 82 example places | [run-4/](run-4/README.md) |

## Visual browser

Open **[index.html](index.html)** in a web browser after downloading or cloning the repo. It shows every entry as a card with live Wikimedia Commons photos, filters by run, country, era, category and confidence, and copies the Nano Banana 3, concept-sheet and Astra prompts with one click. It reads `library-data.js`, which this folder's publish script builds from the CSVs, so it also works when opened straight from disk; the photos need an internet connection.

The photos load from Wikimedia Commons as you browse. Every run checked them by file counts and the dates in the files' metadata, through the Commons API on 20 December 2026, so nobody has looked at them yet: judge each one yourself, and remember that a Commons category can also hold modern photographs of rebuilt places.

## How to find things

- **One style or village type:** `run-N/styles/<CODE>.md`, for example [run-1/styles/NL-6.md](run-1/styles/NL-6.md) (Amsterdam School) or [run-4/styles/NOR-1.md](run-4/styles/NOR-1.md) (Cotentin bocage village). Each run's README lists its codes.
- **One chapter:** `run-N/NN_<chapter>.md`, for example [run-1/05_france.md](run-1/05_france.md).
- **Data:** the CSV files in each run folder, one row per entry and one row per example place.
- **The whole report:** `run-N/full-report/`, as Markdown and as Word.
- **How it was made:** `run-N/research-notes/` (the raw notes, each with its log of opened pages), `run-N/process/` (plans, briefs, prompts, build scripts), and [process/](process/) for the prompt and rules shared by Runs 1 to 3, the original plan and the script that builds this folder.

## Rules the data follows

- Every source and photo link points to a page a researcher actually opened, and a script checked this before each release. Google Maps and Google Images links are searches built from names, never coordinates.
- Wikimedia Commons links were checked through the Commons database: that each page exists, how many files it holds, and the captions and dates of single files. On 20 December 2026 a script went over every run again through the Commons API: each category's file count, parent categories and redirects, the date fields of up to 500 files per category, and a search for every example without a Commons link. Run 1 now links a Commons page for 154 of its 178 examples, Run 2 for 137 of 144, Run 3 for 158 of 173 and Run 4 for all 82; the others say what was searched for. Nobody has looked at the photographs themselves.
- What could not be found online is listed in each run's "Not documented online" chapter, and under each entry, with where to look instead.
- Runs 1 to 3 cover buildings up to 1939, as they stood in the 1940s: no post-1945 work, no International Style glass boxes, Brutalism or prefab slabs. Run 4 covers villages as they were fought over in 1944–45.
- Every art prompt keeps flags and insignia blank or blurred.

## The CSV layout

- **Runs 1 to 3** share one layout. `runN_styles.csv`: code, style name, local term, category, country or group, shared pair, at a glance, confidence, the fourteen fields (`f01_name_local_term` to `f14_confidence`, with `f12_nano_banana_prompt`), palette, street furniture, kit fit, real storey against the 350 cm grid, example names, then the Google Maps, Commons, Google Images and source links (several in one cell, separated by ` | `), build-first rank, concept-sheet prompt and Astra kit prompt. `runN_examples.csv`: style code and name, example, area, why this example, Google Maps link, Commons links, Commons check note, Google Images link.
- **Run 4** has its own layout: id, type name, kind, region, typical places, fought over, confidence, eleven fields (`f01_name_region_places` to `f11_sources_confidence`, with `f10_nano_banana_prompt`), example places, the link columns (with `photo_links_1940s` for Commons), build-first rank, concept-sheet and Astra prompts, and the vegetation, props and shared kit pieces of the five types to build first. `run4_examples.csv` has one row per place, as above.

## How it is kept up to date

The working copy lives in the Claude project's files. After each run's checkpoint, and whenever an earlier run is corrected, `process/publish_library.py` rebuilds this folder from it: it splits each report into chapter and entry files, copies the CSVs byte for byte, regenerates the READMEs and the browser's data file, and lists any file that is no longer made. The change is then committed with a message that says what changed.
