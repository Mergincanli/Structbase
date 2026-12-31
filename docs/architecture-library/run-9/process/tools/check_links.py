#!/usr/bin/env python3
"""Check that every non-Google URL in a markdown file was opened during research.

Usage: python3 check_links.py FILE.md [FILE2.md ...]
Allowed = URLs listed in any '## LINK LOG — OPENED' section of the notes, plus
URLs in commons_verified.md's own opened log. Google Maps search links and Google
Images search links are checked for form instead.
"""
import re, sys, glob, os, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.path.normpath(os.path.join(HERE, '..', '..', '..'))
# Run 5's own notes, then the notes of Runs 1 to 4 (a page opened there may be cited again)
NOTES = [os.path.join(LIB, f'run-{n}', 'research-notes') for n in (9, 8, 7, 6, 5, 1, 2, 3, 4)]
URL_RE = re.compile(r'https?://[^\s<>"\]]+')

def clean(u):
    u = u.strip()
    # strip trailing punctuation that is not part of the URL
    while u and u[-1] in '.,;:!?\'"*':
        u = u[:-1]
    # balance parentheses: drop trailing ')' not matched by '('
    while u.endswith(')') and u.count(')') > u.count('('):
        u = u[:-1]
    while u and u[-1] in '.,;:!?\'"*':
        u = u[:-1]
    return u

def norm(u):
    u = clean(u)
    u = re.sub(r'#.*$', '', u)            # drop fragment
    try:
        u = urllib.parse.unquote(u)
    except Exception:
        pass
    u = u.replace(' ', '_')
    u = re.sub(r'^http://', 'https://', u)
    u = re.sub(r'^https://www\.', 'https://', u)
    u = re.sub(r'^https://([a-z\-]+)\.m\.wikipedia', r'https://\1.wikipedia', u)
    return u.rstrip('/').lower()

def opened_urls():
    allowed = {}
    for path in [p for d in NOTES for p in sorted(glob.glob(os.path.join(d, '*.md')))]:
        text = open(path, encoding='utf-8').read()
        lines = text.split('\n')
        in_open = False
        for ln in lines:
            if re.match(r'^#{1,3}\s', ln):
                t = ln.upper()
                if 'LINK LOG' in t and 'NOT OPENED' in t:
                    in_open = False
                elif 'LINK LOG' in t and 'OPENED' in t:
                    in_open = True
                else:
                    in_open = False
                continue
            if in_open:
                for m in URL_RE.findall(ln):
                    allowed.setdefault(norm(m), os.path.basename(path))
    return allowed

def check(path, allowed):
    text = open(path, encoding='utf-8').read()
    bad, google_bad, n = [], [], 0
    for i, ln in enumerate(text.split('\n'), 1):
        for m in URL_RE.findall(ln):
            u = clean(m)
            n += 1
            if u.startswith('https://www.google.com/maps/search/?api=1&query='):
                q = u.split('query=', 1)[1]
                if not q or re.search(r'-?\d+\.\d+%2C-?\d+\.\d+|-?\d+\.\d+,\s*-?\d+\.\d+', q):
                    google_bad.append((i, u))
                continue
            if u.startswith('https://www.google.com/search?') and 'tbm=isch' in u:
                continue
            if re.match(r'^https?://(www\.)?google\.[a-z.]+/(maps|search)', u):
                # a Google Maps or Google search link that is not in the allowed form
                google_bad.append((i, u))
                continue
            if norm(u) not in allowed:
                bad.append((i, u))
    return n, bad, google_bad

if __name__ == '__main__':
    allowed = opened_urls()
    if len(sys.argv) < 2:
        print('opened URLs known:', len(allowed))
        sys.exit(0)
    rc = 0
    for p in sys.argv[1:]:
        n, bad, gbad = check(p, allowed)
        print(f'{p}: {n} URLs, {len(bad)} not in any opened log, {len(gbad)} Google links in the wrong form')
        for i, u in bad:
            print(f'  NOT OPENED  line {i}: {u}')
        for i, u in gbad:
            print(f'  BAD GOOGLE  line {i}: {u}')
        if bad or gbad:
            rc = 1
    sys.exit(rc)
