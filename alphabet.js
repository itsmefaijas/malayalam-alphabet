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
  /* Common conjunct letters (കൂട്ടക്ഷരങ്ങൾ) with a word that uses each. */
  var CONJUNCTS = [['ക്ക', 'kka', 'ചക്ക', 'jackfruit'], ['ങ്ങ', 'nga', 'മാങ്ങ', 'mango'], ['ച്ച', 'chcha', 'പച്ച', 'green'], ['ഞ്ഞ', 'nja', 'മഞ്ഞ', 'yellow'], ['ട്ട', 'TTa', 'പട്ടം', 'kite'],
    ['ണ്ണ', 'NNa', 'കണ്ണ്', 'eye'], ['ത്ത', 'ththa', 'തത്ത', 'parrot'], ['ന്ന', 'nna', 'പിന്നെ', 'then'], ['പ്പ', 'ppa', 'അപ്പം', 'appam'], ['മ്മ', 'mma', 'അമ്മ', 'mother'],
    ['ല്ല', 'lla', 'ഇല്ല', 'no'], ['ള്ള', 'LLa', 'വെള്ളം', 'water'], ['റ്റ', 'tta', 'കാറ്റ്', 'wind'], ['ന്റ', 'nta', 'എന്റെ', 'my'], ['ണ്ട', 'nda', 'വണ്ടി', 'vehicle'],
    ['ന്ത', 'ntha', 'ചിന്ത', 'thought'], ['ന്ദ', 'ndha', 'നന്ദി', 'thanks'], ['മ്പ', 'mba', 'ഉറുമ്പ്', 'ant'], ['ഞ്ച', 'ncha', 'അഞ്ച്', 'five'], ['ക്ഷ', 'ksha', 'നക്ഷത്രം', 'star'],
    ['സ്ത', 'stha', 'പുസ്തകം', 'book'], ['ശ്ര', 'shra', 'ശ്രമം', 'effort'], ['ത്ര', 'thra', 'യാത്ര', 'journey'], ['ക്ര', 'kra', 'ക്രിക്കറ്റ്', 'cricket']].map(function (r) { return { ch: r[0], rom: r[1], word: r[2], mean: r[3], group: 'Conjuncts' }; });
  /* Picture words for first reading. */
  var WORDS = [['ആന', '🐘', 'elephant'], ['പൂച്ച', '🐈', 'cat'], ['നായ', '🐕', 'dog'], ['പശു', '🐄', 'cow'], ['കിളി', '🐦', 'bird'], ['മീൻ', '🐟', 'fish'], ['മരം', '🌳', 'tree'], ['പൂവ്', '🌸', 'flower'],
    ['മഴ', '🌧️', 'rain'], ['സൂര്യൻ', '☀️', 'sun'], ['ചന്ദ്രൻ', '🌙', 'moon'], ['വീട്', '🏠', 'house'], ['കാർ', '🚗', 'car'], ['പാൽ', '🥛', 'milk'], ['മുട്ട', '🥚', 'egg'], ['പഴം', '🍌', 'banana'],
    ['ആപ്പിൾ', '🍎', 'apple'], ['കണ്ണ്', '👁️', 'eye'], ['കൈ', '✋', 'hand'], ['പുസ്തകം', '📖', 'book'], ['തത്ത', '🦜', 'parrot'], ['ഒട്ടകം', '🐫', 'camel'], ['കപ്പൽ', '🚢', 'ship'], ['നക്ഷത്രം', '⭐', 'star']].map(function (r) { return { word: r[0], pic: r[1], mean: r[2] }; });
  var NUMBERS = [['൧', 'ഒന്ന്', 'onnu'], ['൨', 'രണ്ട്', 'randu'], ['൩', 'മൂന്ന്', 'moonnu'], ['൪', 'നാല്', 'naalu'], ['൫', 'അഞ്ച്', 'anchu'], ['൬', 'ആറ്', 'aaru'], ['൭', 'ഏഴ്', 'ezhu'], ['൮', 'എട്ട്', 'ettu'], ['൯', 'ഒൻപത്', 'onpathu'], ['൧൦', 'പത്ത്', 'paththu']].map(function (r, i) { return { digit: r[0], n: i + 1, word: r[1], rom: r[2] }; });
  function graphemes(s) { s = String(s || ''); if (typeof Intl !== 'undefined' && Intl.Segmenter) return Array.from(new Intl.Segmenter('ml', { granularity: 'grapheme' }).segment(s), function (x) { return x.segment; }); return Array.from(s); }
  var SIGN_NAMES = { 'ാ': 'aa sign', 'ി': 'i sign', 'ീ': 'ee sign', 'ു': 'u sign', 'ൂ': 'oo sign', 'ൃ': 'ru sign', 'െ': 'e sign', 'േ': 'ae sign', 'ൈ': 'ai sign', 'ൊ': 'o sign', 'ോ': 'oa sign', 'ൌ': 'au sign', 'ൗ': 'au sign', 'ം': 'anusvaram (m)', 'ഃ': 'visargam (h)', '്': 'virama (no vowel)' };
  /** Break a word into its letters, and each letter into consonants and signs, for reading practice. */
  function breakdown(word) {
    return graphemes(word).map(function (g) {
      var parts = Array.from(g), cons = [], signs = [];
      parts.forEach(function (c, i) { if (SIGN_NAMES[c]) { if (!(c === '്' && i < parts.length - 1)) signs.push({ ch: c, name: SIGN_NAMES[c] }); } else cons.push(c); });
      var known = ALL.concat(CONJUNCTS).filter(function (x) { return x.ch === g; })[0];
      var cj = cons.length > 1 ? CONJUNCTS.filter(function (x) { return g.indexOf(x.ch) === 0; })[0] : null;
      return { text: g, letters: cons, signs: signs, rom: known ? known.rom : null, conjunct: cons.length > 1 ? (cj ? cj.ch : cons.join('്')) : null };
    });
  }
  /** Picture-word quiz: show a picture, pick its word (or the other way round). */
  function wordQuestion(r, reverse) {
    var answer = WORDS[Math.floor(r() * WORDS.length)], others = shuffle(WORDS.filter(function (w) { return w.word !== answer.word; }), r).slice(0, 3), opts = shuffle([answer].concat(others), r);
    return { prompt: reverse ? answer.word : answer.pic, answer: reverse ? answer.pic : answer.word, options: opts.map(function (o) { return reverse ? o.pic : o.word; }), item: { ch: answer.word, rom: answer.mean, word: answer.word, mean: answer.mean } };
  }
  return { CONJUNCTS: CONJUNCTS, WORDS: WORDS, NUMBERS: NUMBERS, graphemes: graphemes, breakdown: breakdown, wordQuestion: wordQuestion, VOWELS: VOWELS, CONSONANTS: CONSONANTS, CHILLU: CHILLU, SIGNS: SIGNS, ALL: ALL, signRow: signRow, rng: rng, shuffle: shuffle, question: question };
});
