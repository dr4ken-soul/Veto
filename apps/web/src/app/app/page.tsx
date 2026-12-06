'use client';

import { useEffect, useRef, useState, type DragEvent, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { DISCLAIMER } from '@veto/shared';
import { extractText, extensionOf, validateUpload, type UploadKind } from '@/lib/parsing';
import { createReviewRequest, getRecentReviews, startSampleReview } from '@/components/workspace/review-state';
import BrandLogo from '@/components/brand-logo';

export default function DashboardPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const sampleStarted = useRef(false);
  const [pasteText, setPasteText] = useState('');
  const [contractName, setContractName] = useState('');
  const [pasteError, setPasteError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [sampleError, setSampleError] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState<'paste' | 'upload' | 'sample' | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploadName, setUploadName] = useState('');
  const [, forceHistoryRender] = useState(0);
  const recent = getRecentReviews();

  async function createReview(body: Record<string, unknown>) {
    const result = await createReviewRequest(body);
    if (result.ok) forceHistoryRender((value) => value + 1);
    return result;
  }

  async function startSample() {
    if (sampleStarted.current) return;
    sampleStarted.current = true;
    setBusy('sample');
    setSampleError(null);
    const result = await startSampleReview();
    setBusy(null);
    if (result.ok) forceHistoryRender((value) => value + 1);
    if (!result.ok || !result.id) {
      sampleStarted.current = false;
      setSampleError(result.error ?? 'The sample contract could not be loaded. Try again.');
      return;
    }
    router.push(`/app/review/${encodeURIComponent(result.id)}`);
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const context = params.get('context');
    if (context) {
      fetch(`/api/handoff?contextId=${encodeURIComponent(context)}`, { cache: 'no-store' })
        .then(async (response) => {
          if (!response.ok) throw new Error('handoff unavailable');
          return response.json();
        })
        .then((payload) => {
          if (payload?.document?.id) router.push(`/app/review/${encodeURIComponent(payload.document.id)}`);
        })
        .catch(() => setNotice('Extension handoff unavailable. Load a sample contract or paste text instead.'));
    } else if (params.get('demo') === 'sample') {
      void startSample();
    }
    if (params.get('cleared') === '1') setNotice('Session cleared. Contracts are not stored.');
    // This runs once on mount. startSample has its own one-shot guard.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleFile(file: File) {
    setUploadName(file.name);
    const validation = validateUpload(file.name, file.size);
    if (validation) {
      setUploadError(validation);
      return;
    }
    setUploadError(null);
    setBusy('upload');
    try {
      const text = await extractText(file);
      if (text.trim().length < 40) {
        setUploadError('Paste at least 40 characters of contract text, or load the sample contract.');
        return;
      }
      const extension = extensionOf(file.name) as UploadKind;
      const name = file.name.replace(/\.[^.]+$/, '') || 'Uploaded contract';
      const result = await createReview({ text, name, type: extension });
      if (!result.ok || !result.id) {
        setUploadError(result.error ?? 'The review could not be created. Try again.');
        return;
      }
      router.push(`/app/review/${encodeURIComponent(result.id)}`);
    } catch (error) {
      setUploadError(
        error instanceof Error && /unsupported/i.test(error.message)
          ? error.message
          : 'Could not read that contract. Paste the text instead and try again.',
      );
    } finally {
      setBusy(null);
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) void handleFile(file);
  }

  async function handlePaste(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasteError(null);
    if (pasteText.trim().length < 40) {
      setPasteError('Paste at least 40 characters of contract text, or load the sample contract.');
      return;
    }
    setBusy('paste');
    const result = await createReview({
      text: pasteText,
      name: contractName.trim() || 'Pasted contract',
      type: 'txt',
    });
    setBusy(null);
    if (!result.ok || !result.id) {
      setPasteError(result.error ?? 'The review could not be created. Try again.');
      return;
    }
    router.push(`/app/review/${encodeURIComponent(result.id)}`);
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <a
        href="#main"
        className="sr-only rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[#140A09] focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70]"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-20 h-16 border-b border-white/10 bg-[#0B0D10]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between gap-4 px-4 md:px-6 xl:px-8">
          <a href="/" aria-label="Veto home" className="inline-flex items-center rounded-md">
            <BrandLogo size={38} priority />
          </a>
          <div className="flex items-center gap-3">
            <span className="font-mono-data text-[11px] uppercase tracking-[0.18em] text-[var(--text-dim)]">
              Dashboard
            </span>
            <span className="font-mono-data inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--info)]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--info)]" />
              Privacy first
            </span>
            <a href="/app" className="btn-primary px-4 py-2 text-[13px]">
              New review
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-[1600px] px-4 py-12 md:px-6 xl:px-8 lg:py-16">
        <p className="eyebrow">WEB APP</p>
        <h1 className="font-display mt-4 max-w-3xl text-balance text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] tracking-[-0.04em]">
          Stress-test every clause before you sign.
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[var(--text-muted)]">
          Not legal advice. You review every redline before export.
        </p>
        <div aria-live="polite" className="mt-6 min-h-6 text-sm text-[var(--info)]">
          {notice ? <p>{notice}</p> : null}
        </div>

        <div className="mt-10 grid min-w-0 gap-6 lg:grid-cols-2">
          <section aria-labelledby="start-review-heading" className="card min-w-0 p-6 sm:p-8">
            <p className="eyebrow">INTAKE</p>
            <h2 id="start-review-heading" className="font-display mt-3 text-2xl leading-8">Start a review</h2>
            <p className="mt-2 text-[14px] leading-7 text-[var(--text-muted)]">Paste contract text</p>
            <form onSubmit={handlePaste} className="mt-4">
              <label htmlFor="contract-name" className="block text-[13px] font-medium text-[var(--text)]">
                Contract name
              </label>
              <input
                id="contract-name"
                className="input mt-2"
                value={contractName}
                onChange={(event) => setContractName(event.target.value)}
                placeholder="For example, supplier NDA"
                autoComplete="off"
              />
              <label htmlFor="contract-text" className="mt-5 block text-[13px] font-medium text-[var(--text)]">
                Paste contract text
              </label>
              <textarea
                id="contract-text"
                className="input mt-2 min-h-56 leading-6"
                value={pasteText}
                onChange={(event) => setPasteText(event.target.value)}
                aria-describedby="paste-help paste-error"
                placeholder="Paste the full contract text here"
              />
              <p id="paste-help" className="mt-2 text-xs leading-5 text-[var(--text-dim)]">
                At least 40 characters. Contracts are processed in memory and are not stored by default.
              </p>
              <p id="paste-error" aria-live="polite" className="mt-2 min-h-5 text-sm text-[var(--warning)]">
                {pasteError ? <span aria-live="polite">{pasteError}</span> : null}
              </p>
              <button type="submit" className="btn-primary mt-4 w-full sm:w-auto" disabled={busy !== null}>
                {busy === 'paste' ? 'Starting review...' : 'Start a review'}
              </button>
            </form>
          </section>

          <div className="flex min-w-0 flex-col gap-6">
            <section
              id="upload"
              aria-labelledby="upload-heading"
              className={`min-w-0 rounded-xl border border-dashed border-white/20 p-8 text-center ${dragging ? 'border-[rgba(217,74,58,0.5)] bg-[rgba(217,74,58,0.06)]' : 'bg-[var(--bg-panel)]'}`}
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={(event) => {
                event.preventDefault();
                setDragging(false);
              }}
              onDrop={handleDrop}
            >
              <p className="eyebrow">UPLOAD</p>
              <h2 id="upload-heading" className="font-display mt-3 text-2xl leading-8">Drop a contract here</h2>
              <p className="mt-2 text-[14px] leading-7 text-[var(--text-muted)]">PDF, DOCX, or TXT up to 10 MB</p>
              <input
                ref={fileInputRef}
                id="contract-file"
                type="file"
                accept=".pdf,.docx,.txt"
                className="sr-only"
                aria-label="Choose a PDF, DOCX, or TXT contract file"
                aria-describedby="upload-help upload-error"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void handleFile(file);
                  event.target.value = '';
                }}
              />
              <button
                type="button"
                className="btn-secondary mt-5 px-4 py-2 text-[13px]"
                onClick={() => fileInputRef.current?.click()}
                disabled={busy !== null}
              >
                Choose file
              </button>
              {uploadName ? (
                <p className="font-mono-data mt-4 break-all text-[11px] text-[var(--text-dim)]">{uploadName}</p>
              ) : null}
              <p id="upload-help" className="mt-4 text-xs leading-5 text-[var(--text-dim)]">
                Files are read in the browser and sent to the server only when you start the review.
              </p>
              <p id="upload-error" aria-live="polite" className="mt-2 min-h-5 text-sm text-[var(--warning)]">
                {uploadError ? <span aria-live="polite">{uploadError}</span> : null}
              </p>
            </section>

            <section aria-labelledby="sample-heading" className="card min-w-0 p-6 sm:p-8">
              <p className="eyebrow">SAMPLE</p>
              <h2 id="sample-heading" className="font-display mt-3 text-2xl leading-8">Load sample contract</h2>
              <p className="mt-2 text-[14px] leading-7 text-[var(--text-muted)]">
                Open a sample NDA and explore the workspace without uploading a file.
              </p>
              <button type="button" className="btn-secondary mt-5 px-4 py-2 text-[13px]" onClick={() => void startSample()} disabled={busy !== null}>
                {busy === 'sample' ? 'Loading sample contract...' : 'Load sample contract'}
              </button>
              <div aria-live="polite" className="mt-3 min-h-5 text-sm text-[var(--warning)]">
                {sampleError ? <p aria-live="polite">{sampleError}</p> : null}
              </div>
            </section>
          </div>
        </div>

        <section aria-labelledby="recent-heading" className="mt-12 border-t border-[var(--border)] pt-10">
          <h2 id="recent-heading" className="font-display text-2xl leading-8">Recent reviews</h2>
          {recent.length === 0 ? (
            <p className="mt-3 text-[14px] leading-7 text-[var(--text-muted)]">
              No saved reviews. Sessions are ephemeral by default.
            </p>
          ) : (
            <ul className="mt-5 flex flex-col gap-2">
              {recent.map((review) => (
                <li key={review.id}>
                  <a
                    href={`/app/review/${encodeURIComponent(review.id)}`}
                    className="card flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm hover:border-[rgba(217,74,58,0.45)]"
                  >
                    <span className="font-medium text-[var(--text)]">{review.name}</span>
                    <span className="font-mono-data text-[11px] text-[var(--text-dim)]">
                      {new Date(review.createdAt).toLocaleDateString('en-GB')}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-6 text-xs leading-5 text-[var(--text-dim)]">{DISCLAIMER}</p>
        </section>
      </main>
    </div>
  );
}
