#!/usr/bin/env python3
"""Rewrite the example Commons lines of Run 3's chapter parts from the second Commons check.

Prepared 20 Dec 2026 while the browser was offline; run after the browser jobs of commons_api.js.
Inputs in WORK (all pipe-separated, one line per item, as the browser jobs return them):
  info.txt   title|state|files|subcats|parents           (state: ok, missing, empty, redirect:X, hard-redirect:X, disambiguation)
  dates.txt  category|listed|scanned|old|late|latest|subs (latest: year@@file^^...; subs: title@@files@@subcats^^...)
  choices.txt (by hand) code|example key|titles joined by ;;|qualifier|search term
              One line per example whose categories change: a new category for a "none verified" example,
              a replacement, or an empty titles field for "none found". The key is the start of the example's
              bold name. Examples not listed keep their categories (redirects followed, missing ones dropped).
Usage:
  python3 commons_update.py lines WORK TODO.json      -> WORK/commons_lines.tsv and WORK/commons_lines_review.md
  python3 commons_update.py apply WORK PARTS_DIR       -> rewrites the Commons lines in PARTS_DIR in place
"""
import csv, json, os, re, sys, urllib.parse

CHECK_DATE = "20 December 2026"
STRICT_OLD = re.compile(r"^(Historical images of|History of|Old (photographs|postcards|maps|views) of|Postcards of)\b|in the 1[89]\d0s\b|during World War II|\bin 19[0-4]\d\b", re.I)

def cat_url(title):
    return "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(("Category:" + title).replace(" ", "_"), safe=":,'/")

def n(x):
    x = int(x)
    return f"{x:,}"

def plural(x, word):
    return f"{n(x)} {word}" + ("" if int(x) == 1 else "s")

def load_pipe(path, width):
    rows = {}
    if not os.path.exists(path):
        return rows
    for line in open(path, encoding="utf-8"):
        line = line.rstrip("\n")
        if not line.strip() or line.startswith("#"):
            continue
        f = (line.split("|") + [""] * width)[:width]
        rows[f[0]] = f
    return rows

def resolve(title, info, seen=None):
    """Follow soft and hard redirects; return (final title or None, note)."""
    seen = seen or set()
    f = info.get(title)
    if not f:
        return title, "not checked"
    state = f[1]
    if state.startswith(("redirect:", "hard-redirect:")) and title not in seen:
        seen.add(title)
        return resolve(state.split(":", 1)[1], info, seen)
    if state in ("missing", "empty", "disambiguation"):
        return None, state
    return title, ""

def qualifiers(old_text):
    """Keep the special notes of an existing line, drop the standard phrases."""
    keep = []
    for par in re.findall(r"\)\s*\(([^()]*)\)", old_text):
        for part in par.split(";"):
            p = part.strip()
            p = re.sub(r"^(category|categories) found by title search,?\s*", "", p).strip()
            if p and p != "pick photographs from before 1945" and p not in keep:
                keep.append(p)
    return keep

def cat_part(title, info, dates):
    f = info.get(title)
    files, subcats = (int(f[2]), int(f[3])) if f else (0, 0)
    if files:
        bits = [f"category, {plural(files, 'file')}"]
    elif subcats:
        bits = [f"category of {plural(subcats, 'subcategory').replace('subcategorys', 'subcategories')}, no files of its own"]
    else:
        bits = ["category"]
    d = dates.get(title)
    extra = []
    if d and d[1].isdigit():
        listed, scanned, old = int(d[1]), int(d[2]), int(d[3])
        first = " of the first 500" if files > 500 else ""
        if old:
            latest = [x.split("@@", 1)[0] for x in d[5].split("^^") if x]
            bits.append(f"{n(old)}{first} dated before 1946, the latest {latest[0]}" if latest else f"{n(old)}{first} dated before 1946")
        elif scanned:
            bits.append(f"none{first} dated before 1946")
        for s in [x for x in d[6].split("^^") if x]:
            st, sf, ss = (s.split("@@") + ["0", "0"])[:3]
            if STRICT_OLD.search(st) and int(sf or 0) > 0:
                extra.append(f"[Commons: {st}]({cat_url(st)}) (subcategory, {plural(sf, 'file')}, old views by its title)")
    return " · ".join([f"[Commons: {title}]({cat_url(title)}) ({'; '.join(bits)})"] + extra)

def build_line(titles, quals, term, info, dates):
    if not titles:
        t = f' "{term}"' if term else ""
        return (f"none found: no Commons category for this place turned up in a search{(' for' + t) if t else ''} on {CHECK_DATE}. "
                f"Look up yourself: browse the town's category on Wikimedia Commons.")
    parts = [cat_part(t, info, dates) for t in titles]
    tail = "; ".join(quals + ["pick photographs from before 1945"])
    return " · ".join(parts) + f" ({tail})"

def cmd_lines(work, todo_path):
    todo = json.load(open(todo_path, encoding="utf-8"))
    info = load_pipe(os.path.join(work, "info.txt"), 5)
    dates = load_pipe(os.path.join(work, "dates.txt"), 7)
    searched = {k.casefold() for k in load_pipe(os.path.join(work, "search.txt"), 3)}
    choices = []
    cp = os.path.join(work, "choices.txt")
    if os.path.exists(cp):
        for line in open(cp, encoding="utf-8"):
            if line.strip() and not line.startswith("#"):
                code, key, titles, qual, term = (line.rstrip("\n").split("|") + [""] * 5)[:5]
                choices.append((code, key, [t.strip() for t in titles.split(";;") if t.strip()], qual.strip(), term.strip()))
    used = set()
    out, review, problems = [], [], []
    for e in todo["examples"]:
        ch = [c for c in choices if c[0] == e["code"] and e["example"].startswith(c[1])]
        if len(ch) > 1:
            problems.append(f"{e['code']} {e['example']}: {len(ch)} choices match")
        quals = qualifiers(e["text"])
        term = e["term"]
        if ch:
            code, key, titles, qual, cterm = ch[0]
            used.add((code, key))
            if qual:
                quals = [q.strip() for q in qual.split(";") if q.strip()]
            term = cterm or term
        else:
            titles = list(e["titles"])
        final = []
        for t in titles:
            r, why = resolve(t, info)
            if r is None:
                problems.append(f"{e['code']} {e['example']}: dropped {t} ({why})")
            elif why == "not checked":
                problems.append(f"{e['code']} {e['example']}: {t} not in info.txt")
                final.append(r)
            elif r not in final:
                final.append(r)
        if not final and term and term.casefold() not in searched:
            problems.append(f"{e['code']} {e['example']}: no category and the term \"{term}\" is not in search.txt")
        for t in final:
            if t not in dates:
                problems.append(f"{e['code']} {e['example']}: {t} has no date scan in dates.txt")
        new = build_line(final, quals, term, info, dates)
        out.append([e["file"], e["line"], e["code"], e["example"], e["text"], new])
        if new != e["text"]:
            review.append(f"- **{e['code']} {e['example']}** ({e['file']}:{e['line']})\n  - old: {e['text']}\n  - new: {new}")
    for c in choices:
        if (c[0], c[1]) not in used:
            problems.append(f"choice not used: {c[0]} {c[1]}")
    with open(os.path.join(work, "commons_lines.tsv"), "w", encoding="utf-8", newline="") as fh:
        w = csv.writer(fh, delimiter="\t")
        w.writerow(["file", "line", "code", "example", "old", "new"])
        w.writerows(out)
    open(os.path.join(work, "commons_lines_review.md"), "w", encoding="utf-8").write(
        "# Proposed Commons lines\n\n" + "\n".join(review) + "\n\n# Problems\n\n" + "\n".join(f"- {p}" for p in problems) + "\n")
    print(f"{len(out)} example lines, {len(review)} changed, {len(problems)} problems")
    for p in problems:
        print("  " + p)

def cmd_apply(work, parts):
    rows = list(csv.DictReader(open(os.path.join(work, "commons_lines.tsv"), encoding="utf-8"), delimiter="\t"))
    by_file = {}
    for r in rows:
        by_file.setdefault(r["file"], []).append(r)
    changed = 0
    for fn, rs in by_file.items():
        path = os.path.join(parts, fn)
        lines = open(path, encoding="utf-8").read().split("\n")
        for r in rs:
            i = int(r["line"]) - 1
            want = "  - Commons: " + r["old"]
            if lines[i] != want:
                sys.exit(f"{fn}:{r['line']}: line does not match the expected old text; re-run 'lines' on the current parts")
            new = "  - Commons: " + r["new"]
            if lines[i] != new:
                lines[i] = new
                changed += 1
        open(path, "w", encoding="utf-8").write("\n".join(lines))
    print(f"applied: {changed} lines changed in {len(by_file)} files")

if __name__ == "__main__":
    if len(sys.argv) == 4 and sys.argv[1] == "lines":
        cmd_lines(sys.argv[2], sys.argv[3])
    elif len(sys.argv) == 4 and sys.argv[1] == "apply":
        cmd_apply(sys.argv[2], sys.argv[3])
    else:
        sys.exit(__doc__)
