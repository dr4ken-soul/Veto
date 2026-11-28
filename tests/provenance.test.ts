import { describe, expect, it } from 'vitest';
import { SAMPLE_TEXT } from '../apps/web/src/lib/sample';
import { validateFinding } from '../apps/web/src/lib/provenance';
import type { ClauseFinding, ContractDocument } from '../packages/shared/src/index';

const doc: ContractDocument = {
  id: 'test', name: 'Test NDA', type: 'sample', text: SAMPLE_TEXT, clauses: [],
  createdAt: '2026-01-01', isSample: true, storageMode: 'ephemeral',
};

const base: ClauseFinding = {
  id: 'f1', clauseId: 'clause-4', title: 'Residuals', riskType: 'IP leakage', severity: 'high',
  confidence: 0.86, yourPosition: 'Narrow the carve-out.', counterpartyLens: 'Residuals protect ordinary know-how.',
  synthesis: 'Limit residuals to general skills.',
  recommendedRedline: { original: 'residuals', proposed: 'limited residuals', rationale: 'Narrow the exception.' },
  provenance: [{ sourceType: 'contract', text: 'information retained in unaided memory', label: 'Clause 4' }],
  requiresHumanReview: false,
};

describe('provenance validation', () => {
  it('accepts a finding grounded in the contract', () => {
    const result = validateFinding(base, doc);
    expect(result.insufficientEvidence).toBe(false);
    expect(result.provenance[0].startOffset).toBeGreaterThan(0);
  });

  it('rejects a finding with no verbatim contract span', () => {
    const result = validateFinding({ ...base, provenance: [{ sourceType: 'contract', text: 'a made up quotation from nowhere', label: 'Fake' }] }, doc);
    expect(result.insufficientEvidence).toBe(true);
    expect(result.requiresHumanReview).toBe(true);
    expect(result.confidence).toBeLessThanOrEqual(0.35);
  });
});
