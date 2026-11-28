import ProvenanceCanvas from '../provenance-canvas';
import { Chip } from './primitives';

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate min-h-[92svh] overflow-hidden border-b border-[var(--border)]">
      <ProvenanceCanvas />
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-20 pt-16 sm:px-8 lg:px-12 lg:pb-28 lg:pt-24">
        <div className="grid min-w-0 gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
          <div className="min-w-0">
            <p className="eyebrow">ADVERSARIAL CONTRACT REVIEW</p>
            <h1
              id="hero-title"
              className="font-display mt-6 max-w-[17ch] text-balance text-[clamp(2.6rem,6vw,4.75rem)] leading-[1.03] tracking-[-0.04em]"
            >
              Stress-test every clause before you sign.
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-8 text-[var(--text-muted)] sm:text-[17px]">
              Veto challenges contract language from two lenses, surfaces grounded risk with provenance, and drafts redlines you can review before export.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="/app?demo=sample" className="btn-primary">
                Start a review
              </a>
              <a href="#mechanism" className="btn-secondary">
                See how it works
              </a>
            </div>
            <p className="font-mono-data mt-6 text-xs leading-6 text-[var(--text-dim)]">
              Not legal advice. You review every redline before export.
            </p>
          </div>

          <div className="min-w-0">
            <div className="card overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3">
                <span className="font-mono-data text-[11px] uppercase tracking-[0.18em] text-[var(--text-dim)]">
                  Sample contract preview
                </span>
                <span className="font-mono-data rounded-full border border-[rgba(217,74,58,0.35)] bg-[rgba(217,74,58,0.12)] px-3 py-1 text-[10px] tracking-[0.12em] uppercase text-[#F0A39A]">
                  Live stress test
                </span>
              </div>
              <div className="grid gap-0 sm:grid-cols-2">
                <div className="min-w-0 border-b border-[var(--border)] p-5 sm:border-b-0 sm:border-r">
                  <p className="font-mono-data text-[11px] text-[var(--text-dim)]">Sample NDA</p>
                  <p className="font-display mt-3 text-lg leading-7">4. Intellectual Property and Residuals</p>
                  <p className="mt-3 text-[13px] leading-6 text-[var(--text-muted)]">
                    The receiving party may use residuals
                    <span className="rounded-sm bg-[var(--accent-soft)] px-1 text-[var(--text)]">
                      , for any purpose without restriction or payment, including developing competing products and services
                    </span>
                    .
                  </p>
                </div>
                <div className="min-w-0 p-5">
                  <p className="font-mono-data text-[11px] text-[var(--text-dim)]">Adversarial stress test</p>
                  <div className="mt-3 space-y-3">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--info)]">Your position</p>
                      <p className="mt-1 text-[13px] leading-6 text-[var(--text-muted)]">
                        The residuals permission may reach beyond the purpose of the discussion.
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--warning)]">Counterparty lens</p>
                      <p className="mt-1 text-[13px] leading-6 text-[var(--text-muted)]">
                        The wording may preserve freedom to build on information retained in memory.
                      </p>
                    </div>
                    <div className="border-t border-[var(--border)] pt-3">
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent)]">Synthesis</p>
                      <p className="mt-1 text-[13px] leading-6 text-[var(--text-muted)]">
                        The scope of use is the point to test before agreeing.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 border-t border-[var(--border)] px-5 py-4">
                <Chip>Clause 4.2</Chip>
                <Chip>Source span</Chip>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
