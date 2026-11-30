import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const WheelMath = require('../assets/js/wheel-math.js');
const SLIDES = require('../assets/js/data-slides.js');
const BARABAN = require('../assets/js/data-baraban.js');
const QUIZ30 = require('../assets/js/data-quiz30.js');
const MINIGAMES = require('../assets/js/data-minigames.js');
const REGISTRY = require('../assets/js/games-registry.js');
const fs = require('node:fs');
const path = require('node:path');

function validateChallenge(q, sourceLabel) {
  assert.ok(q.id && typeof q.id === 'string', `${sourceLabel}: missing id`);
  assert.ok(typeof q.points === 'number' && q.points >= 100 && q.points <= 700, `${sourceLabel} (${q.id}): invalid points ${q.points}`);
  assert.ok(q.prompt && q.prompt.trim().length > 8, `${sourceLabel} (${q.id}): empty prompt`);
  assert.ok(q.explain && q.explain.trim().length > 8, `${sourceLabel} (${q.id}): empty explain`);

  if (q.type === 'choice') {
    assert.ok(Array.isArray(q.options) && q.options.length === 4, `${sourceLabel} (${q.id}): options must have 4 entries`);
    assert.ok(Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex < 4, `${sourceLabel} (${q.id}): invalid answerIndex`);
    const uniqueOpts = new Set(q.options.map((o) => o.trim()));
    assert.equal(uniqueOpts.size, 4, `${sourceLabel} (${q.id}): duplicate option detected`);
  } else if (q.type === 'truefalse') {
    assert.equal(typeof q.answer, 'boolean', `${sourceLabel} (${q.id}): answer must be boolean`);
  } else if (q.type === 'match') {
    assert.ok(Array.isArray(q.pairs) && q.pairs.length >= 3, `${sourceLabel} (${q.id}): need >= 3 pairs`);
    const lefts = new Set(q.pairs.map((p) => p.left));
    const rights = new Set(q.pairs.map((p) => p.right));
    assert.equal(lefts.size, q.pairs.length, `${sourceLabel} (${q.id}): duplicate left keys`);
    assert.equal(rights.size, q.pairs.length, `${sourceLabel} (${q.id}): duplicate right values`);
  } else if (q.type === 'order') {
    assert.ok(Array.isArray(q.steps) && q.steps.length === 4, `${sourceLabel} (${q.id}): need 4 steps`);
    const uniqueSteps = new Set(q.steps);
    assert.equal(uniqueSteps.size, 4, `${sourceLabel} (${q.id}): duplicate order steps`);
  } else if (q.type === 'sort') {
    assert.ok(Array.isArray(q.buckets) && q.buckets.length === 2, `${sourceLabel} (${q.id}): need 2 buckets`);
    assert.ok(Array.isArray(q.items) && q.items.length >= 4, `${sourceLabel} (${q.id}): need >= 4 sort items`);
    q.items.forEach((it) => {
      assert.ok(it.bucket === 0 || it.bucket === 1, `${sourceLabel} (${q.id}): invalid bucket`);
      assert.ok(it.label && it.label.trim().length > 0);
    });
  } else {
    assert.fail(`${sourceLabel} (${q.id}): unsupported type ${q.type}`);
  }
}

test('WheelMath: 7 sectors span 100..700 and every random spin lands accurately inside target sector', () => {
  const points = WheelMath.WHEEL_SECTORS.map((s) => s.points);
  assert.deepEqual(points, [100, 200, 300, 400, 500, 600, 700]);

  let currentRot = 0;
  for (let trial = 0; trial < 350; trial++) {
    const targetIdx = trial % WheelMath.SECTOR_COUNT;
    const randomUnit = (trial * 0.6180339887) % 1;
    const nextRot = WheelMath.computeTargetRotation({
      currentRotation: currentRot,
      targetIndex: targetIdx,
      extraTurns: 5 + (trial % 4),
      randomUnit
    });
    assert.ok(nextRot > currentRot + 1080, 'wheel must spin forward at least 3 full turns');
    const landed = WheelMath.getSectorAtRotation(nextRot);
    assert.equal(landed.index, targetIdx, `Expected sector ${targetIdx}, got ${landed.index}`);
    assert.equal(landed.points, WheelMath.WHEEL_SECTORS[targetIdx].points);
    currentRot = nextRot;
  }
});

test('Slides: 12 complete slides covering Energiya Manbayi', () => {
  assert.equal(SLIDES.length, 12);
  SLIDES.forEach((s, i) => {
    assert.equal(s.id, i + 1);
    assert.ok(s.title.length > 5);
    assert.ok(Array.isArray(s.points) && s.points.length >= 3);
    assert.ok(s.svg.includes('<svg'));
  });
});

test('Baraban: 35 questions (5 per tier from 100 to 700), all valid and unique', () => {
  assert.equal(BARABAN.length, 35);
  const seenIds = new Set();
  const seenPrompts = new Set();

  [100, 200, 300, 400, 500, 600, 700].forEach((tier) => {
    const group = BARABAN.filter((q) => q.points === tier);
    assert.equal(group.length, 5, `Tier ${tier} should have 5 questions`);
  });

  BARABAN.forEach((q) => {
    assert.ok(!seenIds.has(q.id), `Duplicate Baraban ID: ${q.id}`);
    assert.ok(!seenPrompts.has(q.prompt), `Duplicate Baraban prompt: ${q.prompt}`);
    seenIds.add(q.id);
    seenPrompts.add(q.prompt);
    validateChallenge(q, 'Baraban');
  });
});

test('Quiz 30: exact 30 numbered challenges (#1..#30), diverse types, no duplicates', () => {
  assert.equal(QUIZ30.length, 30);
  const types = new Set();
  const seenIds = new Set();
  const seenPrompts = new Set();

  QUIZ30.forEach((q, idx) => {
    assert.equal(q.number, idx + 1, `Expected question number ${idx + 1}`);
    assert.ok(!seenIds.has(q.id), `Duplicate Quiz30 ID: ${q.id}`);
    assert.ok(!seenPrompts.has(q.prompt), `Duplicate Quiz30 prompt: ${q.prompt}`);
    seenIds.add(q.id);
    seenPrompts.add(q.prompt);
    types.add(q.type);
    validateChallenge(q, 'Quiz30');
  });

  assert.equal(types.size, 5, 'Quiz30 should include all 5 interactive challenge types');
});

test('Mini-games: Sort items and Memory pairs are balanced and valid', () => {
  assert.ok(MINIGAMES.SORT_ITEMS.length >= 12);
  const ren = MINIGAMES.SORT_ITEMS.filter((i) => i.category === 'renewable').length;
  const non = MINIGAMES.SORT_ITEMS.filter((i) => i.category === 'nonrenewable').length;
  assert.equal(ren, non, 'Sorting items should be balanced between renewable and nonrenewable');

  assert.equal(MINIGAMES.MEMORY_PAIRS.length, 8);
  const pairIds = new Set(MINIGAMES.MEMORY_PAIRS.map((p) => p.id));
  assert.equal(pairIds.size, 8);
});

test('Games Registry: exact 20 unique games (1..20) and every arcade game (5..20) has a runner', async () => {
  const catalog = REGISTRY.GAMES_CATALOG;
  assert.equal(catalog.length, 20, 'Catalog must contain exact 20 games');

  const ids = new Set();
  const mockCtx = {
    Sound: { click() {}, correct() {}, wrong() {}, victory() {} },
    addScore() {},
    switchTurn() {},
    launchConfetti() {},
    getTeamName: () => 'Test',
    goHomeGrid() {}
  };

  // Load arcade-a and arcade-b via vm in a clean sandbox
  const vm = await import('node:vm');
  const sandbox = {
    GamesRegistry: REGISTRY,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval
  };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.resolve('assets/js/games-arcade-a.js'), 'utf8'), sandbox);
  vm.runInContext(fs.readFileSync(path.resolve('assets/js/games-arcade-b.js'), 'utf8'), sandbox);

  const runners = {
    ...sandbox.createGamesArcadeA(mockCtx),
    ...sandbox.createGamesArcadeB(mockCtx)
  };

  catalog.forEach((g, idx) => {
    assert.equal(g.number, idx + 1, `Game number mismatch at index ${idx}`);
    assert.ok(!ids.has(g.id), `Duplicate game id: ${g.id}`);
    ids.add(g.id);
    assert.ok(g.title && g.desc && g.icon && g.category);
    if (g.mode === 'arcade') {
      assert.equal(typeof runners[g.id], 'function', `Missing arcade runner for ${g.id}`);
    } else {
      assert.equal(g.mode, 'view');
      assert.ok(g.targetView);
    }
  });
});
