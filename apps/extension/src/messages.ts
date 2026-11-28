/** Message contract shared by the content script, background and side panel. */

import { isSafeContextId } from './handoff';

export const MSG_REVIEW_PAGE = 'veto:review-page' as const;
export const MSG_SCAN_REQUEST = 'veto:scan-request' as const;
export const MSG_PANEL_READY = 'veto:panel-ready' as const;
export const MSG_OPEN_WEB = 'veto:open-web' as const;

/** Short-lived handoff slot, keyed by an opaque context id only. */
export const PENDING_SCAN_KEY = '***';
export const PENDING_SCAN_TTL_MS = 60_000;

export interface ReviewPageMessage {
  type: typeof MSG_REVIEW_PAGE;
  contextId: string;
  pageLabel: string;
  supported: boolean;
}

export interface ScanRequestMessage {
  type: typeof MSG_SCAN_REQUEST;
  contextId: string;
  pageLabel: string;
  supported: boolean;
}

export interface PanelReadyMessage {
  type: typeof MSG_PANEL_READY;
}

export interface OpenWebMessage {
  type: typeof MSG_OPEN_WEB;
  contextId: string;
}

export type VetoMessage =
  | ReviewPageMessage
  | ScanRequestMessage
  | PanelReadyMessage
  | OpenWebMessage;

interface ScanPayload extends Record<string, unknown> {
  contextId: unknown;
  pageLabel: unknown;
  supported: unknown;
}

function isScanPayload(value: Record<string, unknown>): value is ScanPayload {
  return (
    isSafeContextId(value.contextId) &&
    typeof value.pageLabel === 'string' &&
    value.pageLabel.length <= 80 &&
    typeof value.supported === 'boolean'
  );
}

export function isVetoMessage(value: unknown): value is VetoMessage {
  if (typeof value !== 'object' || value === null) return false;
  const message = value as Record<string, unknown>;
  switch (message.type) {
    case MSG_REVIEW_PAGE:
    case MSG_SCAN_REQUEST:
      return isScanPayload(message);
    case MSG_PANEL_READY:
      return true;
    case MSG_OPEN_WEB:
      return isSafeContextId(message.contextId);
    default:
      return false;
  }
}

export function isReviewPageMessage(value: unknown): value is ReviewPageMessage {
  return isVetoMessage(value) && value.type === MSG_REVIEW_PAGE;
}

export function isScanRequestMessage(value: unknown): value is ScanRequestMessage {
  return isVetoMessage(value) && value.type === MSG_SCAN_REQUEST;
}

export function isOpenWebMessage(value: unknown): value is OpenWebMessage {
  return isVetoMessage(value) && value.type === MSG_OPEN_WEB;
}

export function makeScanRequest(
  contextId: string,
  pageLabel: string,
  supported: boolean,
): ScanRequestMessage {
  return { type: MSG_SCAN_REQUEST, contextId, pageLabel, supported };
}
