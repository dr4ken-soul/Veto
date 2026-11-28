import type { ContractDocument, ReviewSession } from '@veto/shared';

const documents = new Map<string, ContractDocument>();
const sessions = new Map<string, ReviewSession>();

export function putDocument(doc: ContractDocument): ContractDocument {
  documents.set(doc.id, doc);
  return doc;
}

export function getDocument(id: string): ContractDocument | undefined {
  return documents.get(id);
}

export function createSession(doc: ContractDocument): ReviewSession {
  const session: ReviewSession = {
    id: doc.id,
    documentId: doc.id,
    status: 'ready',
    findings: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  sessions.set(session.id, session);
  return session;
}

export function getSession(id: string): ReviewSession | undefined {
  return sessions.get(id);
}

export function updateSession(id: string, patch: Partial<ReviewSession>): ReviewSession | undefined {
  const current = sessions.get(id);
  if (!current) return undefined;
  const next = { ...current, ...patch, updatedAt: new Date().toISOString() };
  sessions.set(id, next);
  return next;
}

export function clearSession(id: string): boolean {
  sessions.delete(id);
  documents.delete(id);
  return true;
}

export function analyticsEvent(_name: string): void {
  // Veto does not log contract text or sensitive content.
}
