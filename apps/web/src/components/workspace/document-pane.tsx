'use client';

import type { ClauseBlock, ContractDocument } from '@veto/shared';

export type SourceHighlight = {
  index: number;
  startOffset: number;
  endOffset: number;
  label: string;
};

type DocumentPaneProps = {
  documentData: ContractDocument;
  selectedClauseId?: string;
  onSelectClause: (clauseId: string) => void;
  highlight: SourceHighlight | null;
};

function ClauseBody({
  clause,
  fullText,
  highlight,
}: {
  clause: ClauseBlock;
  fullText: string;
  highlight: SourceHighlight | null;
}) {
  const located = fullText.indexOf(clause.text, clause.startOffset);
  // Validation offsets refer to the full contract text. Locate the exact start
  // of this clause body so the selected source span can be marked in place.
  const textStart = located >= 0 ? located : clause.startOffset;
  const from = highlight ? highlight.startOffset - textStart : -1;
  const to = highlight ? highlight.endOffset - textStart : -1;

  if (!highlight || from < 0 || to > clause.text.length || from >= to) {
    return <p className="mt-4 text-[14px] leading-7 text-[var(--text-muted)]">{clause.text}</p>;
  }

  return (
    <p className="mt-4 text-[14px] leading-7 text-[var(--text-muted)]">
      {clause.text.slice(0, from)}
      <mark
        id="active-source-span"
        title={highlight.label}
        className="source-span-flash rounded-sm bg-[var(--accent-soft)] px-1 text-[var(--text)] outline outline-1 outline-[var(--accent)]"
      >
        {clause.text.slice(from, to)}
      </mark>
      {clause.text.slice(to)}
    </p>
  );
}

export default function DocumentPane({ documentData, selectedClauseId, onSelectClause, highlight }: DocumentPaneProps) {
  const selected = documentData.clauses.find((clause) => clause.id === selectedClauseId);
  const clauseIds = documentData.clauses.map((clause) => clause.id);

  function handleClauseKey(event: React.KeyboardEvent<HTMLButtonElement>, id: string) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const index = clauseIds.indexOf(id);
    const next = event.key === 'ArrowDown' ? index + 1 : index - 1;
    const target = clauseIds[Math.max(0, Math.min(clauseIds.length - 1, next))];
    if (target) onSelectClause(target);
  }

  return (
    <section aria-labelledby="document-heading" className="flex min-w-0 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-4 sm:px-6">
        <div>
          <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]">Document</p>
          <h2 id="document-heading" className="font-display mt-1 text-xl leading-7">
            {documentData.name}
          </h2>
        </div>
        <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
          {documentData.type} · {documentData.clauses.length} clauses
        </p>
      </div>

      <div className="min-w-0 p-5 sm:p-6">
        <h3 className="text-[13px] font-medium text-[var(--text)]">Clauses</h3>
        <p id="clause-list-help" className="mt-1 text-xs leading-5 text-[var(--text-dim)]">
          Select one clause. The document and the intelligence pane follow the same clause.
        </p>
        {documentData.clauses.length === 0 ? (
          <p className="mt-4 text-sm leading-6 text-[var(--text-muted)]">
            No clauses were found. Paste contract text with numbered clauses to review it here.
          </p>
        ) : (
          <ul aria-describedby="clause-list-help" className="mt-4 flex flex-col gap-2">
            {documentData.clauses.map((clause) => {
              const isSelected = clause.id === selectedClauseId;
              return (
                <li key={clause.id}>
                  <button
                    type="button"
                    aria-current={isSelected ? 'true' : undefined}
                    aria-pressed={isSelected}
                    onClick={() => onSelectClause(clause.id)}
                    onKeyDown={(event) => handleClauseKey(event, clause.id)}
                    className={`w-full border-b border-white/8 px-4 py-4 text-left transition-colors duration-[var(--duration-base)] sm:px-5 ${
                      isSelected
                        ? 'border-l-2 border-l-[var(--accent)] bg-[rgba(217,74,58,0.08)]'
                        : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <span className="font-mono-data block text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {clause.riskLevel ? (
                        <span aria-hidden="true" className={`mr-2 inline-block h-2 w-2 rounded-full ${
                          clause.riskLevel === 'high' || clause.riskLevel === 'critical' ? 'bg-[var(--accent)]' : 'bg-[var(--warning)]'
                        }`} />
                      ) : null}
                      Clause {clause.index}
                      {clause.heading ? ` · ${clause.heading}` : ''}
                    </span>
                    <span className="mt-2 block overflow-hidden text-ellipsis whitespace-nowrap text-[13px] leading-6 text-[var(--text-muted)]">
                      {clause.text}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-8 border-t border-[var(--border)] pt-6">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
            Selected clause text
          </p>
          {selected ? (
            <div className="mt-3">
              <h3 className="font-display text-lg leading-7">
                {selected.heading ? `${selected.index}. ${selected.heading}` : `Clause ${selected.index}`}
              </h3>
              <ClauseBody clause={selected} fullText={documentData.text} highlight={highlight} />
              {highlight ? (
                <p className="font-mono-data mt-4 text-[11px] text-[var(--text-dim)]">
                  Source span highlighted: {highlight.label}
                </p>
              ) : null}
            </div>
          ) : (
            <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">Select a clause to run a stress test.</p>
          )}
        </div>
      </div>
    </section>
  );
}
