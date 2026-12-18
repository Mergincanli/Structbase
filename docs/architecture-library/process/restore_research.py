#!/usr/bin/env python3
"""Rebuild a working research folder from the Structbase repo.

    python3 restore_research.py REPO WORKDIR [--force]

The inverse of publish_library.py. It copies each run's report, CSVs, research
notes and process files from REPO/docs/architecture-library/ back into the folder
layout that the build scripts and publish_library.py expect:

  WORKDIR/README.md                              the original plan
  WORKDIR/research/runs-1-3-base-prompt.md       Musti's exact prompt for Runs 1 to 3
  WORKDIR/research/runs-1-3-rules.md             the binding rules of 16 December 2026
  WORKDIR/research/HANDOVER-PROMPT.md, HANDOVER-RUNS-2-3.md
  WORKDIR/research/run-N/                        report (.md and .docx), CSVs, notes/,
                                                 plan, continuation note, tools/, parts/

Files that already exist are left alone unless --force is given.
Afterwards, work in WORKDIR/research/run-N/ and publish with:

    python3 REPO/docs/architecture-library/process/publish_library.py REPO --research WORKDIR/research
"""
import argparse
import shutil
from pathlib import Path

# name under docs/architecture-library/process/ -> place relative to WORKDIR
SHARED = {
    'original-plan.md': 'README.md',
    'runs-1-3-base-prompt.md': 'research/runs-1-3-base-prompt.md',
    'runs-1-3-rules.md': 'research/runs-1-3-rules.md',
    'handover-prompt.md': 'research/HANDOVER-PROMPT.md',
    'handover-runs-2-3.md': 'research/HANDOVER-RUNS-2-3.md',
}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('repo', type=Path)
    ap.add_argument('workdir', type=Path)
    ap.add_argument('--force', action='store_true', help='overwrite files that already exist')
    args = ap.parse_args()
    lib = args.repo.resolve() / 'docs' / 'architecture-library'
    work = args.workdir.resolve()
    research = work / 'research'
    if not lib.is_dir():
        raise SystemExit(f'not found: {lib}')
    counts = {'copied': 0, 'kept': 0}

    def put(src, dst):
        if dst.exists() and not args.force:
            counts['kept'] += 1
            return
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, dst)
        counts['copied'] += 1

    for name, target in SHARED.items():
        src = lib / 'process' / name
        if src.exists():
            put(src, work / target)
    runs = sorted(p for p in lib.iterdir() if p.is_dir() and p.name.startswith('run-'))
    for run in runs:
        dest = research / run.name
        for f in sorted((run / 'full-report').glob('*')):
            if f.is_file():
                put(f, dest / f.name)
        for f in sorted(run.glob('*.csv')):
            put(f, dest / f.name)
        for sub, target in (('research-notes', dest / 'notes'), ('process', dest)):
            base = run / sub
            for f in sorted(base.rglob('*')):
                if f.is_file():
                    put(f, target / f.relative_to(base))
    print(f"{', '.join(r.name for r in runs)} restored into {research}: "
          f"{counts['copied']} files copied, {counts['kept']} already there and kept")


if __name__ == '__main__':
    main()
