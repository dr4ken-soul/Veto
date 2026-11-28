import type { ReactNode } from 'react';

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ id, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <p className="eyebrow">{eyebrow}</p>
      <h2
        id={id}
        className="font-display mt-4 text-balance text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[var(--text-muted)]">{description}</p>
      ) : null}
    </div>
  );
}

type ChipProps = {
  children: ReactNode;
};

export function Chip({ children }: ChipProps) {
  return (
    <span className="font-mono-data inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] tracking-wide text-[var(--text-muted)]">
      {children}
    </span>
  );
}

type MockButtonProps = {
  children: ReactNode;
  primary?: boolean;
};

export function MockButton({ children, primary = false }: MockButtonProps) {
  return (
    <span
      className={
        primary
          ? 'inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-[#140A09]'
          : 'inline-flex items-center justify-center rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text)]'
      }
    >
      {children}
    </span>
  );
}
