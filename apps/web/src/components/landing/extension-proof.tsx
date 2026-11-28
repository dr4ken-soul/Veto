'use client';

import { useState } from 'react';
import { MockButton, SectionHeading } from './primitives';

const states = [
  {
    name: 'Entry',
    body: 'The document is loaded. The review starts from the toolbar entry.',
    extra: 'entry',
  },
  {
    name: 'Scanning',
    body: 'Clauses are read in sequence. Nothing is sent for storage.',
    extra: 'scanning',
  },
  {
    name: 'Findings',
    body: 'Each clause shows its confidence and provenance before selection.',
    extra: 'findings',
  },
  {
    name: 'Detail',
    body: 'Your position, the counterparty lens and synthesis appear together.',
    extra: 'detail',
  },
] as const;

export default function ExtensionProof() {
  const [active, setActive] = useState(0);
  const selected = states[active];

  return (
    <section id="extension" aria-labelledby="extension-title" className="border-b border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-20 md:py-24 sm:px-8 lg:px-12 lg:py-28">
        <SectionHeading
          id="extension-title"
          eyebrow="EXTENSION"
          title="Bring the review to the document."
          description="A mocked Google Docs entry opens a side panel, so the clause in view is the clause under test."
        />

        <div className="card grid overflow-hidden lg:grid-cols-2">
          <div className="border-b border-[var(--border)] bg-[var(--bg-panel)] px-5 py-4 sm:px-6">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
              Mocked Google Docs integration
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-soft)] px-4 py-3">
              <span className="font-display text-[15px] text-[var(--text-muted)]">Google Docs</span>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-data text-[11px] text-[var(--text-dim)]">Sample NDA</span>
                <a
                  href="/app?demo=sample&source=gdocs"
                  className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-3 py-2 text-xs font-medium text-[#140A09]"
                >
                  Review in Veto
                </a>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
              Mocked side panel states
            </p>
            <div role="tablist" aria-label="Side panel states" className="mt-4 flex flex-wrap gap-2">
              {states.map((state, index) => (
                <button
                  key={state.name}
                  type="button"
                  role="tab"
                  id={`extension-tab-${index}`}
                  aria-selected={active === index}
                  aria-controls="extension-panel"
                  onClick={() => setActive(index)}
                  className={`font-mono-data rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.12em] transition-colors duration-[var(--duration-base)] ${
                    active === index
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]'
                      : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[rgba(217,74,58,0.45)]'
                  }`}
                >
                  {state.name}
                </button>
              ))}
            </div>

            <div
              key={selected.name}
              id="extension-panel"
              role="tabpanel"
              aria-labelledby={`extension-tab-${active}`}
              className="state-fade mt-5 ml-auto min-w-0 max-w-[420px] overflow-hidden rounded-2xl border border-white/10 bg-[#121720]"
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/10 p-4">
                <h3 className="text-[15px] font-medium text-[var(--text)]">{selected.name}</h3>
                <span className="font-mono-data text-[11px] text-[var(--accent-text)]">0{active + 1}</span>
              </div>
              <div className="p-4">
              <p className="text-[13px] leading-6 text-[var(--text-muted)]">{selected.body}</p>

              {selected.extra === 'entry' ? <div className="mt-4"><MockButton>Scan this contract</MockButton></div> : null}
              {selected.extra === 'scanning' ? (
                <div aria-hidden="true" className="mt-4 h-1 overflow-hidden rounded-full bg-[var(--bg-soft)]">
                  <div className="scan-line h-full w-1/3 bg-[var(--accent)] opacity-60" />
                </div>
              ) : null}
              {selected.extra === 'findings' ? (
                <div className="mt-4 space-y-2">
                  {[
                    { clause: 'Clause 4.2 · Residuals', severity: 'High risk', confidence: '0.82' },
                    { clause: 'Clause 2.1 · Term', severity: 'Medium risk', confidence: '0.71' },
                  ].map((item) => (
                    <div key={item.clause} className="rounded-lg border border-white/10 p-3 hover:bg-white/[0.03]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[12px] text-[var(--text)]">{item.clause}</span>
                        <span className="font-mono-data text-[10px] text-[var(--warning)]">{item.severity}</span>
                      </div>
                      <span className="font-mono-data mt-1 block text-[10px] text-[var(--text-dim)]">Confidence {item.confidence}</span>
                    </div>
                  ))}
                  <a href="/app?demo=sample" className="btn-secondary mt-3 px-4 py-2 text-xs">Open in Veto</a>
                </div>
              ) : null}
              {selected.extra === 'detail' ? (
                <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-3 text-[12px] leading-5 text-[var(--text-muted)]">
                  <p><span className="text-[var(--info)]">Your position:</span> the scope of use is narrow.</p>
                  <p><span className="text-[var(--warning)]">Counterparty lens:</span> residuals stay available.</p>
                  <p><span className="text-[var(--accent-text)]">Synthesis:</span> test the permission.</p>
                  <p className="font-mono-data border-t border-white/10 pt-2 text-[10px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                    Provenance · Clause 4.2 source span
                  </p>
                  <a href="/app?demo=sample" className="btn-secondary mt-3 px-4 py-2 text-xs">Open in Veto</a>
                </div>
              ) : null}
              </div>
            </div>
          </div>
        </div>
        <p className="font-mono-data mt-6 text-xs leading-6 text-[var(--text-dim)]">
          Mocked interface for illustration. No document is read from this page.
        </p>
      </div>
    </section>
  );
}
