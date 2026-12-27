import assert from 'node:assert/strict';
import test from 'node:test';
import { createToolDecision } from '../src/features/tool-decision.js';

test('both manual and AI-assisted summaries can pass with appropriate privacy choices', () => {
  const practice = createToolDecision();
  practice.chooseTool('ai');
  practice.choosePrivacy('include');
  assert.equal(practice.feedback, 'privacy');
  practice.choosePrivacy('omit');
  practice.reviewClaim('keep');
  assert.equal(practice.feedback, 'source');
  practice.reviewClaim('correct');
  assert.equal(practice.feedback, 'passed');
  practice.chooseTool('manual');
  assert.equal(practice.feedback, '');
  practice.reviewClaim('correct');
  assert.equal(practice.feedback, 'passed');
});

test('an ill-suited tool and a missing privacy decision cannot advance', () => {
  const practice = createToolDecision();
  practice.chooseTool('calculator');
  practice.reviewClaim('correct');
  assert.equal(practice.feedback, 'tool');
  practice.chooseTool('ai');
  practice.reviewClaim('correct');
  assert.equal(practice.feedback, '');
  assert.equal(practice.canReview, false);
});
