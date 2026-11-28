# Veto, frontend spec

Reconstructed from the supplied frontend specification because the cloned repository was empty. The exact locked copy and values below are the implementation contract.

## Tokens

- Background #0B0D10, elevated #12161C, panel #171C23, soft #1D2430.
- Text #F3F1EC, muted #B8B2A8, dim #8A857D.
- Accent #D94A3A, hover #E35B4C, soft rgba(217,74,58,0.14).
- Success #7FB58A, warning #D9A441, info #8FB7C9, border rgba(243,241,236,0.12).
- Fonts: Newsreader/Georgia serif, Instrument Sans/Segoe UI sans, IBM Plex Mono/ui-monospace mono.
- Radii 6/10/16/999px. Durations 120/220/420/900ms, ease cubic-bezier(0.2,0.8,0.2,1).
- Layer order: canvas z0, content z10, sticky nav z20, tools z30, drawers z40, modals z50, status z60.

## Landing, eight sections

1. Hero. Eyebrow ADVERSARIAL CONTRACT REVIEW. Headline Stress-test every clause before you sign. Subhead Veto challenges contract language from two lenses, surfaces grounded risk with provenance, and drafts redlines you can review before export. CTAs Start a review and See how it works. Microcopy Not legal advice. You review every redline before export. Coded canvas with static fallback.
2. Tension. THE COST OF MISSING A CLAUSE. Most contract tools summarise. They do not challenge what the other side gains. Cards Hidden liability, Unclear obligations, Weak leverage.
3. Mechanism. Run an adversarial stress test / Three passes. One defensible redline. Steps Trace the clause, Argue both lenses, Draft the redline.
4. Workspace preview with sample clause, two lenses, synthesis, provenance chips Clause 4.2, Source span, Confidence 0.86.
5. Extension proof with mocked Google Docs Review in Veto entry and side panel states Entry, Scanning, Findings, Detail.
6. Redline diff and export proof with Original, Proposed redline and disclaimer Not legal advice. Review all changes before sharing or signing.
7. Trust cards Grounded provenance, Confidence visible, Human review before export, Privacy-first by default. Data note Contracts are not stored by default. You can clear session data at any time.
8. Final CTA Review the clause before it becomes your problem. Footer with disclaimer.

## Web app

- /app: Start a review, Drop a contract here, PDF, DOCX, or TXT up to 10 MB, Paste contract text, Load sample contract, Recent reviews with empty state No saved reviews. Sessions are ephemeral by default.
- /app/review/[id]: two panes. Idle prompt Select a clause to run a stress test. Analyse state, two lenses, synthesis, provenance, redline draft, confidence chips. Error state with Retry analysis and Clear session.
- /app/review/[id]/export: Review redlines before export, diff, accept reject, Copy summary and Export markdown. Disclaimer Not legal advice. You are responsible for reviewing changes before sharing or signing.

## Extension

Side panel states: collapsed entry, scanning, findings, selected clause detail with two lenses and synthesis, error. Buttons Scan this contract, Open in Veto, Try again.

## Behaviour

Clause selection drives document highlight, intelligence panel and provenance from one selected ID. Reduced motion disables canvas drift, scan sweep and transforms. Focus visible everywhere. Status announced politely. Responsive at 360, 768, 1024, 1440 without horizontal overflow. No fake logos, testimonials, metrics or citations.
