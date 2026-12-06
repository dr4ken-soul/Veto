# Veto — Devpost submission copy

## Project name

Veto

## Tagline

Stress-test every clause before you sign.

## Inspiration

Freelancers, small teams and founders often sign contracts without fast access to legal review. A summary can tell you what a clause says, but it does not always show what the other side gains, where the wording is weak, or how to push back.

We built Veto to make contract review more adversarial in a useful way. Instead of asking one model to summarise a document, Veto challenges a selected clause from two sides and keeps every conclusion attached to the contract text.

## What it does

Veto is an adversarial contract-review workspace with a web app and a Chrome extension.

You can paste contract text, upload a text-based PDF, DOCX or TXT file, or open the bundled Sample NDA. Selecting a clause starts a live stress test that returns:

- Your position
- The counterparty lens
- A synthesis of both positions
- Severity and confidence
- Verbatim contract provenance
- A proposed redline with a rationale

The document and intelligence panes stay on the same clause, so every finding remains attached to the source text. Users can inspect the provenance, edit the proposed language, accept or reject a finding, then export a Markdown or PDF review.

The Chrome extension brings the same analysis to the page being read. It scans the current page, presents the findings and opens the populated review in the full Veto workspace through **Open in Veto**. The handoff URL contains only an opaque context ID.

Veto is not legal advice. Users review the evidence and make the final decision before export.

## How we built it

- **Web:** Next.js App Router, React, TypeScript and Tailwind CSS
- **Extension:** WXT Manifest V3 side panel with a background handoff and content-script entry
- **AI:** Groq through a server-side OpenAI-compatible route, with configurable provider support
- **Grounding:** a provenance validator checks contract quotations against the selected clause and recalculates their offsets
- **References:** optional Tavily results, validated against the exact references supplied to the model
- **Data:** optional Supabase persistence and storage integrations
- **Deployment:** Vercel
- **Demo:** Remotion, with real product recordings, original narration, licensed music and deterministic motion graphics
- **Shared models:** TypeScript contracts for clauses, findings, sessions and exports

The extension and web app call the same analysis routes, so the browser companion is not a separate mock experience.

## Challenges we ran into

- Making model-generated findings verifiable rather than persuasive but unsupported.
- Keeping clause text and findings aligned across the document, intelligence pane and extension handoff.
- Designing a dense legal workspace that remains usable at smaller widths.
- Preserving uncertainty: weak evidence must remain visible instead of turning into a confident-sounding recommendation.
- Producing a complete demo that showed the real loading, analysis, provenance, review and export states without fabricating a result.

## Accomplishments that we're proud of

- A complete web app and MV3 extension that share the same live analysis engine.
- Verbatim contract provenance with deterministic validation after generation.
- An editable, reviewable redline flow rather than a summary-only output.
- An extension handoff that transfers clauses and findings into the web workspace.
- Markdown, PDF, clipboard summary, opt-in save and storage-export paths.
- A complete 149-second demo film built from the real product and production source.

## What we learned

Grounding changes the product, not just the prompt. Once every finding has to quote the selected clause, the interface has to make evidence and uncertainty central. That constraint shaped the two-pane workspace, the review controls and the extension handoff.

We also learned that the reviewer's decision should be part of the architecture. Veto can propose a change, but the user decides whether it enters the export.

## What's next for Veto

We want to broaden the supported document workflows, run more real-browser accessibility and responsive checks, and test the extension across a wider range of contract pages. We will also keep improving the quality and presentation of provenance so the evidence is as easy to inspect as the AI conclusion.

## Built with

Next.js, React, TypeScript, Tailwind CSS, WXT, Groq, Tavily, Supabase, Vercel, Remotion, Python, FFmpeg

## Try it out

- Live app: https://veto-tan.vercel.app
- Repository: https://github.com/dr4ken-soul/Veto
- Demo video branch: https://github.com/dr4ken-soul/Veto/tree/demo-video
- Demo MP4: https://github.com/dr4ken-soul/Veto/blob/demo-video/demo-video/out/veto-demo.mp4
- Chrome extension release: https://github.com/dr4ken-soul/Veto/releases/tag/extension-v0.1.5
- Devpost: https://slayy-hacks.devpost.com/

## Demo video

Final file: `demo-video/out/veto-demo.mp4`

- 1920×1080, 60 FPS, 149 seconds
- Public hosting still required: Devpost only accepts YouTube, Vimeo or Youku links.
- Upload this exact full-quality MP4 to YouTube or Vimeo, set it public, and paste the shareable URL into the Devpost video field.

## Thumbnail

`media/devpost-thumbnail.png` — 1200×800, 3:2, emblem-only branding.

## Screenshots

1. `media/devpost-gallery/01-workspace.png`
2. `media/devpost-gallery/02-provenance.png`
3. `media/devpost-gallery/03-export.png`
4. `media/devpost-gallery/04-extension.png`
5. `media/devpost-gallery/05-landing-page.png`

Each gallery image is prepared at 1800×1200 in the recommended 3:2 ratio.

## Team details

Add the team member names and roles in Devpost before publishing.
