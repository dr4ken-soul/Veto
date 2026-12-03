#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
FREE_KB=$(df -Pk . | awk 'NR==2 {print $4}')
if (( FREE_KB < 2097152 )); then
  echo 'Stop: less than 2 GB remains free.' >&2
  exit 1
fi
.venv/bin/python scripts/generate_voice.py
.venv/bin/python scripts/mix_audio.py
.venv/bin/python scripts/write_storyboard.py
npm run render
bash scripts/encode_distribution.sh
.venv/bin/python scripts/package_audio.py
.venv/bin/python scripts/qc.py
