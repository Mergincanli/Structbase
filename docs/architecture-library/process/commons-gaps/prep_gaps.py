#!/usr/bin/env python3
"""Work lists for a Commons check of Runs 1, 2 and 4 (prepared 20 Dec 2026), in the format of Run 3's
collect_all.py: browser_titles.json (categories to check and date-scan), browser_terms.json (searches for
example places with no Commons link) and browser_files.json (single files), plus todo.json mapping each
example to its titles or term.
Usage: python3 prep_gaps.py LIBRARY_DIR OUT_DIR   (LIBRARY_DIR = docs/architecture-library)
"""
import csv, json, os, re, sys, urllib.parse

lib, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
RUNS = {
    1: ("run-1/run1_examples.csv", "example", "commons_links", "commons_check_note", "run-1/run1_styles.csv"),
    2: ("run-2/run2_examples.csv", "example", "commons_links", "commons_check_note", "run-2/run2_styles.csv"),
    4: ("run-4/run4_examples.csv", "place", "photo_links_1940s", "photo_check_note", "run-4/run4_village_types.csv"),
}
URL = re.compile(r"https://commons\.wikimedia\.org/wiki/[^\s)|\]]+")

def title(u):
    t = urllib.parse.unquote(u.split("/wiki/", 1)[1]).replace("_", " ").split("#")[0]
    if t.startswith("Category:"):
        return "cat", t.split(":", 1)[1]
    if t.startswith("File:"):
        return "file", t.split(":", 1)[1]
    return "other", t

cats, files, terms, todo, others = [], [], [], [], []
def add(lst, x):
    if x not in lst:
        lst.append(x)

for run, (ex_csv, ex_col, link_col, note_col, st_csv) in RUNS.items():
    for i, r in enumerate(csv.DictReader(open(os.path.join(lib, ex_csv), encoding="utf-8")), 2):
        code = r.get("style_code") or r.get("type_id")
        found = [title(u) for u in URL.findall(r[link_col])]
        for kind, t in found:
            add(cats if kind == "cat" else files if kind == "file" else others, t)
        item = {"run": run, "code": code, "csv_row": i, "example": r[ex_col], "area": r["area"],
                "titles": [t for k, t in found if k == "cat"], "files": [t for k, t in found if k == "file"]}
        if not found:
            m = re.search(r'search Wikimedia Commons for "([^"]+)"', r[note_col])
            if m:
                term = m.group(1)
            else:  # Run 4 places: the place name, without a trailing "villa streets" and the like
                term = re.sub(r"\s+(villa streets)$", "", r[ex_col]).replace(",", "")
            item["term"] = term
            add(terms, term)
        todo.append(item)
    st = list(csv.DictReader(open(os.path.join(lib, st_csv), encoding="utf-8")))
    for r in st:
        for col, v in r.items():
            if "commons" in col.lower() or col == "photo_links_1940s":
                for u in URL.findall(v or ""):
                    kind, t = title(u)
                    add(cats if kind == "cat" else files if kind == "file" else others, t)

json.dump(cats, open(os.path.join(out, "browser_titles.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
json.dump(terms, open(os.path.join(out, "browser_terms.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
json.dump(files, open(os.path.join(out, "browser_files.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=0)
json.dump({"examples": todo, "other_pages": others}, open(os.path.join(out, "todo.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
by = {}
for t in todo:
    k = (t["run"], "term" in t)
    by[k] = by.get(k, 0) + 1
print(f"categories {len(cats)}, searches {len(terms)}, single files {len(files)}, other Commons pages {len(others)}")
for (run, miss), n in sorted(by.items()):
    print(f"  run {run}: {'no link' if miss else 'linked '} {n}")
