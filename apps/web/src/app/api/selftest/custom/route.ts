import { NextResponse } from 'next/server';
import { sampleContract } from '@/lib/sample';

export const runtime = 'nodejs';
export const maxDuration = 45;

/** Focused smoke check for the same custom-review path used by the extension. */
export async function GET() {
  if (!process.env.VERCEL) {
    return NextResponse.json({ error: 'Self test is only available on the deployed app.' }, { status: 404 });
  }
  const base = process.env.NEXT_PUBLIC_APP_URL || 'https://veto-tan.vercel.app';
  const document = sampleContract();
  const createdResponse = await fetch(`${base}/api/review`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: document.text, name: 'Extension self test', type: 'txt' }),
  });
  const created = await createdResponse.json().catch(() => ({}));
  const reviewId = String(created?.document?.id ?? '');
  const clauseId = String(created?.document?.clauses?.[0]?.id ?? '');
  const analyzed = await fetch(`${base}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ reviewId, clauseId, redactText: false }),
  });
  const payload = await analyzed.json().catch(() => ({}));
  await fetch(`${base}/api/review?id=${encodeURIComponent(reviewId)}`, { method: 'DELETE' }).catch(() => undefined);
  return NextResponse.json({
    ok: createdResponse.ok && analyzed.ok && Boolean(payload?.finding),
    postStatus: createdResponse.status,
    analyzeStatus: analyzed.status,
    grounded: payload?.finding ? !payload.finding.insufficientEvidence : false,
    message: analyzed.ok ? undefined : payload?.error,
  });
}
