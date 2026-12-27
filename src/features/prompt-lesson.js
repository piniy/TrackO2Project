import { checkPrompt } from './prompt-practice.js';

function createAttempt(caseId) {
  return {
    selected: [],
    result: '',
    passed: false,
    toggle(id) {
      this.selected = this.selected.includes(id)
        ? this.selected.filter(choice => choice !== id)
        : [...this.selected, id];
      this.result = '';
    },
    move(id, direction) {
      const from = this.selected.indexOf(id);
      const to = from + direction;
      if (from < 0 || to < 0 || to >= this.selected.length) return;
      const next = [...this.selected];
      [next[from], next[to]] = [next[to], next[from]];
      this.selected = next;
      this.result = '';
    },
    check() {
      this.result = checkPrompt(caseId, this.selected);
      if (this.result === 'passed') this.passed = true;
    },
    reset() {
      this.selected = [];
      this.result = '';
    },
  };
}

export function createPromptPractice() {
  return {
    attempts: {
      cleanup: createAttempt('cleanup'),
      library: createAttempt('library'),
    },
    get completed() {
      return Object.values(this.attempts).every(attempt => attempt.passed);
    },
  };
}
