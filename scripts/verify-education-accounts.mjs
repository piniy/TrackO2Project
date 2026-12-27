import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { build, loadEnv, preview } from 'vite';
import { createClient } from '@supabase/supabase-js';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const guestOnly = process.argv.includes('--guest');
const localTest = process.argv.includes('--local');
const env = loadEnv('production', process.cwd());
const backend = guestOnly ? null : new URL(env.VITE_EDUCATION_SUPABASE_URL);
const key = env.VITE_EDUCATION_SUPABASE_PUBLISHABLE_KEY;
const mailpit = new URL(process.env.EDUCATION_MAILPIT_URL ?? 'http://127.0.0.1:54324');
if (guestOnly) {
  process.env.VITE_EDUCATION_SUPABASE_URL = '';
  process.env.VITE_EDUCATION_SUPABASE_PUBLISHABLE_KEY = '';
} else {
  assert.ok(key?.startsWith('sb_publishable_'));
  if (localTest) {
    assert.ok(['127.0.0.1', 'localhost'].includes(backend.hostname));
    assert.ok(['127.0.0.1', 'localhost'].includes(mailpit.hostname));
  } else {
    assert.equal(backend.protocol, 'https:');
    assert.ok(backend.hostname.endsWith('.supabase.co'));
  }
}

await build({ build: { outDir: 'node_modules/.tracko2-education-preview' } });
const server = await preview({
  build: { outDir: 'node_modules/.tracko2-education-preview' },
  preview: { host: '127.0.0.1', port: 5205, strictPort: true },
});
const origin = 'http://127.0.0.1:5205';
const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM } : { channel: 'chrome' }),
});
const suffix = Date.now();
const learnerEmail = `edu-${suffix}@example.com`;
const otherEmail = `other-${suffix}@example.com`;
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

async function getMailCode(email, previous = '') {
  for (let attempt = 0; attempt < 35; attempt++) {
    const index = await fetch(new URL('/api/v1/messages', mailpit)).then(response => response.json());
    for (const message of index.messages.filter(item => item.To.some(to => to.Address === email))) {
      const full = await fetch(new URL('/api/v1/message/' + message.ID, mailpit)).then(response => response.json());
      const code = full.Text.match(/\b\d{6}\b/)?.[0];
      if (code && code !== previous) return code;
    }
    await pause(250);
  }
  throw new Error('No new verification code arrived in the local mailbox.');
}

async function openBrowser(width) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin && url.origin !== backend?.origin) return route.abort();
    if (url.pathname === '/auth/session') return route.fulfill({ status: 401, json: { error: 'Guest' } });
    return route.continue();
  });
  return page;
}

async function useEmail(page, email, { before = '', checkWrongCode = false } = {}) {
  await page.locator('#education-email').fill(email);
  await page.locator('form button[type="submit"]').first().click();
  const code = await getMailCode(email, before);
  const input = page.locator('#education-otp');
  const submit = page.locator('form button[type="submit"]').last();
  if (checkWrongCode) {
    await input.fill(code === '000000' ? '111111' : '000000');
    await submit.click();
    await page.getByText('验证码无效或已过期。', { exact: true }).waitFor();
    assert.equal(new URL(page.url()).pathname, '/akses-akun.html');
    assert.equal(await page.evaluate(() => localStorage.getItem('tracko2-education-auth')), null);
  }
  await input.fill(code);
  await submit.click();
  return code;
}

async function authenticatedClient(page) {
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('tracko2-education-auth') ?? 'null'));
  assert.ok(stored?.access_token);
  return createClient(backend.href, key, {
    accessToken: async () => stored.access_token,
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

async function findPosition(client, section) {
  for (let attempt = 0; attempt < 30; attempt++) {
    const { data, error } = await client.from('education_progress').select('*').order('updated_at', { ascending: false }).limit(1);
    if (error) throw new Error(error.message);
    if (data[0]?.position === section) return data[0];
    await pause(250);
  }
  throw new Error(`The account did not sync to ${section}.`);
}

async function verifyGuest() {
  const guest = await openBrowser(360);
  const lesson = '/susun-prompt.html?lang=en#library';
  await guest.goto(origin + lesson);
  await guest.getByRole('link', { name: 'Sign in', exact: true }).click();
  await guest.getByText('Learning accounts are unavailable. You can continue as a guest.', { exact: true }).waitFor();
  assert.equal(await guest.locator('#education-email').isVisible(), false);
  await guest.getByRole('link', { name: 'Cancel and return to the lesson' }).press('Enter');
  await guest.waitForURL('**' + lesson);
  await guest.getByRole('heading', { name: 'Build a prompt', exact: true }).waitFor();
  const exercise = guest.locator('#library');
  const choice = exercise.locator('.prompt-choices button').first();
  await choice.press('Enter');
  assert.equal(await choice.getAttribute('aria-pressed'), 'true');
  await exercise.locator('.prompt-primary').press('Enter');
  await exercise.locator('[role="status"]').filter({ hasText: /\S/ }).waitFor();
  console.log('Guest build: account fallback, return to the lesson and keyboard practice verified.');
}

async function verifyHosted() {
  const settingsResponse = await fetch(new URL('/auth/v1/settings', backend), {
    headers: { apikey: key },
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(settingsResponse.status, 200);
  const settings = await settingsResponse.json();
  assert.equal(settings.external.email, true);
  assert.equal(settings.disable_signup, false);
  assert.equal(settings.mailer_autoconfirm, false);

  for (const [width, locale, signIn, requestCode, cancel] of [
    [360, 'zh-CN', '登录', '获取邮件验证码', '取消并返回课时'],
    [1280, 'en', 'Sign in', 'Request an email code', 'Cancel and return to the lesson'],
  ]) {
    const page = await openBrowser(width);
    const lesson = '/susun-prompt.html?lang=' + locale + '#library';
    await page.goto(origin + lesson);
    await page.getByRole('link', { name: signIn, exact: true }).click();
    await page.getByRole('button', { name: requestCode, exact: true }).waitFor();
    await page.getByRole('link', { name: cancel, exact: true }).press('Enter');
    await page.waitForURL('**' + lesson);
  }
  console.log('Hosted build: Auth settings, account form, and cancel/return verified. No email was sent.');
}

async function verifyAccounts() {
  const lesson = '/susun-prompt.html?lang=zh-CN#library';
  const learner = await openBrowser(360);
  await learner.goto(origin + lesson);
  await learner.getByRole('link', { name: '注册', exact: true }).click();
  await learner.getByRole('link', { name: '取消并返回课时' }).click();
  await learner.waitForURL('**/susun-prompt.html?lang=zh-CN#library');
  await learner.getByRole('link', { name: '注册', exact: true }).click();
  const firstCode = await useEmail(learner, learnerEmail, { checkWrongCode: true });
  await learner.waitForURL('**/susun-prompt.html?lang=zh-CN#library');
  const learnerApi = await authenticatedClient(learner);
  const first = await findPosition(learnerApi, 'library');

  const second = await openBrowser(1280);
  await second.goto(origin + '/akses-akun.html?lang=en');
  const secondCode = await useEmail(second, learnerEmail, { before: firstCode });
  await second.getByRole('heading', { name: 'Learning account' }).waitFor();
  assert.notEqual(firstCode, secondCode);
  await second.goto(origin + '/edukasi.html?lang=en');
  const resume = second.getByRole('link', { name: /Continue learning.*Build a prompt/ });
  await resume.waitFor();
  assert.match(await resume.getAttribute('href'), /\?lang=en#library$/);

  const other = await openBrowser(360);
  await other.goto(origin + '/akses-akun.html?mode=register');
  await useEmail(other, otherEmail);
  await other.getByRole('heading', { name: 'Akun belajar' }).waitFor();
  const otherApi = await authenticatedClient(other);
  const blockedRead = await otherApi.from('education_progress').select('position').eq('user_id', first.user_id);
  assert.deepEqual(blockedRead.data, []);
  const write = (client, expected_user, checkpoint, expected_revision) => client.rpc('save_education_progress', {
    expected_user, lesson: 'susun-prompt', material_version: 1, checkpoint, expected_revision,
  });
  const blockedWrite = await write(otherApi, first.user_id, 'cleanup', first.revision);
  assert.equal(blockedWrite.error?.code, 'PT401');
  const changed = await write(learnerApi, first.user_id, 'cleanup', first.revision);
  assert.equal(changed.data?.position, 'cleanup');
  const stale = await write(learnerApi, first.user_id, 'main', first.revision);
  assert.equal(stale.error?.code, 'PT409');
  const repeat = await write(learnerApi, first.user_id, 'cleanup', first.revision);
  assert.equal(repeat.data?.revision, changed.data?.revision);

  await second.goto(origin + '/akses-akun.html?lang=en');
  await second.getByRole('button', { name: '简体中文' }).click();
  await second.getByRole('button', { name: '退出登录', exact: true }).waitFor();
  await second.getByRole('button', { name: 'Bahasa Indonesia' }).click();
  await second.getByRole('button', { name: 'Keluar', exact: true }).waitFor();
  await second.getByRole('button', { name: 'English' }).click();
  await second.getByRole('button', { name: 'Sign out', exact: true }).click();
  await second.getByRole('heading', { name: 'Sign in with an email code' }).waitFor();
  assert.equal(await second.evaluate(() => localStorage.getItem('tracko2-education-auth')), null);
  console.log('Local Supabase: registration, rejected code and retry, cancel/return, sign-in on two browser contexts, account-isolated progress, revision conflict, idempotent retry and local sign-out verified.');
}

try {
  if (guestOnly) await verifyGuest();
  else if (localTest) await verifyAccounts();
  else await verifyHosted();
} finally {
  await browser.close();
  await server.close();
}
