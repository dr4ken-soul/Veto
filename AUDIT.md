# Veto specification audit

Audit date: 2026-11-28. Source of truth: the full `.md` documents supplied by the user in this topic. The originally pushed repo copies were shortened reconstructions; they have now been replaced with the exact attached four core documents at the repo root. Referenced skill and guide files are deliberately not tracked in this repo.

## Frontend spec, section by section

| Spec item | Status | Evidence |
|---|---|---|
| 6.1 Nav wordmark, anchors, CTA, mobile dialog, active underline | FIXED | `site-nav.tsx`: IntersectionObserver active state with `after:h-px`, `role="dialog"`, focus trap, Escape close |
| 6.2 Hero eyebrow, headline, subhead, CTAs, microcopy | PASS | `hero.tsx` exact locked copy |
| 6.2 Proof panel labels `Sample contract preview`, `Live stress test` | FIXED | `hero.tsx` now uses both exact strings |
| 6.2 Coded canvas, static fallback, reduced-motion and hidden pause | PASS | `provenance-canvas.tsx`, gradient fallback, visibility and motion listeners |
| 6.2 Canvas drift 2-6px over 8-14s | PARTIAL | Drift and pulse are visible but faster than the literal range, kept visible after user feedback |
| 6.3 Tension statement and three evidence cards | PASS | `tension.tsx` |
| 6.4 Three mechanism steps and connector line | FIXED | `mechanism.tsx` connector added |
| 6.5 Workspace preview chips and two panes | PASS | `workspace-preview.tsx`, `Clause 4.2`, `Source span`, `Confidence 0.86` |
| 6.5 Progress bar animates 900ms once in view | FIXED | `workspace-preview.tsx` uses IntersectionObserver and `preview-progress` CSS |
| 6.6 Extension proof, mocked Google Docs entry, four states | FIXED | `extension-proof.tsx` now has interactive tabs with 220ms transitions and a real `Review in Veto` link |
| 6.7 Redline diff and export proof with checklist | FIXED | `redline-proof.tsx` export card added |
| 6.8 Trust cards and data note | PASS | `trust.tsx` exact locked copy |
| 6.9 Final CTA and footer | PASS | `final-cta.tsx`, `site-footer.tsx` |
| Global z-index contract, skip link z-70 | FIXED | Landing and workspace skip links now `z-[70]` |
| Global entrance reveal on scroll | FIXED | `scroll-reveal.tsx`, 800ms fade/rise/blur, 80-120ms stagger |
| Reduced motion for all non-essential motion | PASS | Global CSS disables canvas animation, reveals, scan and progress transforms |
| Landing/app container widths 1280/1600 | FIXED | Widths aligned across landing and workspace |
| Toast for transient success/failure | PARTIAL | Inline `role="status"` notices are used instead of floating toasts |

## Web app

| Spec item | Status | Evidence |
|---|---|---|
| `/app` dashboard, upload, paste, sample, recent empty state | PASS | `app/page.tsx`, verified live with 200 and locked copy |
| `/app/review/[id]` two-pane workspace and clause selection | PASS | `document-pane.tsx`, `intelligence-pane.tsx` |
| Idle, analyzing, complete, insufficient, error states | PASS | `review-state.tsx`, `intelligence-pane.tsx` |
| Two lenses, synthesis, severity, confidence, provenance, editable redline | PASS | `intelligence-pane.tsx` |
| Provenance highlights source span; no fabricated citation passes validator | PASS | `provenance.ts` requires a verbatim contract span; tests cover rejection |
| `/app/review/[id]/export` diff, accept/reject, copy, markdown | PASS | `export/page.tsx`, `diff-view.tsx` |
| App header wordmark, Dashboard, Privacy indicator, New review | FIXED | `app-shell.tsx` now has all four |
| No localStorage/sessionStorage for contract content | PASS | Grep confirms none; UI state is in memory |

## Extension

| Spec item | Status | Evidence |
|---|---|---|
| Side panel states: entry, scanning, findings, detail, error | PASS | `entrypoints/sidepanel/Panel.tsx` and `state-machine.ts` |
| Mocked Google Docs entry and `Open in Veto` handoff | PASS | `entrypoints/content.ts`, `src/handoff.ts` |
| Keyboard controls, labels, visible focus, reduced motion | PASS | `panel.css`, 36px targets, polite status region |
| MV3 build | PASS | `wxt build` success, manifest contains side panel, background, content |
| Loaded and clicked in a real browser | NOT DONE | No browser runtime is available in this sandbox |

## Blueprint and build guide

| Item | Status | Notes |
|---|---|---|
| F1 contract intake with PDF, DOCX, TXT, sample, offsets | PASS | `parsing.ts`, tests cover offsets and validation |
| F2 two-pane workspace | PASS | Verified in code and live route |
| F3 live adversarial AI | PASS | Groq production analysis verified through `/api/selftest` and the analyze route |
| F4 grounded provenance and Tavily references | PASS | Live Tavily references returned in production self-test; contract and reference spans validated |
| F5 redline diff and export | PASS | Implemented; user-initiated only |
| F6 extension side panel | PARTIAL | Built and typechecked, not browser-tested |
| F7 responsible AI and privacy | PASS | Disclaimers on all surfaces, redaction toggle, ephemeral default, explicit opt-in save |
| Opt-in Supabase persistence | PASS | Save round trip and stored object verification passed in production |
| Tests, typecheck, builds | PASS | 8/8 tests, both typechecks, web and extension builds |
| Responsive at 360/768/1024/1440 | NOT VERIFIED | No browser available in this sandbox |
| WCAG 2.2 AA contrast measurement | NOT VERIFIED | Semantic structure and focus implemented; no automated contrast audit run |
| Demo video, screenshots, Devpost submission | NOT DONE | Requires user participation and account access |

## Conclusion

All implemented surfaces now match the specified structure and locked copy, with the fixes above. The remaining blockers are credentials (Groq, Tavily, Supabase) and tasks that require the user or a browser runtime. No claim of a live AI result or saved record is made without those credentials.

## Second full audit against the exact attached FRONTEND_SPEC.md

A fresh section-by-section audit of the restored full spec found 32 issues. The following were fixed in code: accessible accent text colour (the original vermilion failed AA as small text on dark panels), z-index tokens and hero overlay, focus ring and radius tokens, fixed transparent-to-solid nav with active underline and focus-trapped dialog, hero grid and exact copy styling, canvas fallback/drift/opacity/mobile node count, workspace preview labels/action/selection treatment, extension proof labels and panel sizing, redline diff colours and Export CTA, trust note box, final CTA and footer, dashboard header/labels/dropzone, workspace status pill/Export/xl grid/sticky pane, document rows with risk dots and arrow keys, lens cards/synthesis/revert control, provenance flash and High risk copy, export gate and privacy disclosure, extension copy/sticky header/footer/progress, handoff URL that lands on a working sample review, and a route error boundary.

The hero canvas is a Canvas 2D provenance field with drifting nodes, linked traces, travelling provenance packets, pulsing rings and a sweeping trace, with a static reduced-motion path. It contains no text or logos, per the spec asset brief.

Still open and not claimed as complete:

- Responsive behaviour at 360/768/1024/1440 has no browser evidence because no browser runtime exists in this sandbox. All specified breakpoint classes are in the source.
- Live Groq, Tavily, Supabase Postgres and Supabase Storage checks now pass in production. No credentials remain missing.

Verification after this round: 21/21 tests (including 13 WCAG AA contrast assertions), both typechecks, web build and extension build all pass.

## Third full audit of all four attached core documents

Read-only audits of the exact FRONTEND_SPEC.md, APP_BLUEPRINT.md, BUILD_GUIDE.md and CLAUDE.md found remaining gaps. Fixed since: accessible eyebrow contrast on elevated surfaces; export provenance summary and a gate requiring every finding to be reviewed; contract spans validated against the selected clause and reference spans validated against the exact list supplied to the model; sourceId populated; low-confidence findings downgraded to Insufficient evidence; a 900ms minimum scan and parsing/analyzing skeletons; clause selection triggers analysis and updates risk markers; dashboard privacy indicator and New review button; workspace data-handling disclosure and Run stress test action; extended landing extension mock with findings and detail; fonts loaded via Google Fonts; tailwind theme config and target directories; project lint script; packaged MV3 zip; redaction, clear-session and corrected disclosure in the extension; real handoff that carries findings into the web workspace; toast feedback; dashboard copy and demo/Devpost drafts.

Per the user's explicit instruction, `Start a review` CTAs now route to `/app` intake instead of `/app?demo=sample`; the explicit sample links still load the sample NDA. Deliberately retained: the canvas paints above the contrast scrim (z-2) so the required animation remains visible; exact per-section Tailwind class strings include literal hex values from the spec; `motion/react` is not used because CSS keyframes implement the required motion. `STORAGE_BUCKET` is configured with Supabase Storage, and `EXTENSION_ALLOWED_ORIGINS` is set to production plus localhost.

Still dependent on the user or a browser runtime: real-browser extension load/click-through, responsive verification at 360/768/1024/1440, recorded demo video and screenshots, and the actual Devpost submission. Drafts and scripts for those are in `docs/`.



## Current completion status (2026-11-30)

All required environment values are now supplied and live-tested: AI, references, database, storage, bucket and extension origin allowlist. PDF export, opt-in save, storage upload and the sample-analysis path are implemented and verified in production.

No specified build item is intentionally left unimplemented. Remaining work is user-side verification or submission: extension click-through in Chrome, visual checks at 360/768/1024/1440, demo video/screenshots and Devpost submission. The canvas drift speed and CSS-based motion remain deliberate deviations documented above.
