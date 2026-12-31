#!/usr/bin/env bash
# Makes everything in run-9/ that is generated: chapters, styles/, both CSVs, README and full-report/.
# Sources: ../parts/entries/*.md, ../parts/00_method.md, ../parts/40_finish.md.
set -euo pipefail
cd "$(dirname "$0")"
build=/tmp/run9_build
rm -rf "$build"
export PYTHONDONTWRITEBYTECODE=1
python3 run9_assemble.py --check ../parts/entries/IS-*.md ../parts/entries/MT-*.md | grep -v 'shape is right' || true
python3 run9_assemble.py "$build/parts"
python3 run9_build.py --parts "$build/parts" --build "$build" --expect 18
python3 check_links.py "$build/run9_report.md"
python3 run9_publish.py --build "$build"
