'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { startSampleReview } from './review-state';

type ReviewUnavailableProps = {
  message?: string;
};

export default function ReviewUnavailable({ message }: ReviewUnavailableProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadSample() {
    setBusy(true);
    setError(null);
    const result = await startSampleReview();
    setBusy(false);
    if (!result.ok || !result.id) {
      setError(result.error ?? 'The sample contract could not be loaded. Try uploading a contract instead.');
      return;
    }
    const url = `/app/review/${encodeURIComponent(result.id)}`;
    if (url === window.location.pathname) {
      window.location.assign(url);
      return;
    }
    router.push(url);
  }

  return (
    <div className="card entrance mx-auto w-full max-w-2xl p-6 sm:p-8">
      <p className="eyebrow">REVIEW UNAVAILABLE</p>
      <h1 className="font-display mt-4 text-3xl leading-tight tracking-[-0.03em]">Review unavailable</h1>
      <p className="mt-4 text-[15px] leading-7 text-[var(--text-muted)]">
        {message ?? 'Load a sample contract or upload a contract to start again.'}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" className="btn-primary" onClick={loadSample} disabled={busy}>
          {busy ? 'Loading sample contract...' : 'Load sample contract'}
        </button>
        <a href="/app#upload" className="btn-secondary">
          Upload a contract
        </a>
      </div>
      <div aria-live="polite" className="mt-5 min-h-6 text-sm text-[var(--warning)]">
        {error ? <p role="alert">{error}</p> : null}
      </div>
    </div>
  );
}
