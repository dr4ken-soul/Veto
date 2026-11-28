import { describe, expect, it } from 'vitest';
import { parseContract, splitClauses, validateUpload } from '../apps/web/src/lib/parsing';
import { SAMPLE_TEXT } from '../apps/web/src/lib/sample';

describe('contract parsing', () => {
  it('finds numbered clauses with source offsets', () => {
    const clauses = splitClauses(SAMPLE_TEXT);
    expect(clauses.length).toBeGreaterThan(5);
    expect(clauses.some((c) => c.heading?.includes('Residuals'))).toBe(true);
    for (const clause of clauses) {
      expect(SAMPLE_TEXT.slice(clause.startOffset, clause.endOffset)).toBe(clause.text);
    }
  });

  it('parses pasted text as ephemeral', () => {
    const doc = parseContract(SAMPLE_TEXT, 'Test NDA', 'txt');
    expect(doc.storageMode).toBe('ephemeral');
    expect(doc.clauses.length).toBeGreaterThan(5);
  });

  it('rejects unsupported, empty and oversized uploads', () => {
    expect(validateUpload('note.md', 100)).toMatch(/Unsupported/);
    expect(validateUpload('note.txt', 0)).toMatch(/empty/);
    expect(validateUpload('note.txt', 11 * 1024 * 1024)).toMatch(/10 MB/);
    expect(validateUpload('note.txt', 100)).toBeNull();
  });
});
