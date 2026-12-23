#!/usr/bin/env bash
# Rebuilds the CV PDF from cv.html with Google Chrome.
set -euo pipefail
cd "$(dirname "$(readlink -f "$0")")"
google-chrome --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/../_static/pdf/David_Vazquez_CV.pdf" "file://$PWD/cv.html"
