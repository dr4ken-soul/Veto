export type RiskSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface SourceSpan {
  sourceId: string;
  sourceType: 'contract' | 'reference' | 'policy';
  clauseId?: string;
  text: string;
  startOffset?: number;
  endOffset?: number;
  url?: string;
  label: string;
}

export interface ClauseFinding {
  id: string;
  clauseId: string;
  title: string;
  riskType: string;
  severity: RiskSeverity;
  confidence: number;
  yourPosition: string;
  counterpartyLens: string;
  synthesis: string;
  recommendedRedline: { original: string; proposed: string; rationale: string };
  provenance: SourceSpan[];
  requiresHumanReview: boolean;
  insufficientEvidence?: boolean;
}

export interface ClauseBlock {
  id: string;
  index: number;
  heading?: string;
  text: string;
  startOffset: number;
  endOffset: number;
  riskLevel?: RiskSeverity;
}

export interface ContractDocument {
  id: string;
  name: string;
  type: 'pdf' | 'docx' | 'txt' | 'sample';
  text: string;
  clauses: ClauseBlock[];
  createdAt: string;
  isSample: boolean;
  storageMode: 'ephemeral' | 'opt_in_saved';
}

export interface ReviewSession {
  id: string;
  documentId: string;
  status: 'idle' | 'parsing' | 'ready' | 'analyzing' | 'complete' | 'error';
  findings: ClauseFinding[];
  selectedClauseId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExportPayload {
  reviewId: string;
  documentName: string;
  generatedAt: string;
  disclaimer: string;
  findings: ClauseFinding[];
}

export const designTokens = {
  bg: '#0B0D10',
  bgElevated: '#12161C',
  bgPanel: '#171C23',
  bgSoft: '#1D2430',
  text: '#F3F1EC',
  textMuted: '#B8B2A8',
  textDim: '#8A857D',
  accent: '#D94A3A',
  accentHover: '#E35B4C',
  success: '#7FB58A',
  warning: '#D9A441',
  info: '#8FB7C9',
  border: 'rgba(243,241,236,0.12)',
} as const;

export const DISCLAIMER = 'Not legal advice. You are responsible for reviewing changes before sharing or signing.';
