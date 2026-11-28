import { SectionHeading } from './primitives';

const cards = [
  {
    title: 'Grounded provenance',
    body: 'Each finding points back to the clause text it came from.',
  },
  {
    title: 'Confidence visible',
    body: 'You see how certain a finding is, including when evidence is thin.',
  },
  {
    title: 'Human review before export',
    body: 'Veto drafts changes. You accept, edit or reject them before anything leaves the workspace.',
  },
  {
    title: 'Privacy-first by default',
    body: 'Sessions are ephemeral and contract text is not stored unless you choose to save it.',
  },
];

export default function Trust() {
  return (
    <section id="trust" aria-labelledby="trust-title" className="border-b border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <SectionHeading
          id="trust-title"
          eyebrow="TRUST"
          title="Built for review, not for rubber stamps."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <article key={card.title} className="card flex min-w-0 flex-col p-6">
              <span aria-hidden="true" className="mb-6 block h-px w-8 bg-[var(--accent)]" />
              <h3 className="text-[15px] font-medium leading-6 text-[var(--text)]">{card.title}</h3>
              <p className="mt-3 text-[13px] leading-6 text-[var(--text-muted)]">{card.body}</p>
            </article>
          ))}
        </div>
        <p className="font-mono-data mt-8 max-w-2xl text-xs leading-6 text-[var(--text-dim)]">
          Contracts are not stored by default. You can clear session data at any time.
        </p>
      </div>
    </section>
  );
}
