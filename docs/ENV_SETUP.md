# Veto environment setup

Never paste a key into chat or commit `.env`. All real env files are gitignored.

## Local: apps/web/.env

Next.js runs from `apps/web`, so local values go in `apps/web/.env`.

```bash
cd ~/Veto
nano apps/web/.env
```

Set these lines, then save and restart `npm run dev`:

```text
AI_PROVIDER=groq
AI_BASE_URL=https://api.groq.com/openai/v1
AI_MODEL=llama-3.3-70b-versatile
AI_API_KEY=              # your Groq key
REFERENCE_INDEX_URL=https://api.tavily.com/search
REFERENCE_INDEX_API_KEY= # your Tavily key
DATABASE_URL=            # your Supabase transaction pooler URL
```

- Groq key: https://console.groq.com/keys
- Tavily key: https://app.tavily.com (free Researcher plan, 1,000 credits per month, no credit card; pay-as-you-go stays off)
- Supabase: https://supabase.com/dashboard

Leave any value blank until you have it. A blank value disables only that optional feature.

## Production: Vercel

In the `veto` project, open Settings → Environment Variables and add the same three secret values to Production: `AI_API_KEY`, `REFERENCE_INDEX_API_KEY`, `DATABASE_URL`. The non-secret values (`AI_PROVIDER`, `AI_BASE_URL`, `AI_MODEL`, `REFERENCE_INDEX_URL`, `NEXT_PUBLIC_APP_URL`) are already set. Trigger a new deployment after adding them.

## Supabase setup

Only one variable is needed: `DATABASE_URL`.

1. Create a project at https://supabase.com/dashboard.
2. Open **Connect** at the top of the project page, choose **Transaction pooler**, and copy the URI.
3. Replace `[YOUR-DATABASE-PASSWORD]` with the database password you created, percent-encoding special characters.
4. Put the full URI in `DATABASE_URL` locally and in Vercel.
5. Run `supabase/schema.sql` in the Supabase SQL editor to create the private `veto_reviews` table.

Without `DATABASE_URL`, Veto stays ephemeral and the explicit Save button reports that saving is disabled. No contract is stored by default.
