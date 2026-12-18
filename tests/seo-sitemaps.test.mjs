import { test } from 'node:test';
import assert from 'node:assert/strict';
import { entriesForSitemap, sitemap, newsSitemap } from '../scripts/seo-sitemaps.mjs';
const now = Date.parse('2026-12-18T12:00:00Z');
const current = { slug:'actualité', title:'Économie & société', date:'2026-12-18', status:'published' };
test('public URLs only, clean article path, no future or draft', () => {
  const output = sitemap([current,{...current,slug:'draft',status:'draft'},{...current,slug:'future',scheduledAt:'2026-12-19'}], now);
  assert.match(output, /article\/actualit%C3%A9/);
  assert.doesNotMatch(output, /draft|future/);
});
test('news limited to two days, XML escaped, no future dates', () => {
  const output = newsSitemap([current,{...current,slug:'old',date:'2026-12-15'},{...current,slug:'future',date:'2026-12-19'}],now);
  assert.match(output, /Économie &amp; société/);
  assert.doesNotMatch(output, /article\/old|article\/future/);
});
test('database version wins on duplicate slug', () => {
  assert.deepEqual(entriesForSitemap([current],[{...current,title:'Updated'}],now).map(a=>a.title),['Updated']);
});
