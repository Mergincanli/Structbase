# Prompt template for the seven region writers (Run 4, Step B)

Fill the five placeholders from the table in `CONTINUATION.md` ("Step B") and send one `general-purpose` agent per region, all in one message so they run in parallel. Let each agent inherit the session's model: do not pass a `model` override. `{SKILL_DIR}` is the deep-research skill's base directory from the session's skill listing (on 14 December 2026 it was `/root/.claude/skills/synced/b7ff02f3-e523-46b0-b9cc-a0eb77838a8d_eda0b7a3-d7b4-40c5-8625-d985b230c565/deep-research`).

---

Read the notes in /home/claude/research_notes/WW2 Western Front village types/ and synthesize one chapter of a research report. The full report answers: "What did the villages, small towns and country houses of the WW2 Western Front (Normandy, Picardy and Nord-Pas-de-Calais, the Belgian and Luxembourg Ardennes, the southern Netherlands and Arnhem, Alsace-Lorraine, the German Rhineland and Bavaria) really look like in 1944–45, type by type, so that a game designer can draw and build them?" Your chapter is the region chapter "{REGION_TITLE}".

Earlier research in this conversation to build on: none

Save your final chapter to this exact path: /home/claude/reports/run4_parts/{CHAPTER_FILE}

**As a first step, you must read {SKILL_DIR}/references/report-writer.md for instructions on how to write your research report.** Then read /home/claude/tools/run4_writer_brief.md in full: it holds the reader's binding rules, how the notes work, the final type list, the strict chapter template that a script will parse, the link placeholders and the link check you must run. Where the two differ on structure, the brief and this message win.

## Your entries

Write these entries, in this order, each with all eleven fields of the template: {TYPE_IDS}

Then the section "Considered and not given a slot" with one compact, sourced paragraph for each of: {CONSIDERED}

Then the section "Not documented online" for the region.

## Your sources

- {NOTES}
- `commons_verified.md`: use only your region's section for the "1940s photos" lines in field 9.
- `/home/claude/reports/run4_parts/02_common.md`: the finished chapter that is common to every type. Read your country's section and the sections on damage, German additions, Allied additions and the kit grid. Take the country-wide lines for fields 3, 4, 7 and 8 from it, with its citations. Do not read the three cross-cutting notes files; that chapter replaces them.

Use only URLs from "LINK LOG — OPENED" sections of the notes, from `commons_verified.md`, or URLs that already appear in `02_common.md`. Never use a URL from a "NOT OPENED" section, never build or repair a URL, and never cite from memory. Write Google links only as the brief's `{{MAPS: …}}` and `{{IMAGES: …}}` placeholders.

## How to work

The notes are large. Work one entry at a time: list headings with `grep -n '^#' <file>`, read that type's sections in the first pass and the second pass (the second pass opens with verdicts and a conflicts list and wins where the two disagree), write the entry to the chapter file, then move to the next. Append as you go.

Keep each entry to about 900 to 1,400 words, not counting field 11. Give both figures when sources conflict. Say plainly when a field has nothing type-specific and point to where the reader could look.

## Before you finish

Run `python3 /home/claude/tools/check_links.py /home/claude/reports/run4_parts/{CHAPTER_FILE}` and fix everything it reports until it says "0 not in any opened log". Check that every entry has all eleven `####` headings exactly as in the template and that every example has its three sub-lines (Maps, 1940s photos, Images).

Then report back in under 250 words: the path, the word count, the link-check result line, any field left thin and why, and any source conflict the coordinator should know. Do not create other files outside /tmp, and do not edit the notes.
