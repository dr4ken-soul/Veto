const links = [
  { href: '#mechanism', label: 'Mechanism' },
  { href: '#workspace', label: 'Workspace' },
  { href: '#extension', label: 'Extension' },
  { href: '#trust', label: 'Trust' },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-5 py-10 sm:px-8 lg:flex-row lg:items-start lg:justify-between lg:px-12">
        <div className="min-w-0">
          <p className="font-display text-xl font-semibold tracking-[-0.04em]">Veto</p>
          <p className="font-mono-data mt-3 max-w-xl text-[11px] leading-6 text-[var(--text-dim)]">
            Not legal advice. You are responsible for reviewing changes before sharing or signing.
          </p>
        </div>
        <nav aria-label="Footer" className="min-w-0">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="rounded-sm text-[13px] text-[var(--text-muted)] hover:text-[var(--text)]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="font-mono-data mt-4 text-[11px] text-[var(--text-dim)]">
            Contracts are not stored by default. You can clear session data at any time.
          </p>
        </nav>
      </div>
    </footer>
  );
}
