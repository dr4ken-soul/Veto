/** Mocked, clearly labelled page entry that requests a Veto side panel scan. */

import { designTokens } from '@veto/shared';
import { browser } from 'wxt/browser';
import { defineContentScript } from 'wxt/utils/define-content-script';
import { newContextId } from '../src/handoff';
import { MSG_REVIEW_PAGE } from '../src/messages';

const ENTRY_ID = 'veto-review-entry';
const NOTE_ID = 'veto-review-entry-note';

const SANS = 'Instrument Sans, "Segoe UI", system-ui, sans-serif';
const MONO = '"IBM Plex Mono", ui-monospace, monospace';

/** The demo scan only works on pages with a reasonable amount of text. */
function hasScanText(): boolean {
  const text = document.body?.innerText ?? document.body?.textContent ?? '';
  return text.trim().length >= 200;
}

export default defineContentScript({
  matches: ['https://docs.google.com/document/*'],
  runAt: 'document_idle',
  main() {
    if (document.getElementById(ENTRY_ID) || !document.body) return;

    const host = document.createElement('div');
    host.id = ENTRY_ID;
    host.setAttribute('role', 'presentation');
    host.style.cssText = [
      'position:fixed',
      'right:16px',
      'bottom:16px',
      'z-index:2147483647',
      'display:flex',
      'flex-direction:column',
      'align-items:flex-end',
      'gap:6px',
      `font-family:${SANS}`,
    ].join(';');

    const badge = document.createElement('span');
    badge.textContent = 'DEMO ENTRY';
    badge.setAttribute('aria-hidden', 'true');
    badge.style.cssText = [
      `font-family:${MONO}`,
      'font-size:10px',
      'letter-spacing:0.12em',
      `color:${designTokens.textMuted}`,
      `background:${designTokens.bg}`,
      `border:1px solid ${designTokens.border}`,
      'border-radius:999px',
      'padding:3px 8px',
    ].join(';');

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Review in Veto';
    button.id = `${ENTRY_ID}-button`;
    button.title = 'Demo: open the Veto side panel';
    button.setAttribute(
      'aria-label',
      'Demo: Review in Veto. Opens a mocked Veto scan in the side panel. Contract text is sent only when you run a scan.',
    );
    button.setAttribute('aria-describedby', NOTE_ID);
    button.style.cssText = [
      'display:inline-flex',
      'align-items:center',
      'justify-content:center',
      'min-height:36px',
      'min-width:36px',
      'padding:0 16px',
      'border:0',
      `border-radius:999px`,
      `background:${designTokens.accent}`,
      `color:${designTokens.bg}`,
      `font-family:${SANS}`,
      'font-size:13px',
      'font-weight:600',
      'letter-spacing:0.01em',
      'cursor:pointer',
    ].join(';');

    const note = document.createElement('span');
    note.id = NOTE_ID;
    note.textContent = 'Added by Veto for demonstration. Nothing is uploaded.';
    note.style.cssText = [
      `font-family:${SANS}`,
      'font-size:11px',
      `color:${designTokens.textMuted}`,
      `background:${designTokens.bg}`,
      `border:1px solid ${designTokens.border}`,
      'border-radius:6px',
      'padding:4px 8px',
      'max-width:240px',
      'text-align:right',
    ].join(';');

    button.addEventListener('focus', () => {
      button.style.outline = `2px solid ${designTokens.text}`;
      button.style.outlineOffset = '2px';
    });
    button.addEventListener('blur', () => {
      button.style.outline = '';
      button.style.outlineOffset = '';
    });

    button.addEventListener('click', () => {
      void browser.runtime
        .sendMessage({
          type: MSG_REVIEW_PAGE,
          contextId: newContextId(),
          pageLabel: 'This page',
          supported: hasScanText(),
        })
        .catch(() => {
          /* The entry stays visible if the background is not available. */
        });
    });

    const dismiss = document.createElement('button');
    dismiss.type = 'button';
    dismiss.textContent = 'Dismiss Veto demo entry';
    dismiss.style.cssText = [
      `font-family:${SANS}`,
      'font-size:11px',
      `color:${designTokens.textMuted}`,
      `background:${designTokens.bg}`,
      `border:1px solid ${designTokens.border}`,
      'border-radius:6px',
      'padding:4px 8px',
      'cursor:pointer',
    ].join(';');
    dismiss.addEventListener('click', () => host.remove());

    host.append(badge, button, note, dismiss);
    document.body.appendChild(host);
  },
});
