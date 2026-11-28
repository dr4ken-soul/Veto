'use client';

import type { ReactNode } from 'react';
import type { ClauseBlock, ClauseFinding } from '@veto/shared';
import { DISCLAIMER } from '@veto/shared';
import { severityLabel } from '@/lib/provenance';

export type PanelMode = 'idle' | 'analyzing' | 'complete' | 'insufficient' | 'error';

type IntelligencePaneProps = {
  reviewId: string;
  selectedClause?: ClauseBlock;
  finding?: ClauseFinding;
  mode: PanelMode;
  error: string | null;
  notice: string;
  redact: boolean;
  redlineValue: string;
  redlineEdited: boolean;
  activeSpanIndex: number | null;
  onRedactChange: (value: boolean) => void;
  onRun: () => void;
  onCancel: () => void;
  onClear: () => void;
  onRedlineChange: (value: string) => void;
  onHighlightSpan: (index: number) => void;
};

const statusCopy: Record<PanelMode, string> = {
  idle: 'Idle',
  analyzing: 'Analyzing',
  complete: 'Complete',
  insufficient: 'Insufficient evidence',
  error: 'Error',
};

function Chip({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'warning' | 'info' }) {
  const tones = {
    default: 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)]',
    warning: 'border-[rgba(217,164,65,0.45)] bg-[rgba(217,164,65,0.12)] text-[var(--warning)]',
    info: 'border-[rgba(143,183,201,0.45)] bg-[rgba(143,183,201,0.12)] text-[var(--info)]',
  };
  return (
    <span className={`font-mono-data inline-flex items-center rounded-full border px-3 py-1 text-[11px] tracking-wide ${tones[tone]}`}>
      {children}
    </span>
  );
}

export default function IntelligencePane({
  reviewId,
  selectedClause,
  finding,
  mode,
  error,
  notice,
  redact,
  redlineValue,
  redlineEdited,
  activeSpanIndex,
  onRedactChange,
  onRun,
  onCancel,
  onClear,
  onRedlineChange,
  onHighlightSpan,
}: IntelligencePaneProps) {
  const isNotConfigured = Boolean(error && /not configured|AI_API_KEY/i.test(error));
  const status = mode === 'insufficient' ? 'insufficient' : mode;

  return (
    <section aria-labelledby="intelligence-heading" className="flex min-w-0 flex-col xl:sticky xl:top-[88px]">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-4 sm:px-6">
        <div>
          <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
            Intelligence
          </p>
          <h2 id="intelligence-heading" className="font-display mt-1 text-xl leading-7">
            Adversarial stress test
          </h2>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="btn-secondary px-4 py-2 text-[13px]"
          aria-label="Clear session"
        >
          Clear session
        </button>
      </div>

      <div className="min-w-0 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">Status</span>
          <span
            role="status"
            aria-live="polite"
            className="font-mono-data rounded-full border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-1 text-[11px] text-[var(--text)]"
          >
            {statusCopy[status]}
          </span>
          {selectedClause ? (
            <Chip>Clause {selectedClause.index}{selectedClause.heading ? ` · ${selectedClause.heading}` : ''}</Chip>
          ) : null}
        </div>

        <label className="mt-6 flex items-start gap-3 text-[13px] leading-6 text-[var(--text-muted)]">
          <input
            type="checkbox"
            checked={redact}
            onChange={(event) => onRedactChange(event.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
          />
          <span>Redact email addresses and phone numbers before analysis</span>
        </label>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" className="btn-primary" onClick={onRun} disabled={!selectedClause || mode === 'analyzing'}>
            {mode === 'analyzing' ? 'Running stress test...' : 'Run stress test'}
          </button>
          {mode === 'analyzing' ? (
            <button type="button" className="btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          ) : null}
          {!selectedClause ? (
            <p className="text-xs text-[var(--text-dim)]">Select a clause to run a stress test.</p>
          ) : null}
        </div>

        <div aria-live="polite" className="mt-4 min-h-6 text-sm text-[var(--info)]">
          {notice ? <p>{notice}</p> : null}
        </div>

        {mode === 'idle' ? (
          <div className="mt-4 rounded-[10px] border border-dashed border-[var(--border)] bg-[var(--bg-soft)] p-5">
            <p className="font-display text-lg leading-7">Select a clause to run a stress test.</p>
            <p className="mt-2 text-[13px] leading-6 text-[var(--text-muted)]">
              Veto argues your position and the counterparty lens, then shows a grounded synthesis and a redline draft.
            </p>
          </div>
        ) : null}

        {mode === 'analyzing' ? (
          <div className="entrance relative mt-4 overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--bg-soft)] p-5">
            <div aria-hidden="true" className="scan-line pointer-events-none absolute inset-x-0 top-0 h-16 bg-[var(--accent-soft)]" />
            <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--accent-text)]">Analyzing clause…</p>
            <p className="mt-2 text-[14px] leading-7 text-[var(--text-muted)]">
              Testing the selected clause. Results stay attached to the source text.
            </p>
          </div>
        ) : null}

        {mode === 'error' ? (
          <div role="alert" className="mt-4 rounded-[10px] border border-[rgba(217,74,58,0.5)] bg-[var(--accent-soft)] p-5">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--accent-text)]">Error</p>
            <h3 className="font-display mt-2 text-xl leading-7">Analysis could not be completed</h3>
            <p className="mt-2 text-[14px] leading-7 text-[var(--text)]">{error ?? 'Analysis failed. Check the connection and retry.'}</p>
            {isNotConfigured ? (
              <p className="mt-3 text-[13px] leading-6 text-[var(--text-muted)]">
                Live analysis needs a server-side AI key. Ask the site operator to set AI_API_KEY in apps/web/.env.
                You can still read the clause and review it manually for now.
              </p>
            ) : null}
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" className="btn-primary" onClick={onRun} disabled={!selectedClause}>
                Retry analysis
              </button>
              <button type="button" className="btn-secondary" onClick={onClear}>
                Clear session
              </button>
            </div>
          </div>
        ) : null}

        {finding && (mode === 'complete' || mode === 'insufficient') ? (
          <div className="entrance mt-6 space-y-7">
            <div>
              <div className="flex flex-wrap gap-2">
                <Chip tone="warning">
                  {finding.severity === 'high' || finding.severity === 'critical' ? 'High risk · ' : ''}
                  Severity {severityLabel(finding.severity)}
                </Chip>
                <Chip tone="info">Confidence {finding.confidence.toFixed(2)}</Chip>
                <Chip>{finding.riskType}</Chip>
                {finding.requiresHumanReview ? <Chip tone="warning">Requires human review</Chip> : null}
              </div>
              <h3 className="font-display mt-4 text-2xl leading-8 tracking-[-0.02em]">{finding.title}</h3>
            </div>

            {finding.insufficientEvidence ? (
              <div role="status" className="rounded-[10px] border border-[rgba(217,164,65,0.5)] bg-[rgba(217,164,65,0.1)] p-5">
                <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--warning)]">
                  Insufficient evidence
                </p>
                <p className="mt-2 text-[14px] leading-7 text-[var(--text)]">{finding.synthesis}</p>
              </div>
            ) : null}

            <dl className="mt-5 grid gap-4">
              <div className="lens-card rounded-xl border border-white/10 bg-[#10161E] p-4">
                               <dt className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[var(--info)]">Your position</dt>
                <dd className="mt-2 text-[14px] leading-7 text-[var(--text-muted)]">
                  {finding.yourPosition || 'No explanation was returned for this lens.'}
                </dd>
              </div>
              <div className="lens-card rounded-xl border border-white/10 bg-[#10161E] p-4" style={{ animationDelay: '120ms' }}>
                                <dt className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[var(--warning)]">
                  Counterparty lens
                </dt>
                <dd className="mt-2 text-[14px] leading-7 text-[var(--text-muted)]">
                  {finding.counterpartyLens || 'No explanation was returned for this lens.'}
                </dd>
              </div>
              {!finding.insufficientEvidence ? (
                <div className="lens-card rounded-xl border border-[rgba(217,74,58,0.28)] bg-[rgba(217,74,58,0.08)] p-4" style={{ animationDelay: '300ms' }}>
                  <dt className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">Synthesis</dt>
                  <dd className="mt-2 text-[14px] leading-7 text-[var(--text-muted)]">
                    {finding.synthesis || 'No synthesis was returned. Review the clause manually.'}
                  </dd>
                </div>
              ) : null}
            </dl>

            <div>
              <h4 className="text-[13px] font-medium text-[var(--text)]">Provenance</h4>
              <p className="mt-1 text-xs leading-5 text-[var(--text-dim)]">
                Select a source span to highlight it in the document pane.
              </p>
              {finding.provenance.length === 0 ? (
                <p className="mt-3 text-[13px] leading-6 text-[var(--warning)]">
                  No verbatim contract span was returned. Confidence is capped and human review is required.
                </p>
              ) : (
                <div className="mt-3 flex flex-col gap-2">
                  {finding.provenance.map((span, index) => {
                    const label = span.label || `Source span ${index + 1}`;
                    const summary = (
                      <>
                        <span className="font-mono-data block text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          {label}
                        </span>
                        <span className="mt-1 block text-[13px] leading-6 text-[var(--text)]">“{span.text}”</span>
                      </>
                    );
                    if (span.sourceType === 'reference' && span.url) {
                      return (
                        <a
                          key={`${span.sourceId}-${index}`}
                          href={span.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-[10px] border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 transition-colors duration-[var(--duration-base)] hover:border-[var(--info)]"
                        >
                          {summary}
                          <span className="font-mono-data mt-2 block text-[11px] text-[var(--info)]">Open source</span>
                        </a>
                      );
                    }
                    return (
                      <button
                        key={`${span.sourceId}-${index}`}
                        type="button"
                        aria-pressed={activeSpanIndex === index}
                        onClick={() => onHighlightSpan(index)}
                        className={`w-full rounded-[10px] border px-4 py-3 text-left transition-colors duration-[var(--duration-base)] ${
                          activeSpanIndex === index
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                            : 'border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[rgba(217,74,58,0.45)]'
                        }`}
                      >
                        {summary}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="border-t border-[var(--border)] pt-6">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-[13px] font-medium text-[var(--text)]">Proposed redline</h4>
                {redlineEdited ? (
                  <>
                    <span className="font-mono-data rounded-full border border-[rgba(143,183,201,0.45)] bg-[rgba(143,183,201,0.12)] px-3 py-1 text-[11px] text-[var(--info)]">
                      Edited
                    </span>
                    <button
                      type="button"
                      onClick={() => onRedlineChange(finding.recommendedRedline.proposed)}
                      className="font-mono-data rounded-full border border-[var(--border)] px-3 py-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text)]"
                    >
                      Revert to suggestion
                    </button>
                  </>
                ) : null}
              </div>
              <p className="mt-2 text-xs leading-5 text-[var(--text-dim)]">
                Edit the draft below. You review every change before export.
              </p>
              <p className="font-mono-data mt-4 text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">Original</p>
              <p className="mt-2 rounded-[10px] border border-[var(--border)] bg-[#0F141B] p-3 text-[13px] leading-6 text-[var(--text-muted)]">
                {finding.recommendedRedline.original}
              </p>
              <label htmlFor="redline-draft" className="font-mono-data mt-4 block text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                Editable redline
              </label>
              <textarea
                id="redline-draft"
                className="input mt-2 min-h-32 leading-6"
                value={redlineValue}
                onChange={(event) => onRedlineChange(event.target.value)}
                aria-describedby="redline-help"
              />
              <p id="redline-help" className="mt-1 text-xs leading-5 text-[var(--text-dim)]">
                This draft is not applied to the contract until you export it.
              </p>
              {finding.recommendedRedline.rationale ? (
                <p className="mt-4 text-[13px] leading-6 text-[var(--text-muted)]">
                  <span className="font-medium text-[var(--text)]">Rationale: </span>
                  {finding.recommendedRedline.rationale}
                </p>
              ) : null}
              <a href={`/app/review/${encodeURIComponent(reviewId)}/export`} className="btn-secondary mt-5 px-4 py-2 text-[13px]">
                Review redlines before export
              </a>
            </div>
          </div>
        ) : null}

        <p className="mt-8 border-t border-[var(--border)] pt-5 text-xs leading-5 text-[var(--text-dim)]">
          {DISCLAIMER}
        </p>
      </div>
    </section>
  );
}
