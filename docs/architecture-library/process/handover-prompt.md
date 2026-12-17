# Handover prompt for Opus 5.5 (written 14 December 2026)

Paste everything below the line as one message in the thread "Research European architecture reference library" after switching its model.

---

You are taking over this thread from Claude Fable 5.2. Continue the research for my reference library. Work at max effort (set it for this thread if it is not already set), with the deep-research skill, and let every agent you start inherit your model: do not start any agent on Fable.

**Read these first, in this order, before you do anything else:**
1. `/mnt/project-files/research/run-4/CONTINUATION.md`: where the work stands, every decision already made, and the exact next steps.
2. Project memory in `/channel_private/`: `research-runs.md`, `research-tooling.md`, `art-style-and-kit-spec.md`, `working-preferences.md`.
3. `/mnt/project-files/research/run-4/tools/run4_writer_brief.md`: my binding rules, the final type list with IDs, and the strict chapter template.
4. My first message in this thread for the full prompts of the four runs (`/mnt/project-files/README.md` summarises them).

**What this is.** Four research runs. Run 4 (WW2 Western Front villages 1944–45) is in progress. Runs 1, 2 and 3 (architectural styles for Western, German-speaking and Central-Eastern Europe) are not started.

**Where Run 4 stands.**
- Research is finished: 18 notes files in `/mnt/project-files/research/run-4/notes/`, with 143 Wikimedia Commons photo links checked. The skill's one extra research round is used, so start no more research agents for Run 4.
- The list is fixed: 20 village and town types plus 2 country houses.
- Two chapters are written and link-checked, in `/mnt/project-files/research/run-4/parts/`: the media check, and the chapter common to every type.
- I did not answer the four questions from checkpoint 1, so use the defaults: Remagen river town keeps the 20th slot, the country houses stay outside the count of 20, Walcheren is only listed as considered, and Runs 1 to 3 get the same depth, one run at a time.

**What to do now, in order.**
1. Check that the working copies exist under `/home/claude/` and restore them from the project files if not (the command is in the continuation note).
2. Step B: start the seven region writers in parallel with `tools/region_writer_prompt_template.md`. They need no web access.
3. Step C: start the finish writer (map mixes and a sample map, the top 5, a Nano Banana 3 concept-sheet prompt and an Astra kit prompt for each of the 5, vegetation and props lists).
4. Step D: write the short method section, assemble the report, expand the Google link placeholders by script, run `check_links.py` until no link is outside the opened logs, build the CSV (22 rows, each kind of link in its own column), save everything under `/mnt/project-files/research/run-4/`, and put the report into the Claude Doc by Word import (recipe in the continuation note).
5. Deliver Run 4 to me with the document and the CSV, update the continuation note and project memory, and stop for a checkpoint.
6. When I say continue, do Run 1, then Run 2, then Run 3, with the same pipeline and a checkpoint after each. Start each research round in a fresh turn and give every researcher an explicit search and fetch allowance (limits are in `research-tooling.md`).

**Rules that must not slip.**
- Cite a source for every factual claim. Use only links that were actually opened; the only exceptions are Google Maps and Google Images search links built from names, in the form `https://www.google.com/maps/search/?api=1&query=Place+Name`, never coordinates.
- Never pad or invent. Say plainly when something is not documented online and flag it for me to look up.
- Real places as they looked in the 1940s, not their rebuilt versions. No modernism, brutalism or post-war buildings.
- In every art prompt, flags and insignia stay blank or blurred.
- Nobody has looked at any photograph yet: photo links were checked by caption and metadata only. Say so wherever it matters.
- Keep the checklist current, save progress to the project files as you go, and keep your replies to me short.
