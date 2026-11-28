import { Chip, SectionHeading } from './primitives';

export default function RedlineProof() {
  return (
    <section id="redline" aria-labelledby="redline-title" className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-20 md:py-24 sm:px-8 lg:px-12 lg:py-28">
        <SectionHeading
          id="redline-title"
          eyebrow="REDLINE AND EXPORT"
          title="A redline you can inspect before you send it."
          description="Veto drafts the change. You accept, edit or reject each one before export."
        />

        <div className="grid min-w-0 gap-0 overflow-hidden rounded-2xl border border-white/10 md:grid-cols-2">
          <article className="min-w-0 bg-[#151A21] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl">Original</h3>
              <Chip>Clause 4.2</Chip>
            </div>
            <p className="mt-5 text-[14px] leading-7 text-[var(--text-muted)]">
              The receiving party may use residuals, meaning information retained in unaided memory,{' '}
              <del className="bg-[rgba(217,74,58,0.16)] text-[#FFD3CE] line-through">
                for any purpose without restriction or payment, including developing competing products and services
              </del>
              .
            </p>
          </article>

          <article className="min-w-0 bg-[#141B17] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl">Proposed redline</h3>
              <Chip>Draft for review</Chip>
            </div>
            <p className="mt-5 text-[14px] leading-7 text-[var(--text-muted)]">
              The receiving party may use residuals, meaning information retained in unaided memory,{' '}
              <ins className="bg-[rgba(127,181,138,0.16)] text-[#DCEFE0] no-underline">
                only for the purpose of this Agreement, and may not use them to develop competing products or services
              </ins>
              .
            </p>
            <p className="mt-5 border-t border-[var(--border)] pt-4 text-[13px] leading-6 text-[var(--text-dim)]">
              Proposed from the analysis of the sample contract. Nothing is exported without your review.
            </p>
          </article>
        </div>

        <div className="card mt-6 p-6 sm:p-7">
          <h3 className="font-display text-xl">Export reviewed redlines</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {['Clause and source span', 'Rationale and confidence', 'Proposed redline'].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[13px] leading-6 text-[var(--text-muted)]">
                <span aria-hidden="true" className="mt-1 font-mono-data text-[var(--success)]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="btn-secondary">Copy summary</span>
            <span className="btn-primary">Export</span>
          </div>
        </div>

        <p className="mt-4 text-xs leading-6 text-[var(--text-dim)]">
          Not legal advice. Review all changes before sharing or signing.
        </p>
      </div>
    </section>
  );
}
