import postgres from 'postgres';

export type SavedReview = {
  id: string;
  reviewId: string;
  documentName: string;
  payload: unknown;
  createdAt: string;
};

let client: ReturnType<typeof postgres> | undefined;

export function getSqlOrNull() {
  return process.env.DATABASE_URL ? getSql() : null;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function getSql() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set. Add your Supabase transaction pooler connection string to enable saving.');
  }
  if (!client) {
    // Supabase transaction pooler needs prepare disabled and one connection per serverless invocation.
    client = postgres(process.env.DATABASE_URL, { max: 1, prepare: false, ssl: 'require', connect_timeout: 5 });
  }
  return client;
}

export async function ensureSchema(): Promise<void> {
  const sql = getSql();
  await sql`
    CREATE TABLE IF NOT EXISTS veto_reviews (
      id TEXT PRIMARY KEY,
      review_id TEXT NOT NULL,
      document_name TEXT NOT NULL,
      payload JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}

export async function saveReview(input: {
  reviewId: string;
  documentName: string;
  payload: Record<string, unknown>;
  summary: string;
}): Promise<string> {
  const sql = getSql();
  const id = `save-${Date.now().toString(36)}`;
  const reviewId = String(input.reviewId ?? '');
  const documentName = String(input.documentName ?? 'Untitled contract');
  const payload = JSON.stringify({
    document: input.payload?.document ?? null,
    session: input.payload?.session ?? null,
    findings: input.payload?.findings ?? null,
    summary: String(input.summary ?? ''),
  });
  await sql`
    INSERT INTO veto_reviews (id, review_id, document_name, payload)
    VALUES (${id}, ${reviewId}, ${documentName}, ${sql.json(JSON.parse(payload))})
  `;
  return id;
}

export async function deleteSavedReview(id: string): Promise<void> {
  const sql = getSql();
  await sql`DELETE FROM veto_reviews WHERE id = ${id}`;
}

export async function listSavedReviews(limit = 20): Promise<{ id: string; documentName: string; createdAt: string }[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT id, document_name, created_at FROM veto_reviews ORDER BY created_at DESC LIMIT ${limit}
  `;
  return rows.map((row) => ({
    id: String(row.id),
    documentName: String(row.document_name),
    createdAt: new Date(row.created_at).toISOString(),
  }));
}
