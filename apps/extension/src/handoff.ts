/**
 * Privacy-safe handoff helpers.
 *
 * Only an opaque context id is ever placed in the review URL. Contract text,
 * page titles and page URLs are never included in the handoff.
 */

export const WEB_BASE_URL_FALLBACK = 'http://localhost:3000';
export const REVIEW_ROUTE_PREFIX = '/app/review';

const SAFE_CONTEXT_ID = /^[A-Za-z0-9_-]{8,64}$/;

/** Opaque, non-sensitive identifier used to link the panel to a web review. */
export function newContextId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Reject anything that is not an opaque id before it reaches a URL. */
export function isSafeContextId(value: unknown): value is string {
  return typeof value === 'string' && SAFE_CONTEXT_ID.test(value);
}

function normaliseBaseUrl(value: string | undefined): string {
  if (!value || !value.trim()) return WEB_BASE_URL_FALLBACK;
  try {
    const parsed = new URL(value.trim());
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return WEB_BASE_URL_FALLBACK;
    }
    const path = parsed.pathname.replace(/\/+$/, '');
    return `${parsed.origin}${path === '/' ? '' : path}`;
  } catch {
    return WEB_BASE_URL_FALLBACK;
  }
}

/** Origins the extension is allowed to hand off to. */
export function allowedWebOrigins(): string[] {
  const env = import.meta.env as unknown as Record<string, string | undefined>;
  const raw = env.EXTENSION_ALLOWED_ORIGINS ?? '';
  return raw.split(',').map((item) => item.trim()).filter(Boolean);
}

/** Web app origin, from VITE_VETO_WEB_URL with a localhost:3000 default. */
export function getWebBaseUrl(): string {
  const env = import.meta.env as unknown as Record<string, string | undefined>;
  const base = normaliseBaseUrl(env.VITE_VETO_WEB_URL);
  const allowed = allowedWebOrigins();
  if (allowed.length && !allowed.includes(new URL(base).origin)) {
    return allowed[0];
  }
  return base;
}

/**
 * Build the web app review route. The only dynamic part is an opaque id.
 * No query string or fragment is used, so no contract content can leak here.
 */
export function buildReviewUrl(contextId: string): string {
  if (!isSafeContextId(contextId)) {
    throw new Error('Refusing to build a review URL without a safe context id');
  }
  return `${getWebBaseUrl()}/app?demo=sample&source=extension&context=${encodeURIComponent(contextId)}`;
}
