# Veto demo video — production summary

## Creative direction

Veto is presented as a working adversarial contract-review product, not a generic summariser. The film argues a sequence of claims through real product states: clause stress test, opposing lenses, grounded provenance, proposed redline, reviewer acceptance, Markdown export, extension scan and Open in Veto handoff.

The structural owner is **evidence-demo**, with **product-ui-film** supplying interface craft. The visual register is a legal exhibit: charcoal ground, warm off-white type, vermilion for risk and handoff, and green only for acceptance. There is no decorative 3D. Motion comes from real state changes, editorial reveals, small digital pushes, caption plates and two meaningful state-change stamps.

## Reference analysis

All eight videos in `dr4ken-soul/hackathon-demo` were downloaded, decoded across their complete duration and transcribed. The study covered 1,115 ordered one-second frames, 64 contact sheets and every full audio track. Findings are recorded in `REFERENCE_ANALYSIS.md`.

Retained principles include anchored editorial claims, real data, tight evidence crops, progressive disclosure, caption plates, restrained chapter changes and a closing product lockup. No reference branding, script or asset was copied.

## Narrative

The 11-scene narrative runs for 149 seconds:

1. A summary is not a stress test.
2. Select a clause and run the live analysis.
3. Your position, Counterparty lens and Synthesis.
4. Provenance shown in the contract.
5. Proposed redline and rationale.
6. Reviewer accepts and exports.
7. Extension scan and four findings.
8. Selected finding detail.
9. Open in Veto transfers clauses and findings.
10. Shared technical approach and privacy controls.
11. Veto closing promise, URL and safeguards.

The final narration is original British-English copy based on the verified application flow. The exact timed script is in `NARRATION.md` and `narration.json`; the full production plan is in `STORYBOARD.md`.

## Motion techniques

- Deterministic Remotion sequences at 60 FPS.
- Real capture cropping to remove browser clutter.
- Small ease-in-out camera pushes, with locked frames for evidence and decisions.
- Staggered editorial type and a controlled opening redline transformation.
- Persistent section rail and caption plates.
- Green Accepted stamp and vermilion Handoff live stamp.
- Original grain and vignette at low opacity.
- Closing Veto emblem, URL, safeguards and music credit.

## Voice and music

Narration uses one local Piper voice, `en_GB-northern_english_male-medium`. Raw per-scene WAV files, processed scene chunks and the complete narration track are preserved. A local Whisper pass checked the generated speech; the technology chunk was regenerated to improve technical phrasing.

The selected music is **“Beauty Flow” by Kevin MacLeod**, licensed **CC BY 4.0**. Four candidate tracks were compared by duration, programme character and loudness. Beauty Flow was selected for its controlled 108 BPM pulse and fit with the calm, authoritative demonstration. The track is trimmed, faded, speech-ducked and credited in the closing frame and licence documents.

Original transition effects were synthesized for the opening, acceptance, handoff and closing. They are separate from the licensed music and require no external licence.

## Tools

- Remotion / CLI `4.0.548`
- React `19.2.0`
- Node.js `26.13.1`, npm `11.20.0`
- Chrome for Testing `158.0.8127.2`
- FFmpeg `7.1.5`
- Python `3.13.18`
- Piper TTS `1.8.0`
- faster-whisper `1.2.1`
- PyAV `18.0.0`
- NumPy `2.5.5`

`edge-tts 7.4.2` was installed and evaluated but could not connect to its service. The final voice uses local Piper instead. No voice API key was required.

## Rendering and recovery

The first render encountered a compositor OOM kill. Remotion's video-cache budget was then bounded to 384 MiB and the grain texture was pre-rendered without changing its appearance. Interrupted attempts also left temporary asset directories; these were removed whenever free space approached the user's 2 GB safety threshold.

The complete master then rendered and encoded all 8,940 frames. The distribution encode was produced from that master at CRF 20 with 48 kHz AAC audio. No resolution or frame-rate reduction was used.

## Final output

- `out/veto-demo.mp4`
- 149.013-second container
- 1920×1080, 60 FPS, H.264
- AAC stereo, 48 kHz
- 75,406,513 bytes (75.4 MB)
- SHA-256: `d6a543664b6dc5ec69aba8d960ee1af6d43781cdaa099dbea47ecf04db0cb66c`

## Verification

The final MP4 passed a complete decode of all 8,940 frames, with no black or corrupt frames. It has a valid MP4 index, AAC stereo audio and the expected closing hold. The entire one-second sequence was OCR-reviewed. Final audio measures −15.8 LUFS integrated with a −0.6 dBFS true peak.

Full evidence is in `VERIFICATION.md`. The hosted vision service was unavailable, so visual review used decode checks, full-resolution proof images, OCR and pixel/layout analysis. Audio was checked by transcription, timing, loudness and peak measurement rather than a human listening panel.

## Repository state

Production is isolated on branch `demo-video`. The emblem branding update is included in both the application and the closing film frame.
