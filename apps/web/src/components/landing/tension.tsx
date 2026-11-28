import { SectionHeading } from './primitives';

const cards = [
  {
    title: 'Hidden liability',
    body: 'A clause can move risk without changing the headline terms. Veto shows where the burden lands and the contract text behind the finding.',
  },
  {
    title: 'Unclear obligations',
    body: 'Vague duties can look settled on the page. Veto separates what the wording requires from what each side assumes it means.',
  },
  {
    title: 'Weak leverage',
    body: 'A small edit can shift the balance of an agreement. Veto sets out the argument from both positions before drafting a redline.',
  },
];

export default function Tension() {
  return (
    <section
      id="tension"
      aria-labelledby="tension-title"
      className="border-b border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <SectionHeading
          id="tension-title"
          eyebrow="THE COST OF MISSING A CLAUSE"
          title="Most contract tools summarise. They do not challenge what the other side gains."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((card, index) => (
            <article key={card.title} className="card flex min-w-0 flex-col p-6 lg:p-7">
              <p className="font-mono-data text-xs text-[var(--accent-text)]">0{index + 1}</p>
              <h3 className="font-display mt-6 text-[22px] leading-7 tracking-[-0.02em]">{card.title}</h3>
              <p className="mt-3 text-[14px] leading-7 text-[var(--text-muted)]">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
