#!/usr/bin/env python3
"""Render the locked timeline as a reviewable scene-by-scene production plan."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
timeline = json.loads((ROOT / 'src' / 'timeline.json').read_text())

motion = {
    'hook': ('A large editorial claim resolves word by word while a real Clause 4 excerpt is struck through and replaced by non-competitive language. The red rule draws once, then the frame settles.', 'Display serif at 112 px, mono eyebrow at 18 px, one highlighted phrase.', 'Locked camera; staggered type and mask reveals supply the movement.', 'A short low riser into the first narration phrase.', 'Cut on the end of the opening thought into the live workspace.'),
    'stress-test': ('The real web recording selects Clause 4 and enters analysis. Browser clutter is cropped out. A caption plate enters after the clause selection.', 'Mono section rail, 26 px sans caption, no duplicate headline over the interface.', 'A restrained 1.5 to 4.5 percent push keeps the real interface dominant.', 'Narration introduces Veto; music remains under speech.', 'A direct cut when the analysis completes.'),
    'lenses': ('The completed finding settles before the viewer is guided through Your position, Counterparty lens and Synthesis. The result remains the only focal point.', 'Real product typography takes priority; the caption names the three-part structure.', 'Nearly locked camera with a slow settle, no animated interface replacement.', 'A restrained impact marks the completed stress test.', 'Scroll carries the viewer naturally into provenance.'),
    'provenance': ('Provenance is shown in the real intelligence pane, with source text kept readable for several seconds.', 'One short caption plate, no additional evidence labels competing with the real quotations.', 'Locked frame after a small opening push.', 'Music stays low; no extra effect over the evidence.', 'A continuous scroll into the proposed redline.'),
    'redline': ('Original and proposed language are shown, followed by the rationale. The camera holds long enough for comparison.', 'Real original/proposed labels; one caption explaining the action.', 'A slower push than the analysis scenes, signalling a change from detection to action.', 'A soft transitional sweep, then narration only.', 'The proposed redline becomes the export-page comparison.'),
    'export': ('The reviewer accepts the redline, the Accepted state lands, and Markdown export completes. The state-change stamp arrives only after acceptance.', 'Accepted stamp in green, mono caps; the real Accepted and exported confirmations remain visible.', 'Locked camera for the decision so the state change is unambiguous.', 'A short designed click and low impact at acceptance; music dips under the export line.', 'A hard cut from web export to the browser extension.'),
    'extension-scan': ('The side panel opens, scanning progresses and four findings arrive. Dead waiting time is compressed without hiding the state sequence.', 'Mono section rail and one caption: One scan. Four findings.', 'Locked wide frame to preserve the relationship between page and side panel.', 'Music rises slightly during scanning, then ducks for the findings narration.', 'The findings list becomes the selected finding detail.'),
    'extension-detail': ('The selected Term and Survival finding is inspected, including both lenses, synthesis and provenance.', 'One caption; the extension supplies all other text.', 'Locked camera with a gentle push on the selected finding.', 'No decorative effects over dense evidence.', 'The redline/footer area leads directly to Open in Veto.'),
    'handoff': ('Open in Veto launches a new tab. Loading is accelerated, then the populated workspace is held long enough to prove the transfer.', 'Handoff live stamp in vermilion, one caption confirming clauses and findings.', 'The loading transition moves quickly; the transferred workspace is locked and calm.', 'A riser into the new tab, followed by a clean arrival impact.', 'The populated workspace continues into the technical proof montage.'),
    'technology': ('The transferred workspace, subsequent analysis and export demonstrate that the web and extension are parts of one working system.', 'One caption covering live AI, grounded evidence and privacy by default.', 'Two restrained proof shots, no new visual technique introduced late.', 'Music builds underneath the technical summary without masking product names.', 'A final cut to near-black and the closing wordmark.'),
    'close': ('The Veto wordmark resolves last. The product URL, three safeguards and music credit follow in a measured stagger, then hold.', 'Serif wordmark at 128 px, mono tagline, small sans safeguards and credit.', 'Locked end card with a single drawing rule and subtle grain.', 'Narration closes the argument; the music resolves with a deliberate fade.', 'Final hold to the last frame.'),
}

lines = [
    '# Veto demo video — storyboard and production plan', '',
    '## Direction', '',
    '- **Purpose:** persuade hackathon judges that Veto is a working adversarial contract-review product.',
    '- **Audience:** technical judges who need evidence rather than a feature list.',
    '- **Structural owner:** `evidence-demo`; `product-ui-film` supplies interface craft.',
    '- **Register:** legal exhibit. Charcoal ground, warm off-white type, vermilion for risk and handoff, green only for acceptance.',
    '- **Technique:** deterministic 2D editorial motion and real product capture. No decorative 3D.',
    '- **Camera:** locked by default; slow pushes only when they increase attention to evidence.',
    '- **Runtime:** 149 seconds, 1920×1080, 60 FPS.',
    '- **Audio:** one British-English narrator, “Beauty Flow” by Kevin MacLeod (CC BY 4.0), and original transition effects.', '',
    '## Timing grid', '',
    '- Music reference tempo: 108 BPM. Beat = 0.5556 seconds; bar = 2.2222 seconds.',
    '- Hero events are aligned to the nearest bar where the narration permits; sub-frame drift is rounded to the nearest frame and reviewed.',
    '- The narration timeline, not an arbitrary loop, determines scene duration.', '',
]

for index, scene in enumerate(timeline['scenes'], 1):
    start = scene['startFrame'] / 60
    end = start + scene['durationInFrames'] / 60
    anim, typo, camera, audio, transition = motion[scene['id']]
    composition = scene['visual']
    if scene['clips']:
        composition += '. Real capture segments: ' + '; '.join(
            f"{Path(c['file']).name} {c['trimStart']}–{c['trimEnd']}s at planned {c['playbackRate']}×" for c in scene['clips']
        ) + '.'
    lines += [
        f'## {index}. {scene["title"]} ({start:.2f}–{end:.2f}s)', '',
        f'1. **Purpose:** {scene["caption"]}',
        f'2. **Composition:** {composition}',
        f'3. **Animation:** {anim}',
        f'4. **Typography:** {typo}',
        f'5. **Camera:** {camera}',
        f'6. **Voice-over:** “{scene["narration"]}”',
        f'7. **Audio:** {audio}',
        f'8. **Timing:** {scene["durationInFrames"]} frames; narration starts at frame {scene["voiceDelayFrames"]} within the scene.',
        f'9. **Transition:** {transition}', '',
    ]

lines += [
    '## Quality gate', '',
    '- One focal point per shot.',
    '- No fabricated interface states, citations, testimonials or metrics.',
    '- No cropped or distorted type at final resolution.',
    '- No blank frames, unintended loading holds or browser clutter.',
    '- Narration remains intelligible over music, with no clipping.',
    '- Veto is the only subject; the closing wordmark arrives last and holds.',
]
(ROOT / 'docs' / 'STORYBOARD.md').write_text('\n'.join(lines) + '\n')
print(ROOT / 'docs' / 'STORYBOARD.md')
