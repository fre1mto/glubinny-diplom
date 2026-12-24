// Проверка расширенного сценария без браузера: node --test tests/expanded-routes.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const graph = require('../engine/story-graph.js');

const context = vm.createContext({
  console, URL, URLSearchParams,
  location: { href: 'file:///game/index.html?mode=release', search: '?mode=release' },
  document: { getElementById: () => null, querySelector: () => null }
});
context.window = context;
for (const file of ['story.js', 'engine/resource-path-policy.js', 'engine/expression.js', 'engine/story-loader.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context, { filename: file });
}
const story = context.STORY;
const endings = ['good_end', 'neutral_end', 'bad_end', 'collective_end', 'shore_end'];

test('У каждой ветки есть цель, все объявленные сцены связаны со стартом', () => {
  assert.equal(context.PARSE_ERRORS.length, 0, JSON.stringify(context.PARSE_ERRORS));
  const { adj, sceneMap } = graph.buildAdjacency(story);
  assert.equal(Object.keys(sceneMap).length, story.scenes.length, 'Повторяющийся идентификатор сцены');
  for (const [from, edges] of Object.entries(adj)) {
    for (const { to } of edges) assert.ok(Object.hasOwn(sceneMap, to), from + ' ведёт в отсутствующую сцену ' + to);
  }
  const reachable = graph.findReachableNodes(story.meta.start, sceneMap, adj);
  for (const id of Object.keys(sceneMap)) assert.ok(reachable[id], 'Недостижимая сцена ' + id);
});

// В решении комиссии только реплики, условия и переходы; условия считает штатный движок.
function decision(actions, vars) {
  for (const action of actions) {
    if (action.type === 'goto') return action.target;
    if (action.type === 'if_block') {
      const match = action.branches.find(b => context.VNExpression.evaluate(b.condition, vars));
      const target = decision(match ? match.actions : (action.elseActions || []), vars);
      if (target) return target;
    }
  }
}

test('Береговой финал требует свидетельства, целостности и достаточного доверия', () => {
  const vote = story.scenes.find(s => s.id === 's52').actions;
  const shore = { ...story.vars, integrity: 1, D: 50, request: 0, shorePlan: 1, chain: 1, witness: 1, responsibility: 1 };
  assert.equal(decision(vote, shore), 'shore_end');
  assert.equal(decision(vote, { ...shore, witness: 0 }), 'neutral_end');
  assert.equal(decision(vote, { ...shore, integrity: 0 }), 'bad_end');
  assert.equal(decision(vote, { ...shore, D: 29 }), 'bad_end');
});

test('Граф без циклов, пять финалов завершают прохождение', () => {
  assert.deepEqual(graph.findCyclesSCC(story), []);
  const { adj } = graph.buildAdjacency(story);
  const terminals = story.scenes.filter(s => !adj[s.id]?.length).map(s => s.id);
  assert.deepEqual([...terminals].sort(), [...endings].sort());
});
