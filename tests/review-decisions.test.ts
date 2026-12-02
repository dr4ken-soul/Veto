import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearReviewState,
  getDecision,
  hasDecision,
  setDecision,
} from '../apps/web/src/components/workspace/review-state';

describe('redline reviewer decisions', () => {
  beforeEach(() => {
    clearReviewState('review-1');
  });

  it('keeps an unreviewed finding unreviewed', () => {
    expect(getDecision('review-1', 'finding-1')).toBeUndefined();
    expect(hasDecision('review-1', 'finding-1')).toBe(false);
  });

  it('returns an explicit accepted decision after the reviewer accepts', () => {
    setDecision('review-1', 'finding-1', 'accepted');

    expect(getDecision('review-1', 'finding-1')).toBe('accepted');
    expect(hasDecision('review-1', 'finding-1')).toBe(true);
  });

  it('allows the reviewer to change an accepted decision to rejected', () => {
    setDecision('review-1', 'finding-1', 'accepted');
    setDecision('review-1', 'finding-1', 'rejected');

    expect(getDecision('review-1', 'finding-1')).toBe('rejected');
  });
});
