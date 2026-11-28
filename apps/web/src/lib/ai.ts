import type { ClauseBlock, ClauseFinding, ContractDocument, SourceSpan } from '@veto/shared';
import { validateFinding } from './provenance';

export class AiNotConfiguredError extends Error {
  constructor() {
    super('Live analysis is not configured. Set AI_API_KEY to your Groq key in apps/web/.env or in the Vercel project environment to enable the stress test.');
    this.name = 'AiNotConfiguredError';
  }
}

export function redact(text: string): string {
  return text
    .replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[email]')
    .replace(/\b(?:\+?\d[\s().-]?){7,}\d/g, '[number]');
}

export interface AnalyzeInput {
  document: ContractDocument;
  clause: ClauseBlock;
  redactText?: boolean;
  references?: SourceSpan[];
}

export interface ProviderConfig {
  id: string;
  base: string;
  model: string;
}

export function resolveProviderConfig(): ProviderConfig {
  const id = (process.env.AI_PROVIDER || 'groq').trim().toLowerCase();
  if (id === 'groq') {
    return { id, base: 'https://api.groq.com/openai/v1', model: 'openai/gpt-oss-20b' };
  }
  if (id === 'openai') {
    return { id, base: 'https://api.openai.com/v1', model: 'gpt-4o-mini' };
  }
  if (process.env.AI_BASE_URL) {
    return { id, base: process.env.AI_BASE_URL, model: process.env.AI_MODEL || '' };
  }
  throw new Error(`Unsupported AI_PROVIDER "${id}". Use groq or openai, or set AI_BASE_URL for an OpenAI-compatible endpoint.`);
}

const SYSTEM = `You are Veto, a contract clause stress tester. You are not a lawyer and you do not give legal advice.
Return only a JSON object with this shape:
{"title":string,"riskType":string,"severity":"low"|"medium"|"high"|"critical","confidence":number between 0 and 1,"yourPosition":string,"counterpartyLens":string,"synthesis":string,"recommendedRedline":{"original":string,"proposed":string,"rationale":string},"provenance":[{"sourceId":string,"sourceType":"contract"|"reference","text":string,"label":string,"url"?:string}],"requiresHumanReview":boolean}
Rules: every finding needs at least one provenance entry with sourceType contract and text quoted verbatim from the clause. You may also cite reference text verbatim with sourceType reference and the exact url supplied. Never invent a url. quote provenance.text verbatim from the clause text provided using a span of at least 8 characters. Never invent citations, statutes or case law. Never present certainty. Keep each explanation short and specific to this clause. The two lenses must argue genuine opposing interests. Use British English and no em dashes.`;

export async function analyseClause(input: AnalyzeInput): Promise<ClauseFinding> {
  const key = process.env.AI_API_KEY;
  if (!key) throw new AiNotConfiguredError();
  const config = resolveProviderConfig();
  const base = (process.env.AI_BASE_URL || config.base).replace(/\/$/, '');
  const model = process.env.AI_MODEL || config.model;
  if (!model) throw new Error('Set AI_MODEL for the configured AI_BASE_URL before running a stress test.');
  const clauseText = input.redactText ? redact(input.clause.text) : input.clause.text;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 60000);
  try {
    const response = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SYSTEM },
          {
            role: 'user',
            content: `Contract: ${input.document.name}\nClause id: ${input.clause.id}\nClause heading: ${input.clause.heading ?? 'None'}\nClause text:\n${clauseText}${input.references?.length ? `\n\nReference passages supplied by the reference service. Each is a web page, not legal authority. Cite only verbatim text with its url:\n${input.references.map((ref) => `[${ref.label}] ${ref.url}\n${ref.text}`).join('\n\n')}` : ''}`,
          },
        ],
      }),
    });
    if (!response.ok) {
      throw new Error(`AI provider returned HTTP ${response.status}. Check AI_API_KEY, AI_MODEL and AI_BASE_URL.`);
    }
    const payload = await response.json();
    const content = payload?.choices?.[0]?.message?.content;
    if (typeof content !== 'string') throw new Error('The AI provider returned no analysis. Retry the stress test.');
    const raw = JSON.parse(content) as Partial<ClauseFinding>;
    const finding: ClauseFinding = {
      id: `finding-${Date.now().toString(36)}`,
      clauseId: input.clause.id,
      title: String(raw.title ?? 'Clause review').slice(0, 120),
      riskType: String(raw.riskType ?? 'Unspecified risk').slice(0, 120),
      severity: ['low', 'medium', 'high', 'critical'].includes(raw.severity ?? '') ? raw.severity! : 'medium',
      confidence: Number(raw.confidence) || 0,
      yourPosition: String(raw.yourPosition ?? ''),
      counterpartyLens: String(raw.counterpartyLens ?? ''),
      synthesis: String(raw.synthesis ?? ''),
      recommendedRedline: {
        original: String(raw.recommendedRedline?.original ?? input.clause.text),
        proposed: String(raw.recommendedRedline?.proposed ?? ''),
        rationale: String(raw.recommendedRedline?.rationale ?? ''),
      },
      provenance: Array.isArray(raw.provenance) ? (raw.provenance as ClauseFinding['provenance']) : [],
      requiresHumanReview: Boolean(raw.requiresHumanReview),
    };
    return validateFinding(finding, input.document, input.references ?? [], input.clause);
  } finally {
    clearTimeout(timer);
  }
}
