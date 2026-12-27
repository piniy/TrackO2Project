import assert from 'node:assert/strict';
import test from 'node:test';
import { checkRequestSequence, createRequestSequence } from '../src/features/request-sequence.js';

const primary = ['send', 'receive', 'infer', 'cool', 'reply'];
const alternate = ['send', 'receive', 'cool', 'infer', 'reply'];

test('the exercise accepts both orders for overlapping server activities', () => {
  assert.equal(checkRequestSequence(primary, ['cool', 'infer']), 'passed');
  assert.equal(checkRequestSequence(alternate, ['infer', 'cool']), 'passed');
  assert.equal(checkRequestSequence(['send', 'infer', 'receive', 'cool', 'reply'], ['infer', 'cool']), 'order');
  assert.equal(checkRequestSequence(primary, ['cool', 'reply']), 'energy');
  assert.equal(checkRequestSequence([...primary, 'cool'], ['cool', 'infer']), 'order');
});

test('moving a step and changing an answer both clear stale feedback', () => {
  const practice = createRequestSequence();
  practice.check();
  assert.equal(practice.result, 'order');
  const first = practice.order[0];
  practice.move(first, 1);
  assert.equal(practice.order[1], first);
  assert.equal(practice.result, '');
  practice.check();
  practice.toggleEnergy('cool');
  assert.deepEqual(practice.energy, ['cool']);
  assert.equal(practice.result, '');
});
