# Structbase
A database for historical European structures with distinct architectural styles

It holds a reference library of real European building styles and WW2-era village types, researched so that they can be drawn and built as modular kits for a hand-painted "living comic" game set in an alt-history dieselpunk Europe. Every entry links to real places, to checked Wikimedia Commons photo pages and to its sources.

## Status (last updated 18 December 2026)

| Run | Scope | Status | Report | Data |
| --- | --- | --- | --- | --- |
| 4 | WW2 Western Front villages, 1944–45: Normandy, Picardy and the Nord, the Ardennes, the southern Netherlands, Alsace-Lorraine, the Rhineland, Bavaria | Done, 16 Dec 2026 | `research/run-4/run4_report.md` and `.docx` | `run4_village_types.csv` (22 rows), `run4_examples.csv` (82 rows) |
| 1 | Netherlands, Belgium, Luxembourg, France, Denmark, and the styles they share with their neighbours | Done, 17 Dec 2026 | `research/run-1/run1_report.md` and `.docx` | `run1_styles.csv` (57 rows), `run1_examples.csv` (178 rows) |
| 2 | Germany, Austria, Switzerland | Next | | |
| 3 | Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia, Latvia | Planned | | |

## What is where

- `research/README.md`: the original plan for the four runs and the workflow after the research.
- `research/runs-1-3-base-prompt.md` and `research/runs-1-3-rules.md`: the prompt and the binding rules for Runs 1 to 3 (era, caps per country, shared styles, the kit grid).
- `research/HANDOVER-PROMPT.md`: the handover prompt used when the research moved to another model.
- `research/run-N/`, one folder per run:
  - the report as Markdown and Word, and the CSV files;
  - `notes/`: the raw research notes, each with its log of the pages actually opened;
  - `parts/`: the report's chapters before assembly;
  - `tools/`: the briefs, prompts and build scripts that produced the report and the CSVs;
  - the run's plan and its continuation note.

## The data

- `run1_styles.csv`: one row per style and one column per field (name and local term, regions and period, building types, silhouette and roof, facade, signature details, proportions, damaged look, weathering, architects, real examples, Nano Banana 3 prompt, sources, confidence), plus palette, street furniture and kit fit. Google Maps, Wikimedia Commons, Google Images and source links each have their own column. The ten styles to build first also carry their concept-sheet and Astra kit prompts.
- `run1_examples.csv`: one row per real example place, with its links.
- `run4_village_types.csv` and `run4_examples.csv`: the same idea for Run 4's village and town types, with their own columns.
- Runs 1 to 3 share one CSV layout, so a database can load each new run beside the earlier ones.

## Rules the data follows

- Every source and photo link points to a page that a researcher actually opened, and a script checks this before each release. Google Maps and Google Images links are searches built from names, never coordinates.
- Wikimedia Commons links were checked through the Commons database: that each page exists, how many files it holds, and the captions and dates of single files. Nobody has looked at the photographs themselves.
- What is not documented online is listed as such, for checking on the street, in an archive or in a book.

## How this repo is kept up to date

The working copy lives in the project files of the Claude project, and this repo mirrors its `research/` folder. After each run's checkpoint, and whenever an earlier run is corrected, the changed files are copied in with `sync_repo.py` (kept beside this README in the project files) and committed with a message that says what changed. The status table above is updated in the same commit.
