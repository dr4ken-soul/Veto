# Veto

Authoritative product and design rules are the four attached core documents at the repo root: `FRONTEND_SPEC.md`, `APP_BLUEPRINT.md`, `BUILD_GUIDE.md` and `CLAUDE.md`. The supplied skill and guide files are referenced inputs, not part of this repository. `AUDIT.md` records spec compliance and open gaps.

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

## Who it is for

Freelancers and contractors signing client agreements, founders reviewing vendor and partnership contracts, and small teams without fast legal support. Current alternatives are manual reading, ad hoc chat prompting, expensive legal review and heavy CLM tools. Veto wins by arguing both sides, grounding every finding in the contract text and working where the document is open.

## Live AI

Veto uses Groq by default through its OpenAI-compatible endpoint.

- `AI_PROVIDER=groq`
- `AI_BASE_URL=https://api.groq.com/openai/v1`
- `AI_MODEL=openai/gpt-oss-20b`
- `AI_API_KEY` is your Groq key, set locally or in the Vercel project environment. Never commit it.

`AI_PROVIDER=openai` also works. A custom OpenAI-compatible endpoint needs its own `AI_BASE_URL` and `AI_MODEL`.

## Optional environment values

Leave every optional value blank until you choose a provider. Veto works without them.

- `REFERENCE_INDEX_URL` and `REFERENCE_INDEX_API_KEY`: Tavily is the chosen provider (https://app.tavily.com). Its free Researcher plan gives 1,000 credits per month with no card and no automatic charges. Pinecone's free Starter tier exists but is a vector store you must populate, so Tavily fits grounded web references better. With no key, findings use only contract source spans.
- `DATABASE_URL`: Supabase is the chosen provider (https://supabase.com/dashboard). Use the Transaction pooler URI from the Connect dialog and run `supabase/schema.sql`. With no URL, sessions stay in memory and contracts are not stored.
- `STORAGE_BUCKET`: optional object storage for saved exports, for example Cloudflare R2 (https://dash.cloudflare.com). With no provider, exports are produced in the browser.
- `EXTENSION_ALLOWED_ORIGINS`: optional allowlist for the extension handoff. Blank uses the configured web app URL.

## Checks

```bash
npm run typecheck
npm test
npm run build
```

## Privacy

Contracts are processed in memory by default and are not stored. Contract text is sent to the configured AI provider only when the user runs a stress test. Every finding shows provenance and confidence, and export requires a user action.
