import test from 'node:test';
import assert from 'node:assert/strict';
import { checkPrompt } from '../src/features/prompt-practice.js';
import { createPromptPractice } from '../src/features/prompt-lesson.js';

test('learners can revise, reorder, and retry either case independently', () => {
  const lesson = createPromptPractice();
  const { cleanup, library } = lesson.attempts;
  for (const id of ['A', 'B', 'D', 'F']) cleanup.toggle(id);
  cleanup.check();
  assert.equal(cleanup.result, 'unsupported');
  cleanup.toggle('F');
  assert.equal(cleanup.result, '');
  cleanup.toggle('C');
  cleanup.move('C', -1);
  assert.deepEqual(cleanup.selected, ['A', 'B', 'C', 'D']);
  cleanup.check();
  assert.equal(cleanup.result, 'passed');
  assert.equal(lesson.completed, false);
  for (const id of ['H', 'I', 'J']) library.toggle(id);
  library.check();
  assert.equal(lesson.completed, true);
  library.reset();
  assert.deepEqual(library.selected, []);
  assert.deepEqual(cleanup.selected, ['A', 'B', 'C', 'D']);
  assert.equal(lesson.completed, true);
});

test('only the documented selections pass each case', () => {
  const cases = [
    ['cleanup', 'ABCDEFG', ['ABCD', 'ABCE']],
    ['library', 'HIJKLMN', ['HIJ', 'IJKL']],
  ];

  for (const [caseId, choices, accepted] of cases) {
    const passed = [];
    for (let mask = 0; mask < 2 ** choices.length; mask++) {
      const selected = [...choices].filter((_, index) => mask & (1 << index));
      const result = checkPrompt(caseId, selected);
      assert.equal(checkPrompt(caseId, [...selected].reverse()), result);
      if (result === 'passed') passed.push(selected.join(''));
    }
    assert.deepEqual(passed, accepted);
  }
});

test('feedback prioritizes unsupported claims, irrelevant details, and duplicate requirements', () => {
  assert.equal(checkPrompt('cleanup', ['A', 'B', 'D', 'F', 'G']), 'unsupported');
  assert.equal(checkPrompt('cleanup', ['A', 'B', 'D', 'G']), 'irrelevant');
  assert.equal(checkPrompt('cleanup', ['A', 'B', 'D', 'E']), 'duplicate-format');
  assert.equal(checkPrompt('library', ['H', 'I', 'J', 'L', 'M']), 'unsupported');
  assert.equal(checkPrompt('library', ['H', 'I', 'J', 'L']), 'duplicate-format');
  assert.equal(checkPrompt('library', ['H', 'I', 'J']), 'passed');
});

test('missing requirements are reported in teaching order', () => {
  assert.equal(checkPrompt('cleanup', ['A', 'B', 'D']), 'missing-source');
  assert.equal(checkPrompt('cleanup', ['C']), 'missing-facts');
  assert.equal(checkPrompt('cleanup', ['C', 'B']), 'missing-purpose');
  assert.equal(checkPrompt('cleanup', ['C', 'B', 'A']), 'missing-format');
});

test('foreign and repeated IDs cannot produce a passing selection', () => {
  assert.equal(checkPrompt('cleanup', ['A', 'B', 'C', 'D', 'H']), 'invalid-selection');
  assert.equal(checkPrompt('cleanup', ['A', 'B', 'C', 'D', 'D']), 'invalid-selection');
});
