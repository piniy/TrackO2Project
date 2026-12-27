import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { articles } from '../src/content/articles.js';
import { courses } from '../src/content/courses.js';
import { references, reviewedDate } from '../src/content/references.js';
import { englishArticles, englishReferences } from '../src/i18n/content-en.js';
import { renderContent, sourceMetadataLabels } from '../src/build/content.js';
import learningGame from '../src/features/game.js';
import library from '../src/features/library.js';

test('the course catalogue finds the available lesson in Indonesian and English', () => {
  const catalogue = library('courses');
  catalogue.$store = { i18n: { locale: 'id' } };
  catalogue.query = '  MEMINTA hasil  ';
  assert.equal(catalogue.visibleCount, 1);
  catalogue.$store.i18n.locale = 'en';
  catalogue.query = 'Build a prompt';
  assert.equal(catalogue.visibleCount, 1);
  catalogue.query = 'missing course';
  assert.equal(catalogue.visibleCount, 0);
  catalogue.clear();
  assert.equal(catalogue.visibleCount, courses.length);
  assert.match(renderContent('courses'), /href="\.\/susun-prompt\.html\?from=catalog"/);
});

test('readings retain the selected learning topics and their translated sources', () => {
  const ids = articles.map(item => item.id);
  assert.equal(new Set(ids).size, articles.length);
  for (const id of ['jejak-air', 'prompt-bijak', 'pelatihan-inferensi', 'air-dan-lokasi']) assert.ok(ids.includes(id));
  for (const article of articles) {
    assert.equal(englishArticles[article.id].paragraphs.length, article.paragraphs.length);
    article.sources.forEach(id => assert.ok(references.some(source => source.id === id), `Missing source ${id}`));
  }
  assert.match(articles.find(item => item.id === 'jejak-air').paragraphs.join(' '), /hanya berlaku di dalam skenario studi/);
});

test('source records expose limitations and fully translated provenance without duplicate Shumba entries', () => {
  assert.equal(new Set(references.map(item => item.id)).size, references.length);
  assert.equal(references.filter(item => /2412\.03716/.test(item.url)).length, 1);
  assert.equal(reviewedDate, '2026-10-27');
  for (const source of references) {
    for (const field of [...Object.keys(sourceMetadataLabels), 'summary', 'limitation', 'kind']) {
      assert.equal(typeof source[field], 'string');
      assert.ok(source[field].length > 4);
      assert.equal(typeof englishReferences[source.id][field], 'string');
    }
  }
  const html = renderContent('references');
  for (const source of references) assert.ok(html.includes(source.limitation.replace(/&/g, '&amp;')));
  for (const label of Object.values(sourceMetadataLabels)) assert.ok(html.includes(label));
  assert.match(html, /Tidak.*dilaporkan|tidak dilaporkan/);
  assert.equal(renderContent('reference-count'), String(references.length));
  assert.equal(renderContent('article-count'), String(articles.length));
  assert.match(renderContent('reviewed-date'), /datetime="2026-10-27"/);
});

test('game progression and completion derive from actual collection length', () => {
  const game=learningGame();
  game.games=game.games.map(item=>({...item,rounds:item.rounds.slice(0,2)}));
  game.start('energy');
  game.select('right');game.confirm();assert.equal(game.progress,50);game.next();
  assert.equal(game.isLast,true);
  game.select('left');game.confirm();assert.equal(game.progress,100);game.next();
  assert.equal(game.phase,'results');assert.equal(game.totals.correct,2);
  game.replay();assert.deepEqual([game.roundIndex,game.progress,game.selectedOptionId,game.phase],[0,0,null,'question']);
  const page=readFileSync(new URL('../game.html',import.meta.url),'utf8');
  assert.match(page,/\$t\(isLast \?/);
  assert.match(page,/total: rounds.length/);
  assert.doesNotMatch(page,/roundIndex === 4/);
});
