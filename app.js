(function () {
  'use strict';
  var A = window.Alphabet, $ = function (id) { return document.getElementById(id); }, r = A.rng(Date.now() % 100000 + 1), BK = 'ml-alpha-best', LK = 'ml-alpha-learned', learned = {};
  try { learned = JSON.parse(localStorage.getItem(LK)) || {}; } catch (e) {}
  function markLearned(ch) { if (!ch || learned[ch]) return; learned[ch] = 1; try { localStorage.setItem(LK, JSON.stringify(learned)); } catch (e) {} paintLearned(); }
  function paintLearned() {
    var all = A.ALL.concat(A.CONJUNCTS), n = all.filter(function (x) { return learned[x.ch]; }).length;
    if ($('learned')) $('learned').textContent = n ? '✓ ' + n + ' of ' + all.length + ' letters answered right in the quiz. Ticked letters are learned.' : 'Answer letters right in the quiz and they get a tick here.';
    Array.prototype.forEach.call(document.querySelectorAll('[data-ch]'), function (b) { b.classList.toggle('done', !!learned[b.dataset.ch]); });
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function say(t) { if (!window.speechSynthesis) return; var u = new SpeechSynthesisUtterance(t); u.lang = 'ml-IN'; u.rate = 0.8; var v = speechSynthesis.getVoices().filter(function (x) { return /^ml/i.test(x.lang); })[0]; if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); }
  Array.prototype.forEach.call(document.querySelectorAll('[role=tab]'), function (t) { t.onclick = function () { Array.prototype.forEach.call(document.querySelectorAll('[role=tab]'), function (x) { x.setAttribute('aria-selected', String(x === t)); }); Array.prototype.forEach.call(document.querySelectorAll('[data-panel]'), function (p) { p.hidden = p.dataset.panel !== t.dataset.tab; }); if (t.dataset.tab === 'quiz' && !q) ask(); }; });
  // letters
  function detail(x) {
    var d = $('detail'); d.textContent = ''; d.appendChild(el('div', 'big ml', x.ch));
    var info = el('div'); info.appendChild(el('div', null, 'Sounds like "' + x.rom + '" · ' + x.group));
    var w = el('div', 'ml', x.word); w.style.fontSize = '1.6rem'; info.appendChild(w); info.appendChild(el('div', 'note', x.mean));
    var b = el('button', null, '🔊 Listen'); b.type = 'button'; b.onclick = function () { say(x.ch + '. ' + x.word); }; info.appendChild(b); d.appendChild(info);
  }
  [['gVowels', A.VOWELS], ['gConsonants', A.CONSONANTS], ['gChillu', A.CHILLU]].forEach(function (g) {
    g[1].forEach(function (x) { var b = el('button'); b.type = 'button'; b.dataset.ch = x.ch; b.appendChild(document.createTextNode(x.ch)); b.appendChild(el('small', null, x.rom)); b.setAttribute('aria-label', x.ch + ', ' + x.rom); b.onclick = function () { detail(x); say(x.ch); }; $(g[0]).appendChild(b); });
  });
  detail(A.VOWELS[0]);
  // joined letters
  function jDetail(x) { var keep = $('detail'); var d = $('jDetail'); d.textContent = ''; d.appendChild(el('div', 'big ml', x.ch)); var info = el('div'); info.appendChild(el('div', null, 'Sounds like "' + x.rom + '" · ' + x.ch.split('്').join(' + '))); var w = el('div', 'ml', x.word); w.style.fontSize = '1.6rem'; info.appendChild(w); info.appendChild(el('div', 'note', x.mean)); var b = el('button', null, '🔊 Listen'); b.type = 'button'; b.onclick = function () { say(x.ch + '. ' + x.word); }; info.appendChild(b); d.appendChild(info); }
  A.CONJUNCTS.forEach(function (x) { var b = el('button'); b.type = 'button'; b.dataset.ch = x.ch; b.appendChild(document.createTextNode(x.ch)); b.appendChild(el('small', null, x.rom)); b.onclick = function () { jDetail(x); say(x.ch); }; $('gJoined').appendChild(b); });
  jDetail(A.CONJUNCTS[0]);
  // reading
  function parts(w) {
    var box = $('parts'); box.textContent = ''; box.appendChild(el('div', 'pword', w.word)); var row = el('div', 'prow');
    A.breakdown(w.word).forEach(function (p) { var c = el('div', 'pc'); c.appendChild(el('b', null, p.text)); var how = p.conjunct ? p.conjunct.split('്').join(' + ') : p.letters.join(''); if (p.signs.length) how += ' + ' + p.signs.map(function (s) { return s.ch + ' ' + s.name; }).join(' + '); c.appendChild(el('small', null, how)); row.appendChild(c); });
    box.appendChild(row); say(w.word);
  }
  A.WORDS.forEach(function (w) { var b = el('button'); b.type = 'button'; b.appendChild(el('span', 'pic', w.pic)); b.appendChild(el('small', 'ml', w.word)); b.setAttribute('aria-label', w.word + ', ' + w.mean); b.onclick = function () { parts(w); }; $('words').appendChild(b); });
  A.NUMBERS.forEach(function (n) { var b = el('button'); b.type = 'button'; b.appendChild(el('b', 'ml', n.digit)); b.appendChild(el('span', null, String(n.n))); b.appendChild(el('small', 'ml', n.word)); b.onclick = function () { say(n.word); }; $('nums').appendChild(b); });
  // signs
  A.CONSONANTS.forEach(function (c) { var o = el('option', null, c.ch + ' ' + c.rom); o.value = c.ch; $('cons').appendChild(o); });
  function signs() { var box = $('signRow'); box.textContent = ''; A.signRow($('cons').value).forEach(function (s) { var b = el('button'); b.type = 'button'; b.appendChild(document.createTextNode(s.text)); b.appendChild(el('small', null, s.rom)); b.onclick = function () { say(s.text); }; box.appendChild(b); }); }
  $('cons').onchange = signs; signs();
  // write
  A.ALL.concat(A.CONJUNCTS).forEach(function (x) { var o = el('option', null, x.ch + ' ' + x.rom); o.value = x.ch; $('wLetter').appendChild(o); });
  var pad = $('pad'), g = pad.getContext && pad.getContext('2d'), drawing = false;
  function ghost() { $('ghost').textContent = $('wLetter').value; $('ghost').hidden = !$('wGuide').checked; if (g) g.clearRect(0, 0, pad.width, pad.height); }
  function pos(e) { var b = pad.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; return [(p.clientX - b.left) / (b.width || 1) * pad.width, (p.clientY - b.top) / (b.height || 1) * pad.height]; }
  if (g) {
    pad.addEventListener('pointerdown', function (e) { drawing = true; var p = pos(e); g.beginPath(); g.moveTo(p[0], p[1]); g.lineWidth = +$('wPen').value; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#1E9FE6'; if (pad.setPointerCapture) pad.setPointerCapture(e.pointerId); });
    pad.addEventListener('pointermove', function (e) { if (!drawing) return; var p = pos(e); g.lineTo(p[0], p[1]); g.stroke(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (k) { pad.addEventListener(k, function () { drawing = false; }); });
  }
  $('wGuide').onchange = function () { $('ghost').hidden = !$('wGuide').checked; };
  $('wPrint').onclick = function () {
    var sh = $('sheet'), ch = $('wLetter').value; sh.textContent = ''; sh.appendChild(el('h2', null, 'Practice sheet · ' + ch));
    for (var i = 0; i < 4; i++) { var row = el('div', 'srow ml'); row.appendChild(el('span', 'model', ch)); for (var k = 0; k < 5; k++) row.appendChild(el('span', 'trace', ch)); sh.appendChild(row); }
    document.body.classList.add('printSheet'); try { window.print(); } catch (e) {} setTimeout(function () { document.body.classList.remove('printSheet'); }, 600);
  };
  $('wLetter').onchange = ghost; $('wClear').onclick = ghost; $('wNext').onclick = function () { var s = $('wLetter'); s.selectedIndex = (s.selectedIndex + 1) % s.options.length; ghost(); };
  ghost();
  // quiz
  var q = null, score = 0, total = 0, streak = 0, answered = false;
  function pool() { var v = $('qPool').value; return v === 'all' ? A.VOWELS.concat(A.CONSONANTS, A.CHILLU) : A[v.toUpperCase()]; }
  function best() { return +(localStorage.getItem(BK) || 0); }
  function ask() {
    q = $('qPool').value === 'pictures' ? A.wordQuestion(r, $('qKind').value === 'letter') : A.question(pool(), $('qKind').value, r); answered = false; $('qprompt').textContent = q.prompt; $('qmsg').textContent = '';
    var box = $('qopts'); box.textContent = '';
    q.options.forEach(function (o) { var b = el('button', null, o); b.type = 'button'; b.onclick = function () { pick(b, o); }; box.appendChild(b); });
    $('qScore').textContent = score + ' / ' + total + ' · streak ' + streak + ' · best streak ' + best();
  }
  function pick(b, o) {
    if (answered) return; answered = true; total++;
    if (o === q.answer) { score++; streak++; b.className = 'right'; if ($('qPool').value !== 'pictures') markLearned(q.item.ch); $('qmsg').textContent = 'Correct! ' + q.item.ch + ' = ' + q.item.rom + ', as in ' + q.item.word + ' (' + q.item.mean + ').'; if (streak > best()) try { localStorage.setItem(BK, streak); } catch (e) {} }
    else { streak = 0; b.className = 'wrong'; Array.prototype.forEach.call($('qopts').children, function (x) { if (x.textContent === q.answer) x.className = 'right'; }); $('qmsg').textContent = 'It is ' + q.item.ch + ' "' + q.item.rom + '", as in ' + q.item.word + '.'; }
    say(q.item.ch); setTimeout(ask, 1400);
  }
  $('qPool').onchange = ask; $('qKind').onchange = ask;
  paintLearned();
})();
