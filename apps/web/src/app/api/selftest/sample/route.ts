import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const maxDuration = 30;

/** Focused smoke check for the sample clause-4 analysis path. */
export async function GET() {
  if (!process.env.VERCEL) {
    return NextResponse.json({ error: 'Self test is only available on the deployed app.' }, { status: 404 });
  }
  const base = process.env.NEXT_PUBLIC_APP_URL || 'https://veto-tan.vercel.app';
  const loaded = await fetch(`${base}/api/review?id=sample-nda`, { cache: 'no-store' });
  const review = await loaded.json().catch(() => ({}));
  const analyzed = await fetch(`${base}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ reviewId: 'sample-nda', clauseId: 'clause-4', redactText: false }),
  });
  const payload = await analyzed.json().catch(() => ({}));
  return NextResponse.json({
    ok: loaded.ok && analyzed.ok && Boolean(payload?.finding),
    loadStatus: loaded.status,
    clauseCount: review?.document?.clauses?.length ?? 0,
    analyzeStatus: analyzed.status,
    grounded: payload?.finding ? !payload.finding.insufficientEvidence : false,
    message: analyzed.ok ? undefined : payload?.error,
  });
}
