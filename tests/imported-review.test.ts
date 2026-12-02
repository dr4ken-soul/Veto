import { describe, expect, it } from 'vitest';
import type { ClauseFinding } from '../packages/shared/src';
import { createImportedReview } from '../apps/web/src/lib/imported-review';

const finding: ClauseFinding = {
  id: 'finding-1',
  clauseId: 'clause-2',
  title: 'Imported finding',
  riskType: 'Ambiguity',
  severity: 'high',
  confidence: 0.8,
  yourPosition: 'Your position',
  counterpartyLens: 'Counterparty position',
  synthesis: 'Synthesis',
  recommendedRedline: { original: 'Original', proposed: 'Proposed', rationale: 'Rationale' },
  provenance: [],
  requiresHumanReview: true,
};

describe('imported extension review', () => {
  it('keeps imported clauses and selects the imported finding', () => {
    const result = createImportedReview(
      'context-review-1234',
      'Scanned page',
      [{
        id: 'clause-2',
        index: 2,
        heading: 'Term and Survival',
        text: 'The clause text',
        startOffset: 329,
        endOffset: 576,
      }],
      [finding],
    );

    expect(result.document.clauses).toHaveLength(1);
    expect(result.document.clauses[0]?.text).toBe('The clause text');
    expect(result.session.findings).toEqual([finding]);
    expect(result.session.selectedClauseId).toBe('clause-2');
  });

  it('selects the first finding when the imported document has no matching clause', () => {
    const result = createImportedReview('context-review-5678', 'Scanned page', [], [finding]);

    expect(result.document.clauses).toEqual([]);
    expect(result.session.selectedClauseId).toBe('clause-2');
  });
});
