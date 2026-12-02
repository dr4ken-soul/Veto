import { NextResponse } from 'next/server';
import type { ClauseFinding, ContractDocument, ReviewSession } from '@veto/shared';
import { analyseClause, AiNotConfiguredError, redact } from '@/lib/ai';
import { findReferences } from '@/lib/references';
import { sampleContract } from '@/lib/sample';
import { createSession, getDocument, getSession, putDocument, updateSession } from '@/lib/store';

export const runtime = 'nodejs';
export const preferredRegion = 'iad1';
export const maxDuration = 25;

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const reviewId = String(body.reviewId ?? '');
    const clauseId = String(body.clauseId ?? '');
    const isSample = reviewId === 'sample-nda';

    let document: ContractDocument | undefined;
    let session: ReviewSession | undefined;
    if (isSample) {
      // Deterministic sample: no database round trips at all.
      const sample = sampleContract();
      document = sample;
      session = {
        id: sample.id, documentId: sample.id, status: 'ready', findings: [],
        createdAt: sample.createdAt, updatedAt: sample.createdAt,
      };
    } else {
      document = await getDocument(reviewId);
      session = await getSession(reviewId);
    }
    if (!document || !session) {
      return NextResponse.json({ error: 'Review unavailable. Start a new review and try again.' }, { status: 404 });
    }

    const clause = document.clauses.find((item) => item.id === clauseId);
    if (!clause) {
      return NextResponse.json({ error: 'Select a clause from the document and try again.' }, { status: 400 });
    }

    const redactText = Boolean(body.redactText);
    if (!isSample) {
      await updateSession(reviewId, { status: 'analyzing', selectedClauseId: clauseId });
    }

    const references = await findReferences(redactText ? redact(clause.text) : clause.text);
    const finding = await analyseClause({ document, clause, redactText, references });

    let next: ReviewSession = {
      ...session,
      status: 'complete',
      selectedClauseId: clauseId,
      findings: [...(Array.isArray(session.findings) ? session.findings : []).filter((f) => f.clauseId !== clauseId), finding],
      updatedAt: new Date().toISOString(),
    };
    if (isSample) {
      try {
        // The deterministic sample is rebuilt per request, so persist the
        // completed finding explicitly for the export screen to retrieve.
        await putDocument(document);
        await createSession(document);
        await updateSession(reviewId, { status: 'complete', findings: next.findings, selectedClauseId: clauseId });
      } catch {
        // Findings still return in the response; persistence is best-effort.
      }
    } else {
      const severityRank = { low: 1, medium: 2, high: 3, critical: 4 } as const;
      const clauses = document.clauses.map((item) =>
        item.id === clauseId && (!item.riskLevel || severityRank[finding.severity] > severityRank[item.riskLevel])
          ? { ...item, riskLevel: finding.severity }
          : item,
      );
      await putDocument({ ...document, clauses });
      next = (await updateSession(reviewId, {
        status: 'complete',
        findings: next.findings,
        selectedClauseId: clauseId,
      })) ?? next;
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
