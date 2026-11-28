/** Local, explicit state machine for the side panel. No router, no global store. */

import type { ClauseFinding } from '@veto/shared';

export type ScanFailure = 'unsupported' | 'failed';

interface PanelBase {
  contextId: string;
  pageLabel: string;
}

export type PanelState =
  | ({ kind: 'collapsed' } & PanelBase)
  | ({ kind: 'scanning'; progress: number; supported: boolean } & PanelBase)
  | ({ kind: 'findings'; findings: ClauseFinding[] } & PanelBase)
  | ({ kind: 'detail'; findings: ClauseFinding[]; selectedId: string } & PanelBase)
  | ({ kind: 'error'; reason: ScanFailure; message: string } & PanelBase);

export type PanelEvent =
  | ({ type: 'SCAN_REQUEST'; supported: boolean } & PanelBase)
  | { type: 'PROGRESS'; value: number }
  | { type: 'SCAN_COMPLETE'; findings: ClauseFinding[] }
  | { type: 'SCAN_FAILED'; reason: ScanFailure; message: string }
  | { type: 'SELECT'; id: string }
  | { type: 'BACK' }
  | { type: 'COLLAPSE' }
  | { type: 'CANCEL' }
  | ({ type: 'RETRY' } & PanelBase);

export const UNSUPPORTED_MESSAGE =
  'This page does not contain enough contract text. Paste the contract into the web app instead.';
export const FAILED_MESSAGE =
  'The live scan could not finish. Nothing is stored. Check the AI key and try again.';

export function panelReducer(state: PanelState, event: PanelEvent): PanelState {
  switch (event.type) {
    case 'SCAN_REQUEST':
      return {
        kind: 'scanning',
        contextId: event.contextId,
        pageLabel: event.pageLabel,
        progress: 0,
        supported: event.supported,
      };

    case 'PROGRESS': {
      if (state.kind !== 'scanning') return state;
      const value = Number.isFinite(event.value) ? event.value : 0;
      return { ...state, progress: Math.max(0, Math.min(100, value)) };
    }

    case 'SCAN_COMPLETE': {
      if (state.kind !== 'scanning') return state;
      if (!state.supported) {
        return {
          kind: 'error',
          contextId: state.contextId,
          pageLabel: state.pageLabel,
          reason: 'unsupported',
          message: UNSUPPORTED_MESSAGE,
        };
      }
      return {
        kind: 'findings',
        contextId: state.contextId,
        pageLabel: state.pageLabel,
        findings: event.findings,
      };
    }

    case 'SCAN_FAILED': {
      if (state.kind !== 'scanning') return state;
      return {
        kind: 'error',
        contextId: state.contextId,
        pageLabel: state.pageLabel,
        reason: event.reason,
        message: event.message,
      };
    }

    case 'SELECT': {
      if (state.kind !== 'findings' && state.kind !== 'detail') return state;
      if (!state.findings.some((finding) => finding.id === event.id)) return state;
      return { ...state, kind: 'detail', selectedId: event.id };
    }

    case 'BACK':
      if (state.kind !== 'detail') return state;
      return {
        kind: 'findings',
        contextId: state.contextId,
        pageLabel: state.pageLabel,
        findings: state.findings,
      };

    case 'COLLAPSE':
    case 'CANCEL':
      if (event.type === 'CANCEL' && state.kind !== 'scanning') return state;
      return {
        kind: 'collapsed',
        contextId: state.contextId,
        pageLabel: state.pageLabel,
      };

    case 'RETRY':
      if (state.kind !== 'error') return state;
      return {
        kind: 'scanning',
        contextId: event.contextId,
        pageLabel: event.pageLabel,
        progress: 0,
        supported: true,
      };

    default:
      return state;
  }
}

export function selectedFinding(state: PanelState): ClauseFinding | undefined {
  if (state.kind !== 'detail') return undefined;
  return state.findings.find((finding) => finding.id === state.selectedId);
}
