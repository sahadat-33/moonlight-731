#!/usr/bin/env bash
set -euo pipefail
rm -rf _site
mkdir -p _site/assets
cp index.html script.js style.css robots.txt _site/
for f in assets-src/*.b64; do
  out="_site/assets/$(basename "$f" .b64)"
  base64 --decode "$f" > "$out"
done
