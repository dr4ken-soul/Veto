'use client';

type DiffToken = {
  kind: 'same' | 'added' | 'removed';
  text: string;
};

function diffWords(original: string, proposed: string): DiffToken[] {
  const before = original.trim().split(/\s+/).filter(Boolean);
  const after = proposed.trim().split(/\s+/).filter(Boolean);
  if (before.length * after.length > 250000) {
    const fallback: DiffToken[] = [];
    if (before.join(' ')) fallback.push({ kind: 'removed', text: before.join(' ') });
    if (after.join(' ')) fallback.push({ kind: 'added', text: after.join(' ') });
    return fallback;
  }

  const rows = before.length + 1;
  const columns = after.length + 1;
  const table = Array.from({ length: rows }, () => new Uint32Array(columns));
  for (let i = before.length - 1; i >= 0; i -= 1) {
    for (let j = after.length - 1; j >= 0; j -= 1) {
      table[i][j] = before[i] === after[j]
        ? table[i + 1][j + 1] + 1
        : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }

  const tokens: DiffToken[] = [];
  let i = 0;
  let j = 0;
  const push = (kind: DiffToken['kind'], text: string) => {
    const last = tokens[tokens.length - 1];
    if (last && last.kind === kind) last.text = `${last.text} ${text}`;
    else tokens.push({ kind, text });
  };

  while (i < before.length && j < after.length) {
    if (before[i] === after[j]) {
      push('same', before[i]);
      i += 1;
      j += 1;
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      push('removed', before[i]);
      i += 1;
    } else {
      push('added', after[j]);
      j += 1;
    }
  }
  while (i < before.length) {
    push('removed', before[i]);
    i += 1;
  }
  while (j < after.length) {
    push('added', after[j]);
    j += 1;
  }
  return tokens;
}

export default function DiffView({ original, proposed, label }: { original: string; proposed: string; label: string }) {
  const tokens = diffWords(original, proposed);
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-4 text-[11px] text-[var(--text-dim)]">
        <span className="inline-flex items-center gap-2">
          <ins className="rounded-sm bg-[rgba(127,181,138,0.16)] px-1 text-[var(--success)] no-underline">Added</ins>
          proposed text
        </span>
        <span className="inline-flex items-center gap-2">
          <del className="rounded-sm bg-[var(--accent-soft)] px-1 text-[var(--text)]">Removed</del>
          original text
        </span>
      </div>
      <p className="font-mono-data mb-2 text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">Diff</p>
      <div
        role="group"
        aria-label={`Redline diff for ${label}`}
        className="rounded-[10px] border border-[var(--border)] bg-[#0F141B] p-4 text-[14px] leading-7 text-[var(--text-muted)]"
      >
        {tokens.length === 0 ? <span className="text-[var(--text-dim)]">No text to compare.</span> : null}
        {tokens.map((token, index) => {
          if (token.kind === 'same') return <span key={`${index}-same`}>{`${token.text} `}</span>;
          if (token.kind === 'added') {
            return (
              <ins
                key={`${index}-added`}
                className="rounded-sm bg-[rgba(127,181,138,0.16)] px-0.5 text-[var(--success)] underline decoration-[var(--success)] underline-offset-2"
              >
                {`${token.text} `}
              </ins>
            );
          }
          return (
            <del
              key={`${index}-removed`}
              className="rounded-sm bg-[var(--accent-soft)] px-0.5 text-[var(--text)] line-through decoration-[var(--accent)]"
            >
              {`${token.text} `}
            </del>
          );
        })}
      </div>
    </div>
  );
}
