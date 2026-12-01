import { NextResponse } from 'next/server';
import type { ClauseFinding } from '@veto/shared';
import { analyseClause } from '@/lib/ai';
import { deleteSavedReview, isDatabaseConfigured, listSavedReviews, saveReview } from '@/lib/db';
import { findReferences } from '@/lib/references';
import { sampleContract } from '@/lib/sample';
import { deleteExport, listStorageObjects, storageConfigured, uploadExport } from '@/lib/storage';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}

/**
 * Production-only smoke check. Returns status booleans and counts, never keys,
 * contract text or generated finding text.
 */
export async function GET() {
  if (!process.env.VERCEL) {
    return NextResponse.json({ error: 'Self test is only available on the deployed app.' }, { status: 404 });
  }

  const result: Record<string, unknown> = { status: 'ok' };

  const document = sampleContract();
  const clause = document.clauses.find((item) => item.text.length > 100);
  if (!clause) {
    return NextResponse.json({ error: 'Sample contract has no usable clause.' }, { status: 500 });
  }

  try {
    const finding = await analyseClause({ document, clause }) as ClauseFinding;
    result.ai = {
      ok: true,
      severity: finding.severity,
      confidence: finding.confidence,
      hasBothLenses: Boolean(finding.yourPosition && finding.counterpartyLens),
      provenanceCount: finding.provenance.length,
      grounded: !finding.insufficientEvidence,
    };
  } catch (error) {
    result.ai = { ok: false, message: error instanceof Error ? error.message : 'Analysis failed.' };
  }

  const base = process.env.NEXT_PUBLIC_APP_URL || 'https://veto-tan.vercel.app';
  try {
    const target = document.clauses.find((item) => item.text.length > 100);
    if (!target) throw new Error('No usable clause in sample.');
    const response = await fetch(`${base}/api/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reviewId: 'sample-nda', clauseId: target.id, redactText: false }),
    });
    const payload = await response.json().catch(() => ({}));
    result.analyzeRoute = {
      ok: response.ok && Boolean(payload?.finding),
      status: response.status,
      grounded: payload?.finding ? !payload.finding.insufficientEvidence : false,
      message: response.ok ? undefined : payload?.error,
    };
  } catch (error) {
    result.analyzeRoute = { ok: false, message: error instanceof Error ? error.message : 'Route failed.' };
  }

  try {
    const createdResponse = await fetch(`${base}/api/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sample: true }),
    });
    const created = await createdResponse.json().catch(() => ({}));
    const readResponse = await fetch(`${base}/api/review?id=${encodeURIComponent(created?.document?.id ?? '')}`);
    result.session = { ok: createdResponse.ok && readResponse.ok, postStatus: createdResponse.status, getStatus: readResponse.status };
  } catch (error) {
    result.session = { ok: false, message: error instanceof Error ? error.message : 'Session round trip failed.' };
  }

  try {
    const createdResponse = await fetch(`${base}/api/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: document.text, name: 'Extension self test', type: 'txt' }),
    });
    const created = await createdResponse.json().catch(() => ({}));
    const customId = String(created?.document?.id ?? '');
    const customClause = String(created?.document?.clauses?.[0]?.id ?? '');
    const analyzed = await fetch(`${base}/api/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reviewId: customId, clauseId: customClause, redactText: false }),
    });
    const payload = await analyzed.json().catch(() => ({}));
    result.customReview = {
      ok: createdResponse.ok && analyzed.ok && Boolean(payload?.finding),
      postStatus: createdResponse.status,
      analyzeStatus: analyzed.status,
      message: analyzed.ok ? undefined : payload?.error,
    };
    await fetch(`${base}/api/review?id=${encodeURIComponent(customId)}`, { method: 'DELETE' }).catch(() => undefined);
  } catch (error) {
    result.customReview = { ok: false, message: error instanceof Error ? error.message : 'Custom review failed.' };
  }

  try {
    const references = await findReferences('commercial contract residual rights clause');
    result.references = { ok: true, count: references.length };
  } catch (error) {
    result.references = { ok: false, message: error instanceof Error ? error.message : 'Reference lookup failed.' };
  }

  try {
    if (!isDatabaseConfigured()) throw new Error('DATABASE_URL is not configured.');
    const reviews = await listSavedReviews(1);
    const id = await saveReview({ reviewId: 'selftest', documentName: 'Self test', payload: { findings: [] }, summary: 'test' });
    await deleteSavedReview(id);
    result.database = { ok: true, readable: Array.isArray(reviews), saveRoundTrip: true, count: reviews.length };
  } catch (error) {
    result.database = { ok: false, message: error instanceof Error ? error.message : 'Database check failed.' };
  }

  try {
    if (storageConfigured()) {
      const object = await uploadExport(`selftest-${Date.now()}.txt`, 'self test', 'text/plain');
      await deleteExport(object);
      const objects = await listStorageObjects(5);
      result.storage = { ok: true, roundTrip: true, recentObjects: objects };
    } else {
      result.storage = { ok: false, configured: false };
    }
  } catch (error) {
    result.storage = { ok: false, message: error instanceof Error ? error.message : 'Storage check failed.' };
  }

  return NextResponse.json(result);
}
