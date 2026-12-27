import assert from 'node:assert/strict';
import test from 'node:test';
import { createEnvironmentExperiment } from '../src/features/environment-experiment.js';

test('changing the carbon factor leaves energy and both water paths fixed', () => {
  const experiment = createEnvironmentExperiment();
  assert.deepEqual(experiment.impact, { itWh: 1000, wh: 1200, kwh: 1.2, carbonG: 360, directMl: 500, indirectMl: 300, totalMl: 800 });
  experiment.carbonFactor = '600';
  assert.equal(experiment.impact.carbonG, 720);
  assert.equal(experiment.impact.kwh, 1.2);
  assert.equal(experiment.impact.totalMl, 800);
});

test('a missing electricity water factor preserves direct water and differs from zero', () => {
  const experiment = createEnvironmentExperiment();
  experiment.electricityWater = '';
  assert.equal(experiment.impact.directMl, 500);
  assert.equal(experiment.impact.indirectMl, null);
  assert.equal(experiment.impact.totalMl, null);
  experiment.electricityWater = '0';
  assert.equal(experiment.impact.totalMl, 500);
  experiment.electricityWater = '-1';
  assert.equal(experiment.impact, null);
});
