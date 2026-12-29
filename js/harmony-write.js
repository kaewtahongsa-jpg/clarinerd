/* =========================================================
   harmony-write.js — ช่อง "ลองเขียนเอง" ของคอร์ส Harmony: เสียงประสาน 4 แนว (28 ธ.ค. 2569)
   นักเรียนเติมแนวเสียงที่ขาดของคอร์ดไม่กี่คอร์ดบนบรรทัดคู่ กด ตรวจ แล้วได้ผลเดียวกับตัวตรวจของคอร์ส (Harmony.check)
   ในบทเรียนเขียนเป็น <div class="hm-write" data-hm='{…}'></div> (รูปแบบข้อมูล: SPEC-lessons.md ข้อ 4)
     { id, title, task, key, dur, separate, chords:[{ rn, key?, s?, a?, t?, b? }], answer:[{ a, t, … }], hint }
     โน้ตที่เขียนไว้ใน chords เป็นโน้ตที่ให้มา (แก้ไม่ได้) แนวที่ไม่ได้เขียนคือช่องที่นักเรียนต้องเติม
   ใช้ Harmony (js/harmony.js) วาดภาพผ่าน Music.renderStaff และเล่นเสียงผ่าน CN_TAP.playScore (js/tap.js)
   ห้ามใช้ regex lookbehind, Array.prototype.at, structuredClone (Safari ก่อน 16.4)
   ทดสอบด้วย checks/h-write.page.js (เรียกผ่าน window.CN_HW)
   ========================================================= */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : this;
  var VO = ['s', 'a', 't', 'b'];
  var LET = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  var ACCV = { '': 0, n: 0, '#': 1, '##': 2, b: -1, bb: -2 };
  var ACCS = { '-2': 'bb', '-1': 'b', '0': '', '1': '#', '2': '##' };
  var DEF = { s: 'A4', a: 'D4', t: 'G3', b: 'C3' };      // โน้ตเริ่มต้นเมื่อคอร์ดก่อนหน้าไม่มีแนวนี้ (ปรับเข้าบันไดเสียงของคีย์)
  var PAIRLINE = { par5: 1, par8: 1, contra5: 1, contra8: 1, direct5: 1, direct8: 1 };
  var DONE_KEY = 'cn_hw_done';
  var CAP_ANS = 'ตัวอย่างคำตอบ เสียงประสานมีคำตอบที่ถูกได้มากกว่าหนึ่งแบบ';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------- โน้ต ---------- */
  function parse(n) {
    var m = /^([A-G])(##|#|bb|b|n)?(-?\d)$/.exec(String(n));
    if (!m) return null;
    var acc = m[2] === 'n' ? '' : (m[2] || '');
    return { L: m[1], alt: ACCV[acc], oct: +m[3], dia: (+m[3]) * 7 + LET.indexOf(m[1]) };
  }
  var mk = function (L, alt, oct) { return L + (ACCS[alt] || '') + oct; };
  function sigAlt(key, L) { try { var s = W.Harmony.keyInfo(key).sig[L]; return s ? ACCV[s] : 0; } catch (e) { return 0; } }
  function fromDia(d, key) { var oct = Math.floor(d / 7), L = LET[((d % 7) + 7) % 7]; return mk(L, sigAlt(key, L), oct); }
  function inScale(n, key) { var p = parse(n); return p ? mk(p.L, sigAlt(key, p.L), p.oct) : n; }

  function readDone() { try { var o = JSON.parse(W.localStorage.getItem(DONE_KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function markDone(id) { if (!id) return; try { var o = readDone(); o[id] = 1; W.localStorage.setItem(DONE_KEY, JSON.stringify(o)); } catch (e) { /* โหมดส่วนตัวของบางเบราว์เซอร์ */ } }
  function tone(n) { try { MU().play([{ notes: [W.Harmony.midi(n)], dur: 0.5 }]); } catch (e) { /* ไม่มีเสียง */ } }

  function MU() { return typeof Music !== 'undefined' ? Music : W.Music; }   // music.js ประกาศ Music ด้วย const จึงไม่อยู่บน window
  var ACTIVE = null;   // ช่องลองเขียนเองที่ใช้ล่าสุด (สำหรับแป้นพิมพ์)

  /* =========================================================
     หนึ่งช่องลองเขียนเอง
     ========================================================= */
  function Box(el, cfg) {
    var H = W.Harmony, M = MU();
    var key = cfg.key || 'C', dur = cfg.dur || 'h', sep = !!cfg.separate;
    var CH = cfg.chords, ANS = cfg.answer || [];
    var kAt = function (i) { return CH[i].key || key; };
    var given = function (i, v) { return CH[i][v] != null && CH[i][v] !== ''; };
    var cells = [];   // ช่องที่นักเรียนต้องเติม ตามลำดับคอร์ด แล้วตามแนวจากบนลงล่าง
    CH.forEach(function (c, i) { VO.forEach(function (v) { if (!given(i, v)) cells.push({ i: i, v: v }); }); });
    var notes = CH.map(function () { return {}; });
    var sel = null, result = null, showAns = false, hintOn = false;
    var label = function (i, v) { return 'คอร์ดที่ ' + (i + 1) + ' ' + H.VOICE_TH[v]; };
    var isCell = function (i, v) { return cells.some(function (c) { return c.i === i && c.v === v; }); };
    var noteAt = function (i, v) { return given(i, v) ? CH[i][v] : (notes[i][v] || null); };

    /* ---------- โครงของกล่อง ---------- */
    var rows = CH.map(function (c, i) {
      var btns = VO.filter(function (v) { return !given(i, v); }).map(function (v) {
        return '<button type="button" class="hw-cell" data-i="' + i + '" data-v="' + v + '" aria-pressed="false"></button>';
      }).join('');
      if (!btns) return '';   // คอร์ดที่ให้มาครบทุกแนวไม่ต้องมีแถว (แถวที่มีแต่ชื่อคอร์ดดูเหมือนปุ่มหาย)
      return '<div class="hw-row"><span class="hw-lab">คอร์ดที่ ' + (i + 1) + (c.rn ? ' ' + H.rnHTML(c.rn) : '') + '</span>' + btns + '</div>';
    }).join('');
    el.classList.add('hw');
    // จำนวนช่องเติมมากที่สุดในหนึ่งคอร์ด (2 หรือ 3) ให้ css/harmony.css ใช้คำนวณความสูงของภาพในหน้าสอน
    // คอร์ดที่ต้องเติมมีไม่เกินสองคอร์ด: ปุ่มของแต่ละคอร์ดเรียงแนวนอนได้ (คลาส hw-few) ภาพจึงได้ที่สูงขึ้น
    (function () { var m = 1, rowsN = 0; CH.forEach(function (c, i) { var n = VO.filter(function (v) { return !given(i, v); }).length; if (n) rowsN++; if (n > m) m = n; }); if (rowsN <= 2) { el.classList.add('hw-few'); m = 1; } el.style.setProperty('--hw-n', String(m)); })();
    el.innerHTML =
      '<div class="hw-top"><span class="hw-badge">ลองเขียนเอง</span><b class="hw-title">' + esc(cfg.title) + '</b><span class="hw-done" hidden>ผ่านแล้ว</span></div>' +
      (cfg.task ? '<p class="hw-task">' + esc(cfg.task) + '</p>' : '') +
      '<div class="staff hw-staff"></div>' +
      '<div class="hw-cells">' + rows + '</div>' +
      '<div class="hw-ctl">' +
        '<div class="hw-now" aria-live="polite"><small></small><b></b></div>' +
        '<div class="hw-keys">' +
          '<button type="button" class="hw-k" data-k="down" aria-label="ต่ำลงหนึ่งขั้น">▼</button>' +
          '<button type="button" class="hw-k" data-k="up" aria-label="สูงขึ้นหนึ่งขั้น">▲</button>' +
          '<button type="button" class="hw-k hw-acc" data-k="b">♭</button>' +
          '<button type="button" class="hw-k hw-acc" data-k="n">♮</button>' +
          '<button type="button" class="hw-k hw-acc" data-k="#">♯</button>' +
          '<button type="button" class="hw-k hw-del" data-k="del">ลบ</button>' +
        '</div>' +
      '</div>' +
      '<div class="hw-acts">' +
        '<button type="button" class="btn primary" data-a="check">ตรวจ</button>' +
        '<button type="button" class="btn" data-a="play">▶ ฟัง</button>' +
        '<button type="button" class="btn" data-a="reset">เริ่มใหม่</button>' +
        (ANS.length ? '<button type="button" class="btn" data-a="ans">ดูตัวอย่างคำตอบ</button>' : '') +
        (cfg.hint ? '<button type="button" class="hw-hintbtn" data-a="hint">ขอคำใบ้</button>' : '') +
      '</div>' +
      (cfg.hint ? '<p class="hw-hint" hidden>' + esc(cfg.hint) + '</p>' : '') +
      '<div class="hw-res" aria-live="polite"></div>' +
      '<figure class="hw-ans" hidden><div class="staff hw-staff hw-ans-staff"></div><figcaption>' + esc(CAP_ANS) + '</figcaption>' +
        '<div class="hw-ans-play"><button type="button" class="btn" data-a="play-ans">▶ ฟัง</button></div></figure>';
    var $ = function (s) { return el.querySelector(s); };
    var staffEl = $('.hw-staff'), ansEl = $('.hw-ans'), ansStaff = $('.hw-ans-staff'), resEl = $('.hw-res'), doneEl = $('.hw-done');
    if (readDone()[cfg.id]) doneEl.hidden = false;

    /* ---------- ภาพ ---------- */
    function redSet() {   // โน้ตที่ข้อผิดพลาดของการตรวจครั้งล่าสุดพูดถึง: { 'i|v': 1 }
      var o = {};
      if (!result || !result.problems) return o;
      result.problems.forEach(function (p) {
        if (p.sev !== 'error') return;
        var at = typeof p.at === 'number' ? [p.at] : p.at;
        at.forEach(function (i) { (p.voices || []).forEach(function (v) { o[i + '|' + v] = 1; }); });
      });
      return o;
    }
    function spec(mode) {
      var red = mode === 'work' ? redSet() : {}, out = [], changed = false;
      var slotOf = function (i) { return sep ? 2 * i : i; };
      CH.forEach(function (c, i) {
        var slot = { dur: dur };
        VO.forEach(function (v) {
          var n, col;
          if (given(i, v)) { n = CH[i][v]; col = null; }
          else { n = mode === 'answer' ? (ANS[i] && ANS[i][v]) || null : notes[i][v] || null; col = mode === 'answer' ? 'green' : 'blue'; }
          if (!n) { slot[v] = null; return; }
          if (red[i + '|' + v]) col = 'red';
          slot[v] = col ? { k: n, hl: col } : n;
        });
        if (c.key && c.key !== key) { slot.rn2 = c.rn; if (!changed || (i && CH[i - 1].key !== c.key)) slot.key2 = c.key; changed = true; }
        else if (c.rn) slot.rn = c.rn;
        if (mode === 'work') slot.top = sel && sel.i === i ? '▾' : ' ';   // ช่องว่างไว้เสมอ ภาพจึงไม่สูงขึ้นเมื่อเลือกช่อง
        if (sep && i) out.push({ bar: true });
        out.push(slot);
      });
      var n = { grand: true, key: key, chords: out };
      if (mode === 'work' && result && result.problems) {
        var lines = [];
        result.problems.forEach(function (p) {
          if (!PAIRLINE[p.type] || typeof p.at === 'number') return;
          (p.voices || []).forEach(function (v) { lines.push([slotOf(p.at[0]), v, slotOf(p.at[1]), v, 'red']); });
        });
        if (lines.length) n.lines = lines;
      }
      return n;
    }
    function drawWork() { M.renderStaff(staffEl, spec('work')); }
    function drawAns() { if (showAns) M.renderStaff(ansStaff, spec('answer')); }

    /* ---------- ส่วนควบคุม ---------- */
    function paintCells() {
      el.querySelectorAll('.hw-cell').forEach(function (b) {
        var i = +b.dataset.i, v = b.dataset.v, n = notes[i][v], on = !!(sel && sel.i === i && sel.v === v);
        b.textContent = H.VOICE_TH[v] + ' ' + (n ? H.show(n) : 'เติม');
        b.classList.toggle('on', on); b.classList.toggle('empty', !n);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var cur = sel ? notes[sel.i][sel.v] : null;
      $('.hw-now small').textContent = sel ? label(sel.i, sel.v) : '';
      $('.hw-now b').textContent = cur ? H.show(cur) : '–';
      el.querySelectorAll('.hw-k').forEach(function (b) {
        var k = b.dataset.k;
        b.disabled = !sel || ((k === 'b' || k === 'n' || k === '#' || k === 'del') && !cur);
        if (k === 'b' || k === 'n' || k === '#') {
          var p = cur ? parse(cur) : null, on = !!(p && p.alt === ACCV[k] && (k !== 'n' || sigAlt(kAt(sel.i), p.L) !== 0));
          b.classList.toggle('on', on);
        }
      });
    }
    function paintResult() {
      if (!result) { resEl.innerHTML = ''; return; }
      if (result.status === 'incomplete') {
        resEl.innerHTML = '<p class="hw-say ask"><b>ยังเติมไม่ครบ เหลือ ' + esc(result.missing.join(', ')) + '</b></p>';
        return;
      }
      var errs = result.problems.filter(function (p) { return p.sev === 'error'; }), warns = result.problems.filter(function (p) { return p.sev !== 'error'; });
      var head = result.status === 'pass' ? '<p class="hw-say ok"><b>ผ่าน ไม่ผิดกฎข้อใดเลย</b>' + (result.differs ? '<br>คำตอบนี้ต่างจากตัวอย่าง แต่ถูกต้องเหมือนกัน' : '') + '</p>'
        : result.status === 'warn' ? '<p class="hw-say warn"><b>ผ่าน แต่มีจุดที่ควรปรับ</b></p>'
        : '<p class="hw-say no"><b>ยังมี ' + errs.length + ' จุดที่ต้องแก้</b></p>';
      var list = errs.concat(warns);
      result.shown = list;
      var items = list.map(function (p, k) {
        var at = typeof p.at === 'number' ? 'คอร์ดที่ ' + (p.at + 1) : 'คอร์ดที่ ' + (p.at[0] + 1) + ' ไป ' + (p.at[1] + 1);
        var inner = '<b>' + at + '</b> ' + esc(p.th);
        var cls = 'hw-prob ' + (p.sev === 'error' ? 'err' : 'warn');
        return '<li>' + (target(p) ? '<button type="button" class="' + cls + '" data-p="' + k + '">' + inner + '</button>' : '<div class="' + cls + '">' + inner + '</div>') + '</li>';
      }).join('');
      resEl.innerHTML = head + (items ? '<ul class="hw-list">' + items + '</ul>' : '');
    }
    function target(p) {   // ช่องแรกที่นักเรียนเติมเองในแนวที่ข้อนี้พูดถึง
      var at = typeof p.at === 'number' ? [p.at] : p.at;
      for (var a = 0; a < at.length; a++) for (var j = 0; j < VO.length; j++) {
        var v = VO[j];
        if ((p.voices || []).indexOf(v) >= 0 && isCell(at[a], v) && notes[at[a]][v]) return { i: at[a], v: v };
      }
      return null;
    }
    function paint() { drawWork(); paintCells(); paintResult(); }
    function edited() { result = null; paint(); }

    /* ---------- การกระทำ ---------- */
    function select(i, v) {
      if (i == null) sel = null;
      else if (isCell(i, v)) sel = { i: i, v: v };
      else return false;
      paint(); return true;
    }
    function startNote(i, v) {
      var prev = i > 0 ? noteAt(i - 1, v) : null;
      return prev || inScale(DEF[v], kAt(i));
    }
    function step(dir) {
      if (!sel) return null;
      var i = sel.i, v = sel.v, cur = notes[i][v], next;
      if (!cur) next = startNote(i, v);
      else {
        var p = parse(cur), lo = H.dia(H.RANGE[v][0]) - 3, hi = H.dia(H.RANGE[v][1]) + 3, d = p.dia + (dir > 0 ? 1 : -1);
        if (d < lo || d > hi) return cur;      // ไม่เกิน 3 ขั้นนอกช่วงเสียงของแนว
        next = fromDia(d, kAt(i));
      }
      notes[i][v] = next; edited(); tone(next); return next;
    }
    function setAcc(a) {
      if (!sel) return null;
      var i = sel.i, v = sel.v, cur = notes[i][v];
      if (!cur || ACCV[a] === undefined) return cur || null;
      var p = parse(cur), want = ACCV[a];
      var next = mk(p.L, p.alt === want ? sigAlt(kAt(i), p.L) : want, p.oct);
      notes[i][v] = next; edited(); tone(next); return next;
    }
    function del() { if (!sel || !notes[sel.i][sel.v]) return; delete notes[sel.i][sel.v]; edited(); }
    function set(i, v, n) {
      if (!isCell(i, v)) return false;
      if (n == null || n === '') delete notes[i][v];
      else { if (!parse(n)) return false; notes[i][v] = String(n); }
      edited(); return true;
    }
    function clear() {
      notes = CH.map(function () { return {}; }); result = null;
      sel = cells.length ? { i: cells[0].i, v: cells[0].v } : null;
      paint();
    }
    function check() {
      var missing = cells.filter(function (c) { return !notes[c.i][c.v]; }).map(function (c) { return label(c.i, c.v); });
      if (missing.length) { result = { status: 'incomplete', problems: [], missing: missing }; paint(); return out(); }
      var full = CH.map(function (c, i) {
        var o = { s: noteAt(i, 's'), a: noteAt(i, 'a'), t: noteAt(i, 't'), b: noteAt(i, 'b') };
        if (c.rn) o.rn = c.rn;
        if (c.key) o.key = c.key;
        return o;
      });
      var probs;
      if (sep) {
        probs = [];
        full.forEach(function (c, i) { H.checkChord(kAt(i), c).forEach(function (p) { probs.push(Object.assign({}, p, { at: i })); }); });
      } else probs = H.check({ key: key, chords: full });
      var nErr = probs.filter(function (p) { return p.sev === 'error'; }).length;
      var status = nErr ? 'fail' : probs.length ? 'warn' : 'pass';
      var differs = ANS.length > 0 && cells.some(function (c) { return (ANS[c.i] || {})[c.v] !== notes[c.i][c.v]; });
      result = { status: status, problems: probs, missing: [], differs: differs };
      if (status !== 'fail') { markDone(cfg.id); doneEl.hidden = false; }
      paint(); tellTeach(el); return out();
    }
    function out() { return result ? { status: result.status, problems: result.problems, missing: result.missing } : null; }
    function showAnswer(on) {
      showAns = !!on; ansEl.hidden = !showAns;
      var b = el.querySelector('[data-a="ans"]'); if (b) b.textContent = showAns ? 'ซ่อนตัวอย่าง' : 'ดูตัวอย่างคำตอบ';
      if (showAns) drawAns(); else ansStaff.innerHTML = '';
      tellTeach(el);
      return showAns;
    }
    function listen(n, st, btn) {
      if (btn.classList.contains('on')) { try { M.stop(); } catch (e) { /* */ } return; }
      var sc = M.grandScore ? M.grandScore(n) : null; if (!sc) return;
      if (W.CN_TAP && W.CN_TAP.playScore) W.CN_TAP.playScore(sc, st, btn); else M.play(sc.ev);
    }

    /* ---------- การกด ---------- */
    el.addEventListener('click', function (e) {
      ACTIVE = el;
      var t = e.target.closest ? e.target.closest('button') : null; if (!t || !el.contains(t) || t.disabled) return;
      if (t.classList.contains('hw-cell')) { select(+t.dataset.i, t.dataset.v); return; }
      var k = t.dataset.k;
      if (k) { if (k === 'up') step(1); else if (k === 'down') step(-1); else if (k === 'del') del(); else setAcc(k); return; }
      if (t.dataset.p != null && result && result.shown) { var tg = target(result.shown[+t.dataset.p]); if (tg) { select(tg.i, tg.v); var cb = el.querySelector('.hw-cell[data-i="' + tg.i + '"][data-v="' + tg.v + '"]'); if (cb) cb.focus(); } return; }
      var a = t.dataset.a;
      if (a === 'check') check();
      else if (a === 'play') listen(spec('work'), staffEl, t);
      else if (a === 'play-ans') listen(spec('answer'), ansStaff, t);
      else if (a === 'reset') clear();
      else if (a === 'ans') showAnswer(!showAns);
      else if (a === 'hint') { hintOn = !hintOn; var hp = $('.hw-hint'); if (hp) hp.hidden = !hintOn; t.setAttribute('aria-expanded', hintOn ? 'true' : 'false'); }
    });
    el.addEventListener('focusin', function () { ACTIVE = el; });

    var api = {
      cfg: cfg,
      state: function () { return { notes: JSON.parse(JSON.stringify(notes)), sel: sel ? { i: sel.i, v: sel.v } : null, result: out(), answerShown: showAns, cells: cells.map(function (c) { return { i: c.i, v: c.v }; }) }; },
      select: select, step: step, setAcc: setAcc, set: set, clear: clear, check: check, showAnswer: showAnswer, del: del,
      keyStep: function (dir) { return step(dir); }, hasSel: function () { return !!sel; }
    };
    sel = cells.length ? { i: cells[0].i, v: cells[0].v } : null;   // เลือกช่องแรกไว้ให้ ปุ่ม ▲ ▼ ใช้ได้ทันที
    paint();
    return api;
  }

  /* หน้าสอนของครู (js/teach.js) วัดความสูงของสไลด์ตอนที่กล่องนี้ยังว่าง แล้วขยายตัวหนังสือจนเต็มการ์ด พอกล่องวาดเสร็จจึงล้นการ์ด
     หน้าสอนจัดขนาดใหม่ทุกครั้งที่หน้าต่างเปลี่ยนขนาด จึงบอกด้วยเหตุการณ์ resize หนึ่งครั้งหลังกล่องเปลี่ยนความสูง (การจัดขนาดไม่วาดสไลด์ใหม่ จึงไม่วนซ้ำ) */
  var RZ = null;
  function tellTeach(el) {
    try {
      if (!el.closest || !el.closest('main.tc')) return;
      clearTimeout(RZ);
      RZ = setTimeout(function () { try { W.dispatchEvent(new Event('resize')); } catch (e) { /* เบราว์เซอร์เก่ามาก */ } }, 60);
    } catch (e) { /* */ }
  }
  /* ---------- ติดตั้ง ---------- */
  function mount(el) {
    el.setAttribute('data-on', '1');
    var cfg;
    try { cfg = JSON.parse(el.getAttribute('data-hm')); } catch (e) { el.hidden = true; return; }
    if (!cfg || !Array.isArray(cfg.chords) || !cfg.chords.length || !W.Harmony || !W.Vex || !MU() || !MU().renderStaff) { el.hidden = true; return; }
    try { el._hw = Box(el, cfg); tellTeach(el); } catch (e) { try { console.warn('harmony-write:', (e && e.message) || e); } catch (e2) { /* */ } el.hidden = true; el.innerHTML = ''; }
  }
  var busy = false;
  /** rootEl (ไม่บังคับ) = กล่องที่อยู่นอก #app เช่นหน้าพิมพ์ของหน้าสอน · MutationObserver ส่งรายการเปลี่ยนแปลงมาเป็นอาร์กิวเมนต์แรก ซึ่งไม่ใช่ element จึงไม่ถูกใช้เป็น root */
  /** opt.print = กล่องนี้จะถูกพิมพ์ (ใบงานให้เติมด้วยดินสอ): ไม่เลือกช่องไหน และเอาปุ่มกับส่วนเฉลยออกจากหน้า เหลือชื่อ โจทย์ และบรรทัดคู่ที่มีโน้ตที่ให้มา */
  function mountAll(rootEl, opt) {
    if (busy || typeof document === 'undefined' || !document.querySelectorAll) return;
    busy = true;
    try {
      var root = rootEl && rootEl.nodeType === 1 && rootEl.querySelectorAll ? rootEl : (document.getElementById('app') || document);
      var list = root.querySelectorAll('.hm-write[data-hm]:not([data-on])'), print = !!(rootEl && rootEl.nodeType === 1 && opt && opt.print === true);
      for (var i = 0; i < list.length; i++) {
        mount(list[i]);
        if (print && list[i]._hw) {
          try { list[i]._hw.select(null); } catch (e) { /* */ }
          var gone = list[i].querySelectorAll('.hw-cells, .hw-ctl, .hw-acts, .hw-hint, .hw-res, .hw-ans, .hw-done');
          for (var k = 0; k < gone.length; k++) if (gone[k].parentNode) gone[k].parentNode.removeChild(gone[k]);
          list[i].classList.add('hw-print');
        }
      }
    } finally { busy = false; }
  }
  function watch() {
    var app = document.getElementById('app');
    if (W.MutationObserver && app) new MutationObserver(mountAll).observe(app, { childList: true, subtree: true });
    mountAll();
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    if (document.getElementById && document.getElementById('app')) watch();
    else document.addEventListener('DOMContentLoaded', watch);

    // กดที่อื่นนอกกล่องแล้ว แป้นลูกศรต้องกลับไปเลื่อนหน้าเว็บตามปกติ (Safari ไม่ย้ายโฟกัสไปที่ปุ่มเมื่อกด จึงดูจากการกดครั้งล่าสุดแทนโฟกัส)
    document.addEventListener('click', function (e) { if (ACTIVE && !(ACTIVE.contains && ACTIVE.contains(e.target))) ACTIVE = null; }, true);
    // แป้นพิมพ์: ลูกศรขึ้นลงเลื่อนโน้ต Delete / Backspace ลบ เมื่อมีช่องที่เลือกอยู่ในกล่องที่ใช้ล่าสุด
    document.addEventListener('keydown', function (e) {
      if (!ACTIVE || !ACTIVE.isConnected || !ACTIVE._hw || e.metaKey || e.ctrlKey || e.altKey) return;
      var tg = e.target || {};
      if (/INPUT|TEXTAREA|SELECT/.test(tg.tagName || '') || tg.isContentEditable) return;
      var ae = document.activeElement;
      if (ae && ae !== document.body && !ACTIVE.contains(ae)) return;
      var hw = ACTIVE._hw; if (!hw.hasSel()) return;
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); hw.step(e.key === 'ArrowUp' ? 1 : -1); }
      else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); hw.del(); }
    });
  }

  W.CN_HW = { mountAll: mountAll, get: function (el) { return el && el._hw ? el._hw : null; } };
})();
