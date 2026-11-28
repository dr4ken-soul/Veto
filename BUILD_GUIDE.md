# Veto — Build Guide

## COMMAND: COMPLETE IMPLEMENTATION — NO UNFINISHED WORK

**Whenever the user says “build completely,” it means implement everything from beginning to end: every requested feature, function, integration, configuration, and deployment. This includes actual live integrations, not just local implementations, mockups, or partial builds.**

**Nothing should be skipped, postponed, or left unfinished. Complete the implementation, run all possible tests, verify functionality, and fix any issues found.**

**The only acceptable remaining steps are providing `.env` credentials or secrets that require user input, and final live testing or confirmation that requires user participation.**

**Never claim a task is complete while any implementation remains unfinished. If genuinely blocked by an external dependency or permission, clearly explain the blocker and what is needed.**

**Definition of done: Everything requested is fully built, integrated not just locally but live too, configured, and verified, with nothing outstanding except the explicitly permitted steps above.**

---

## 1. Before Building

Read these files completely before writing code:

1. `CLAUDE.md` — agent rules, locked identity, responsible AI, stack.
2. `APP_BLUEPRINT.md` — product scope, features, data model, routes, AI/provenance flow.
3. `FRONTEND_SPEC.md` — exact visual/interaction spec, Tailwind classes, motion, z-index, states, a11y, acceptance criteria.
4. Reference skill files used to create this spec: `FRONTEND_SKILL.md`, `DESIGN_TRENDS_SKILL.md`, `COMPOSITION_RECIPES.md`, `IMAGEGEN_SKILL.md`, `FRONTEND_SPEC_TEMPLATE.md`, `COPY_GUIDELINES.md`, `UI_UX_INTERACTION_GUIDE.md`.

Do not copy Wraith or other example-project content. Use them only as structural quality references.

## 2. Prerequisites

```bash
node --version   # 18+ (prefer 20+)
npm --version    # 9+ / pnpm or bun if chosen consistently
git --version
```

Required accounts/keys (user-provided secrets only):
- LLM/AI API key for live analysis.
- Vercel account for web deployment.
- Optional: reference index/retrieval service key if used for external provenance.

---

## 3. Target Architecture

```text
veto/
├── apps/
│   ├── web/                 # Next.js App Router + Tailwind
│   └── extension/           # WXT MV3 browser extension
├── packages/
│   └── shared/              # types, tokens, schemas, utilities
├── FRONTEND_SPEC.md
├── APP_BLUEPRINT.md
├── BUILD_GUIDE.md
├── CLAUDE.md
└── README.md
```

## 4. Phase Plan

### Phase 0 — Foundation
**Goal:** Repo, tooling, env, tokens, shared types.

- Initialise monorepo/workspaces (or clear two-app structure).
- Configure TypeScript, ESLint, Prettier, Tailwind, motion/react.
- Create shared design tokens from `FRONTEND_SPEC.md` (CSS variables + Tailwind theme).
- Add `.env.example` files for web and extension; never commit secrets.
- Add shared schemas for `ContractDocument`, `ClauseBlock`, `ClauseFinding`, `ReviewSession`, `ExportPayload`.

**Verify:**
- `npm run lint` passes.
- `npm run typecheck` passes.
- Token variables render correctly in a basic page.

### Phase 1 — Landing Page (8 sections)
**Goal:** Production-quality landing page at spec fidelity.

- Build sections in order: Hero, Tension/Problem, Stress Test mechanism, Live workspace preview, Extension/plug-and-play proof, Redline diff/export proof, Trust/Responsible AI, Final CTA + Footer.
- Implement coded canvas/WebGL hero background with static/reduced-motion fallback.
- Implement “Start a review / Try demo” CTA flow into `/app` or demo workspace.
- Apply copy rules and responsible-AI disclaimers.

**Verify:**
- Responsive at 360px, 768px, 1024px, 1440px.
- Keyboard navigation and visible focus.
- Reduced-motion mode disables non-essential animation.
- No placeholder copy, no fake logos/metrics/testimonials.

### Phase 2 — Web App Core Screens
**Goal:** Functional 3-screen web app.

- `/app` Reviews dashboard/list: sample contract, recent sessions (ephemeral/session-safe), upload/paste entry.
- `/app/review/[id]` Review workspace: 2-pane Document + Intelligence panel.
- `/app/review/[id]/export` Export/share summary: redline diff/export view.

**Verify:**
- Sample contract loads instantly.
- Upload/paste/PDF/DOCX/TXT flow works with validation.
- Clause selection synchronises document highlight, intelligence panel, and provenance.
- Export view shows diff, rationale, confidence, provenance, disclaimer.

### Phase 3 — Live AI & Provenance
**Goal:** Real adversarial stress-test engine.

- Implement server-side AI route/action for structured analysis.
- Prompt/model output must return two lenses, synthesis, severity, confidence, redline, provenance.
- Add provenance validator: require contract source span; reject/fail fabricated citations; mark insufficient evidence.
- Add redaction/privacy mode before sending content to provider.
- Add loading/analyzing/error/retry states.

**Verify:**
- Live API call returns structured findings.
- Every finding has contract-grounded provenance or “Insufficient evidence” state.
- No fabricated citations pass validator.
- Disclaimer and confidence visible.

### Phase 4 — Browser Extension (WXT, MV3)
**Goal:** First-class side panel + plug-and-play representation.

- Implement side panel states: collapsed entry, scanning/analyzing, findings list, selected-clause detail with two lenses + synthesis + “Open in Veto”.
- Implement content script/overlay representation and mocked Google Docs “Review in Veto” action.
- Implement handoff to web app with context payload (privacy-safe).
- Reuse shared tokens/types/components where practical.

**Verify:**
- Extension builds and loads in browser.
- Side panel states render and are keyboard accessible.
- “Open in Veto” opens correct web app route.
- Mocked Google Docs integration is clearly represented and functional as demo flow.

### Phase 5 — Responsible AI, Privacy, and Hardening
**Goal:** Trust, safety, and production readiness.

- “Not legal advice” visible on landing, workspace, extension, export.
- No default contract storage; clear data handling notice; clear session/delete action.
- Redaction option before analysis.
- File size/type limits; sanitise parsed content; graceful parse errors.
- Error boundaries and empty/offline/unsupported states.

**Verify:**
- Privacy behaviour matches spec (ephemeral by default).
- Sensitive text not logged.
- All user-facing error states are actionable.

### Phase 6 — QA, Deployment, and Submission
**Goal:** Live, verified, submission-ready.

- Run lint, typecheck, tests, build for web and extension.
- Smoke test full demo flow: landing -> sample contract -> stress test -> redline export -> extension handoff.
- Deploy web app live (Vercel).
- Package extension build artefact.
- Prepare README, env template, demo script, screenshots, Devpost submission text.

**Verify:**
- Live URL works.
- Core flow works end-to-end with live AI.
- No unfinished features, no mock-only claims where live integration is required.

---

## 5. Quality Gates (must pass)

### Functional
- [ ] Landing 8 sections complete.
- [ ] 3 web app screens complete.
- [ ] Extension side panel full state set complete.
- [ ] Live AI stress test works.
- [ ] Real grounded provenance works.
- [ ] Redline diff/export works.
- [ ] Mocked Google Docs “Review in Veto” flow represented.

### UX/UI
- [ ] Matches FRONTEND_SPEC.md (layout, type, color, motion, z-index, responsive).
- [ ] No placeholder copy.
- [ ] No fake logos/testimonials/metrics/citations.
- [ ] Reduced-motion fallback works.
- [ ] Dark editorial aesthetic consistent across surfaces.

### Accessibility
- [ ] WCAG 2.2 AA baseline.
- [ ] Semantic landmarks/headings/labels.
- [ ] Keyboard operable, visible focus.
- [ ] Contrast passes.
- [ ] Status updates announced where appropriate.

### Responsible AI / Privacy
- [ ] “Not legal advice” visible everywhere required.
- [ ] Confidence/uncertainty shown.
- [ ] Provenance shown; no fabricated citations.
- [ ] User review/edit before export.
- [ ] No default contract storage.

### Build/Release
- [ ] Lint/typecheck/tests/build pass.
- [ ] Web deployed live.
- [ ] Extension packaged/buildable.
- [ ] README/env/demo/submission materials complete.

---

## 6. Definition of Done

Veto is done only when every requested feature is fully built, integrated live, configured, tested, and verified. The only remaining items may be user-provided secrets/credentials and final user-participated live confirmation. Anything else is unfinished.
