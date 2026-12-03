#!/usr/bin/env python3
"""Transcribe every reference's complete audio track with local Whisper."""
from pathlib import Path
from faster_whisper import WhisperModel

root = Path(__file__).resolve().parents[1]
analysis = root / 'references' / 'analysis'
model = WhisperModel('tiny.en', device='cpu', compute_type='int8')
for directory in sorted(analysis.glob('ref-*')):
    audio = directory / 'audio.wav'
    if not audio.exists():
        continue
    output = directory / 'transcript.txt'
    if output.exists() and output.stat().st_size > 40:
        print(f'skip {directory.name}', flush=True)
        continue
    segments, info = model.transcribe(str(audio), beam_size=5, vad_filter=True)
    lines = []
    for segment in segments:
        line = f'[{segment.start:07.2f}-{segment.end:07.2f}] {segment.text.strip()}'
        lines.append(line)
        print(directory.name, line, flush=True)
    output.write_text('\n'.join(lines) + '\n', encoding='utf-8')
    print(f'wrote {output}', flush=True)
