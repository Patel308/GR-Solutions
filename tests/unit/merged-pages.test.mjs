// Merged service pages (data/mergedServicePages.json, 24 Dec 2026): each old URL
// must redirect once, permanently, to a page that still exists.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const merged = require('../../data/mergedServicePages.json');
const nextConfig = require('../../next.config.js');

test('merged pages redirect permanently and never chain', async () => {
  const redirects = await nextConfig.redirects();
  const sources = new Set(redirects.map((rule) => rule.source));
  assert.equal(new Set(merged.map((item) => item.from)).size, merged.length, 'no duplicate source');
  for (const { from, to } of merged) {
    const rules = redirects.filter((rule) => rule.source === `/services/${from}`);
    assert.equal(rules.length, 1, from);
    assert.deepEqual([rules[0].destination, rules[0].permanent], [`/services/${to}`, true], from);
    assert.ok(!sources.has(rules[0].destination), `${from} would redirect twice`);
  }
});

test('no other redirect points at a merged page', async () => {
  const gone = new Set(merged.map((item) => `/services/${item.from}`));
  const redirects = await nextConfig.redirects();
  assert.deepEqual(redirects.filter((rule) => gone.has(rule.destination)), []);
});
