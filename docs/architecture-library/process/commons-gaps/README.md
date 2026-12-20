# Commons check for Runs 1, 2 and 4 (20 December 2026)

Musti picked "Fill photo gaps in Runs 1, 2 and 4" on 20 Dec 2026 at 15:59 UTC (decision card "Choose what is next,
now that all four runs are done"). Done the same day; published with all four runs (see the end of this note).

## What was done
- A helper thread on the "Structbase library (Commons access)" environment ran Run 3's
  `tools/commons-check/collect_all.py` with the bot password, 16:00 to 16:18 UTC, and a short follow-up at 16:22 for
  four more titles: 302 categories (counts, parents, redirects), 122 searches, 77 single files, 562 date scans (the
  date field of up to 500 files per category). One HTTP 429 in the follow-up, waited out. Output: `live/`.
- Every category already linked still existed; none had moved. Five have no files of their own, so no date scan.
- `live/choices.txt` (93 lines): the category chosen for each example place that had no Commons link, picked by title
  and parent categories, with a qualifier where it is the street, town or a neighbour rather than the building.
  Run 1: 59 of 83 places now link a category, 24 "none found". Run 2: 7 of 14, 7 "none found". Run 4: all 27.
- Every linked category's note now says how many files carry a year before 1946 in their date field and the latest
  such year (replacing the older date notes; `live/lines_runN_review.md` lists what was replaced). Subcategories whose
  titles mark old views ("History of", "Historical images of", "Postcards of", "um 1900", ...) were added next to
  their parent: 17 in Run 1, 7 in Run 2, 14 in Run 4. Hand fixes in `FIXUPS` of `gaps_update.py` (Hondschoote, Foy,
  Ammerschwihr, Eickesches Haus, Wallpavillon, Stadtbahn, Mühldorf).
- Each run got `notes/commons_verified_2.md` (method, every category and file on the photo lines, the searches, and
  a LINK LOG), a new bullet "Commons check of 20 December 2026" in `parts/00_method.md`, and "Only opened pages" now
  includes pages read through the Commons database. Run 4's NPC "Photographs" note no longer lists Hondschoote as
  unopened.
- Build fix: run1_build.py and run2_build.py keep the next pair's bold heading out of the last `f14_confidence`
  cell (9 cells in Run 1, 5 in Run 2). run4_build.py takes RUN4_PARTS and RUN4_BUILD from the environment.
- Results: Run 1 154 of 178 examples link Commons (was 95), Run 2 137 of 144 (was 130), Run 4 82 of 82 (was 55).
  Link checks (Run 2's check_links.py with NOTES_DIR set to each run's notes): 3,985, 3,076 and 3,390 URLs, none
  outside the opened logs. Builds: "no problems found".
- Nobody has looked at any photograph. A date field is the uploader's statement.

## Tools (in `tools/`, also published under `process/commons-gaps/` in the repo, with `choices.txt` and, in
`live/`, the helper's raw output and the review of old and new lines)
- `prep_gaps.py LIBRARY_DIR WORK`: the work lists from the published CSVs, in `collect_all.py`'s input format.
- `gaps_todo.py RUN PARTS OUT.json`: every example's photo line (Runs 1 and 2 "Commons:", Run 4 "1940s photos:").
- `gaps_hits.py`: prints the search hits for choosing (`work/hits.md`).
- `gaps_update.py lines RUN WORK TODO.json`, then `gaps_update.py apply RUN WORK PARTS`: refreshes the lines.
  `apply` refuses if a line no longer matches; restore the parts from the repo or re-run `lines` first.
- `gaps_notes.py RUN WORK TODO.json PARTS ENTRIES.csv "SPAN" OUT.md`: writes `notes/commons_verified_2.md`.
- Rebuild: `python3 run-1/tools/run1_build.py --parts run-1/parts --build B1` (Run 2 the same);
  `RUN4_PARTS=run-4/parts RUN4_BUILD=B4 python3 run-4/tools/run4_build.py`; then pandoc, check_links,
  `publish_library.py <repo> --research /mnt/project-files/structbase/research`.

## Not done
- The Claude Docs of Runs 1 and 4 are in Musti's other account; only the repo copies changed. Run 2's Doc was
  re-imported from the new .docx.
- Run 4's finish scores were left as they were (they count the 1940s photo pages known when it was written; the new
  place categories would not change its top five).
