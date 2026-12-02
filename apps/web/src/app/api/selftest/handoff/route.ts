import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const maxDuration = 30;

/** Verifies the extension handoff API can persist and retrieve findings. */
export async function GET() {
  if (!process.env.VERCEL) {
    return NextResponse.json({ error: 'Self test is only available on the deployed app.' }, { status: 404 });
  }
  const base = process.env.NEXT_PUBLIC_APP_URL || 'https://veto-tan.vercel.app';
  const contextId = `handofftest${Date.now().toString(36)}`;
  const findings = [{
    id: 'handoff-test-finding',
    clauseId: 'clause-1',
    title: 'Temporary handoff check',
    riskType: 'test',
    severity: 'low',
    confidence: 0.8,
    yourPosition: 'Temporary integration test.',
    counterpartyLens: 'Temporary integration test.',
    synthesis: 'Temporary integration test.',
    recommendedRedline: { original: 'test', proposed: 'test', rationale: 'test' },
    provenance: [],
    requiresHumanReview: true,
  }];
  try {
    const post = await fetch(`${base}/api/handoff`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contextId, documentName: 'Temporary handoff check', findings }),
    });
    const postBody = await post.json().catch(() => ({}));
    const get = await fetch(`${base}/api/handoff?contextId=${encodeURIComponent(contextId)}`, { cache: 'no-store' });
    const getBody = await get.json().catch(() => ({}));
    const preserved = getBody?.session?.findings?.some((finding: { id?: string }) => finding.id === 'handoff-test-finding');
    const consume = await fetch(`${base}/app?source=extension&context=${encodeURIComponent(contextId)}`, { cache: 'no-store' });
    await fetch(`${base}/api/review?id=${encodeURIComponent(contextId)}`, { method: 'DELETE' }).catch(() => undefined);
    return NextResponse.json({
      ok: post.ok && get.ok && preserved && consume.ok,
      postStatus: post.status,
      getStatus: get.status,
      consumeStatus: consume.status,
      findingPreserved: Boolean(preserved),
      appRouteServed: consume.ok,
      message: post.ok && get.ok ? undefined : (getBody?.error ?? postBody?.error),
    });
  } catch (error) {
    return NextResponse.json({ ok: false, message: error instanceof Error ? error.message : 'Handoff test failed.' }, { status: 502 });
  }
}
