#!/usr/bin/env python3
"""Transcribe generated narration and report differences for voice QC."""
import difflib
import json
from pathlib import Path
from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parents[1]
scenes = json.loads((ROOT / 'docs' / 'narration-timed.json').read_text())
model = WhisperModel('base.en', device='cpu', compute_type='int8')
report = []
for scene in scenes:
    audio = ROOT / 'public' / scene['voice_file']
    segments, _ = model.transcribe(str(audio), beam_size=5, vad_filter=True)
    heard = ' '.join(segment.text.strip() for segment in segments).strip()
    expected = scene['narration']
    ratio = difflib.SequenceMatcher(None, expected.lower(), heard.lower(), autojunk=False).ratio()
    report.append({'id': scene['id'], 'expected': expected, 'transcription': heard, 'similarity': round(ratio, 4)})
    print(scene['id'], f'{ratio:.3f}', heard, flush=True)
(ROOT / 'research' / 'voice-qc.json').write_text(json.dumps(report, indent=2) + '\n')
