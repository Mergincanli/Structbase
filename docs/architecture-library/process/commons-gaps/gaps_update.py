#!/usr/bin/env python3
"""Rewrite the example photo lines of Runs 1, 2 and 4 from the Commons check of 20 December 2026.

Inputs in WORK (pipe-separated, one line per item, as collect_all.py writes them; formats in Run 3's
tools/commons-check/commons_update.py): info.txt, dates.txt, search.txt, files.txt, and by hand choices.txt:
  run|code|example key|titles joined by ;;|qualifier|search term
One line per example whose categories change (a category for an example that had none, a replacement, or an
empty titles field to record "none found"). The key is the start of the example's bold name.
Existing category links keep their notes: only the file and subcategory counts are refreshed, old date notes
are replaced by the date scan, redirects are followed, and old-view subcategories are added.
Usage:
  python3 gaps_update.py lines RUN WORK TODO.json   -> WORK/lines_runN.tsv and WORK/lines_runN_review.md
  python3 gaps_update.py apply RUN WORK PARTS_DIR   -> rewrites the photo lines in PARTS_DIR in place
"""
import csv, json, os, re, sys, urllib.parse

CHECK_DATE = "20 December 2026"
STRICT_OLD = re.compile(r"^(Historic(al)? (images|photographs) of|History of|Old (photographs|postcards|maps|views) of|Postcards of)\b"
                        r"|in the 1[89]\d0s\b|during World War II|\bin 19[0-4]\d\b|\bhistorische foto|\bhistoriske fotografier|\bum 1[89]\d\d\b", re.I)
# year categories of what was built or founded then hold later photographs of those buildings
NOT_OLD = re.compile(r"^(Built|Established|Completed|Opened|Founded|Rebuilt|Restored|Renovated|Demolished) in\b", re.I)
DATE_CLAUSE = re.compile(r"^(dates not checked|check photo dates|(\d[\d,]*|one|none|no)\b[^;]*\bdated\b.*)$", re.I)
CAT_OCC = re.compile(r"\[(?P<text>[^\]]*)\]\((?P<url>https://commons\.wikimedia\.org/wiki/Category:[^)\s]+)\)"
                     r"(?:(?P<sp> ?)\((?P<paren>[^()]*(?:\([^()]*\)[^()]*)*)\))?")
FILE_OCC = re.compile(r"\((https://commons\.wikimedia\.org/wiki/File:[^)\s]+)\)")

def cat_url(title):
    return "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(("Category:" + title).replace(" ", "_"), safe=":,'/")

def title_of(url):
    return urllib.parse.unquote(url.split("/wiki/", 1)[1]).replace("_", " ").split(":", 1)[1]

def n(x):
    return f"{int(x):,}"

def plural(x, word):
    x = int(x)
    if word == "subcategory":
        return f"{n(x)} subcategor" + ("y" if x == 1 else "ies")
    return f"{n(x)} {word}" + ("" if x == 1 else "s")

def load_pipe(path, width):
    rows = {}
    if os.path.exists(path):
        for line in open(path, encoding="utf-8"):
            line = line.rstrip("\n")
            if line.strip() and not line.startswith("#"):
                f = (line.split("|") + [""] * width)[:width]
                rows[f[0]] = f
    return rows

def resolve(title, info, seen=None):
    seen = seen or set()
    f = info.get(title)
    if not f:
        return title, "not checked"
    if f[1].startswith(("redirect:", "hard-redirect:")) and title not in seen:
        seen.add(title)
        return resolve(f[1].split(":", 1)[1], info, seen)
    if f[1] in ("missing", "empty", "disambiguation") or f[1].startswith("error"):
        return None, f[1]
    return title, ""

def split_top(s, sep=";"):
    out, depth, cur = [], 0, ""
    for ch in s:
        depth += ch == "("
        depth -= ch == ")"
        if ch == sep and depth == 0:
            out.append(cur.strip())
            cur = ""
        else:
            cur += ch
    out.append(cur.strip())
    return [c for c in out if c]

def date_clause(title, info, dates):
    f, d = info.get(title), dates.get(title)
    files = int(f[2]) if f and f[2].isdigit() else 0
    if not d or not d[1].isdigit() or not files:
        return ""
    scanned, old = int(d[2]), int(d[3])
    first = " of the first 500" if files > 500 else ""
    if old:
        latest = [x.split("@@", 1)[0] for x in d[5].split("^^") if x]
        return f"{n(old)}{first} dated before 1946" + (f", the latest {latest[0]}" if latest else "")
    return f"none{first} dated before 1946" if scanned else ""

def titles_in(line):
    return {title_of(u) for u in re.findall(r"https://commons\.wikimedia\.org/wiki/Category:[^)\s]+", line)}

def old_subs(title, dates, line):
    d = dates.get(title)
    out, have = [], titles_in(line)
    for s in [x for x in (d[6].split("^^") if d else []) if x]:
        st, sf, ss = (s.split("@@") + ["0", "0"])[:3]
        if STRICT_OLD.search(st) and not NOT_OLD.search(st) and int(sf or 0) > 0 and st not in have:
            have.add(st)
            out.append(f"[Commons: {st}]({cat_url(st)}) (subcategory, {plural(sf, 'file')}, old views by its title)")
    return out

COUNT_FILES = re.compile(r"\b(\d[\d,]*|one|no) files?\b")
COUNT_SUBS = re.compile(r"\b(\d[\d,]*|one|no) subcategor(?:y|ies)\b")

DESCR = re.compile(r"(?:[\w-]+ )?(?:sub)?category", re.I)
DATEY = re.compile(r"\bdated\b|\bdates not checked\b|\bcheck photo dates\b", re.I)
DROPPED = []

def strip_dates(clause):
    """Cut a clause at its first comma-separated piece that is a date note: what follows it elaborates on it.
    A bare "dates not checked" piece is dropped alone. Returns (kept text, removed text)."""
    out, gone = [], []
    pieces = split_top(clause, ",")
    for i, p in enumerate(pieces):
        if re.fullmatch(r"(dates not checked|check photo dates|contents not checked)", p.strip(), re.I):
            gone.append(p)
            continue
        if DATEY.search(p):
            gone.extend(pieces[i:])
            break
        out.append(p)
    return ", ".join(out), ", ".join(gone)

def refresh_counts(first, files, subs):
    out = first
    if COUNT_FILES.search(out):
        out = COUNT_FILES.sub(plural(files, "file") if files else "no files of its own", out, count=1)
    if COUNT_SUBS.search(out):
        out = COUNT_SUBS.sub(plural(subs, "subcategory") if subs else "no subcategories", out, count=1)
    return out

def refresh_paren(paren, title, info, dates):
    f = info.get(title)
    files, subs = (int(f[2]), int(f[3])) if f and f[2].isdigit() else (0, 0)
    kept = []
    for c in split_top(paren):
        s, gone = strip_dates(c)
        if gone:
            DROPPED.append(gone)
        if s:
            kept.append(s)
    first, rest = "", kept
    if kept and (COUNT_FILES.search(kept[0]) or COUNT_SUBS.search(kept[0])):
        first, rest = refresh_counts(kept[0], files, subs), kept[1:]
    elif kept and DESCR.match(kept[0]):
        # a note that opens with what the page is ("decade category", "category, 5 period documents"): the date goes after it
        first, rest = kept[0], kept[1:]
        if DESCR.fullmatch(first) and (files or subs):
            first += ", " + (plural(files, "file") if files else "no files of its own") + (f" and {plural(subs, 'subcategory')}" if subs else "")
    dc = date_clause(title, info, dates)
    return "; ".join([x for x in [first, dc] + rest if x])

def new_cat_part(title, info, dates, line=""):
    f = info.get(title)
    files, subs = (int(f[2]), int(f[3])) if f and f[2].isdigit() else (0, 0)
    if files:
        bits = ["category, " + plural(files, "file") + (f" and {plural(subs, 'subcategory')}" if subs else "")]
    elif subs:
        bits = [f"category of {plural(subs, 'subcategory')}, no files of its own"]
    else:
        bits = ["category"]
    dc = date_clause(title, info, dates)
    if dc:
        bits.append(dc)
    return " · ".join([f"[Commons: {title}]({cat_url(title)}) ({'; '.join(bits)})"] + old_subs(title, dates, line))

def refresh_line(text, info, dates, filesinfo, problems, tag):
    def one(m):
        t0 = title_of(m.group("url"))
        t, why = resolve(t0, info)
        if t is None:
            problems.append(f"{tag}: category {t0} is {why}; handle by hand")
            return m.group(0)
        if why == "not checked":
            problems.append(f"{tag}: {t0} not in info.txt")
            return m.group(0)
        label = m.group("text")
        url = m.group("url")
        if t != t0:
            label = label.replace(t0, t).replace(t0.replace(" ", "_"), t)
            url = cat_url(t)
            problems.append(f"{tag}: followed redirect {t0} -> {t}")
        if t not in dates:
            problems.append(f"{tag}: {t} has no date scan")
        paren = m.group("paren")
        if paren is None and t != "Bois Jacques":
            f = info.get(t)
            problems.append(f"{tag}: {t} has no note right after its link; edit by hand "
                            f"({f[2] if f else '?'} files, {f[3] if f else '?'} subcategories; date scan: {date_clause(t, info, dates) or 'none'})")
        if paren is None:
            return f"[{label}]({url})"
        extra = old_subs(t, dates, text)
        return f"[{label}]({url}){m.group('sp')}({refresh_paren(paren, t, info, dates)})" + "".join(" · " + x for x in extra)
    new = CAT_OCC.sub(one, text)
    for u in FILE_OCC.findall(text):
        ft = title_of(u)
        f = filesinfo.get(ft)
        if not f:
            problems.append(f"{tag}: file {ft} not in files.txt")
        elif f[1] != "ok":
            problems.append(f"{tag}: file {ft} is {f[1]}; handle by hand")
    return new

def none_found(term):
    t = f' for "{term}"' if term else ""
    return f"no Commons category for this place turned up in a search{t} on {CHECK_DATE}"

def build(run, e, choice, info, dates, filesinfo, searched, problems):
    tag = f"{run}|{e['code']}|{e['example']}"
    text = e["text"]
    if choice is None:
        if e["categories"] or e["files"]:
            return refresh_line(text, info, dates, filesinfo, problems, tag)
        term = e["term"]
        if run != 4 and term and term.casefold() not in searched:
            problems.append(f"{tag}: the term \"{term}\" is not in search.txt")
        if run == 4:
            problems.append(f"{tag}: Run 4 place without a choice line; record the search in choices.txt")
            return text
        return f"none found: {none_found(term)}. Look up yourself: browse the town's category on Wikimedia Commons."
    _, code, key, titles, qual, cterm = choice
    final = []
    for t in titles:
        r, why = resolve(t, info)
        if r is None:
            problems.append(f"{tag}: chosen {t} is {why}")
        elif r not in final:
            final.append(r)
            if r not in dates:
                problems.append(f"{tag}: {r} has no date scan")
    term = cterm or e["term"]
    if run == 4:
        rest = text
        if final:
            rest = re.sub(r"^none verified online\.\s*Look up yourself:\s*", "For wartime photographs, look up yourself: ", rest)
            head = " · ".join(new_cat_part(t, info, dates, text) for t in final)
            tail = f" ({qual})" if qual else ""
            return head + tail + " · " + rest
        if rest.startswith("none verified online."):
            return rest.replace("none verified online.", f"none verified online; {none_found(term)}.", 1)
        return rest + f" · {none_found(term)}"
    if not final:
        return f"none found: {none_found(term)}. Look up yourself: browse the town's category on Wikimedia Commons."
    parts = [new_cat_part(t, info, dates) for t in final]
    tail = "; ".join([q.strip() for q in qual.split(";") if q.strip()] + ["pick photographs from before 1945"])
    return " · ".join(parts) + f" ({tail})"

# Hand fixes after the automatic rewrite: (run, code, example start) -> [(old text, new text)]
FIXUPS = {
    (4, "NPC-1", "Hondschoote"): [('look up yourself: Commons category "Hondschoote" (found in a search, never opened); ',
                                   "look up yourself: ")],
    (4, "ALS-2", "Ammerschwihr"): [("25 dated before 1946, the latest 1938; largely post-war)",
                                    "25 dated before 1946, the latest 1938)")],
    (2, "DE-2", "Eickesches Haus"): [("(category, 12 files; 1 dated before 1946, the latest 1900)",
                                      "(category, 12 files; 1 dated before 1946, a postcard of 1900)")],
    (2, "DE-3", "Zwinger"): [("(category, 273 files; 26 dated before 1946, the latest 1945; ",
                              "(category, 273 files; 26 dated before 1946, the latest 1945, among them two of 1945 whose titles name the ruin; ")],
    (2, "AT-6", "Stadtbahn arches"): [("(category, 49 files; 1 dated before 1946, the latest 1905; ",
                                       "(category, 49 files; 1 dated before 1946, a 1905 plate named \"Ansicht der Viaduktstrecke\"; "),
                                      ("(umbrella category, 44 files; 25 dated before 1946, the latest 1939)",
                                       "(umbrella category, 44 files; 25 dated before 1946, the latest 1939, among them files named \"Stadtbahn 1928\" and \"Stadtbahn 1939\")")],
    (2, "DEAT-1", "Stadtplatz"): [("(category, 149 files; none dated before 1946)",
                                   "(category, 149 files; none dated before 1946, so for shape only)")],
    (4, "ARD-1", "Foy"): [("holds modern photos of the foxholes (26 files, dates not checked)",
                           "holds modern photos of the foxholes (26 files and 2 subcategories; none dated before 1946)")],
}

def fixup(run, e, new, problems):
    for (r, code, start), subs in FIXUPS.items():
        if r == run and e["code"] == code and e["example"].startswith(start):
            for a, b in subs:
                if a not in new:
                    problems.append(f"{run}|{code}|{e['example']}: fix-up text not found: {a[:60]}")
                new = new.replace(a, b)
    return new

def cmd_lines(run, work, todo_path):
    todo = json.load(open(todo_path, encoding="utf-8"))
    info = load_pipe(os.path.join(work, "info.txt"), 5)
    dates = load_pipe(os.path.join(work, "dates.txt"), 7)
    filesinfo = load_pipe(os.path.join(work, "files.txt"), 6)
    searched = {k.casefold() for k in load_pipe(os.path.join(work, "search.txt"), 3)}
    choices = []
    cp = os.path.join(work, "choices.txt")
    if os.path.exists(cp):
        for line in open(cp, encoding="utf-8"):
            if line.strip() and not line.startswith("#"):
                r, code, key, titles, qual, term = (line.rstrip("\n").split("|") + [""] * 6)[:6]
                if int(r) == run:
                    choices.append((int(r), code, key, [t.strip() for t in titles.split(";;") if t.strip()], qual.strip(), term.strip()))
    used, out, review, problems = set(), [], [], []
    for e in todo["examples"]:
        ch = [c for c in choices if c[1] == e["code"] and e["example"].startswith(c[2])]
        if len(ch) > 1:
            problems.append(f"{run}|{e['code']}|{e['example']}: {len(ch)} choices match")
        if ch:
            used.add(ch[0][1:3])
        new = fixup(run, e, build(run, e, ch[0] if ch else None, info, dates, filesinfo, searched, problems), problems)
        out.append([e["file"], e["line"], e["code"], e["example"], e["text"], new])
        if new != e["text"]:
            review.append(f"- **{e['code']} {e['example']}** ({e['file']}:{e['line']})\n  - old: {e['text']}\n  - new: {new}")
    for c in choices:
        if c[1:3] not in used:
            problems.append(f"choice not used: {c[1]} {c[2]}")
    with open(os.path.join(work, f"lines_run{run}.tsv"), "w", encoding="utf-8", newline="") as fh:
        w = csv.writer(fh, delimiter="\t")
        w.writerow(["file", "line", "code", "example", "old", "new"])
        w.writerows(out)
    open(os.path.join(work, f"lines_run{run}_review.md"), "w", encoding="utf-8").write(
        f"# Proposed photo lines, Run {run}\n\n" + "\n".join(review) + "\n\n# Problems\n\n" + "\n".join(f"- {p}" for p in problems)
        + "\n\n# Old date notes replaced by the scan\n\n" + "\n".join(f"- {d}" for d in DROPPED) + "\n")
    print(f"run {run}: {len(out)} example lines, {len(review)} changed, {len(problems)} problems")
    for p in problems:
        print("  " + p)

def cmd_apply(run, work, parts):
    label = "1940s photos" if run == 4 else "Commons"
    rows = list(csv.DictReader(open(os.path.join(work, f"lines_run{run}.tsv"), encoding="utf-8"), delimiter="\t"))
    by_file = {}
    for r in rows:
        by_file.setdefault(r["file"], []).append(r)
    changed = 0
    for fn, rs in by_file.items():
        path = os.path.join(parts, fn)
        lines = open(path, encoding="utf-8").read().split("\n")
        for r in rs:
            i = int(r["line"]) - 1
            if lines[i] != f"  - {label}: " + r["old"]:
                sys.exit(f"{fn}:{r['line']}: line does not match the expected old text; re-run 'lines' on the current parts")
            new = f"  - {label}: " + r["new"]
            if lines[i] != new:
                lines[i] = new
                changed += 1
        open(path, "w", encoding="utf-8").write("\n".join(lines))
    print(f"run {run}: applied, {changed} lines changed in {len(by_file)} files")

if __name__ == "__main__":
    if len(sys.argv) == 5 and sys.argv[1] == "lines":
        cmd_lines(int(sys.argv[2]), sys.argv[3], sys.argv[4])
    elif len(sys.argv) == 5 and sys.argv[1] == "apply":
        cmd_apply(int(sys.argv[2]), sys.argv[3], sys.argv[4])
    else:
        sys.exit(__doc__)
