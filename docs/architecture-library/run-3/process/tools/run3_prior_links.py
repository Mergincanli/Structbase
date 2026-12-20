#!/usr/bin/env python3
"""Collect every URL opened in Runs 1, 2 and 4 into run-3/notes/prior_opened_links.md.

    python3 run3_prior_links.py [RESEARCH_DIR]

So that Run 1, 2 and 4 sources reused in Run 3 (for example a Run 2 shared style with
Poland or Czechia that Run 3 points to) pass check_links.py. Reads the 'LINK LOG — OPENED'
sections of run-1/notes/*.md, run-2/notes/*.md and run-4/notes/*.md, with the same section
rule as check_links.py. Each run's own prior_opened_links.md is skipped, so every line names
the notes file that really opened the page.
"""
import glob, os, re, sys

RESEARCH = sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/structbase/research'
URL_RE = re.compile(r'https?://[^\s<>"\]]+')
SKIP = {'prior_opened_links.md'}

def opened(path):
    out, in_open = [], False
    for ln in open(path, encoding='utf-8').read().split('\n'):
        if re.match(r'^#{1,3}\s', ln):
            t = ln.upper()
            in_open = 'LINK LOG' in t and 'OPENED' in t and 'NOT OPENED' not in t
            continue
        if in_open:
            out += URL_RE.findall(ln)
    return out

seen, lines, counts = set(), [], {}
for run in ('run-1', 'run-2', 'run-4'):
    for path in sorted(glob.glob(os.path.join(RESEARCH, run, 'notes', '*.md'))):
        if os.path.basename(path) in SKIP:
            continue
        for u in opened(path):
            u = u.rstrip('.,;:!?\'"*|')
            key = u.lower()
            if key in seen:
                continue
            seen.add(key)
            counts[run] = counts.get(run, 0) + 1
            lines.append(f'- {u} | opened in {run.replace("-", " ").title()} ({os.path.basename(path)})')
head = ("# Links opened during Runs 1, 2 and 4\n\n"
        "Every URL from the LINK LOG — OPENED sections of the Run 1, Run 2 and Run 4 notes, collected on "
        "20 December 2026 by `tools/run3_prior_links.py`, so that earlier sources reused in Run 3 "
        "(above all Run 2's shared styles with Poland, Czechia, Slovakia, Hungary and Slovenia) pass the link check. "
        "Each line names the notes file it came from; read that file for what the page gave. "
        "A URL opened by more than one run is listed once, under the first run that opened it.\n\n## LINK LOG — OPENED\n\n")
out = os.path.join(RESEARCH, 'run-3', 'notes', 'prior_opened_links.md')
open(out, 'w', encoding='utf-8').write(head + '\n'.join(lines) + '\n')
print(out, len(lines), 'links', counts)
