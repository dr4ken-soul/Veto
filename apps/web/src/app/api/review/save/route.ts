import { NextResponse } from 'next/server';
import { isDatabaseConfigured, listSavedReviews, saveReview } from '@/lib/db';
import { getDocument, getSession } from '@/lib/store';

export const runtime = 'nodejs';

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 });
}

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'DATABASE_URL is not configured. Saving is optional and disabled.' }, { status: 503 });
  }
  try {
    return NextResponse.json({ reviews: await listSavedReviews() });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not read saved reviews.';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}

export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'DATABASE_URL is not configured. Saving is optional and disabled.' }, { status: 503 });
  }
  try {
    const body = await request.json();
    const reviewId = String(body.reviewId ?? '');
    const document = await getDocument(reviewId);
    const session = await getSession(reviewId);
    if (!document || !session) {
      return NextResponse.json({ error: 'Review unavailable. Start a new review before saving.' }, { status: 404 });
    }
    const id = await saveReview({
      reviewId,
      documentName: document.name,
      payload: { document, session, findings: session.findings },
      summary: String(body.summary ?? ''),
    });
    return NextResponse.json({ id });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not save the review.';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
