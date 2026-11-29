import { NextResponse } from 'next/server';
import { parseContract } from '@/lib/parsing';
import { sampleContract } from '@/lib/sample';
import { clearSession, createSession, getDocument, getSession, putDocument, updateSession } from '@/lib/store';
import type { ContractDocument } from '@veto/shared';

export const runtime = 'nodejs';

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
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
    await putDocument(doc);
    const session = await createSession(doc);
    return NextResponse.json({ document: doc, session });
  } catch {
    return NextResponse.json({ error: 'Could not read that contract. Paste the text instead and try again.' }, { status: 400 });
  }
}

export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get('id') ?? '';
  const session = await getSession(id);
  const document = await getDocument(id);
  if (!session || !document) {
    return NextResponse.json({ error: 'Review unavailable. Load a sample contract or upload a contract to start again.' }, { status: 404 });
  }
  return NextResponse.json({ document, session });
}

export async function DELETE(request: Request) {
  const id = new URL(request.url).searchParams.get('id') ?? '';
  if (!id) return NextResponse.json({ error: 'No review id supplied.' }, { status: 400 });
  await clearSession(id);
  return NextResponse.json({ cleared: true });
}
