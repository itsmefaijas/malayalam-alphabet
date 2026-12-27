const test = require('node:test');
const assert = require('node:assert/strict');
const A = require('../alphabet.js');
test('letter sets', () => {
  assert.equal(A.VOWELS.length, 15); assert.equal(A.CONSONANTS.length, 36); assert.equal(A.CHILLU.length, 5);
  A.ALL.forEach(x => { assert.ok(/[\u0D00-\u0D7F]/.test(x.ch) && x.rom && x.word && x.mean, x.ch); });
  A.CONSONANTS.concat(A.VOWELS.slice(0, 13)).forEach(x => assert.ok(x.word.includes(x.ch), x.ch + ' in ' + x.word));
  assert.equal(new Set(A.ALL.map(x => x.ch)).size, A.ALL.length);
});
test('sign rows', () => {
  const r = A.signRow('ക');
  assert.equal(r.length, 16);
  assert.deepEqual(r.slice(0, 4), [{ text: 'ക', rom: 'ka' }, { text: 'കാ', rom: 'kaa' }, { text: 'കി', rom: 'ki' }, { text: 'കീ', rom: 'kee' }]);
  assert.deepEqual(r[13], { text: 'കം', rom: 'kam' }); assert.deepEqual(r[15], { text: 'ക്', rom: 'k' });
  assert.equal(A.signRow('ങ')[1].rom, 'ngaa');
});
test('quiz', () => {
  const r = A.rng(42), q = A.question(A.CONSONANTS, 'rom', r);
  assert.equal(q.options.length, 4); assert.ok(q.options.includes(q.answer)); assert.equal(new Set(q.options).size, 4);
  const q2 = A.question(A.VOWELS, 'letter', A.rng(7)); assert.ok(q2.options.includes(q2.answer)); assert.equal(q2.prompt, q2.item.rom);
});

test('conjuncts, words, numbers', () => {
  assert.ok(A.CONJUNCTS.length >= 20); A.CONJUNCTS.forEach(c => { assert.ok(c.word.includes(c.ch), c.ch + ' in ' + c.word); assert.ok(c.ch.includes('്'), c.ch); });
  assert.equal(new Set(A.CONJUNCTS.map(c => c.ch)).size, A.CONJUNCTS.length);
  assert.ok(A.WORDS.length >= 20); assert.equal(new Set(A.WORDS.map(w => w.pic)).size, A.WORDS.length);
  assert.equal(A.NUMBERS.length, 10); assert.equal(A.NUMBERS[4].word, 'അഞ്ച്'); assert.equal(A.NUMBERS[9].digit, '൧൦');
});

test('word breakdown', () => {
  const b = A.breakdown('അമ്മ');
  assert.deepEqual(b.map(x => x.text), ['അ', 'മ്മ']); assert.equal(b[1].conjunct, 'മ്മ'); assert.equal(b[1].rom, 'mma'); assert.deepEqual(b[0].signs, []);
  const p = A.breakdown('പൂച്ച'); assert.equal(p[0].signs[0].name, 'oo sign'); assert.deepEqual(p[0].letters, ['പ']);
  const k = A.breakdown('കണ്ണ്'); assert.equal(k[1].conjunct, 'ണ്ണ'); assert.equal(k[1].signs[0].name, 'virama (no vowel)');
  assert.equal(A.breakdown('കാർ')[1].rom, 'r');
});

test('picture quiz', () => {
  const q = A.wordQuestion(A.rng(3)); assert.equal(q.options.length, 4); assert.ok(q.options.includes(q.answer)); assert.ok(A.WORDS.some(w => w.pic === q.prompt));
  const r = A.wordQuestion(A.rng(9), true); assert.ok(A.WORDS.some(w => w.word === r.prompt));
});
