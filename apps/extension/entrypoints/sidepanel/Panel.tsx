/** Veto side panel UI. Every state is driven by the local state machine. */

import { DISCLAIMER, type ClauseFinding, type RiskSeverity } from '@veto/shared';
import { useEffect, useReducer, useState, type ReactNode } from 'react';
import { browser } from 'wxt/browser';
import { newContextId } from '../../src/handoff';
import {
  isScanRequestMessage,
  MSG_OPEN_WEB,
  MSG_PANEL_READY,
} from '../../src/messages';
import { clearScan, liveScan, ScanUnsupportedError } from '../../src/live-scan';
import {
  panelReducer,
  selectedFinding,
  type PanelState,
} from './state-machine';

function Chip({
  tone,
  children,
  title,
}: {
  tone: RiskSeverity | 'confidence' | 'neutral';
  children: ReactNode;
  title?: string;
}) {
  return (
    <span className={`chip chip--${tone}`} title={title}>
      {children}
    </span>
  );
}

function severityLabel(severity: RiskSeverity): string {
  return `${severity.charAt(0).toUpperCase()}${severity.slice(1)}`;
}

function scanStep(progress: number): string {
  if (progress < 34) return 'Reading clauses';
  if (progress < 68) return 'Checking both lenses';
  return 'Building provenance';
}

function statusFor(state: PanelState): string {
  switch (state.kind) {
    case 'collapsed':
      return 'Veto is ready. Scan this contract or open the web app.';
    case 'scanning':
      return `Scanning, ${scanStep(state.progress)}, ${Math.round(state.progress)} percent complete.`;
    case 'findings':
      return `Scan complete. ${state.findings.length} clauses flagged.`;
    case 'detail': {
      const finding = selectedFinding(state);
      return finding ? `Showing clause ${finding.clauseId}.` : 'Finding unavailable.';
    }
    case 'error':
      return state.message;
    default:
      return '';
  }
}

function FindingCard({
  finding,
  selected,
  onSelect,
}: {
  finding: ClauseFinding;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        className="finding-card"
        onClick={onSelect}
        aria-current={selected ? 'true' : undefined}
        aria-label={`Open finding: ${finding.title}, clause ${finding.clauseId}, ${finding.severity} severity, confidence ${finding.confidence.toFixed(2)}`}
      >
        <span className="finding-card__head">
          <span className="mono">Clause {finding.clauseId}</span>
          <span className="finding-card__risk">{finding.riskType}</span>
        </span>
        <span className="finding-card__title">{finding.title}</span>
        <span className="finding-card__chips">
          <Chip tone={finding.severity}>{severityLabel(finding.severity)}</Chip>
          <Chip tone="confidence" title="Model confidence, 0 to 1">
            Confidence {finding.confidence.toFixed(2)}
          </Chip>
        </span>
      </button>
    </li>
  );
}

function ProvenanceList({ finding }: { finding: ClauseFinding }) {
  if (finding.provenance.length === 0) {
    return (
      <p className="notice">
        Insufficient evidence. No contract span was captured for this finding.
      </p>
    );
  }
  return (
    <ol className="provenance" aria-label="Contract source spans">
      {finding.provenance.map((span) => (
        <li key={`${span.sourceId}-${span.startOffset ?? 0}`} className="provenance__item">
          <p className="provenance__label">{span.label}</p>
          <blockquote className="provenance__quote">{span.text}</blockquote>
          <p className="mono provenance__offsets">
            {typeof span.startOffset === 'number' && typeof span.endOffset === 'number'
              ? `chars ${span.startOffset} to ${span.endOffset}`
              : 'contract span'}
          </p>
        </li>
      ))}
    </ol>
  );
}

export default function Panel() {
  const [state, dispatch] = useReducer(panelReducer, undefined, (): PanelState => ({
    kind: 'collapsed',
    contextId: newContextId(),
    pageLabel: 'This page',
  }));
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [redact, setRedact] = useState(false);

  useEffect(() => {
    const onMessage = (message: unknown) => {
      if (isScanRequestMessage(message)) {
        dispatch({
          type: 'SCAN_REQUEST',
          contextId: message.contextId,
          pageLabel: message.pageLabel,
          supported: message.supported,
        });
      }
    };
    browser.runtime.onMessage.addListener(onMessage);
    void browser.runtime
      .sendMessage(MSG_PANEL_READY)
      .then((response: unknown) => {
        if (isScanRequestMessage(response)) {
          dispatch({
            type: 'SCAN_REQUEST',
            contextId: response.contextId,
            pageLabel: response.pageLabel,
            supported: response.supported,
          });
        }
      })
      .catch(() => {
        /* The panel still works with its local controls. */
      });
    return () => {
      browser.runtime.onMessage.removeListener(onMessage);
    };
  }, []);

  useEffect(() => {
    if (state.kind !== 'scanning') return;
    const controller = new AbortController();
    liveScan(state.contextId, state.pageLabel, (value) => dispatch({ type: 'PROGRESS', value }), controller.signal, redact)
      .then((findings) => dispatch({ type: 'SCAN_COMPLETE', findings }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const unsupported = error instanceof ScanUnsupportedError;
        dispatch({
          type: 'SCAN_FAILED',
          reason: unsupported ? 'unsupported' : 'failed',
          message: error instanceof Error ? error.message : 'The live scan could not finish.',
        });
      });
    return () => controller.abort();
  }, [state.kind, state.contextId, state.pageLabel]);

  function startScan() {
    setActionMessage(null);
    dispatch({
      type: 'SCAN_REQUEST',
      contextId: newContextId(),
      pageLabel: 'This page',
      supported: true,
    });
  }

  function retry() {
    setActionMessage(null);
    dispatch({
      type: 'RETRY',
      contextId: newContextId(),
      pageLabel: state.pageLabel,
    });
  }

  async function clearCurrentScan() {
    try {
      await clearScan(state.contextId, new AbortController().signal);
      setActionMessage('Session cleared. Nothing is stored.');
      dispatch({ type: 'COLLAPSE' });
    } catch {
      setActionMessage('Could not clear the session. Try again.');
    }
  }

  async function openInVeto() {
    setActionMessage(null);
    try {
      const response = (await browser.runtime.sendMessage({
        type: MSG_OPEN_WEB,
        contextId: state.contextId,
      })) as { ok?: boolean } | undefined;
      if (response?.ok === false) {
        setActionMessage('The web app could not be opened. Try again.');
      }
    } catch {
      setActionMessage('The web app could not be opened. Try again.');
    }
  }

  const progress = state.kind === 'scanning' ? Math.round(state.progress) : 0;

  return (
    <div className="panel">
      <header className="panel-header">
        <div className="brand">
          <img src="/logo.png" alt="" className="brand-mark" />
          <span className="demo-pill">Demo</span>
        </div>
        <p className="eyebrow">Adversarial contract review</p>
      </header>

      <p className="sr-only" role="status" aria-live="polite">
        {statusFor(state)}
      </p>
      {actionMessage && (
        <p className="action-error" role="alert">
          {actionMessage}
        </p>
      )}

      <main className="panel-body" id="veto-panel-body">
        {state.kind === 'collapsed' && (
          <section className="entry" aria-labelledby="entry-heading">
            <h1 className="display" id="entry-heading">
              Stress-test every clause before you sign.
            </h1>
            <p className="lede">
              Veto checks language from two lenses and shows risk with provenance you can inspect.
            </p>
            <label className="redact-check">
              <input type="checkbox" checked={redact} onChange={(event) => setRedact(event.target.checked)} />
              Redact emails and phone numbers before analysis
            </label>
            <div className="button-row">
              <button type="button" className="btn btn--primary" onClick={startScan}>
                Scan this contract
              </button>
            </div>
            <p className="micro">Live analysis. Contract text is sent to the configured AI and reference providers only when you scan.</p>
          </section>
        )}

        {state.kind === 'scanning' && (
          <section aria-labelledby="scan-heading">
            <h1 className="section-title" id="scan-heading">
              Scanning clauses
            </h1>
            <p className="lede">{state.pageLabel}. Live analysis of the text on this page.</p>
            <div
              className="progress"
              role="progressbar"
              aria-label="Scan progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-valuetext={`${scanStep(state.progress)}, ${progress} percent`}
            >
              <div className="progress__fill" style={{ width: `${progress}%` }} />
              <div className="progress__sweep" aria-hidden="true" />
            </div>
            <p className="progress__meta">
              <span>{scanStep(state.progress)}</span>
              <span className="mono">{progress}%</span>
            </p>
            <div className="button-row">
              <button type="button" className="btn" onClick={() => dispatch({ type: 'CANCEL' })}>
                Cancel scan
              </button>
            </div>
          </section>
        )}

        {state.kind === 'findings' && (
          <section aria-labelledby="findings-heading">
            <h1 className="section-title" id="findings-heading">
              Findings
            </h1>
            <p className="lede">
              {state.findings.length} clauses flagged. Select one to see both lenses and the
              grounded source spans.
            </p>
            <ul className="findings" aria-label="Flagged clauses">
              {state.findings.map((finding) => (
                <FindingCard
                  key={finding.id}
                  finding={finding}
                  selected={false}
                  onSelect={() => dispatch({ type: 'SELECT', id: finding.id })}
                />
              ))}
            </ul>
            <p className="micro">Live analysis. Contract text is sent to the configured AI and reference providers only when you scan.</p>
          </section>
        )}

        {state.kind === 'detail' &&
          (() => {
            const finding = selectedFinding(state);
            if (!finding) {
              return (
                <section aria-labelledby="missing-heading">
                  <h1 className="section-title" id="missing-heading">
                    Finding unavailable
                  </h1>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => dispatch({ type: 'BACK' })}
                  >
                    Back to findings
                  </button>
                </section>
              );
            }
            return (
              <article aria-labelledby="detail-heading">
                <button
                  type="button"
                  className="btn btn--quiet back-button"
                  onClick={() => dispatch({ type: 'BACK' })}
                >
                  Back to findings
                </button>
                <p className="mono eyebrow">Clause {finding.clauseId}</p>
                <h1 className="section-title" id="detail-heading">
                  {finding.title}
                </h1>
                <p className="chip-row">
                  <Chip tone={finding.severity}>{severityLabel(finding.severity)} risk</Chip>
                  <Chip tone="confidence" title="Model confidence, 0 to 1">
                    Confidence {finding.confidence.toFixed(2)}
                  </Chip>
                  <Chip tone="neutral">{finding.riskType}</Chip>
                </p>

                <section className="lens" aria-labelledby="your-position-heading">
                  <h2 id="your-position-heading">Your position</h2>
                  <p>{finding.yourPosition}</p>
                </section>
                <section className="lens" aria-labelledby="counterparty-heading">
                  <h2 id="counterparty-heading">Counterparty lens</h2>
                  <p>{finding.counterpartyLens}</p>
                </section>
                <section className="lens lens--synthesis" aria-labelledby="synthesis-heading">
                  <h2 id="synthesis-heading">Synthesis</h2>
                  <p>{finding.synthesis}</p>
                </section>

                {finding.insufficientEvidence && (
                  <p className="notice">Insufficient evidence. Confidence is reduced.</p>
                )}

                <section className="provenance-section" aria-labelledby="provenance-heading">
                  <h2 id="provenance-heading">Provenance</h2>
                  <p className="micro">Grounded in the page text you scanned.</p>
                  <ProvenanceList finding={finding} />
                </section>

                <details className="redline">
                  <summary>Draft redline, review before export</summary>
                  <div className="redline__body">
                    <p className="micro">Original</p>
                    <p className="redline__original">{finding.recommendedRedline.original}</p>
                    <p className="micro">Proposed</p>
                    <p className="redline__proposed">{finding.recommendedRedline.proposed}</p>
                    <p className="micro">Rationale</p>
                    <p>{finding.recommendedRedline.rationale}</p>
                  </div>
                </details>
                <p className="micro">Live analysis. Contract text is sent to the configured AI and reference providers only when you scan.</p>
              </article>
            );
          })()}

        {state.kind === 'error' && (
          <section aria-labelledby="error-heading">
            <p className="mono eyebrow">
              {state.reason === 'unsupported' ? 'Unsupported page' : 'Scan error'}
            </p>
            <h1 className="section-title" id="error-heading">
              {state.reason === 'unsupported' ? 'Unable to scan this page' : 'Unable to scan this page'}
            </h1>
            <p className="lede">{state.message}</p>
            <div className="button-row">
              <button type="button" className="btn btn--primary" onClick={retry}>
                Try again
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => dispatch({ type: 'COLLAPSE' })}
              >
                Back
              </button>
            </div>
            <p className="micro">Live analysis. Contract text is sent to the configured AI and reference providers only when you scan.</p>
          </section>
        )}
      </main>

      <footer className="panel-footer">
        {state.kind === 'findings' || state.kind === 'detail' ? (
          <button type="button" className="btn footer-action" onClick={() => void clearCurrentScan()}>
            Clear session
          </button>
        ) : null}
        <button type="button" className="btn btn--primary footer-action" onClick={openInVeto}>
          Open in Veto
        </button>
        <p className="micro">Only an opaque context id is passed to the web app. No contract text is included in the URL.</p>
        <p className="disclaimer">{DISCLAIMER}</p>
      </footer>
    </div>
  );
}
