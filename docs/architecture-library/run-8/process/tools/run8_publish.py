#!/usr/bin/env python3
"""Split the built Run 8 report into chapters, style files, CSVs and a README, inside run-8/ only.

Usage (after run8_build.py): python3 run8_publish.py [--build /tmp/run8_build]

It uses build_run() from docs/architecture-library/process/publish_library.py, so the files look
exactly like those of Runs 1 to 3. It never writes library.json, library-data.js or the library
README: those belong to publish_library.py. To add Run 8 there, copy RUN below into its RUNS list.
"""
import argparse, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
sys.path.insert(0, str(ROOT / 'docs/architecture-library/process'))
sys.dont_write_bytecode = True
from publish_library import STYLE_COLS, Out, build_run  # noqa: E402

RUN = dict(
    num=7, folder='run-8', status='Done', date='22 December 2026',
    title='Russia, Ukraine, Romania, Bulgaria and Serbia',
    scope='Building styles of Russia, Ukraine, Romania, Bulgaria and Serbia, the styles these countries share, and '
          'four local spotlights.',
    report='run8_report', entries_csv='run8_styles.csv', examples_csv='run8_examples.csv',
    schema='styles', cols=STYLE_COLS, ex_code='style_code',
    entry_word='style', entries_word='styles',
    countries={'SP-1': ['Russia'], 'SP-2': ['Russia', 'Ukraine'], 'SP-3': ['Ukraine'], 'SP-4': ['Russia']},
    commons_note='Its Wikimedia Commons pages were found on 22 December 2026 with searches limited to Commons, and '
                 'the app\'s photo index checked them; nobody has looked at the photographs yet.',
    commons_note_none='A search limited to Wikimedia Commons on 22 December 2026 found no category for this entry; '
                      'each example says what to search for.',
    photo_caveat='Live from Wikimedia Commons. Run 8 found these categories by searching Commons, but nobody has '
                 'looked at the photos before you, and a category can also hold modern views of rebuilt places.')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--build', default='/tmp/run8_build')
    build = Path(ap.parse_args().build)
    src = build / 'publish' / 'run-8'
    src.mkdir(parents=True, exist_ok=True)
    for name in ('run8_report.md', 'run8_styles.csv', 'run8_examples.csv'):
        (src / name).write_bytes((build / name).read_bytes())
    # The Word file is only made again when the report has changed, because pandoc stamps the time into it.
    old = ROOT / 'docs/architecture-library/run-8/full-report'
    same = (old / 'run8_report.md').exists() and (old / 'run8_report.md').read_bytes() == (src / 'run8_report.md').read_bytes()
    if same and (old / 'run8_report.docx').exists():
        (src / 'run8_report.docx').write_bytes((old / 'run8_report.docx').read_bytes())
    else:
        subprocess.run(['pandoc', str(src / 'run8_report.md'), '-o', str(src / 'run8_report.docx')], check=True)
    out = Out(ROOT)
    problems, n, ne = build_run(RUN, build / 'publish', out, {'runs': [], 'derived': {}})
    strays = [p for p in out.made if not p.startswith('docs/architecture-library/run-8/')]
    if strays:
        sys.exit(f'wrote outside run-8: {strays}')
    dest = ROOT / 'docs/architecture-library/run-8'
    generated = [p for p in list(dest.glob('*')) + list((dest / 'styles').glob('*')) if p.is_file()]
    stale = [p.name for p in generated if p.relative_to(ROOT).as_posix() not in out.made]
    print(f'{n} styles, {ne} examples; {len(out.made)} files, {len(out.changed)} changed; stale: {stale or "none"}')
    print('\n'.join(problems) or 'no problems found')


if __name__ == '__main__':
    main()
