/**
 * Bundled demo data. These findings are mocked, never derived from page text.
 * Every provenance span is an excerpt of the bundled sample clause text, so
 * the demo still shows grounded, inspectable evidence with real offsets.
 */

import type { ClauseFinding, SourceSpan } from '@veto/shared';

export const MOCK_NOTE =
  'Mocked scan for demonstration. No page text is analysed, stored or uploaded.';

const LIABILITY =
  "The Provider's aggregate liability under this Agreement shall not exceed the fees paid in the three months preceding the claim. The Client waives any claim for indirect or consequential loss, including loss of profit, regardless of cause.";

const TERMINATION =
  "The Provider may terminate this Agreement for convenience upon seven days' written notice. The Client may terminate only for material breach that remains uncured for thirty days after written notice.";

const DATA =
  'The Provider may use Client data to improve its products and may share such data with affiliates for any lawful purpose. The Client consents to such processing on an ongoing basis.';

function contractSpan(
  sourceId: string,
  clauseId: string,
  label: string,
  fullText: string,
  quote: string,
): SourceSpan {
  const start = fullText.indexOf(quote);
  const safeStart = start >= 0 ? start : 0;
  return {
    sourceId,
    sourceType: 'contract',
    clauseId,
    text: quote,
    startOffset: safeStart,
    endOffset: safeStart + quote.length,
    label,
  };
}

export const MOCK_FINDINGS: ClauseFinding[] = [
  {
    id: 'finding-liability-cap',
    clauseId: '4.2',
    title: 'Narrow liability cap with a broad waiver',
    riskType: 'Liability',
    severity: 'high',
    confidence: 0.86,
    yourPosition:
      'The cap should exclude fraud, wilful misconduct and data breaches, and should not apply to payments already due. Consequential loss should be limited, not waived in full.',
    counterpartyLens:
      'The Provider wants a predictable, low ceiling on exposure and a clean exclusion of indirect losses. The three month fee measure keeps that ceiling small.',
    synthesis:
      'A capped liability clause is normal, but this one pairs a short fee period with a total waiver. Ask for carve-outs and a twelve month measure before accepting it.',
    recommendedRedline: {
      original: LIABILITY,
      proposed:
        "The Provider's aggregate liability shall not exceed the fees paid in the twelve months preceding the claim. The cap shall not apply to fraud, wilful misconduct, breach of confidentiality or data protection obligations.",
      rationale:
        'Widens the fee period and adds targeted carve-outs while leaving a commercial cap in place.',
    },
    provenance: [
      contractSpan(
        'demo-page',
        '4.2',
        'Clause 4.2, first sentence',
        LIABILITY,
        'shall not exceed the fees paid in the three months preceding the claim',
      ),
      contractSpan(
        'demo-page',
        '4.2',
        'Clause 4.2, second sentence',
        LIABILITY,
        'waives any claim for indirect or consequential loss',
      ),
    ],
    requiresHumanReview: true,
    insufficientEvidence: false,
  },
  {
    id: 'finding-termination-right',
    clauseId: '7.1',
    title: 'Termination right favours one side',
    riskType: 'Termination',
    severity: 'medium',
    confidence: 0.72,
    yourPosition:
      'Either party should be able to terminate for convenience on the same notice period, and the cure period should be equal.',
    counterpartyLens:
      'The Provider keeps an easy exit and requires you to prove a material breach and wait thirty days before you can leave.',
    synthesis:
      'The imbalance is visible in the notice periods alone. Mirror the convenience right and align the cure period.',
    recommendedRedline: {
      original: TERMINATION,
      proposed:
        "Either party may terminate this Agreement for convenience upon thirty days' written notice. Either party may terminate for material breach that remains uncured for thirty days after written notice.",
      rationale: 'Makes the exit right and cure period reciprocal.',
    },
    provenance: [
      contractSpan(
        'demo-page',
        '7.1',
        'Clause 7.1, Provider right',
        TERMINATION,
        'The Provider may terminate this Agreement for convenience upon seven days',
      ),
      contractSpan(
        'demo-page',
        '7.1',
        'Clause 7.1, Client right',
        TERMINATION,
        'The Client may terminate only for material breach',
      ),
    ],
    requiresHumanReview: true,
    insufficientEvidence: false,
  },
  {
    id: 'finding-data-use',
    clauseId: '9.3',
    title: 'Open ended data reuse and affiliate sharing',
    riskType: 'Data use',
    severity: 'critical',
    confidence: 0.91,
    yourPosition:
      'Client data should be used only to provide the service. Any product improvement or affiliate sharing needs a defined purpose and an opt out.',
    counterpartyLens:
      'The Provider wants unrestricted room to improve products and share data across its group without further consent requests.',
    synthesis:
      'The phrase for any lawful purpose is the main risk. Tie processing to the service, name the recipients and add a deletion timetable.',
    recommendedRedline: {
      original: DATA,
      proposed:
        'The Provider may use Client data solely to deliver the services. Any affiliate sharing must be limited to named recipients and subject to the same obligations. Product improvement uses de-identified data only.',
      rationale: 'Narrows purpose, names recipients and keeps a defined improvement path.',
    },
    provenance: [
      contractSpan(
        'demo-page',
        '9.3',
        'Clause 9.3, reuse',
        DATA,
        'use Client data to improve its products',
      ),
      contractSpan(
        'demo-page',
        '9.3',
        'Clause 9.3, sharing',
        DATA,
        'may share such data with affiliates for any lawful purpose',
      ),
    ],
    requiresHumanReview: true,
    insufficientEvidence: false,
  },
];
