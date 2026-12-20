// Запуск из корня проекта: node --test tests/smoke-story.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const graph = require('../engine/story-graph.js');

function loadStory() {
  // Движок загружает сценарий как браузерный скрипт. Сеть и сохранения не нужны.
  const sandbox = {
    console, URL, URLSearchParams,
    location: { href: 'file:///game/index.html?mode=release', search: '?mode=release' },
    document: { getElementById: () => null, querySelector: () => null }
  };
  sandbox.window = sandbox;
  const context = vm.createContext(sandbox);
  for (const file of ['story.js', 'engine/resource-path-policy.js', 'engine/expression.js', 'engine/story-loader.js']) {
    const source = fs.readFileSync(path.resolve(__dirname, '..', file), 'utf8');
    vm.runInContext(source, context, { filename: file });
  }
  assert.equal(context.PARSE_ERRORS.length, 0, JSON.stringify(context.PARSE_ERRORS));
  return context.STORY;
}

test('Сценарий загружается с первой сцены, оба начальных выбора ведут в существующие сцены', () => {
  const story = loadStory();
  assert.equal(story.meta.start, 's01');
  const { adj, sceneMap } = graph.buildAdjacency(story);
  assert.deepEqual(adj.s01.map(edge => edge.to).sort(), ['s02', 's03']);
  for (const edge of adj.s01) {
    assert.ok(edge.label.trim(), 'У выбора должна быть видимая подпись');
    assert.ok(sceneMap[edge.to], 'Не найдена сцена выбора: ' + edge.to);
  }
});
