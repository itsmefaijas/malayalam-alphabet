(function () {
  'use strict';
  var A = window.Alphabet, $ = function (id) { return document.getElementById(id); }, r = A.rng(Date.now() % 100000 + 1), BK = 'ml-alpha-best';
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
    g[1].forEach(function (x) { var b = el('button'); b.type = 'button'; b.appendChild(document.createTextNode(x.ch)); b.appendChild(el('small', null, x.rom)); b.setAttribute('aria-label', x.ch + ', ' + x.rom); b.onclick = function () { detail(x); say(x.ch); }; $(g[0]).appendChild(b); });
  });
  detail(A.VOWELS[0]);
  // signs
  A.CONSONANTS.forEach(function (c) { var o = el('option', null, c.ch + ' ' + c.rom); o.value = c.ch; $('cons').appendChild(o); });
  function signs() { var box = $('signRow'); box.textContent = ''; A.signRow($('cons').value).forEach(function (s) { var b = el('button'); b.type = 'button'; b.appendChild(document.createTextNode(s.text)); b.appendChild(el('small', null, s.rom)); b.onclick = function () { say(s.text); }; box.appendChild(b); }); }
  $('cons').onchange = signs; signs();
  // write
  A.ALL.forEach(function (x) { var o = el('option', null, x.ch + ' ' + x.rom); o.value = x.ch; $('wLetter').appendChild(o); });
  var pad = $('pad'), g = pad.getContext && pad.getContext('2d'), drawing = false;
  function ghost() { $('ghost').textContent = $('wLetter').value; if (g) g.clearRect(0, 0, pad.width, pad.height); }
  function pos(e) { var b = pad.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; return [(p.clientX - b.left) / (b.width || 1) * pad.width, (p.clientY - b.top) / (b.height || 1) * pad.height]; }
  if (g) {
    pad.addEventListener('pointerdown', function (e) { drawing = true; var p = pos(e); g.beginPath(); g.moveTo(p[0], p[1]); g.lineWidth = 22; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#1E9FE6'; if (pad.setPointerCapture) pad.setPointerCapture(e.pointerId); });
    pad.addEventListener('pointermove', function (e) { if (!drawing) return; var p = pos(e); g.lineTo(p[0], p[1]); g.stroke(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (k) { pad.addEventListener(k, function () { drawing = false; }); });
  }
  $('wLetter').onchange = ghost; $('wClear').onclick = ghost; $('wNext').onclick = function () { var s = $('wLetter'); s.selectedIndex = (s.selectedIndex + 1) % s.options.length; ghost(); };
  ghost();
  // quiz
  var q = null, score = 0, total = 0, streak = 0, answered = false;
  function pool() { var v = $('qPool').value; return v === 'all' ? A.VOWELS.concat(A.CONSONANTS) : A[v.toUpperCase()]; }
  function best() { return +(localStorage.getItem(BK) || 0); }
  function ask() {
    q = A.question(pool(), $('qKind').value, r); answered = false; $('qprompt').textContent = q.prompt; $('qmsg').textContent = '';
    var box = $('qopts'); box.textContent = '';
    q.options.forEach(function (o) { var b = el('button', null, o); b.type = 'button'; b.onclick = function () { pick(b, o); }; box.appendChild(b); });
    $('qScore').textContent = score + ' / ' + total + ' · streak ' + streak + ' · best streak ' + best();
  }
  function pick(b, o) {
    if (answered) return; answered = true; total++;
    if (o === q.answer) { score++; streak++; b.className = 'right'; $('qmsg').textContent = 'Correct! ' + q.item.ch + ' = ' + q.item.rom + ', as in ' + q.item.word + ' (' + q.item.mean + ').'; if (streak > best()) try { localStorage.setItem(BK, streak); } catch (e) {} }
    else { streak = 0; b.className = 'wrong'; Array.prototype.forEach.call($('qopts').children, function (x) { if (x.textContent === q.answer) x.className = 'right'; }); $('qmsg').textContent = 'It is ' + q.item.ch + ' "' + q.item.rom + '", as in ' + q.item.word + '.'; }
    say(q.item.ch); setTimeout(ask, 1400);
  }
  $('qPool').onchange = ask; $('qKind').onchange = ask;
})();
