import type { ClauseBlock, ContractDocument } from '@veto/shared';

export const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED = ['pdf', 'docx', 'txt'] as const;
export type UploadKind = (typeof ALLOWED)[number];

export function extensionOf(name: string): string {
  return name.split('.').pop()?.toLowerCase() ?? '';
}

export function validateUpload(name: string, size: number): string | null {
  const ext = extensionOf(name);
  if (!ALLOWED.includes(ext as UploadKind)) {
    return 'Unsupported file type. Use a PDF, DOCX or TXT file, or paste the contract text.';
  }
  if (size > MAX_FILE_BYTES) {
    return 'The file is larger than 10 MB. Paste the contract text or upload a smaller file.';
  }
  if (size === 0) {
    return 'The file is empty. Choose a file that contains contract text.';
  }
  return null;
}

export function splitClauses(text: string): ClauseBlock[] {
  const clauses: ClauseBlock[] = [];
  const heading = /^(\d+(?:\.\d+)*)\.?\s+([^\n]{2,90})$/gm;
  const markers: { index: number; start: number; label: string; heading?: string }[] = [];
  let match: RegExpExecArray | null;
  let firstText = 0;
  while ((match = heading.exec(text)) !== null) {
    if (match.index === 0) firstText = match.index + match[0].length;
    markers.push({ index: match.index, start: match.index + match[0].length, label: match[1], heading: match[2].trim() });
  }
  if (markers.length === 0) {
    const body = text.trim();
    if (!body) return clauses;
    clauses.push({ id: 'clause-1', index: 1, heading: 'Full text', text: body, startOffset: 0, endOffset: text.length });
    return clauses;
  }
  if (firstText === 0 && markers[0].index !== 0) firstText = markers[0].index;
  const preamble = text.slice(0, markers[0].index).trim();
  if (preamble) {
    const start = 0;
    const end = start + preamble.length;
    clauses.push({ id: 'clause-0', index: 0, heading: 'Preamble', text: preamble, startOffset: start, endOffset: end });
  }
  markers.forEach((m, i) => {
    const end = i + 1 < markers.length ? markers[i + 1].index : text.length;
    const slice = text.slice(m.start, end);
    const leading = slice.length - slice.trimStart().length;
    const start = m.start + leading;
    const body = text.slice(start, end).trim();
    clauses.push({
      id: `clause-${m.label.replace(/\./g, '-')}`,
      index: i + 1,
      heading: m.heading,
      text: body,
      startOffset: start,
      endOffset: start + body.length,
    });
  });
  return clauses;
}

export function parseContract(text: string, name: string, type: ContractDocument['type']): ContractDocument {
  const clean = text.replace(/\r\n/g, '\n').trim();
  return {
    id: `review-${Date.now().toString(36)}`,
    name: name || 'Untitled contract',
    type,
    text: clean,
    clauses: splitClauses(clean),
    createdAt: new Date().toISOString(),
    isSample: type === 'sample',
    storageMode: 'ephemeral',
  };
}

export async function extractText(file: File): Promise<string> {
  const ext = extensionOf(file.name);
  if (ext === 'txt') return file.text();
  if (ext === 'docx') {
    const mammoth = await import('mammoth/mammoth.browser');
    const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return result.value;
  }
  if (ext === 'pdf') {
    const pdfjs = await import('pdfjs-dist');
    pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();
    const doc = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
    const parts: string[] = [];
    for (let page = 1; page <= doc.numPages; page += 1) {
      const content = await (await doc.getPage(page)).getTextContent();
      parts.push(content.items.map((item) => ('str' in item ? item.str : '')).join(' '));
    }
    return parts.join('\n\n');
  }
  throw new Error('Unsupported file type. Use a PDF, DOCX or TXT file, or paste the contract text.');
}
