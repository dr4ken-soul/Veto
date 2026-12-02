import type { ClauseBlock, ClauseFinding, ContractDocument, ReviewSession } from '@veto/shared';

/** Build the web review objects for an extension scan handoff. */
export function createImportedReview(
  id: string,
  name: string,
  clauses: ClauseBlock[],
  findings: ClauseFinding[],
): { document: ContractDocument; session: ReviewSession } {
  const now = new Date().toISOString();
  const document: ContractDocument = {
    id,
    name,
    type: 'txt',
    text: clauses.map((clause) => clause.text).join('\n\n'),
    clauses,
    createdAt: now,
    isSample: false,
    storageMode: 'ephemeral',
  };
  const session: ReviewSession = {
    id,
    documentId: id,
    status: 'complete',
    findings,
    selectedClauseId: findings[0]?.clauseId,
    createdAt: now,
    updatedAt: now,
  };
  return { document, session };
}
