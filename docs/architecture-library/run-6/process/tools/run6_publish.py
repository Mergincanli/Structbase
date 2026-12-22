#!/usr/bin/env python3
"""Split the built Run 6 report into chapters, style files, CSVs and a README, inside run-6/ only.

Usage (after run6_build.py): python3 run6_publish.py [--build /tmp/run6_build]

It uses build_run() from docs/architecture-library/process/publish_library.py, so the files look
exactly like those of Runs 1 to 3. It never writes library.json, library-data.js or the library
README: those belong to publish_library.py. To add Run 6 there, copy RUN below into its RUNS list.
"""
import argparse, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
sys.path.insert(0, str(ROOT / 'docs/architecture-library/process'))
sys.dont_write_bytecode = True
from publish_library import STYLE_COLS, Out, build_run  # noqa: E402

RUN = dict(
    num=6, folder='run-6', status='Done', date='22 December 2026',
    title='Italy, Spain and Portugal',
    scope='Building styles of Italy, Spain and Portugal, the styles Spain and Portugal share, and four local '
          'spotlights.',
    report='run6_report', entries_csv='run6_styles.csv', examples_csv='run6_examples.csv',
    schema='styles', cols=STYLE_COLS, ex_code='style_code',
    entry_word='style', entries_word='styles',
    countries={'SP-1': ['Italy'], 'SP-2': ['Italy', 'Spain'], 'SP-3': ['Italy'], 'SP-4': ['Spain']},
    commons_note='Its Wikimedia Commons pages were found on 22 December 2026 with searches limited to Commons, and '
                 'the app\'s photo index found pictures behind each of them; nobody has looked at the photographs yet. '
                 'The Italian examples whose line gives file counts were added later that day: their links were checked '
                 'through the Commons API, and the first photograph of each was looked at.',
    commons_note_none='A search limited to Wikimedia Commons on 22 December 2026 found no category for this entry; '
                      'each example says what to search for.',
    photo_caveat='Live from Wikimedia Commons. Run 6 found these categories by searching Commons, but nobody has '
                 'looked at the photos before you, and a category can also hold modern views of rebuilt places.')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--build', default='/tmp/run6_build')
    build = Path(ap.parse_args().build)
    src = build / 'publish' / 'run-6'
    src.mkdir(parents=True, exist_ok=True)
    for name in ('run6_report.md', 'run6_styles.csv', 'run6_examples.csv'):
        (src / name).write_bytes((build / name).read_bytes())
    # The Word file is only made again when the report has changed, because pandoc stamps the time into it.
    old = ROOT / 'docs/architecture-library/run-6/full-report'
    same = (old / 'run6_report.md').exists() and (old / 'run6_report.md').read_bytes() == (src / 'run6_report.md').read_bytes()
    if same and (old / 'run6_report.docx').exists():
        (src / 'run6_report.docx').write_bytes((old / 'run6_report.docx').read_bytes())
    else:
        subprocess.run(['pandoc', str(src / 'run6_report.md'), '-o', str(src / 'run6_report.docx')], check=True)
    out = Out(ROOT)
    problems, n, ne = build_run(RUN, build / 'publish', out, {'runs': [], 'derived': {}})
    strays = [p for p in out.made if not p.startswith('docs/architecture-library/run-6/')]
    if strays:
        sys.exit(f'wrote outside run-6: {strays}')
    dest = ROOT / 'docs/architecture-library/run-6'
    generated = [p for p in list(dest.glob('*')) + list((dest / 'styles').glob('*')) if p.is_file()]
    stale = [p.name for p in generated if p.relative_to(ROOT).as_posix() not in out.made]
    print(f'{n} styles, {ne} examples; {len(out.made)} files, {len(out.changed)} changed; stale: {stale or "none"}')
    print('\n'.join(problems) or 'no problems found')


if __name__ == '__main__':
    main()
