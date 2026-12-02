/** Live scan: reads the active page and runs the same AI route the web app uses. */

import type { ClauseBlock, ClauseFinding } from '@veto/shared';
import { browser } from 'wxt/browser';
import { getWebBaseUrl } from './handoff';

export class ScanUnsupportedError extends Error {
  constructor() {
    super('This page does not contain enough contract text to review. Paste the contract into the web app instead.');
    this.name = 'ScanUnsupportedError';
  }
}

type Progress = (value: number) => void;

async function pageText(): Promise<string> {
  const tabs = await browser.tabs.query({ active: true, currentWindow: true });
  const tabId = tabs[0]?.id;
  if (tabId === undefined) throw new Error('No active page could be read. Open the contract page and try again.');
  const injected = await browser.scripting.executeScript({
    target: { tabId },
    func: () => document.body.innerText.slice(0, 200000),
  });
  return String(injected[0]?.result ?? '').trim();
}

export async function liveScan(contextId: string, pageLabel: string, onProgress: Progress, signal: AbortSignal, redactText = false): Promise<ClauseFinding[]> {
  onProgress(8);
  const text = await pageText();
  if (text.length < 80) throw new ScanUnsupportedError();

  const base = getWebBaseUrl();
  onProgress(24);
  const reviewResponse = await fetch(`${base}/api/review`, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, name: `${pageLabel} page`, type: 'txt' }),
  });
  if (!reviewResponse.ok) {
    const payload = await reviewResponse.json().catch(() => ({}));
    throw new Error(payload?.error ?? 'The contract could not be loaded. Paste it into the web app instead.');
  }
  const review = await reviewResponse.json();
  const clauses = (review?.document?.clauses ?? []).slice(0, 4) as ClauseBlock[];
  const reviewId = String(review?.document?.id ?? '');
  if (!clauses.length || !reviewId) throw new ScanUnsupportedError();

  const findings: ClauseFinding[] = [];
  for (let index = 0; index < clauses.length; index += 1) {
    if (signal.aborted) throw new Error('Scan cancelled.');
    onProgress(24 + Math.round(((index + 1) / clauses.length) * 72));
    const response = await fetch(`${base}/api/analyze`, {
      method: 'POST',
      signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reviewId, clauseId: clauses[index].id, redactText }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || !payload?.finding) {
      throw new Error(payload?.error ?? 'The live analysis could not finish. Check the AI key and try again.');
    }
    findings.push(payload.finding as ClauseFinding);
  }
  onProgress(96);
  const handoff = await fetch(`${base}/api/handoff`, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contextId, findings, clauses, documentName: `${pageLabel} page` }),
  });
  if (!handoff.ok) throw new Error('The web workspace could not receive the findings. Try again.');
  onProgress(100);
  return findings;
}

export async function clearScan(contextId: string, signal: AbortSignal): Promise<void> {
  await fetch(`${getWebBaseUrl()}/api/review?id=${encodeURIComponent(contextId)}`, { method: 'DELETE', signal });
}
