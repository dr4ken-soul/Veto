import { SectionHeading } from './primitives';

const steps = [
  {
    number: '01',
    title: 'Trace the clause',
    body: 'Veto locates the exact clause and source span in the document you supplied.',
  },
  {
    number: '02',
    title: 'Argue both lenses',
    body: 'Your position and the counterparty lens are examined side by side, each tied to the text.',
  },
  {
    number: '03',
    title: 'Draft the redline',
    body: 'A proposed change is drafted from the analysis, with confidence and provenance shown before you review it.',
  },
];

export default function Mechanism() {
  return (
    <section
      id="mechanism"
      aria-labelledby="mechanism-title"
      className="border-b border-[var(--border)] bg-[var(--bg-elevated)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 py-20 md:py-24 sm:px-8 lg:px-12 lg:py-28">
        <SectionHeading
          id="mechanism-title"
          eyebrow="MECHANISM"
          title="Run an adversarial stress test"
          description="Three passes. One defensible redline."
        />
        <div className="pointer-events-none relative">
          <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-white/10 md:block" />
          <ol className="relative mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.number} className="card min-w-0 p-6 transition-shadow duration-[var(--duration-base)] hover:shadow-[inset_0_1px_0_rgba(217,74,58,0.45)] md:p-7">
              <p className="font-mono-data text-xs tracking-[0.18em] text-[var(--accent-text)]">{step.number}</p>
              <h3 className="font-display mt-6 text-[22px] leading-7 tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-3 text-[14px] leading-7 text-[var(--text-muted)]">{step.body}</p>
            </li>
          ))}
          </ol>
        </div>
        <p className="font-mono-data mt-8 text-xs leading-6 text-[var(--text-dim)]">
          Every finding carries its source span. You decide what changes before export.
        </p>
      </div>
    </section>
  );
}
