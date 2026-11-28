# Veto — Agent Context

## COMMAND: COMPLETE IMPLEMENTATION — NO UNFINISHED WORK

**Whenever the user says “build completely,” it means implement everything from beginning to end: every requested feature, function, integration, configuration, and deployment. This includes actual live integrations, not just local implementations, mockups, or partial builds.**

**Nothing should be skipped, postponed, or left unfinished. Complete the implementation, run all possible tests, verify functionality, and fix any issues found.**

**The only acceptable remaining steps are providing `.env` credentials or secrets that require user input, and final live testing or confirmation that requires user participation.**

**Never claim a task is complete while any implementation remains unfinished. If genuinely blocked by an external dependency or permission, clearly explain the blocker and what is needed.**

**Definition of done: Everything requested is fully built, integrated not just locally but live too, configured, and verified, with nothing outstanding except the explicitly permitted steps above.**

---

## What This Is

**Veto** is a plug-and-play adversarial contract negotiation system for SLAY HACKS 2026. It stress-tests contract clauses, surfaces grounded risk with provenance, and drafts redlines where users already work. The product ships as a **full web app** (primary review workspace) and a **browser extension side panel** (first-class companion surface), with a **landing page** for the hackathon demo.

**One-line pitch:** Veto stress-tests every clause before you sign, showing the risk, the counterargument, and the redline with evidence.

**Hackathon:** SLAY HACKS 2026 (Devpost), Nov 7 – Dec 7, 2026. AI/open-ended. Judging priority: originality, technical execution, real-world impact, AI integration/responsible use, UX/presentation.

---

## Locked Identity (Gates 1–7)

- **Name:** Veto (single word, locked)
- **Aesthetic:** Editorial Dossier; authoritative, evidence-first, calm, premium
- **Identity Fingerprint (§0C):** Evidence-led split workspace / editorial dossier hierarchy / dark charcoal-ink material with vermilion redline signal / coded canvas atmosphere / adversarial stress-test interaction / subtle precision motion
- **Dials:** Design Variance 7/10, Motion Intensity 4/10, Visual Density 7/10
- **Primary CTA:** “Start a review” / “Try demo”
- **Signature system:** Adversarial Stress Test — clause selection triggers provenance trace, two-lens stress test, risk resolution, and redline draft
- **Adversarial presentation:** Two lenses + synthesis (“Your position”, “Counterparty lens”, synthesized recommendation)
- **Extension:** Browser side panel (first-class), full state set
- **Hero visual:** Coded canvas/WebGL animation with static/reduced-motion fallback
- **Color:** Dark editorial (charcoal/ink base, light text, vermilion accent)
- **Typography:** Editorial serif + sans + mono
- **AI:** Live LLM/API integration; real grounded provenance/citations
- **Demo content:** Upload/paste/PDF + bundled sample contract
- **Responsible AI:** Strict guardrails + privacy-first data handling
- **Stack:** Next.js (App Router) + React + TypeScript + Tailwind CSS (web app); WXT for browser extension MV3; shared tokens/components where practical
- **Accessibility:** WCAG 2.2 AA baseline
- **Responsive:** Desktop-first workspace, fully responsive across landing/app/extension surfaces

---

## Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Web framework | Next.js 14+ App Router, TypeScript | Landing + web app |
| Styling | Tailwind CSS + CSS variables | Tokens in `globals.css` / `tailwind.config.ts` |
| Animation | motion/react | Default entrance blur-in; reduced-motion support |
| Canvas | HTML Canvas 2D or React Three Fiber (lightweight) | Hero/proof background only; static fallback required |
| Extension | WXT + React + TypeScript + Tailwind | MV3 side panel, overlay/content script representation |
| AI | Live LLM API (provider via env) | Clause analysis, two-lens stress test, risk scoring, redline drafting |
| Document parsing | PDF/DOCX/text extraction library | Server-side or edge-safe; sanitize input |
| Persistence | Local-first by default; optional opt-in cloud/db | No default contract storage unless user opts in |
| Auth | Optional/light for hackathon demo | Do not block demo; if added, keep simple |
| Hosting | Vercel (web) + extension package/build | Live deployment required for “build completely” |

---

## Project Structure (target)

```text
veto/
├── apps/
│   ├── web/                      # Next.js landing + app
│   │   ├── src/app/              # App Router routes
│   │   ├── src/components/       # UI, layout, sections, workspace, extension-preview
│   │   ├── src/lib/              # AI, parsing, provenance, utils
│   │   ├── src/hooks/
│   │   ├── src/styles/
│   │   └── public/
│   └── extension/                # WXT browser extension
│       ├── entrypoints/sidepanel/
│       ├── entrypoints/content/
│       ├── entrypoints/background/
│       └── components/
├── packages/
│   └── shared/                   # tokens, types, schemas, prompt/contracts utilities
├── FRONTEND_SPEC.md
├── APP_BLUEPRINT.md
├── BUILD_GUIDE.md
├── CLAUDE.md
└── README.md
```

Adjust structure only if justified; keep boundaries clear and shared tokens/types reusable.

---

## Design System Rules

- Use CSS variables/tokens as source of truth. Do not hardcode hex values inside components except token definitions/fallbacks.
- Typography: editorial serif for display/headlines, clean sans for UI/body, mono for data/provenance/risk labels.
- Accent vermilion is for risk, redlines, primary action emphasis, and critical cues. Use sparingly.
- Maintain dark editorial surfaces with clear contrast (WCAG 2.2 AA).
- No hardcoded logos or brand symbols. If a logo is needed, ask the user first. Use wordmark/type treatment by default.
- No fake company logos, fake testimonials, fake metrics, or fabricated legal citations.
- Motion is subtle precision (MI 4/10). Provide reduced-motion behavior for every meaningful animation.
- Coded canvas must have static/reduced-motion fallback and must not block content.

## Copy Rules (apply to all UI, docs, comments, commit messages where practical)

- British English.
- No em dashes in interface copy. Use comma, colon, semicolon, or full stop.
- No filler: “seamlessly”, “powerful”, “cutting-edge”, “unlock”, “revolutionary”.
- Short, direct, deliberate sentences.
- A full stop ends a thought. A comma carries one on. Avoid comma splices.
- Fragments are allowed when the thought is complete (`Not legal advice.` is fine).
- No placeholder/lorem ipsum copy in shipped UI.
- Labels/buttons/badges/stat labels have no trailing punctuation unless required for clarity.
- Error/helper/status copy must be specific and actionable.

## Responsible AI Rules (non-negotiable)

- Veto is **not legal advice**. Display this clearly in landing, workspace, export, and extension surfaces.
- Every risk finding and redline suggestion must show confidence/uncertainty and provenance/source basis.
- Ground findings in the uploaded contract text (source spans/quotes) and any retrieved references used. **Never fabricate citations, case law, statutes, or quotes.**
- User must review/edit before export, copy, or sending a redline.
- Privacy-first: no default contract storage. Provide clear data handling notice. Support redaction/local/privacy option where feasible; if a feature requires server processing, disclose it plainly.
- Do not present model output as certainty. High-risk or ambiguous clauses should be flagged for human review.

## Implementation Rules

- Follow locked gates. Do not reinvent identity, scope, or stack without user approval.
- Prefer simple, inspectable, production-quality code over clever abstractions.
- All interactive states must be designed/implemented: loading, empty, populated, success, validation, error, offline/network failure, permission/unsupported file, disabled, and reduced motion where relevant.
- No `localStorage`/`sessionStorage` unless explicitly justified and privacy-reviewed; default to in-memory/session-safe patterns for sensitive contract content.
- Validate file uploads (type, size, malformed content). Handle PDF/DOCX/text extraction errors gracefully.
- All API keys/secrets in env vars only. Never hardcode secrets.
- Add tests/checks where practical: lint, typecheck, unit tests for parsing/provenance/risk mapping, and basic e2e/smoke for core flow.
- Accessibility: semantic structure, labels, keyboard support, visible focus, contrast, status announcements, target size, reduced motion.

## Never Do These

- Never fabricate citations, legal authorities, quotes, customer logos, testimonials, or metrics.
- Never store contracts by default or log sensitive contract text in plaintext telemetry.
- Never claim “build completely” while features/integrations/deployments are unfinished.
- Never use em dashes in interface copy.
- Never add hardcoded logo/brand symbols without asking the user first.
- Never hide uncertainty; every AI finding needs confidence/provenance context.
- Never make the extension or web app a dead-end mockup when live behavior is requested.
- Never skip mobile/responsive, keyboard, or reduced-motion behavior.
- Never copy Wraith/example-project content into Veto.
