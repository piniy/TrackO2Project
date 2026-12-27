import { courses, lessonsFor } from '../content/courses.js';

export const learningProgressKey = 'tracko2-learning-progress';
const lessons = new Map(courses.flatMap(course => lessonsFor(course).map(lesson => [lesson.id, lesson])));

export function getLearningStorage() {
  try { return window.localStorage; }
  catch { return undefined; }
}

export function resolveReadingPosition(lessonId, position) {
  return lessons.get(lessonId)?.positions.includes(position) ? position : null;
}

export function readResume(storage, locale) {
  return resumeForRecord(readReadingPosition(storage), locale);
}

export function readReadingPosition(storage) {
  try {
    return JSON.parse(storage?.getItem(learningProgressKey) ?? 'null');
  } catch {
    return null;
  }
}

export function resumeForRecord(saved, locale) {
  const lesson = lessons.get(saved?.lessonId);
  if (!lesson || lesson.version !== saved.version || !resolveReadingPosition(lesson.id, saved.position)) return null;
  return {
    title: lesson.title,
    href: lesson.href + (locale === 'id' ? '' : '?lang=' + locale) + '#' + saved.position
      + (lesson.anchor && locale !== 'id' ? '-' + locale : ''),
  };
}

export function readingPosition(lessonId, position) {
  if (!resolveReadingPosition(lessonId, position)) return null;
  return { lessonId, version: lessons.get(lessonId).version, position };
}

export function saveReadingPosition(storage, lessonId, position) {
  const record = readingPosition(lessonId, position);
  if (!record) return;
  try { storage?.setItem(learningProgressKey, JSON.stringify(record)); }
  catch { /* A blocked or full store leaves the lesson usable. */ }
}
