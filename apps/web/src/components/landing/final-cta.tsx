export default function FinalCta() {
  return (
    <section id="start" aria-labelledby="final-cta-title" className="relative isolate overflow-hidden bg-[var(--bg)]">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="max-w-3xl">
          <p className="eyebrow">START A REVIEW</p>
          <h2
            id="final-cta-title"
            className="font-display mt-5 text-balance text-[clamp(2.25rem,5vw,4rem)] leading-[1.06] tracking-[-0.035em]"
          >
            Review the clause before it becomes your problem.
          </h2>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="/app?demo=sample" className="btn-primary px-8 py-4 text-base">
              Start a review
            </a>
            <p className="font-mono-data text-xs leading-6 text-[var(--text-dim)]">
              Not legal advice. You review every redline before export.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
