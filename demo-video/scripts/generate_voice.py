#!/usr/bin/env python3
"""Generate one consistent British-English narration chunk per scene with Piper."""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MODEL = ROOT / 'research' / 'piper' / 'en_GB-northern_english_male-medium.onnx'
SCENES = json.loads((ROOT / 'docs' / 'narration.json').read_text())
RAW = ROOT / 'public' / 'audio' / 'voice-raw'
RAW.mkdir(parents=True, exist_ok=True)

for index, scene in enumerate(SCENES, 1):
    output = RAW / f'{index:02d}-{scene["id"]}.wav'
    command = [
        str(ROOT / '.venv' / 'bin' / 'piper'),
        '--model', str(MODEL),
        '--output_file', str(output),
        '--length_scale', '1.03',
        '--noise_scale', '0.32',
        '--noise_w_scale', '0.45',
        '--sentence_silence', '0.22',
        '--text', scene.get('spoken', scene['narration']),
    ]
    if not output.exists():
        print('generating', scene['id'], flush=True)
        subprocess.run(command, check=True, cwd=ROOT)
    else:
        print('reusing', scene['id'], flush=True)
    scene['voice_file'] = f'audio/voice-raw/{output.name}'
    probe = subprocess.check_output([
        'ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of',
        'default=noprint_wrappers=1:nokey=1', str(output),
    ], text=True)
    scene['voice_duration'] = round(float(probe.strip()), 3)
    print(scene['id'], scene['voice_duration'], flush=True)

(ROOT / 'docs' / 'narration-timed.json').write_text(json.dumps(SCENES, indent=2) + '\n')
print('TOTAL_VOICE_SECONDS', round(sum(s['voice_duration'] for s in SCENES), 3))
