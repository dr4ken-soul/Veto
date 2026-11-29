'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { ClauseFinding, ContractDocument } from '@veto/shared';
import WorkspaceShell from '@/components/workspace/app-shell';
import ReviewUnavailable from '@/components/workspace/unavailable';
import DocumentPane, { type SourceHighlight } from '@/components/workspace/document-pane';
import IntelligencePane, { type PanelMode } from '@/components/workspace/intelligence-pane';
import { clearReviewState, getSavedRedline, repairDocumentClauses, saveRedline } from '@/components/workspace/review-state';

type LoadState = 'loading' | 'ready' | 'unavailable' | 'error';

export default function ReviewWorkspacePage() {
  const params = useParams<{ id: string }>();
  const routeId = params?.id;
  const reviewId = typeof routeId === 'string' ? routeId : Array.isArray(routeId) ? routeId[0] ?? '' : '';
  const router = useRouter();

  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [loadError, setLoadError] = useState<string | null>(null);
  const [documentData, setDocumentData] = useState<ContractDocument | null>(null);
  const [findings, setFindings] = useState<ClauseFinding[]>([]);
  const [selectedClauseId, setSelectedClauseId] = useState<string | undefined>();
  const [mode, setMode] = useState<PanelMode>('idle');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [redact, setRedact] = useState(false);
  const [highlight, setHighlight] = useState<SourceHighlight | null>(null);
  const [redlineText, setRedlineText] = useState('');
  const [redlineEdited, setRedlineEdited] = useState(false);
  const [clearing, setClearing] = useState(false);
  const analysisSequence = useRef(0);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!reviewId) {
      setLoadState('unavailable');
      return;
    }
    let cancelled = false;
    setLoadState('loading');
    fetch(`/api/review?id=${encodeURIComponent(reviewId)}&_t=${Date.now()}`, { cache: 'no-store' })
      .then(async (response) => {
        const payload = await response.json().catch(() => ({}));
        if (cancelled) return;
        if (response.status === 404) {
          setLoadState('unavailable');
          setLoadError(payload?.error ?? 'Load a sample contract or upload a contract to start again.');
          return;
        }
        if (!response.ok || !payload?.document) {
          setLoadState('error');
          setLoadError(payload?.error ?? 'Could not load the review. Check the connection and try again.');
          return;
        }
        const doc = payload.document as ContractDocument;
        const usableId = await repairDocumentClauses(doc);
        if (cancelled) return;
        if (usableId !== reviewId) {
          router.replace(`/app/review/${encodeURIComponent(usableId)}`);
          return;
        }
        setDocumentData(doc);
        setFindings((payload.session?.findings ?? []) as ClauseFinding[]);
        setSelectedClauseId(payload.session?.selectedClauseId ?? undefined);
        setLoadState('ready');
      })
      .catch(() => {
        if (cancelled) return;
        setLoadState('error');
        setLoadError('Could not load the review. Check the connection and try again.');
      });
    return () => {
      cancelled = true;
    };
  }, [reviewId, router]);

  const selectedClause = useMemo(
    () => documentData?.clauses.find((clause) => clause.id === selectedClauseId),
    [documentData, selectedClauseId],
  );
  const selectedFinding = useMemo(
    () => findings.find((finding) => finding.clauseId === selectedClauseId),
    [findings, selectedClauseId],
  );
  const currentFinding = selectedFinding ?? undefined;
  const effectiveMode: PanelMode =
    mode !== 'idle'
      ? mode
      : currentFinding
        ? currentFinding.insufficientEvidence
          ? 'insufficient'
          : 'complete'
        : 'idle';

  useEffect(() => {
    if (!currentFinding) {
      setRedlineText('');
      setRedlineEdited(false);
      return;
    }
    const saved = getSavedRedline(reviewId, currentFinding.id);
    setRedlineText(saved?.proposed ?? currentFinding.recommendedRedline.proposed);
    setRedlineEdited(Boolean(saved?.edited));
  }, [reviewId, currentFinding]);

  useEffect(() => {
    if (!highlight) return;
    const node = window.document.getElementById('active-source-span');
    if (!node) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    node.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [highlight]);

  const runAnalysis = useCallback(async (clauseIdArg?: string) => {
    const targetClauseId = clauseIdArg ?? selectedClauseId;
    if (!reviewId || !targetClauseId) return;
    const sequence = analysisSequence.current + 1;
    analysisSequence.current = sequence;
    setMode('analyzing');
    setError(null);
    setNotice('');
    setHighlight(null);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviewId, clauseId: targetClauseId, redactText: redact }),
      });
      await new Promise((resolve) => setTimeout(resolve, 900));
      if (controller.signal.aborted) return;
      const payload = await response.json().catch(() => ({}));
      if (sequence !== analysisSequence.current) return;
      if (response.status === 404) {
        setLoadState('unavailable');
        setLoadError(payload?.error ?? 'Load a sample contract or upload a contract to start again.');
        return;
      }
      if (!response.ok || !payload?.finding) {
        setMode('error');
        setError(payload?.error ?? 'Analysis failed. Check the connection and retry.');
        return;
      }
      const finding = payload.finding as ClauseFinding;
      const sessionFindings = (payload.session?.findings ?? []) as ClauseFinding[];
      setFindings(sessionFindings.length
        ? sessionFindings
        : [...findings.filter((item) => item.clauseId !== finding.clauseId), finding]);
      setMode('idle');
      setNotice(
        finding.insufficientEvidence
          ? 'Analysis complete. Insufficient evidence was flagged.'
          : 'Stress test complete.',
      );
    } catch {
      if (controller.signal.aborted || sequence !== analysisSequence.current) return;
      setMode('error');
      setError('Analysis failed. Check the connection and retry.');
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
    }
  }, [reviewId, selectedClauseId, redact, findings]);

  const cancelAnalysis = useCallback(() => {
    abortRef.current?.abort();
    analysisSequence.current += 1;
    setMode('idle');
    setError(null);
    setNotice('Analysis cancelled.');
  }, []);

  function handleSelectClause(clauseId: string) {
    analysisSequence.current += 1;
    setSelectedClauseId(clauseId);
    void runAnalysis(clauseId);
    setMode('idle');
    setError(null);
    setNotice('');
    setHighlight(null);
  }

  function handleHighlightSpan(index: number) {
    const span = currentFinding?.provenance[index];
    if (!span || span.startOffset === undefined || span.endOffset === undefined) {
      setNotice('This source span has no position in the document.');
      return;
    }
    setHighlight({
      index,
      startOffset: span.startOffset,
      endOffset: span.endOffset,
      label: span.label || `Source span ${index + 1}`,
    });
    setNotice(`Source span highlighted in the document: ${span.label || `Source span ${index + 1}`}.`);
  }

  function handleRedlineChange(value: string) {
    setRedlineText(value);
    setRedlineEdited(true);
    if (currentFinding) saveRedline(reviewId, currentFinding.id, value);
  }

  async function handleClear() {
    setClearing(true);
    try {
      const response = await fetch(`/api/review?id=${encodeURIComponent(reviewId)}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Clear failed');
      clearReviewState(reviewId);
      router.push('/app?cleared=1');
    } catch {
      setMode('error');
      setError('Could not clear the session. Check the connection and try again.');
    } finally {
      setClearing(false);
    }
  }

  if (loadState === 'loading') {
    return (
      <WorkspaceShell>
        <main id="main" className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12">
          <p role="status" aria-live="polite" className="font-mono-data text-[12px] text-[var(--text-muted)]">
            Loading review...
          </p>
        </main>
      </WorkspaceShell>
    );
  }

  if (loadState === 'unavailable' || loadState === 'error') {
    return (
      <WorkspaceShell>
        <main id="main" className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12">
          <ReviewUnavailable message={loadError ?? undefined} />
        </main>
      </WorkspaceShell>
    );
  }

  return (
    <WorkspaceShell reviewId={reviewId}>
      <main id="main" className="mx-auto w-full max-w-[1600px] px-4 py-10 md:px-6 lg:py-14 xl:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">REVIEW WORKSPACE</p>
            <h1 className="font-display mt-3 text-3xl leading-tight tracking-[-0.03em] sm:text-4xl">Review workspace</h1>
            <p className="font-mono-data mt-3 break-all text-[11px] text-[var(--text-dim)]">
              {documentData?.name} · {reviewId}
            </p>
            <p className="mt-2 max-w-xl text-xs leading-5 text-[var(--text-dim)]">
              Contracts are processed in memory and are not stored by default. Clause text is sent to the configured AI and reference providers only when you run a stress test.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn-primary px-4 py-2 text-[13px]" onClick={() => void runAnalysis()} disabled={!selectedClauseId || mode === 'analyzing'}>
              Run stress test
            </button>
            <span role="status" className="font-mono-data rounded-full border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-1 text-[11px] text-[var(--text)]">
              {effectiveMode}
            </span>
            <a href={`/app/review/${encodeURIComponent(reviewId)}/export`} className="btn-secondary px-4 py-2 text-[13px]">
              Export
            </a>
          </div>
        </div>

        <div className="mt-8 grid min-w-0 overflow-hidden rounded-[16px] border border-[var(--border)] bg-[var(--bg-panel)] xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="min-w-0 border-b border-[var(--border)] xl:border-b-0 xl:border-r">
            {documentData ? (
              <DocumentPane
                documentData={documentData}
                selectedClauseId={selectedClauseId}
                onSelectClause={handleSelectClause}
                highlight={highlight}
              />
            ) : null}
          </div>
          <div className="min-w-0">
            <IntelligencePane
              reviewId={reviewId}
              selectedClause={selectedClause}
              finding={currentFinding}
              mode={effectiveMode}
              error={error}
              notice={notice}
              redact={redact}
              redlineValue={redlineText}
              redlineEdited={redlineEdited}
              activeSpanIndex={highlight?.index ?? null}
              onRedactChange={setRedact}
              onRun={() => void runAnalysis()}
              onCancel={cancelAnalysis}
              onClear={() => void handleClear()}
              onRedlineChange={handleRedlineChange}
              onHighlightSpan={handleHighlightSpan}
            />
          </div>
        </div>

        <p aria-live="polite" className="sr-only">{clearing ? 'Clearing session' : ''}</p>
      </main>
    </WorkspaceShell>
  );
}
