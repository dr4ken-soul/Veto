# Veto — App Blueprint

## COMMAND: COMPLETE IMPLEMENTATION — NO UNFINISHED WORK

**Whenever the user says “build completely,” it means implement everything from beginning to end: every requested feature, function, integration, configuration, and deployment. This includes actual live integrations, not just local implementations, mockups, or partial builds.**

**Nothing should be skipped, postponed, or left unfinished. Complete the implementation, run all possible tests, verify functionality, and fix any issues found.**

**The only acceptable remaining steps are providing `.env` credentials or secrets that require user input, and final live testing or confirmation that requires user participation.**

**Never claim a task is complete while any implementation remains unfinished. If genuinely blocked by an external dependency or permission, clearly explain the blocker and what is needed.**

**Definition of done: Everything requested is fully built, integrated not just locally but live too, configured, and verified, with nothing outstanding except the explicitly permitted steps above.**

---

## 1. Product Summary

**Veto** is a plug-and-play adversarial contract negotiation system. It stress-tests contract clauses before signature, surfaces grounded risk with provenance, and drafts redlines users can review and export.

**One-line pitch:** Veto stress-tests every clause before you sign, showing the risk, the counterargument, and the redline with evidence.

**Hackathon target:** SLAY HACKS 2026 (AI/open-ended, Devpost). Optimised for originality, technical execution, real-world impact, AI integration/responsible use, and UX/presentation.

### What Veto is not
- Not legal advice.
- Not a generic “chat with your PDF” wrapper.
- Not a soundbox/audio product.
- Not a siloed destination only; it includes a browser extension side panel and Google Docs review-entry representation to support plug-and-play workflows.

---

## 2. Market Context

### Primary users
1. **Freelancers/contractors** signing client MSAs, SOWs, NDAs, and service agreements.
2. **Startup founders/operators** reviewing vendor, partnership, pilot, and procurement contracts.
3. **Small teams/NGOs/student organisations** without fast legal review access.

### Current alternatives
- Manual reading and ad hoc ChatGPT prompting.
- Generic contract summarizers that miss negotiation leverage.
- Expensive legal review for routine low-to-mid risk contracts.
- Siloed CLM tools too heavy for individuals/small teams.

### Why Veto wins
- **Adversarial by design:** two lenses (“Your position”, “Counterparty lens”) plus synthesis.
- **Actionable output:** risk + provenance + redline draft, not just summary.
- **Plug-and-play:** web workspace + browser extension side panel + mocked Google Docs “Review in Veto” entry.
- **Trust posture:** grounded provenance, confidence/uncertainty, privacy-first handling, user review before export.

---

## 3. Locked Scope (Gates 1–7)

| Area | Decision |
|---|---|
| Name | Veto |
| Aesthetic | Editorial Dossier, dark editorial, vermilion accent |
| Dials | DV 7, MI 4, VD 7 |
| Platform | Next.js web app + WXT browser extension (both first-class) |
| Core workspace | 2-pane: Document + Intelligence panel |
| Signature | Adversarial Stress Test |
| Extension | Browser side panel, full state set |
| Landing | 8 sections, demo CTA “Start a review / Try demo” |
| Web app screens | Reviews dashboard/list, Review workspace, Export/share summary with redline diff/export |
| Integrations | Upload/paste/PDF, browser overlay represented, mocked Google Docs “Review in Veto” |
| AI | Live LLM/API integration; real grounded provenance/citations |
| Responsible AI | Strict guardrails + privacy-first data handling |
| A11y/Responsive | WCAG 2.2 AA; desktop-first workspace, fully responsive |

---

## 4. MVP Feature Set

### F1. Contract Intake & Demo Mode
**User story:** As a user, I want to start reviewing a contract immediately, so I can get value without setup friction.

**How it works:** Landing CTA opens demo/workspace. User can upload PDF/DOCX/TXT, paste text, or load a bundled sample contract. Parser extracts text, sections, and clause blocks with source offsets.

**Acceptance criteria:**
- Sample contract loads in one action.
- Upload/paste supports common contract formats and shows validation errors.
- Parsed document preserves clause ordering and source spans for provenance.

**Complexity:** Medium

### F2. Review Workspace (2-pane)
**User story:** As a reviewer, I want to read the contract and see adversarial analysis side by side, so I can understand risk and act quickly.

**How it works:** Left pane renders document with clause anchors, risk markers, and selection state. Right pane shows Intelligence panel: clause summary, two lenses, synthesis, provenance, confidence, and redline draft.

**Acceptance criteria:**
- Selecting a clause updates intelligence panel and provenance.
- Risk markers and selected clause state remain synchronised.
- Keyboard navigation works across clause list/document/intelligence controls.

**Complexity:** Medium

### F3. Adversarial Stress Test (Signature)
**User story:** As a user, I want Veto to challenge risky clauses from both sides, so I can negotiate with confidence.

**How it works:** On clause selection or “Run stress test”, system runs live AI analysis: identifies risk type, severity, confidence, counterparty argument, user-position argument, synthesis recommendation, and proposed redline. UI animates a subtle scan/provenance trace and resolves into structured results.

**Acceptance criteria:**
- Each analysed clause returns two lenses + synthesis.
- Each finding includes severity, confidence, and provenance references.
- User can edit suggested redline before export.

**Complexity:** High

### F4. Real Grounded Provenance
**User story:** As a user, I need to see where findings came from, so I can trust and verify them.

**How it works:** Findings cite contract source spans (quoted text, clause/section, offsets). Optional retrieved reference snippets (policy/playbook/known clause patterns) are stored as evidence objects with source metadata. No fabricated citations.

**Acceptance criteria:**
- Every risk card has at least one contract source span citation.
- Clicking provenance highlights the exact source clause in document.
- Missing evidence downgrades confidence and displays “Insufficient evidence”.

**Complexity:** High

### F5. Redline Diff/Export
**User story:** As a user, I want to export a clear redline, so I can send or negotiate immediately.

**How it works:** Export screen/modal shows original vs proposed text diff, rationale, confidence, and provenance. User can accept/edit/reject suggestions and export/copy a summary.

**Acceptance criteria:**
- Diff view clearly shows removals/additions.
- Export includes disclaimer, selected clauses, redlines, and provenance summary.
- No export occurs without user-initiated action.

**Complexity:** Medium

### F6. Browser Extension Side Panel (First-class)
**User story:** As a user reviewing a contract in-browser, I want Veto beside the page, so I can analyse without switching tools.

**How it works:** WXT MV3 extension provides side panel with full states: collapsed entry, scanning/analyzing, findings list, selected-clause detail with two lenses + synthesis + “Open in Veto”. Content script can represent overlay/highlight entry and mocked Google Docs “Review in Veto” action.

**Acceptance criteria:**
- Side panel renders all required states.
- “Open in Veto” hands off contract/context to web app.
- Extension UI uses shared tokens and accessible controls.

**Complexity:** High

### F7. Responsible AI & Privacy Controls
**User story:** As a user, I need to understand limits and data handling, so I can use Veto safely.

**How it works:** Persistent “Not legal advice” notice; confidence labels; data handling disclosure; no default contract storage; optional redaction before analysis; clear delete/clear session action.

**Acceptance criteria:**
- Disclaimer visible in landing, workspace, extension, export.
- No contract persistence by default; opt-in only if implemented.
- Redaction/privacy controls are visible and functional or explicitly disclosed if limited by browser/runtime constraints.

**Complexity:** Medium

---

## 5. Adversarial Stress Test Flow

```text
Contract input (upload/paste/sample/extension handoff)
  -> Parse & segment clauses (source offsets)
  -> Clause selection or batch scan
  -> Live AI analysis (structured schema)
      - risk type/severity/confidence
      - Your position lens
      - Counterparty lens
      - Synthesis recommendation
      - Proposed redline
      - Provenance citations (contract spans + optional references)
  -> Provenance validation (reject fabricated citations, require source span)
  -> Render intelligence panel + document highlights
  -> User edits/accepts/rejects
  -> Export redline diff/summary
```

### Structured AI output schema (target)

```ts
type RiskSeverity = 'low' | 'medium' | 'high' | 'critical';

interface SourceSpan {
  sourceId: string;
  sourceType: 'contract' | 'reference' | 'policy';
  clauseId?: string;
  text: string;
  startOffset?: number;
  endOffset?: number;
  url?: string;
  label: string;
}

interface ClauseFinding {
  id: string;
  clauseId: string;
  title: string;
  riskType: string;
  severity: RiskSeverity;
  confidence: number; // 0-1
  yourPosition: string;
  counterpartyLens: string;
  synthesis: string;
  recommendedRedline: {
    original: string;
    proposed: string;
    rationale: string;
  };
  provenance: SourceSpan[];
  requiresHumanReview: boolean;
}
```

**Validation rule:** If `provenance` lacks a valid contract source span or confidence is low, mark `requiresHumanReview=true` and show an “Insufficient evidence” state rather than assertive output.

---

## 6. Data Structures

```ts
interface ContractDocument {
  id: string;
  name: string;
  type: 'pdf' | 'docx' | 'txt' | 'sample';
  text: string;
  clauses: ClauseBlock[];
  createdAt: string;
  isSample: boolean;
  storageMode: 'ephemeral' | 'opt_in_saved';
}

interface ClauseBlock {
  id: string;
  index: number;
  heading?: string;
  text: string;
  startOffset: number;
  endOffset: number;
  riskLevel?: RiskSeverity;
}

interface ReviewSession {
  id: string;
  documentId: string;
  status: 'idle' | 'parsing' | 'ready' | 'analyzing' | 'complete' | 'error';
  findings: ClauseFinding[];
  selectedClauseId?: string;
  createdAt: string;
  updatedAt: string;
}

interface ExportPayload {
  reviewId: string;
  documentName: string;
  generatedAt: string;
  disclaimer: string;
  findings: ClauseFinding[];
}
```

---

## 7. Routes & Surfaces

### Web (Next.js)
| Route | Purpose | Access |
|---|---|---|
| `/` | Landing page (8 sections) | Public |
| `/app` | Reviews dashboard/list | Public demo / optional auth later |
| `/app/review/[id]` | Review workspace (2-pane) | Public demo / session-based |
| `/app/review/[id]/export` | Redline diff/export summary | Public demo / session-based |

### Extension (WXT MV3)
| Surface | Purpose |
|---|---|
| Side panel | Full state set: entry, scanning, findings, clause detail, handoff |
| Content script/overlay | Represent “Review in Veto” / clause highlight entry; mocked Google Docs integration entry |
| Background/service worker | Message routing, handoff, API coordination as needed |

---

## 8. Responsible AI & Privacy

- **Not legal advice:** visible disclaimer on landing, workspace, extension, export.
- **Human review required:** user edits/accepts/rejects before export.
- **No fabricated citations:** provenance validator blocks or flags invalid evidence.
- **Confidence/uncertainty:** show confidence and “requires human review” where appropriate.
- **Privacy-first:** no default contract storage; ephemeral processing by default; opt-in persistence only with clear consent.
- **Redaction:** offer redaction/privacy mode before analysis where feasible; disclose what is sent to AI provider.
- **Data minimisation:** send only necessary clause/context; avoid logging raw contract text.

---

## 9. Environment Variables (target)

```bash
# Web
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_DEMO_MODE=true

# AI provider (server-side only)
AI_PROVIDER=
AI_API_KEY=
AI_MODEL=

# Optional retrieval/provenance
REFERENCE_INDEX_URL=
REFERENCE_INDEX_API_KEY=

# Optional persistence (opt-in only)
DATABASE_URL=
STORAGE_BUCKET=

# Extension
VITE_VETO_WEB_URL=
EXTENSION_ALLOWED_ORIGINS=
```

All secrets remain server-side or extension-secure config; never expose private keys in client bundles.

---

## 10. Hackathon Deliverables Checklist

- [ ] Public working web app deployed live
- [ ] Extension build/package functional for demo
- [ ] Landing page + 3 core web app screens + full extension side panel states
- [ ] Live AI stress-test flow with grounded provenance
- [ ] Redline diff/export view
- [ ] Responsible AI/privacy disclosures implemented
- [ ] Demo video (2–4 min) showing real flow
- [ ] Public repo with README, setup, env template, architecture
- [ ] Devpost submission complete with problem, AI implementation, demo, screenshots, repo

---

## 11. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| LLM hallucinated citations | Provenance validator; require contract source span; flag insufficient evidence |
| Slow analysis | Clause-by-clause streaming/progressive states; skeletons; cache sample/demo results |
| Sensitive contract data | Ephemeral default, redaction option, clear disclosure, no default storage |
| Extension complexity | Keep side panel first-class; represent overlay/Google Docs entry clearly; share tokens/types |
| PDF/DOCX parsing variability | Normalise extracted text, preserve offsets where possible, fallback to manual paste |
| Overclaiming legal certainty | Strict disclaimer, confidence labels, human review gate before export |
