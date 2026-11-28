import type { SourceSpan } from '@veto/shared';

export function referenceConfigured(): boolean {
  return Boolean(process.env.REFERENCE_INDEX_URL && process.env.REFERENCE_INDEX_API_KEY);
}

type TavilyResult = { title?: unknown; url?: unknown; content?: unknown };

export async function findReferences(query: string): Promise<SourceSpan[]> {
  const url = process.env.REFERENCE_INDEX_URL;
  const key = process.env.REFERENCE_INDEX_API_KEY;
  if (!url || !key) return [];

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        query: query.slice(0, 500),
        search_depth: 'basic',
        max_results: 2,
        include_answer: false,
        include_raw_content: false,
      }),
    });
    if (!response.ok) return [];
    const payload = await response.json();
    const results = Array.isArray(payload?.results) ? (payload.results as TavilyResult[]) : [];
    return results
      .filter((item) => typeof item.url === 'string' && item.url.startsWith('https://') && typeof item.content === 'string')
      .map((item, index) => ({
        sourceId: `reference-${index + 1}`,
        sourceType: 'reference' as const,
        text: String(item.content).slice(0, 500),
        label: `Reference: ${String(item.title || new URL(String(item.url)).hostname).slice(0, 90)}`,
        url: String(item.url),
      }));
  } catch {
    return [];
  }
}
