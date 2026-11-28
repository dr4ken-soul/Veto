import type { ClauseBlock, ClauseFinding, ContractDocument, SourceSpan } from '@veto/shared';

export function validateFinding(
  finding: ClauseFinding,
  document: ContractDocument,
  allowedReferences: SourceSpan[] = [],
  clause?: ClauseBlock,
): ClauseFinding {
  const valid: SourceSpan[] = [];
  const searchable = clause ? clause.text : document.text;

  for (const span of finding.provenance ?? []) {
    const text = (span.text ?? '').trim();
    if (text.length < 8) continue;

    if (span.sourceType === 'contract') {
      const idx = searchable.indexOf(text);
      if (idx < 0) continue;
      const base = clause ? clause.startOffset : 0;
      valid.push({
        ...span,
        sourceId: span.sourceId || `contract-${base + idx}`,
        sourceType: 'contract',
        startOffset: base + idx,
        endOffset: base + idx + text.length,
      });
      continue;
    }

    if (span.sourceType === 'reference') {
      const url = (span.url ?? '').trim();
      const allowed = allowedReferences.some(
        (ref) => ref.url === url && (ref.text ?? '').trim().slice(0, 200) === text.slice(0, 200),
      );
      if (!allowed || !url.startsWith('https://')) continue;
      valid.push({ ...span, sourceId: span.sourceId || url, sourceType: 'reference', text, url });
    }
  }

  const confidence = Math.max(0, Math.min(1, Number(finding.confidence) || 0));
  const hasContractSpan = valid.some((span) => span.sourceType === 'contract');
  const insufficient = !hasContractSpan || confidence < 0.7;

  return {
    ...finding,
    provenance: valid,
    confidence: insufficient && !hasContractSpan ? Math.min(confidence, 0.35) : confidence,
    requiresHumanReview: finding.requiresHumanReview || insufficient,
    insufficientEvidence: insufficient,
    synthesis: insufficient
      ? 'Insufficient evidence. Treat this as a prompt for manual review, not a confident finding.'
      : finding.synthesis,
  };
}

export function severityLabel(severity: string): string {
  return severity ? severity.charAt(0).toUpperCase() + severity.slice(1) : 'Unknown';
}
