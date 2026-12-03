#!/usr/bin/env python3
"""Create redistributable lossless compressed copies of the large working mixes."""
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
audio = ROOT / 'public' / 'audio'
for source_name, output_name in [('final-mix.wav', 'final-mix.flac'), ('sound-effects.wav', 'sound-effects.flac')]:
    source = audio / source_name
    output = audio / output_name
    subprocess.run([
        'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', str(source),
        '-c:a', 'flac', '-compression_level', '8', str(output),
    ], check=True)
    print(output.relative_to(ROOT), output.stat().st_size)
