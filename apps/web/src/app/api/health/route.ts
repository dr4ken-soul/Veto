import { NextResponse } from 'next/server';
import { isDatabaseConfigured } from '@/lib/db';
import { referenceConfigured } from '@/lib/references';

export const runtime = 'nodejs';

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}

/** Reports only whether credentials are present. Never returns values. */
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    aiProvider: process.env.AI_PROVIDER || 'groq',
    aiKeySet: Boolean(process.env.AI_API_KEY),
    aiModel: process.env.AI_MODEL || 'openai/gpt-oss-20b',
    referenceUrlSet: Boolean(process.env.REFERENCE_INDEX_URL),
    referenceKeySet: Boolean(process.env.REFERENCE_INDEX_API_KEY),
    databaseConfigured: isDatabaseConfigured(),
  });
}
