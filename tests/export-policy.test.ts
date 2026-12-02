import { describe, expect, it } from 'vitest';
import { canExportReview } from '../apps/web/src/lib/export-policy';

describe('review export readiness', () => {
  it('does not allow export before any finding has an explicit decision', () => {
    expect(canExportReview(new Set())).toBe(false);
  });

  it('allows export after one finding has been explicitly reviewed', () => {
    expect(canExportReview(new Set(['finding-1']))).toBe(true);
  });

  it('keeps export available when a reviewer changes a decision', () => {
    expect(canExportReview(new Set(['finding-1', 'finding-2']))).toBe(true);
  });
});
