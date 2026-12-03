#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

if ! df -h . | awk 'NR==2 {gsub(/G/, "", $4); exit ($4 < 2)}'; then
  echo 'At least 2 GB of free disk space is required.' >&2
  exit 1
fi

npm ci
python3 -m venv .venv
.venv/bin/pip install --upgrade pip
.venv/bin/pip install -r requirements.txt

BROWSER_DIR=.browser/chrome-headless-shell-linux64
BROWSER=$BROWSER_DIR/chrome-headless-shell
if [[ ! -x "$BROWSER" ]]; then
  mkdir -p .browser
  curl -L --fail --retry 4 -o .browser/chrome-headless-shell.zip \
    'https://storage.googleapis.com/chrome-for-testing-public/158.0.8127.2/linux64/chrome-headless-shell-linux64.zip'
  python3 -m zipfile -e .browser/chrome-headless-shell.zip .browser/
  chmod +x "$BROWSER"
  rm .browser/chrome-headless-shell.zip
fi
"$BROWSER" --version

mkdir -p research/piper
MODEL=research/piper/en_GB-northern_english_male-medium.onnx
if [[ ! -f "$MODEL" ]]; then
  curl -L --fail --retry 4 -o "$MODEL" \
    'https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_GB/northern_english_male/medium/en_GB-northern_english_male-medium.onnx'
  curl -L --fail --retry 4 -o "$MODEL.json" \
    'https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_GB/northern_english_male/medium/en_GB-northern_english_male-medium.onnx.json'
fi

printf '\nSetup complete. Run scripts/build.sh to render.\n'
