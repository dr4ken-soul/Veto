import { describe, expect, it } from 'vitest';

function luminance(hex: string): number {
  const value = hex.replace('#', '');
  const channels = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
  const linear = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const pairs: [string, string][] = [
  ['#F3F1EC', '#0B0D10'], ['#B8B2A8', '#0B0D10'], ['#8A857D', '#0B0D10'],
  ['#F3F1EC', '#171C23'], ['#B8B2A8', '#171C23'], ['#8A857D', '#171C23'],
  ['#F0A39A', '#171C23'], ['#F0A39A', '#1D2430'],
  ['#7FB58A', '#171C23'], ['#D9A441', '#171C23'], ['#8FB7C9', '#171C23'],
  ['#FFD3CE', '#151A21'], ['#DCEFE0', '#141B17'],
];

describe('WCAG 2.2 AA text contrast', () => {
  it.each(pairs)('%s on %s reaches 4.5:1', (fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});
