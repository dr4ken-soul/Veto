# Product evidence used by the film

The production audit read the Veto documentation and relevant web, extension, API, shared-package, schema and test source. The application itself was not changed.

## Claims demonstrated or accurately described

- Veto is an adversarial contract-review and negotiation workspace for freelancers, small teams and founders.
- A selected clause receives a live structured analysis with Your position, Counterparty lens, Synthesis, severity, confidence, provenance and a proposed redline.
- Contract source spans are validated verbatim against the selected clause; invalid spans are removed and weak evidence is marked for human review.
- The proposed redline can be edited, compared, accepted or rejected before export.
- Clipboard summary, Markdown and PDF export are implemented. This film shows the Markdown export.
- The MV3 extension scans the current page, displays findings and details, and opens the populated Veto workspace through an opaque context ID.
- The web and extension use the same analysis API rather than separate mock engines.
- Groq is the default server-side AI provider; optional reference and persistence integrations are configurable.

## Wording deliberately avoided

- Veto is not described as an AI lawyer, legal adviser, multi-agent debate, native Google Docs add-on, automatic track-change system or legal-correctness guarantee.
- Landing-page scores are not presented as live results. The film uses the real Sample NDA and actual recorded results.
- No OCR for scanned PDFs, DOCX export, share links or universal PII removal is claimed.
- No “nothing is ever stored” claim is made. The precise narration states that clause text is sent to the configured AI and optional reference provider when a stress test runs, with redaction and explicit export controls.
- No claim is made that every finding must be reviewed before export. The film says the reviewer accepts the redline that enters the export.
- No unsupported uptime, security certification, WCAG certification or production scale is asserted.

## Source anchors

- `apps/web/src/lib/ai.ts`: provider configuration and structured analysis.
- `apps/web/src/lib/provenance.ts`: verbatim contract-span validation and reference restrictions.
- `apps/web/src/lib/parsing.ts`: clause model and source offsets.
- `apps/web/src/app/app/review/[id]/page.tsx`: clause selection and live analysis.
- `apps/web/src/app/app/review/[id]/export/page.tsx`: review decisions and export.
- `apps/extension/src/live-scan.ts`: page scan and handoff.
- `apps/web/src/app/api/handoff/route.ts`: imported document/session handoff.
- `packages/shared/src/index.ts`: shared finding, document, session and disclaimer contracts.

The recordings supplied by the user remain the primary evidence of the visible working flow.
