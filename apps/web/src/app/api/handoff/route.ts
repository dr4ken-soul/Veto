import { NextResponse } from 'next/server';
import type { ClauseFinding } from '@veto/shared';
import { createSession, getDocument, getSession, putDocument, updateSession } from '@/lib/store';

export const runtime = 'nodejs';

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}

function safeId(value: unknown): string {
  return typeof value === 'string' && /^[A-Za-z0-9_-]{8,64}$/.test(value) ? value : '';
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const id = safeId(body.contextId);
    if (!id || !Array.isArray(body.findings)) {
      return NextResponse.json({ error: 'A valid handoff id and findings are required.' }, { status: 400 });
    }
    const name = String(body.documentName ?? 'Extension review').slice(0, 120);
    const document = {
      id,
      name,
      type: 'txt' as const,
      text: '',
      clauses: [],
      createdAt: new Date().toISOString(),
      isSample: false,
      storageMode: 'ephemeral' as const,
    };
    await putDocument(document);
    await createSession(document);
    await updateSession(id, { status: 'complete', findings: body.findings as ClauseFinding[] });
    return NextResponse.json({ id, findings: body.findings.length });
  } catch {
    return NextResponse.json({ error: 'Handoff could not be created.' }, { status: 400 });
  }
}

export async function GET(request: Request) {
  const id = safeId(new URL(request.url).searchParams.get('contextId'));
  const session = id ? await getSession(id) : undefined;
  const document = id ? await getDocument(id) : undefined;
  if (!session || !document) {
    return NextResponse.json({ error: 'Handoff unavailable. Run a scan in the extension again.' }, { status: 404 });
  }
  return NextResponse.json({ document, session });
}
