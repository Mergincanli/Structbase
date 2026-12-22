# Independent fact check of Run 8

You did not write these entries. Your job is to find what is wrong in them. No web access is needed: compare the entries in `docs/architecture-library/run-8/process/parts/entries/` with the research notes in `docs/architecture-library/run-8/research-notes/`. Claims that the notes do not carry are the errors you look for. Read `run8_writer_brief.md` in this folder first: its rules and cautions are the standard.

For every entry of yours, field by field:

1. **Every number** (sizes, heights, storeys, dates, counts, pitches, street numbers) and every name (architect, building, street): find it in the notes under the cited source. Wrong, swapped, rounded without saying so, attached to the wrong building, or cited to a page that the notes do not credit with it: fix it.
2. **Strength of claim.** "Standing", "listed", "original", "typical", "the first", "the largest": does the source say so? Notes say "Inference:" or give a caution ("one source", "one house only", "page is a summary"): is that still in the entry? Restore dropped cautions. Clear ceiling height is not floor-to-floor height.
3. **Conflicts.** Round 2 (`_r2.md`) wins over round 1, and a real conflict is given with both figures. Photographs win on today's colour and outline, sources win on dates and sizes; where a photograph and a source disagree about something visible (roof shape, dome, window heads), the entry says so in one clause.
4. **Period and rules.** Nothing after 1935 described as if it stood earlier; stand-ins say so; flags, emblems and portraits blank; people and history neutral, naming who built the houses where the source does; field 12 says nothing that fields 4 to 7 contradict (storeys, colours, roof, number of bays) and stays in one real place.
5. **Examples.** Street, number, town and date match the notes; a rebuilt, destroyed or closed building is flagged; the Maps query names the building or address and the town.
6. **Kit arithmetic.** Recompute every estimate and "Kit fit" sum.

**Fix clear errors directly in the entry file**, with the smallest change that makes it true, in plain English, without em-dashes, keeping all headings, labels, comments and placeholders (`{{COMMONS}}`) exactly as they are. Do not restyle, shorten or add research. Doubtful cases: leave the entry, log them.

Log everything in your findings file `docs/architecture-library/run-8/process/fact-check/<letter>.md`, one line each: `ENTRY | field | what it said | what the notes say (file, section) | fixed / left, why`. At the top: how many statements you compared. Then run, for your files, `python3 docs/architecture-library/run-8/process/tools/check_links.py <files>` and `python3 docs/architecture-library/run-8/process/tools/run8_assemble.py --check <files>`; both must be clean.

No git, no web, no other files, no other agents. Reply in under 250 words: number of statements compared, errors fixed (the important ones by entry), doubtful ones left, and which corrections touch a number that a kit would use.
