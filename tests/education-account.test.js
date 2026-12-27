import assert from 'node:assert/strict';
import test from 'node:test';
import { createEducationAccount } from '../src/features/account-access.js';

test('registration passes the full eight-digit hosted code to Supabase and returns to the lesson', async () => {
  const sent = [];
  const redirects = [];
  const account = createEducationAccount({
    search: '?' + new URLSearchParams({ mode: 'register', returnTo: './susun-prompt.html?lang=zh-CN#library' }),
    go: target => redirects.push(target),
    client: { auth: {
      async getSession() { return { data: { session: null } }; },
      async signInWithOtp(request) { sent.push(request); return { error: null }; },
      async verifyOtp(request) { sent.push(request); return { data: { user: { id: 'learner' } } }; },
    } },
  });
  await account.init();
  account.email = ' learner@example.invalid ';
  await account.request();
  account.code = '01234567';
  await account.verify();
  assert.deepEqual(sent, [
    { email: 'learner@example.invalid', options: { shouldCreateUser: true } },
    { email: 'learner@example.invalid', token: '01234567', type: 'email' },
  ]);
  assert.deepEqual(redirects, ['./susun-prompt.html?lang=zh-CN#library']);
});

test('the sign-in flow does not create a user and failed verification keeps the retry path', async () => {
  const redirects = [];
  const account = createEducationAccount({
    search: '?returnTo=https://example.com',
    go: target => redirects.push(target),
    client: { auth: {
      async signInWithOtp({ options }) {
        assert.equal(options.shouldCreateUser, false);
        return { error: null };
      },
      async verifyOtp() { return { error: new Error('expired') }; },
    } },
  });
  account.email = 'test@example.invalid';
  await account.request();
  account.code = '000000';
  await account.verify();
  assert.equal(account.message, 'Kode tidak berlaku atau sudah kedaluwarsa.');
  assert.equal(account.sentTo, account.email);
  assert.deepEqual(redirects, []);
});

test('the email rate limit tells the learner to wait and keeps the existing code form', async () => {
  let requests = 0;
  const account = createEducationAccount({
    search: '?mode=register',
    client: { auth: {
      async signInWithOtp() {
        requests += 1;
        return { error: requests === 1 ? null : { status: 429, code: 'over_email_send_rate_limit' } };
      },
    } },
  });
  account.email = 'learner@example.invalid';
  await account.request();
  await account.request();
  assert.equal(account.sentTo, account.email);
  assert.equal(account.message, 'Terlalu banyak permintaan kode. Tunggu sebentar sebelum mencoba lagi.');
});
