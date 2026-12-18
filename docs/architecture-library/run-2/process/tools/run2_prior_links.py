#!/usr/bin/env python3
"""Collect every URL opened in Runs 1 and 4 into run-2/notes/prior_opened_links.md.

    python3 run2_prior_links.py [RESEARCH_DIR]

So that Run 1 and Run 4 sources reused in Run 2 (for example Run 4's German street
furniture, or a Run 1 shared style that Run 2 points to) pass check_links.py.
Reads the 'LINK LOG — OPENED' sections of run-1/notes/*.md and run-4/notes/*.md,
with the same section rule as check_links.py.
"""
import glob, os, re, sys

RESEARCH = sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/structbase/research'
URL_RE = re.compile(r'https?://[^\s<>"\]]+')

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

seen, lines = set(), []
for run in ('run-1', 'run-4'):
    for path in sorted(glob.glob(os.path.join(RESEARCH, run, 'notes', '*.md'))):
        for u in opened(path):
            u = u.rstrip('.,;:!?\'"*|')
            key = u.lower()
            if key in seen:
                continue
            seen.add(key)
            lines.append(f'- {u} | opened in {run.replace("-", " ").title()} ({os.path.basename(path)})')
head = ("# Links opened during Runs 1 and 4\n\n"
        "Every URL from the LINK LOG — OPENED sections of the Run 1 and Run 4 notes, collected on "
        "18 December 2026 by `tools/run2_prior_links.py`, so that Run 1 and Run 4 sources reused in Run 2 "
        "pass the link check. Each line names the notes file it came from; read that file for what the page gave. "
        "Run 1's own `run4_opened_links.md` is included, so Run 4 links appear once under Run 1 and once under Run 4 "
        "only when both runs opened them.\n\n## LINK LOG — OPENED\n\n")
out = os.path.join(RESEARCH, 'run-2', 'notes', 'prior_opened_links.md')
open(out, 'w', encoding='utf-8').write(head + '\n'.join(lines) + '\n')
print(out, len(lines), 'links')
