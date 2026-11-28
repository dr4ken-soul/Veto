'use client';

export default function AppError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col items-start justify-center px-4 py-16 md:px-6 xl:px-8">
      <p className="eyebrow">SOMETHING WENT WRONG</p>
      <h1 className="font-display mt-4 text-3xl">This view could not be loaded.</h1>
      <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--text-muted)]">
        Your contract was not stored. Reload the view, or start a new review from the dashboard.
      </p>
      <button type="button" className="btn-primary mt-6" onClick={reset}>
        Try again
      </button>
      <a href="/app" className="btn-secondary mt-3">
        Back to dashboard
      </a>
    </main>
  );
}
