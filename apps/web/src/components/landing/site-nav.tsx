'use client';

import { useState } from 'react';

const links = [
  { href: '#mechanism', label: 'Mechanism' },
  { href: '#workspace', label: 'Workspace' },
  { href: '#extension', label: 'Extension' },
  { href: '#trust', label: 'Trust' },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]">
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12"
      >
        <a
          href="#top"
          className="font-display rounded-md text-[22px] font-semibold tracking-[-0.04em] text-[var(--text)]"
        >
          Veto
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-sm text-sm text-[var(--text-muted)] transition-colors duration-[var(--duration-base)] hover:text-[var(--text)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="/app?demo=sample" className="btn-primary hidden sm:inline-flex">
            Start a review
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] md:hidden"
          >
            <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
              <span className="h-px w-full bg-[var(--text)]" />
              <span className="h-px w-full bg-[var(--text)]" />
              <span className="h-px w-full bg-[var(--text)]" />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-[var(--border)] bg-[var(--bg)] px-5 pb-5 pt-2 sm:px-8 md:hidden"
      >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href} className="border-b border-[var(--border)]">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-sm py-3 text-[15px] text-[var(--text-muted)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="/app?demo=sample" className="btn-primary mt-4 w-full sm:hidden">
            Start a review
          </a>
      </div>
    </header>
  );
}
