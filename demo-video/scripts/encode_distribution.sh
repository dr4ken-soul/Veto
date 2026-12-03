#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
MASTER=out/veto-demo-master.mp4
TARGET=out/veto-demo.mp4
if [[ ! -f "$MASTER" ]]; then
  if [[ ! -f "$TARGET" ]]; then
    echo 'No rendered MP4 found. Run npm run render first.' >&2
    exit 1
  fi
  mv "$TARGET" "$MASTER"
fi
ffmpeg -y -hide_banner -loglevel warning -i "$MASTER" \
  -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$TARGET"
ffprobe -v error -show_entries format=duration,size -of json "$TARGET"
