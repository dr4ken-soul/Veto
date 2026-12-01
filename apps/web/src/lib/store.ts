import type { ContractDocument, ReviewSession } from '@veto/shared';
import { getSqlOrNull } from './db';

// Local fallback for development without DATABASE_URL.
const localDocuments = new Map<string, ContractDocument>();
const localSessions = new Map<string, ReviewSession>();

const DB_TIMEOUT_MS = 2000;

async function timed<T>(promise: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => reject(new Error('Database operation timed out.')), DB_TIMEOUT_MS);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

// Tables are created once by the Supabase SQL migration. Avoid DDL on every request.
async function ensureSchema(): Promise<ReturnType<typeof getSqlOrNull> | null> {
  return getSqlOrNull();
}

export async function putDocument(doc: ContractDocument): Promise<ContractDocument> {
  localDocuments.set(doc.id, doc);
  const sql = await ensureSchema();
  if (sql) {
    try {
      await timed(sql`
        INSERT INTO veto_sessions (id, document, updated_at)
        VALUES (${doc.id}, ${sql.json(doc)}, NOW())
        ON CONFLICT (id) DO UPDATE SET document = EXCLUDED.document, updated_at = NOW()
      `);
    } catch {
      // Memory remains the fallback when the database is slow or unavailable.
    }
  }
  return doc;
}

export async function getDocument(id: string): Promise<ContractDocument | undefined> {
  const sql = await ensureSchema();
  if (!sql) return localDocuments.get(id);
  try {
    const rows = await timed(sql`SELECT document FROM veto_sessions WHERE id = ${id}`);
    if (!rows.length) return localDocuments.get(id);
    const raw = rows[0].document;
    const document = (typeof raw === 'string' ? JSON.parse(raw) : raw) as ContractDocument;
    localDocuments.set(id, document);
    return document;
  } catch {
    return localDocuments.get(id);
  }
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
    try {
      await timed(sql`
        INSERT INTO veto_sessions (id, document, session, updated_at)
        VALUES (${doc.id}, ${sql.json(doc)}, ${sql.json(session)}, NOW())
        ON CONFLICT (id) DO UPDATE SET document = EXCLUDED.document, session = EXCLUDED.session, updated_at = NOW()
      `);
    } catch {
      // Memory remains the fallback when the database is slow or unavailable.
    }
  }
  return session;
}

export async function getSession(id: string): Promise<ReviewSession | undefined> {
  const sql = await ensureSchema();
  if (!sql) return localSessions.get(id);
  try {
    const rows = await timed(sql`SELECT session FROM veto_sessions WHERE id = ${id}`);
    if (!rows.length || !rows[0].session) return localSessions.get(id);
    const raw = rows[0].session;
    const session = (typeof raw === 'string' ? JSON.parse(raw) : raw) as ReviewSession;
    localSessions.set(id, session);
    return session;
  } catch {
    return localSessions.get(id);
  }
}

export async function updateSession(id: string, patch: Partial<ReviewSession>): Promise<ReviewSession | undefined> {
  const current = (await getSession(id)) ?? localSessions.get(id);
  if (!current) return undefined;
  const next = { ...current, ...patch, updatedAt: new Date().toISOString() };
  localSessions.set(id, next);
  const sql = await ensureSchema();
  if (sql) {
    try {
      await timed(sql`UPDATE veto_sessions SET session = ${sql.json(next)}, updated_at = NOW() WHERE id = ${id}`);
    } catch {
      // Return the in-memory update even if persistence is unavailable.
    }
  }
  return next;
}

export async function clearSession(id: string): Promise<boolean> {
  localSessions.delete(id);
  localDocuments.delete(id);
  const sql = await ensureSchema();
  if (sql) {
    try {
      await timed(sql`DELETE FROM veto_sessions WHERE id = ${id}`);
    } catch {
      // Local state is already cleared.
    }
  }
  return true;
}

export function analyticsEvent(_name: string): void {
  // Veto does not log contract text or sensitive content.
}
