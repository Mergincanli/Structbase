#!/usr/bin/env python3
"""Collect every Commons fact Run 3's update needs, in one run, from a session whose network allows
commons.wikimedia.org (prepared 20 Dec 2026). Nothing is written to the report: the outputs feed
commons_update.py and commons_notes2.py, run afterwards.

Usage: python3 collect_all.py WORK_DIR OUT_DIR
  WORK_DIR holds browser_titles.json, browser_terms.json and browser_files.json (from prep_todo.py).
  OUT_DIR receives info.txt, search.txt, files.txt and dates.txt (formats in commons_update.py) and log.txt.
Steps: 1 info on the listed titles; 2 the searches; 3 the single files; 4 info on every redirect target and
on the first five hits of each search; 5 the date scan of every category found with files (up to 500 files
each). Requests go one at a time.
"""
import json, os, subprocess, sys, time

here = os.path.dirname(os.path.abspath(__file__))
work, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
log = open(os.path.join(out, "log.txt"), "a", encoding="utf-8")

def say(msg):
    line = time.strftime("%H:%M:%S", time.gmtime()) + " UTC " + msg
    print(line, flush=True)
    log.write(line + "\n")
    log.flush()

def job(name, items, dest):
    src = os.path.join(out, f"_{name}_{os.path.basename(dest)}.json")
    json.dump(items, open(src, "w", encoding="utf-8"), ensure_ascii=False)
    say(f"{name}: {len(items)} items -> {os.path.basename(dest)}")
    r = subprocess.run([sys.executable, os.path.join(here, "commons_api.py"), name, src, dest], capture_output=True, text=True)
    say((r.stdout + r.stderr).strip())
    if r.returncode:
        sys.exit(f"{name} failed")

def lines(path):
    return [l.rstrip("\n").split("|") for l in open(path, encoding="utf-8") if l.strip()]

say("start")
job("info", json.load(open(os.path.join(work, "browser_titles.json"), encoding="utf-8")), os.path.join(out, "info.txt"))
job("search", json.load(open(os.path.join(work, "browser_terms.json"), encoding="utf-8")), os.path.join(out, "search.txt"))
job("files", json.load(open(os.path.join(work, "browser_files.json"), encoding="utf-8")), os.path.join(out, "files.txt"))

# step 4: redirect targets and search hits not yet checked (two rounds, for redirects of redirects)
for rnd in (1, 2):
    known = {f[0] for f in lines(os.path.join(out, "info.txt"))}
    new = []
    for f in lines(os.path.join(out, "info.txt")):
        if f[1].startswith(("redirect:", "hard-redirect:")):
            t = f[1].split(":", 1)[1]
            if t not in known and t not in new:
                new.append(t)
    if rnd == 1:
        for f in lines(os.path.join(out, "search.txt")):
            for h in [x for x in (f[2] if len(f) > 2 else "").split("^^") if x][:5]:
                t = h.split("@@")[0]
                if t not in known and t not in new:
                    new.append(t)
    if not new:
        break
    extra = os.path.join(out, f"info_extra{rnd}.txt")
    job("info", new, extra)
    known = {f[0] for f in lines(os.path.join(out, "info.txt"))}
    with open(os.path.join(out, "info.txt"), "a", encoding="utf-8") as fh:
        for f in lines(extra):
            if f[0] not in known:
                fh.write("|".join(f) + "\n")

# step 5: dates for every existing category with files
cats = []
for f in lines(os.path.join(out, "info.txt")):
    if f[1] in ("ok",) and f[2].isdigit() and int(f[2]) > 0 and f[0] not in cats:
        cats.append(f[0])
    elif f[1].startswith("hard-redirect:") and f[2].isdigit() and int(f[2]) > 0:
        t = f[1].split(":", 1)[1]
        if t not in cats:
            cats.append(t)
job("dates", cats, os.path.join(out, "dates.txt"))
say("done")
