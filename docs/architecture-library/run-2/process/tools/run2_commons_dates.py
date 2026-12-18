# Adds the "Period photographs by metadata date" part to run-2 notes/commons_verified.md.
# Input: /tmp/commons_dates.txt, one line per category scanned on 18 Dec 2026 in the built-in browser:
# code|category|files listed|files scanned|files dated 1839-1945|files dated 1930-1945|latest dated files (year@@title, joined by ^^)|historical subcategories (joined by ^^)
import sys, urllib.parse

def url(title):
    return "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(title.replace(" ", "_"), safe=":,'/")

import re, ast, os
_src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "run2_commons_build.py"), encoding="utf-8").read()
LABEL = ast.literal_eval(re.search(r"^LABEL = (\{.*?^\})", _src, re.S | re.M).group(1))

import json
COUNTS = json.load(open("/tmp/subcat_counts.json", encoding="utf-8"))
rows = [l.rstrip("\n").split("|") for l in open("/tmp/commons_dates.txt", encoding="utf-8") if l.strip()]
out = ["""
# Period photographs by metadata date

Checked on 18 December 2026, about 18:20 to 18:35 UTC, the same way (Commons API in the built-in browser of Musti's desktop app). For each category below, the check listed up to 500 of its files and read each file's date field (the "date" of its description page, as the API's DateTimeOriginal), then kept the files whose earliest year in that field falls between 1839 and 1945. **A date field is the uploader's statement, not a check of the picture: a postcard may carry its printing year, a book plate its publication year, and some fields are wrong. Nobody looked at the pictures.** The files named are the latest-dated ones before 1946, so the nearest to the 1940s look; the counts say how many dated files each category holds. Subcategories whose names suggest old views are listed by name; their contents were not checked.
"""]
log = []
by_code = {}
for r in rows:
    code, cat, files, scanned, n_old, n_late, latest, subs = (r + [""] * 8)[:8]
    by_code.setdefault(code, []).append((cat, int(files), int(scanned), int(n_old), int(n_late), latest, subs))
order = list(LABEL.keys())
for code in sorted(by_code, key=lambda c: order.index(c) if c in order else 99):
    out.append(f"\n## {LABEL.get(code, code)}\n")
    for cat, files, scanned, n_old, n_late, latest, subs in by_code[code]:
        cu = url("Category:" + cat)
        capped = " (the first 500 listed)" if files >= 500 else ""
        if n_old:
            verb = "is" if n_old == 1 else "are"
            line = f"- **Category:{cat}**: <{cu}> — {n_old} of {scanned} files scanned{capped} {verb} dated 1839–1945 in their metadata, {n_late} of them 1930–1945"
        else:
            line = f"- **Category:{cat}**: <{cu}> — none of {scanned} files scanned{capped} is dated before 1946 in its metadata"
        out.append(line)
        for item in [x for x in latest.split("^^") if x]:
            y, t = item.split("@@", 1)
            fu = url("File:" + t)
            out.append(f"  - {y}: <{fu}> (File:{t})")
            log.append(f"- {fu} | Commons file in Category:{cat} for {LABEL.get(code, code)}; dated {y} in its metadata (not checked against the picture)")
        for s in [x for x in subs.split("^^") if x]:
            su = url("Category:" + s)
            f_, c_ = COUNTS.get(s, ["?", "?"])
            out.append(f"  - subcategory: <{su}> (Category:{s}; {f_} files, {c_} subcategories; its name suggests old views or plans, contents not checked)")
            log.append(f"- {su} | Commons subcategory of Category:{cat}, listed by the API, {f_} files; name suggests old views or plans; contents not checked")
        log.append(f"- {cu} | Commons category for {LABEL.get(code, code)}; date scan: {n_old} files dated 1839–1945")
mu = url("Category:Malakow-Turm (Zeche Alte Haase)")
out.append(f"\n## Found by the scan, not by name\n\n- **DE-8 Ruhr colliery** (category): <{mu}> — 10 files; a subcategory of Malakoff towers: one named Malakow tower (Zeche Alte Haase); contents not checked")
log.append(f"- {mu} | Commons category for DE-8 Ruhr colliery; 10 files; subcategory of Malakoff towers; contents not checked")
out.append("\nLeft out of the lists above on purpose: a 1933 photo album whose title names a swastika emblem, a 1910 watercolour of the Karlskirche by Adolf Hitler, a 1931 postal letter, a 1921 oil painting, timetables, a railway map, a station diagram and a portrait, all dated before 1946 but no use as building references.")
text = open(sys.argv[1], encoding="utf-8").read()
marker = "\n## LINK LOG — OPENED\n"
head, tail = text.split(marker, 1)
opened, rest = tail.split("\n## LINK LOG — NOT OPENED\n", 1)
new = head.rstrip("\n") + "\n" + "\n".join(out) + "\n" + marker + opened.rstrip("\n") + "\n" + "\n".join(log) + "\n\n## LINK LOG — NOT OPENED\n" + rest
sys.stdout.write(new)
