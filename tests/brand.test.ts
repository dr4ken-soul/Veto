import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');

describe('emblem-only brand identity', () => {
  it.each([
    'apps/web/src/components/landing/site-nav.tsx',
    'apps/web/src/components/landing/site-footer.tsx',
    'apps/web/src/app/app/page.tsx',
    'apps/web/src/components/workspace/app-shell.tsx',
    'apps/extension/entrypoints/sidepanel/Panel.tsx',
  ])('does not render a visible wordmark in %s', (path) => {
    expect(read(path)).not.toMatch(/>\s*Veto\s*</);
  });

  it.each([
    'apps/web/public/logo.png',
    'apps/web/src/app/icon.png',
    'apps/web/src/app/apple-icon.png',
    'apps/extension/public/logo.png',
    'apps/extension/public/icon/16.png',
    'apps/extension/public/icon/32.png',
    'apps/extension/public/icon/48.png',
    'apps/extension/public/icon/128.png',
  ])('ships %s', (path) => {
    expect(existsSync(join(root, path))).toBe(true);
  });
});
