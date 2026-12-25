#!/usr/bin/env python3
"""Publish the architecture library into the Structbase repo.

    python3 publish_library.py REPO [--research DIR] [--delete]

Builds REPO/docs/architecture-library/ from the project's research folder
(default: /mnt/project-files/research):

  README.md                 the library's front page (generated)
  index.html                the visual browser (copied from browser/index.html beside this script)
  library.json              run list and derived tags for the browser (generated)
  library-data.js           the same plus the CSV texts, so index.html also works straight from disk
  process/                  shared prompts and rules, and a copy of this script
  run-N/README.md           the run's front page, listing every entry (generated)
  run-N/NN_<chapter>.md     the report split by chapter
  run-N/*.csv               the run's CSVs, byte-identical to the research folder
  run-N/styles/<CODE>.md    one file per style or village type, with its build-first prompts and gaps
  run-N/full-report/        the whole report as Markdown and Word
  run-N/research-notes/     the raw research notes
  run-N/process/            plans, briefs, prompts, tools, chapter drafts, continuation notes

It never touches the repo's root README.md. Files under docs/architecture-library/
that the build no longer makes are listed and kept; --delete removes them.
To add a run, add it to RUNS (and take it out of PLANNED), then run this script.
Working from a fresh clone: rebuild the research folder first with restore_research.py
(beside this script), then pass it with --research.
"""
import argparse
import csv
import datetime
import io
import json
import re
import sys
import unicodedata
import urllib.parse
from pathlib import Path

HERE = Path(__file__).resolve().parent
LIB = Path('docs/architecture-library')
GITHUB_BLOB = 'https://github.com/Mergincanli/Structbase/blob/main/docs/architecture-library/'

STYLE_COLS = dict(code='code', name='style_name', cat='category', where='country_or_group',
                  conf='confidence', rank='build_first_rank')
VILLAGE_COLS = dict(code='id', name='type_name', cat='kind', where='region',
                    conf='confidence', rank='build_first_rank')

RUNS = [
    dict(num=1, folder='run-1', status='Done', date='17 December 2026',
         title='Netherlands, Belgium, Luxembourg, France and Denmark',
         scope='Building styles of the Netherlands, Belgium, Luxembourg, France and Denmark, '
               'the styles they share with their neighbours, and four local spotlights.',
         report='run1_report', entries_csv='run1_styles.csv', examples_csv='run1_examples.csv',
         schema='styles', cols=STYLE_COLS, ex_code='style_code',
         entry_word='style', entries_word='styles',
         countries={'SP-1': ['Belgium'], 'SP-2': ['France'], 'SP-3': ['France'], 'SP-4': ['Denmark']},
         # Run 1's photo links were checked again through the Commons API on 20 December 2026.
         commons_note='Its Wikimedia Commons categories were checked through the Commons API on 20 December 2026: '
                      'file counts, parent categories, redirects and the date fields of up to 500 files each; nobody '
                      'has looked at the photographs yet.',
         commons_note_none='A search through the Commons API on 20 December 2026 found no Wikimedia Commons category '
                           'for this entry; each example says what was searched for.',
         photo_caveat='Live from Wikimedia Commons. Run 1 checked these categories through the Commons API (file '
                      'counts, parent categories and the dates in the files\' metadata), but nobody has looked at the '
                      'photos before you, and a category can also hold modern views of rebuilt places.'),
    dict(num=2, folder='run-2', status='Done', date='18 December 2026',
         title='Germany, Austria and Switzerland',
         scope='Building styles of Germany, Austria and Switzerland, the styles they share with each other '
               'and with Italy, Poland, Czechia and Hungary, and four local spotlights.',
         report='run2_report', entries_csv='run2_styles.csv', examples_csv='run2_examples.csv',
         schema='styles', cols=STYLE_COLS, ex_code='style_code',
         entry_word='style', entries_word='styles',
         countries={'SP-1': ['Germany'], 'SP-2': ['Germany'], 'SP-3': ['Germany'], 'SP-4': ['Switzerland']},
         # Run 2's photo links were checked again through the Commons API on 20 December 2026.
         commons_note='Its Wikimedia Commons categories were checked through the Commons API on 20 December 2026: '
                      'file counts, parent categories, redirects and the date fields of up to 500 files each; nobody '
                      'has looked at the photographs yet.',
         commons_note_none='A search through the Commons API on 20 December 2026 found no Wikimedia Commons category '
                           'for this entry; each example says what was searched for.',
         photo_caveat='Live from Wikimedia Commons. Run 2 checked these categories through the Commons API (file '
                      'counts, parent categories and the dates in the files\' metadata), but nobody has looked at the '
                      'photos before you, and a category can also hold modern views of rebuilt places.'),
    dict(num=3, folder='run-3', status='Done', date='20 December 2026',
         title='Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia and Latvia',
         scope='Building styles of Poland, Czechia, Slovakia, Hungary, Slovenia, Croatia and Latvia (mainly Riga), '
               'the styles they share with each other, and four local spotlights.',
         report='run3_report', entries_csv='run3_styles.csv', examples_csv='run3_examples.csv',
         schema='styles', cols=STYLE_COLS, ex_code='style_code',
         entry_word='style', entries_word='styles',
         countries={'SP-1': ['Poland'], 'SP-2': ['Czechia'], 'SP-3': ['Latvia'], 'SP-4': ['Poland', 'Slovakia']},
         # Run 3's Commons check was finished through the Commons API on 20 December 2026.
         commons_note='Its Wikimedia Commons categories were checked through the Commons API on 20 December 2026: '
                      'file counts, parent categories, redirects and the date fields of up to 500 files each; nobody '
                      'has looked at the photographs yet.',
         commons_note_none='A search through the Commons API on 20 December 2026 found no Wikimedia Commons category '
                           'for this entry; each example says what was searched for.',
         photo_caveat='Live from Wikimedia Commons. Run 3 checked these categories through the Commons API (file '
                      'counts, parent categories and the dates in the files\' metadata), but nobody has looked at the '
                      'photos before you, and a category can also hold modern views of rebuilt places.'),
    dict(num=4, folder='run-4', status='Done', date='16 December 2026',
         title='WW2 front-line villages, 1944–45',
         scope='Village and small-town types of the front lines of 1944–45: Normandy, Picardy and the Nord, '
               'the Belgian and Luxembourg Ardennes, the southern Netherlands, Alsace-Lorraine, '
               'the Rhineland and Bavaria; in Italy the Winter Line with Anzio and the Gothic Line; '
               'in Poland the Vistula front of 1944 and the fighting from Masuria to the Oder in 1945.',
         report='run4_report', entries_csv='run4_village_types.csv', examples_csv='run4_examples.csv',
         schema='villages', cols=VILLAGE_COLS, ex_code='type_id',
         entry_word='village type', entries_word='village types',
         region_countries={
             'Normandy, including the bocage': ['France'],
             'Picardy and Nord-Pas-de-Calais': ['France'],
             'The Belgian and Luxembourg Ardennes': ['Belgium'],
             'The southern Netherlands and the Arnhem area': ['Netherlands'],
             'Alsace-Lorraine': ['France'],
             'The Rhineland': ['Germany'],
             'Bavaria': ['Germany'],
             'The Winter Line and Anzio': ['Italy'],
             'The Gothic Line': ['Italy'],
             'Poland 1944: the Vistula, the Narew and the Dukla Pass': ['Poland'],
             'Poland 1945: Masuria, the Pomeranian Wall, the Oder and Silesia': ['Poland'],
         },
         # Run 4's photo links were checked again through the Commons API on 20 December 2026.
         commons_note='Its Wikimedia Commons categories and files were checked through the Commons API on 20 December 2026: '
                      'file counts, parent categories, redirects and the date fields of up to 500 files each; nobody '
                      'has looked at the photographs yet.',
         commons_note_none='A search through the Commons API on 20 December 2026 found no Wikimedia Commons category '
                           'for this entry; each example says what was searched for.',
         photo_caveat='Live from Wikimedia Commons. Run 4 checked these categories and files through the Commons API (file '
                      'counts, parent categories and the dates in the files\' metadata), but nobody has looked at the '
                      'photos before you, and a village\'s category mostly holds modern views.'),
]
PLANNED = []
# (source relative to the research folder, name under process/); '../' means the folder above it
SHARED = [
    ('../README.md', 'original-plan.md'),
    ('runs-1-3-base-prompt.md', 'runs-1-3-base-prompt.md'),
    ('runs-1-3-rules.md', 'runs-1-3-rules.md'),
    ('HANDOVER-PROMPT.md', 'handover-prompt.md'),
    ('HANDOVER-RUNS-2-3.md', 'handover-runs-2-3.md'),
    # the Commons check of 20 December 2026 for Runs 1, 2 and 4 (Run 3's own check is in run-3/process/tools/commons-check/)
    ('commons-gaps/README.md', 'commons-gaps/README.md'),
    ('commons-gaps/prep_gaps.py', 'commons-gaps/prep_gaps.py'),
    ('commons-gaps/tools/gaps_todo.py', 'commons-gaps/gaps_todo.py'),
    ('commons-gaps/tools/gaps_hits.py', 'commons-gaps/gaps_hits.py'),
    ('commons-gaps/tools/gaps_update.py', 'commons-gaps/gaps_update.py'),
    ('commons-gaps/tools/gaps_notes.py', 'commons-gaps/gaps_notes.py'),
    ('commons-gaps/live/choices.txt', 'commons-gaps/choices.txt'),
    # the helper's raw output and the old and new photo lines, for checking
    ('commons-gaps/live/info.txt', 'commons-gaps/live/info.txt'),
    ('commons-gaps/live/search.txt', 'commons-gaps/live/search.txt'),
    ('commons-gaps/live/files.txt', 'commons-gaps/live/files.txt'),
    ('commons-gaps/live/dates.txt', 'commons-gaps/live/dates.txt'),
    ('commons-gaps/live/log.txt', 'commons-gaps/live/log.txt'),
    ('commons-gaps/live/lines_run1_review.md', 'commons-gaps/live/lines_run1_review.md'),
    ('commons-gaps/live/lines_run2_review.md', 'commons-gaps/live/lines_run2_review.md'),
    ('commons-gaps/live/lines_run4_review.md', 'commons-gaps/live/lines_run4_review.md'),
]
# scripts kept beside this one and published with it
TOOLS = ['restore_research.py']
EXCLUDE = {'run-4/tools/docs_guide.txt'}  # tool documentation, not research
SKIP_NAMES = {'__pycache__', '.DS_Store'}

COUNTRIES = ['Netherlands', 'Belgium', 'Luxembourg', 'France', 'Denmark', 'Germany', 'Austria',
             'Switzerland', 'Italy', 'Spain', 'Monaco', 'Poland', 'Czechia', 'Czech Republic',
             'Slovakia', 'Hungary', 'Slovenia', 'Croatia', 'Latvia']
ERAS = [('Before 1700', 0, 1699), ('1700–1869', 1700, 1869),
        ('1870–1913', 1870, 1913), ('1914–1939', 1914, 1939)]
FRONT_ERA = '1944–45 front line'

ENTRY_RE = re.compile(r'^### ([A-Z]{2,5}-(?:\d+|[A-Z]{2})) · (.+?)\s*$')
FINISH_CODE_RE = re.compile(r'^#### ([A-Z]{2,5}-(?:\d+|[A-Z]{2})) · ')
URL = r'(?:[^()\s]|\([^()\s]*\))+'
CITE_RE = re.compile(r'\s*\((?:\[[^\]]*\]\(' + URL + r'\)[;,]?\s*)+\)')
LINK_RE = re.compile(r'\[([^\]]*)\]\(' + URL + r'\)')
YEAR_RE = re.compile(r'(?<![\d./])(1\d{3})(?!\d)(?!\s?(?:m|mm|cm|km|ha|m²|kg|t|ft)\b)')
CENT_RE = re.compile(
    r'\b(?:(early|mid|late|first half of the|second half of the|first quarter of the|'
    r'second quarter of the|third quarter of the|last quarter of the|end of the|start of the)[\s-]+)?'
    r'(\d{1,2})(?:st|nd|rd|th)(?=[\s-](?:(?:and|or|to)\s+(?:the\s+)?\d{1,2}(?:st|nd|rd|th)[\s-])?centur)',
    re.I)
CENT_PART = {None: (0, 99), 'early': (0, 33), 'mid': (33, 66), 'late': (66, 99),
             'first half of the': (0, 49), 'second half of the': (50, 99),
             'first quarter of the': (0, 24), 'second quarter of the': (25, 49),
             'third quarter of the': (50, 74), 'last quarter of the': (75, 99),
             'end of the': (90, 99), 'start of the': (0, 10)}


# ---------------------------------------------------------------- helpers

class Out:
    """Writes files under the repo, only when their bytes change, and remembers what it made."""

    def __init__(self, root):
        self.root = root
        self.made = set()
        self.changed = []

    def write(self, rel, data):
        rel = Path(rel)
        b = data.encode('utf-8') if isinstance(data, str) else data
        self.made.add(rel.as_posix())
        p = self.root / rel
        if p.exists() and p.read_bytes() == b:
            return
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_bytes(b)
        self.changed.append(rel.as_posix())

    def copy(self, rel, src):
        self.write(rel, Path(src).read_bytes())

    def keep(self, rel):
        """Count a file already in the repo as made, without changing it."""
        self.made.add(Path(rel).as_posix())


def fence_flags(lines):
    """True for lines inside a fenced code block (fence lines included)."""
    inside, flags = False, []
    for ln in lines:
        if ln.lstrip().startswith('```'):
            flags.append(True)
            inside = not inside
        else:
            flags.append(inside)
    return flags


def promote(lines, by):
    """Raise every heading of level > by by `by` levels, outside code fences."""
    out = []
    for ln, inside in zip(lines, fence_flags(lines)):
        m = None if inside else re.match(r'^(#{2,6}) ', ln)
        if m and len(m.group(1)) > by:
            ln = ln[by:]
        out.append(ln)
    return out


def has_commons(row):
    """Whether a CSV row links Wikimedia Commons (Runs 1 to 3: commons_links; Run 4: photo_links_1940s)."""
    return 'commons.wikimedia.org' in (row.get('commons_links') or row.get('photo_links_1940s') or '')


def trim(lines):
    lines = list(lines)
    while lines and not lines[0].strip():
        lines.pop(0)
    while lines and not lines[-1].strip():
        lines.pop()
    return lines


def gh_anchor(text):
    """GitHub's heading anchor for plain heading text."""
    t = LINK_RE.sub(r'\1', text).replace('*', '').replace('`', '').strip().lower()
    return re.sub(r'[^\w\- ]', '', t).replace(' ', '-')


def chapter_slug(title):
    t, prefix = title, ''
    if t.lower().startswith('shared styles:'):
        prefix, t = 'shared-', t.split(':', 1)[1]
    elif ':' in t:
        t = t.split(':', 1)[0]
    t = re.sub(r"['’]s\b", '', t)
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode()
    words = [w for w in re.split(r'[^a-z0-9]+', t.lower()) if w and w not in {'the', 'and', 'of', 'a', 'an'}]
    s = prefix + '-'.join(words)
    if len(s) > 50:
        s = s[:50].rsplit('-', 1)[0]
    return s or 'chapter'


def md_cell(text):
    return str(text).replace('|', '\\|').replace('\n', ' ').strip()


def plain(text):
    """Field text without citations and link targets, for reading years."""
    return LINK_RE.sub(r'\1', CITE_RE.sub('', text))


def year_span(text, cap=1939):
    starts, ends = [], []
    for m in YEAR_RE.finditer(text):
        y = int(m.group(1))
        if 1000 <= y <= cap:
            starts.append(y)
            ends.append(y)
    for m in CENT_RE.finditer(text):
        c = int(m.group(2))
        if not 10 <= c <= 20:
            continue
        a, b = CENT_PART[(m.group(1) or '').lower() or None]
        base = (c - 1) * 100
        if base + a <= cap:
            starts.append(base + a)
            ends.append(min(base + b, cap))
    if not starts:
        return None
    return [min(starts), max(ends)]


def eras_for(span):
    if not span:
        return []
    return [name for name, a, b in ERAS if span[0] <= b and span[1] >= a]


def maps_country(url):
    q = urllib.parse.parse_qs(urllib.parse.urlparse(url).query).get('query', [''])[0]
    last = q.split(',')[-1].strip()
    return last if last in COUNTRIES else None


def read_csv(path):
    with open(path, encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))


# ---------------------------------------------------------------- report parsing

def split_report(text):
    lines = text.split('\n')
    flags = fence_flags(lines)
    title = lines[0][2:].strip() if lines and lines[0].startswith('# ') else ''
    chapters = []
    for i, (ln, inside) in enumerate(zip(lines, flags)):
        if not inside and ln.startswith('## '):
            chapters.append({'title': ln[3:].strip(), 'start': i})
    for k, ch in enumerate(chapters):
        end = chapters[k + 1]['start'] if k + 1 < len(chapters) else len(lines)
        ch['lines'] = lines[ch['start']:end]
    return title, chapters


def find_entries(ch):
    lines = ch['lines']
    flags = fence_flags(lines)
    heads = [i for i, (ln, f) in enumerate(zip(lines, flags)) if not f and ln.startswith('### ')]
    entries = []
    for n, i in enumerate(heads):
        m = ENTRY_RE.match(lines[i])
        if not m:
            continue
        j = heads[n + 1] if n + 1 < len(heads) else len(lines)
        body = list(lines[i:j])
        # drop trailing blank lines and bold-only lines (the pair labels of the shared chapters)
        while body and (not body[-1].strip() or re.fullmatch(r'\*\*[^*]+\*\*', body[-1].strip())):
            body.pop()
        entries.append({'code': m.group(1), 'name': m.group(2), 'lines': body})
    return entries


def finish_blocks(ch):
    """{code: [(section title, body lines)]} for the '#### CODE · ...' blocks of the finish chapter."""
    lines = ch['lines']
    flags = fence_flags(lines)
    idx = [i for i, (ln, f) in enumerate(zip(lines, flags)) if not f and re.match(r'^#{3,4} ', ln)]
    res, section = {}, ''
    for n, i in enumerate(idx):
        ln = lines[i]
        if ln.startswith('### '):
            section = re.sub(r'^\d+\.\s*', '', ln[4:].strip())
            continue
        m = FINISH_CODE_RE.match(ln)
        if not m:
            continue
        j = idx[n + 1] if n + 1 < len(idx) else len(lines)
        res.setdefault(m.group(1), []).append((section, trim(lines[i + 1:j])))
    return res


def gap_bullets(ch):
    """Sub-sections and bullets of the 'Not documented online' chapter."""
    groups, bullets, cur = [], [], ''
    for ln in ch['lines'][1:]:
        if ln.startswith('### '):
            cur = ln[4:].strip()
            groups.append(cur)
        elif ln.startswith('- '):
            bullets.append([cur, ln])
        elif bullets and ln.startswith('  ') and ln.strip():
            bullets[-1][1] += '\n' + ln
    return groups, bullets


def code_re(code):
    return re.compile(r'(?<![A-Za-z0-9])' + re.escape(code) + r'(?![0-9A-Za-z])')


# ---------------------------------------------------------------- building one run

def build_run(run, research, out, manifest):
    src = research / run['folder']
    dest = LIB / run['folder']
    cols = run['cols']
    report_md = (src / (run['report'] + '.md')).read_text(encoding='utf-8')
    rows = read_csv(src / run['entries_csv'])
    examples = read_csv(src / run['examples_csv'])
    row_by_code = {r[cols['code']]: r for r in rows}
    ex_by_code = {}
    for e in examples:
        ex_by_code.setdefault(e[run['ex_code']], []).append(e)
    rlabel = f"Run {run['num']}"
    problems = []

    # chapters
    title, chapters = split_report(report_md)
    for k, ch in enumerate(chapters, 1):
        ch['file'] = f"{k:02d}_{chapter_slug(ch['title'])}.md"
    finish = next((c for c in chapters if c['title'].lower().startswith('finish')), None)
    gaps = next((c for c in chapters if c['title'].lower().startswith('not documented online')), None)
    blocks = finish_blocks(finish) if finish else {}
    groups, bullets = gap_bullets(gaps) if gaps else ([], [])

    for k, ch in enumerate(chapters):
        nav = []
        if k > 0:
            nav.append(f"Previous: [{chapters[k - 1]['title']}]({chapters[k - 1]['file']})")
        if k + 1 < len(chapters):
            nav.append(f"Next: [{chapters[k + 1]['title']}]({chapters[k + 1]['file']})")
        body = promote(trim(ch['lines']), 1)
        text = (f"[Architecture library](../README.md) › [{rlabel}](README.md) › {ch['title']}\n\n"
                + '\n'.join(body) + '\n\n---\n\n' + ' · '.join(nav) + '\n')
        out.write(dest / ch['file'], text)

    # one file per entry
    seen = []
    for ch in chapters:
        for ent in find_entries(ch):
            code = ent['code']
            seen.append(code)
            row = row_by_code.get(code)
            if row is None:
                problems.append(f'{rlabel}: {code} is in the report but not in {run["entries_csv"]}')
                row = {}
            exs = ex_by_code.get(code, [])
            rank = (row.get(cols['rank']) or '').strip()
            lines = [f"[Architecture library](../../README.md) › [{rlabel}](../README.md) › "
                     f"[{ch['title']}](../{ch['file']}) › {code}", '']
            body = promote(ent['lines'], 2)
            lines.append(body[0])
            lines.append('')
            head = ['Category', 'Country or group' if run['schema'] == 'styles' else 'Region',
                    'Confidence', 'Build first']
            vals = [row.get(cols['cat'], ''), row.get(cols['where'], ''), row.get(cols['conf'], ''),
                    f'Rank {rank}' if rank else 'No']
            if run['schema'] == 'styles' and (row.get('shared_pair') or '').strip():
                head.insert(2, 'Shared by')
                vals.insert(2, row['shared_pair'])
            if run['schema'] == 'villages' and (row.get('fought_over') or '').strip():
                head.insert(2, 'Fought over')
                vals.insert(2, row['fought_over'])
            lines += ['| ' + ' | '.join(head) + ' |', '| ' + ' | '.join('---' for _ in head) + ' |',
                      '| ' + ' | '.join(md_cell(v) for v in vals) + ' |', '']
            n_ex = len(exs)
            commons_note = run.get('commons_note', 'Wikimedia Commons links were checked by caption and metadata '
                                                   'only; nobody has looked at the photographs yet.')
            if run.get('commons_note_none') and not has_commons(row) and not any(has_commons(e) for e in exs):
                commons_note = run['commons_note_none']
            lines.append(
                f"Data: the `{code}` row of [{run['entries_csv']}](../{run['entries_csv']}) and its "
                f"{n_ex} example {'place' if n_ex == 1 else 'places'} in "
                f"[{run['examples_csv']}](../{run['examples_csv']}). {commons_note}")
            lines.append('')
            lines += trim(body[1:])
            for section, blines in blocks.get(code, []):
                lines += ['', f'## From the finish chapter: {section}', '']
                lines += promote(blines, 2)
            if gaps:
                rx = code_re(code)
                mine = [b for g, b in bullets if rx.search(b)]
                key = ch['title'].lower()
                if key.startswith('shared styles:'):
                    key = key.split(':', 1)[1].strip()
                group = next((g for g in groups if g.lower() == key), None)
                if mine or group:
                    lines += ['', '## Not documented online', '']
                    if mine:
                        lines += ['What the research could not find for this entry, and where to look instead:', '']
                        lines += mine
                        lines.append('')
                    target = f"../{gaps['file']}" + (f'#{gh_anchor(group)}' if group else '')
                    label = f'Not documented online › {group}' if group else 'Not documented online'
                    lines.append(f"{'More gaps' if mine else 'Gaps'} that apply here: [{label}]({target}).")
            out.write(dest / 'styles' / f'{code}.md', '\n'.join(lines).rstrip() + '\n')

            # tags for the browser
            if run['schema'] == 'styles':
                countries = run.get('countries', {}).get(code)
                if not countries:
                    pair = (row.get('shared_pair') or '').strip()
                    if pair:
                        countries = [c.strip() for c in re.split(r'\s+and\s+|,\s*', pair) if c.strip()]
                    else:
                        g = (row.get(cols['where']) or '').strip()
                        countries = [g] if g in COUNTRIES else []
                # the years in the style's name win; otherwise the years named in its period field
                span = (year_span(plain(row.get(cols['name']) or ''))
                        or year_span(plain((row.get(cols['name']) or '') + '\n' + (row.get('f02_regions_period') or ''))))
                eras = eras_for(span)
            else:
                found = []
                for e in exs:
                    c = maps_country(e.get('google_maps_link', ''))
                    if c and c not in found:
                        found.append(c)
                region = run.get('region_countries', {}).get(row.get(cols['where'], ''), [])
                countries = region + [c for c in found if c not in region]
                span = None
                eras = [FRONT_ERA]
            manifest['derived'][f"{run['num']}:{code}"] = {
                'countries': countries, 'years': span, 'eras': eras,
                'chapter': ch['title'], 'chapter_file': f"{run['folder']}/{ch['file']}",
                'file': f"{run['folder']}/styles/{code}.md",
            }

    missing = [c for c in row_by_code if c not in seen]
    if missing:
        problems.append(f"{rlabel}: in {run['entries_csv']} but not found in the report: {', '.join(missing)}")
    dupes = sorted({c for c in seen if seen.count(c) > 1})
    if dupes:
        problems.append(f"{rlabel}: entry headings found twice: {', '.join(dupes)}")

    # data, full report, notes, process
    out.copy(dest / run['entries_csv'], src / run['entries_csv'])
    out.copy(dest / run['examples_csv'], src / run['examples_csv'])
    out.copy(dest / 'full-report' / (run['report'] + '.md'), src / (run['report'] + '.md'))
    docx = src / (run['report'] + '.docx')
    if docx.exists():
        out.copy(dest / 'full-report' / docx.name, docx)
    placed = {run['entries_csv'], run['examples_csv'], run['report'] + '.md', run['report'] + '.docx'}
    for p in sorted(src.rglob('*')):
        if not p.is_file() or any(part in SKIP_NAMES for part in p.parts):
            continue
        rel = p.relative_to(src).as_posix()
        if rel in placed or f"{run['folder']}/{rel}" in EXCLUDE:
            continue
        if rel.startswith('notes/'):
            out.copy(dest / 'research-notes' / rel[len('notes/'):], p)
        else:
            out.copy(dest / 'process' / rel, p)

    # the run's front page
    ent_rows = []
    for r in rows:
        code = r[cols['code']]
        rank = (r.get(cols['rank']) or '').strip()
        ent_rows.append('| ' + ' | '.join([
            f'[{code}](styles/{code}.md)', md_cell(r[cols['name']]), md_cell(r[cols['cat']]),
            md_cell(r[cols['where']]), md_cell(r[cols['conf']]), rank or '']) + ' |')
    chap_lines = [f"{k}. [{c['title']}]({c['file']})" for k, c in enumerate(chapters, 1)]
    readme = f"""[Architecture library](../README.md) › {rlabel}

# {rlabel}: {run['title']}

{run['scope']} Delivered on {run['date']}: {len(rows)} {run['entries_word']} and {len(examples)} example places.

The report's own title is "{title}".

## What is in this folder

- **Chapters**, one Markdown file each, numbered in report order (listed below).
- **[{run['entries_csv']}]({run['entries_csv']})**: one row per {run['entry_word']}, one column per field, with the Google Maps, Wikimedia Commons, Google Images and source links in columns of their own and the build-first prompts in the last columns.
- **[{run['examples_csv']}]({run['examples_csv']})**: one row per real example place, with its links.
- **[styles/](styles/)**: one file per {run['entry_word']}, named by its code. Each holds the whole entry, its build-first prompts if it has them, and the gaps the research could not fill for it.
- **[full-report/](full-report/)**: the whole report as one Markdown file and as a Word file.
- **[research-notes/](research-notes/)**: the researchers' raw notes, each ending with its log of the pages actually opened.
- **[process/](process/)**: the plan, briefs, prompts, build scripts, chapter drafts and continuation notes that produced this run.

## Chapters

{chr(10).join(chap_lines)}

## Entries

| Code | Name | Category | {'Country or group' if run['schema'] == 'styles' else 'Region'} | Confidence | Build first |
| --- | --- | --- | --- | --- | --- |
{chr(10).join(ent_rows)}
"""
    out.write(dest / 'README.md', readme)

    manifest['runs'].append({
        'run': run['num'], 'title': run['title'], 'status': run['status'], 'date': run['date'],
        'schema': run['schema'], 'folder': run['folder'],
        'entries': f"{run['folder']}/{run['entries_csv']}", 'examples': f"{run['folder']}/{run['examples_csv']}",
        'entry_word': run['entry_word'], 'entries_word': run['entries_word'],
        'count': len(rows), 'example_count': len(examples),
        **({'photo_caveat': run['photo_caveat']} if run.get('photo_caveat') else {}),
        'chapters': [{'title': c['title'], 'file': f"{run['folder']}/{c['file']}"} for c in chapters],
    })
    return problems, len(rows), len(examples)


# ---------------------------------------------------------------- the library

def library_readme(counts):
    table = []
    for num in sorted([r['num'] for r in RUNS] + [p['num'] for p in PLANNED]):
        r = next((x for x in RUNS if x['num'] == num), None)
        if r:
            n, ne = counts[num]
            table.append(f"| {num} | {r['title']} | {r['status']}, {r['date']} | {n} {r['entries_word']}, "
                         f"{ne} example places | [{r['folder']}/]({r['folder']}/README.md) |")
        else:
            p = next(x for x in PLANNED if x['num'] == num)
            table.append(f"| {num} | {p['title']} | {p['status']} | | |")
    return f"""[Structbase](../../README.md) › Architecture library

# Architecture library

A reference library of real European building styles and WW2-era village types, researched for a hand-painted "living comic" game set in an alt-history dieselpunk Europe. Each entry says how a style or village type looked in the 1940s, closely enough to draw it and to build it as a modular kit on a 400 × 350 cm grid, and links to real places, to Wikimedia Commons pages and to its sources.

## Runs

| Run | Scope | Status | Entries | Folder |
| --- | --- | --- | --- | --- |
{chr(10).join(table)}

## Visual browser

Open **[index.html](index.html)** in a web browser after downloading or cloning the repo. It shows every entry as a card with live Wikimedia Commons photos, filters by run, country, era, category and confidence, and copies the Nano Banana 3, concept-sheet and Astra prompts with one click. It reads `library-data.js`, which this folder's publish script builds from the CSVs, so it also works when opened straight from disk; the photos need an internet connection.

The photos load from Wikimedia Commons as you browse. Every run checked them by file counts and the dates in the files' metadata, through the Commons API on 20 December 2026, so nobody has looked at them yet: judge each one yourself, and remember that a Commons category can also hold modern photographs of rebuilt places.

## How to find things

- **One style or village type:** `run-N/styles/<CODE>.md`, for example [run-1/styles/NL-6.md](run-1/styles/NL-6.md) (Amsterdam School) or [run-4/styles/NOR-1.md](run-4/styles/NOR-1.md) (Cotentin bocage village). Each run's README lists its codes.
- **One chapter:** `run-N/NN_<chapter>.md`, for example [run-1/05_france.md](run-1/05_france.md).
- **Data:** the CSV files in each run folder, one row per entry and one row per example place.
- **The whole report:** `run-N/full-report/`, as Markdown and as Word.
- **How it was made:** `run-N/research-notes/` (the raw notes, each with its log of opened pages), `run-N/process/` (plans, briefs, prompts, build scripts), and [process/](process/) for the prompt and rules shared by Runs 1 to 3, the original plan and the script that builds this folder.

## Rules the data follows

- Every source and photo link points to a page a researcher actually opened, and a script checked this before each release. Google Maps and Google Images links are searches built from names, never coordinates.
- Wikimedia Commons links were checked through the Commons database: that each page exists, how many files it holds, and the captions and dates of single files. On 20 December 2026 a script went over every run again through the Commons API: each category's file count, parent categories and redirects, the date fields of up to 500 files per category, and a search for every example without a Commons link. Run 1 now links a Commons page for 154 of its 178 examples, Run 2 for 137 of 144, Run 3 for 158 of 173 and Run 4 for all 82; the others say what was searched for. Nobody has looked at the photographs themselves.
- What could not be found online is listed in each run's "Not documented online" chapter, and under each entry, with where to look instead.
- Runs 1 to 3 cover buildings up to 1939, as they stood in the 1940s: no post-1945 work, no International Style glass boxes, Brutalism or prefab slabs. Run 4 covers villages as they were fought over in 1944–45.
- Every art prompt keeps flags and insignia blank or blurred.

## The CSV layout

- **Runs 1 to 3** share one layout. `runN_styles.csv`: code, style name, local term, category, country or group, shared pair, at a glance, confidence, the fourteen fields (`f01_name_local_term` to `f14_confidence`, with `f12_nano_banana_prompt`), palette, street furniture, kit fit, real storey against the 350 cm grid, example names, then the Google Maps, Commons, Google Images and source links (several in one cell, separated by ` | `), build-first rank, concept-sheet prompt and Astra kit prompt. `runN_examples.csv`: style code and name, example, area, why this example, Google Maps link, Commons links, Commons check note, Google Images link.
- **Run 4** has its own layout: id, type name, kind, region, typical places, fought over, confidence, eleven fields (`f01_name_region_places` to `f11_sources_confidence`, with `f10_nano_banana_prompt`), example places, the link columns (with `photo_links_1940s` for Commons), build-first rank, concept-sheet and Astra prompts, and the vegetation, props and shared kit pieces of the five types to build first. `run4_examples.csv` has one row per place, as above.

## How it is kept up to date

The working copy lives in the Claude project's files. After each run's checkpoint, and whenever an earlier run is corrected, `process/publish_library.py` rebuilds this folder from it: it splits each report into chapter and entry files, copies the CSVs byte for byte, regenerates the READMEs and the browser's data file, and lists any file that is no longer made. The change is then committed with a message that says what changed.
"""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('repo', type=Path)
    ap.add_argument('--research', type=Path, default=Path('/mnt/project-files/research'))
    ap.add_argument('--delete', action='store_true', help='delete files the build no longer makes')
    args = ap.parse_args()
    repo, research = args.repo.resolve(), args.research.resolve()
    out = Out(repo)
    manifest = {'generated': datetime.date.today().isoformat(), 'github': GITHUB_BLOB,
                'eras': [e[0] for e in ERAS] + [FRONT_ERA], 'runs': [], 'planned': PLANNED, 'derived': {}}
    problems, counts = [], {}
    for run in sorted(RUNS, key=lambda r: r['num']):
        p, n, ne = build_run(run, research, out, manifest)
        problems += p
        counts[run['num']] = (n, ne)

    for srcrel, name in SHARED:
        s = research.parent / srcrel[3:] if srcrel.startswith('../') else research / srcrel
        if s.exists():
            out.copy(LIB / 'process' / name, s)
        else:
            problems.append(f'shared file missing: {s}')
    out.copy(LIB / 'process' / 'publish_library.py', Path(__file__).resolve())
    # the browser page and the helper scripts: from beside this script, else keep the repo's copy
    for src, dest in [(HERE / 'browser' / 'index.html', LIB / 'index.html')] + \
                     [(HERE / t, LIB / 'process' / t) for t in TOOLS]:
        if src.exists():
            out.copy(dest, src)
        elif (repo / dest).exists():
            out.keep(dest)
        else:
            problems.append(f'missing: {src}')
    out.write(LIB / 'README.md', library_readme(counts))
    out.write('docs/.nojekyll', '')

    out.write(LIB / 'library.json', json.dumps(manifest, ensure_ascii=False, indent=1) + '\n')
    files = {}
    for r in manifest['runs']:
        for key in ('entries', 'examples'):
            files[r[key]] = (research / r[key]).read_text(encoding='utf-8')
    data = dict(manifest, files=files)
    js = json.dumps(data, ensure_ascii=False).replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')
    out.write(LIB / 'library-data.js',
              '// Built by process/publish_library.py from the CSV files of each run. Do not edit by hand.\n'
              'window.STRUCTBASE = ' + js + ';\n')

    stale = sorted(p.relative_to(repo).as_posix() for p in (repo / LIB).rglob('*')
                   if p.is_file() and p.relative_to(repo).as_posix() not in out.made)
    print(f'made {len(out.made)} files, {len(out.changed)} new or changed')
    for r in manifest['runs']:
        print(f"  Run {r['run']}: {r['count']} entries, {r['example_count']} examples, {len(r['chapters'])} chapters")
    if stale:
        print(f"{len(stale)} files are no longer made{' and were deleted' if args.delete else ' (kept; use --delete)'}:")
        for s in stale:
            print('  ' + s)
            if args.delete:
                (repo / s).unlink()
    if problems:
        print('PROBLEMS:')
        for p in problems:
            print('  ' + p)
        sys.exit(1)
    print('no problems found')


if __name__ == '__main__':
    main()
