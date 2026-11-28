# Veto Devpost submission draft

**Title:** Veto

**One-line pitch:** Veto stress-tests every clause before you sign, showing the risk, the counterargument and the redline with evidence.

**Problem:** Freelancers, small teams and founders sign contracts without fast legal review. Summarisers tell you what a clause says, not what the other side gains or how to push back.

**Solution:** A plug-and-play adversarial contract workspace. Clause selection runs a live stress test: Your position, Counterparty lens and Synthesis, each tied to verbatim contract spans. Users edit and accept a redline before any export.

**AI implementation:** A server-side OpenAI-compatible route uses Groq (`openai/gpt-oss-20b`) to return structured findings. A provenance validator rejects any span that is not verbatim in the selected clause and downgrades low-confidence findings to an Insufficient evidence state. Optional Tavily references are checked against the exact list supplied to the model before they can render.

**Responsible AI and privacy:** Not legal advice is shown on every surface. Confidence, severity and human review gates are visible. Contracts are processed in memory by default, redaction is available, and saving to Supabase is explicit.

**How we built it:** Next.js App Router, React, TypeScript, Tailwind CSS, WXT MV3 extension, shared types and tokens, Groq, Tavily, Supabase, Vercel.

**Challenges:** Grounding every finding in a verbatim source span, keeping the extension handoff privacy-safe, and making a dense legal workspace usable at small widths.

**Accomplishments:** Landing, three web screens, full extension state set, live AI, provenance validation, redline export and a deployed production URL.

**Demo:** https://veto-tan.vercel.app

**Repo:** https://github.com/dr4ken-soul/Veto

**Note to submitter:** add your team details, final screenshots and the 2 to 4 minute video link before publishing.
