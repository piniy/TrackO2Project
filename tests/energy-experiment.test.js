import assert from 'node:assert/strict';
import test from 'node:test';
import { createEnergyExperiment } from '../src/features/energy-experiment.js';

test('the prediction reveals study means and changing only image count can reverse the comparison', () => {
  const experiment = createEnergyExperiment();
  assert.equal(experiment.comparison, null);
  experiment.predict('image');
  assert.deepEqual(experiment.comparison, { summaryWh: 49, imageWh: 2907, differenceWh: 2858, larger: 'image' });
  experiment.imageCount = 10;
  assert.deepEqual(experiment.comparison, { summaryWh: 49, imageWh: 29.07, differenceWh: 19.93, larger: 'summary' });
  experiment.explain('factor');
  assert.equal(experiment.explanation, 'retry');
  experiment.explain('count');
  assert.equal(experiment.explanation, 'correct');
  experiment.changeCount(1);
  assert.equal(experiment.explanation, '');
});

test('an empty, fractional, or out-of-range count has no result', () => {
  const experiment = createEnergyExperiment();
  experiment.predict('summary');
  for (const count of ['', 0, 1.5, 1001]) {
    experiment.changeCount(count);
    assert.equal(experiment.comparison, null);
  }
  experiment.changeCount(1000);
  assert.equal(experiment.comparison.imageWh, 2907);
});
