#!/usr/bin/env python3
"""Fill the {{COMMONS}} placeholders of the chapters from ../../research-notes/commons_verified.md.

Usage: python3 fill_commons.py [--parts DIR] [--list]
Matches on the entry code and the bold example name. --list prints every example of the chapters as
CODE | example, which is the work list of the Commons check. An example that commons_verified.md does not
have gets an honest "none verified" line and is reported.
"""
import argparse, glob, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
CODE = r'[A-Z]{2,4}-\d+'


def blocks(path):
    code = name = None
    for i, line in enumerate(open(path, encoding='utf-8').read().split('\n')):
        m = re.match(r'^#{2,3} (' + CODE + r')\b', line)
        if m:
            code, name = m.group(1), None
        m = re.match(r'^- \*\*(.+?)\*\*', line)
        if m:
            name = re.sub(r' \([^()]*\)$', '', m.group(1).strip().rstrip('.'))
        yield i, line, code, name


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--parts', default=os.path.join(HERE, '..', 'parts'))
    ap.add_argument('--list', action='store_true')
    a = ap.parse_args()
    known = {}
    notes = os.path.join(HERE, '..', '..', 'research-notes', 'commons_verified.md')
    if os.path.exists(notes):
        for _, line, code, name in blocks(notes):
            m = re.match(r'^\s+- Commons: (.+)$', line)
            if m and code and name:
                known[code, name] = m.group(1).strip()
    missing, filled = [], 0
    for path in sorted(glob.glob(os.path.join(a.parts, '[1-3]*.md'))):
        out = []
        for _, line, code, name in blocks(path):
            if re.match(r'^\s+- Commons: ', line):
                if a.list:
                    print(f'{code} | {name}')
                elif (code, name) in known:
                    line, filled = f'  - Commons: {known[code, name]}', filled + 1
                else:
                    missing.append(f'{code} | {name}')
                    line = f'  - Commons: none verified. Look up yourself: search Wikimedia Commons for "{name}".'
            out.append(line)
        if not a.list:
            open(path, 'w', encoding='utf-8').write('\n'.join(out))
    if not a.list:
        print(f'{filled} Commons lines filled; {len(missing)} without a checked category', *missing, sep='\n  ')


if __name__ == '__main__':
    main()
