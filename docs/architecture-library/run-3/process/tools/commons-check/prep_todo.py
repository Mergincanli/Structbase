# Builds the work lists for Run 3's unfinished Wikimedia Commons check (prepared 20 Dec 2026).
# Reads the chapter parts, notes/commons_verified.md (the 172 title-search hits) and todo_candidates.txt,
# and writes todo.json plus two JSON arrays to paste into the browser: titles to check, terms to search.
# Usage: python3 prep_todo.py <parts dir> <commons_verified.md> <todo_candidates.txt> <out dir>
import json, re, sys, os, urllib.parse

parts_dir, verified_md, cand_txt, out_dir = sys.argv[1:5]

def title_from_url(u):
    t = urllib.parse.unquote(u.split("/wiki/", 1)[1]).replace("_", " ")
    return t.split(":", 1)[1] if t.startswith("Category:") else t

# 1. Example Commons lines in the chapters
examples = []
for fn in sorted(os.listdir(parts_dir)):
    if not re.match(r"\d\d_.*\.md$", fn) or fn.startswith(("00_", "40_")):
        continue
    code, example = None, None
    for i, line in enumerate(open(os.path.join(parts_dir, fn), encoding="utf-8"), 1):
        m = re.match(r"### ([A-Z]{2,4}-\d) · ", line)
        if m:
            code = m.group(1)
        elif line.startswith("### "):
            code = None
        m = re.match(r"- \*\*(.+?)\*\*", line)
        if m and code:
            example = m.group(1)
        if line.startswith("  - Commons:") and code:
            urls = re.findall(r"\((https://commons\.wikimedia\.org/wiki/[^)\s]+)\)", line)
            term = re.search(r'search Wikimedia Commons for "([^"]+)"', line)
            examples.append({
                "code": code, "file": fn, "line": i, "example": example,
                "titles": [title_from_url(u) for u in urls],
                "term": term.group(1) if term else None,
                "text": line.rstrip("\n")[len("  - Commons: "):],
            })

# 2. The title-search hits of 20 Dec (00:40-00:49 UTC)
hits = []
section = None
for line in open(verified_md, encoding="utf-8"):
    if line.startswith("## "):
        section = line[3:].strip()
    m = re.match(r"- \*\*([A-Z]{2,4}-\d) [^*]+\*\* \(category\): <(https://commons\.wikimedia\.org/wiki/[^>]+)> — (.*)$", line)
    if m and section and not section.startswith("LINK LOG"):
        hits.append({"code": m.group(1), "title": title_from_url(m.group(2)), "what": m.group(3).strip()})
do_not_use = []
txt = open(verified_md, encoding="utf-8").read()
dnu = re.search(r"## Do not use\n(.*?)\n## ", txt, re.S)
for name in re.findall(r"`([^`]+)`", dnu.group(1) if dnu else ""):
    do_not_use.append(name)

# 3. Round-2 candidates
cands = []
for line in open(cand_txt, encoding="utf-8"):
    if not line.strip() or line.startswith("#"):
        continue
    code, kind, name, note = line.rstrip("\n").split("|", 3)
    cands.append({"code": code, "kind": kind, "name": name, "note": note})

# Work lists
check_titles, seen = [], set()
def add_title(t):
    if t and t not in seen:
        seen.add(t); check_titles.append(t)
for h in hits: add_title(h["title"])
for e in examples:
    for t in e["titles"]: add_title(t)
for t in do_not_use: add_title(t)
for c in cands:
    if c["kind"] == "cat": add_title(c["name"])

terms, tseen = [], set()
def add_term(t, code, why):
    k = t.casefold()
    if k not in tseen:
        tseen.add(k); terms.append({"term": t, "code": code, "for": why})
for e in examples:
    if e["term"]: add_term(e["term"], e["code"], e["example"])
for c in cands:
    if c["kind"] == "term": add_term(c["name"], c["code"], c["note"])

files = [c["name"] for c in cands if c["kind"] == "file"]

os.makedirs(out_dir, exist_ok=True)
json.dump({"examples": examples, "hits": hits, "do_not_use": do_not_use, "candidates": cands,
           "check_titles": check_titles, "search_terms": terms, "files": files},
          open(os.path.join(out_dir, "todo.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump(check_titles, open(os.path.join(out_dir, "browser_titles.json"), "w", encoding="utf-8"), ensure_ascii=False)
json.dump([t["term"] for t in terms], open(os.path.join(out_dir, "browser_terms.json"), "w", encoding="utf-8"), ensure_ascii=False)
json.dump(files, open(os.path.join(out_dir, "browser_files.json"), "w", encoding="utf-8"), ensure_ascii=False)

n_none = sum(1 for e in examples if e["term"])
print(f"examples {len(examples)} (with a category {len(examples) - n_none}, none verified {n_none})")
print(f"hits {len(hits)}, do-not-use names {len(do_not_use)}, candidates {len(cands)}")
print(f"titles to check {len(check_titles)}, terms to search {len(terms)}, files {len(files)}")
