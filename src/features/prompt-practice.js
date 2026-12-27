const requirements = ['source', 'facts', 'purpose', 'format'];

const cases = new Map([
  ['cleanup', {
    choices: {
      A: ['purpose'],
      B: ['facts'],
      C: ['source'],
      D: ['format'],
      E: ['format'],
      F: [],
      G: [],
    },
    unsupported: 'F',
    irrelevant: 'G',
  }],
  ['library', {
    choices: {
      H: ['purpose', 'format'],
      I: ['facts'],
      J: ['source'],
      K: ['purpose'],
      L: ['format'],
      M: [],
      N: [],
    },
    unsupported: 'M',
    irrelevant: 'N',
  }],
]);

// Result codes let the lesson show one localized hint per attempt.
export function checkPrompt(caseId, selectedIds) {
  const scenario = cases.get(caseId);
  if (!scenario || !Array.isArray(selectedIds)) return 'invalid-selection';

  const selected = new Set(selectedIds);
  const { choices, unsupported, irrelevant } = scenario;
  if (selected.size !== selectedIds.length || [...selected].some(id => (
    typeof id !== 'string' || !Object.hasOwn(choices, id)
  ))) return 'invalid-selection';

  if (selected.has(unsupported)) return 'unsupported';
  if (selected.has(irrelevant)) return 'irrelevant';

  const coverage = { source: 0, facts: 0, purpose: 0, format: 0 };
  for (const id of selected) {
    for (const requirement of choices[id]) coverage[requirement]++;
  }

  const duplicate = requirements.find(requirement => coverage[requirement] > 1);
  if (duplicate) return `duplicate-${duplicate}`;

  const missing = requirements.find(requirement => coverage[requirement] === 0);
  return missing ? `missing-${missing}` : 'passed';
}
