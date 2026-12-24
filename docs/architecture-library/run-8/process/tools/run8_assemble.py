#!/usr/bin/env python3
"""Check single entry files and join them into the chapter files that run8_build.py reads.

Usage:
  python3 run8_assemble.py --check FILE.md [FILE2.md ...]   check the shape of entry files
  python3 run8_assemble.py [DIR]                            write the four chapters, and copies of 00_method.md and
                                                            40_finish.md, to DIR (default /tmp/run8_build/parts)

One entry is one file, ../parts/entries/TR-<n>.md: a "row" comment on top, the entry, a "notdoc" comment
at the end. The words around the entries (intro, considered candidates) are in ../parts/entries/_chapters.md.
"""
import os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
PARTS = os.path.join(HERE, '..', 'parts')
NOTES = os.path.join(HERE, '..', '..', 'research-notes')
FIELDS = ['1. Name and local term', '2. Regions and period', '3. Building types', '4. Silhouette and roof',
          '5. Facade', '6. Signature details', '7. Typical proportions', '8. Damaged and ruined look',
          '9. Weathering and vegetation', '10. Architects and builders', '11. Real examples',
          '12. Nano Banana 3 prompt', '13. Sources', '14. Confidence']
CATEGORIES = ['Urban or civic', 'Regional or vernacular', 'Expressive 1870–1939', 'Industrial or infrastructure 1870–1939']
STYLE_SENTENCE = ("Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm "
                  "colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached "
                  "Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.")
CHAPTERS = [('10_city.md', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 25, 26, 27, 28]),
            ('20_regions.md', [11, 12, 13, 14, 15, 16, 17, 18, 22, 29, 30, 31, 32]),
            ('25_landmarks.md', [33, 34, 35, 36, 37, 38, 39, 40]), ('30_industry.md', [19, 20, 21, 23, 24, 41, 42])]


def example_names():
    out, code = {}, None
    for line in open(os.path.join(NOTES, 'commons_verified.md'), encoding='utf-8'):
        m = re.match(r'^## (TR-\d+) ', line)
        if m:
            code = m.group(1)
        m = re.match(r'^- \*\*(.+?)\*\*', line)
        if m and code:
            out.setdefault(code, []).append(m.group(1))
    return out


def read(path):
    text = open(path, encoding='utf-8').read().strip() + '\n'
    row = re.search(r'\A<!-- row:\s*(\|.*\|)\s*-->\s*\n', text)
    gaps = re.search(r'\n<!-- notdoc:\s*\n(.*?)\n?-->\s*\Z', text, flags=re.S)
    body = text[row.end() if row else 0:gaps.start() if gaps else None].strip()
    return row.group(1).strip() if row else '', body, gaps.group(1).strip() if gaps else ''


def check(path, names):
    code = os.path.basename(path)[:-3]
    row, body, gaps = read(path)
    bad = []
    if not row:
        bad.append('no row comment on the first line')
    elif len(row.strip('|').split('|')) != 6 or not row.startswith(f'| {code} |'):
        bad.append('the row needs six cells and starts with the code')
    elif row.strip('|').split('|')[2].strip() not in CATEGORIES:
        bad.append('the category in the row is not one of the four')
    if not gaps:
        bad.append('no notdoc comment at the end')
    if not re.match(rf'### {code} · .+ \(.+\)\n', body):
        bad.append('the heading is not "### CODE · name (term)"')
    m = re.search(r'^\*\*Category:\*\* (.+)$', body, flags=re.M)
    if not m or m.group(1).strip() not in CATEGORIES:
        bad.append('category line missing or not one of the four')
    if not re.search(r'^\*\*At a glance:\*\* .+$', body, flags=re.M):
        bad.append('no at-a-glance line')
    heads = re.findall(r'^#+ (.+)$', body, flags=re.M)[1:]
    if heads != FIELDS:
        bad.append(f'field headings differ: {[h for h in heads if h not in FIELDS] or "order or number"}')
    for label in ('Palette', 'Street furniture', 'Kit fit'):
        if len(re.findall(rf'^\*\*{label}:\*\* .+$', body, flags=re.M)) != 1:
            bad.append(f'needs exactly one "{label}" line')
    if not re.search(r'^\*\*Confidence: (High|Medium|Low)\.\*\* .+$', body, flags=re.M):
        bad.append('no confidence line in the right form')
    ex = re.findall(r'^- \*\*(.+?)\*\*\. .+\n  - Maps: \{\{MAPS: [^{}()]+, Turkey\}\}\n  - Commons: \{\{COMMONS\}\}\n  - Images: \{\{IMAGES: [^{}]+\}\}$',
                    body, flags=re.M)
    if ex != names.get(code, []):
        bad.append(f'examples differ from commons_verified.md: missing {[n for n in names.get(code, []) if n not in ex]}, extra {[n for n in ex if n not in names.get(code, [])]}')
    quote = [l[2:] for l in body.split('\n') if l.startswith('> ')]
    if len(quote) != 1 or not quote[0].strip().endswith(STYLE_SENTENCE):
        bad.append('field 12 is not one blockquote that ends with the style sentence')
    elif not 110 <= len(quote[0].split()) <= 200:
        bad.append(f'field 12 has {len(quote[0].split())} words')
    rest = '\n'.join(l for l in body.split('\n') if not l.startswith('> ') and l != '#### 12. Nano Banana 3 prompt') + gaps + row
    for word in (r'\bprompts?\b', r'nano banana', r'concept[- ]sheet', r'\bastra\b', r'\bmusti\b', '—', '→', r'kulturenvanteri\.com'):
        if re.search(word, rest, flags=re.I):
            bad.append(f'forbidden outside field 12: {word}')
    print(f'{code}: {len(body.split()):,} words, {len(ex)} examples, ' + ('shape is right' if not bad else 'FIX:'))
    for b in bad:
        print('   ', b)
    return not bad


def assemble(dest):
    os.makedirs(dest, exist_ok=True)
    for name in ('00_method.md', '40_finish.md'):
        shutil.copy(os.path.join(PARTS, name), dest)
    words = {}
    for block in re.split(r'^(?=# )', open(os.path.join(PARTS, 'entries', '_chapters.md'), encoding='utf-8').read(), flags=re.M):
        m = re.match(r'# (\S+)\n', block)
        if m:
            title, intro, considered = [x.strip() for x in block[m.end():].split('\n---\n')]
            words[m.group(1)] = title, intro, considered
    for name, numbers in CHAPTERS:
        title, intro, considered = words[name]
        rows, bodies, gaps = [], [], []
        for n in numbers:
            row, body, gap = read(os.path.join(PARTS, 'entries', f'TR-{n}.md'))
            rows.append(row)
            bodies.append(body)
            gaps += [re.sub(r'^- ', f'- **TR-{n}:** ', g) for g in gap.split('\n') if g.strip()]
        out = [f'## {title}', '', intro, '', '| Code | Style | Category | Silhouette in one line | Real storey vs 350 cm | Confidence |',
               '|---|---|---|---|---|---|', *rows, '', '\n\n'.join(bodies), '', f'### Considered and not given a slot: {title}', '', considered, '',
               f'### Not documented online: {title}', '', *gaps, '']
        open(os.path.join(dest, name), 'w', encoding='utf-8').write('\n'.join(out))
        print(name, len(numbers), 'entries')


if __name__ == '__main__':
    if sys.argv[1:2] == ['--check']:
        names = example_names()
        sys.exit(0 if all([check(p, names) for p in sys.argv[2:]]) else 1)
    assemble(sys.argv[1] if len(sys.argv) > 1 else '/tmp/run8_build/parts')
