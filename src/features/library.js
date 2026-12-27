import { references } from '../content/references.js';
import { articles } from '../content/articles.js';
import { courses, lessonsFor } from '../content/courses.js';
import { translate } from '../i18n/index.js';
export function matchesItem(item, query, topic, locale) {
  const text = [item.title, item.summary, item.author, item.topic, ...(item.paragraphs || []),
    ...(item.chapters || item.lessons ? lessonsFor(item).map(lesson => lesson.title) : [])]
    .filter(Boolean).map(value => translate(value, locale)).join(' ').toLocaleLowerCase(locale);
  return (topic === 'semua' || item.topic === topic) && text.includes(query.trim().toLocaleLowerCase(locale));
}
export default (kind = 'articles') => ({
  query: '', topic: 'semua',
  items: { articles, references, courses }[kind] ?? articles,
  init() {
    if (kind === 'courses') this.query = new URLSearchParams(location.search).get('course-query') ?? '';
  },
  courseLessonHref(path, anchor = '') {
    const params = new URLSearchParams({ from: 'catalog' });
    const locale = this.$store.i18n.locale;
    if (locale !== 'id') params.set('lang', locale);
    if (this.query.trim()) params.set('course-query', this.query);
    return path + '?' + params + (anchor ? '#' + anchor + (locale === 'id' ? '' : '-' + locale) : '');
  },
  matches(id) {
    const item = this.items.find(entry => entry.id === id);
    if (!item) return false;
    return matchesItem(item, this.query, this.topic, this.$store.i18n.locale);
  },
  get visibleCount() { return this.items.filter(item => this.matches(item.id)).length; },
  clear() { this.query = ''; this.topic = 'semua'; }
});
