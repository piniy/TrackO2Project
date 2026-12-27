import assert from 'node:assert/strict';
import test from 'node:test';
import { createProgressSync } from '../src/features/education-sync.js';

const main = { lessonId: 'susun-prompt', version: 1, position: 'main' };
const library = { ...main, position: 'library' };
const cleanup = { ...main, position: 'cleanup' };

test('an offline draft retries after reconnect and stays separate across accounts', async () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) };
  let online = false;
  let remote = null;
  const api = {
    async read() { if (!online) throw Error('offline'); return remote; },
    async write(record, revision) {
      assert.equal(revision, null);
      remote = { ...record, revision: '1' };
      return remote;
    },
  };
  let sync = createProgressSync(storage, 'one', api);
  sync.queue(library);
  await sync.refresh();
  assert.equal(sync.status, 'offline');
  assert.deepEqual(sync.pending, library);
  assert.equal(createProgressSync(storage, 'two', api).pending, null);
  online = true;
  sync = createProgressSync(storage, 'one', api);
  await sync.refresh();
  assert.equal(sync.pending, null);
  assert.equal(sync.remote.position, 'library');
});

test('another device’s revision requires an explicit choice before a local draft overwrites it', async () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) };
  let remote = { ...main, revision: 'initial' };
  const api = {
    async read() { return remote; },
    async write(record, revision) {
      assert.equal(revision, 'other');
      remote = { ...record, revision: 'next' };
      return remote;
    },
  };
  const sync = createProgressSync(storage, 'one', api);
  await sync.refresh();
  sync.queue(cleanup);
  remote = { ...library, revision: 'other' };
  await sync.refresh();
  assert.equal(sync.status, 'conflict');
  await sync.keepLocal();
  assert.equal(sync.status, 'synced');
  assert.equal(sync.remote.position, 'cleanup');
});
