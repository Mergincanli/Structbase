#!/usr/bin/env python3
"""Write the second part of Run 3's notes/commons_verified.md: the Commons check finished after the browser
came back (file counts, parents, redirects, searches, single files and photo dates).

Prepared 20 Dec 2026. Usage:
  python3 commons_notes2.py WORK TODO.json SEARCH_HITS_ROUND1.md PARTS_DIR "TIME SPAN" OUT.md
WORK holds info.txt, search.txt, files.txt and dates.txt from commons_api.js (see commons_update.py), and
commons_lines.tsv from commons_update.py. PARTS_DIR is the updated chapter parts, read for every Commons
link the report uses. TIME SPAN is the UTC span of the check, such as "about 14:05 to 14:40 UTC".
"""
import csv, json, os, re, sys, urllib.parse

def url(title, ns="Category"):
    return "https://commons.wikimedia.org/wiki/" + urllib.parse.quote((ns + ":" + title).replace(" ", "_"), safe=":,'/")

def title_from_url(u):
    t = urllib.parse.unquote(u.split("/wiki/", 1)[1]).replace("_", " ")
    return t.split(":", 1)[1] if t.startswith("Category:") else t

def n(x):
    return f"{int(x):,}"

def plural(x, word, pl=None):
    return f"{n(x)} {word if int(x) == 1 else (pl or word + 's')}"

LABEL = {
 'PL-1': 'Polish attic town house', 'PL-2': 'Gdańsk gabled burgher house', 'PL-3': 'Vistula delta arcaded house',
 'PL-4': 'Polish manor house', 'PL-5': 'Zakopane style', 'PL-6': "Kraków's Young Poland and Talowski",
 'PL-7': "Warsaw's interwar classicism and Art Deco", 'PL-8': "Upper Silesian miners' estate",
 'CZ-1': 'Renaissance sgraffito town house', 'CZ-2': 'Prague Baroque', 'CZ-3': 'South Bohemian folk Baroque farmstead',
 'CZ-4': 'Prague Art Nouveau', 'CZ-5': 'Czech Cubism', 'CZ-6': 'Rondocubism', 'CZ-7': 'Czech sugar refinery (left the list)',
 'SK-1': 'East Slovak attic town', 'SK-2': 'Central Slovak mining town', 'SK-3': 'Liptov and Orava log village',
 'SK-4': 'Gemer blast-furnace house',
 'HU-1': 'Budapest gallery-courtyard house', 'HU-2': 'Great Plain porch house', 'HU-3': "Lechner's Secession",
 'HU-4': 'Kós and Zrumeczky National Romanticism', 'HU-5': "Szeged's Dóm tér", 'HU-6': 'Budapest iron hall',
 'HU-7': 'Zielinski water tower',
 'SI-1': 'Upper Carniolan farmstead and toplar', 'SI-2': "Plečnik's Ljubljana",
 'HR-1': 'Posavina oak-plank house', 'HR-2': 'early hydroelectric station', 'HR-3': 'Rijeka port warehouse',
 'LV-1': 'Riga Old Town merchant house and warehouse', 'LV-2': 'Riga and Jūrmala wooden architecture',
 'LV-3': 'Riga Art Nouveau apartment house', 'LV-4': 'Latvian National Romantic Art Nouveau', 'LV': 'Latvia, all entries',
 'PLSK-1': 'Goral highland log house', 'CZSK-1': "Jurkovič's folk-inspired Secession", 'CZSK-2': 'Baťa company town',
 'SKHU-1': 'Palóc whitewashed porch house', 'HUHR-1': 'MÁV state-railway station',
 'SIHR-1': 'Venetian Adriatic stone town', 'SIHR-2': 'Karst and Istrian stone house', 'SIHR-3': 'Habsburg Adriatic resort',
 'SP-1': "Wrocław's Centennial Hall", 'SP-2': "Prague's Industrial Palace", 'SP-3': 'Riga Central Market',
 'SP-4': 'Lemko wooden church',
}
ORDER = list(LABEL)

def load(path, width):
    rows = []
    if os.path.exists(path):
        for line in open(path, encoding="utf-8"):
            line = line.rstrip("\n")
            if line.strip() and not line.startswith("#"):
                rows.append((line.split("|") + [""] * width)[:width])
    return rows

def main(work, todo_path, hits1_path, parts, span, out_path):
    todo = json.load(open(todo_path, encoding="utf-8"))
    info = {r[0]: r for r in load(os.path.join(work, "info.txt"), 5)}
    search = load(os.path.join(work, "search.txt"), 3)
    files = load(os.path.join(work, "files.txt"), 6)
    dates = {r[0]: r for r in load(os.path.join(work, "dates.txt"), 7)}

    # code of each title: first-part hits, round-1 search list, candidates, examples
    code_of = {}
    for h in todo["hits"]:
        code_of.setdefault(h["title"], h["code"])
    for line in open(hits1_path, encoding="utf-8"):
        m = re.match(r"- ([A-Z]{2,4}-\d): (.*)$", line)
        if m:
            for t in re.sub(r"\([^)]*: none[^)]*\)", "", m.group(2)).split(";"):
                t = t.strip().rstrip(".")
                if t:
                    code_of.setdefault(t, m.group(1))
    for c in todo["candidates"]:
        if c["kind"] == "cat":
            code_of.setdefault(c["name"], c["code"])
    for e in todo["examples"]:
        for t in e["titles"]:
            code_of.setdefault(t, e["code"])

    # every Commons category the updated report links, with where
    used = {}
    for fn in sorted(os.listdir(parts)):
        if not fn.endswith(".md"):
            continue
        code, example = None, None
        for line in open(os.path.join(parts, fn), encoding="utf-8"):
            m = re.match(r"### ([A-Z]{2,4}-\d) · ", line)
            if m:
                code = m.group(1)
            m = re.match(r"- \*\*(.+?)\*\*", line)
            if m:
                example = m.group(1)
            for u in re.findall(r"\((https://commons\.wikimedia\.org/wiki/Category:[^)\s]+)\)", line):
                t = title_from_url(u)
                where = f"example {example}" if line.startswith("  - Commons:") else (f"{code} sources" if code else fn)
                used.setdefault(t, [])
                if where not in used[t]:
                    used[t].append(where)
                if code:
                    code_of.setdefault(t, code)
    # titles first seen in the searches or the date scans
    for r in search:
        for h in [x for x in r[2].split("^^") if x]:
            code_of.setdefault(h.split("@@")[0], next((s["code"] for s in todo["search_terms"] if s["term"] == r[0]), "?"))

    L, log = [], []
    L.append(f"\n# Second Commons check (20 December 2026, {span})\n")
    L.append("Checked through the live Wikimedia Commons API by `collect_all.py` and `commons_api.py` (in `tools/commons-check/`), run in a "
             "cloud session whose network allows commons.wikimedia.org: read-only requests, one at a time, signed in with a bot "
             "password from 14:42 UTC because Wikimedia's limit on anonymous requests answered HTTP 429 before that; the research "
             "tools themselves cannot open Commons. This finishes what the "
             "browser's going offline at 00:49 UTC interrupted: (1) file and subcategory counts (`prop=categoryinfo`) and the non-hidden "
             "parent categories of every category in the first part, of the categories named in the round-2 notes and of every "
             "category the report links; (2) the page text of empty categories, to find soft-redirect targets; (3) a category search "
             "(every word as an `intitle:` term, and a plain search where that found nothing) for every example whose Commons line read "
             "\"none verified\" and for the round-2 search terms; (4) the date field and caption of the single files named in the round-2 "
             "notes; (5) for every category the report links, up to 500 of its files with their date field (the \"date\" of the "
             "description page, as the API's DateTimeOriginal), keeping the files whose earliest year in that field falls between "
             "1839 and 1945. **A date field is the uploader's statement, not a check of the picture: a postcard may carry its printing "
             "year, a book plate its publication year, and some fields are wrong. Nobody has looked at any photograph.**\n")

    def code_key(t):
        c = code_of.get(t, "?")
        return (ORDER.index(c) if c in ORDER else 999, t.casefold())

    # 1. categories with counts
    ok = [t for t, r in info.items() if r[1] in ("ok",) or r[1].startswith("hard-redirect:")]
    L.append("## Categories: file counts and parent categories\n")
    last = None
    for t in sorted(ok, key=code_key):
        c = code_of.get(t, "?")
        if c != last:
            L.append(f"\n### {c} {LABEL.get(c, '')}\n".replace(" \n", "\n"))
            last = c
        r = info[t]
        par = f"; parents: {r[4]}" if r[4] else ""
        red = f" (asked as a redirect; the category is {r[1].split(':', 1)[1]})" if r[1].startswith("hard-redirect:") else ""
        use = f" Used in the report: {', '.join(used[t])}." if t in used else " Not linked in the report."
        L.append(f"- **Category:{t}**: <{url(t)}> — {plural(r[2], 'file')}, {plural(r[3], 'subcategory', 'subcategories')}{par}{red}.{use}")
        log.append(f"- {url(t)} | Commons category for {c} {LABEL.get(c, '')}, checked through the Commons API on 20 December 2026: {plural(r[2], 'file')}, {plural(r[3], 'subcategory', 'subcategories')}")

    # 2. empty, redirects, disambiguation; 3. missing
    soft = [t for t, r in info.items() if r[1] in ("empty", "disambiguation") or r[1].startswith("redirect:")]
    L.append("\n## Exist but empty (soft redirects or disambiguation pages)\n")
    for t in sorted(soft, key=code_key):
        r = info[t]
        what = {"empty": "empty, with no redirect in its page text", "disambiguation": "a disambiguation page"}.get(r[1], "")
        if r[1].startswith("redirect:"):
            what = f"a soft redirect to Category:{r[1].split(':', 1)[1]}"
        L.append(f"- Category:{t} ({code_of.get(t, '?')}): {what}.")
    if not soft:
        L.append("- None.")
    missing = [t for t, r in info.items() if r[1] == "missing"]
    L.append("\n## Not on Commons under these titles\n")
    L.append(("- " + "; ".join(f"{t} ({code_of.get(t, '?')})" for t in sorted(missing, key=code_key)) + ".") if missing else "- None.")

    # 4. searches
    L.append("\n## Category searches\n")
    term_meta = {s["term"]: s for s in todo["search_terms"]}
    for r in sorted(search, key=lambda r: (ORDER.index(term_meta.get(r[0], {}).get("code", "?")) if term_meta.get(r[0], {}).get("code") in ORDER else 999, r[0])):
        meta = term_meta.get(r[0], {})
        hits = [x.split("@@") for x in r[2].split("^^") if x]
        if r[1] == "none":
            res = "no category found"
        elif r[1].startswith("error"):
            res = f"the call failed ({r[1]})"
        else:
            res = ("plain search, " if r[1] == "loose" else "") + "; ".join(f"{h[0]} ({plural(h[1], 'file')})" for h in hits)
        L.append(f"- {meta.get('code', '?')}, \"{r[0]}\" (for {meta.get('for', '?')}): {res}")

    # 5. single files
    L.append("\n## Single files named in the round-2 notes (metadata only)\n")
    for r in files:
        if r[1] == "missing":
            L.append(f"- File:{r[0]}: not on Commons under this name.")
            continue
        L.append(f"- **File:{r[0]}**: <{url(r[0], 'File')}> — date field \"{r[2] or 'none'}\"; caption \"{r[4] or 'none'}\"; categories: {r[5] or 'none'}.")
        log.append(f"- {url(r[0], 'File')} | Commons file, checked through the Commons API on 20 December 2026: date field \"{r[2] or 'none'}\"")
    if not files:
        L.append("- None checked.")

    # 6. dates
    L.append("\n## Period photographs by metadata date\n")
    L.append("For each category below, up to 500 files were listed and each file's date field read. The files named are the "
             "latest-dated ones before 1946, so the nearest to the 1940s look. Subcategories whose names suggest old views are "
             "listed with their counts; their contents were not checked.\n")
    last = None
    for t in sorted(dates, key=code_key):
        d = dates[t]
        c = code_of.get(t, "?")
        if c != last:
            L.append(f"\n### {c} {LABEL.get(c, '')}\n".replace(" \n", "\n"))
            last = c
        if not d[1].isdigit():
            L.append(f"- **Category:{t}**: <{url(t)}> — the scan failed ({d[1]}).")
            continue
        listed, scanned, old, late = int(d[1]), int(d[2]), int(d[3]), int(d[4])
        capped = " (the first 500 listed)" if listed >= 500 else ""
        if old:
            L.append(f"- **Category:{t}**: <{url(t)}> — {n(old)} of {n(scanned)} files scanned{capped} {'is' if old == 1 else 'are'} dated 1839–1945 in their metadata, {n(late)} of them 1930–1945")
        else:
            L.append(f"- **Category:{t}**: <{url(t)}> — none of {n(scanned)} files scanned{capped} is dated before 1946 in its metadata")
        for item in [x for x in d[5].split("^^") if x]:
            y, ft = item.split("@@", 1)
            L.append(f"  - {y}: <{url(ft, 'File')}> (File:{ft})")
            log.append(f"- {url(ft, 'File')} | Commons file in Category:{t}, dated {y} in its metadata (read through the Commons API on 20 December 2026; nobody has looked at the picture)")
        for s in [x for x in d[6].split("^^") if x]:
            st, sf, ss = (s.split("@@") + ["0", "0"])[:3]
            L.append(f"  - subcategory: <{url(st)}> (Category:{st}; {plural(sf, 'file')}, {plural(ss, 'subcategory', 'subcategories')}; its name suggests old views, contents not checked)")
            log.append(f"- {url(st)} | Commons subcategory of Category:{t}, checked through the Commons API on 20 December 2026: {plural(sf, 'file')}")

    L.append("\n## LINK LOG — OPENED\n")
    seen = set()
    for l in log:
        u = l.split(" | ")[0]
        if u not in seen:
            seen.add(u)
            L.append(l)
    L.append("\n## LINK LOG — NOT OPENED\n\n- None.\n")
    text = re.sub(r"\n{3,}", "\n\n", "\n".join(L))
    open(out_path, "w", encoding="utf-8").write(text)
    print(f"wrote {out_path}: {len(ok)} categories, {len(soft)} empty, {len(missing)} missing, {len(search)} searches, "
          f"{len(files)} files, {len(dates)} date scans, {len(seen)} opened links")

if __name__ == "__main__":
    if len(sys.argv) != 7:
        sys.exit(__doc__)
    main(*sys.argv[1:7])
