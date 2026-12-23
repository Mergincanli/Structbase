#!/usr/bin/env python3
"""Split the built Run 5 report into chapters, style files, CSVs and a README, inside run-5/ only.

Usage (after run5_build.py): python3 run5_publish.py [--build /tmp/run5_build]

It uses build_run() from docs/architecture-library/process/publish_library.py, so the files look
exactly like those of Runs 1 to 3. It never writes library.json, library-data.js or the library
README: those belong to publish_library.py. To add Run 5 there, copy RUN below into its RUNS list.
"""
import argparse, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
sys.path.insert(0, str(ROOT / 'docs/architecture-library/process'))
sys.dont_write_bytecode = True
from publish_library import STYLE_COLS, Out, build_run  # noqa: E402

RUN = dict(
    num=5, folder='run-5', status='Done', date='22 December 2026',
    title='United Kingdom, Ireland, Norway, Sweden, Finland, Estonia and Lithuania',
    scope='Building styles of the United Kingdom, Ireland, Norway, Sweden, Finland, Estonia and Lithuania, '
          'the styles they share with each other and with Latvia, and four local spotlights.',
    report='run5_report', entries_csv='run5_styles.csv', examples_csv='run5_examples.csv',
    schema='styles', cols=STYLE_COLS, ex_code='style_code',
    entry_word='style', entries_word='styles',
    countries={'SP-1': ['United Kingdom'], 'SP-2': ['Estonia'], 'SP-3': ['Ireland'], 'SP-4': ['United Kingdom']},
    commons_note='Its Wikimedia Commons categories were checked through the Commons API on 21 and 22 December 2026: '
                 'file counts, parent categories and the date fields of up to 500 files each; nobody has looked at '
                 'the photographs yet. The photographs of the United Kingdom\'s own styles (UK-1 to UK-16), of '
                 'Sweden\'s own styles (SE-1 to SE-24), of Lithuania\'s (LT-1 to LT-16) and of Norway\'s (NO-1 to NO-16) are the exception: they were looked at on 22 and 23 December 2026.',
    commons_note_none='A search through the Commons API on 21 December 2026 found no Wikimedia Commons category '
                      'for this entry; each example says what to search for.',
    photo_caveat='Live from Wikimedia Commons. Run 5 checked these categories through the Commons API (file '
                 'counts, parent categories and the dates in the files\' metadata), but outside the '
                 'United Kingdom, Sweden, Lithuania and Norway nobody has looked at the photos before you, and a category can also hold modern views of rebuilt places.')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--build', default='/tmp/run5_build')
    build = Path(ap.parse_args().build)
    src = build / 'publish' / 'run-5'
    src.mkdir(parents=True, exist_ok=True)
    for name in ('run5_report.md', 'run5_styles.csv', 'run5_examples.csv'):
        (src / name).write_bytes((build / name).read_bytes())
    # The Word file is only made again when the report has changed, because pandoc stamps the time into it.
    old = ROOT / 'docs/architecture-library/run-5/full-report'
    same = (old / 'run5_report.md').exists() and (old / 'run5_report.md').read_bytes() == (src / 'run5_report.md').read_bytes()
    if same and (old / 'run5_report.docx').exists():
        (src / 'run5_report.docx').write_bytes((old / 'run5_report.docx').read_bytes())
    else:
        subprocess.run(['pandoc', str(src / 'run5_report.md'), '-o', str(src / 'run5_report.docx')], check=True)
    out = Out(ROOT)
    problems, n, ne = build_run(RUN, build / 'publish', out, {'runs': [], 'derived': {}})
    strays = [p for p in out.made if not p.startswith('docs/architecture-library/run-5/')]
    if strays:
        sys.exit(f'wrote outside run-5: {strays}')
    dest = ROOT / 'docs/architecture-library/run-5'
    generated = [p for p in list(dest.glob('*')) + list((dest / 'styles').glob('*')) if p.is_file()]
    stale = [p.name for p in generated if p.relative_to(ROOT).as_posix() not in out.made]
    print(f'{n} styles, {ne} examples; {len(out.made)} files, {len(out.changed)} changed; stale: {stale or "none"}')
    print('\n'.join(problems) or 'no problems found')


if __name__ == '__main__':
    main()
