import type { ContractDocument, ReviewSession } from '@veto/shared';
import { getSqlOrNull } from './db';

// Local fallback for development without DATABASE_URL.
const localDocuments = new Map<string, ContractDocument>();
const localSessions = new Map<string, ReviewSession>();
let schemaReady = false;

async function ensureSchema(): Promise<ReturnType<typeof getSqlOrNull> | null> {
  const sql = getSqlOrNull();
  if (!sql) return null;
  if (!schemaReady) {
    await sql`
      CREATE TABLE IF NOT EXISTS veto_sessions (
        id TEXT PRIMARY KEY,
        document JSONB NOT NULL,
        session JSONB,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    schemaReady = true;
  }
  return sql;
}

export async function putDocument(doc: ContractDocument): Promise<ContractDocument> {
  localDocuments.set(doc.id, doc);
  const sql = await ensureSchema();
  if (sql) {
    await sql`
      INSERT INTO veto_sessions (id, document, updated_at)
      VALUES (${doc.id}, ${JSON.stringify(doc)}, NOW())
      ON CONFLICT (id) DO UPDATE SET document = EXCLUDED.document, updated_at = NOW()
    `;
  }
  return doc;
}

export async function getDocument(id: string): Promise<ContractDocument | undefined> {
  const sql = await ensureSchema();
  if (!sql) return localDocuments.get(id);
  const rows = await sql`SELECT document FROM veto_sessions WHERE id = ${id}`;
  if (!rows.length) return undefined;
  const document = rows[0].document as ContractDocument;
  localDocuments.set(id, document);
  return document;
}

export async function createSession(doc: ContractDocument): Promise<ReviewSession> {
  const session: ReviewSession = {
    id: doc.id,
    documentId: doc.id,
    status: 'ready',
    findings: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  localSessions.set(session.id, session);
  const sql = await ensureSchema();
  if (sql) {
    await sql`
      INSERT INTO veto_sessions (id, document, session, updated_at)
      VALUES (${doc.id}, ${JSON.stringify(doc)}, ${JSON.stringify(session)}, NOW())
      ON CONFLICT (id) DO UPDATE SET document = EXCLUDED.document, session = EXCLUDED.session, updated_at = NOW()
    `;
  }
  return session;
}

export async function getSession(id: string): Promise<ReviewSession | undefined> {
  const sql = await ensureSchema();
  if (!sql) return localSessions.get(id);
  const rows = await sql`SELECT session FROM veto_sessions WHERE id = ${id}`;
  if (!rows.length || !rows[0].session) return undefined;
  const session = rows[0].session as ReviewSession;
  localSessions.set(id, session);
  return session;
}

export async function updateSession(id: string, patch: Partial<ReviewSession>): Promise<ReviewSession | undefined> {
  const current = (await getSession(id)) ?? localSessions.get(id);
  if (!current) return undefined;
  const next = { ...current, ...patch, updatedAt: new Date().toISOString() };
  localSessions.set(id, next);
  const sql = await ensureSchema();
  if (sql) {
    await sql`UPDATE veto_sessions SET session = ${JSON.stringify(next)}, updated_at = NOW() WHERE id = ${id}`;
  }
  return next;
}

export async function clearSession(id: string): Promise<boolean> {
  localSessions.delete(id);
  localDocuments.delete(id);
  const sql = await ensureSchema();
  if (sql) await sql`DELETE FROM veto_sessions WHERE id = ${id}`;
  return true;
}

export function analyticsEvent(_name: string): void {
  // Veto does not log contract text or sensitive content.
}
