#!/usr/bin/env python3
"""Write notes/commons_verified_2.md for Run 1, 2 or 4: the Commons check of 20 December 2026 (counts, parents,
redirects, searches, single files, photo dates) and a LINK LOG of every Commons page the updated report links.
Usage: python3 gaps_notes.py RUN WORK TODO.json PARTS_DIR ENTRIES.csv "TIME SPAN" OUT.md
WORK holds info.txt, search.txt, files.txt, dates.txt (collect_all.py) and choices.txt; TODO.json is gaps_todo.py's
list (the photo lines before the update); PARTS_DIR holds the updated chapter parts.
"""
import csv, json, os, re, sys, urllib.parse

run, work, todo_path, parts, entries_csv, span, out_path = int(sys.argv[1]), *sys.argv[2:8]
LABEL_LINE = "1940s photos" if run == 4 else "Commons"

def url(title, ns="Category"):
    return "https://commons.wikimedia.org/wiki/" + urllib.parse.quote((ns + ":" + title).replace(" ", "_"), safe=":,'/")

def title_of(u):
    return urllib.parse.unquote(u.split("/wiki/", 1)[1]).replace("_", " ").split(":", 1)[1]

def n(x):
    return f"{int(x):,}"

def plural(x, word, pl=None):
    return f"{n(x)} {word if int(x) == 1 else (pl or word + 's')}"

def load(name, width):
    rows = {}
    p = os.path.join(work, name)
    if os.path.exists(p):
        for line in open(p, encoding="utf-8"):
            line = line.rstrip("\n")
            if line.strip() and not line.startswith("#"):
                f = (line.split("|") + [""] * width)[:width]
                rows[f[0]] = f
    return rows

info, search, files, dates = load("info.txt", 5), load("search.txt", 3), load("files.txt", 6), load("dates.txt", 7)
todo = json.load(open(todo_path, encoding="utf-8"))
rows = list(csv.DictReader(open(entries_csv, encoding="utf-8")))
name_of = {(r.get("code") or r.get("id")): (r.get("style_name") or r.get("type_name")) for r in rows}
order = list(name_of)
choices = []
cp = os.path.join(work, "choices.txt")
if os.path.exists(cp):
    for line in open(cp, encoding="utf-8"):
        if line.strip() and not line.startswith("#"):
            f = (line.rstrip("\n").split("|") + [""] * 6)[:6]
            if f[0].strip() == str(run):
                choices.append(f)

# every Commons page the updated parts link, with where it is used
used_cats, used_files = {}, {}
for fn in sorted(os.listdir(parts)):
    if not fn.endswith(".md"):
        continue
    code = example = None
    for line in open(os.path.join(parts, fn), encoding="utf-8"):
        m = re.match(r"### ([A-Z]{2,4}-(?:\d+|CH)) · ", line)
        if m:
            code = m.group(1)
        m = re.match(r"- \*\*(.+?)\*\*", line)
        if m:
            example = m.group(1).rstrip(".")
        where = f"{code}, example {example}" if line.startswith(f"  - {LABEL_LINE}:") and code else (f"{code}, text" if code else fn)
        for u in re.findall(r"\((https://commons\.wikimedia\.org/wiki/Category:(?:[^()\s]|\([^()\s]*\))+)\)", line):
            used_cats.setdefault(title_of(u), {"code": code, "where": []})["where"].append(where)
        for u in re.findall(r"\((https://commons\.wikimedia\.org/wiki/File:(?:[^()\s]|\([^()\s]*\))+)\)", line):
            used_files.setdefault(title_of(u), {"code": code, "where": []})["where"].append(where)

def key(t, d):
    c = d[t]["code"]
    return (order.index(c) if c in order else 999, t.casefold())

def date_text(t):
    d = dates.get(t)
    if not d or not d[1].isdigit():
        return "no date scan (no files of its own)" if info.get(t) and info[t][2] == "0" else "no date scan"
    listed, scanned, old, late = int(d[1]), int(d[2]), int(d[3]), int(d[4] or 0)
    s = f"date scan: {plural(scanned, 'file')} read"
    if old:
        lat = "; ".join(f"{x.split('@@', 1)[0]}: {x.split('@@', 1)[1]}" for x in d[5].split("^^") if x)
        s += f", {n(old)} dated 1839–1945 ({n(late)} of them 1930–45); latest: {lat}"
    else:
        s += ", none dated 1839–1945"
    subs = [x.split("@@") for x in d[6].split("^^") if x]
    if subs:
        s += "; subcategories with old views in their titles: " + "; ".join(f"{a} ({plural(b, 'file')})" for a, b, *_ in subs)
    return s

subs_of = {}
for d in dates.values():
    for x in [x for x in d[6].split("^^") if x]:
        st, sf, ss = (x.split("@@") + ["0", "0"])[:3]
        subs_of.setdefault(st, (d[0], sf or "0", ss or "0"))

L, log, others = [], [], []
L.append(f"# Commons check of Run {run}'s photo links (20 December 2026, {span})\n")
L.append("Checked through the live Wikimedia Commons API by `collect_all.py` and `commons_api.py` (Run 3's "
         "`tools/commons-check/`), run in a cloud session whose network allows commons.wikimedia.org, signed in with a bot "
         "password; read-only requests, one at a time. The research tools themselves cannot open Commons. For every category "
         f"the run's {LABEL_LINE} lines linked: file and subcategory counts (`prop=categoryinfo`), the non-hidden parent "
         "categories, redirects (soft redirects read from the page text), and up to 500 files with their date field (the API's "
         "DateTimeOriginal), keeping the files whose earliest year falls between 1839 and 1945. For every example with no Commons "
         "link: a category search (each word as an `intitle:` term, then a plain search where that found nothing), with the "
         "counts and parents of the first five hits; a category was chosen only where its title or parents name the building "
         "or the place. For every single file: its date field, caption and categories. **A date field is the uploader's "
         "statement, not a check of the picture: a postcard may carry its printing year and some fields are wrong. Nobody has "
         "looked at any photograph.**\n")

L.append("## Categories the report links\n")
last = None
for t in sorted(used_cats, key=lambda t: key(t, used_cats)):
    c = used_cats[t]["code"]
    if c != last:
        L.append(f"\n### {c} {name_of.get(c, '')}\n")
        last = c
    r = info.get(t)
    if not r and t in subs_of:
        par, sf, ss = subs_of[t]
        L.append(f"- **Category:{t}**: <{url(t)}> — a subcategory of Category:{par} with old views by its title: {plural(sf, 'file')}, "
                 f"{plural(ss, 'subcategory', 'subcategories')} (from the date scan of its parent). Used in: {'; '.join(used_cats[t]['where'])}.")
        log.append(f"- {url(t)} | Commons subcategory for {c} {name_of.get(c, '')}, listed through the Commons API on 20 December 2026: "
                   f"{plural(sf, 'file')}, {plural(ss, 'subcategory', 'subcategories')}")
        continue
    if not r:
        others.append(f"- Category:{t}: <{url(t)}>. Used in: {'; '.join(used_cats[t]['where'])}.")
        continue
    par = f"; parents: {r[4].replace('^^', ', ')}" if r[4] else ""
    state = "" if r[1] == "ok" else f" ({r[1]})"
    L.append(f"- **Category:{t}**{state}: <{url(t)}> — {plural(r[2], 'file')}, {plural(r[3], 'subcategory', 'subcategories')}{par}; "
             f"{date_text(t)}. Used in: {'; '.join(used_cats[t]['where'])}.")
    log.append(f"- {url(t)} | Commons category for {c} {name_of.get(c, '')}, checked through the Commons API on 20 December 2026: "
               f"{plural(r[2], 'file')}, {plural(r[3], 'subcategory', 'subcategories')}")

L.append("\n## Redirected, empty or missing categories of the old lines\n")
moved = []
for e in todo["examples"]:
    for t in e["categories"]:
        r = info.get(t)
        if r and r[1] != "ok":
            moved.append(f"- {e['code']}, {e['example']}: Category:{t} — {r[1]}")
L += sorted(set(moved)) or ["- None."]

L.append("\n## Searches for examples without a Commons link\n")
for e in todo["examples"]:
    if e["categories"] or e["files"]:
        continue
    ch = [c for c in choices if c[1] == e["code"] and e["example"].startswith(c[2])]
    term = (ch[0][5] if ch and ch[0][5] else None) or e["term"] or e["example"]
    s = search.get(term)
    hits = [h.split("@@") for h in (s[2].split("^^") if s else []) if h]
    hit_txt = "; ".join(f"{h[0]} ({plural(h[1], 'file')})" if len(h) > 1 and h[1].isdigit() else h[0] for h in hits[:10]) or "no hits"
    pick = ("Chosen: " + ", ".join(ch[0][3].split(";;")) + (f" ({ch[0][4]})" if ch[0][4] else "")) if ch and ch[0][3].strip() else "None chosen"
    mode = f", {s[1]}" if s else ", not searched"
    L.append(f"- **{e['code']}, {e['example']}** — search \"{term}\"{mode}: {hit_txt}. {pick}.")

L.append("\n## Single files\n")
for t in sorted(used_files, key=lambda t: key(t, used_files)):
    r = files.get(t)
    if not r:
        others.append(f"- File:{t}: <{url(t, 'File')}>. Used in: {'; '.join(used_files[t]['where'])}.")
        continue
    L.append(f"- **File:{t}** ({r[1]}): <{url(t, 'File')}> — date field \"{r[2]}\"; caption: {r[4] or 'none'}; "
             f"categories: {r[5] or 'none'}. Used in: {'; '.join(used_files[t]['where'])}.")
    log.append(f"- {url(t, 'File')} | Commons file for {used_files[t]['code']}, checked through the Commons API on 20 December 2026: "
               f"date field \"{r[2]}\"")

L.append("\n## Other Commons links in the report, not part of this check\n")
L.append("These sit in the entries' text (considered lists, comparisons, sources) rather than on the photo lines. They were "
         "opened or read through the Commons database when the run was written and are logged in the run's earlier notes "
         "(chiefly `commons_verified.md`); their counts and dates were not read again on 20 December 2026.\n")
L += others or ["- None."]

L.append("\n## LINK LOG — OPENED\n")
L += log
L.append("\n## LINK LOG — NOT OPENED\n\n- None.\n")
open(out_path, "w", encoding="utf-8").write("\n".join(L))
print(f"run {run}: {len(used_cats)} categories and {len(used_files)} files linked; {len(log)} log lines -> {out_path}")
