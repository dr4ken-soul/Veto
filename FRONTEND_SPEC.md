# FRONTEND_SPEC.md — Veto

> **Status:** Draft for user approval (spec complete; no code written yet).  
> **Scope:** Landing page + full web app + browser extension side panel (both first-class) for Veto.  
> **Evidence labels:** **User-provided** (from conversation/gates), **Decision** (locked in gate), **Assumption** (reasonable default, confirm if material), **Research-backed** (from supplied skill files/current design guidance).

---

## COMMAND: COMPLETE IMPLEMENTATION — NO UNFINISHED WORK

**Whenever the user says “build completely,” it means implement everything from beginning to end: every requested feature, function, integration, configuration, and deployment. This includes actual live integrations, not just local implementations, mockups, or partial builds.**

**Nothing should be skipped, postponed, or left unfinished. Complete the implementation, run all possible tests, verify functionality, and fix any issues found.**

**The only acceptable remaining steps are providing `.env` credentials or secrets that require user input, and final live testing or confirmation that requires user participation.**

**Never claim a task is complete while any implementation remains unfinished. If genuinely blocked by an external dependency or permission, clearly explain the blocker and what is needed.**

**Definition of done: Everything requested is fully built, integrated not just locally but live too, configured, and verified, with nothing outstanding except the explicitly permitted steps above.**

---

## 1. Spec Metadata

- **Project / feature:** Veto, adversarial contract negotiation system (landing + web app + browser extension side panel). **User-provided/Decision**
- **Spec owner / date:** Arena agent draft, 2026-11-26. **Decision**
- **Status:** Draft, ready for user review. **Decision**
- **Target output:** Responsive web (Next.js) + browser extension UI (WXT MV3). **Decision (G7)**
- **Requested scope:** `FRONTEND_SPEC.md`, `APP_BLUEPRINT.md`, `CLAUDE.md`, `BUILD_GUIDE.md` generated after gates; code only after approval. **User-provided**
- **Out of scope (for this spec pass):** Backend vendor lock-in beyond env-configured live AI; legal advice claims; fake testimonials/logos/metrics; default contract storage. **Decision**

### Evidence and assumptions

| Statement | Type | Source / link | Confidence / note |
|---|---|---|---|
| Name is Veto; single-word naming rule applies | User-provided | Conversation | Locked |
| Landing page + full web app, extension represented/both first-class | User-provided/Decision | G1/G2 | Locked |
| Editorial Dossier, dark editorial, vermilion, serif+sans+mono, coded canvas | Decision | G1/G5 | Locked |
| Adversarial Stress Test, two lenses + synthesis, side panel full states | Decision | G3/G4 | Locked |
| Live AI, real grounded provenance, strict responsible AI + privacy-first | Decision | G6 | Locked |
| Next.js App Router + React + TS + Tailwind; WXT extension; WCAG 2.2 AA; desktop-first fully responsive | Decision | G7 | Locked |
| No images attached to the conversation | Observed | Session context | Use coded/asset-brief visuals; no hardcoded logos |
| SLAY HACKS judging values originality, technical execution, impact, AI/responsible use, UX/presentation | Research-backed | https://slayy-hacks.devpost.com/ (2026-11-26) | Confirmed; overview/rules widget wording differs slightly |

---

## 2. Product and User Task

- **Product purpose:** Help users stress-test contract clauses, understand risk from opposing lenses, and produce grounded redline drafts before signing. **Decision**
- **Primary user:** Freelancers, founders/operators, small teams, NGOs, student orgs reviewing contracts without immediate legal support. **User-provided/Decision**
- **Primary task:** Upload/paste/load a contract, run adversarial stress test on clauses, review risk/provenance/redline, export a reviewed redline summary. **Decision**
- **Success outcome:** User leaves with a clear, evidence-grounded redline recommendation and understands uncertainty/next steps. **Decision**
- **Primary action:** `Start a review` (landing) / `Run stress test` (workspace). **Decision**
- **Constraints:** No legal advice; no fabricated citations; no default contract storage; live AI integration; WCAG 2.2 AA; reduced motion; no hardcoded logos. **User-provided/Decision**

### User journey / flow

```text
Landing "Start a review"
  -> Demo/sample contract or upload/paste/PDF
  -> Review workspace (2-pane)
  -> Select clause / Run stress test
  -> Two lenses + synthesis + provenance + confidence
  -> Edit/accept/reject redline
  -> Export/share summary (diff + disclaimer)
  -> Optional: Open in Veto from extension/Google Docs mock entry
                 ↘ Parse/AI/error/offline -> recovery (retry, paste text, clear session)
```

- **Preserve on refresh/return:** Current review session in ephemeral memory where possible; if refresh loses ephemeral state, show clear recovery with re-upload/sample reload. **Decision/Assumption**
- **Optional/irreversible/sensitive:** Export/copy/share is user-initiated; sending contract text to AI provider is disclosed; delete/clear session is explicit. **Decision**
- **Before action:** Show not-legal-advice framing, data handling notice before first analysis, and confidence/provenance before export. **Decision**

### Route, access, and return behavior

| Route / surface | Entry condition / role | Direct-link behavior | Back / close behavior | State preserved |
|---|---|---|---|---|
| `/` | Public landing | Loads landing; CTA enters demo/app | Normal browser back | None required |
| `/app` | Public demo entry | Loads dashboard/list; shows sample contract CTA | Back to `/` | Ephemeral recent sessions if available |
| `/app/review/[id]` | Active/loaded review session | If session missing, show “Review unavailable” recovery with sample/upload actions; no host 404 | Back to `/app` | Selected clause, panel state, edits in session |
| `/app/review/[id]/export` | Review with findings | If missing, redirect-style recovery to review or `/app` | Back to review | Selected export items |
| Extension side panel | User opens extension | Loads panel state machine | Close panel returns to browser context | Last panel state in memory only; no contract persistence by default |

---

## 3. Creative Direction

- **Chosen concept:** *Editorial Dossier under adversarial light*. Veto feels like a calm, authoritative contract review room where every risky clause can be stress-tested and marked with evidence. **Decision**
- **Why it fits:** Contract review needs trust, readability, and decisive action. Editorial Dossier gives authority; vermilion redline cues give urgency; adversarial stress test gives the product its memorable AI mechanic. **Decision**
- **Design fingerprint:** Split evidence workspace; strong serif headlines with disciplined sans UI and mono data; dark ink surfaces; vermilion redline/risk signal; coded provenance-canvas atmosphere; clause-to-redline stress-test interaction; subtle, precise motion. **Decision**
- **Trend signal:** Functional AI and information craft (used), human texture/editorial restraint (used), expressive typography (used). Avoid trend collage. **Decision, Research-backed via DESIGN_TRENDS_SKILL.md**
- **What to avoid:** Purple-on-black SaaS cliché, generic chatbot UI, fake dashboards, decorative 3D, endless gradients, stock legal photography, hardcoded logos, fabricated citations/testimonials. **Decision**
- **Distinctiveness check:** In monochrome with imagery hidden, Veto is still recognisable by its dossier split layout, clause rail, two-lens intelligence panel, and redline diff treatment. **Decision**

---

## 4. Platform and Design System

- **Platform / devices:** Responsive web app (desktop-first workspace) + browser extension side panel (Chromium MV3 via WXT). **Decision**
- **Framework:** Next.js App Router, React, TypeScript, Tailwind CSS; WXT + React + TS + Tailwind for extension. **Decision**
- **Existing tokens/components to reuse:** New project; create Veto token system as source of truth. **Decision**
- **Navigation model:** Landing top nav; app workspace header + dashboard; extension side-panel internal states; browser back supported on web routes. **Decision**
- **Platform guidance:** WCAG 2.2, WAI-ARIA patterns, browser extension UI constraints, reduced motion. **Research-backed**
- **Native conventions to preserve:** Browser back/forward, focus management, form controls, scroll behavior, extension side-panel width constraints. **Decision**
- **Cross-platform variations:** Web app is full workspace; extension is compact side panel with handoff to web app. Shared token language, different density/layout. **Decision**

### Shared overlay and motion contract

| System | Shared rule | Exceptions / ownership |
|---|---|---|
| Layer order | `z-0` canvas/background, `z-10` page content, `z-20` sticky nav, `z-30` floating workspace tools, `z-40` drawers/panels, `z-50` modal/export dialogs, `z-[60]` toast/status, `z-[70]` skip link/focus emergency | Extension side panel uses simplified local stack: `z-0 bg`, `z-10 content`, `z-20 sticky header`, `z-30 overlay state` |
| Motion tokens | `--duration-fast: 120ms`, `--duration-base: 220ms`, `--duration-slow: 420ms`, `--duration-scan: 900ms`; ease `cubic-bezier(0.2,0.8,0.2,1)`; reduced motion disables transforms/scans and uses opacity/color only | Stress Test scan may use 900ms; all other routine UI uses 120–420ms |
| State announcements | Toasts for transient success/failure; inline field/analysis errors near source; `aria-live="polite"` for analysis completion, `role="status"` for loading; `aria-live="assertive"` only for blocking errors | Export completion uses polite status + visible confirmation |

### Design tokens

| Token role | Value / token name | Notes |
|---|---|---|
| Background / surface | `--bg: #0B0D10`, `--bg-elevated: #12161C`, `--bg-panel: #171C23`, `--bg-soft: #1D2430` | Dark editorial ink surfaces |
| Text / contrast | `--text: #F3F1EC`, `--text-muted: #B8B2A8`, `--text-dim: #8A857D` | Warm light text on dark; AA contrast checked in implementation |
| Primary / action / risk | `--accent: #D94A3A`, `--accent-hover: #E35B4C`, `--accent-soft: rgba(217,74,58,0.14)` | Vermilion for redline/risk/primary action |
| Secondary/status | `--success: #7FB58A`, `--warning: #D9A441`, `--info: #8FB7C9`, `--border: rgba(243,241,236,0.12)` | Status colors never sole meaning carrier |
| Display typography | `--font-display: "Newsreader", "Iowan Old Style", Georgia, serif` | Editorial authority |
| Body/UI typography | `--font-sans: "Instrument Sans", "Avenir Next", "Segoe UI", sans-serif` | Readable UI |
| Data/mono typography | `--font-mono: "IBM Plex Mono", "SFMono-Regular", ui-monospace, monospace` | Provenance, clause IDs, confidence, offsets |
| Spacing / grid | 4px base; section py 96/72/56; container `max-w-[1280px]` landing, `max-w-[1600px]` app | Dense but controlled |
| Radius / shape | `--radius-sm: 6px`, `--radius-md: 10px`, `--radius-lg: 16px`, `--radius-pill: 999px` | Crisp editorial, not bubbly |
| Elevation / border | `border border-[var(--border)]`; shadow `0 8px 32px rgba(0,0,0,0.35)` used sparingly | Prefer borders and tonal contrast |

---

## 5. Information Architecture and Screens

### Page map

```text
Veto
├── / (Landing)
├── /app (Reviews dashboard/list)
├── /app/review/[id] (Review workspace)
├── /app/review/[id]/export (Export/share summary)
└── Extension side panel
    ├── Collapsed entry
    ├── Scanning/analyzing
    ├── Findings list
    └── Selected clause detail (two lenses + synthesis + Open in Veto)
```

### Screen inventory

| Screen / section | User purpose | Primary action | Key content / state | Recipe / custom composition |
|---|---|---|---|---|
| Landing hero | Understand Veto and start demo | Start a review | Coded canvas, headline, CTA, product proof panel | Hero adaptation (scene-setting/editorial statement hybrid) |
| Landing problem | Feel contract risk | Scroll/read | Tension statement, risk consequences | Editorial statement |
| Landing mechanism | Understand Adversarial Stress Test | See flow | 3-step stress-test sequence | Feature sequence / before-process-outcome adaptation |
| Landing workspace preview | See real product UI | Try demo | 2-pane mock/prototype UI preview with labeled sample data | Product artifact and proof |
| Landing extension proof | Understand plug-and-play | Open in Veto concept | Browser side panel mock + Google Docs mock entry | Browse/detail + product proof adaptation |
| Landing redline diff/export proof | See actionable output | View sample diff | Original/proposed diff, provenance, export CTA | Custom proof panel |
| Landing trust/responsible AI | Trust the system | Read safeguards | Not legal advice, provenance, privacy, human review | Proof wall / capability map adaptation |
| Landing final CTA/footer | Convert | Start a review | CTA, links, disclaimer | Closing action |
| `/app` dashboard | Start or resume review | New review / open sample | Sample contract, upload/paste, recent sessions | Task workbench/list hybrid |
| `/app/review/[id]` workspace | Analyse and redline contract | Run stress test | Document pane, intelligence pane, provenance, diff draft | 2-pane workbench / browse-detail adaptation |
| `/app/review/[id]/export` | Review and export redlines | Export/copy summary | Diff, selected findings, disclaimer, provenance summary | Review/export summary |
| Extension side panel | Quick in-browser review | Open in Veto / inspect clause | Full state set, compact two-lens detail | Mobile/bottom-task-surface density adapted to side panel |

---

## 6. Page and Screen Specifications

### Global implementation notes (apply to all web screens)

- **Container:** `mx-auto w-full max-w-[1280px] px-6 md:px-8 lg:px-10` for landing; `mx-auto w-full max-w-[1600px] px-4 md:px-6 xl:px-8` for app.
- **Section rhythm:** landing sections `py-20 md:py-24 lg:py-28`; dense sections may use `py-16 md:py-20`.
- **Border system:** `border border-white/10`; hover `hover:border-[rgba(217,74,58,0.45)]`.
- **Focus:** `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]`.
- **Primary button:** `inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[#140A09] transition duration-[220ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-45`.
- **Secondary button:** `inline-flex items-center justify-center rounded-full border border-white/15 bg-transparent px-6 py-3 text-sm font-medium text-[var(--text)] transition duration-[220ms] hover:border-[rgba(217,74,58,0.5)] hover:text-[var(--text)]`.
- **Card:** `rounded-2xl border border-white/10 bg-[var(--bg-panel)]/90 backdrop-blur-sm`.

### 6.1 Landing — Global Nav

- **Purpose:** Orient user and provide persistent conversion. **Decision**
- **Lead/focal point:** Veto wordmark left, `Start a review` CTA right. **Decision**
- **Composition:** Sticky top bar, transparent-to-solid on scroll. `fixed top-0 inset-x-0 z-20 px-6 md:px-8 lg:px-10`. Inner: `mx-auto max-w-[1280px] h-16 md:h-20 flex items-center justify-between border-b border-white/0 transition-all duration-[220ms]`. Scrolled state: `bg-[#0B0D10]/80 backdrop-blur-md border-white/10`. **Decision**
- **Navigation:** Anchors `#mechanism`, `#workspace`, `#extension`, `#trust`; CTA routes to `/app?demo=sample`. **Decision**
- **Primary action:** `Start a review`. **Decision**

| Element / component | Semantic structure and exact copy | Exact classes or concrete style values | Visual states and behavior | Responsive overrides |
|---|---|---|---|---|
| Wordmark | `<a href="/">Veto</a>`; no logo symbol | `font-[var(--font-serif)] text-2xl md:text-[28px] tracking-[-0.02em] text-[var(--text)]` | Hover `text-white`; focus ring | Same |
| Nav links | `Mechanism`, `Workspace`, `Extension`, `Trust` | `hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text-muted)]` links `hover:text-[var(--text)] transition-colors duration-[180ms]` | Active anchor gets `text-[var(--text)]` + `after:h-px after:w-full after:bg-[var(--accent)]` | Mobile: hidden into menu button |
| Mobile menu button | `Open menu` / `Close menu` | `md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[var(--text)]` | Opens dialog/sheet; `aria-expanded`, `aria-controls` | Visible < md |
| Primary CTA | `Start a review` | Primary button classes, `h-11 px-5 text-sm` | Hover lift none; color shift only | Full width inside mobile menu |

### 6.2 Landing Section 1 — Hero (coded canvas)

- **Purpose:** Explain Veto and get users into demo. **Decision**
- **Entry:** Top of `/`. **Decision**
- **Lead:** Headline “Stress-test every clause before you sign.” **Decision**
- **Reading order:** Eyebrow -> headline -> subhead -> CTA cluster -> trust microcopy -> proof panel. **Decision**
- **Composition:** `relative min-h-[92svh] overflow-hidden pt-28 md:pt-32 pb-16 md:pb-20`. Grid: `grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center`. Left copy `lg:col-span-6`; right proof panel `lg:col-span-6`. **Decision**
- **Primary action:** `Start a review` to `/app?demo=sample`. Secondary: `See how it works` scrolls to `#mechanism`. **Decision**
- **z-index:** canvas `z-0`, gradient overlay `z-[1]`, content `z-10`. **Decision**

#### Content and data

- **Exact required copy:**
  - Eyebrow: `ADVERSARIAL CONTRACT REVIEW`
  - Headline: `Stress-test every clause before you sign.`
  - Subhead: `Veto challenges contract language from two lenses, surfaces grounded risk with provenance, and drafts redlines you can review before export.`
  - Primary CTA: `Start a review`
  - Secondary CTA: `See how it works`
  - Microcopy: `Not legal advice. You review every redline before export.`
- **Dynamic content:** None required; proof panel may animate sample clause. **Decision**
- **No fake evidence:** Proof panel labeled `Sample contract preview`. **Decision**

#### Element-level implementation recipe

| Element / component | Semantic structure and exact copy | Exact classes or concrete style values | Visual states and behavior | Responsive overrides |
|---|---|---|---|---|
| Canvas background | `<canvas aria-hidden="true">` + static fallback div | `absolute inset-0 z-0 h-full w-full` canvas; fallback `bg-[radial-gradient(ellipse_at_top,rgba(217,74,58,0.12),transparent_55%),linear-gradient(180deg,#0B0D10_0%,#10151C_100%)]` | Canvas draws subtle vermilion provenance lines/nodes at low opacity; paused on `prefers-reduced-motion` or `visibilitychange` hidden | Particle/node count reduced <768px |
| Overlay | decorative | `absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(11,13,16,0.92)_0%,rgba(11,13,16,0.72)_45%,rgba(11,13,16,0.88)_100%)]` | Ensures text contrast | On mobile `bg-[linear-gradient(180deg,rgba(11,13,16,0.88)_0%,rgba(11,13,16,0.94)_100%)]` |
| Eyebrow | `ADVERSARIAL CONTRACT REVIEW` | `font-[var(--font-mono)] text-[11px] md:text-xs tracking-[0.24em] uppercase text-[var(--accent)]` | Entrance fade/blur | Same |
| Headline | `Stress-test every clause before you sign.` | `mt-5 max-w-[12ch] font-[var(--font-serif)] text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.03em] text-[var(--text)]` | Entrance `opacity 0,y 20,blur 10px -> 0,0,0` 800ms ease-out | `max-w-[14ch]` below lg |
| Subhead | as above | `mt-6 max-w-[62ch] font-[var(--font-sans)] text-base md:text-lg leading-relaxed text-[var(--text-muted)]` | Delay 120ms | Same |
| CTA cluster | two actions | `mt-8 flex flex-col sm:flex-row gap-4 sm:items-center` | Primary hover color; secondary border | Stacked on mobile |
| Microcopy | disclaimer | `mt-4 text-xs md:text-sm text-[var(--text-dim)] font-[var(--font-sans)]` | Static | Same |
| Proof panel | Sample workspace preview card | `relative rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(23,28,35,0.96),rgba(18,22,28,0.92))] p-4 md:p-6 shadow-[0_20px_80px_rgba(0,0,0,0.45)]` | Contains mini document + intelligence panel; subtle hover border accent | Moves below copy on mobile |
| Panel header | `Sample contract preview` + `Live stress test` badge | header `flex items-center justify-between border-b border-white/10 pb-4`; badge `rounded-full border border-[rgba(217,74,58,0.35)] bg-[rgba(217,74,58,0.12)] px-3 py-1 font-[var(--font-mono)] text-[10px] tracking-[0.12em] uppercase text-[#F0A39A]` | Badge static; no pulse in reduced motion | Wrap on small screens |

#### Assets and image brief

| Asset | Role | Subject and composition | Safe area / crop | Source, license, fallback |
|---|---|---|---|---|
| Veto provenance canvas | Background | Dark field with sparse vermilion nodes/lines suggesting clause connections and provenance traces; no text, no logos | Keep left 55% lower-contrast for headline on desktop; center-safe on mobile | Coded in-app (Canvas/WebGL). Fallback: static radial gradient |

### 6.3 Landing Section 2 — Tension/Problem

- **Purpose:** Frame the real-world pain of signing unseen risk. **Decision**
- **Recipe adaptation:** Editorial statement + evidence row. **Decision**
- **Layout:** `py-20 md:py-24 border-y border-white/8 bg-[var(--bg)]`. Grid `lg:grid-cols-12 gap-8`. Statement `lg:col-span-7`, evidence cards `lg:col-span-5`. **Decision**

| Element / component | Semantic structure and exact copy | Exact classes or concrete style values | Visual states and behavior | Responsive overrides |
|---|---|---|---|---|
| Eyebrow | `THE COST OF MISSING A CLAUSE` | mono eyebrow class, accent color | Fade in | Same |
| Statement | `Most contract tools summarise. They do not challenge what the other side gains.` | `mt-4 font-[var(--font-serif)] text-3xl md:text-5xl leading-[1.05] tracking-[-0.02em] text-[var(--text)] max-w-[18ch]` | Word/line reveal on enter | Smaller max width |
| Evidence cards | 3 cards: `Hidden liability`, `Unclear obligations`, `Weak leverage` with short descriptions | stack `space-y-4`; card `p-5 rounded-xl border border-white/10 bg-[var(--bg-elevated)]`; title `text-sm font-semibold text-[var(--text)]`; body `mt-2 text-sm leading-relaxed text-[var(--text-muted)]` | Hover border accent | Single column below lg |

### 6.4 Landing Section 3 — Adversarial Stress Test Mechanism

- **Purpose:** Explain signature system clearly. **Decision**
- **Composition:** `id="mechanism"`, 3-step horizontal sequence on desktop, vertical on mobile. **Decision**

| Element / component | Semantic structure and exact copy | Exact classes or concrete style values | Visual states and behavior | Responsive overrides |
|---|---|---|---|---|
| Section heading | `Run an adversarial stress test` / `Three passes. One defensible redline.` | heading `font-[var(--font-serif)] text-3xl md:text-5xl tracking-[-0.02em]`; sub `mt-4 max-w-[64ch] text-base md:text-lg text-[var(--text-muted)]` | Standard entrance | Centered on mobile optional; left aligned default |
| Step cards | 1 `Trace the clause`, 2 `Argue both lenses`, 3 `Draft the redline` | `grid grid-cols-1 md:grid-cols-3 gap-5 mt-12`; card `p-6 md:p-7 rounded-2xl border border-white/10 bg-[var(--bg-panel)]`; step number `font-[var(--font-mono)] text-xs text-[var(--accent)] tracking-[0.18em]` | On hover, subtle top border glow `shadow-[inset_0_1px_0_rgba(217,74,58,0.45)]` | Stacked |
| Connector line | decorative | `hidden md:block absolute ... h-px bg-white/10` | Static | Hidden mobile |

### 6.5 Landing Section 4 — Live Workspace Preview

- **Purpose:** Show the real product interaction before signup. **Decision**
- **Composition:** Large product artifact panel. `id="workspace"`. `grid lg:grid-cols-12 gap-8`. Left text `lg:col-span-4`, right workspace mock `lg:col-span-8`. **Decision**
- **Primary action:** `Try the sample review`. **Decision**

| Element / component | Semantic structure and exact copy | Exact classes or concrete style values | Visual states and behavior | Responsive overrides |
|---|---|---|---|---|
| Preview frame | Browser/app frame labeled `Veto workspace, sample review` | `rounded-3xl border border-white/10 bg-[#0E1218] overflow-hidden shadow-[0_24px_90px_rgba(0,0,0,0.5)]` | On enter, slight y/opacity reveal | Full width below lg |
| Document pane mock | Sample clause with highlighted risk | `grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr] min-h-[420px]` left `p-5 md:p-6 border-r border-white/10` | Selected clause has `bg-[rgba(217,74,58,0.08)] border-l-2 border-[var(--accent)]` | Stacks on <xl |
| Intelligence pane mock | `Your position`, `Counterparty lens`, `Synthesis`, confidence, provenance | right pane `p-5 md:p-6 bg-[var(--bg-panel)]`; section labels `font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]` | Stress-test progress bar animates 900ms once in view; reduced motion shows final state | Below document pane |
| Provenance chips | `Clause 4.2`, `Source span`, `Confidence 0.86` | `inline-flex items-center rounded-full border border-white/12 px-2.5 py-1 text-[11px] font-[var(--font-mono)] text-[var(--text-muted)]` | Hover highlights source | Wrap |

### 6.6 Landing Section 5 — Extension / Plug-and-Play Proof

- **Purpose:** Prove Veto works where users already review contracts. **Decision**
- **Composition:** `id="extension"`. Two-column proof: left Google Docs mock entry, right extension side panel mock. **Decision**

| Element / component | Semantic structure and exact copy | Exact classes or concrete style values | Visual states and behavior | Responsive overrides |
|---|---|---|---|---|
| Google Docs mock | Labeled `Mocked Google Docs integration` with `Review in Veto` button | `rounded-2xl border border-white/10 bg-[var(--bg-elevated)] p-5`; mock toolbar `flex items-center gap-3 border-b border-white/10 pb-4`; button `rounded-md bg-[var(--accent)] px-3 py-2 text-xs font-medium text-[#140A09]` | Clicking in demo opens side-panel preview state or routes to `/app?demo=sample&source=gdocs` | Stacks above side panel |
| Side panel mock | Full-state preview: findings list + selected clause detail | `w-full max-w-[420px] ml-auto rounded-2xl border border-white/10 bg-[#121720] overflow-hidden` header `p-4 border-b border-white/10` | State tabs/buttons show Entry/Scanning/Findings/Detail; animated transitions 220ms | Full width on mobile |
| Open in Veto action | `Open in Veto` | secondary button small `px-4 py-2 text-xs` | Routes to web workspace | Same |

### 6.7 Landing Section 6 — Redline Diff/Export Proof

- **Purpose:** Show actionable output and must-have redline diff/export. **Decision**
- **Composition:** Two-column diff card + export summary. **Decision**

| Element / component | Semantic structure and exact copy | Exact classes or concrete style values | Visual states and behavior | Responsive overrides |
|---|---|---|---|---|
| Diff panel | `Original` vs `Proposed redline` | `grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-white/10`; original `bg-[#151A21] p-5`; proposed `bg-[#141B17] p-5` | Deletions `bg-[rgba(217,74,58,0.16)] text-[#FFD3CE] line-through`; additions `bg-[rgba(127,181,138,0.16)] text-[#DCEFE0]` | Stacked |
| Export card | `Export reviewed redlines` with checklist | `mt-6 rounded-2xl border border-white/10 bg-[var(--bg-panel)] p-6` | Checklist items have check icons; CTA `Copy summary` / `Export` | Same |
| Disclaimer | `Not legal advice. Review all changes before sharing or signing.` | `mt-4 text-xs text-[var(--text-dim)]` | Always visible | Same |

### 6.8 Landing Section 7 — Trust / Responsible AI

- **Purpose:** Make trust posture visible. **Decision**
- **Composition:** Four proof cards + privacy note. `id="trust"`. **Decision**

| Element / component | Semantic structure and exact copy | Exact classes or concrete style values | Visual states and behavior | Responsive overrides |
|---|---|---|---|---|
| Trust cards | `Grounded provenance`, `Confidence visible`, `Human review before export`, `Privacy-first by default` | `grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-10`; card `p-6 rounded-2xl border border-white/10 bg-[var(--bg-elevated)]` | Hover border accent | 1/2/4 cols |
| Data handling note | `Contracts are not stored by default. You can clear session data at any time.` | `mt-8 rounded-xl border border-[rgba(217,74,58,0.25)] bg-[rgba(217,74,58,0.08)] p-4 text-sm text-[var(--text-muted)]` | Static, high visibility | Same |

### 6.9 Landing Section 8 — Final CTA + Footer

- **Purpose:** Convert and close with credibility. **Decision**

| Element / component | Semantic structure and exact copy | Exact classes or concrete style values | Visual states and behavior | Responsive overrides |
|---|---|---|---|---|
| Final CTA heading | `Review the clause before it becomes your problem.` | `font-[var(--font-serif)] text-4xl md:text-6xl tracking-[-0.02em] max-w-[14ch]` | Entrance reveal | Smaller size |
| CTA | `Start a review` | primary button large `px-8 py-4 text-base` | Same as primary | Full width mobile |
| Footer | `Veto`, links, disclaimer, copyright | `mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row gap-6 md:items-center md:justify-between text-sm text-[var(--text-dim)]` | Links hover text-white | Stacked |

---

### 6.10 Web App `/app` — Reviews Dashboard

- **Purpose:** Start a new review or open a sample/ephemeral recent session. **Decision**
- **Lead:** “Start a review” card. **Decision**
- **Composition:** App header + two-column content: left new review/upload, right recent/sample reviews. **Decision**

| Element / component | Semantic structure and exact copy | Exact classes or concrete style values | Visual states and behavior | Responsive overrides |
|---|---|---|---|---|
| App header | Wordmark, `Dashboard`, `Privacy` indicator, `New review` button | `sticky top-0 z-20 border-b border-white/10 bg-[#0B0D10]/85 backdrop-blur-md`; inner `h-16 flex items-center justify-between px-4 md:px-6` | Sticky | Compact on mobile |
| New review card | `Start a review` + upload/paste/sample actions | `rounded-2xl border border-white/10 bg-[var(--bg-panel)] p-6 md:p-8` | Drag-drop zone has hover/focus/dragover states `border-[rgba(217,74,58,0.5)] bg-[rgba(217,74,58,0.06)]` | Stacked above list |
| Upload dropzone | `Drop a contract here` / `PDF, DOCX, or TXT up to 10 MB` | `mt-6 rounded-xl border border-dashed border-white/20 p-8 text-center`; button `Choose file` secondary | Error inline below; accepts keyboard | Padding reduced mobile |
| Paste area | `Paste contract text` textarea | `mt-4 w-full min-h-[160px] rounded-xl border border-white/10 bg-[#0F141B] p-4 text-sm text-[var(--text)] placeholder:text-[var(--text-dim)]` | Validation on empty submit | Same |
| Sample contract button | `Load sample contract` | primary or secondary depending layout; recommended secondary with accent icon | Loads bundled sample and routes to workspace | Full width mobile |
| Recent sessions | `Recent reviews` list or empty state | `rounded-2xl border border-white/10 bg-[var(--bg-elevated)] p-6`; empty `No saved reviews. Sessions are ephemeral by default.` | Click row opens review | Below new review on mobile |

### 6.11 Web App `/app/review/[id]` — Review Workspace

- **Purpose:** Core adversarial review. **Decision**
- **Composition:** 2-pane desktop: Document left `minmax(0,1.2fr)`, Intelligence right `minmax(0,0.8fr)`. Header above with review name, status, `Run stress test`, `Export`. **Decision**
- **Primary action:** `Run stress test` on selected clause or all visible clauses. **Decision**

| Element / component | Semantic structure and exact copy | Exact classes or concrete style values | Visual states and behavior | Responsive overrides |
|---|---|---|---|---|
| Workspace header | document name, `Sample NDA`, status pill, actions | `sticky top-0 z-20 border-b border-white/10 bg-[#0B0D10]/90 backdrop-blur-md px-4 md:px-6 py-3 flex flex-wrap gap-3 items-center justify-between` | Status pill changes idle/analyzing/complete/error | Actions wrap below title on mobile |
| Document pane | clause list/document with selectable clause blocks | `rounded-2xl border border-white/10 bg-[var(--bg-elevated)] overflow-hidden`; clause block `p-4 md:p-5 border-b border-white/8 cursor-pointer hover:bg-white/[0.02]` | Selected `bg-[rgba(217,74,58,0.08)] border-l-2 border-l-[var(--accent)]`; risk dot by severity | Full width above intelligence pane <xl |
| Intelligence panel | `Adversarial Stress Test` panel | `rounded-2xl border border-white/10 bg-[var(--bg-panel)] overflow-hidden xl:sticky xl:top-[88px]` | Loading skeleton/shimmer; final content fade in | Below document; not sticky on mobile |
| Two lenses | `Your position`, `Counterparty lens` cards | `grid gap-4`; card `rounded-xl border border-white/10 bg-[#10161E] p-4`; label mono uppercase | On analyze, cards resolve sequentially 120ms stagger | Same |
| Synthesis block | `Synthesis` recommendation | `rounded-xl border border-[rgba(217,74,58,0.28)] bg-[rgba(217,74,58,0.08)] p-4` | Appears after lenses | Same |
| Provenance | source spans and references | `mt-4 space-y-2`; source item button `w-full text-left rounded-lg border border-white/10 p-3 hover:border-white/20` | Click highlights clause span in document | Same |
| Redline draft | original/proposed editable fields | `grid gap-3`; textarea/input `bg-[#0F141B] border border-white/10 rounded-lg p-3 text-sm` | User edits mark `Edited` badge | Same |
| Confidence/risk | `Confidence 0.86`, `High risk`, `Requires human review` | mono chips; high risk uses accent soft background | Never color-only; include text labels | Wrap |

#### Workspace states

| State | UI behavior |
|---|---|
| Idle/no clause selected | Intelligence panel shows “Select a clause to run a stress test.” |
| Parsing/uploading | Skeleton document blocks, progress/status text |
| Analyzing | Scan line/provenance trace animation (reduced-motion: static “Analyzing clause…” status), button disabled |
| Complete | Two lenses + synthesis + provenance + redline draft |
| Insufficient evidence | Show warning card, lower confidence, no fabricated citation |
| Error/offline | Inline error with `Retry analysis` and `Clear session` options |

### 6.12 Web App `/app/review/[id]/export` — Redline Diff/Export

- **Purpose:** Final review gate before export. **Decision**
- **Composition:** Summary header, selected findings list, diff viewer, export actions. **Decision**

| Element / component | Semantic structure and exact copy | Exact classes or concrete style values | Visual states and behavior | Responsive overrides |
|---|---|---|---|---|
| Export header | `Review redlines before export` | serif `text-3xl md:text-4xl`; subtext muted | Static | Same |
| Diff viewer | Original/proposed per clause | `rounded-2xl border border-white/10 overflow-hidden`; rows `grid md:grid-cols-2`; del/add styles as section 6.7 | Accept/reject toggles per finding | Stacked |
| Export actions | `Copy summary`, `Export markdown`, `Export PDF` (if implemented) | primary/secondary buttons; disabled until at least one accepted or user confirms export all reviewed | Loading/success/error states | Full width mobile |
| Disclaimer | `Not legal advice. You are responsible for reviewing changes before sharing or signing.` | prominent warning box `border border-[rgba(217,74,58,0.35)] bg-[rgba(217,74,58,0.08)] p-4 rounded-xl text-sm` | Always visible above export buttons | Same |

### 6.13 Extension Side Panel — Full State Set

- **Purpose:** In-browser quick analysis and handoff. **Decision**
- **Layout:** `w-full min-h-screen bg-[#0F141B] text-[var(--text)] flex flex-col`. Header sticky. Content scrollable. Footer action area sticky bottom when needed. **Decision**

| State | Structure/copy | Exact classes / behavior |
|---|---|---|
| Collapsed entry | `Veto` wordmark, `Scan this contract`, `Open in Veto` | Header `px-4 py-3 border-b border-white/10`; primary small button; compact card `m-4 p-4 rounded-xl border border-white/10` |
| Scanning/analyzing | `Scanning clauses`, progress/status, cancel | Progress bar `h-1.5 rounded-full bg-white/10` fill `bg-[var(--accent)] transition-[width] duration-[220ms]`; reduced motion no shimmer |
| Findings list | Clause findings with severity/confidence | List items `p-3 rounded-lg border border-white/10 hover:bg-white/[0.03]`; severity chip mono |
| Selected clause detail | `Your position`, `Counterparty lens`, `Synthesis`, provenance, `Open in Veto` | Two compact lens cards, synthesis accent box, source buttons; `Open in Veto` primary full width bottom |
| Error/unsupported | `Unable to scan this page` + recovery | Inline error card, `Try again`, `Open in Veto` |

**Extension-specific constraints:** Minimum touch/click target 36px in panel where space allows; no tiny icon-only controls without labels/aria.

---

## 7. Interactions and State Behavior

### Interaction table

| Element | Input / trigger | State change | Feedback / timing | Reverse or recovery | Keyboard / alternate input |
|---|---|---|---|---|---|
| `Start a review` CTA | Click/tap | Routes to `/app?demo=sample` or demo loader | 120ms color transition; route loading skeleton | Browser back | Button/link, Enter/Space |
| Load sample contract | Click | Parses bundled sample, creates session | Skeleton 200–400ms then workspace | Clear session | Button |
| Upload file | Select/drop | Validates type/size, parses | Progress/status; error inline | Remove file/retry/paste text | File input label + keyboard |
| Clause selection | Click/keyboard | Updates selected clause, intelligence panel, provenance highlight | 220ms highlight transition | Select another clause | Arrow keys/Tab + Enter |
| Run stress test | Click | Sends clause/context to live AI | Scanning state 900ms min visual + real progress; polite status on complete | Retry/cancel | Button |
| Provenance click | Click | Highlights source span in document | 180ms background flash (reduced motion: static outline) | Click off/select another | Button/list item |
| Edit redline | Type | Updates draft state, marks edited | Immediate text update; “Edited” badge | Revert to suggestion | Standard textarea |
| Export | Click | Generates export payload | Loading then success toast/status | Back to review | Button |
| Extension Open in Veto | Click | Opens web app with handoff context | New tab/focus change | Return to browser page | Button |

### State inventory

| Component / flow | Initial | Loading | Empty | Success | Error / offline | Disabled / permission | Other |
|---|---|---|---|---|---|---|---|
| Dashboard upload | Dropzone visible | Parsing progress | No recent reviews | Session created | Invalid file/parse fail | Unsupported type/too large | Dragover |
| Workspace analysis | Select clause prompt | Scanning/analyzing skeleton | No findings yet | Two lenses + synthesis | AI/network error | Missing API key/config (dev/admin message) | Insufficient evidence |
| Provenance | Hidden/idle | Resolving | No external refs | Source spans shown | Citation validation failed | N/A | Requires human review |
| Export | No selection | Generating | No accepted findings | Export ready | Export failed | Export disabled until reviewed | Copied |
| Extension | Entry | Scanning | No clauses found | Findings shown | Unsupported page/scan fail | Permission not granted | Handoff |

### Motion and transitions

| Motion | Purpose and trigger | Exact start → end / path | Duration, delay, easing/spring, replay | Reduced-motion, interruption, pause, cleanup / fallback |
|---|---|---|---|---|
| Standard entrance | Section reveal on scroll | `opacity:0; transform:translateY(20px); filter:blur(10px)` -> `opacity:1; translateY(0); blur(0)` | 800ms, ease-out, stagger 120ms, once:false/viewport 0.3 as needed | Reduced motion: opacity only 200ms |
| Hero canvas drift | Atmospheric provenance field | Nodes/lines drift 2–6px over 8–14s loop; opacity 0.15–0.35 | Continuous RAF loop; paused hidden | Reduced motion: static render; cleanup cancelAnimationFrame |
| Stress-test scan | Show analysis in progress | Scan bar moves top->bottom across selected clause `translateY(-100%) -> translateY(100%)`; panel skeleton pulses | 900ms scan, 220ms resolves; repeats while loading | Reduced motion: no scan bar; static “Analyzing clause…” status |
| Lens resolve | Sequence understanding | Lens cards `opacity 0,y 8 -> 1,0` stagger 120ms; synthesis 180ms after | 220ms each, cubic-bezier(0.2,0.8,0.2,1) | Reduced motion: instant appear |
| Provenance highlight | Connect evidence to source | Source span bg `transparent -> rgba(217,74,58,0.16) -> transparent` | 600ms total | Reduced motion: static outline persists until selection changes |

---

## 8. Responsive and Adaptive Behavior

| Context / exact breakpoint or content condition | Layout change with concrete values | Navigation/input change | What must remain visible |
|---|---|---|---|
| Small phone `<640px` | Single column; hero `pt-24`, headline `text-4xl/5xl`; workspace panes stack; export diff stacks | Mobile nav sheet; full-width buttons; dropzone simplified | CTA, disclaimer, clause selection, export action |
| Large phone `640–767px` | 1-col with larger spacing; proof panels full width | Same as mobile | Same |
| Tablet `768–1023px` | Landing 2-col where possible; workspace may stack or use 2-col with reduced padding | Nav visible or condensed | Document + intelligence access |
| Desktop `1024–1279px` | Landing 12-col; workspace 2-pane begins at `xl` preferred, `lg` acceptable if readable | Full nav | Two lenses, provenance, redline |
| Large desktop `>=1280px` | Workspace `grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]`; intelligence sticky | Keyboard shortcuts optional | Full dossier workspace |
| Short landscape / large text / translation | Allow wrapping; no fixed heights for text containers; sticky panels become static below `xl` | Scroll remains normal | Primary action and disclaimer never clipped |

---

## 9. Accessibility and Usability Requirements

- **Semantic roles / labels:** Landmarks (`header`, `main`, `nav`, `footer`), headings in order, buttons for actions, links for navigation, `label` for inputs. **Decision**
- **Keyboard and focus order:** All controls reachable; visible focus ring; modal/export/dialog focus trap; Esc closes menus/dialogs. **Decision**
- **Screen reader status announcements:** `aria-live="polite"` for analysis complete/export success; assertive only for blocking errors. **Decision**
- **Contrast:** WCAG 2.2 AA minimum for text/UI; verify accent on dark backgrounds and diff colors. **Decision**
- **Touch target and spacing:** Minimum 24x24, target 44x44 for primary controls where possible. **Decision**
- **Reduced motion:** Disable canvas drift, scan sweep, large transforms; preserve instant state changes. **Decision**
- **Error explanation and recovery:** Specific messages (file type/size/parse/AI/network) with retry/reupload/clear actions. **Decision**
- **Platform accessibility behavior:** Extension side panel supports keyboard and screen readers; no gesture-only actions. **Decision**

---

## 10. Technical Approach and Tools

- **Existing stack / architecture:** New build. Next.js App Router + React + TS + Tailwind; WXT MV3 extension; shared package for tokens/types/schemas. **Decision**
- **Components to reuse:** Headless/accessible primitives as needed (Radix/shadcn patterns) only if inspected and adapted; no blanket install. **Assumption/Decision**
- **New dependency or registry component:** `motion` for animation, `pdf`/`docx` parsing libs, diff library, AI SDK/provider client; verify current versions/licenses before install. **Assumption**
- **MCP/CLI/service:** None required to write spec. Browser testing tools optional during build. **Decision**
- **Image/video/3D/rendering approach:** Coded canvas background (Canvas 2D preferred for lightweight; WebGL optional if justified). Static gradient fallback. **Decision**
- **Loading, fallback, cleanup, error handling:** RAF cleanup, abort controllers for AI requests, parse validation, error boundaries. **Decision**
- **Performance considerations:** Lazy-load heavy workspace/export code; limit canvas nodes on mobile; avoid layout-thrashing animations. **Decision**
- **Secrets or user data:** API keys in env vars; no default contract storage; no raw contract logging. **Decision**

---

## 11. Acceptance Criteria

- [ ] Landing page renders all 8 locked sections with final copy and no placeholders.
- [ ] `Start a review` loads demo/sample contract flow in web app.
- [ ] User can upload/paste/load sample contract; invalid files show actionable errors.
- [ ] Review workspace shows 2-pane Document + Intelligence layout with clause selection sync.
- [ ] Running stress test produces two lenses + synthesis + severity + confidence + provenance.
- [ ] Provenance highlights source span in document; no fabricated citations are shown.
- [ ] Redline diff/export view allows review/edit and user-initiated export/copy.
- [ ] Extension side panel implements all required states and `Open in Veto` handoff.
- [ ] Mocked Google Docs “Review in Veto” integration is represented in UI/flow.
- [ ] “Not legal advice” and privacy/data handling disclosures appear on landing, workspace, extension, and export.
- [ ] No default contract storage; clear session/delete action available.
- [ ] WCAG 2.2 AA baseline: keyboard, focus, labels, contrast, status announcements, reduced motion.
- [ ] Responsive layouts work at 360px, 768px, 1024px, 1440px without horizontal overflow.
- [ ] Coded canvas has static/reduced-motion fallback and does not block interaction.
- [ ] No fake logos, testimonials, metrics, or legal citations.

---

## 12. Handoff Notes

- **Open questions requiring user input:** None blocking spec; optional confirmation if you want the 9th landing section. **Decision**
- **Assumptions to confirm later:** Exact AI provider/model, export formats (Markdown/PDF/DOCX), and whether recent sessions persist in ephemeral memory only or opt-in local storage. **Assumption**
- **Reference links and research date:** SLAY HACKS Devpost pages reviewed 2026-11-26; skill files read from `/home/user/uploads/`. **Research-backed/Observed**
- **Known risks:** Live AI latency/cost, parsing quality, citation validation, extension permissions/runtime constraints. **Decision**
- **Implementation order:** Foundation/tokens -> landing -> dashboard/workspace -> AI/provenance -> export -> extension -> QA/deploy. **Decision**

---

## 13. Spec Completeness Check

- [x] Every requested route/screen/surface is represented (landing 8 sections, 3 web app screens, extension full states).
- [x] Primary actions have trigger, outcome, feedback, and recovery paths.
- [x] Data sources, AI behavior, provenance validation, and privacy constraints are explicit.
- [x] User-facing copy is specific and mostly final; unknown business facts marked as assumptions.
- [x] Custom visual/interaction systems (canvas, stress test scan, provenance highlight) specify behavior, fallback, and lifecycle expectations.
- [x] Visually important components include exact Tailwind classes/concrete values or reusable recipes.
- [x] Motion includes start/end, duration/easing/stagger/replay, and reduced-motion fallback.
- [x] Responsive behavior is concrete across key breakpoints/contexts.
- [x] Assets are defined by role; no fake product evidence; logo requires user approval.
- [x] Spec distinguishes user requirements, decisions, assumptions, and research-backed notes.
- [x] No code written; deliverables generated for review before implementation.
- [x] IDs/counts/routes/gate decisions are internally consistent.
- [x] Selection/provenance surfaces derive from selected clause/review state.
- [x] Completed spec saved as `FRONTEND_SPEC.md` in project output folder, leaving template unchanged.
