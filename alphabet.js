/* Malayalam letters, signs and quiz helpers. Browser: window.Alphabet. Node: require('./alphabet.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Alphabet = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function rows(list, group) { return list.map(function (r) { return { ch: r[0], rom: r[1], word: r[2], mean: r[3], group: group }; }); }
  var VOWELS = rows([
    ['അ', 'a', 'അമ്മ', 'mother'], ['ആ', 'aa', 'ആന', 'elephant'], ['ഇ', 'i', 'ഇല', 'leaf'], ['ഈ', 'ee', 'ഈച്ച', 'housefly'], ['ഉ', 'u', 'ഉറുമ്പ്', 'ant'], ['ഊ', 'oo', 'ഊഞ്ഞാൽ', 'swing'],
    ['ഋ', 'ru', 'ഋഷി', 'sage'], ['എ', 'e', 'എലി', 'rat'], ['ഏ', 'ae', 'ഏണി', 'ladder'], ['ഐ', 'ai', 'ഐസ്', 'ice'], ['ഒ', 'o', 'ഒട്ടകം', 'camel'], ['ഓ', 'oa', 'ഓടം', 'boat'],
    ['ഔ', 'au', 'ഔഷധം', 'medicine'], ['അം', 'am', 'അംഗം', 'member'], ['അഃ', 'ah', 'ദുഃഖം', 'sorrow']
  ], 'Vowels');
  var CONSONANTS = rows([
    ['ക', 'ka', 'കപ്പൽ', 'ship'], ['ഖ', 'kha', 'ഖനി', 'mine'], ['ഗ', 'ga', 'ഗരുഡൻ', 'eagle'], ['ഘ', 'gha', 'ഘടികാരം', 'clock'], ['ങ', 'nga', 'മാങ്ങ', 'mango'],
    ['ച', 'cha', 'ചക്ക', 'jackfruit'], ['ഛ', 'chha', 'ഛായ', 'shade'], ['ജ', 'ja', 'ജനൽ', 'window'], ['ഝ', 'jha', 'ഝഷം', 'fish (rare word)'], ['ഞ', 'nja', 'ഞണ്ട്', 'crab'],
    ['ട', 'Ta', 'പട്ടം', 'kite'], ['ഠ', 'Tha', 'പാഠം', 'lesson'], ['ഡ', 'Da', 'ഡപ്പി', 'small box'], ['ഢ', 'Dha', 'ഢക്ക', 'big drum'], ['ണ', 'Na', 'തണ്ണിമത്തൻ', 'watermelon'],
    ['ത', 'tha', 'തത്ത', 'parrot'], ['ഥ', 'thha', 'രഥം', 'chariot'], ['ദ', 'da', 'ദീപം', 'lamp'], ['ധ', 'dha', 'ധനം', 'wealth'], ['ന', 'na', 'നക്ഷത്രം', 'star'],
    ['പ', 'pa', 'പൂവ്', 'flower'], ['ഫ', 'pha', 'ഫലം', 'fruit'], ['ബ', 'ba', 'ബലൂൺ', 'balloon'], ['ഭ', 'bha', 'ഭരണി', 'jar'], ['മ', 'ma', 'മയിൽ', 'peacock'],
    ['യ', 'ya', 'യന്ത്രം', 'machine'], ['ര', 'ra', 'രാജാവ്', 'king'], ['ല', 'la', 'ലഡു', 'laddu'], ['വ', 'va', 'വീട്', 'house'], ['ശ', 'sha', 'ശംഖ്', 'conch'],
    ['ഷ', 'Sha', 'ഷഡ്പദം', 'insect'], ['സ', 'sa', 'സൂര്യൻ', 'sun'], ['ഹ', 'ha', 'ഹംസം', 'swan'], ['ള', 'La', 'കുളം', 'pond'], ['ഴ', 'zha', 'മഴ', 'rain'], ['റ', 'Ra', 'റോസാപ്പൂ', 'rose']
  ], 'Consonants');
  var CHILLU = rows([['ൻ', 'n', 'അവൻ', 'he'], ['ൺ', 'N', 'കൺ', 'eye'], ['ർ', 'r', 'കാർ', 'car'], ['ൽ', 'l', 'കാൽ', 'leg'], ['ൾ', 'L', 'അവൾ', 'she']], 'Chillu');
  var SIGNS = [['', 'a'], ['ാ', 'aa'], ['ി', 'i'], ['ീ', 'ee'], ['ു', 'u'], ['ൂ', 'oo'], ['ൃ', 'ru'], ['െ', 'e'], ['േ', 'ae'], ['ൈ', 'ai'], ['ൊ', 'o'], ['ോ', 'oa'], ['ൌ', 'au'], ['ം', 'am'], ['ഃ', 'ah'], ['്', '(no vowel)']];
  var ALL = VOWELS.concat(CONSONANTS, CHILLU);
  /** consonant + every vowel sign: [{text, rom}] */
  function signRow(cons) {
    var c = CONSONANTS.filter(function (x) { return x.ch === cons; })[0], base = c ? c.rom.replace(/a$/, '') : '';
    return SIGNS.map(function (s) { return { text: cons + s[0], rom: s[1] === '(no vowel)' ? base : s[1] === 'am' || s[1] === 'ah' ? base + 'a' + s[1].slice(1) : base + s[1] }; });
  }
  /** seeded random */
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function shuffle(a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /** quiz question: kind 'rom' (letter → sound) or 'letter' (sound → letter) */
  function question(pool, kind, r) {
    var answer = pool[Math.floor(r() * pool.length)], others = shuffle(pool.filter(function (x) { return x.ch !== answer.ch && x.rom.toLowerCase() !== answer.rom.toLowerCase(); }), r).slice(0, 3);
    var opts = shuffle([answer].concat(others), r);
    return { prompt: kind === 'rom' ? answer.ch : answer.rom, answer: kind === 'rom' ? answer.rom : answer.ch, options: opts.map(function (o) { return kind === 'rom' ? o.rom : o.ch; }), item: answer };
  }
  return { VOWELS: VOWELS, CONSONANTS: CONSONANTS, CHILLU: CHILLU, SIGNS: SIGNS, ALL: ALL, signRow: signRow, rng: rng, shuffle: shuffle, question: question };
});
