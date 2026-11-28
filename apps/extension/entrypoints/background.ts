/** MV3 background: message router, side panel opener and privacy-safe handoff. */

import { browser } from 'wxt/browser';
import { defineBackground } from 'wxt/utils/define-background';
import { buildReviewUrl, isSafeContextId } from '../src/handoff';
import {
  isOpenWebMessage,
  isReviewPageMessage,
  makeScanRequest,
  MSG_PANEL_READY,
  PENDING_SCAN_KEY,
  PENDING_SCAN_TTL_MS,
  type ScanRequestMessage,
} from '../src/messages';

interface StorageAreaLike {
  get(keys: string): Promise<Record<string, unknown>>;
  set(items: Record<string, unknown>): Promise<void>;
  remove(keys: string): Promise<void>;
}

interface PendingScan extends ScanRequestMessage {
  createdAt: number;
}

/** session storage is ephemeral; local storage is the fallback for older builds. */
function scanArea(): StorageAreaLike {
  const storage = browser.storage as unknown as {
    session?: StorageAreaLike;
    local: StorageAreaLike;
  };
  return storage.session ?? storage.local;
}

function isPendingScan(value: unknown): value is PendingScan {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  const age =
    typeof candidate.createdAt === 'number' && Number.isFinite(candidate.createdAt)
      ? Date.now() - candidate.createdAt
      : Number.POSITIVE_INFINITY;
  return (
    isSafeContextId(candidate.contextId) &&
    typeof candidate.pageLabel === 'string' &&
    candidate.pageLabel.length <= 80 &&
    typeof candidate.supported === 'boolean' &&
    age >= 0 &&
    age < PENDING_SCAN_TTL_MS
  );
}

async function openPanel(tabId?: number): Promise<void> {
  try {
    if (typeof tabId === 'number') {
      await browser.sidePanel?.open({ tabId });
      return;
    }
    const tabs = await browser.tabs.query({ active: true, currentWindow: true });
    const activeId = tabs[0]?.id;
    if (typeof activeId === 'number') {
      await browser.sidePanel?.open({ tabId: activeId });
    }
  } catch {
    /* Opening a panel needs a user gesture. The request is still recorded. */
  }
}

export default defineBackground(() => {
  if (browser.sidePanel?.setPanelBehavior) {
    void browser.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {
      /* Some browsers do not implement panel behaviour. */
    });
  }

  browser.action?.onClicked.addListener(() => {
    void openPanel();
  });

  browser.runtime.onMessage.addListener(async (message: unknown, sender) => {
    if (isReviewPageMessage(message)) {
      const request = makeScanRequest(
        message.contextId,
        message.pageLabel,
        message.supported,
      );
      try {
        await scanArea().set({
          [PENDING_SCAN_KEY]: { ...request, createdAt: Date.now() },
        });
      } catch {
        /* Storage can be disabled; the live broadcast below still works. */
      }
      await openPanel(sender.tab?.id);
      try {
        await browser.runtime.sendMessage(request);
      } catch {
        /* No panel listening yet. It will collect the pending request. */
      }
      return undefined;
    }

    if (isOpenWebMessage(message)) {
      try {
        await browser.tabs.create({ url: buildReviewUrl(message.contextId) });
        return { ok: true };
      } catch {
        return { ok: false };
      }
    }

    if (
      typeof message === 'object' &&
      message !== null &&
      (message as Record<string, unknown>).type === MSG_PANEL_READY
    ) {
      try {
        const stored = (await scanArea().get(PENDING_SCAN_KEY))[PENDING_SCAN_KEY];
        if (isPendingScan(stored)) {
          await scanArea().remove(PENDING_SCAN_KEY);
          return makeScanRequest(stored.contextId, stored.pageLabel, stored.supported);
        }
      } catch {
        /* Fall through: the panel stays in its collapsed state. */
      }
    }

    return undefined;
  });
});
