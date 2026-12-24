#!/usr/bin/env bash
# Makes everything in run-8/ that is generated: chapters, styles/, both CSVs, README and full-report/.
# Sources: ../parts/entries/*.md, ../parts/00_method.md, ../parts/40_finish.md, ../../research-notes/commons_verified.md.
set -euo pipefail
cd "$(dirname "$0")"
build=/tmp/run8_build
rm -rf "$build"
export PYTHONDONTWRITEBYTECODE=1
python3 run8_assemble.py --check ../parts/entries/TR-*.md | grep -v 'shape is right' || true
python3 run8_assemble.py "$build/parts"
python3 fill_commons.py --parts "$build/parts" | head -1
python3 run8_build.py --parts "$build/parts" --build "$build" --expect 42
python3 check_links.py "$build/run8_report.md"
python3 run8_publish.py --build "$build"
