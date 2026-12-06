'use client';

import { useEffect, useRef, useState } from 'react';
import BrandLogo from '@/components/brand-logo';

const links = [
  { href: '#mechanism', label: 'Mechanism' },
  { href: '#workspace', label: 'Workspace' },
  { href: '#extension', label: 'Extension' },
  { href: '#trust', label: 'Trust' },
];

const sectionIds = ['top', 'mechanism', 'workspace', 'extension', 'trust'];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#top');
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    menuRef.current?.querySelector<HTMLElement>('a')?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab' || !menuRef.current) return;
      const items = Array.from(menuRef.current.querySelectorAll<HTMLElement>('a, button'));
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
      : 'relative rounded-sm text-sm font-medium text-[var(--text-muted)] transition-colors duration-[180ms] hover:text-[var(--text)]';
    const current = active === href
      ? `${mobile ? ' text-[var(--text)]' : ' text-[var(--text)] after:absolute after:bottom-[-6px] after:left-0 after:h-px after:w-full after:bg-[var(--accent)]'}`
      : '';
    return `${base}${current}`;
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 px-6 md:px-8 lg:px-10 transition-all duration-[220ms] ${
        scrolled ? 'border-b border-white/10 bg-[#0B0D10]/80 backdrop-blur-md' : 'border-b border-white/0'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between md:h-20"
      >
        <a href="/" aria-label="Veto home" className="inline-flex items-center rounded-md">
          <BrandLogo size={44} priority />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass(link.href)} aria-current={active === link.href ? 'location' : undefined}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="/app" className="btn-primary h-11 px-5 text-sm">
            Start a review
          </a>
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[var(--text)] md:hidden"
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
        className="border-t border-white/10 bg-[#0B0D10]/95 px-6 pb-6 pt-2 backdrop-blur-md md:hidden"
      >
        <ul className="flex flex-col">
          {links.map((link) => (
            <li key={link.href} className="border-b border-white/10">
              <a href={link.href} onClick={() => setOpen(false)} className={linkClass(link.href, true)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="/app" className="btn-primary mt-5 w-full" onClick={() => setOpen(false)}>
          Start a review
        </a>
      </div>
    </header>
  );
}
