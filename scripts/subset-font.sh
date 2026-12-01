#!/usr/bin/env sh
# Regenerates src/assets/fonts/inter-latin-subset.woff2: Inter variable (weights 100–900), Latin + Latin-1 + common
# punctuation only. The site's text uses ~90 distinct characters, all inside this range; anything outside it falls
# back to the metric-matched "Inter Fallback" defined in src/index.css.
# Source font: the @fontsource-variable/inter dev dependency (never bundled; only used here).
# Requires fonttools + brotli:  python3 -m venv .fontenv && .fontenv/bin/pip install fonttools brotli
set -e
pyftsubset node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2 \
  --unicodes="U+0020-007E,U+00A0-00FF,U+2013-2014,U+2018-201D,U+2022,U+2026" \
  --flavor=woff2 \
  --output-file=src/assets/fonts/inter-latin-subset.woff2
