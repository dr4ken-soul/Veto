# Final verification record

## Final deliverable

- File: `out/veto-demo.mp4`
- SHA-256: `d6a543664b6dc5ec69aba8d960ee1af6d43781cdaa099dbea47ecf04db0cb66c`
- Size: **75,406,513 bytes** (approximately 75.4 MB)
- Container duration: **149.013 seconds**
- Video: **H.264**, 1920×1080, 60 FPS, `yuv420p`
- Audio: **AAC**, stereo, 48 kHz
- Encoded frames: **8,940**

## Complete-file checks

The final distribution MP4 was decoded twice with FFmpeg. The complete-frame pass decoded every encoded frame at 60 FPS and computed image statistics.

```json
{
  "duration_seconds": 149.013,
  "frame_count_decoded": 8940,
  "resolution": [1920, 1080],
  "fps": "60/1",
  "video_codec": "h264",
  "audio_codec": "aac",
  "audio_sample_rate": "48000",
  "audio_channels": 2,
  "black_frames": [],
  "near_black_frames_under_5_luma": 0,
  "one_second_review_frames": 149,
  "full_decode_passed": true
}
```

No black, partial or corrupt frames were found. The final file contains a valid MP4 index and plays through to the closing card.

## Visual review

- Full-resolution proof frames were rendered for all major product beats.
- The complete output was sampled at one frame per second, producing **149 review images** covering the whole film.
- Every one-second image was OCR-processed and the sequence was checked for the expected product states, captions, transitions and closing card.
- Low-text transition frames were checked separately with image statistics and monochrome shape inspection; they are scrolling states, not blank frames.
- Browser clutter is cropped out of the web recordings. The real interface remains visible.

## Audio review

- Narration and final mix both measure **149.000 seconds** before AAC container rounding.
- Final programme loudness: **−15.8 LUFS integrated**.
- Loudness range: **6.5 LU**.
- True peak after distribution encoding: **−0.6 dBFS**.
- Music is ducked by the actual narration sidechain.
- The closing music fades during the final five seconds.
- Each narration chunk was generated with one Piper voice and checked by local speech-to-text transcription. The technology chunk was regenerated with clearer spoken phrasing for MV3 and AI.

## Source and application integrity

- The final 729-frame closing card was re-rendered with the supplied Veto emblem and replaced without changing the 149-second programme, narration or music.
- The emblem branding is also applied to the web app, favicon and extension icons.
- The demo source and distribution MP4 are committed on the `demo-video` branch.

## Review limitations

The hosted vision-analysis service was unavailable during production. Visual QC therefore used full-frame decoding, full-resolution proof images, OCR, pixel statistics and manual layout/source inspection rather than claiming a hosted multimodal review. Audio was checked through transcription, timing, loudness and peak measurements, not through a human listening panel. These limitations do not affect the measured decode, frame, stream or licence checks.
