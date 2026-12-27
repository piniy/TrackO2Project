import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-700.css';
import '../styles/tokens.css';
import './course-reader.css';
import { createReadingTracker } from '../services/education-progress.js';
import { lessonAuthHref } from '../features/lesson-return.js';

const reader = document.querySelector('[data-course-id]');
const views = [...reader.querySelectorAll('[data-course-language]')];
const buttons = [...reader.querySelectorAll('[data-course-switch]')];
const params = new URLSearchParams(location.search);
const requestedLanguage = params.get('lang');
const language = ['en', 'zh-CN'].includes(requestedLanguage) ? requestedLanguage : 'id';
const catalogueQuery = params.get('course-query');
const courseId = reader.dataset.courseId;
const trackReading = createReadingTracker();

function activeView() {
  return views.find(view => !view.hidden);
}

function currentChapter() {
  const chapters = [...activeView().querySelectorAll('[data-chapter]')];
  return chapters.filter(chapter => chapter.getBoundingClientRect().top <= innerHeight / 3).at(-1) ?? chapters[0];
}

function rememberChapter() {
  const chapter = currentChapter()?.dataset.chapter;
  if (chapter) trackReading(courseId + '/' + chapter, chapter);
}

function showLanguage(locale) {
  for (const view of views) view.hidden = view.dataset.courseLanguage !== locale;
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.courseSwitch === locale));
  document.documentElement.lang = locale;
  document.title = activeView().querySelector('h1').textContent + ' — TraCkO₂';
}

function jumpTo(chapter) {
  const target = [...activeView().querySelectorAll('[data-chapter]')].find(item => item.dataset.chapter === chapter);
  if (target) target.scrollIntoView({ behavior: 'instant' });
}

for (const view of views) {
  const back = new URL('./edukasi.html', location.href);
  back.searchParams.set('lang', view.dataset.courseLanguage);
  if (catalogueQuery) back.searchParams.set('course-query', catalogueQuery);
  back.hash = 'course';
  view.querySelector('[data-course-back]').href = back;
  for (const link of view.querySelectorAll('[data-course-account]')) {
    const accountLink = () => lessonAuthHref(
      location.pathname + location.search + location.hash,
      view.dataset.courseLanguage,
      link.dataset.courseAccount,
    );
    link.href = accountLink();
    link.addEventListener('pointerdown', () => { link.href = accountLink(); });
    link.addEventListener('focus', () => { link.href = accountLink(); });
  }
}

reader.querySelector('.course-languages').hidden = false;
showLanguage(language);
const incomingChapter = location.hash.slice(1).replace(/-(en|zh-CN)$/, '');
requestAnimationFrame(() => {
  if (incomingChapter) jumpTo(incomingChapter);
  rememberChapter();
});
for (const button of buttons) button.addEventListener('click', () => {
  const chapter = currentChapter()?.dataset.chapter;
  const locale = button.dataset.courseSwitch;
  showLanguage(locale);
  const url = new URL(location.href);
  url.searchParams.set('lang', locale);
  url.hash = chapter ? chapter + (locale === 'id' ? '' : '-' + locale) : '';
  history.replaceState(null, '', url);
  jumpTo(chapter);
});
window.addEventListener('pagehide', rememberChapter);
window.addEventListener('scrollend', rememberChapter, { passive: true });
document.documentElement.classList.add('js-ready');
requestAnimationFrame(() => document.dispatchEvent(new Event('tracko2:ready')));
