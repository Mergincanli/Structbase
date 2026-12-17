#!/usr/bin/env python3
"""Build a compact digest of every Run 1 entry for the finish writer.
Usage: python3 run1_digest.py [--parts DIR] [--out FILE]"""
import sys, re, argparse, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import run1_build as rb


def words(t, n):
    t = re.sub(r'\s+', ' ', t).strip()
    w = t.split(' ')
    return t if len(w) <= n else ' '.join(w[:n]) + ' …'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--parts', default='/home/claude/reports/run1_parts')
    ap.add_argument('--out', default='/home/claude/reports/run1_digest.md')
    a = ap.parse_args()
    problems, out = [], ["# Run 1 digest for the finish writer", "",
                         "One block per entry, cut from the chapters in `/home/claude/reports/run1_parts/`. Citations are kept where they fell inside the cut text; read the chapter itself for anything you quote.", ""]
    n = 0
    for f in rb.ENTRY_FILES:
        p = os.path.join(a.parts, f)
        if not os.path.exists(p):
            out.append(f"(missing chapter {f})\n")
            continue
        text, _, _ = rb.split_notdoc(open(p, encoding='utf-8').read())
        for e in rb.parse_entries(f, text, problems):
            s = e['secs']
            n += 1
            out += [f"## {e['code']} · {e['name']}", "",
                    f"- Chapter: {e['chapter']}" + (f"; pair: {e['pair']}" if e['pair'] else ''),
                    f"- Category: {e['category']}; confidence: {e['confidence']}; real storey vs 350 cm: {e['storey_vs_kit']}",
                    f"- At a glance: {e['glance']}",
                    f"- Silhouette and roof: {words(s[rb.FIELDS[3]], 140)}",
                    f"- Palette: {rb.labelled(s[rb.FIELDS[4]], 'Palette')}",
                    f"- Signature details: {words(s[rb.FIELDS[5]], 90)}",
                    f"- Kit fit: {rb.labelled(s[rb.FIELDS[6]], 'Kit fit')}",
                    f"- Damage: {words(s[rb.FIELDS[7]], 70)}",
                    f"- Examples: {' | '.join(x['label'] for x in e['examples'])}", ""]
    open(a.out, 'w', encoding='utf-8').write('\n'.join(out))
    print(f"{a.out}: {n} entries, {len(' '.join(out).split()):,} words")
    if problems:
        print('structure problems seen while parsing:', *problems[:30], sep='\n  ')


if __name__ == '__main__':
    main()
