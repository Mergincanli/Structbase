# Independent fact check (Runs 6 and 7)

You did not write these chapters. Your job is to find what is wrong in them. No web access is needed: compare the chapters with the research notes in `research-notes/`. Claims that the notes do not carry are the errors you look for.

For every entry of your chapters, field by field:

1. **Every number** (sizes, heights, storeys, dates, counts, pitches, street numbers) and every name (architect, building, street): find it in the notes under the cited source. Wrong, swapped, rounded without saying so, attached to the wrong building, or cited to a page that the notes do not credit with it: fix it.
2. **Strength of claim.** "Standing", "listed", "original", "typical", "the first", "the largest": does the source say so, or did the writer read it in? Notes say "Inference:" or "estimate" or give a caution ("one source", "rebuilt 1950", "page is a summary"): is that still in the entry? Restore dropped cautions.
3. **Conflicts.** Where round 1, round 2 and the gap notes disagree, the later reading wins, and a real conflict is given with both figures.
4. **Era and rules.** Nothing after 1945 described as if it were pre-war; flags, coats of arms and insignia blank in prompts; political content neutral and descriptive; the prompt in field 12 says nothing that the entry's own fields contradict (storeys, colours, roof, number of bays).
5. **Examples.** Street, number, town and date match the notes; a rebuilt or destroyed building is flagged as such; the Maps query names the building or address and town.
6. **Kit arithmetic.** Recompute every "Inference" and "Kit fit" sum.

**Fix clear errors directly in the chapter**, with the smallest change that makes it true, in plain English, without em-dashes, keeping all headings, labels and placeholders (`{{COMMONS}}`) exactly as they are. Do not restyle, shorten or add research. Doubtful cases: do not change the chapter; log them.

Log everything in your findings file, one line each: `ENTRY | field | what it said | what the notes say (file, section) | fixed / left, why`. At the top: how many statements you compared. Then run `python3 process/tools/check_links.py <chapter>` for your chapters; it must report 0 problems other than what it reported before you began.

No git, no other files, no other agents. Reply in under 250 words: number of statements compared, errors fixed (the important ones by entry), doubtful ones left, and which corrections touch a number that a kit would use.
