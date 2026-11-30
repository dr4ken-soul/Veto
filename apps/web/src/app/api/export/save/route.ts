import { NextResponse } from 'next/server';
import { storageConfigured, uploadExport } from '@/lib/storage';

export const runtime = 'nodejs';

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}

export async function POST(request: Request) {
  if (!storageConfigured()) {
    return NextResponse.json({ error: 'Storage is not configured. Add SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and STORAGE_BUCKET.' }, { status: 503 });
  }
  try {
    const body = await request.json();
    const name = String(body.fileName ?? `veto-export-${Date.now()}.md`).slice(0, 120);
    const object = await uploadExport(name, String(body.content ?? ''), String(body.mime ?? 'text/markdown'));
    return NextResponse.json({ object });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Upload failed.';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
