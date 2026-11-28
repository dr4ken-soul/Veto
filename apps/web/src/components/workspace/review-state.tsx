'use client';

import type { ContractDocument } from '@veto/shared';
import { SAMPLE_TEXT } from '@/lib/sample';

/**
 * In-memory review UI state. Nothing here is written to localStorage or
 * sessionStorage, and nothing leaves the browser unless the user exports it.
 */

export type RedlineDecision = 'accepted' | 'rejected';

type SavedRedline = {
  proposed: string;
  edited: boolean;
};

type ReviewState = {
  redlines: Map<string, SavedRedline>;
  decisions: Map<string, RedlineDecision>;
};

const states = new Map<string, ReviewState>();

function stateFor(reviewId: string): ReviewState {
  let state = states.get(reviewId);
  if (!state) {
    state = { redlines: new Map(), decisions: new Map() };
    states.set(reviewId, state);
  }
  return state;
}

export function getSavedRedline(reviewId: string, findingId: string): SavedRedline | undefined {
  return stateFor(reviewId).redlines.get(findingId);
}

export function saveRedline(reviewId: string, findingId: string, proposed: string): void {
  stateFor(reviewId).redlines.set(findingId, { proposed, edited: true });
}

export function getDecision(reviewId: string, findingId: string): RedlineDecision {
  return stateFor(reviewId).decisions.get(findingId) ?? 'accepted';
}

export function hasDecision(reviewId: string, findingId: string): boolean {
  return stateFor(reviewId).decisions.has(findingId);
}

export function setDecision(reviewId: string, findingId: string, decision: RedlineDecision): void {
  stateFor(reviewId).decisions.set(findingId, decision);
}

export function clearReviewState(reviewId: string): void {
  states.delete(reviewId);
}

export type RecentReview = {
  id: string;
  name: string;
  createdAt: string;
};

const recentReviews: RecentReview[] = [];

export function rememberReview(review: RecentReview): void {
  if (recentReviews.some((item) => item.id === review.id)) return;
  recentReviews.unshift(review);
  if (recentReviews.length > 8) recentReviews.pop();
}

export function getRecentReviews(): RecentReview[] {
  return [...recentReviews];
}

export type CreateReviewResult = {
  ok: boolean;
  id?: string;
  name?: string;
  createdAt?: string;
  clausesCount?: number;
  error?: string;
};

export async function createReviewRequest(body: Record<string, unknown>, track = true): Promise<CreateReviewResult> {
  try {
    const response = await fetch('/api/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || !payload?.document?.id) {
      return {
        ok: false,
        error: payload?.error ?? 'The review could not be created. Check the connection and try again.',
      };
    }
    const doc = payload.document as ContractDocument;
    const result: CreateReviewResult = {
      ok: true,
      id: doc.id,
      name: doc.name,
      createdAt: doc.createdAt,
      clausesCount: doc.clauses?.length ?? 0,
    };
    if (track && result.id && result.name && result.createdAt) {
      rememberReview({ id: result.id, name: result.name, createdAt: result.createdAt });
    }
    return result;
  } catch {
    return { ok: false, error: 'The review could not be created. Check the connection and try again.' };
  }
}

/**
 * The server-side sample document arrives with no parsed clauses. Recreate the
 * same shared sample text through the parsed intake path so stress tests have
 * a clause to analyse. The first, unused session is cleared immediately.
 */
export async function startSampleReview(): Promise<CreateReviewResult> {
  const first = await createReviewRequest({ sample: true }, false);
  if (!first.ok || !first.id) return first;
  if ((first.clausesCount ?? 0) === 0) {
    const parsed = await createReviewRequest({ text: SAMPLE_TEXT, name: 'Sample NDA', type: 'sample' });
    if (parsed.ok && parsed.id) {
      await fetch(`/api/review?id=${encodeURIComponent(first.id)}`, { method: 'DELETE' }).catch(() => {});
      return parsed;
    }
    return parsed;
  }
  rememberReview({
    id: first.id,
    name: first.name ?? 'Sample NDA',
    createdAt: first.createdAt ?? new Date().toISOString(),
  });
  return first;
}

/** Repair any clause-less document by sending its own text through intake. */
export async function repairDocumentClauses(documentData: ContractDocument): Promise<string> {
  if (documentData.clauses.length > 0 || documentData.text.trim().length < 40) return documentData.id;
  const result = await createReviewRequest({
    text: documentData.text,
    name: documentData.name,
    type: documentData.type,
  });
  if (!result.ok || !result.id) return documentData.id;
  await fetch(`/api/review?id=${encodeURIComponent(documentData.id)}`, { method: 'DELETE' }).catch(() => {});
  return result.id;
}
