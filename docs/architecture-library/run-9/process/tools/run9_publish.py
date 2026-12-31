#!/usr/bin/env python3
"""Split the built Run 9 report into chapters, style files, CSVs and a README, inside run-9/ only.

Usage (after run9_build.py): python3 run9_publish.py [--build /tmp/run9_build]

It uses build_run() from docs/architecture-library/process/publish_library.py, so the files look
exactly like those of Runs 1 to 3. It never writes library.json, library-data.js or the library
README: those belong to publish_library.py. To add Run 9 there, copy RUN below into its RUNS list.
"""
import argparse, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
sys.path.insert(0, str(ROOT / 'docs/architecture-library/process'))
sys.dont_write_bytecode = True
from publish_library import STYLE_COLS, Out, build_run  # noqa: E402

RUN = dict(
    num=9, folder='run-9', status='Done', date='31 December 2026',
    title='Iceland and Malta',
    scope='Building styles of two island countries: nine of Iceland, from the turf farm to the concrete herring factory, and '
          'nine of Malta, from the stone temples to the Art Deco seafront.',
    report='run9_report', entries_csv='run9_styles.csv', examples_csv='run9_examples.csv',
    schema='styles', cols=STYLE_COLS, ex_code='style_code',
    entry_word='style', entries_word='styles',
    countries={},
    commons_note='Its Wikimedia Commons pages were found on 31 December 2026 with searches on Commons; the best '
                 'picture of each was looked at, and pages that showed another building were replaced or taken out.',
    commons_note_none='A search limited to Wikimedia Commons on 31 December 2026 found no category for this entry; '
                      'each example says what to search for.',
    photo_caveat='Live from Wikimedia Commons. Run 9 found these categories by searching Commons. They show today\'s '
                 'colours, and a category can also hold interiors and later buildings.')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--build', default='/tmp/run9_build')
    build = Path(ap.parse_args().build)
    src = build / 'publish' / 'run-9'
    src.mkdir(parents=True, exist_ok=True)
    for name in ('run9_report.md', 'run9_styles.csv', 'run9_examples.csv'):
        (src / name).write_bytes((build / name).read_bytes())
    # The Word file is only made again when the report has changed, because pandoc stamps the time into it.
    old = ROOT / 'docs/architecture-library/run-9/full-report'
    same = (old / 'run9_report.md').exists() and (old / 'run9_report.md').read_bytes() == (src / 'run9_report.md').read_bytes()
    if same and (old / 'run9_report.docx').exists():
        (src / 'run9_report.docx').write_bytes((old / 'run9_report.docx').read_bytes())
    else:
        subprocess.run(['pandoc', str(src / 'run9_report.md'), '-o', str(src / 'run9_report.docx')], check=True)
    out = Out(ROOT)
    problems, n, ne = build_run(RUN, build / 'publish', out, {'runs': [], 'derived': {}})
    strays = [p for p in out.made if not p.startswith('docs/architecture-library/run-9/')]
    if strays:
        sys.exit(f'wrote outside run-9: {strays}')
    dest = ROOT / 'docs/architecture-library/run-9'
    generated = [p for p in list(dest.glob('*')) + list((dest / 'styles').glob('*')) if p.is_file()]
    stale = [p.name for p in generated if p.relative_to(ROOT).as_posix() not in out.made]
    print(f'{n} styles, {ne} examples; {len(out.made)} files, {len(out.changed)} changed; stale: {stale or "none"}')
    print('\n'.join(problems) or 'no problems found')


if __name__ == '__main__':
    main()
