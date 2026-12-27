import { readFileSync } from 'node:fs';
import { evaluateSync } from '@mdx-js/mdx';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import { renderToStaticMarkup } from 'react-dom/server';
import { buildCalculatorUrl } from '../features/calculator-handoff.js';

const labels = {
  id: { catalog: 'Kembali ke katalog', chapters: 'Daftar bab', activity: 'Buka latihan', login: 'Masuk', register: 'Daftar' },
  en: { catalog: 'Back to catalogue', chapters: 'Chapters', activity: 'Open practice', login: 'Sign in', register: 'Sign up' },
  'zh-CN': { catalog: '返回课程目录', chapters: '章节目录', activity: '开始练习', login: '登录', register: '注册' },
};
const activities = {
  sequence: './edukasi.html#urutkan-permintaan',
  prompt: './susun-prompt.html',
  energy: './edukasi.html#eksperimen-energi',
  environment: './edukasi.html#eksperimen-karbon-air',
  decision: './edukasi.html#pilih-alat',
  'habit-a': buildCalculatorUrl({ image: 5 }, 'course'),
  'habit-b': buildCalculatorUrl({ image: 1 }, 'course'),
};

function renderLanguage(course, locale) {
  const suffix = locale === 'id' ? '' : '-' + locale;
  const column = ['id', 'en', 'zh-CN'].indexOf(locale);
  const copy = labels[locale];
  const path = new URL(`../content/lessons/${course.id}.${locale}.mdx`, import.meta.url);
  const { default: Content } = evaluateSync(readFileSync(path, 'utf8'), { jsx, jsxs, Fragment });
  const seen = [];
  const components = {
    Chapter({ id, children }) {
      const chapter = course.chapters.find(item => item.id === id);
      if (!chapter || seen.includes(id)) throw new Error(`Invalid chapter ${course.id}/${locale}/${id}`);
      seen.push(id);
      return jsxs('section', {
        id: id + suffix,
        'data-chapter': id,
        children: [jsx('h2', { children: chapter.title[column] }), children],
      });
    },
    Activity({ name }) {
      if (!Object.hasOwn(activities, name)) throw new Error(`Unknown course activity ${name}`);
      const [path, hash] = activities[name].split('#');
      const language = (path.includes('?') ? '&' : '?') + 'lang=' + locale;
      const href = path + language + (hash ? '#' + hash : '');
      const scenario = name === 'habit-a' ? ' A' : name === 'habit-b' ? ' B' : '';
      return jsx('a', { className: 'course-activity', href, children: copy.activity + scenario });
    },
  };
  const article = renderToStaticMarkup(jsx(Content, { components }));
  if (seen.join('|') !== course.chapters.map(chapter => chapter.id).join('|')) {
    throw new Error(`Chapter order differs from the catalogue for ${course.id}/${locale}`);
  }
  const navigation = renderToStaticMarkup(jsxs('nav', {
    'aria-label': copy.chapters,
    children: [
      jsx('strong', { children: copy.chapters }),
      jsx('ol', {
        children: course.chapters.map(chapter => jsx('li', {
          children: jsx('a', { href: '#' + chapter.id + suffix, children: chapter.title[column] }),
        }, chapter.id)),
      }),
    ],
  }));
  const title = renderToStaticMarkup(jsx('h1', { children: [course.title, course.titleEn, course.titleZh][column] }));
  return `<div data-course-language="${locale}" lang="${locale}"${locale !== 'id' ? ' hidden' : ''}>
    <div class="course-access">
      <a data-course-back href="./edukasi.html#course">${copy.catalog}</a>
      <a data-course-account="login" href="./akses-akun.html">${copy.login}</a>
      <a data-course-account="register" href="./akses-akun.html?mode=register">${copy.register}</a>
    </div>
    ${title}
    <div class="course-layout">${navigation}<article>${article}</article></div>
  </div>`;
}

export function renderCourse(course) {
  return `<main class="course-shell" data-course-id="${course.id}">
    <div class="course-languages" hidden>
      <button type="button" lang="id" data-course-switch="id" aria-pressed="true">Bahasa Indonesia</button>
      <button type="button" lang="en" data-course-switch="en" aria-pressed="false">English</button>
      <button type="button" lang="zh-CN" data-course-switch="zh-CN" aria-pressed="false">简体中文</button>
    </div>
    ${renderLanguage(course, 'id')}
    ${renderLanguage(course, 'en')}
    ${renderLanguage(course, 'zh-CN')}
  </main>`;
}
