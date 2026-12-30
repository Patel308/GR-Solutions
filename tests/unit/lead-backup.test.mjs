import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chmod, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createLeadHandler } from '../../lib/leads/handler.mjs';
import { RETRY_DELAYS_MS, createEmailFallback, createLeadStore } from '../../lib/leads/backup.mjs';
import { formSubmitAccepted } from '../../lib/leads/form-submit.mjs';

const reply = (body, status = 200) => new Response(body, { status });
const request = (body) =>
  new Request('http://localhost/api/lead', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'https://grsolution.co.in', host: '127.0.0.1:3000' },
    body: JSON.stringify({ lead_id: 'GR-TEST0001', phone: '9876543210', name: 'Ravi', page: '/pricing', ...body }),
  });
const now = () => Date.UTC(2026, 11, 29);

test('FormSubmit: HTTP 200 with success false is a failure', async () => {
  assert.equal(await formSubmitAccepted(reply('{"success":"true"}')), true);
  assert.equal(await formSubmitAccepted(reply('{"success":"false","message":"needs activation"}')), false);
  assert.equal(await formSubmitAccepted(reply('{"success":false}')), false);
  assert.equal(await formSubmitAccepted(reply('{"success":"true"}', 500)), false);
  assert.equal(await formSubmitAccepted(reply('<html>ok</html>')), true);
});

test('every lead is saved, one line each, readable only by the server', async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'gr-store-'));
  const handler = createLeadHandler({ store: createLeadStore(dir), log: () => {}, now });
  await handler.post(request());
  await handler.post(request({ lead_id: 'GR-TEST0002' }));
  const file = path.join(dir, 'leads-2026-12.jsonl');
  const rows = (await readFile(file, 'utf8')).trim().split('\n').map((line) => JSON.parse(line));
  assert.deepEqual(rows.map((row) => row.lead_id), ['GR-TEST0001', 'GR-TEST0002']);
  assert.equal(rows[0].phone, '9876543210');
  assert.equal((await stat(file)).mode & 0o777, 0o600);
  await rm(dir, { recursive: true });
});

// Root may write to any file, so this one cannot be tested as root.
test("a month's file owned by another user: the lead is saved next to it", { skip: process.getuid?.() === 0 }, async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'gr-store-'));
  const locked = path.join(dir, 'leads-2026-12.jsonl');
  await writeFile(locked, '');
  await chmod(locked, 0o000);
  const logs = [];
  const handler = createLeadHandler({ store: createLeadStore(dir), log: (entry) => logs.push(entry), now });
  assert.equal((await handler.post(request())).status, 200);
  assert.equal(JSON.parse(await readFile(path.join(dir, 'leads-2026-12-b.jsonl'), 'utf8')).lead_id, 'GR-TEST0001');
  assert.ok(!logs.some((entry) => entry.event === 'lead_store_failed'));
  await rm(dir, { recursive: true });
});

test('a broken disk is logged and does not fail the lead', async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'gr-store-'));
  const notADir = path.join(dir, 'file');
  await writeFile(notADir, '');
  const logs = [];
  const handler = createLeadHandler({ store: createLeadStore(notADir), log: (entry) => logs.push(entry), now });
  assert.equal((await handler.post(request())).status, 200);
  assert.ok(logs.some((entry) => entry.event === 'lead_store_failed'));
  await rm(dir, { recursive: true });
});

test('email_failed: the server sends the email; an ordinary lead does not', async () => {
  const calls = [];
  const email = createEmailFallback({
    endpoint: 'https://mail.test/x', cc: 'b@test', siteUrl: 'https://grsolution.co.in',
    fetchImpl: async (url, init) => { calls.push({ url, headers: init.headers, body: JSON.parse(init.body) }); return reply('{"success":"true"}'); },
  });
  const handler = createLeadHandler({ email, log: () => {}, now });
  await handler.post(request());
  assert.equal(calls.length, 0);
  const response = await handler.post(request({ email_failed: true }));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).delivered, 1);
  assert.equal(calls[0].body.phone, '9876543210');
  assert.equal(calls[0].body._cc, 'b@test');
  assert.equal(calls[0].headers.Origin, 'https://grsolution.co.in');
});

test('server email down: 502 to the form, then retried in the background until it works', async () => {
  let attempts = 0;
  const queue = [];
  const handler = createLeadHandler({
    email: { send: async () => { attempts += 1; if (attempts < 3) throw new Error('down'); } },
    schedule: (task, delay) => queue.push({ task, delay }),
    log: () => {}, now,
  });
  assert.equal((await handler.post(request({ email_failed: true }))).status, 502);
  while (queue.length) { const next = queue.shift(); assert.ok(RETRY_DELAYS_MS.includes(next.delay)); await next.task(); }
  assert.equal(attempts, 3);
});

test('retries stop after the last delay, and a bot is never emailed', async () => {
  let attempts = 0;
  const queue = [];
  const handler = createLeadHandler({
    email: { send: async () => { attempts += 1; throw new Error('down'); } },
    schedule: (task) => queue.push(task), log: () => {}, now,
  });
  await handler.post(request({ email_failed: true, _honey: 'x' }));
  assert.equal(attempts, 0);
  await handler.post(request({ email_failed: true }));
  while (queue.length) await queue.shift()();
  assert.equal(attempts, 1 + RETRY_DELAYS_MS.length);
});
