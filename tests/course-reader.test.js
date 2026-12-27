import assert from 'node:assert/strict';
import test from 'node:test';
import { courses } from '../src/content/courses.js';
import { renderCourse } from '../src/build/course-reader.js';
import { renderContent } from '../src/build/content.js';

test('the published course has static bilingual chapters and an activity link', () => {
  const course = courses.find(item => item.id === 'perjalanan-ai');
  const html = renderCourse(course);
  assert.match(html, /edukasi\.html\?lang=id#urutkan-permintaan/);
  assert.match(html, /edukasi\.html\?lang=en#urutkan-permintaan/);
  assert.match(html, /edukasi\.html\?lang=zh-CN#urutkan-permintaan/);
  assert.match(renderContent('courses'), /href="\.\/course-perjalanan-ai\.html\?from=catalog#perjalanan"/);
});

test('all six courses render every chapter in three languages and link to the planned activities', () => {
  const targets = [
    '#urutkan-permintaan', 'susun-prompt.html?', '#eksperimen-energi',
    '#eksperimen-karbon-air', '#pilih-alat', 'from=course',
  ];
  assert.equal(courses.length, targets.length);
  for (const [index, course] of courses.entries()) {
    const html = renderCourse(course);
    assert.ok(html.includes(targets[index]), course.id);
    for (const chapter of course.chapters) {
      for (const suffix of ['', '-en', '-zh-CN']) {
        assert.match(html, new RegExp('id="' + chapter.id + suffix + '"'));
      }
      for (const title of chapter.title) assert.ok(title, course.id + '/' + chapter.id);
    }
  }
});
