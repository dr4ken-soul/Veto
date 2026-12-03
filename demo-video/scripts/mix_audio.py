#!/usr/bin/env python3
"""Assemble narration, licensed music and original SFX into the final mix."""
import json
import shutil
import subprocess
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
TIMELINE = json.loads((ROOT / 'src' / 'timeline.json').read_text())
FPS = TIMELINE['fps']
SR = 48000
AUDIO = ROOT / 'public' / 'audio'
RAW = AUDIO / 'voice-raw'
PROCESSED = AUDIO / 'voice-scenes'
SFX = AUDIO / 'sfx'
for directory in (PROCESSED, SFX):
    directory.mkdir(parents=True, exist_ok=True)

# Keep the original selected music alongside the production assets.
music_source = ROOT / 'research' / 'music-candidates' / 'beauty-flow.mp3'
music = AUDIO / 'beauty-flow-kevin-macleod.mp3'
if music_source.exists() and music_source.resolve() != music.resolve():
    shutil.copy2(music_source, music)
elif not music.exists():
    raise FileNotFoundError('Missing public/audio/beauty-flow-kevin-macleod.mp3')

# Generate original, short transition effects. These are sound design, not a music substitute.
def write_wav(path: Path, samples: np.ndarray) -> None:
    stereo = np.column_stack((samples, samples))
    pcm = (np.clip(stereo, -1, 1) * 32767).astype('<i2')
    with wave.open(str(path), 'wb') as output:
        output.setnchannels(2)
        output.setsampwidth(2)
        output.setframerate(SR)
        output.writeframes(pcm.tobytes())

def tone(path: Path, start_freq: float, end_freq: float, seconds: float, amplitude: float, noise: float = 0.0) -> None:
    count = int(seconds * SR)
    t = np.arange(count) / SR
    phase = 2 * np.pi * (start_freq * t + (end_freq - start_freq) * t * t / (2 * seconds))
    envelope = np.sin(np.pi * np.clip(t / seconds, 0, 1)) ** 2
    signal = np.sin(phase) * envelope * amplitude
    if noise:
        rng = np.random.default_rng(42)
        signal += rng.normal(0, noise, count) * envelope
    write_wav(path, signal)

rise = SFX / 'rise.wav'
accept = SFX / 'accept.wav'
handoff = SFX / 'handoff.wav'
close = SFX / 'close.wav'
tone(rise, 130, 520, 0.65, 0.14, 0.003)
tone(accept, 520, 780, 0.22, 0.18)
tone(handoff, 180, 880, 0.48, 0.16, 0.002)
tone(close, 440, 220, 1.8, 0.11)

scene_files = []
for index, scene in enumerate(TIMELINE['scenes'], 1):
    raw = ROOT / 'public' / scene['voice_file']
    output = PROCESSED / raw.name
    seconds = scene['durationInFrames'] / FPS
    delay_ms = round(scene['voiceDelayFrames'] / FPS * 1000)
    filters = (
        'aresample=48000,aformat=channel_layouts=stereo,'
        'highpass=f=65,lowpass=f=12000,volume=1.15,asetpts=PTS-STARTPTS,'
        f'adelay={delay_ms}:all=1,apad=whole_dur={seconds:.6f},'
        f'atrim=duration={seconds:.6f},asetpts=PTS-STARTPTS'
    )
    subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', str(raw), '-af', filters, '-c:a', 'pcm_s16le', str(output)], check=True)
    scene_files.append(output)

concat = PROCESSED / 'concat.txt'
concat.write_text(''.join(f"file '{path.name}'\n" for path in scene_files))
narration = AUDIO / 'narration-final.wav'
subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(concat), '-c:a', 'pcm_s16le', str(narration)], check=True)

# Build a scene-aligned SFX track.
sfx_track = AUDIO / 'sound-effects.wav'
scene_by_id = {scene['id']: scene for scene in TIMELINE['scenes']}
events = [
    (rise, 0.0),
    (accept, scene_by_id['export']['startFrame'] / FPS + 500 / FPS),
    (handoff, scene_by_id['handoff']['startFrame'] / FPS + 315 / FPS),
    (close, scene_by_id['close']['startFrame'] / FPS),
]
filter_parts = []
inputs = []
for index, (path, start) in enumerate(events):
    inputs += ['-i', str(path)]
    filter_parts.append(f'[{index}:a]adelay={round(start*1000)}:all=1,volume=0.75[s{index}]')
labels = ''.join(f'[s{i}]' for i in range(len(events)))
filter_parts.append(f'{labels}amix=inputs={len(events)}:duration=longest,apad,atrim=0:{TIMELINE["durationSeconds"]:.6f}[sfx]')
subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', *inputs, '-filter_complex', ';'.join(filter_parts), '-map', '[sfx]', '-c:a', 'pcm_s16le', str(sfx_track)], check=True)

# Duck music under the actual narration, then mix and limit the final track.
final_mix = AUDIO / 'final-mix.wav'
seconds = TIMELINE['durationSeconds']
filter_complex = (
    f'[0:a]atrim=0:{seconds},aresample=48000,aformat=channel_layouts=stereo,volume=1.0[voice];'
    f'[1:a]atrim=0:{seconds},aresample=48000,aformat=channel_layouts=stereo,volume=0.34,'
    'afade=t=in:st=0:d=2.0,'
    f'afade=t=out:st={seconds-5}:d=5[music];'
    '[music][voice]sidechaincompress=threshold=0.025:ratio=8:attack=20:release=320[ducked];'
    f'[2:a]atrim=0:{seconds},aresample=48000,aformat=channel_layouts=stereo,volume=0.55[sfx];'
    '[voice][ducked][sfx]amix=inputs=3:duration=longest:normalize=0,'
    'alimiter=limit=0.88:attack=5:release=50,'
    'loudnorm=I=-14:TP=-1.0:LRA=11[out]'
)
subprocess.run([
    'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error',
    '-i', str(narration), '-i', str(music), '-i', str(sfx_track),
    '-filter_complex', filter_complex, '-map', '[out]',
    '-c:a', 'pcm_s16le', str(final_mix),
], check=True)

for path in (narration, music, sfx_track, final_mix):
    probe = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration,size', '-of', 'json', str(path)], text=True)
    print(path.relative_to(ROOT), probe.strip())
