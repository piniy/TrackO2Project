import assert from 'node:assert/strict';
import test from 'node:test';
import { learningProgressKey, readResume, saveReadingPosition } from '../src/features/learning-progress.js';

test('a saved position resolves to the published lesson and a known section', () => {
  const values = new Map();
  const storage = {
    getItem: key => values.get(key),
    setItem: (key, value) => values.set(key, value),
  };
  assert.equal(readResume(storage, 'id'), null);
  saveReadingPosition(storage, 'susun-prompt', 'library');
  assert.deepEqual(readResume(storage, 'en'), {
    title: 'Susun prompt',
    href: './susun-prompt.html?lang=en#library',
  });
  assert.equal(readResume(storage, 'id').href, './susun-prompt.html#library');
  saveReadingPosition(storage, 'susun-prompt', 'unknown');
  assert.equal(readResume(storage, 'id').href, './susun-prompt.html#library');
  values.set(learningProgressKey, JSON.stringify({ lessonId: 'removed', version: 1, position: 'library' }));
  assert.equal(readResume(storage, 'en'), null);
  values.set(learningProgressKey, JSON.stringify({ lessonId: 'susun-prompt', version: 0, position: 'library' }));
  assert.equal(readResume(storage, 'en'), null);
  values.set(learningProgressKey, '{broken');
  assert.equal(readResume(storage, 'en'), null);
});

test('blocked storage leaves the first lesson available without throwing', () => {
  const storage = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); },
  };
  assert.equal(readResume(storage, 'id'), null);
  assert.doesNotThrow(() => saveReadingPosition(storage, 'susun-prompt', 'cleanup'));
});
