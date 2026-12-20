#!/usr/bin/env python3
"""List every example's photo line in the chapter parts of Run 1, 2 or 4 (prepared 20 Dec 2026), for gaps_update.py.
Runs 1 and 2 give each example a "  - Commons:" line, Run 4 a "  - 1940s photos:" line.
Usage: python3 gaps_todo.py RUN PARTS_DIR OUT.json
"""
import json, os, re, sys, urllib.parse

run, parts_dir, out = int(sys.argv[1]), sys.argv[2], sys.argv[3]
LABEL = "1940s photos" if run == 4 else "Commons"
SKIP = ("00_", "01_", "02_", "10_finish", "40_") if run == 4 else ("00_", "40_")
URL = re.compile(r"\((https://commons\.wikimedia\.org/wiki/[^)\s]+)\)")

def title(u):
    t = urllib.parse.unquote(u.split("/wiki/", 1)[1]).replace("_", " ")
    kind, _, rest = t.partition(":")
    return (kind.lower(), rest) if kind in ("Category", "File") else ("other", t)

examples = []
for fn in sorted(os.listdir(parts_dir)):
    if not re.match(r"\d\d_.*\.md$", fn) or fn.startswith(SKIP):
        continue
    code = example = None
    for i, line in enumerate(open(os.path.join(parts_dir, fn), encoding="utf-8"), 1):
        m = re.match(r"### ([A-Z]{2,4}-(?:\d+|CH)) · ", line)
        if m:
            code, example = m.group(1), None
            continue
        if line.startswith("### "):
            code = None
            continue
        m = re.match(r"- \*\*(.+?)\*\*", line)
        if m and code:
            example = m.group(1).rstrip(".")
        if line.startswith(f"  - {LABEL}:") and code:
            text = line.rstrip("\n")[len(f"  - {LABEL}: "):]
            found = [title(u) for u in URL.findall(text)]
            term = re.search(r'search Wikimedia Commons for "([^"]+)"', text)
            examples.append({"run": run, "code": code, "file": fn, "line": i, "example": example,
                             "categories": [t for k, t in found if k == "category"],
                             "files": [t for k, t in found if k == "file"],
                             "term": term.group(1) if term else None, "text": text})
json.dump({"run": run, "label": LABEL, "examples": examples}, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
none = [e for e in examples if not e["categories"] and not e["files"]]
print(f"run {run}: {len(examples)} example lines, {len(none)} without a Commons link, "
      f"{sum(len(e['categories']) for e in examples)} category links, {sum(len(e['files']) for e in examples)} file links")
