#!/usr/bin/env python3
"""Print, for each example without a Commons link, its search term and the hits with counts, parents and date scans,
to choose categories by hand. Usage: python3 gaps_hits.py WORK TODO_run1.json TODO_run2.json TODO_run4.json > hits.md"""
import json, os, sys

work = sys.argv[1]
def load(name, width):
    rows = {}
    p = os.path.join(work, name)
    if os.path.exists(p):
        for line in open(p, encoding="utf-8"):
            line = line.rstrip("\n")
            if line.strip():
                f = (line.split("|") + [""] * width)[:width]
                rows[f[0]] = f
    return rows
info, search, dates = load("info.txt", 5), load("search.txt", 3), load("dates.txt", 7)
for path in sys.argv[2:]:
    todo = json.load(open(path, encoding="utf-8"))
    print(f"\n# Run {todo['run']}\n")
    for e in todo["examples"]:
        if e["categories"] or e["files"]:
            continue
        term = e["term"] or e["example"].split(" (")[0].replace(",", "")
        s = search.get(term)
        print(f"## {todo['run']}|{e['code']}|{e['example']}\n- term: {term} ({s[1] if s else 'NOT SEARCHED'})")
        print(f"- line: {e['text'][:200]}")
        for h in [x for x in (s[2].split("^^") if s else []) if x][:10]:
            t, f, sc = (h.split("@@") + ["", ""])[:3]
            r = info.get(t)
            d = dates.get(t)
            par = r[4][:220] if r else "(no info)"
            st = "" if not r or r[1] == "ok" else f" [{r[1]}]"
            dd = f"; old {d[3]}/{d[2]}" if d and d[1].isdigit() else ""
            print(f"  - {t}{st}: {f} files, {sc} subcats{dd} | {par}")
