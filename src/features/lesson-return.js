import { courses, lessonsFor } from '../content/courses.js';

const lessons = new Map();
const locales = ['id', 'en', 'zh-CN'];
for (const course of courses) {
  for (const lesson of lessonsFor(course)) {
    const file = lesson.href.slice(2);
    const entry = lessons.get(file) ?? { sections: new Set(), localized: Boolean(lesson.anchor) };
    for (const section of lesson.positions) entry.sections.add(section);
    lessons.set(file, entry);
  }
}

function safeTarget(value, localeOverride) {
  const match = /^(?:\.\/|\/)?([a-z0-9-]+\.html)(?:\?([^#]*))?(?:#([a-zA-Z0-9-]+))?$/.exec(value ?? '');
  if (!match || !lessons.has(match[1])) return null;
  const [, file, query, hash] = match;
  const entry = lessons.get(file);
  const before = new URLSearchParams(query);
  const params = new URLSearchParams();
  const locale = localeOverride ?? before.get('lang');
  if (locales.includes(locale)) params.set('lang', locale);
  if (before.get('from') === 'catalog') {
    params.set('from', 'catalog');
    const search = before.get('course-query');
    if (search) params.set('course-query', search.slice(0, 200));
  }
  let section = hash;
  if (section && entry.localized) section = section.replace(/-(?:en|zh-CN)$/, '');
  if (section && !entry.sections.has(section)) return null;
  const fragment = section ? '#' + section + (entry.localized && ['en', 'zh-CN'].includes(locale) ? '-' + locale : '') : '';
  return './' + file + (params.size ? '?' + params : '') + fragment;
}

export function lessonReturnUrl(search) {
  const targets = new URLSearchParams(search).getAll('returnTo');
  return targets.length === 1 ? safeTarget(targets[0]) : null;
}

export function lessonAuthHref(path, locale, mode = 'login') {
  const params = new URLSearchParams();
  if (mode === 'register') params.set('mode', mode);
  if (locales.includes(locale)) params.set('lang', locale);
  const target = safeTarget(path, locale);
  if (target) params.set('returnTo', target);
  return './akses-akun.html' + (params.size ? '?' + params : '');
}
