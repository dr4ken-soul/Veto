#!/usr/bin/env python3
"""Decode the complete render, check every frame, sample every second, and probe A/V."""
import json
import os
import subprocess
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
VIDEO = ROOT / 'out' / 'veto-demo.mp4'
QC = ROOT / 'out' / 'qc'
QC.mkdir(parents=True, exist_ok=True)

probe = json.loads(subprocess.check_output([
    'ffprobe', '-v', 'error', '-show_format', '-show_streams', '-of', 'json', str(VIDEO),
], text=True))
video_stream = next(stream for stream in probe['streams'] if stream['codec_type'] == 'video')
audio_stream = next(stream for stream in probe['streams'] if stream['codec_type'] == 'audio')
assert video_stream['width'] == 1920 and video_stream['height'] == 1080
assert video_stream['codec_name'] == 'h264'
assert video_stream['avg_frame_rate'] == '60/1'
assert audio_stream['codec_name'] == 'aac'
assert abs(float(probe['format']['duration']) - 149.0) < 0.15

# Decode every encoded frame. This catches decode failures and computes black/corrupt-frame statistics.
command = [
    'ffmpeg', '-v', 'error', '-i', str(VIDEO), '-vf', 'scale=160:90',
    '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-',
]
process = subprocess.Popen(command, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
size = 160 * 90 * 3
stats = []
index = 0
while True:
    data = process.stdout.read(size)
    if not data:
        break
    assert len(data) == size, f'Partial frame at {index}'
    frame = np.frombuffer(data, dtype=np.uint8)
    stats.append((index, float(frame.mean()), float(frame.std())))
    index += 1
stderr = process.stderr.read().decode()
code = process.wait()
assert code == 0, stderr
assert index == 8940, f'Expected 8940 frames, decoded {index}'
black = [item for item in stats if item[1] < 2.0]
near_black = [item for item in stats if item[1] < 5.0]
assert not black, f'Black frames: {black[:20]}'

# Full-resolution one-second images cover the entire programme for visual/OCR review.
frames = QC / 'seconds'
frames.mkdir(exist_ok=True)
subprocess.run([
    'ffmpeg', '-y', '-v', 'error', '-i', str(VIDEO), '-vf', 'fps=1,scale=1280:-2',
    '-q:v', '2', str(frames / 'frame_%04d.jpg'),
], check=True)
second_frames = sorted(frames.glob('frame_*.jpg'))
assert len(second_frames) == 149, len(second_frames)

# Verify the entire programme decodes a second time with normal error reporting.
decode = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(VIDEO), '-f', 'null', '-'], capture_output=True, text=True)
assert decode.returncode == 0, decode.stderr

report = {
    'file': str(VIDEO.relative_to(ROOT)),
    'duration_seconds': float(probe['format']['duration']),
    'frame_count_decoded': index,
    'resolution': [video_stream['width'], video_stream['height']],
    'fps': video_stream['avg_frame_rate'],
    'video_codec': video_stream['codec_name'],
    'audio_codec': audio_stream['codec_name'],
    'audio_sample_rate': audio_stream.get('sample_rate'),
    'audio_channels': audio_stream.get('channels'),
    'black_frames': black,
    'near_black_frames_under_5_luma': len(near_black),
    'one_second_review_frames': len(second_frames),
    'mean_luma_min': min(item[1] for item in stats),
    'mean_luma_max': max(item[1] for item in stats),
    'full_decode_passed': True,
}
(QC / 'frame-report.json').write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps(report, indent=2))
