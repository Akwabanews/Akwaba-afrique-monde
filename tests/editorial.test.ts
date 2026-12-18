import { test } from 'node:test';
import assert from 'node:assert/strict';
import { articleSlugFromUrl, articleUrl, approvedYoutubeId, httpsUrl, isPublicEntry, socialUrl, youtubeId } from '../src/lib/editorial.ts';

const now = Date.parse('2026-12-06T10:00:00Z');
test('only explicit publication is visible, with valid schedule', () => {
  assert.equal(isPublicEntry({}, now), false);
  assert.equal(isPublicEntry({status:'draft'}, now), false);
  assert.equal(isPublicEntry({status:'published'}, now), true);
  assert.equal(isPublicEntry({status:'published', scheduledAt:'2026-12-07'}, now), false);
  assert.equal(isPublicEntry({status:'published', scheduledAt:'invalid'}, now), false);
  assert.equal(isPublicEntry({status:'published', scheduledAt:'2026-12-06T10:00:00Z'}, now), true);
});
test('YouTube parser accepts exact host and format, not lookalikes', () => {
  const id = 'aBc123_-xyz';
  assert.equal(youtubeId('https://youtu.be/'+id), id);
  assert.equal(youtubeId('https://www.youtube.com/watch?feature=share&v='+id), id);
  assert.equal(youtubeId('https://www.youtube.com/shorts/'+id), id);
  assert.equal(youtubeId('https://malicious.example/watch?v='+id), null);
  assert.equal(youtubeId('https://youtube.com.evil.example/watch?v='+id), null);
  assert.equal(youtubeId('https://youtu.be/too-short'), null);
  assert.equal(approvedYoutubeId('https://youtu.be/'+id), null);
});
test('social URLs must be non-placeholder HTTPS and host matched', () => {
  assert.equal(socialUrl('https://facebook.com', ['facebook.com']), undefined);
  assert.equal(socialUrl('https://facebook.com.evil.example/page', ['facebook.com']), undefined);
  assert.equal(socialUrl('https://facebook.com/page', ['facebook.com']), 'https://facebook.com/page');
  assert.equal(httpsUrl('http://example.com'), null);
  assert.equal(httpsUrl('https://user:password@example.com'), null);
  assert.equal(httpsUrl('javascript:alert(1)'), null);
});
test('article URL contains only article slug, no session token or prior search', () => {
  const url = articleUrl('https://example.com/?code=secret#access_token=private', 'histoire-à-lire');
  assert.equal(articleSlugFromUrl(url), 'histoire-à-lire');
  assert.equal(new URL(url).pathname, '/article/histoire-%C3%A0-lire');
  assert.equal(articleSlugFromUrl('https://example.com/?article=ancien'), 'ancien');
  assert.equal(articleSlugFromUrl('https://example.com/article/%ZZ'), null);
  assert.equal(new URL(url).searchParams.has('code'), false);
  assert.equal(new URL(url).hash, '');
});
