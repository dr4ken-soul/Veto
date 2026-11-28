# Veto, app blueprint

Reconstructed from the supplied project documents because the cloned repository was empty.

## Scope

Landing page, full web app and first-class browser extension side panel. Hackathon target SLAY HACKS 2026.

## Core features

1. Contract intake: sample, paste, TXT, PDF, DOCX with validation and source offsets.
2. Review workspace: two panes, document left, intelligence right, clause selection sync.
3. Adversarial Stress Test: live AI returns risk type, severity, confidence, two lenses, synthesis, proposed redline and provenance.
4. Grounded provenance: contract source spans required. Missing evidence lowers confidence and shows Insufficient evidence.
5. Redline diff and export: accept, edit or reject, then user-initiated copy or markdown export.
6. Extension side panel: entry, scanning, findings, clause detail, Open in Veto handoff.
7. Responsible AI: disclaimers, confidence, privacy notice, redaction option, clear session.

## Routes

- `/` landing, eight sections.
- `/app` dashboard.
- `/app/review/[id]` workspace.
- `/app/review/[id]/export` export review.
- Extension side panel with full state set.

## Data

ContractDocument, ClauseBlock, ClauseFinding, ReviewSession, ExportPayload are defined in `packages/shared`. Findings require a contract source span. Confidence is 0 to 1.

## Environment

See `.env.example`. AI provider keys are server-side only. No contract persistence by default.
