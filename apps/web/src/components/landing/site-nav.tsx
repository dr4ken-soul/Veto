'use client';

import { useEffect, useRef, useState } from 'react';

const links = [
  { href: '#mechanism', label: 'Mechanism' },
  { href: '#workspace', label: 'Workspace' },
  { href: '#extension', label: 'Extension' },
  { href: '#trust', label: 'Trust' },
];

const sectionIds = ['top', 'mechanism', 'workspace', 'extension', 'trust'];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#top');
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    menu?.querySelector<HTMLElement>('a')?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab' || !menu) return;
      const items = Array.from(menu.querySelectorAll<HTMLElement>('a, button'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  function linkClass(href: string, mobile = false) {
    const base = mobile
      ? 'block rounded-sm py-3 text-[15px] text-[var(--text-muted)]'
      : 'relative rounded-sm text-sm text-[var(--text-muted)] transition-colors duration-[var(--duration-base)] hover:text-[var(--text)]';
    const current = active === href
      ? `${mobile ? ' text-[var(--text)]' : ' text-[var(--text)] after:absolute after:bottom-[-6px] after:left-0 after:h-px after:w-full after:bg-[var(--accent)]'}`
      : '';
    return `${base}${current}`;
  }

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)] transition-all duration-[var(--duration-base)]">
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12"
      >
        <a href="#top" className="font-display rounded-md text-[22px] font-semibold tracking-[-0.04em] text-[var(--text)]">
          Veto
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass(link.href)} aria-current={active === link.href ? 'location' : undefined}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="/app?demo=sample" className="btn-primary hidden h-11 px-5 text-sm sm:inline-flex">
            Start a review
          </a>
          <button
            ref={buttonRef}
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
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
        hidden={!open}
        className="border-t border-[var(--border)] bg-[var(--bg)] px-5 pb-5 pt-2 sm:px-8 md:hidden"
      >
        <ul className="flex flex-col">
          {links.map((link) => (
            <li key={link.href} className="border-b border-[var(--border)]">
              <a href={link.href} onClick={() => setOpen(false)} className={linkClass(link.href, true)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="/app?demo=sample" className="btn-primary mt-4 w-full sm:hidden" onClick={() => setOpen(false)}>
          Start a review
        </a>
      </div>
    </header>
  );
}
