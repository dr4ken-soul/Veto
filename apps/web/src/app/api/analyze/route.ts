import { NextResponse } from 'next/server';
import { analyseClause, AiNotConfiguredError, redact } from '@/lib/ai';
import { findReferences } from '@/lib/references';
import { sampleContract } from '@/lib/sample';
import { getDocument, getSession, putDocument, updateSession } from '@/lib/store';

export const runtime = 'nodejs';
export const preferredRegion = 'iad1';

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}
export const maxDuration = 25;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const reviewId = String(body.reviewId ?? '');
    const clauseId = String(body.clauseId ?? '');
    let document = await getDocument(reviewId);
    let session = await getSession(reviewId);
    if (reviewId === 'sample-nda') {
      // The sample is deterministic. Never reuse a stale stored copy.
      const sample = sampleContract();
      document = sample;
      session = {
        id: sample.id,
        documentId: sample.id,
        status: 'ready',
        findings: session?.findings ?? [],
        createdAt: sample.createdAt,
        updatedAt: sample.createdAt,
      };
    }
    if (!document || !session) {
      return NextResponse.json({ error: 'Review unavailable. Start a new review and try again.' }, { status: 404 });
    }
    const clause = document.clauses.find((c) => c.id === clauseId);
    if (!clause) {
      return NextResponse.json({ error: 'Select a clause from the document and try again.' }, { status: 400 });
    }
    const redactText = Boolean(body.redactText);
    const safePersist = async (action: () => Promise<unknown>) => {
      try { await action(); } catch (error) { if (reviewId !== 'sample-nda') throw error; }
    };
    await safePersist(() => updateSession(reviewId, { status: 'analyzing', selectedClauseId: clauseId }));
    const references = await findReferences(redactText ? redact(clause.text) : clause.text);
    const finding = await analyseClause({ document, clause, redactText, references });
    const severityRank = { low: 1, medium: 2, high: 3, critical: 4 } as const;
    const clauses = document.clauses.map((item) =>
      item.id === clauseId && (!item.riskLevel || severityRank[finding.severity] > severityRank[item.riskLevel])
        ? { ...item, riskLevel: finding.severity }
        : item,
    );
    await safePersist(() => putDocument({ ...document, clauses }));
    const current = (await getSession(reviewId).catch(() => undefined)) ?? session;
    const existingFindings = Array.isArray(current.findings) ? current.findings : [];
    const findings = [...existingFindings.filter((f) => f.clauseId !== clauseId), finding];
    let next = current;
    try {
      next = (await updateSession(reviewId, { status: 'complete', findings, selectedClauseId: clauseId })) ?? current;
    } catch (error) {
      if (reviewId !== 'sample-nda') throw error;
      next = { ...current, status: 'complete', findings, selectedClauseId: clauseId };
    }
    return NextResponse.json({ finding, session: next });
  } catch (error) {
    if (error instanceof AiNotConfiguredError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    const message = error instanceof Error ? error.message : 'Analysis failed. Check the connection and retry.';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
