# Veto demo video

A complete Remotion production for the Veto hackathon demonstration. This directory is independent of the application: it does not change the web app, extension, application package files, environment files or deployment.

## Deliverables

- `out/veto-demo.mp4` — final 1920×1080, 60 FPS film with narration and music
- `src/` — Remotion composition, capture sequencing, animation and exact timeline
- `docs/narration.json` and `docs/narration-timed.json` — final scene narration and measured voice durations
- `docs/STORYBOARD.md` — complete scene-by-scene direction
- `docs/REFERENCE_ANALYSIS.md` — analysis of all eight supplied references
- `docs/MUSIC_REVIEW.md` — candidate comparison, selection and licence conditions
- `docs/LICENSES.md` — asset, font, voice-model and footage licence record
- `public/audio/voice-raw/` — raw generated narration for every scene
- `public/audio/narration-final.wav` — processed, scene-aligned final narration
- `public/audio/beauty-flow-kevin-macleod.mp3` — selected licensed music
- `public/audio/sfx/` — original transition effects
- `public/audio/final-mix.flac` — compressed final stereo mix for redistribution
- `assets/fonts/` — redistributable DejaVu fonts and their licence

Large browser/model caches, reference videos, disposable analysis frames, intermediate render directories and lossless working mixes are excluded from Git. The production source and all required final assets remain.

## Verified tool versions

- Node.js `26.13.1`
- npm `11.20.0`
- Remotion and `@remotion/cli` `4.0.548`
- React / React DOM `19.2.0`
- Chrome for Testing `158.0.8127.2`
- FFmpeg `7.1.5`
- Python `3.13.18`
- Piper TTS `1.8.0`
- faster-whisper `1.2.1`
- PyAV `18.0.0`
- NumPy `2.5.5`

`edge-tts 7.4.2` was evaluated during setup, but its service could not be reached from the sandbox. The final narration uses local Piper instead; no voice API key or `.env` file is required.

## Setup

Requirements: Node.js, npm, Python 3, FFmpeg, curl and at least 2 GB of free disk space.

```bash
cd demo-video
bash scripts/setup.sh
```

Setup runs `npm ci`, creates `.venv`, installs the pinned Python packages, downloads the exact Chrome for Testing build, and downloads the British-English Piper model. It does not touch the application or any `.env` file.

## Rebuild the film

```bash
bash scripts/build.sh
```

This performs, in order:

1. Generate any missing raw narration chunks with one consistent British-English speaker.
2. Assemble processed narration, music ducking and original sound effects.
3. Regenerate the storyboard from the exact timeline.
4. Render `out/veto-demo.mp4` through Remotion.
5. Decode and check the complete MP4, including all 8,940 frames and one full-resolution review image per second.

Useful individual commands:

```bash
.venv/bin/python scripts/generate_voice.py
.venv/bin/python scripts/mix_audio.py
.venv/bin/python scripts/write_storyboard.py
npm run render
.venv/bin/python scripts/qc.py
```

To open Remotion Studio with the locally installed browser:

```bash
npx remotion studio src/index.tsx --browser-executable=.browser/chrome-headless-shell-linux64/chrome-headless-shell
```

## Output contract

- Duration: **149.000 seconds**
- Frames: **8,940**
- Resolution: **1920×1080**
- Frame rate: **60 FPS**
- Video: **H.264**, `yuv420p`; CRF 17 master, CRF 20 distribution encode
- Audio: **AAC**, stereo, 48 kHz
- Narration: one British-English speaker
- Music: **“Beauty Flow” — Kevin MacLeod**, CC BY 4.0

### Music credit

> “Beauty Flow” Kevin MacLeod (incompetech.com)  
> Licensed under Creative Commons: Attribution 4.0 International  
> https://creativecommons.org/licenses/by/4.0/  
> Trimmed and mixed for the Veto demo video.

The same credit appears in the closing frame. See `docs/LICENSES.md` for voice-model, font and footage records.

## Production rules

- Use the real Veto interface and verified functionality only.
- Do not present planned features as working.
- Keep Veto as the only subject.
- Do not change the Veto application while editing this film.
- Stop if free disk space falls below 2 GB.
- Do not push, merge or deploy from this branch without the user's explicit instruction.
