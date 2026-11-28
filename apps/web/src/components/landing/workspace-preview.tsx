'use client';

import { useEffect, useRef, useState } from 'react';
import { Chip, SectionHeading } from './primitives';

export default function WorkspacePreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="workspace"
      aria-labelledby="workspace-title"
      className="border-b border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 py-20 md:py-24 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid min-w-0 gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4">
            <SectionHeading
              id="workspace-title"
              eyebrow="WORKSPACE"
              title="One selected clause. One complete picture."
              description="The document pane and the intelligence pane stay in step, so every claim stays attached to the text."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/app?demo=sample" className="btn-secondary">Try the sample review</a>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-8">
          <div className="card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-4 sm:px-6">
            <div className="flex flex-wrap gap-2">
              <Chip>Clause 4.2</Chip>
              <Chip>Source span</Chip>
              <Chip>Confidence 0.86</Chip>
            </div>
            <p className="font-mono-data text-[11px] text-[var(--text-dim)]">Veto workspace, sample review · Sample NDA</p>
          </div>

          <div className="grid min-w-0 xl:grid-cols-[1.15fr_0.85fr] xl:min-h-[420px]">
            <div className="min-w-0 border-b border-[var(--border)] p-5 sm:p-6 lg:border-b-0 lg:border-r">
              <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
                Selected clause
              </p>
              <h3 className="font-display mt-4 text-xl leading-7">4. Intellectual Property and Residuals</h3>
              <p className="mt-4 text-[14px] leading-7 text-[var(--text-muted)]">
                All intellectual property rights in Confidential Information remain with the disclosing party.{' '}
                <span className="rounded-sm border-l-2 border-[var(--accent)] bg-[rgba(217,74,58,0.08)] px-1 text-[var(--text)]">
                  The receiving party may use residuals, meaning information retained in unaided memory, for any purpose without restriction or payment, including developing competing products and services.
                </span>
              </p>
              <p className="font-mono-data mt-5 text-[11px] text-[var(--text-dim)]">
                Illustrative analysis of the sample contract.
              </p>
            </div>

            <div className="min-w-0 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
                  Adversarial stress test
                </p>
                <span className="font-mono-data text-[10px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                  Stress test progress
                </span>
              </div>
              <div aria-hidden="true" className="mt-4 h-1 overflow-hidden rounded-full bg-[var(--bg-soft)]">
                <div className={inView ? 'preview-progress is-running' : 'preview-progress'} />
              </div>
              <dl className="mt-5 space-y-5">
                <div>
                  <dt className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--info)]">Your position</dt>
                  <dd className="mt-2 text-[14px] leading-7 text-[var(--text-muted)]">
                    The residuals permission may allow use beyond the purpose of the exchange.
                  </dd>
                </div>
                <div>
                  <dt className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--warning)]">
                    Counterparty lens
                  </dt>
                  <dd className="mt-2 text-[14px] leading-7 text-[var(--text-muted)]">
                    The clause may be read as preserving freedom to work from information held in memory.
                  </dd>
                </div>
                <div className="border-t border-[var(--border)] pt-5">
                  <dt className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--accent-text)]">Synthesis</dt>
                  <dd className="mt-2 text-[14px] leading-7 text-[var(--text-muted)]">
                    The scope of permitted use is the term worth testing and redlining here.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
