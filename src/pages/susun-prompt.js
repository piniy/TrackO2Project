import Alpine from 'alpinejs';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-700.css';
import '../styles/tokens.css';
import './susun-prompt.css';
import { lessonCopy, promptCases } from '../content/prompt-lesson.js';
import { promptChinese } from '../content/prompt-lesson-chinese.js';
import { createPromptPractice } from '../features/prompt-lesson.js';
import { resolveReadingPosition } from '../features/learning-progress.js';
import { createReadingTracker } from '../services/education-progress.js';
import { lessonAuthHref } from '../features/lesson-return.js';

const params = new URLSearchParams(location.search);
const fromCatalog = params.get('from') === 'catalog';
const query = params.get('course-query');
const catalogSearch = query ? '?' + new URLSearchParams({ 'course-query': query }) : '';
const lessonId = 'susun-prompt';
const requestedLocale = params.get('lang');
const trackReading = createReadingTracker();

Alpine.data('promptLesson', () => ({
  practice: createPromptPractice(),
  locale: ['en', 'zh-CN'].includes(requestedLocale) ? requestedLocale : 'id',
  backHref: fromCatalog ? './edukasi.html' + catalogSearch + '#course' : './edukasi.html',
  fromCatalog,
  copy: lessonCopy,
  cases: promptCases,
  get attempts() { return this.practice.attempts; },
  get completed() { return this.practice.completed; },
  init() {
    const applyLocale = locale => {
      document.documentElement.lang = locale;
      document.title = this.text(this.copy.title) + ' — TraCkO₂';
    };
    applyLocale(this.locale);
    this.$watch('locale', applyLocale);
    const section = resolveReadingPosition(lessonId, location.hash.slice(1));
    this.$nextTick(() => {
      if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'instant' });
      this.rememberPosition();
    });
  },
  rememberPosition() {
    let position = 'main';
    for (const section of document.querySelectorAll('.prompt-case[id]')) {
      if (section.getBoundingClientRect().top <= window.innerHeight / 4) position = section.id;
    }
    trackReading(lessonId, position);
  },
  text(pair) {
    if (!pair) return '';
    if (this.locale === 'zh-CN') return promptChinese.get(pair[0]) ?? pair[1];
    return pair[this.locale === 'en' ? 1 : 0];
  },
  actionLabel(action, choice) { return this.text(action) + ' — ' + this.text(choice); },
  accountHref(mode) {
    return lessonAuthHref(location.pathname + location.search + location.hash, this.locale, mode);
  },
  reorder(attempt, id, direction, control) {
    attempt.move(id, direction);
    this.$nextTick(() => control.focus());
  },
}));
Alpine.start();
document.documentElement.classList.add('js-ready');
requestAnimationFrame(() => document.dispatchEvent(new Event('tracko2:ready')));
