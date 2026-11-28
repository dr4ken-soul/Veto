import { Chip } from './primitives';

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
    <section id="tension" aria-labelledby="tension-title" className="border-b border-white/8 bg-[var(--bg)]">
      <div className="mx-auto w-full max-w-[1280px] px-6 py-20 md:px-8 md:py-24 lg:px-10 lg:py-28">
        <div className="grid min-w-0 gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow">THE COST OF MISSING A CLAUSE</p>
            <h2
              id="tension-title"
              className="font-display mt-4 max-w-[18ch] text-3xl leading-[1.05] tracking-[-0.02em] md:text-5xl"
            >
              Most contract tools summarise. They do not challenge what the other side gains.
            </h2>
          </div>
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {cards.map((card, index) => (
              <article
                key={card.title}
                className="rounded-xl border border-white/10 bg-[var(--bg-elevated)] p-5 transition-colors duration-[var(--duration-base)] hover:border-[rgba(217,74,58,0.45)]"
              >
                <p className="font-mono-data text-xs text-[var(--accent-text)]">0{index + 1}</p>
                <h3 className="text-sm font-semibold text-[var(--text)]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          <Chip>Contract risk</Chip>
          <Chip>Evidence first</Chip>
        </div>
      </div>
    </section>
  );
}
