#!/usr/bin/env python3
"""Run 3 Commons check from a cloud session whose network allows commons.wikimedia.org.

The same four jobs as commons_api.js (written for the browser of Musti's desktop app), with the same output
lines, so commons_update.py and commons_notes2.py read either. Requests go one at a time, read-only.
Prepared 20 Dec 2026.

Usage: python3 commons_api.py JOB ITEMS.json OUT.txt
  JOB    info | search | files | dates
  ITEMS  a JSON array of category titles (info, dates), search terms (search) or file names (files)
  OUT    output lines (see commons_update.py); written as the job goes, so a stopped run keeps its lines
Set COMMONS_API to another api.php URL to test against a mock.
"""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request

API = os.environ.get("COMMONS_API", "https://commons.wikimedia.org/w/api.php")
UA = "StructbaseLibraryCheck/1.0 (reference research; serial read-only requests)"
OLD_MIN, OLD_MAX, LATE_MIN = 1839, 1945, 1930
HIST = re.compile(r"histor|archiv|old (photo|view|postcard|map)|postcards?|ansichtskart|pohlednic|pocztówk|képeslap|razglednic|dopisnic|fortepan|before 19|in the 1[89]\d0s|\b1[89]\d\d\b|interwar|world war|1939|1944|1945|drawings|engravings|lithograph|plans of|NAC|Narodowe Archiwum|Rijksmuseum|Gemeindebau", re.I)
PAUSE = float(os.environ.get("COMMONS_PAUSE", "0.1"))

def get(params):
    q = {"action": "query", "format": "json", "formatversion": "2", **params}
    url = API + "?" + urllib.parse.urlencode(q)
    last = None
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=60) as r:
                j = json.loads(r.read().decode("utf-8"))
            time.sleep(PAUSE)
            if "error" in j:
                last = "API " + j["error"].get("code", "?")
                if j["error"].get("code") == "maxlag":
                    time.sleep(5)
                    continue
                raise RuntimeError(last)
            return j
        except urllib.error.HTTPError as e:
            last = f"HTTP {e.code}"
            if e.code in (403, 407):      # a refusal by the network policy: do not retry
                raise RuntimeError(last)
            time.sleep(2 + 3 * attempt)
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            last = str(e)
            time.sleep(2 + 3 * attempt)
    raise RuntimeError(last or "failed")

def get_all(params, limit=None):
    pages, cont, extra = {}, {}, {"normalized": [], "redirects": []}
    for _ in range(60):
        j = get({**params, **cont})
        qy = j.get("query", {})
        for k in ("normalized", "redirects"):
            extra[k].extend(qy.get(k, []))
        for p in qy.get("pages", []):
            o = pages.setdefault(p["title"], {})
            for k, v in p.items():
                if isinstance(v, list) and isinstance(o.get(k), list):
                    o[k] = o[k] + v
                else:
                    o[k] = v
        c = j.get("continue")
        if not c or (limit and len(pages) >= limit and not any(k != "continue" and not k.startswith("g") for k in c)):
            break
        cont = c
    return pages, extra

def T(t):
    return t if t.startswith(("Category:", "File:")) else "Category:" + t

def bare(t):
    return re.sub(r"^(Category|File):", "", t)

def clean(s):
    s = "" if s is None else str(s)
    s = re.sub(r"<[^>]*>", " ", s).replace("&nbsp;", " ").replace("&amp;", "&")
    s = re.sub(r"[|^\n\r]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()

def years(s):
    return [int(y) for y in re.findall(r"(?<!\d)(1[5-9]\d\d|20\d\d)(?!\d)", clean(s))]

def info(titles, emit):
    for i in range(0, len(titles), 50):
        batch = [T(t) for t in titles[i:i + 50]]
        pages, ex = get_all({"prop": "categoryinfo|categories", "clshow": "!hidden", "cllimit": "max", "redirects": "1", "titles": "|".join(batch)})
        norm = {n["from"]: n["to"] for n in ex["normalized"]}
        redir = {n["from"]: n["to"] for n in ex["redirects"]}
        rows = []
        for a in batch:
            n = norm.get(a, a)
            tgt = redir.get(n)
            p = pages.get(tgt or n, {"missing": True})
            ci = p.get("categoryinfo") or {"files": 0, "subcats": 0}
            state = "missing" if p.get("missing") else ("hard-redirect:" + bare(tgt) if tgt else "ok")
            if not p.get("missing") and not ci.get("files") and not ci.get("subcats"):
                state = "empty"
            parents = clean("; ".join(bare(c["title"]) for c in (p.get("categories") or [])[:6]))
            rows.append({"page": tgt or n, "f": [bare(n), state, str(ci.get("files") or 0), str(ci.get("subcats") or 0), parents]})
        empty = [x for x in rows if x["f"][1] == "empty"]
        for k in range(0, len(empty), 50):
            part = empty[k:k + 50]
            rp, _ = get_all({"prop": "revisions", "rvprop": "content", "rvslots": "main", "titles": "|".join(x["page"] for x in part)})
            for x in part:
                p = rp.get(x["page"], {})
                w = (((p.get("revisions") or [{}])[0].get("slots") or {}).get("main") or {}).get("content", "")
                m = re.search(r"\{\{\s*(?:Category redirect|Cat redirect|Categoryredirect|Seecat|Category move|Catredirect)\s*\|\s*(?:Category:)?([^|}]+)", w, re.I)
                d = re.search(r"\{\{\s*(?:Disambig|Category disambiguation|Catdisambig)", w, re.I)
                x["f"][1] = "redirect:" + clean(m.group(1)) if m else ("disambiguation" if d else "empty")
        for x in rows:
            emit("|".join(x["f"]))

def search(terms, emit):
    for term in terms:
        words = [w for w in re.sub(r"[(),„”\"“]", " ", term).split() if w]
        mode = "intitle"
        try:
            pages, _ = get_all({"generator": "search", "gsrnamespace": "14", "gsrlimit": "10", "gsrsearch": " ".join("intitle:" + w for w in words), "prop": "categoryinfo"}, 10)
            if not pages:
                mode = "loose"
                pages, _ = get_all({"generator": "search", "gsrnamespace": "14", "gsrlimit": "5", "gsrsearch": " ".join(words), "prop": "categoryinfo"}, 5)
            hits = sorted(pages.values(), key=lambda p: p.get("index", 0))
            hs = ["@@".join([clean(bare(p["title"])), str((p.get("categoryinfo") or {}).get("files", 0)), str((p.get("categoryinfo") or {}).get("subcats", 0))]) for p in hits]
            emit("|".join([clean(term), mode if hs else "none", "^^".join(hs)]))
        except RuntimeError as e:
            emit("|".join([clean(term), "error " + clean(e), ""]))

def files(titles, emit):
    for i in range(0, len(titles), 50):
        batch = [t if t.startswith("File:") else "File:" + t for t in titles[i:i + 50]]
        pages, ex = get_all({"prop": "imageinfo|categories", "iiprop": "extmetadata|size", "iiextmetadatafilter": "DateTimeOriginal|ImageDescription|ObjectName", "clshow": "!hidden", "cllimit": "max", "redirects": "1", "titles": "|".join(batch)})
        norm = {n["from"]: n["to"] for n in ex["normalized"]}
        redir = {n["from"]: n["to"] for n in ex["redirects"]}
        for a in batch:
            n = norm.get(a, a)
            tgt = redir.get(n)
            p = pages.get(tgt or n, {"missing": True})
            if not p.get("imageinfo"):
                emit("|".join([bare(n), "missing", "", "", "", ""]))
                continue
            m = (p["imageinfo"][0] or {}).get("extmetadata") or {}
            date = clean((m.get("DateTimeOriginal") or {}).get("value"))
            ys = years(date)
            cap = clean((m.get("ImageDescription") or {}).get("value") or (m.get("ObjectName") or {}).get("value"))[:160]
            cats = "; ".join(clean(bare(c["title"])) for c in (p.get("categories") or []))
            emit("|".join([bare(n), "redirect:" + bare(tgt) if tgt else "ok", date, str(min(ys)) if ys else "", cap, cats]))

def dates(cats, emit):
    for cat0 in cats:
        cat = T(cat0)
        try:
            cont, listed, scanned, old = {}, 0, 0, []
            for _ in range(40):
                if listed >= 500:
                    break
                j = get({"generator": "categorymembers", "gcmtitle": cat, "gcmtype": "file", "gcmlimit": "50", "prop": "imageinfo", "iiprop": "extmetadata", "iiextmetadatafilter": "DateTimeOriginal", **cont})
                for p in j.get("query", {}).get("pages", []):
                    listed += 1
                    ii = (p.get("imageinfo") or [None])[0]
                    if not ii:
                        continue
                    scanned += 1
                    ys = years(((ii.get("extmetadata") or {}).get("DateTimeOriginal") or {}).get("value"))
                    if ys and OLD_MIN <= min(ys) <= OLD_MAX:
                        old.append((min(ys), bare(p["title"])))
                if not j.get("continue"):
                    break
                cont = j["continue"]
            late = sum(1 for y, _ in old if y >= LATE_MIN)
            old.sort(key=lambda x: (-x[0], x[1]))
            sj = get({"list": "categorymembers", "cmtitle": cat, "cmtype": "subcat", "cmlimit": "500"})
            names = [c["title"] for c in sj.get("query", {}).get("categorymembers", []) if HIST.search(c["title"])]
            subs = []
            if names:
                rp, _ = get_all({"prop": "categoryinfo", "titles": "|".join(names[:5])})
                subs = ["@@".join([clean(bare(p["title"])), str((p.get("categoryinfo") or {}).get("files", 0)), str((p.get("categoryinfo") or {}).get("subcats", 0))]) for p in rp.values()]
            emit("|".join([bare(cat), str(listed), str(scanned), str(len(old)), str(late), "^^".join(f"{y}@@{clean(t)}" for y, t in old[:3]), "^^".join(subs)]))
        except RuntimeError as e:
            emit("|".join([bare(cat), "error " + clean(e), "", "", "", "", ""]))

JOBS = {"info": info, "search": search, "files": files, "dates": dates}

if __name__ == "__main__":
    if len(sys.argv) != 4 or sys.argv[1] not in JOBS:
        sys.exit(__doc__)
    items = json.load(open(sys.argv[2], encoding="utf-8"))
    n = 0
    with open(sys.argv[3], "w", encoding="utf-8") as out:
        def emit(line):
            global n
            n += 1
            out.write(line + "\n")
            out.flush()
        JOBS[sys.argv[1]](items, emit)
    print(f"{sys.argv[1]}: {len(items)} items, {n} lines -> {sys.argv[3]}")
