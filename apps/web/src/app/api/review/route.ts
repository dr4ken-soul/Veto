import { NextResponse } from 'next/server';
import { parseContract } from '@/lib/parsing';
import { sampleContract } from '@/lib/sample';
import { clearSession, createSession, getDocument, getSession, putDocument } from '@/lib/store';
import type { ContractDocument, ReviewSession } from '@veto/shared';

export const runtime = 'nodejs';
const NO_STORE = { 'Cache-Control': 'no-store' };

function fallbackSession(doc: ContractDocument): ReviewSession {
  return {
    id: doc.id,
    documentId: doc.id,
    status: 'ready',
    findings: [],
    createdAt: doc.createdAt,
    updatedAt: doc.createdAt,
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    let doc: ContractDocument;
    if (body.sample) {
      doc = sampleContract();
    } else {
      const text = typeof body.text === 'string' ? body.text : '';
      if (text.trim().length < 40) {
        return NextResponse.json({ error: 'Paste at least 40 characters of contract text, or load the sample contract.' }, { status: 400 });
      }
      doc = parseContract(text.slice(0, 500000), String(body.name ?? 'Uploaded contract'), body.type ?? 'txt');
    }
    // The bundled sample is deterministic; GET can rebuild it, so skip storage entirely.
    if (body.sample) {
      return NextResponse.json({ document: doc, session: fallbackSession(doc) }, { headers: NO_STORE });
    }
    try {
      await putDocument(doc);
      const session = await createSession(doc);
      return NextResponse.json({ document: doc, session }, { headers: NO_STORE });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'The review could not be stored.';
      return NextResponse.json({ error: message }, { status: 503, headers: NO_STORE });
    }
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'Could not read that contract.';
    return NextResponse.json({ error: `Could not read that contract. ${detail}` }, { status: 400, headers: NO_STORE });
  }
}

export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get('id') ?? '';
  if (id === 'sample-nda') {
    const doc = sampleContract();
    const session = fallbackSession(doc);
    try {
      const stored = await getSession(id);
      if (stored && Array.isArray(stored.findings)) session.findings = stored.findings;
    } catch {
      // Persistence is optional; the deterministic document still works.
    }
    return NextResponse.json({ document: doc, session }, { headers: NO_STORE });
  }
  let session: ReviewSession | undefined;
  let document: ContractDocument | undefined;
  try {
    session = await getSession(id);
    document = await getDocument(id);
  } catch {
    // Fall through; the sample can be reconstructed without persistence.
  }
  if ((!session || !document) && id === 'sample-nda') {
    const doc = sampleContract();
    return NextResponse.json({ document: doc, session: fallbackSession(doc) }, { headers: NO_STORE });
  }
  if (!session || !document) {
    return NextResponse.json({ error: 'Review unavailable. Load a sample contract or upload a contract to start again.' }, { status: 404, headers: NO_STORE });
  }
  return NextResponse.json({ document, session }, { headers: NO_STORE });
}

export async function DELETE(request: Request) {
  const id = new URL(request.url).searchParams.get('id') ?? '';
  if (!id) return NextResponse.json({ error: 'No review id supplied.' }, { status: 400 });
  await clearSession(id);
  return NextResponse.json({ cleared: true }, { headers: NO_STORE });
}
