#!/usr/bin/env python3
"""Assemble the Run 6 report, expand Google link placeholders, and build the CSV files.

Usage: python3 run6_build.py [--parts DIR] [--build DIR] [--expect N]
Reads the chapter parts (default ../parts/) and writes to /tmp/run6_build/.
Adapted from Run 5's run5_build.py: same parser, same checks, same CSV columns. Commons lines are filled first by fill_commons.py.
"""
import re, os, csv, sys, argparse, urllib.parse

TITLE = "Reference library Run 6: building styles of Italy, Spain and Portugal"
ENTRY_FILES = ["10_italy.md", "11_spain.md", "12_portugal.md", "20_shared_iberia.md", "30_spotlights.md"]
ORDER = ["00_method.md"] + ENTRY_FILES + ["40_finish.md"]
FIELDS = ['1. Name and local term', '2. Regions and period', '3. Building types', '4. Silhouette and roof',
          '5. Facade', '6. Signature details', '7. Typical proportions', '8. Damaged and ruined look',
          '9. Weathering and vegetation', '10. Architects and builders', '11. Real examples',
          '12. Nano Banana 3 prompt', '13. Sources', '14. Confidence']
FIELD_COLS = ['f01_name_local_term', 'f02_regions_period', 'f03_building_types', 'f04_silhouette_roof',
              'f05_facade', 'f06_signature_details', 'f07_typical_proportions', 'f08_damaged_ruined_look',
              'f09_weathering_vegetation', 'f10_architects_builders', 'f11_real_examples',
              'f12_nano_banana_prompt', 'f13_sources', 'f14_confidence']
CATEGORIES = {'Urban or civic', 'Regional or vernacular', 'Expressive 1870–1939', 'Industrial or infrastructure 1870–1939'}
STYLE_SENTENCE = ("Style: a hand-painted living comic with confident dark-brown ink outlines, flat cel shading, muted warm "
                  "colours and a warm paper background, drawn in an isometric three-quarter view, matching the attached "
                  "Townhouse Quarter kit sheet. Keep all flags and insignia blank or blurred.")
KIT_RULES = ("400 cm bays, 350 cm storeys, 40 cm walls, pivot at the bottom-left corner. Walls are built one storey at a time, "
             "solid, with painted inside faces. Doors and windows are real openings, with closed versions as optional separate "
             "pieces. Damage variants use the same pieces. Collision uses Unreal UCX boxes. Triangle budgets: under 500 for plain "
             "walls, pillars and slabs; under 3,000 for window, door and ruined walls; under 1,500 for rubble. Foliage is "
             "alpha-cut cards. Use a shared atlas at about 5 px per cm. Deliver an audit table, the .blend, one FBX per piece and "
             "the atlas PNG. If the style's real storeys are much taller than 350 cm, say so and suggest a taller storey variant.")
CODE = r'[A-Z]{2,4}-\d+'
URL_RE = re.compile(r'\]\((https?://[^()\s]+(?:\([^()\s]*\)[^()\s]*)*)\)')


def maps_url(name):
    return "https://www.google.com/maps/search/?api=1&query=" + urllib.parse.quote_plus(name, safe=',')


def images_url(q):
    return "https://www.google.com/search?tbm=isch&q=" + urllib.parse.quote_plus(q, safe=',')


def expand(text):
    text = re.sub(r'\{\{MAPS:\s*([^}]+?)\s*\}\}', lambda m: f"[Google Maps: {m.group(1)}]({maps_url(m.group(1))})", text)
    text = re.sub(r'\{\{IMAGES:\s*([^}]+?)\s*\}\}', lambda m: f"[Google Images: {m.group(1)}]({images_url(m.group(1))})", text)
    return text


def split_notdoc(text):
    m = re.search(r'^### Not documented online: (.+)$', text, flags=re.M)
    if not m:
        return text, None, None
    rest = text[m.end():]
    n = re.search(r'^#{2,3} ', rest, flags=re.M)
    end = m.end() + n.start() if n else len(text)
    body = text[m.end():end].strip('\n')
    return (text[:m.start()].rstrip() + '\n\n' + text[end:].lstrip()).rstrip() + '\n', m.group(1).strip(), body


def urls(text):
    out = []
    for u in URL_RE.findall(text):
        if u not in out:
            out.append(u)
    return out


def sections(part, problems, code):
    secs = {}
    pos = 0
    for i, f in enumerate(FIELDS):
        h = '#### ' + f
        k = part.find(h, pos)
        if k < 0:
            problems.append(f'{code}: missing or out-of-order field heading "{f}"')
            secs[f] = ''
            continue
        start = k + len(h)
        nxt = None
        for g in FIELDS[i + 1:]:
            j = part.find('#### ' + g, start)
            if j >= 0:
                nxt = j
                break
        secs[f] = part[start:nxt].strip() if nxt else part[start:].strip()
        pos = start
    # The pair heading that opens the next pair (a bold line such as "**Czechia and Slovakia**")
    # sits after the last field of the entry before it: keep it out of that field.
    last = FIELDS[-1]
    secs[last] = re.sub(r'(\n\s*\*\*[^*:\n]+\*\*\s*)+$', '', secs[last]).strip()
    return secs


def labelled(text, label):
    m = re.search(r'^\*\*' + re.escape(label) + r':\*\*\s*(.+)$', text, flags=re.M)
    return m.group(1).strip() if m else ''


def quote_block(text):
    return ' '.join(l[2:] for l in text.split('\n') if l.startswith('> ')).strip()


def parse_entries(fname, text, problems):
    chap = re.search(r'^## (.+)$', text, flags=re.M).group(1).strip()
    table = {}
    for l in text.split('\n'):
        m = re.match(r'^\| (' + CODE + r') \|(.*)\|\s*$', l)
        if m:
            table[m.group(1)] = [c.strip() for c in m.group(2).split('|')]
    pair_of, pair = {}, ''
    for l in text.split('\n'):
        pm = re.match(r'^\*\*([^*:]+)\*\*\s*$', l)
        if pm:
            pair = pm.group(1).strip()
        em = re.match(r'^### (' + CODE + r') · ', l)
        if em:
            pair_of[em.group(1)] = pair
    entries = []
    for part in re.split(r'\n(?=### )', text):
        m = re.match(r'### (' + CODE + r') · (.+)', part)
        if not m:
            continue
        code, name = m.group(1), m.group(2).strip()
        cat = labelled(part, 'Category')
        glance = labelled(part, 'At a glance')
        secs = sections(part, problems, code)
        examples, cur = [], None
        for line in secs[FIELDS[10]].split('\n'):
            em = re.match(r'^- \*\*(.+?)\*\*\.?\s*(.*)$', line)
            if em:
                cur = {'label': em.group(1).strip().rstrip('.'), 'note': em.group(2).strip(), 'maps': '', 'commons': '', 'images': ''}
                examples.append(cur)
                continue
            if cur is None:
                continue
            sm = re.match(r'^\s+- (Maps|Commons|Images):\s*(.*)$', line)
            if sm:
                cur[sm.group(1).lower()] = sm.group(2).strip()
        conf = re.search(r'\*\*Confidence: (High|Medium|Low)\.\*\*', secs[FIELDS[13]])
        row = table.get(code, [])
        local = re.search(r'\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*$', name)
        entries.append({'code': code, 'name': name, 'local': local.group(1).replace('*', '') if local else '', 'category': cat,
                        'glance': glance, 'chapter': chap, 'pair': pair_of.get(code, ''), 'secs': secs,
                        'examples': examples, 'confidence': conf.group(1) if conf else '',
                        'storey_vs_kit': row[3] if len(row) > 3 else '', 'file': fname})
    return entries


def parse_finish(text):
    out = {}
    s3 = re.search(r'^### 3\..*?$(.*?)(?=^### |\Z)', text, flags=re.M | re.S)
    if not s3:
        return out
    rank = 0
    for part in re.split(r'\n(?=#### )', s3.group(1)):
        m = re.match(r'#### (' + CODE + r') · ', part)
        if not m:
            continue
        rank += 1
        sheet = re.search(r'##### Nano Banana 3 concept sheet\s*(.*?)(?=^##### |\Z)', part, flags=re.M | re.S)
        astra = re.search(r'```text\n(.*?)```', part, flags=re.S)
        out[m.group(1)] = {'rank': rank, 'sheet': quote_block(sheet.group(1)) if sheet else '',
                           'astra': astra.group(1).strip() if astra else ''}
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--parts', default='../parts')
    ap.add_argument('--build', default='/tmp/run6_build')
    ap.add_argument('--expect', type=int, default=0)
    a = ap.parse_args()
    os.makedirs(a.build, exist_ok=True)
    problems, texts, notdoc = [], {}, []
    for f in ORDER:
        p = os.path.join(a.parts, f)
        if not os.path.exists(p):
            problems.append(f'missing part {f}')
            continue
        t = open(p, encoding='utf-8').read()
        t, title, body = split_notdoc(t)
        if body:
            notdoc.append((f, title, body))
        texts[f] = expand(t)

    entries = []
    for f in ENTRY_FILES:
        if f in texts:
            entries += parse_entries(f, texts[f], problems)
    finish = parse_finish(texts.get('40_finish.md', ''))

    glance = ["| Code | Style | Category | Country or pair | Real storey vs 350 cm | Confidence | Build first |",
              "|---|---|---|---|---|---|---|"]
    for e in entries:
        where = e['pair'] or e['chapter']
        bf = str(finish[e['code']]['rank']) if e['code'] in finish else ''
        glance.append(f"| {e['code']} | {e['name']} | {e['category']} | {where} | {e['storey_vs_kit']} | {e['confidence']} | {bf} |")
    if '00_method.md' in texts:
        texts['00_method.md'] = texts['00_method.md'].replace('<<AT_A_GLANCE>>', '\n'.join(glance))

    order_index = {f: i for i, f in enumerate(ORDER)}
    nd = ["## Not documented online: things to research on the street yourself", "",
          "These are the things the research looked for and could not find on any page it could open, gathered from every chapter. Each line says where you could look instead: archives, books, local societies, or the street itself.", ""]
    for f, title, body in sorted(notdoc, key=lambda x: order_index.get(x[0], 99)):
        nd += [f"### {title}", "", body, ""]

    report = '\n'.join([f"# {TITLE}", ""] + [texts[f].strip() + "\n" for f in ORDER if f in texts] + ['\n'.join(nd)])
    n_links = len([u for u in re.findall(r'https?://[^\s<>"\])]+', report)
                   if 'google.com/maps/search' not in u and 'google.com/search?' not in u])
    report = report.replace('<<LINK_COUNT>>', f"{n_links:,}")
    report = re.sub(r'\n{3,}', '\n\n', report)
    rp = os.path.join(a.build, 'run6_report.md')
    open(rp, 'w', encoding='utf-8').write(report)

    cols = ['code', 'style_name', 'local_term', 'category', 'country_or_group', 'shared_pair', 'at_a_glance', 'confidence'] + \
           FIELD_COLS + ['palette', 'street_furniture', 'kit_fit', 'real_storey_vs_350cm', 'example_names',
                         'google_maps_links', 'commons_links', 'google_images_links', 'source_links',
                         'build_first_rank', 'concept_sheet_prompt', 'astra_kit_prompt']
    rows = []
    for e in entries:
        s, f = e['secs'], finish.get(e['code'], {})
        row = {'code': e['code'], 'style_name': e['name'], 'local_term': e['local'], 'category': e['category'],
               'country_or_group': e['chapter'], 'shared_pair': e['pair'], 'at_a_glance': e['glance'],
               'confidence': e['confidence']}
        for col, fld in zip(FIELD_COLS, FIELDS):
            row[col] = s[fld]
        row['f12_nano_banana_prompt'] = quote_block(s[FIELDS[11]])
        row['palette'] = labelled(s[FIELDS[4]], 'Palette')
        row['street_furniture'] = labelled(s[FIELDS[5]], 'Street furniture')
        row['kit_fit'] = labelled(s[FIELDS[6]], 'Kit fit')
        row['real_storey_vs_350cm'] = e['storey_vs_kit']
        row['example_names'] = ' | '.join(x['label'] for x in e['examples'])
        row['google_maps_links'] = ' | '.join(u for x in e['examples'] for u in urls(x['maps']))
        row['commons_links'] = ' | '.join(u for x in e['examples'] for u in urls(x['commons']))
        row['google_images_links'] = ' | '.join(u for x in e['examples'] for u in urls(x['images']))
        row['source_links'] = ' | '.join(urls(s[FIELDS[12]]))
        row['build_first_rank'] = f.get('rank', '')
        row['concept_sheet_prompt'] = f.get('sheet', '')
        row['astra_kit_prompt'] = f.get('astra', '')
        rows.append(row)
    cp = os.path.join(a.build, 'run6_styles.csv')
    with open(cp, 'w', encoding='utf-8', newline='') as fh:
        w = csv.DictWriter(fh, fieldnames=cols, quoting=csv.QUOTE_ALL)
        w.writeheader()
        w.writerows(rows)

    ecols = ['style_code', 'style_name', 'example', 'area', 'why_this_example', 'google_maps_link', 'commons_links',
             'commons_check_note', 'google_images_link']
    erows = []
    for e in entries:
        for x in e['examples']:
            m = re.match(r'^(.*?) \(([^()]*)\)$', x['label'])
            place, area = (m.group(1), m.group(2)) if m else (x['label'], '')
            erows.append({'style_code': e['code'], 'style_name': e['name'], 'example': place, 'area': area,
                          'why_this_example': x['note'], 'google_maps_link': ' | '.join(urls(x['maps'])),
                          'commons_links': ' | '.join(urls(x['commons'])), 'commons_check_note': x['commons'],
                          'google_images_link': ' | '.join(urls(x['images']))})
    ep = os.path.join(a.build, 'run6_examples.csv')
    with open(ep, 'w', encoding='utf-8', newline='') as fh:
        w = csv.DictWriter(fh, fieldnames=ecols, quoting=csv.QUOTE_ALL)
        w.writeheader()
        w.writerows(erows)

    # checks
    if a.expect and len(entries) != a.expect:
        problems.append(f'{len(entries)} entries, expected {a.expect}')
    seen = set()
    for e, r in zip(entries, rows):
        c = e['code']
        if c in seen:
            problems.append(f'{c}: duplicate code')
        seen.add(c)
        if e['category'] not in CATEGORIES:
            problems.append(f'{c}: category "{e["category"]}" not one of the four')
        if not e['glance']:
            problems.append(f'{c}: no At a glance line')
        for col in FIELD_COLS:
            if not str(r[col]).strip():
                problems.append(f'{c}: empty {col}')
        for col in ('palette', 'street_furniture', 'kit_fit', 'confidence'):
            if not r[col]:
                problems.append(f'{c}: no {col} line')
        n_ex = len(e['examples'])
        # Italy was widened to 8 to 10 examples a style after delivery, and its regional everyday types
        # (IT-33 on, and the trulli, SP-1) have 20 each. Portugal has 20 a style; Spain has what its sources
        # named, 10 to 24; the shared styles keep 2 to 4.
        if c == 'SP-1' or c.startswith('PT-'):
            lo, hi = 20, 20
        elif c.startswith('IT-'):
            lo, hi = (20, 20) if int(c[3:]) >= 33 else (8, 11)
        elif c.startswith('ES-'):
            lo, hi = 10, 24
        else:
            lo, hi = 2, 4
        if not lo <= n_ex <= hi and (c == 'SP-1' or not c.startswith('SP-')):
            problems.append(f'{c}: {n_ex} examples (want {lo} to {hi})')
        for x in e['examples']:
            if not urls(x['maps']) or not urls(x['images']) or not x['commons']:
                problems.append(f'{c}: example "{x["label"]}" lacks a Maps, Commons or Images line')
        if not r['f12_nano_banana_prompt'].endswith(STYLE_SENTENCE):
            problems.append(f'{c}: Nano Banana prompt does not end with the style sentence')
        if e['chapter'].startswith('Shared') and not e['pair']:
            problems.append(f'{c}: shared entry without a pair line')
    guard = re.compile(r'\bprompts?\b|nano banana|concept[- ]sheet', re.I)
    for r in rows:
        for col, v in r.items():
            if col not in ('f12_nano_banana_prompt', 'concept_sheet_prompt', 'astra_kit_prompt') and guard.search(str(v)):
                problems.append(f'{r["code"]}: {col} mentions image prompts')
    if '{{' in report or '<<' in report:
        problems.append('unexpanded placeholder left in the report')
    if finish:
        if len(finish) != 10:
            problems.append(f'finish has {len(finish)} prompt entries, expected 10')
        for code, f in finish.items():
            if code not in seen:
                problems.append(f'finish {code}: not an entry code')
            if not f['sheet']:
                problems.append(f'finish {code}: empty concept sheet prompt')
            if KIT_RULES not in ' '.join(f['astra'].split()):
                problems.append(f'finish {code}: Astra prompt lacks the kit rules word for word')
            if not f['sheet'].endswith(STYLE_SENTENCE):
                problems.append(f'finish {code}: concept sheet prompt does not end with the style sentence')
    print(f"report: {rp} ({len(report.split()):,} words, {n_links:,} checked links)")
    print(f"csv: {cp} ({len(rows)} rows, {len(cols)} columns); examples: {ep} ({len(erows)} rows)")
    print(f"finish entries parsed: {[(k, v['rank']) for k, v in finish.items()]}")
    print('PROBLEMS:' if problems else 'no problems found', *problems, sep='\n  ')


if __name__ == '__main__':
    main()
