# Veto

Veto stress-tests contract clauses before signing. It shows two adversarial lenses, grounded provenance, confidence and a redline draft that the user reviews before export.

Veto is not legal advice.

## Structure

- `apps/web`: Next.js App Router landing page and web app.
- `apps/extension`: WXT MV3 browser side panel.
- `packages/shared`: tokens, types and schemas shared by both surfaces.

## Setup

```bash
npm install
cp .env.example .env
cp apps/web/.env.example apps/web/.env
# Fill AI_API_KEY to enable live analysis. Veto never invents keys.
npm run dev
```

## Checks

```bash
npm run typecheck
npm test
npm run build
```

## Privacy

Contracts are processed in memory by default and are not stored. Contract text is sent to the configured AI provider only when the user runs a stress test. Every finding shows provenance and confidence, and export requires a user action.
