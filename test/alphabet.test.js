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
