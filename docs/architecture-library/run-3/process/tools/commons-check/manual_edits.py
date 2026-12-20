#!/usr/bin/env python3
"""Second Commons check, Run 3: the Commons mentions outside the example lines (20 Dec 2026).

    python3 manual_edits.py WORK_DIR PARTS_DIR [--apply]

Finds the lines that list Commons categories "found by title search only" or "(title only)", and the Bogojina
note, and gives each linked category its size from WORK_DIR/info.txt (redirects followed, so a link may move to
the category its old title points to). Without --apply it prints each old and new line and any problem; with
--apply it rewrites the lines in place. The chapter bullets and the method chapter are edited by hand.
"""
import os, re, sys, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from commons_update import load_pipe, resolve, cat_url, plural, CHECK_DATE

URL = r"(?:[^()\s]|\([^()\s]*\))+"
LINK = re.compile(r"\[((?:Wikimedia )?Commons): ([^\]]+)\]\((https://commons\.wikimedia\.org/wiki/Category:" + URL + r")\)")
SEARCH_ONLY = "found by title search only (nobody has looked at the photographs)"
MUNJARA_OLD = "(check that it is Ozalj's, since Sisak and Zagreb had a *Munjara* too)"
MUNJARA_NEW = "(its parent categories include Ozalj, so it is Ozalj's station; Sisak and Zagreb had a *Munjara* too)"
BOGOJINA_OLD = "a title search found the Commons category "
BOGOJINA_NEW = "its Commons category is "


def size(title, info):
    f = info[title]
    files, subcats = int(f[2] or 0), int(f[3] or 0)
    sub = plural(subcats, "subcategory").replace("subcategorys", "subcategories")
    if files and subcats:
        return f"{plural(files, 'file')} and {sub}"
    if files:
        return plural(files, "file")
    if subcats:
        return f"no files of its own, {sub}"
    return "empty"


def edit(line, info, problems, where):
    title_only = "(title only)" in line
    line = line.replace(MUNJARA_OLD, MUNJARA_NEW).replace(BOGOJINA_OLD, BOGOJINA_NEW)
    line = line.replace(SEARCH_ONLY, f"checked through the Commons API on {CHECK_DATE}, file counts in brackets "
                                     "(nobody has looked at the photographs)")
    out, pos, sizes = [], 0, []
    for m in LINK.finditer(line):
        label, url = m.group(1), m.group(3)
        title = urllib.parse.unquote(url.split("Category:", 1)[1]).replace("_", " ")
        final, why = resolve(title, info)
        out.append(line[pos:m.start()])
        pos = m.end()
        if why == "not checked":
            problems.append(f"{where}: {title} is not in info.txt; left as it was")
            out.append(m.group(0))
            continue
        if final is None:
            problems.append(f"{where}: {title} is {why}; check the sentence by hand")
            out.append(m.group(0) + f" ({why} on {CHECK_DATE})")
            continue
        sz = size(final, info)
        link = f"[{label}: {final}]({cat_url(final)})"
        if final != title:
            sz += f"; the old title {title} points here"
        if title_only:
            out.append(link)
            sizes.append(sz)
        elif line[pos:pos + 2] == " (":
            out.append(link + f" ({sz}; ")
            pos += 2
        else:
            out.append(link + f" ({sz})")
    out.append(line[pos:])
    new = "".join(out)
    if title_only:
        new = new.replace("(title only)", f"({'; '.join(sizes)}, read through the Commons API on {CHECK_DATE})")
    return new


def main():
    work, parts = sys.argv[1], sys.argv[2]
    apply = "--apply" in sys.argv[3:]
    info = load_pipe(os.path.join(work, "info.txt"), 5)
    problems, changed = [], 0
    for name in sorted(os.listdir(parts)):
        if not name.endswith(".md"):
            continue
        path = os.path.join(parts, name)
        lines = open(path, encoding="utf-8").read().split("\n")
        for i, line in enumerate(lines):
            if "commons.wikimedia.org/wiki/Category:" not in line:
                continue
            if not ("(title only)" in line or SEARCH_ONLY in line or line.startswith("- **SI-2, Bogojina.**")):
                continue
            new = edit(line, info, problems, f"{name}:{i + 1}")
            if new != line:
                changed += 1
                print(f"== {name}:{i + 1}\n- {line}\n+ {new}\n")
                lines[i] = new
        if apply:
            open(path, "w", encoding="utf-8").write("\n".join(lines))
    print(f"{changed} lines {'changed' if apply else 'to change'}; {len(problems)} problems")
    for p in problems:
        print("  " + p)


if __name__ == "__main__":
    main()
