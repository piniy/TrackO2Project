import assert from 'node:assert/strict';
import test from 'node:test';
import { lessonAuthHref, lessonReturnUrl } from '../src/features/lesson-return.js';

test('account flow retains a published lesson location and the selected language', () => {
  const expected = './course-perjalanan-ai.html?lang=zh-CN&from=catalog&course-query=AI#model-zh-CN';
  const link = lessonAuthHref('/course-perjalanan-ai.html?from=catalog&course-query=AI&unsafe=1#model-en', 'zh-CN', 'register');
  const url = new URL(link, 'http://localhost');
  assert.equal(url.pathname, '/akses-akun.html');
  assert.equal(url.searchParams.get('mode'), 'register');
  assert.equal(url.searchParams.get('lang'), 'zh-CN');
  assert.equal(lessonReturnUrl(url.search), expected);
});

test('account flow allows only known lesson paths and sections, without arbitrary redirects', () => {
  for (const target of ['https://example.com/', '//example.com/susun-prompt.html', '/other/susun-prompt.html', './dashboard.html', '/susun-prompt.html#unknown', '/course-pilih-ai.html#model-en', '/susun-prompt.html\\example.com']) {
    assert.equal(lessonReturnUrl('?' + new URLSearchParams({ returnTo: target })), null, target);
  }
  assert.equal(lessonReturnUrl('?returnTo=%2Fsusun-prompt.html&returnTo=%2Fsusun-prompt.html'), null);
  assert.equal(lessonReturnUrl('?returnTo=%2Fsusun-prompt.html%3Flang%3Den%23library'), './susun-prompt.html?lang=en#library');
});
