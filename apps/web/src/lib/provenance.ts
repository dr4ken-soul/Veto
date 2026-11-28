import type { ClauseFinding, ContractDocument, SourceSpan } from '@veto/shared';

export function validateFinding(finding: ClauseFinding, document: ContractDocument): ClauseFinding {
  const valid: SourceSpan[] = [];
  for (const span of finding.provenance ?? []) {
    if (span.sourceType === 'reference') {
      const url = (span.url ?? '').trim();
      const refText = (span.text ?? '').trim();
      if (url.startsWith('https://') && refText.length >= 8) valid.push({ ...span, text: refText, url });
      continue;
    }
    if (span.sourceType !== 'contract') continue;
    const text = (span.text ?? '').trim();
    if (text.length < 8) continue;
    const idx = document.text.indexOf(text);
    if (idx < 0) continue;
    valid.push({
      ...span,
      sourceType: 'contract',
      startOffset: idx,
      endOffset: idx + text.length,
    });
  }
  if (valid.length === 0 || !valid.some((span) => span.sourceType === 'contract')) {
    return {
      ...finding,
      provenance: [],
      confidence: Math.min(Number.isFinite(finding.confidence) ? finding.confidence : 0, 0.35),
      requiresHumanReview: true,
      insufficientEvidence: true,
      synthesis: 'Insufficient evidence. The analysis did not cite a span in this contract. Treat this as a prompt for manual review, not a finding.',
    };
  }
  const confidence = Math.max(0, Math.min(1, Number(finding.confidence) || 0));
  return {
    ...finding,
    provenance: valid,
    confidence,
    requiresHumanReview: finding.requiresHumanReview || confidence < 0.7,
    insufficientEvidence: false,
  };
}

export function severityLabel(severity: string): string {
  return severity ? severity.charAt(0).toUpperCase() + severity.slice(1) : 'Unknown';
}
