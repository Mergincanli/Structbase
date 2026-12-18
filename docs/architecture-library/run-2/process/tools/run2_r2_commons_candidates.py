# Collects the round-2 COMMONS CANDIDATES sections into /tmp/r2_candidates.json: [[code, category name, note], ...]
import re, json, glob, os, sys

NOTES = "/home/claude/research_notes/Run 2 Germany Austria Switzerland"
CODE = re.compile(r'\b((?:DE|AT|CH|DEAT|DECH|ATCH|CHIT|DEPL|DECZ|ATCZ|ATHU|SP)-\d+)\b')
out, seen = [], set()
for p in sorted(glob.glob(os.path.join(NOTES, "*_r2.md"))):
    text = open(p, encoding="utf-8").read()
    m = re.search(r'^#{1,3} COMMONS CANDIDATES[^\n]*\n(.*?)(?=^#{1,3} |\Z)', text, re.S | re.M)
    if not m:
        print("no candidates section:", os.path.basename(p), file=sys.stderr)
        continue
    code = ""
    for ln in m.group(1).split("\n"):
        if not ln.strip():
            continue
        cm = CODE.search(ln)
        if cm:
            code = cm.group(1)
        names = re.findall(r'Category:\s*([^|;\]\n`*]+?)(?=\s*(?:[|;\]`*]|\s[—–-]\s|,\s|\s\(|$))', ln)
        if not names:
            parts = [x.strip(" -*`") for x in re.split(r'\s*[|]\s*|\s+[—–]\s+', ln) if x.strip(" -*`")]
            if len(parts) >= 2:
                cand = parts[1] if CODE.fullmatch(parts[0].strip()) else parts[0]
                names = [cand]
        for n in names:
            n = n.strip().strip('"').strip()
            key = (code, n)
            if n and key not in seen and not n.lower().startswith(("file:", "http")):
                seen.add(key)
                out.append([code, n, ln.strip()[:160], os.path.basename(p)])
json.dump(out, open("/tmp/r2_candidates.json", "w", encoding="utf-8"), ensure_ascii=False)
print(len(out), "candidates")
for c in out:
    print(c[3][:14], c[0], "|", c[1])
