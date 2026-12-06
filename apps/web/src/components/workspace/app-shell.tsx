'use client';

import type { ReactNode } from 'react';
import BrandLogo from '@/components/brand-logo';

type WorkspaceShellProps = {
  children: ReactNode;
  reviewId?: string;
};

export default function WorkspaceShell({ children, reviewId }: WorkspaceShellProps) {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <a
        href="#main"
        className="sr-only rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[#140A09] focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70]"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-4">
            <a href="/" aria-label="Veto home" className="inline-flex items-center rounded-md">
              <BrandLogo size={38} priority />
            </a>
            <span aria-hidden="true" className="h-5 w-px bg-[var(--border)]" />
            <span className="font-mono-data text-[11px] uppercase tracking-[0.18em] text-[var(--text-dim)]">
              Review workspace
            </span>
            <span className="font-mono-data inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--info)]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--info)]" />
              Privacy first
            </span>
          </div>
          <nav aria-label="Workspace navigation" className="flex flex-wrap items-center gap-2 sm:gap-3">
            {reviewId ? (
              <a href={`/app/review/${encodeURIComponent(reviewId)}`} className="rounded-md px-2 py-1 text-sm text-[var(--text-muted)] hover:text-[var(--text)]">
                Workspace
              </a>
            ) : null}
            <a href="/app" className="btn-secondary px-4 py-2 text-[13px]">
              Dashboard
            </a>
            <a href="/app" className="btn-primary px-4 py-2 text-[13px]">
              New review
            </a>
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
