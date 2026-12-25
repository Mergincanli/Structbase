#!/usr/bin/env python3
"""Assemble the Run 4 report, expand Google link placeholders, and build the CSV files.

Usage: python3 run4_build.py
Reads the parts in /home/claude/reports/run4_parts/ and writes to /home/claude/reports/run4_build/.
"""
import re, os, csv, urllib.parse, subprocess, sys

PARTS = os.environ.get("RUN4_PARTS", "/home/claude/reports/run4_parts")
BUILD = os.environ.get("RUN4_BUILD", "/home/claude/reports/run4_build")
TITLE = "WW2 front-line villages 1944–45: reference library (Run 4)"
REGION_FILES = ["03_normandy.md", "04_picardy_npdc.md", "05_ardennes.md", "06_netherlands.md",
                "07_alsace_lorraine.md", "08_rhineland.md", "09_bavaria.md",
                "09a_winter_line.md", "09b_gothic_line.md", "09c_poland_1944.md", "09d_poland_1945.md"]
ORDER = ["00_method.md", "01_media.md"] + REGION_FILES + ["10_finish.md", "02_common.md"]
FIELDS = ['1. Name, region and typifying places', '2. Buildings', '3. Streets',
          '4. Street furniture and village features', '5. Landscape and vegetation by season',
          '6. Weather, atmosphere and palette', '7. Wartime state, 1944–45', '8. Proportions',
          '9. Real examples', '10. Nano Banana 3 prompt', '11. Sources and confidence']
FIELD_COLS = ['f01_name_region_places', 'f02_buildings', 'f03_streets', 'f04_street_furniture',
              'f05_landscape_vegetation', 'f06_weather_palette', 'f07_wartime_state', 'f08_proportions',
              'f09_real_examples', 'f10_nano_banana_prompt', 'f11_sources_confidence']
URL_RE = re.compile(r'\]\((https?://[^()\s]+(?:\([^()\s]*\)[^()\s]*)*)\)')  # fixed 17 Dec 2026: links with parentheses were cut
NOTDOC_TITLES = {"01_media.md": "Media check", "02_common.md": "Common topics: streets, signs, proportions and wartime dressing"}


def maps_url(name):
    return "https://www.google.com/maps/search/?api=1&query=" + urllib.parse.quote_plus(name, safe=',')


def images_url(q):
    return "https://www.google.com/search?tbm=isch&q=" + urllib.parse.quote_plus(q, safe=',')


def expand(text):
    text = re.sub(r'\{\{MAPS:\s*([^}]+?)\s*\}\}', lambda m: f"[Google Maps: {m.group(1)}]({maps_url(m.group(1))})", text)
    text = re.sub(r'\{\{IMAGES:\s*([^}]+?)\s*\}\}', lambda m: f"[Google Images: {m.group(1)}]({images_url(m.group(1))})", text)
    return text


def split_notdoc(text):
    """Remove the '### Not documented online: X' section; return (text, body)."""
    m = re.search(r'^### Not documented online: (.+)$', text, flags=re.M)
    if not m:
        return text, None
    rest = text[m.end():]
    n = re.search(r'^#{2,3} ', rest, flags=re.M)
    end = m.end() + n.start() if n else len(text)
    body = text[m.end():end].strip('\n')
    return (text[:m.start()].rstrip() + '\n\n' + text[end:].lstrip()).rstrip() + '\n', body


def urls(text):
    out = []
    for u in URL_RE.findall(text):
        if u not in out:
            out.append(u)
    return out


def sections(part):
    secs = {}
    for i, f in enumerate(FIELDS):
        a = part.split('#### ' + f, 1)[1]
        nxt = FIELDS[i + 1] if i + 1 < len(FIELDS) else None
        secs[f] = (a.split('#### ' + nxt, 1)[0] if nxt else a).strip()
    return secs


def parse_entries(fname, text):
    chap = re.search(r'^## (.+)$', text, flags=re.M).group(1).strip()
    table = {}
    for l in text.split('\n'):
        m = re.match(r'^\| ([A-Z]+-[A-Z0-9]+) \|(.*)\|\s*$', l)
        if m:
            cells = [c.strip() for c in m.group(2).split('|')]
            table[m.group(1)] = cells
    entries = []
    for part in re.split(r'\n(?=### )', text):
        m = re.match(r'### ([A-Z]+-[A-Z0-9]+) · (.+)', part)
        if not m:
            continue
        tid, name = m.group(1), m.group(2).strip()
        kind = re.search(r'^\*\*Kind:\*\* (.+)$', part, flags=re.M).group(1).strip()
        secs = sections(part)
        f9 = secs[FIELDS[8]]
        examples = []
        cur = None
        for line in f9.split('\n'):
            em = re.match(r'^- \*\*(.+?)\*\*\.?\s*(.*)$', line)
            if em:
                cur = {'label': em.group(1).strip().rstrip('.'), 'note': em.group(2).strip(), 'maps': '', 'photos': '', 'images': ''}
                examples.append(cur)
                continue
            if cur is None:
                continue
            sm = re.match(r'^\s+- (Maps|1940s photos|Images):\s*(.*)$', line)
            if sm:
                key = {'Maps': 'maps', '1940s photos': 'photos', 'Images': 'images'}[sm.group(1)]
                cur[key] = sm.group(2).strip()
        conf = re.search(r'\*\*Confidence: (High|Medium|Low)\.\*\*', secs[FIELDS[10]])
        row = table.get(tid, [])
        entries.append({'id': tid, 'name': name, 'kind': kind, 'region': chap, 'secs': secs, 'examples': examples,
                        'confidence': conf.group(1) if conf else '',
                        'places': row[1] if len(row) > 1 else '', 'fought': row[2] if len(row) > 2 else ''})
    return entries


def parse_finish(text):
    """Return {id: {'rank': n, 'sheet': ..., 'astra': ..., 'veg': ..., 'props': ..., 'shared': ...}}."""
    out = {}
    s3 = re.search(r'^### 3\..*?$(.*?)(?=^### 4\.|\Z)', text, flags=re.M | re.S)
    s4 = re.search(r'^### 4\..*?$(.*?)(?=^### |\Z)', text, flags=re.M | re.S)
    if not s3:
        return out
    rank = 0
    for part in re.split(r'\n(?=#### )', s3.group(1)):
        m = re.match(r'#### ([A-Z]+-[A-Z0-9]+) · ', part)
        if not m:
            continue
        rank += 1
        tid = m.group(1)
        sheet = re.search(r'##### Nano Banana 3 concept sheet\s*(.*?)(?=^##### |\Z)', part, flags=re.M | re.S)
        astra = re.search(r'```text\n(.*?)```', part, flags=re.S)
        sheet_txt = ' '.join(l[2:] for l in (sheet.group(1) if sheet else '').split('\n') if l.startswith('> ')).strip()
        out[tid] = {'rank': rank, 'sheet': sheet_txt, 'astra': astra.group(1).strip() if astra else '', 'veg': '', 'props': '', 'shared': ''}
    if s4:
        for part in re.split(r'\n(?=#### )', s4.group(1)):
            m = re.match(r'#### ([A-Z]+-[A-Z0-9]+) · ', part)
            if not m or m.group(1) not in out:
                continue
            for key, head in (('veg', 'Vegetation'), ('props', 'Props'), ('shared', 'Kit pieces shared with other types')):
                mm = re.search(r'##### ' + re.escape(head) + r'\s*(.*?)(?=^##### |\Z)', part, flags=re.M | re.S)
                out[m.group(1)][key] = expand(mm.group(1).strip()) if mm else ''
    return out


def main():
    os.makedirs(BUILD, exist_ok=True)
    texts, notdoc = {}, []
    for f in ORDER:
        p = os.path.join(PARTS, f)
        if not os.path.exists(p):
            print('MISSING', f)
            continue
        t = open(p, encoding='utf-8').read()
        t, body = split_notdoc(t)
        if body:
            title = NOTDOC_TITLES.get(f) or re.search(r'^## (.+)$', t, flags=re.M).group(1).strip()
            notdoc.append((f, title, body))
        texts[f] = expand(t)

    entries = []
    for f in REGION_FILES:
        if f in texts:
            entries += parse_entries(f, texts[f])
    finish = parse_finish(texts.get('10_finish.md', ''))

    # at-a-glance table for the method section
    glance = ["| ID | Type | Kind | Typical places | Fought over | Confidence | Build first |", "|---|---|---|---|---|---|---|"]
    for e in entries:
        bf = str(finish[e['id']]['rank']) if e['id'] in finish else ''
        glance.append(f"| {e['id']} | {e['name']} | {e['kind']} | {e['places']} | {e['fought']} | {e['confidence']} | {bf} |")
    note = "The last column gives the rank of the five types the finish chooses to build first." if finish else ""
    texts['00_method.md'] = texts['00_method.md'].replace('<<AT_A_GLANCE>>', '\n'.join(glance) + ('\n\n' + note if note else ''))

    # merged not-documented chapter, in report order
    order_index = {f: i for i, f in enumerate(["01_media.md"] + REGION_FILES + ["10_finish.md", "02_common.md"])}
    nd = ["## Not documented online: things to look up yourself", "",
          "These are the things the research looked for and could not find on any page it could open, gathered from every chapter. Each line says where you could look instead: archives, books, local history societies or the institutions named.", ""]
    for f, title, body in sorted(notdoc, key=lambda x: order_index.get(x[0], 99)):
        nd += [f"### {title}", "", re.sub(r'^####', '####', body, flags=re.M), ""]

    body = [f"# {TITLE}", ""] + [texts[f].strip() + "\n" for f in ORDER if f in texts] + ['\n'.join(nd)]
    report = '\n'.join(body)
    # count checked links (everything except Google search links)
    n_links = len([u for u in re.findall(r'https?://[^\s<>"\])]+', report) if 'google.com/maps/search' not in u and 'google.com/search?' not in u])
    report = report.replace('<<LINK_COUNT>>', f"{n_links:,}")
    report = re.sub(r'\n{3,}', '\n\n', report)
    rp = os.path.join(BUILD, 'run4_report.md')
    open(rp, 'w', encoding='utf-8').write(report)

    # main CSV
    cols = ['id', 'type_name', 'kind', 'region', 'typical_places', 'fought_over', 'confidence'] + FIELD_COLS + \
           ['example_places', 'google_maps_links', 'photo_links_1940s', 'google_images_links', 'source_links',
            'build_first_rank', 'concept_sheet_prompt', 'astra_kit_prompt', 'vegetation_kit_pieces', 'props_kit_pieces',
            'pieces_shared_with_other_types']
    rows = []
    for e in entries:
        s = e['secs']
        f = finish.get(e['id'], {})
        row = {'id': e['id'], 'type_name': e['name'], 'kind': e['kind'], 'region': e['region'],
               'typical_places': e['places'], 'fought_over': e['fought'], 'confidence': e['confidence']}
        for col, fld in zip(FIELD_COLS, FIELDS):
            row[col] = s[fld]
        row['f10_nano_banana_prompt'] = ' '.join(l[2:] for l in s[FIELDS[9]].split('\n') if l.startswith('> ')).strip()
        row['example_places'] = ' | '.join(x['label'] for x in e['examples'])
        row['google_maps_links'] = ' | '.join(u for x in e['examples'] for u in urls(x['maps']))
        row['photo_links_1940s'] = ' | '.join(u for x in e['examples'] for u in urls(x['photos']))
        row['google_images_links'] = ' | '.join(u for x in e['examples'] for u in urls(x['images']))
        row['source_links'] = ' | '.join(urls(s[FIELDS[10]]))
        row['build_first_rank'] = f.get('rank', '')
        row['concept_sheet_prompt'] = f.get('sheet', '')
        row['astra_kit_prompt'] = f.get('astra', '')
        row['vegetation_kit_pieces'] = f.get('veg', '')
        row['props_kit_pieces'] = f.get('props', '')
        row['pieces_shared_with_other_types'] = f.get('shared', '')
        rows.append(row)
    cp = os.path.join(BUILD, 'run4_village_types.csv')
    with open(cp, 'w', encoding='utf-8', newline='') as fh:
        w = csv.DictWriter(fh, fieldnames=cols, quoting=csv.QUOTE_ALL)
        w.writeheader()
        w.writerows(rows)

    # examples CSV
    ecols = ['type_id', 'type_name', 'place', 'area', 'why_this_example', 'google_maps_link', 'photo_links_1940s', 'photo_check_note', 'google_images_link']
    erows = []
    for e in entries:
        for x in e['examples']:
            m = re.match(r'^(.*?) \((.*)\)$', x['label'])
            place, area = (m.group(1), m.group(2)) if m else (x['label'], '')
            erows.append({'type_id': e['id'], 'type_name': e['name'], 'place': place, 'area': area,
                          'why_this_example': x['note'], 'google_maps_link': ' | '.join(urls(x['maps'])),
                          'photo_links_1940s': ' | '.join(urls(x['photos'])), 'photo_check_note': x['photos'],
                          'google_images_link': ' | '.join(urls(x['images']))})
    ep = os.path.join(BUILD, 'run4_examples.csv')
    with open(ep, 'w', encoding='utf-8', newline='') as fh:
        w = csv.DictWriter(fh, fieldnames=ecols, quoting=csv.QUOTE_ALL)
        w.writeheader()
        w.writerows(erows)

    # checks
    problems = []
    if len(entries) != 22:
        problems.append(f'{len(entries)} entries, expected 22')
    for r in rows:
        for c in ['id', 'type_name', 'kind', 'region', 'typical_places', 'fought_over', 'confidence'] + FIELD_COLS + ['example_places', 'google_maps_links', 'google_images_links', 'source_links']:
            if not str(r[c]).strip():
                problems.append(f"{r['id']}: empty {c}")
        nmaps = len(r['google_maps_links'].split(' | ')) if r['google_maps_links'] else 0
        if nmaps != len(r['example_places'].split(' | ')):
            problems.append(f"{r['id']}: {nmaps} maps links for {len(r['example_places'].split(' | '))} examples")
    if '{{' in report or '<<' in report:
        problems.append('unexpanded placeholder left in the report')
    if finish and len(finish) != 5:
        problems.append(f'finish has {len(finish)} prompt entries, expected 5')
    for tid, f in finish.items():
        for k in ('sheet', 'astra', 'veg', 'props'):
            if not f[k]:
                problems.append(f'finish {tid}: empty {k}')
    print(f"report: {rp} ({len(report.split()):,} words, {n_links:,} checked links)")
    print(f"csv: {cp} ({len(rows)} rows, {len(cols)} columns); examples: {ep} ({len(erows)} rows)")
    print(f"finish entries parsed: {[(k, v['rank']) for k, v in finish.items()]}")
    print('PROBLEMS:' if problems else 'no problems found', *problems, sep='\n  ')


if __name__ == '__main__':
    main()
