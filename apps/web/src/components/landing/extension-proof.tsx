import { MockButton, SectionHeading } from './primitives';

const states = [
  {
    name: 'Entry',
    body: 'The document is loaded. The review starts from the toolbar entry.',
  },
  {
    name: 'Scanning',
    body: 'Clauses are read in sequence. Nothing is sent for storage.',
  },
  {
    name: 'Findings',
    body: 'Each clause shows its confidence and provenance before selection.',
  },
  {
    name: 'Detail',
    body: 'Your position, the counterparty lens and synthesis appear together.',
  },
];

export default function ExtensionProof() {
  return (
    <section id="extension" aria-labelledby="extension-title" className="border-b border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <SectionHeading
          id="extension-title"
          eyebrow="EXTENSION"
          title="Bring the review to the document."
          description="A mocked Google Docs entry opens a side panel, so the clause in view is the clause under test."
        />

        <div className="card overflow-hidden">
          <div className="border-b border-[var(--border)] bg-[var(--bg-panel)] px-5 py-4 sm:px-6">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
              Mocked Google Docs toolbar
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-soft)] px-4 py-3">
              <span className="font-display text-[15px] text-[var(--text-muted)]">Google Docs</span>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-data text-[11px] text-[var(--text-dim)]">Sample NDA</span>
                <MockButton primary>Review in Veto</MockButton>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
              Mocked side panel states
            </p>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {states.map((state, index) => (
                <li key={state.name} className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--bg-panel)] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[14px] font-medium text-[var(--text)]">{state.name}</h3>
                    <span className="font-mono-data text-[11px] text-[var(--accent)]">0{index + 1}</span>
                  </div>
                  <p className="mt-2 text-[13px] leading-6 text-[var(--text-muted)]">{state.body}</p>
                  {state.name === 'Scanning' ? (
                    <div aria-hidden="true" className="mt-4 h-1 overflow-hidden rounded-full bg-[var(--bg-soft)]">
                      <div className="scan-line h-full w-1/3 bg-[var(--accent)] opacity-60" />
                    </div>
                  ) : null}
                  {state.name === 'Entry' ? (
                    <div className="mt-4"><MockButton>Scan this contract</MockButton></div>
                  ) : null}
                  {state.name === 'Findings' ? (
                    <div className="mt-4"><MockButton>Open in Veto</MockButton></div>
                  ) : null}
                  {state.name === 'Detail' ? (
                    <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-3 text-[12px] leading-5 text-[var(--text-muted)]">
                      <p><span className="text-[var(--info)]">Your position:</span> the scope of use is narrow.</p>
                      <p><span className="text-[var(--warning)]">Counterparty lens:</span> residuals stay available.</p>
                      <p><span className="text-[var(--accent)]">Synthesis:</span> test the permission.</p>
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <p className="font-mono-data mt-6 text-xs leading-6 text-[var(--text-dim)]">
          Mocked interface for illustration. No document is read from this page.
        </p>
      </div>
    </section>
  );
}
