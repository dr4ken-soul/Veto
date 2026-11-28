import { afterEach, describe, expect, it } from 'vitest';
import { resolveProviderConfig } from '../apps/web/src/lib/ai';

const keys = ['AI_PROVIDER','AI_BASE_URL','AI_MODEL'];
const original = Object.fromEntries(keys.map((k) => [k, process.env.AI_PROVIDER === undefined ? undefined : process.env[k]]));

afterEach(() => {
  for (const k of keys) {
    const v = original[k];
    if (v === undefined) delete process.env[k]; else process.env[k] = v;
  }
});

describe('AI provider configuration', () => {
  it('defaults to Groq with the official OpenAI-compatible endpoint', () => {
    delete process.env.AI_PROVIDER;
    delete process.env.AI_BASE_URL;
    delete process.env.AI_MODEL;
    expect(resolveProviderConfig()).toEqual({
      id: 'groq',
      base: 'https://api.groq.com/openai/v1',
      model: 'llama-3.3-70b-versatile',
    });
  });

  it('supports OpenAI', () => {
    process.env.AI_PROVIDER = 'openai';
    expect(resolveProviderConfig().base).toBe('https://api.openai.com/v1');
  });

  it('rejects an unknown provider without a base URL', () => {
    process.env.AI_PROVIDER = 'mystery';
    delete process.env.AI_BASE_URL;
    expect(() => resolveProviderConfig()).toThrow(/Unsupported AI_PROVIDER/);
  });
});
