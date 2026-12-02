'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { ClauseFinding, ContractDocument } from '@veto/shared';
import { DISCLAIMER } from '@veto/shared';
import { severityLabel } from '@/lib/provenance';
import WorkspaceShell from '@/components/workspace/app-shell';
import ReviewUnavailable from '@/components/workspace/unavailable';
import dynamic from 'next/dynamic';

const DiffView = dynamic(() => import('@/components/workspace/diff-view'), {
  loading: () => <p className="text-sm text-[var(--text-muted)]">Loading diff…</p>,
});
import { canExportReview } from '@/lib/export-policy';
import {
  getDecision,
  hasDecision,
  getSavedRedline,
  repairDocumentClauses,
  setDecision,
  type RedlineDecision,
} from '@/components/workspace/review-state';

type LoadState = 'loading' | 'ready' | 'unavailable' | 'error';

export default function ExportPage() {
  const params = useParams<{ id: string }>();
  const routeId = params?.id;
  const reviewId = typeof routeId === 'string' ? routeId : Array.isArray(routeId) ? routeId[0] ?? '' : '';
  const router = useRouter();

  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [loadError, setLoadError] = useState<string | null>(null);
  const [documentData, setDocumentData] = useState<ContractDocument | null>(null);
  const [findings, setFindings] = useState<ClauseFinding[]>([]);
  const [decisionTick, setDecisionTick] = useState(0);
  const [notice, setNotice] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!reviewId) {
      setLoadState('unavailable');
      return;
    }
    let cancelled = false;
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
          router.replace(`/app/review/${encodeURIComponent(usableId)}/export`);
          return;
        }
        setDocumentData(doc);
        setFindings((payload.session?.findings ?? []) as ClauseFinding[]);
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

  function clauseLabel(finding: ClauseFinding): string {
    const clause = documentData?.clauses.find((item) => item.id === finding.clauseId);
    if (!clause) return finding.clauseId;
    return `Clause ${clause.index}${clause.heading ? ` · ${clause.heading}` : ''}`;
  }

  function proposedFor(finding: ClauseFinding): string {
    return getSavedRedline(reviewId, finding.id)?.proposed ?? finding.recommendedRedline.proposed;
  }

  const reviewedFindingIds = new Set(
    findings.filter((finding) => hasDecision(reviewId, finding.id)).map((finding) => finding.id),
  );
  const reviewedCount = reviewedFindingIds.size;
  const canExport = canExportReview(reviewedFindingIds);

  const previewSummary = useMemo(() => {
    if (!documentData) return '';
    const lines = [
      '# Review summary',
      `Document: ${documentData.name}`,
      `Generated: ${new Date().toISOString()}`,
      DISCLAIMER,
      '',
    ];
    findings.forEach((finding) => {
      const decision = getDecision(reviewId, finding.id);
      lines.push(
        `## ${finding.title}`,
        clauseLabel(finding),
        `Severity: ${severityLabel(finding.severity)}`,
        `Confidence: ${finding.confidence.toFixed(2)}`,
        `Decision: ${hasDecision(reviewId, finding.id) ? (decision === 'accepted' ? 'Accepted' : 'Rejected') : 'Not reviewed'}`,
        `Provenance: ${finding.provenance.map((span) => `${span.label} (${span.sourceType})${span.url ? ` ${span.url}` : ''}`).join('; ') || 'None supplied.'}`,
        `Your position: ${finding.yourPosition || 'Not supplied.'}`,
        `Counterparty lens: ${finding.counterpartyLens || 'Not supplied.'}`,
        `Synthesis: ${finding.synthesis || 'Not supplied.'}`,
        `Proposed redline: ${proposedFor(finding) || 'No draft supplied.'}`,
        '',
      );
    });
    return lines.join('\n');
    // decisionTick keeps the generated summary in step with accept and reject.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [documentData, findings, reviewId, decisionTick]);

  function choose(findingId: string, decision: RedlineDecision) {
    setDecision(reviewId, findingId, decision);
    setDecisionTick((value) => value + 1);
    setNotice(decision === 'accepted' ? 'Redline accepted.' : 'Redline rejected.');
  }

  async function copySummary() {
    setSummaryText(previewSummary);
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(previewSummary);
      setNotice('Summary copied to clipboard.');
    } catch {
      setNotice('Copy is unavailable in this browser. Select the summary below to copy it manually.');
    }
  }

  async function saveReview() {
    setSaving(true);
    try {
      const response = await fetch('/api/review/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviewId, summary: previewSummary }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        setNotice(payload?.error ?? 'Saving failed. Check DATABASE_URL and try again.');
        return;
      }
      setNotice('Review saved to your configured database.');
    } catch {
      setNotice('Saving failed. Check the connection and try again.');
    } finally {
      setSaving(false);
    }
  }

  async function exportPdf() {
    const { jsPDF } = await import('jspdf');
    const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
    let y = 48;
    const line = (text: string, size = 11, bold = false) => {
      pdf.setFontSize(size);
      pdf.setFont('helvetica', bold ? 'bold' : 'normal');
      const parts = pdf.splitTextToSize(text, 500);
      for (const part of parts) {
        if (y > 770) { pdf.addPage(); y = 48; }
        pdf.text(part, 48, y);
        y += size + 5;
      }
      y += 4;
    };
    line('Veto redline export', 18, true);
    line(`Document: ${documentData?.name ?? 'Untitled contract'}`);
    line(`Review: ${reviewId}`);
    line(`Generated: ${new Date().toISOString()}`);
    line(DISCLAIMER, 11, true);
    line('Accepted redlines', 13, true);
    const accepted = findings.filter((finding) => getDecision(reviewId, finding.id) === 'accepted');
    if (!accepted.length) line('No redlines were accepted.');
    for (const finding of accepted) {
      line(`${finding.title} · ${clauseLabel(finding)}`, 12, true);
      line(`Severity ${severityLabel(finding.severity)} · Confidence ${finding.confidence.toFixed(2)}`);
      line(`Provenance: ${finding.provenance.map((span) => `${span.label} (${span.sourceType})${span.url ? ` ${span.url}` : ''}`).join('; ') || 'None supplied.'}`);
      line(`Original: ${finding.recommendedRedline.original || 'Not supplied.'}`);
      line(`Proposed: ${proposedFor(finding) || 'No draft supplied.'}`);
      line(`Rationale: ${finding.recommendedRedline.rationale || 'Not supplied.'}`);
    }
    const rejected = findings.filter((finding) => getDecision(reviewId, finding.id) === 'rejected');
    if (rejected.length) {
      line('Rejected redlines', 13, true);
      for (const finding of rejected) line(`${finding.title} (${clauseLabel(finding)}). Rejected by reviewer.`);
    }
    pdf.save(`veto-redlines-${reviewId}.pdf`);
    setNotice('PDF exported.');
  }

  async function uploadToStorage() {
    setUploading(true);
    try {
      const response = await fetch('/api/export/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: `veto-redlines-${reviewId}-${Date.now()}.md`,
          content: previewSummary,
          mime: 'text/markdown',
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        setNotice(payload?.error ?? 'Storage upload failed. Check the connection and try again.');
        return;
      }
      setNotice(`Uploaded ${payload.object} to storage.`);
    } catch {
      setNotice('Storage upload failed. Check the connection and try again.');
    } finally {
      setUploading(false);
    }
  }

  function exportMarkdown() {
    const accepted = findings.filter((finding) => getDecision(reviewId, finding.id) === 'accepted');
    const rejected = findings.filter((finding) => getDecision(reviewId, finding.id) === 'rejected');
    const lines = [
      '# Veto redline export',
      `Document: ${documentData?.name ?? 'Untitled contract'}`,
      `Review: ${reviewId}`,
      `Generated: ${new Date().toISOString()}`,
      DISCLAIMER,
      '',
      '## Accepted redlines',
    ];
    if (accepted.length === 0) {
      lines.push('No redlines were accepted.');
    }
    accepted.forEach((finding) => {
      lines.push(
        `### ${finding.title}`,
        clauseLabel(finding),
        `Severity: ${severityLabel(finding.severity)}`,
        `Confidence: ${finding.confidence.toFixed(2)}`,
        `Provenance: ${finding.provenance.map((span) => `${span.label} (${span.sourceType})${span.url ? ` ${span.url}` : ''}`).join('; ') || 'None supplied.'}`,
        '',
        'Original',
        '',
        finding.recommendedRedline.original || 'Not supplied.',
        '',
        'Proposed redline',
        '',
        proposedFor(finding) || 'No draft supplied.',
        '',
        `Rationale: ${finding.recommendedRedline.rationale || 'Not supplied.'}`,
        '',
      );
    });
    if (rejected.length > 0) {
      lines.push('## Rejected redlines');
      rejected.forEach((finding) => {
        lines.push(`- ${finding.title} (${clauseLabel(finding)}). Rejected by reviewer.`);
      });
      lines.push('');
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = window.document.createElement('a');
    link.href = url;
    link.download = `veto-redlines-${reviewId}.md`;
    window.document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    setNotice('Markdown exported.');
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
      <main id="main" className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <p className="eyebrow">EXPORT</p>
        <h1 className="font-display mt-3 text-3xl leading-tight tracking-[-0.03em] sm:text-4xl">
          Review redlines before export
        </h1>
        <p className="font-mono-data mt-3 break-all text-[11px] text-[var(--text-dim)]">
          {documentData?.name} · {reviewId}
        </p>

        <div className="mt-8 rounded-[16px] border border-[rgba(217,74,58,0.5)] bg-[var(--accent-soft)] p-5 sm:p-6">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--accent-text)]">DISCLAIMER</p>
          <p className="font-display mt-2 text-xl leading-8 text-[var(--text)] sm:text-2xl">{DISCLAIMER}</p>
          <p className="mt-3 text-[13px] leading-6 text-[var(--text-muted)]">Contracts are processed in memory and are not stored by default. Saving to your configured database is an explicit action.</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" className="btn-primary" onClick={() => void copySummary()} disabled={!canExport}>
            Copy summary
          </button>
          <button type="button" className="btn-secondary" onClick={exportMarkdown} disabled={!canExport}>
            Export markdown
          </button>
          <button type="button" className="btn-secondary" onClick={() => void exportPdf()} disabled={!canExport}>
            Export PDF
          </button>
          <button type="button" className="btn-secondary" onClick={() => void saveReview()} disabled={saving || !canExport}>
            {saving ? 'Saving...' : 'Save review (opt-in)'}
          </button>
          <button type="button" className="btn-secondary" onClick={() => void uploadToStorage()} disabled={uploading || !canExport}>
            {uploading ? 'Uploading...' : 'Upload to storage'}
          </button>
          <a href={`/app/review/${encodeURIComponent(reviewId)}`} className="rounded-md px-2 py-2 text-sm text-[var(--text-muted)] hover:text-[var(--text)]">
            Back to workspace
          </a>
        </div>
        <p className="mt-3 text-[13px] leading-6 text-[var(--text-muted)]" role="status">
          {reviewedCount} of {findings.length} findings reviewed. Export includes only findings you explicitly accepted.
        </p>
        <div aria-live="polite" className="mt-4 min-h-6 text-sm text-[var(--info)]" />
        {notice ? (
          <div role="status" className="fixed bottom-6 right-6 z-[60] max-w-sm rounded-xl border border-[var(--border)] bg-[var(--bg-panel)] px-4 py-3 text-sm text-[var(--text)] shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
            {notice}
          </div>
        ) : null}

        {findings.length === 0 ? (
          <div className="card mt-6 p-6 sm:p-8">
            <h2 className="font-display text-2xl leading-8">No redlines to review yet.</h2>
            <p className="mt-3 text-[14px] leading-7 text-[var(--text-muted)]">
              Select a clause and run a stress test in the workspace to draft a redline.
            </p>
            <a href={`/app/review/${encodeURIComponent(reviewId)}`} className="btn-secondary mt-5 px-4 py-2 text-[13px]">
              Back to workspace
            </a>
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-6">
            {findings.map((finding, index) => {
              const decision = getDecision(reviewId, finding.id);
              const proposed = proposedFor(finding);
              return (
                <section key={finding.id} aria-labelledby={`finding-${index}-title`} className="card min-w-0 p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap gap-2">
                        <span className="font-mono-data rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] text-[var(--text-muted)]">
                          {clauseLabel(finding)}
                        </span>
                        <span className="font-mono-data rounded-full border border-[rgba(217,164,65,0.45)] bg-[rgba(217,164,65,0.12)] px-3 py-1 text-[11px] text-[var(--warning)]">
                          Severity {severityLabel(finding.severity)}
                        </span>
                        <span className="font-mono-data rounded-full border border-[rgba(143,183,201,0.45)] bg-[rgba(143,183,201,0.12)] px-3 py-1 text-[11px] text-[var(--info)]">
                          Confidence {finding.confidence.toFixed(2)}
                        </span>
                        {finding.insufficientEvidence ? (
                          <span className="font-mono-data rounded-full border border-[rgba(217,164,65,0.45)] bg-[rgba(217,164,65,0.12)] px-3 py-1 text-[11px] text-[var(--warning)]">
                            Insufficient evidence
                          </span>
                        ) : null}
                      </div>
                      <h2 id={`finding-${index}-title`} className="font-display mt-4 text-2xl leading-8">
                        {finding.title}
                      </h2>
                    </div>
                    <div role="group" aria-label={`Decision for ${finding.title}`} className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        aria-pressed={decision === 'accepted'}
                        onClick={() => choose(finding.id, 'accepted')}
                        className={`decision-button rounded-full border px-4 py-2 text-[13px] ${
                          decision === 'accepted'
                            ? 'border-[var(--success)] bg-[rgba(127,181,138,0.14)] text-[var(--success)]'
                            : 'border-[var(--border)] text-[var(--text-muted)]'
                        }`}
                      >
                        {decision === 'accepted' ? 'Accepted ✓' : 'Accept'}
                      </button>
                      <button
                        type="button"
                        aria-pressed={decision === 'rejected'}
                        onClick={() => choose(finding.id, 'rejected')}
                        className={`decision-button rounded-full border px-4 py-2 text-[13px] ${
                          decision === 'rejected'
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]'
                            : 'border-[var(--border)] text-[var(--text-muted)]'
                        }`}
                      >
                        {decision === 'rejected' ? 'Rejected ✓' : 'Reject'}
                      </button>
                    </div>
                  </div>

                  <p className="font-mono-data mt-6 text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                    Reviewer decision: {decision === 'accepted' ? 'Accepted' : decision === 'rejected' ? 'Rejected' : 'Not reviewed'}
                  </p>

                  <div className="mt-5 grid min-w-0 gap-5 lg:grid-cols-2">
                    <div className="min-w-0">
                      <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">Original</p>
                      <p className="mt-2 rounded-[10px] border border-[var(--border)] bg-[#0F141B] p-4 text-[13px] leading-6 text-[var(--text-muted)]">
                        {finding.recommendedRedline.original}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">Proposed redline</p>
                      <p className="mt-2 rounded-[10px] border border-[var(--border)] bg-[#0F141B] p-4 text-[13px] leading-6 text-[var(--text)]">
                        {proposed}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <DiffView original={finding.recommendedRedline.original} proposed={proposed} label={finding.title} />
                  </div>
                  {finding.recommendedRedline.rationale ? (
                    <p className="mt-5 text-[13px] leading-6 text-[var(--text-muted)]">
                      <span className="font-medium text-[var(--text)]">Rationale: </span>
                      {finding.recommendedRedline.rationale}
                    </p>
                  ) : null}
                </section>
              );
            })}
          </div>
        )}

        <details className="card mt-8 p-5 sm:p-6">
          <summary className="cursor-pointer text-sm font-medium text-[var(--text)]">Preview summary</summary>
          <label htmlFor="summary-preview" className="font-mono-data mt-4 block text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
            Summary text
          </label>
          <textarea
            id="summary-preview"
            readOnly
            className="input mt-2 min-h-48 font-mono-data text-[12px] leading-6"
            value={summaryText || previewSummary}
          />
          <p className="mt-2 text-xs leading-5 text-[var(--text-dim)]">
            Select the text to copy it manually if the browser blocks clipboard access.
          </p>
        </details>
      </main>
    </WorkspaceShell>
  );
}
