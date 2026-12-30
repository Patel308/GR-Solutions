// Two safety nets behind the browser's own FormSubmit email, neither of which
// needs a token or an account:
//
//   1. createLeadStore: one JSON line per lead in LEAD_STORE_DIR, a Docker
//      volume mounted by deploy/grsolution/deploy.sh, so leads survive
//      restarts and blue/green deploys (docker logs do not).
//   2. createEmailFallback: when the browser could not reach FormSubmit (ad
//      blocker, bad network, FormSubmit error), the server sends the same
//      email itself and keeps retrying in the background.

import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { formSubmitAccepted } from './form-submit.mjs';

const TIMEOUT_MS = 8000;
const MINUTE = 60 * 1000;
export const RETRY_DELAYS_MS = [1 * MINUTE, 5 * MINUTE, 30 * MINUTE, 120 * MINUTE];

export function createLeadStore(dir) {
  if (!dir) return null;
  return {
    /** One file a month: leads-2026-12.jsonl. Rejects if the disk write fails. */
    async save(entry) {
      await mkdir(dir, { recursive: true, mode: 0o700 });
      const month = String(entry.received_at || new Date().toISOString()).slice(0, 7);
      const append = (name) => appendFile(path.join(dir, name), `${JSON.stringify(entry)}\n`, { mode: 0o600 });
      try {
        await append(`leads-${month}.jsonl`);
      } catch (error) {
        // The month's file can belong to another user, when the previous slot made it
        // during a deploy (deploy/grsolution/start.sh). Save the lead next to it.
        if (error.code !== 'EACCES') throw error;
        await append(`leads-${month}-b.jsonl`);
      }
    },
  };
}

export function createEmailFallback({ endpoint, cc, siteUrl, fetchImpl = (...args) => fetch(...args) } = {}) {
  if (!endpoint) return null;
  return {
    async send(record) {
      const fields = Object.fromEntries(Object.entries(record).filter(([, value]) => value));
      const response = await fetchImpl(endpoint, {
        method: 'POST',
        // FormSubmit checks which site a submission comes from.
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: siteUrl, Referer: `${siteUrl}/` },
        body: JSON.stringify({
          _subject: `Website lead ${record.lead_id} (sent by the server)`,
          _cc: cc,
          ...fields,
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!(await formSubmitAccepted(response))) throw new Error(`email not accepted (HTTP ${response.status})`);
    },
  };
}
