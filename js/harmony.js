/* =========================================================
   harmony.js — เสียงประสาน 4 แนว (Harmony, four-part writing) 28 ธ.ค. 2569
   1) ทฤษฎี: สะกดคอร์ดจากเลขโรมัน ตัวตรวจการเดินแนว (ข้อความไทย) ตัวหาวิธีวางคอร์ด ตัวแต่งเสียงประสานอัตโนมัติ
   2) ภาพ: บรรทัดคู่ (grand staff) ผ่าน Music.renderStaff เมื่อข้อมูลภาพมี grand:true
   3) เสียง: Music.grandScore(n) ให้ปุ่มฟังใน js/tap.js
   ห้ามใช้ regex lookbehind, Array.prototype.at, structuredClone, Object.hasOwn (Safari ก่อน 16.4)
   ========================================================= */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : this;
  var LET = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  var NAT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var ACCV = { '': 0, n: 0, '#': 1, '##': 2, b: -1, bb: -2 };
  var ACCS = { '-2': 'bb', '-1': 'b', '0': '', '1': '#', '2': '##' };
  var SYM = { '': '', n: '♮', '#': '♯', '##': '𝄪', b: '♭', bb: '𝄫' };
  var VO = ['s', 'a', 't', 'b'];
  var VOICE_TH = { s: 'โซปราโน', a: 'อัลโต', t: 'เทเนอร์', b: 'เบส' };
  var RANGE = { s: ['C4', 'G5'], a: ['G3', 'D5'], t: ['C3', 'G4'], b: ['E2', 'C4'] };
  var KEYS_MAJOR = ['C', 'G', 'D', 'A', 'E', 'B', 'F', 'Bb', 'Eb', 'Ab', 'Db'];
  var KEYS_MINOR = ['Am', 'Em', 'Bm', 'F#m', 'C#m', 'Dm', 'Gm', 'Cm', 'Fm'];

  /* ---------- โน้ตและชื่อเสียง ---------- */
  var NCACHE = {};
  function parseN(s) {
    var c = NCACHE[s]; if (c) return c;
    var m = /^([A-G])(##|#|bb|b|n)?(-?\d)$/.exec(String(s));
    if (!m) throw new Error('bad note ' + s);
    var acc = m[2] === 'n' ? '' : (m[2] || '');
    c = { L: m[1], acc: acc, alt: ACCV[acc], oct: +m[3] };
    c.midi = 12 * (c.oct + 1) + NAT[c.L] + c.alt;
    c.dia = c.oct * 7 + LET.indexOf(c.L);
    c.pc = c.L + acc;
    NCACHE[s] = c; return c;
  }
  var midi = function (n) { return parseN(n).midi; };
  var pc = function (n) { return parseN(n).pc; };
  var dia = function (n) { return parseN(n).dia; };
  function show(x) {
    var m = /^([A-G])(##|#|bb|b|n)?(-?\d)?$/.exec(String(x));
    if (!m) return String(x).replace(/##/g, '𝄪').replace(/#/g, '♯').replace(/([A-G])bb/g, '$1𝄫').replace(/([A-G])b/g, '$1♭');
    return m[1] + SYM[m[2] || ''] + (m[3] || '');
  }
  function pcParse(p) {
    var m = /^([A-G])(##|#|bb|b)?$/.exec(p);
    if (!m) throw new Error('bad pc ' + p);
    return { L: m[1], alt: ACCV[m[2] || ''] };
  }
  function mkPc(L, alt) { if (alt < -2 || alt > 2) throw new Error('rn: accidental out of range on ' + L); return L + ACCS[alt]; }
  var mod12 = function (x) { return ((x % 12) + 12) % 12; };
  function pcSemis(p) { var q = pcParse(p); return mod12(NAT[q.L] + q.alt); }
  function spellPc(L, semis) { var a = mod12(semis - NAT[L]); if (a > 6) a -= 12; return mkPc(L, a); }
  function upLetter(L, n) { return LET[(LET.indexOf(L) + n) % 7]; }
  function pcAbove(root, steps, semis) { return spellPc(upLetter(root.charAt(0), steps), pcSemis(root) + semis); }
  function alterPc(p, d) { var q = pcParse(p); return mkPc(q.L, q.alt + d); }

  /* ---------- ขั้นคู่ ---------- */
  var BASE = [0, 2, 4, 5, 7, 9, 11];
  function interval(lo, hi) {
    var a = parseN(lo), b = parseN(hi);
    var steps = b.dia - a.dia, semis = b.midi - a.midi;
    var num = Math.abs(steps) + 1;
    var simple = num === 1 ? 1 : ((num - 1) % 7 === 0 ? 8 : ((num - 1) % 7) + 1);
    var d = steps === 0 ? Math.abs(semis) : (steps > 0 ? semis : -semis);
    var base = 12 * Math.floor((num - 1) / 7) + BASE[(num - 1) % 7];
    var diff = d - base;
    var perfect = simple === 1 || simple === 4 || simple === 5 || simple === 8;
    var quality = perfect ? ({ '0': 'P', '1': 'A', '-1': 'd' })[diff] : ({ '0': 'M', '-1': 'm', '1': 'A', '-2': 'd' })[diff];
    quality = quality || 'x';
    return { semis: semis, steps: steps, num: num, simple: simple, quality: quality, name: quality + num };
  }

  /* ---------- กุญแจเสียง ---------- */
  var KI = {};
  function keyInfo(key) {
    if (KI[key]) return KI[key];
    if (KEYS_MAJOR.indexOf(key) < 0 && KEYS_MINOR.indexOf(key) < 0) throw new Error('key: unsupported ' + key);
    var minor = /m$/.test(key), tonic = minor ? key.slice(0, -1) : key;
    var steps = minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11];
    var scale = steps.map(function (s, i) { return pcAbove(tonic, i, s); });
    var sig = {};
    scale.forEach(function (p) { if (p.length > 1) sig[p.charAt(0)] = p.slice(1); });
    var disp = show(tonic);
    var info = { key: key, tonic: tonic, mode: minor ? 'minor' : 'major', scale: scale, lt: pcAbove(tonic, 6, 11),
      label: (minor ? disp.charAt(0).toLowerCase() + disp.slice(1) : disp) + ':', th: disp + (minor ? ' minor' : ' major'), sig: sig };
    KI[key] = info; return info;
  }
  function degreePc(key, degree, alter) {
    var p = keyInfo(key).scale[degree - 1];
    if (!p) throw new Error('degree ' + degree);
    return alter ? alterPc(p, alter) : p;
  }

  /* ---------- เลขโรมัน ---------- */
  var ROM = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7 };
  var RN_RE = /^([b#]?)(VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i)([°oø%+]?)(64|65|43|42|6|7)?(?:\/([b#]?)(VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i))?$/;
  var SPECIAL = { N6: 'N', 'It+6': 'It', 'Fr+6': 'Fr', 'Ger+6': 'Ger' };
  function parseRn(rn) {
    var s = String(rn == null ? '' : rn).trim();
    if (SPECIAL[s]) return { special: SPECIAL[s], acc: '', num: SPECIAL[s], qual: '', fig: s === 'N6' ? '6' : '+6', figs: [s === 'N6' ? '6' : '+6'], ofAcc: '', ofNum: '', of: null };
    var m = RN_RE.exec(s);
    if (!m) return null;
    var q = m[3] === 'o' ? '°' : m[3] === '%' ? 'ø' : m[3];
    var fig = m[4] || '';
    return { special: null, acc: m[1], num: m[2], qual: q, fig: fig, figs: fig ? (fig.length === 2 ? [fig.charAt(0), fig.charAt(1)] : [fig]) : [],
      ofAcc: m[5] || '', ofNum: m[6] || '', of: m[6] ? (m[5] || '') + m[6] : null };
  }
  function rootOf(ki, acc, num, qual) {
    var deg = ROM[num.toUpperCase()];
    var p = ki.scale[deg - 1];
    if (ki.mode === 'minor' && deg === 7 && num === num.toLowerCase() && (qual === '°' || qual === 'ø')) p = ki.lt;
    if (acc) p = alterPc(p, acc === '#' ? 1 : -1);
    return { pc: p, deg: deg };
  }
  var TRI = { maj: [4, 7], min: [3, 7], dim: [3, 6], aug: [4, 8] };
  var SEVQ = { 'maj11': 'maj7', 'maj10': 'dom7', 'min10': 'min7', 'dim10': 'hdim7', 'dim9': 'dim7' };
  var SEVI = { dom7: 10, maj7: 11, min7: 10, hdim7: 10, dim7: 9 };
  var SEVF = ['7', '65', '43', '42'], TRIF = ['', '6', '64'];
  var CCACHE = {};
  function chord(key, rn) {
    var ck = key + '|' + rn;
    if (CCACHE[ck]) return CCACHE[ck];
    var ki = keyInfo(key);
    var p = parseRn(rn);
    if (!p) throw new Error('rn: cannot read ' + rn);
    var out;
    if (p.special) out = special(ki, key, rn, p);
    else {
      var upper = p.num === p.num.toUpperCase(), q = p.qual;
      if (upper && (q === '°' || q === 'ø')) throw new Error('rn: ' + q + ' needs a lowercase numeral in ' + rn);
      if (!upper && q === '+') throw new Error('rn: + needs an uppercase numeral in ' + rn);
      var sev = SEVF.indexOf(p.fig) >= 0;
      var inv = sev ? SEVF.indexOf(p.fig) : TRIF.indexOf(p.fig);
      var triQ = upper ? (q === '+' ? 'aug' : 'maj') : (q ? 'dim' : 'min');
      var root, degree, of = null, targetRoot = null, tonic = ki.tonic;
      var isV = p.num === 'V' && q !== '°' && q !== 'ø';
      var isVii = p.num === 'vii' && (q === '°' || q === 'ø');
      if (p.ofNum) {
        if (p.acc || !(isV && q === '') && !isVii) throw new Error('rn: only V and vii° can be applied chords: ' + rn);
        targetRoot = rootOf(ki, p.ofAcc, p.ofNum, '').pc;
        root = isV ? pcAbove(targetRoot, 4, 7) : pcAbove(targetRoot, 6, 11);
        degree = isV ? 5 : 7; of = p.of; tonic = targetRoot;
      } else {
        var r = rootOf(ki, p.acc, p.num, q); root = r.pc; degree = r.deg;
      }
      var quality = triQ, seventh = null;
      if (sev) {
        if (q === '+') throw new Error('rn: augmented seventh chords are not supported: ' + rn);
        if (q === '°') quality = 'dim7';
        else if (q === 'ø') quality = 'hdim7';
        else if (p.num === 'V') quality = 'dom7';
        else {
          var L7 = upLetter(root.charAt(0), 6), s7 = null;
          ki.scale.forEach(function (x) { if (x.charAt(0) === L7) s7 = x; });
          quality = SEVQ[triQ + mod12(pcSemis(s7) - pcSemis(root))];
          if (!quality) throw new Error('rn: unsupported seventh chord ' + rn);
        }
        if (quality === 'dim7' || quality === 'hdim7') triQ = 'dim';
        seventh = pcAbove(root, 6, SEVI[quality]);
      }
      var third = pcAbove(root, 2, TRI[triQ][0]), fifth = pcAbove(root, 4, TRI[triQ][1]);
      var tones = [root, third, fifth]; if (seventh) tones.push(seventh);
      var dominant = !p.acc && (isV || isVii);
      out = { key: key, rn: rn, root: root, quality: quality, tones: tones, third: third, fifth: fifth, seventh: seventh,
        inv: inv, bass: tones[inv], isSeventh: sev,
        lt: dominant ? (isV ? third : root) : null, ltTarget: dominant ? tonic : null,
        down: seventh ? [seventh] : [], dominant: dominant, of: of, targetRoot: targetRoot, degree: degree,
        fig: p.fig, figs: p.figs, parts: { acc: p.acc, num: p.num, qual: q, figs: p.figs, of: of } };
    }
    CCACHE[ck] = out; return out;
  }
  function special(ki, key, rn, p) {
    var base = { key: key, rn: rn, inv: 0, isSeventh: false, dominant: false, of: null, targetRoot: null, degree: null,
      fig: p.fig, figs: p.figs, parts: { acc: '', num: p.num, qual: '', figs: p.figs, of: null } };
    if (p.special === 'N') {
      var r = degreePc(key, 2, -1), t3 = pcAbove(r, 2, 4), t5 = pcAbove(r, 4, 7);
      return Object.assign(base, { root: r, quality: 'maj', tones: [r, t3, t5], third: t3, fifth: t5, seventh: null, inv: 1, bass: t3, lt: null, ltTarget: null, down: [] });
    }
    var minor = ki.mode === 'minor';
    var b6 = degreePc(key, 6, minor ? 0 : -1), one = ki.tonic, s4 = degreePc(key, 4, 1);
    var tones = p.special === 'It' ? [b6, one, s4] : p.special === 'Fr' ? [b6, one, degreePc(key, 2), s4] : [b6, one, degreePc(key, 3, minor ? 0 : -1), s4];
    return Object.assign(base, { root: b6, quality: p.special + '6', tones: tones, third: null, fifth: null, seventh: null, bass: b6,
      lt: s4, ltTarget: degreePc(key, 5), down: [b6] });
  }
  var isAug = function (ch) { return ch.quality === 'It6' || ch.quality === 'Fr6' || ch.quality === 'Ger6'; };

  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺' };
  var SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉', '+': '₊' };
  var mapCh = function (s, t) { return String(s).split('').map(function (c) { return t[c] || c; }).join(''); };
  var accSym = function (a) { return a === 'b' ? '♭' : a === '#' ? '♯' : ''; };
  var ofDisp = function (of) { return of ? accSym(of.charAt(0) === 'b' || of.charAt(0) === '#' ? of.charAt(0) : '') + of.replace(/^[b#]/, '') : ''; };
  function rnText(rn) {
    var p = parseRn(rn);
    if (!p) return String(rn == null ? '' : rn).replace(/o/g, '°').replace(/%/g, 'ø');
    var f = p.figs.length === 1 ? mapCh(p.figs[0], SUP) : p.figs.length === 2 ? mapCh(p.figs[0], SUP) + mapCh(p.figs[1], SUB) : '';
    return accSym(p.acc) + p.num + p.qual + f + (p.of ? '/' + ofDisp(p.of) : '');
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function rnHTML(rn) {
    var p = parseRn(rn);
    if (!p) return '<span class="rn">' + esc(rnText(rn)) + '</span>';
    var f = p.figs.length === 2 ? '<span class="fb"><sup>' + esc(p.figs[0]) + '</sup><sub>' + esc(p.figs[1]) + '</sub></span>'
      : p.figs.length === 1 ? '<span class="fb one"><sup>' + esc(p.figs[0]) + '</sup></span>' : '';
    return '<span class="rn">' + esc(accSym(p.acc) + p.num + p.qual) + f + (p.of ? '/' + esc(ofDisp(p.of)) : '') + '</span>';
  }
  function figOf(ch) {
    if (!ch) return '';
    if (ch.parts && (ch.parts.num === 'N' || isAug(ch))) return '6';
    return ch.isSeventh ? ['7', '6/5', '4/3', '4/2'][ch.inv] : ['', '6', '6/4'][ch.inv];
  }
  function spell(key, rn) { return chord(key, rn).tones.map(show).join(' '); }

  /* =========================================================
     ตัวตรวจ (checker)
     ========================================================= */
  var RULES = {};
  [['range', 'ช่วงเสียง', 'error'], ['crossing', 'แนวไขว้', 'error'], ['spacing', 'ระยะห่างของแนว', 'error'], ['notChord', 'โน้ตนอกคอร์ด', 'error'],
    ['spelling', 'การสะกดโน้ต', 'error'], ['bass', 'โน้ตเบส', 'error'], ['noRoot', 'ไม่มีโน้ตราก', 'error'], ['noThird', 'ไม่มีโน้ตตัวที่ 3', 'error'],
    ['noSeventh', 'ไม่มีโน้ตตัวที่ 7', 'error'], ['incomplete', 'คอร์ดไม่ครบ', 'error'], ['dblLT', 'ซ้ำลีดดิงโน้ต', 'error'], ['dbl7', 'ซ้ำโน้ตที่ต้องคลี่คลาย', 'error'],
    ['dbl64', 'การซ้ำโน้ตในคอร์ด 6/4', 'warn'], ['dblThird', 'ซ้ำโน้ตตัวที่ 3', 'warn'], ['dblDim', 'การซ้ำโน้ตในคอร์ดดิมินิชท์', 'warn'], ['dblN6', 'การซ้ำโน้ตในคอร์ด N6', 'warn'],
    ['par5', 'คู่ 5 ขนาน', 'error'], ['par8', 'คู่ 8 ขนาน', 'error'], ['contra5', 'คู่ 5 ติดกันแบบสวนทาง', 'error'], ['contra8', 'คู่ 8 ติดกันแบบสวนทาง', 'error'],
    ['direct5', 'คู่ 5 แฝง', 'error'], ['direct8', 'คู่ 8 แฝง', 'error'], ['unequal5', 'คู่ 5 ไม่เท่ากัน', 'warn'], ['overlap', 'แนวเหลื่อม', 'warn'],
    ['leap', 'กระโดดกว้างเกิน', 'error'], ['aug2', 'คู่ 2 ออกเมนเต็ด', 'error'], ['tritone', 'กระโดดคู่ 4 ออกเมนเต็ด', 'warn'], ['lt', 'ลีดดิงโน้ตไม่คลี่คลาย', 'error'],
    ['ltInner', 'ลีดดิงโน้ตในแนวใน', 'warn'], ['seventh', 'โน้ตตัวที่ 7 ไม่คลี่คลาย', 'error'], ['crossRel', 'เสียงขัดข้ามแนว', 'warn'], ['n6Up', 'ขั้นที่ 2 ที่ลดลงเดินขึ้น', 'warn'], ['cad64', 'การคลี่คลายเคเดนเชียล 6/4', 'warn']
  ].forEach(function (r) { RULES[r[0]] = { th: r[1], sev: r[2] }; });
  var VT = VOICE_TH;

  // E = { fast, err, warn, out } · fast: นับอย่างเดียว ไม่สร้างข้อความ (ใช้ในตัวแต่งเสียงประสาน)
  function emit(E, type, at, voices, msg) {
    var sev = RULES[type].sev;
    if (sev === 'error') E.err++; else E.warn++;
    if (!E.fast) E.out.push({ type: type, sev: sev, at: at, voices: voices, th: typeof msg === 'function' ? msg() : msg });
  }
  function noteOf(x) { return x && typeof x === 'object' ? x.k : x; }
  function prep(c, key) {
    var k = c.key || key, ch = null;
    if (c.rn) { try { ch = chord(k, c.rn); } catch (e) { ch = null; } } // เลขโรมันที่อ่านไม่ได้: ตรวจเหมือนคอร์ดที่ไม่มีชื่อ
    var v = {};
    VO.forEach(function (x) { var n = noteOf(c[x]); if (n) { var q = parseN(n); v[x] = { n: n, m: q.midi, d: q.dia, pc: q.pc }; } });
    return { c: c, key: k, ch: ch, v: v };
  }
  var RMID = {}; VO.forEach(function (x) { RMID[x] = [midi(RANGE[x][0]), midi(RANGE[x][1])]; });
  function respell(m, p) { for (var o = Math.floor(m / 12) - 3; o <= Math.floor(m / 12) + 1; o++) { var n = p + o; try { if (midi(n) === m) return n; } catch (e) {} } return p; }

  function chordRules(P, prev, at, E) {
    var V = P.v, ch = P.ch;
    var present = VO.filter(function (x) { return V[x]; });
    present.forEach(function (x) {
      var r = RANGE[x];
      if (V[x].m < RMID[x][0] || V[x].m > RMID[x][1]) emit(E, 'range', at, [x], function () { return 'แนว' + VT[x] + ' โน้ต ' + show(V[x].n) + ' อยู่นอกช่วงเสียง ช่วงของแนวนี้คือ ' + show(r[0]) + ' ถึง ' + show(r[1]); });
    });
    for (var i = 0; i < present.length - 1; i++) (function (u, l) {
      if (V[u].m < V[l].m) emit(E, 'crossing', at, [u, l], function () { return 'แนว' + VT[u] + 'อยู่ต่ำกว่าแนว' + VT[l] + ' แนวเสียงไขว้กัน'; });
    })(present[i], present[i + 1]);
    [['s', 'a'], ['a', 't']].forEach(function (pr) {
      var u = pr[0], l = pr[1];
      if (V[u] && V[l] && V[u].m - V[l].m > 12) emit(E, 'spacing', at, [u, l], function () { return 'แนว' + VT[u] + 'กับแนว' + VT[l] + 'ห่างกันเกิน 1 ออกเทฟ'; });
    });
    if (!ch) return;
    var name = rnText(P.c.rn), tones = ch.tones;
    var as = {}; // โน้ตที่สะกดผิดแต่เสียงตรงกับโน้ตของคอร์ด นับเป็นโน้ตตัวนั้นในข้อถัดไป (แจ้งเรื่องการสะกดข้อเดียวพอ ไม่แจ้งซ้ำว่าคอร์ดขาดโน้ต)
    present.forEach(function (x) {
      var p = V[x].pc; as[x] = p;
      if (tones.indexOf(p) >= 0) return;
      var same = tones.filter(function (t) { return pcSemis(t) === mod12(V[x].m); });
      if (same.length) { as[x] = same[0]; emit(E, 'spelling', at, [x], function () { return show(V[x].n) + ' ในแนว' + VT[x] + 'สะกดผิด คอร์ด ' + name + ' ต้องเขียนเป็น ' + show(respell(V[x].m, same[0])); }); }
      else emit(E, 'notChord', at, [x], function () { return show(V[x].n) + ' ในแนว' + VT[x] + 'ไม่ใช่โน้ตของคอร์ด ' + name + ' คอร์ดนี้มีโน้ต ' + tones.map(show).join(' '); });
    });
    if (V.b && as.b !== ch.bass) emit(E, 'bass', at, ['b'], function () { return 'คอร์ด ' + name + ' ต้องมี ' + show(ch.bass) + ' อยู่ในแนวเบส'; });
    var cnt = {}, who = {};
    present.forEach(function (x) { var p = as[x]; cnt[p] = (cnt[p] || 0) + 1; (who[p] = who[p] || []).push(x); });
    var full = present.length === 4, aug = isAug(ch);
    if (full) {
      if (aug) {
        var miss = tones.filter(function (t) { return !cnt[t]; });
        if (miss.length) emit(E, 'incomplete', at, [], function () { return 'คอร์ดนี้ขาดโน้ตตัวที่ 5 (' + show(miss[0]) + ') ละได้เฉพาะคอร์ดในรูปพื้นต้นที่ซ้ำโน้ตรากแทน'; });
      } else {
        if (!cnt[ch.root]) emit(E, 'noRoot', at, [], function () { return 'คอร์ดนี้ไม่มีโน้ตราก ' + show(ch.root); });
        if (!cnt[ch.third]) emit(E, 'noThird', at, [], function () { return 'คอร์ดนี้ไม่มีโน้ตตัวที่ 3 (' + show(ch.third) + ') จึงบอกไม่ได้ว่าเป็นเมเจอร์หรือไมเนอร์'; });
        if (ch.isSeventh && !cnt[ch.seventh]) emit(E, 'noSeventh', at, [], function () { return 'คอร์ดนี้เป็นคอร์ดเซเวนท์ แต่ไม่มีโน้ตตัวที่ 7 (' + show(ch.seventh) + ')'; });
        if (!cnt[ch.fifth] && !allowedIncomplete(ch, cnt)) emit(E, 'incomplete', at, [], function () { return 'คอร์ดนี้ขาดโน้ตตัวที่ 5 (' + show(ch.fifth) + ') ละได้เฉพาะคอร์ดในรูปพื้นต้นที่ซ้ำโน้ตรากแทน'; });
      }
    }
    if (ch.lt && cnt[ch.lt] >= 2) emit(E, 'dblLT', at, who[ch.lt], function () { return 'ซ้ำลีดดิงโน้ต (' + show(ch.lt) + ') ไม่ได้ เพราะทั้งสองแนวต้องคลี่คลายขึ้นไปหา ' + show(ch.ltTarget) + ' พร้อมกัน จะเกิดคู่ 8 ขนาน'; });
    ch.down.forEach(function (d) {
      if (cnt[d] >= 2 && d !== ch.lt) emit(E, 'dbl7', at, who[d], function () { return 'ซ้ำโน้ต ' + show(d) + ' ไม่ได้ เพราะเป็นโน้ตที่ต้องคลี่คลายลง ถ้าซ้ำจะเกิดคู่ 8 ขนาน'; });
    });
    if (!full || aug) return;
    var triad = !ch.isSeventh;
    if (triad && ch.inv === 2 && cnt[ch.bass] < 2) emit(E, 'dbl64', at, ['b'], function () { return 'คอร์ดพลิกกลับครั้งที่ 2 นิยมซ้ำโน้ตเบส (' + show(ch.bass) + ')'; });
    if (ch.parts.num === 'N' && cnt[ch.bass] < 2) emit(E, 'dblN6', at, ['b'], function () { return 'คอร์ด N6 นิยมซ้ำโน้ตเบส (' + show(ch.bass) + ') ไม่ซ้ำขั้นที่ 2 ที่ลดลง เพราะโน้ตนั้นต้องเดินลง'; });
    if (triad && ch.quality === 'maj' && ch.inv === 0 && cnt[ch.third] >= 2 && ch.third !== ch.lt) {
      var excused = (ch.parts.num === 'vi' || ch.parts.num === 'VI') && !ch.of && prev && prev.ch && prev.ch.dominant && prev.key === P.key;
      if (!excused) emit(E, 'dblThird', at, who[ch.third], function () { return 'ซ้ำโน้ตตัวที่ 3 ของคอร์ดเมเจอร์ (' + show(ch.third) + ') ทำได้แต่ไม่นิยม ลองซ้ำโน้ตรากแทน'; });
    }
    if (triad && ch.quality === 'dim') {
      var bad = tones.filter(function (t) { return t !== ch.third && cnt[t] >= 2; });
      if (bad.length) emit(E, 'dblDim', at, who[bad[0]], function () { return 'คอร์ดดิมินิชท์นิยมซ้ำโน้ตตัวที่ 3 (' + show(ch.third) + ')'; });
    }
  }
  function allowedIncomplete(ch, cnt) {
    if (ch.inv !== 0 || cnt[ch.fifth]) return false;
    if (!ch.isSeventh) return cnt[ch.root] === 3 && cnt[ch.third] === 1;
    return cnt[ch.root] === 2 && cnt[ch.third] === 1 && cnt[ch.seventh] === 1;
  }

  var PAIRS = [['s', 'a'], ['s', 't'], ['s', 'b'], ['a', 't'], ['a', 'b'], ['t', 'b']];
  function v43ToI6(c1, c2) {
    if (c1.parts.num !== 'V' || c1.fig !== '43' || c2.fig !== '6' || c2.of) return false;
    if (!c1.of) return c2.parts.num === 'I' || c2.parts.num === 'i';
    return c2.parts.acc + c2.parts.num === c1.of;
  }
  function pairRules(P1, P2, at, E) {
    var A = P1.v, B = P2.v, c1 = P1.ch, c2 = P2.ch;
    // ขั้นคู่ขนาน · โน้ตที่ยืนอยู่กับที่ไม่นับเป็นการขนาน
    for (var i = 0; i < 6; i++) {
      var u = PAIRS[i][0], l = PAIRS[i][1];
      if (!A[u] || !A[l] || !B[u] || !B[l]) continue;
      var mu = B[u].m - A[u].m, ml = B[l].m - A[l].m;
      if (!mu || !ml) continue;
      var i1 = Math.abs(A[u].m - A[l].m), i2 = Math.abs(B[u].m - B[l].m), k1 = i1 % 12, k2 = i2 % 12;
      var same = (mu > 0) === (ml > 0);
      if (k1 === 7 && k2 === 7) parMsg(E, same ? 'par5' : 'contra5', at, u, l, A, B, '5');
      else if (k1 === 0 && k2 === 0) parMsg(E, same ? 'par8' : 'contra8', at, u, l, A, B, i1 === 0 && i2 === 0 ? '1' : '8');
      if (E.fast && E.err) return;
    }
    if (A.s && A.b && B.s && B.b) {
      var ms = B.s.m - A.s.m, mb = B.b.m - A.b.m;
      var sameRoot = c1 && c2 && c1.root === c2.root;
      if (ms && mb && (ms > 0) === (mb > 0) && Math.abs(B.s.d - A.s.d) >= 2 && !sameRoot) {
        var d1 = Math.abs(A.s.m - A.b.m) % 12, d2 = Math.abs(B.s.m - B.b.m) % 12;
        if (d2 === 7 && d1 !== 7) emit(E, 'direct5', at, ['s', 'b'], 'โซปราโนกระโดดเข้าหาคู่ 5 กับเบสในทิศเดียวกัน เรียกว่าคู่ 5 แฝง');
        if (d2 === 0 && d1 !== 0) emit(E, 'direct8', at, ['s', 'b'], 'โซปราโนกระโดดเข้าหาคู่ 8 กับเบสในทิศเดียวกัน เรียกว่าคู่ 8 แฝง');
      }
    }
    VO.forEach(function (x) {
      if (!A[x] || !B[x]) return;
      var dm = B[x].m - A[x].m, ad = Math.abs(dm), st = Math.abs(B[x].d - A[x].d);
      var f = function () { return show(A[x].n); }, g = function () { return show(B[x].n); };
      if (ad > 12 || ad === 10 || ad === 11) emit(E, 'leap', at, [x], function () { return 'แนว' + VT[x] + 'กระโดดกว้างเกินไป จาก ' + f() + ' ไป ' + g(); });
      if (ad === 3 && st === 1) emit(E, 'aug2', at, [x], function () { return 'แนว' + VT[x] + 'เดินเป็นคู่ 2 ออกเมนเต็ด จาก ' + f() + ' ไป ' + g() + ' ร้องยาก ให้เลี่ยง'; });
      if (ad === 6 && st === 3) emit(E, 'tritone', at, [x], function () { return 'แนว' + VT[x] + 'กระโดดคู่ 4 ออกเมนเต็ด จาก ' + f() + ' ไป ' + g() + ' ควรเลี่ยง'; });
    });
    if (E.fast && E.err) return;
    if (c1 && c2 && c1.lt) {
      var aug = isAug(c1), toward = c2.dominant && c2.ltTarget === c1.ltTarget;
      if (c1.root !== c2.root && !toward && c2.tones.indexOf(c1.ltTarget) >= 0) {
        VO.forEach(function (x) {
          if (!A[x] || !B[x] || A[x].pc !== c1.lt) return;
          var ok = B[x].m === A[x].m + 1 && B[x].pc === c1.ltTarget;
          if (ok) return;
          if (aug || x === 's' || x === 'b') {
            emit(E, 'lt', at, [x], function () { return (aug ? 'โน้ต ' : 'ลีดดิงโน้ต ') + show(A[x].n) + ' ในแนว' + VT[x] + 'ต้องคลี่คลายขึ้นครึ่งเสียงไปหา ' + show(c1.ltTarget); });
          } else {
            var dn = A[x].m - B[x].m;
            var down3 = (dn === 3 || dn === 4) && B[x].pc === c2.fifth;
            var stay = dn === 0 && c2.tones.indexOf(B[x].pc) >= 0;
            if (!down3 && !stay) emit(E, 'ltInner', at, [x], function () { return 'ลีดดิงโน้ต ' + show(A[x].n) + ' ในแนว' + VT[x] + 'ควรขึ้นไปหา ' + show(c1.ltTarget) + ' หรือลงคู่ 3 ไปหาโน้ตตัวที่ 5 ของคอร์ดถัดไป'; });
          }
        });
      }
    }
    if (c1 && c2 && c1.down.length) {
      var exc = v43ToI6(c1, c2);
      c1.down.forEach(function (dp) {
        if (c2.root === c1.root && c2.tones.indexOf(dp) >= 0) return;
        VO.forEach(function (x) {
          if (!A[x] || !B[x] || A[x].pc !== dp) return;
          var dm = B[x].m - A[x].m, ds = B[x].d - A[x].d;
          var stepDown = (dm === -1 || dm === -2) && ds === -1;
          var stay = dm === 0 && c2.tones.indexOf(B[x].pc) >= 0;
          var up = exc && (dm === 1 || dm === 2) && ds === 1;
          if (!stepDown && !stay && !up) emit(E, 'seventh', at, [x], function () { return 'โน้ต ' + show(A[x].n) + ' ในแนว' + VT[x] + 'ต้องคลี่คลายลงทีละขั้น'; });
        });
      });
    }
    // เคเดนเชียล 6/4 (I64 ไป V หรือ V7 บนเบสเดิม): คู่ 6 และคู่ 4 เหนือเบสลงทีละขั้นไปเป็นคู่ 5 และคู่ 3
    if (c1 && c2 && !c1.isSeventh && c1.inv === 2 && !c1.of && (c1.parts.num === 'I' || c1.parts.num === 'i') && c2.parts.num === 'V' && !c2.of && c2.inv === 0 && P1.key === P2.key) {
      ['s', 'a', 't'].forEach(function (x) {
        if (!A[x] || !B[x]) return;
        var four = A[x].pc === c1.root, six = A[x].pc === c1.third;
        if (!four && !six) return;
        var dm = B[x].m - A[x].m, ds = B[x].d - A[x].d;
        if ((dm === -1 || dm === -2) && ds === -1) return;
        emit(E, 'cad64', at, [x], function () { return 'ในเคเดนเชียล 6/4 โน้ต ' + show(A[x].n) + ' ในแนว' + VT[x] + 'อยู่สูงกว่าเบสเป็นคู่ ' + (four ? '4' : '6') + ' ควรลงทีละขั้นไปเป็นคู่ ' + (four ? '3' : '5') + ' ของคอร์ด V'; });
      });
    }
    // N6: ขั้นที่ 2 ที่ลดลงมีทิศลง (ไปลีดดิงโน้ตหรือโทนิก) ไม่เดินขึ้น
    if (c1 && c2 && c1.parts.num === 'N' && c2.parts.num !== 'N') {
      VO.forEach(function (x) {
        if (!A[x] || !B[x] || A[x].pc !== c1.root) return;
        if (B[x].m > A[x].m) emit(E, 'n6Up', at, [x], function () { return 'ขั้นที่ 2 ที่ลดลง (' + show(A[x].n) + ') ในแนว' + VT[x] + 'ควรเดินลงไปหาลีดดิงโน้ตหรือโทนิก ไม่เดินขึ้น'; });
      });
    }
    if (E.fast && E.err) return;
    // ไม่มีชื่อคอร์ดก็ตรวจได้
    unequal(A, B, at, E);
    overlap(A, B, at, E);
    crossRel(A, B, at, E, c1 && c1.parts.num === 'N' ? c1.root : null);
  }
  function parMsg(E, type, at, u, l, A, B, n) {
    var five = type === 'par5' || type === 'contra5';
    emit(E, type, at, [u, l], function () {
      if (type === 'contra5' || type === 'contra8') return 'แนว' + VT[u] + 'กับแนว' + VT[l] + 'เป็นคู่ ' + (five ? '5' : '8') + ' ติดกันสองครั้งแม้เดินสวนทางกัน ยังนับเป็นข้อห้าม';
      return 'แนว' + VT[u] + 'กับแนว' + VT[l] + 'เดินเป็นคู่ ' + n + ' ขนาน จาก ' + show(A[l].n) + ' กับ ' + show(A[u].n) + ' ไป ' + show(B[l].n) + ' กับ ' + show(B[u].n);
    });
  }
  function unequal(A, B, at, E) {
    ['s', 'a', 't'].forEach(function (x) {
      if (!A[x] || !A.b || !B[x] || !B.b) return;
      if (!(B[x].m > A[x].m && B.b.m > A.b.m)) return;
      var i1 = A[x].m - A.b.m, s1 = A[x].d - A.b.d, i2 = B[x].m - B.b.m;
      if (i1 > 0 && i1 % 12 === 6 && s1 % 7 === 4 && i2 > 0 && i2 % 12 === 7) emit(E, 'unequal5', at, [x, 'b'], 'คู่ 5 ดิมินิชท์ไปคู่ 5 เพอร์เฟกต์ที่มีแนวเบสร่วมด้วย ควรเลี่ยง');
    });
  }
  function overlap(A, B, at, E) {
    [['s', 'a'], ['a', 't'], ['t', 'b']].forEach(function (pr) {
      var u = pr[0], l = pr[1];
      if (!A[u] || !A[l] || !B[u] || !B[l]) return;
      var f = function (mv, ot) { return function () { return 'แนว' + VT[mv] + 'ขยับข้ามโน้ตเดิมของแนว' + VT[ot] + ' แนวเสียงเหลื่อมกัน ควรเลี่ยง'; }; };
      if (B[l].m > A[u].m) emit(E, 'overlap', at, [l, u], f(l, u));
      if (B[u].m < A[l].m) emit(E, 'overlap', at, [u, l], f(u, l));
    });
  }
  // skip: โน้ตที่ยกเว้น (ขั้นที่ 2 ที่ลดลงของ N6 ไปหา V ซึ่งมีขั้นที่ 2 ปกติอยู่ในอีกแนว เป็นเสียงขัดข้ามแนวที่ยอมรับกัน)
  function crossRel(A, B, at, E, skip) {
    var p1 = {}, p2 = {};
    VO.forEach(function (x) { if (A[x]) (p1[A[x].pc] = p1[A[x].pc] || []).push(x); if (B[x]) (p2[B[x].pc] = p2[B[x].pc] || []).push(x); });
    Object.keys(p1).forEach(function (pa) {
      Object.keys(p2).forEach(function (pb) {
        if (pa === pb || pa.charAt(0) !== pb.charAt(0) || pa === skip) return;
        var oneVoice = VO.some(function (x) { return A[x] && B[x] && A[x].pc === pa && B[x].pc === pb; });
        if (oneVoice) return;
        var v1 = p1[pa][0], v2 = p2[pb].filter(function (x) { return x !== v1; })[0];
        if (!v2) return;
        emit(E, 'crossRel', [at[0], at[1]], [v1, v2], function () { return show(A[v1].n) + ' ในแนว' + VT[v1] + 'กับ ' + show(B[v2].n) + ' ในแนว' + VT[v2] + 'เป็นเสียงขัดข้ามแนว ควรให้แนวเดียวกันเป็นคนเปลี่ยน'; });
      });
    });
  }
  function finish(out, opts) {
    opts = opts || {};
    var r = out.map(function (p, i) { return { p: p, i: i, k: typeof p.at === 'number' ? p.at : p.at[0] + 0.5 }; });
    r.sort(function (x, y) { return x.k - y.k || x.i - y.i; });
    r = r.map(function (x) { return x.p; });
    if (opts.only) r = r.filter(function (p) { return opts.only.indexOf(p.type) >= 0; });
    if (opts.noWarn) r = r.filter(function (p) { return p.sev !== 'warn'; });
    return r;
  }
  function check(prog, opts) {
    var E = { fast: false, err: 0, warn: 0, out: [] };
    var Ps = (prog.chords || []).map(function (c) { return prep(c, prog.key); });
    Ps.forEach(function (P, i) { chordRules(P, i ? Ps[i - 1] : null, i, E); });
    for (var i = 0; i < Ps.length - 1; i++) pairRules(Ps[i], Ps[i + 1], [i, i + 1], E);
    return finish(E.out, opts);
  }
  function checkChord(key, c, prev, opts) {
    var E = { fast: false, err: 0, warn: 0, out: [] };
    chordRules(prep(c, key), prev ? prep(prev, key) : null, 0, E);
    return finish(E.out, opts);
  }
  function checkPair(key, c1, c2, opts) {
    var E = { fast: false, err: 0, warn: 0, out: [] };
    pairRules(prep(c1, key), prep(c2, key), [0, 1], E);
    return finish(E.out, opts);
  }

  /* =========================================================
     วิธีวางคอร์ด (voicings) และตัวแต่งเสียงประสาน (realizer)
     ========================================================= */
  var VCACHE = {};
  function notesFor(pcs, lo, hi) {
    var out = [];
    pcs.forEach(function (p) { for (var o = 1; o <= 6; o++) { var n = p + o, m = midi(n); if (m >= lo && m <= hi) out.push(n); } });
    return out.sort(function (a, b) { return midi(a) - midi(b); });
  }
  function voicingCost(ch, v) {
    var cnt = {};
    VO.forEach(function (x) { var p = pc(v[x]); cnt[p] = (cnt[p] || 0) + 1; });
    if (!isAug(ch) && !cnt[ch.fifth]) return 3;
    if (ch.isSeventh || isAug(ch)) return 0;
    var dbl = null; Object.keys(cnt).forEach(function (p) { if (cnt[p] >= 2) dbl = p; });
    if (!dbl) return 0;
    if (ch.inv === 0) return dbl === ch.root ? 0 : dbl === ch.fifth ? 2 : 4;
    if (ch.inv === 1) return (ch.quality === 'dim' && dbl === ch.third) || dbl === pc(v.s) ? 0 : 1;
    return dbl === ch.bass ? 0 : 1;
  }
  // opts.allowIncomplete · opts.afterDominant (ภายใน: คอร์ด vi/VI หลังคอร์ดโดมินันต์ ซ้ำโน้ตตัวที่ 3 ได้)
  function voicings(key, rn, opts) {
    opts = opts || {};
    var ck = key + '|' + rn + '|' + (opts.allowIncomplete ? 1 : 0) + '|' + (opts.afterDominant ? 1 : 0);
    if (VCACHE[ck]) return VCACHE[ck];
    var ch = chord(key, rn);
    var bs = notesFor([ch.bass], RMID.b[0], RMID.b[1]);
    var ts = notesFor(ch.tones, RMID.t[0], RMID.t[1]), as = notesFor(ch.tones, RMID.a[0], RMID.a[1]), ss = notesFor(ch.tones, RMID.s[0], RMID.s[1]);
    var prevFake = opts.afterDominant ? { c: {}, key: key, ch: { dominant: true }, v: {} } : null;
    var out = [];
    bs.forEach(function (b) {
      var mb = midi(b), tmax = mb + (mb < 48 ? 24 : 19);
      ts.forEach(function (t) {
        var mt = midi(t); if (mt <= mb || mt > tmax) return;
        as.forEach(function (a) {
          var ma = midi(a); if (ma <= mt || ma - mt > 12) return;
          ss.forEach(function (s) {
            var msv = midi(s); if (msv <= ma || msv - ma > 12) return;
            var v = { s: s, a: a, t: t, b: b };
            var E = { fast: true, err: 0, warn: 0, out: null };
            var P = prep({ s: s, a: a, t: t, b: b, rn: rn }, key);
            chordRules(P, prevFake, 0, E);
            if (E.err || E.warn) return; // รูปที่ขาดโน้ตตัวที่ 5 ตามที่อนุญาตไม่ถูกนับเป็นข้อผิด จึงผ่านมาถึงตรงนี้ได้
            v.cost = voicingCost(ch, v);
            if (v.cost === 3 && !opts.allowIncomplete) return;
            v.inc = v.cost === 3;
            out.push(v);
          });
        });
      });
    });
    VCACHE[ck] = out;
    return out;
  }

  function mulberry() { return Math.random(); }
  function isTonicRoot(ch) { return ch && !ch.of && (ch.parts.num === 'I' || ch.parts.num === 'i') && ch.fig === '' ; }
  function isV7root(ch) { return ch && !ch.of && ch.parts.num === 'V' && ch.fig === '7'; }
  function realize(key, rns, opts) {
    opts = opts || {};
    var rng = opts.rng || mulberry, rand = opts.rand || 0;
    var allowInc = opts.allowIncomplete !== false;
    var cur = key, items = rns.map(function (r) {
      if (r && typeof r === 'object') { if (r.key) cur = r.key; return { rn: r.rn, key: cur }; }
      return { rn: r, key: cur };
    });
    var n = items.length; if (!n) return null;
    var chs = items.map(function (it) { return chord(it.key, it.rn); });
    var cands = [];
    for (var i = 0; i < n; i++) {
      var ch = chs[i], prevCh = i ? chs[i - 1] : null;
      var incHere = allowInc && ((i === n - 1 && isTonicRoot(ch) && prevCh && isV7root(prevCh)) || (isV7root(ch) && i < n - 1 && isTonicRoot(chs[i + 1])));
      var afterDom = !!(prevCh && prevCh.dominant && (ch.parts.num === 'vi' || ch.parts.num === 'VI') && !ch.of && items[i - 1].key === items[i].key);
      var list = voicings(items[i].key, items[i].rn, { allowIncomplete: incHere, afterDominant: afterDom });
      if (i === 0 && opts.first) list = [Object.assign({ cost: 0, inc: false }, { s: opts.first.s, a: opts.first.a, t: opts.first.t, b: opts.first.b })];
      var fs = opts.soprano && opts.soprano[i], fp = opts.sopranoPc && opts.sopranoPc[i];
      if (fs) list = list.filter(function (v) { return v.s === fs; });
      if (fp) list = list.filter(function (v) { return pc(v.s) === fp; });
      if (i === n - 1 && opts.lastSop) { var lp = degreePc(items[i].key, opts.lastSop); list = list.filter(function (v) { return pc(v.s) === lp; }); }
      if (!list.length) return null;
      cands.push(list.map(function (v) {
        var P = prep({ s: v.s, a: v.a, t: v.t, b: v.b, rn: items[i].rn }, items[i].key);
        var mb = P.v.b.m;
        return { v: v, P: P, node: v.cost + (rand ? rand * rng() * 6 : 0) + (mb < 41 || mb > 57 ? 2 : 0) };
      }));
    }
    var best = cands[0].map(function (c) { return c.node; }), back = [];
    for (i = 1; i < n; i++) {
      var nb = [], bk = [];
      cands[i].forEach(function (c2, j) {
        var bv = Infinity, bi = -1;
        cands[i - 1].forEach(function (c1, k) {
          if (best[k] === Infinity) return;
          if (c1.v.inc && c2.v.inc) return;
          var A = c1.P.v, B = c2.P.v;
          var ds = Math.abs(B.s.m - A.s.m); if (ds > 7) return;
          var da = Math.abs(B.a.m - A.a.m), dt = Math.abs(B.t.m - A.t.m), db = Math.abs(B.b.m - A.b.m);
          var mv = ds + 1.2 * (da + dt) + 0.25 * db + (da > 4 ? 3 : 0) + (dt > 4 ? 3 : 0) + (ds === 0 ? 1 : 0) + (ds >= 5 ? 3 : 0);
          var base = best[k] + mv;
          if (base >= bv) return;
          var E = { fast: true, err: 0, warn: 0, out: null };
          pairRules(c1.P, c2.P, [0, 1], E);
          if (E.err) return;
          var tot = base + 12 * E.warn;
          if (tot < bv) { bv = tot; bi = k; }
        });
        nb.push(bi < 0 ? Infinity : bv + c2.node); bk.push(bi);
      });
      best = nb; back.push(bk);
    }
    var end = -1, ev = Infinity;
    best.forEach(function (v, j) { if (v < ev) { ev = v; end = j; } });
    if (end < 0) return null;
    var path = [end];
    for (i = n - 1; i > 0; i--) path.unshift(back[i - 1][path[0]]);
    return { key: key, cost: Math.round(ev * 100) / 100, chords: path.map(function (j, i2) {
      var v = cands[i2][j].v, c = { s: v.s, a: v.a, t: v.t, b: v.b, rn: items[i2].rn };
      if (items[i2].key !== key) c.key = items[i2].key;
      return c;
    }) };
  }

  /* ---------- สำหรับโจทย์ "หาที่ผิด" ---------- */
  function pairs(key, rn1, rn2, opts) {
    opts = opts || {};
    var v1 = opts.v1;
    if (!v1) { var l1 = voicings(key, rn1, { allowIncomplete: opts.allowIncomplete }); if (!l1.length) return null; v1 = l1[Math.floor((opts.rng || Math.random)() * l1.length) % l1.length]; }
    v1 = { s: v1.s, a: v1.a, t: v1.t, b: v1.b };
    return { v1: v1, list: voicings(key, rn2, { allowIncomplete: opts.allowIncomplete }).map(function (v) {
      var v2 = { s: v.s, a: v.a, t: v.t, b: v.b };
      return { v2: v2, problems: check({ key: key, chords: [Object.assign({ rn: rn1 }, v1), Object.assign({ rn: rn2 }, v2)] }) };
    }) };
  }

  /* ---------- เครื่องหมายที่ต้องเขียนในภาพบรรทัดเดียว ---------- */
  var SHARPS = ['F', 'C', 'G', 'D', 'A', 'E', 'B'], FLATS = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];
  var KS = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, 'C#': 7, F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5, Gb: -6, Cb: -7,
    Am: 0, Em: 1, Bm: 2, 'F#m': 3, 'C#m': 4, 'G#m': 5, 'D#m': 6, 'A#m': 7, Dm: -1, Gm: -2, Cm: -3, Fm: -4, Bbm: -5, Ebm: -6, Abm: -7 };
  function sigAlt(key) {
    var k = KS[key || 'C'] || 0, o = {};
    (k > 0 ? SHARPS.slice(0, k) : FLATS.slice(0, -k)).forEach(function (L) { o[L] = k > 0 ? 1 : -1; });
    return o;
  }
  function accState(sig) {
    var st = {};
    return function (note) {
      var q = parseN(note), id = q.L + q.oct;
      var curA = st[id] !== undefined ? st[id] : (sig[q.L] || 0);
      st[id] = q.alt;
      return q.alt === curA ? '' : (q.alt === 0 ? 'n' : ACCS[q.alt]);
    };
  }
  function accsFor(key, notes) {
    var f = accState(sigAlt(key));
    return notes.map(function (x) { return Array.isArray(x) ? x.map(f) : f(x); });
  }

  /* ---------- จังหวะ คาเดนซ์ โน้ตนอกคอร์ด ---------- */
  function chOf(c, key) { if (!c || !c.rn) return null; try { return chord(c.key || key, c.rn); } catch (e) { return null; } }
  function cadence(key, prev, last) {
    var a = chOf(prev, key), b = chOf(last, key);
    if (!a || !b) return null;
    var bNum = b.parts.num, aNum = a.parts.num;
    var bTonic = !b.of && !b.isSeventh && (bNum === 'I' || bNum === 'i');
    if (bTonic && a.dominant && !a.of) {
      var aV = aNum === 'V' && a.inv === 0 && (a.fig === '' || a.fig === '7');
      var top = last.s ? pc(noteOf(last.s)) : null;
      return aV && b.inv === 0 && top === keyInfo(b.key).tonic ? 'PAC' : 'IAC';
    }
    if (!b.of && bNum === 'V' && (b.fig === '' || b.fig === '6' || b.fig === '64' || b.fig === '7')) return 'HC';
    if (bTonic && !a.of && (aNum === 'IV' || aNum === 'iv') && !a.isSeventh) return 'PC';
    if (!a.of && aNum === 'V' && a.inv === 0 && (a.fig === '' || a.fig === '7') && !b.of && (bNum === 'vi' || bNum === 'VI')) return 'DC';
    return null;
  }
  function nct(prev, x, next) {
    var s1 = dia(x) - dia(prev), s2 = dia(next) - dia(x);
    var same1 = s1 === 0 && midi(x) === midi(prev), same2 = s2 === 0 && midi(x) === midi(next);
    if (same1) return s2 === -1 ? 'SUS' : s2 === 1 ? 'RET' : null;
    if (same2) return 'ANT';
    var a1 = Math.abs(s1), a2 = Math.abs(s2);
    if (a1 === 1 && a2 === 1) return (s1 > 0) === (s2 > 0) ? 'PT' : 'NT';
    if (a1 >= 2 && a2 === 1) return 'APP';
    if (a1 === 1 && a2 >= 2) return 'ET';
    return null;
  }
  var NCT_TH = { PT: 'โน้ตผ่าน (passing tone)', NT: 'โน้ตเคียง (neighbor tone)', APP: 'อัปโปจจาตูรา (appoggiatura)', ET: 'เอสเคปโทน (escape tone)', SUS: 'โน้ตค้าง (suspension)', RET: 'รีทาร์เดชัน (retardation)', ANT: 'โน้ตล้ำ (anticipation)', PED: 'โน้ตยืน (pedal point)' };

  /* ---------- ตัวช่วยเขียนบทเรียน ---------- */
  function G(caption, spec) {
    var x = Object.assign({}, spec, { grand: true });
    return '<figure class="ex-fig"><div class="staff lesson-staff" data-n=\'' + JSON.stringify(x).replace(/'/g, '&#39;') + '\'></div><figcaption>' + caption + '</figcaption></figure>';
  }
  function fromProg(prog, extra) {
    extra = extra || {};
    var key = prog.key || 'C', changed = false;
    var spec = { grand: true, key: key, chords: prog.chords.map(function (c, i) {
      var slot = { s: c.s, a: c.a, t: c.t, b: c.b, dur: extra.dur || 'h' };
      if (c.key && c.key !== key) { slot.rn2 = c.rn; if (!changed || (i && prog.chords[i - 1].key !== c.key)) slot.key2 = c.key; changed = true; }
      else if (c.rn) slot.rn = c.rn;
      if (extra.each) extra.each(i, slot);
      return slot;
    }) };
    Object.keys(extra).forEach(function (k) { if (k !== 'each' && k !== 'dur') spec[k] = extra[k]; });
    return spec;
  }

  var H = {
    KEYS_MAJOR: KEYS_MAJOR, KEYS_MINOR: KEYS_MINOR, VOICE_TH: VOICE_TH, RANGE: RANGE, RULES: RULES, NCT_TH: NCT_TH,
    midi: midi, pc: pc, dia: dia, show: show, interval: interval, keyInfo: keyInfo, degreePc: degreePc,
    chord: chord, rnText: rnText, rnHTML: rnHTML, figOf: figOf, spell: spell, parseRn: parseRn,
    check: check, checkChord: checkChord, checkPair: checkPair, voicings: voicings, realize: realize, pairs: pairs,
    cadence: cadence, nct: nct, accsFor: accsFor, G: G, fromProg: fromProg
  };
  W.Harmony = H;

  /* =========================================================
     ภาพบรรทัดคู่ (grand staff) — ข้อมูลภาพ {grand:true, key, time, only, chords:[…], lines, keyLabel, minW, tempo}
     ========================================================= */
  var COL = { red: '#c62828', blue: '#1d4ed8', green: '#0a8a3b', grey: '#666', gray: '#666' };
  var colorOf = function (c) { return c ? (COL[c] || c) : null; };
  var QB = { w: 4, h: 2, q: 1, '8': 0.5, '16': 0.25 };
  var SLOTW = { w: 78, h: 68, q: 58, '8': 46, '16': 40 };
  var TOPD = { treble: 38, bass: 26 }, MIDD = { treble: 34, bass: 22 };
  var STAFF = { s: 'treble', a: 'treble', t: 'bass', b: 'bass' };
  var NOVEX = '(โหลดตัวแสดงโน้ตไม่สำเร็จ — ตรวจสอบอินเทอร์เน็ต)';
  var FAM_RN = "'Times New Roman', Times, 'Noto Music', serif", FAM_SANS = "'Anuphan', Arial, Helvetica, sans-serif";   // ป้ายภาษาไทยใช้ฟอนต์เดียวกับหน้าเว็บ ไม่งั้นเบราว์เซอร์เลือกฟอนต์ไทยสำรองที่ช่องไฟเพี้ยน
  var FAM_ACC = "'Noto Music', 'Apple Symbols', 'Segoe UI Symbol', 'Times New Roman', serif";
  function beatsOf(d, dots) { var b = QB[d] || 2; if (dots) b *= dots >= 2 ? 1.75 : 1.5; return b; }
  function parseSub(x, dur, dots) {
    if (x == null) return null;
    if (typeof x === 'string') {
      var m = /^([^:]+)(?::(w|h|q|8|16)(\.?))?$/.exec(x);
      if (!m) throw new Error('bad note ' + x);
      var rest = m[1] === 'r';
      return { keys: rest ? [] : [m[1]], rest: rest, d: m[2] || dur, dots: m[2] ? (m[3] ? 1 : 0) : dots };
    }
    var d0 = x.d ? String(x.d) : null, d = d0 ? d0.replace(/\.$/, '') : dur;
    var dt = d0 ? (/\.$/.test(d0) ? 1 : (x.dots || 0)) : (x.dots !== undefined ? x.dots : dots);
    var r = x.k === 'r' || !!x.rest;
    return { keys: r ? [] : [x.k], rest: r, d: d, dots: dt, lab: x.lab, hl: x.hl, tie: !!x.tie };
  }
  function parseVoice(v, dur, dots) {
    if (v == null) return [];
    if (Array.isArray(v)) return v.map(function (s) { return parseSub(s, dur, dots); }).filter(Boolean);
    return [parseSub(v, dur, dots)];
  }
  function model(n) {
    var items = [], end = null, src = (n.chords || []).filter(Boolean);
    (n.chords || []).forEach(function (c, i) {
      if (!c) return;
      if (c.bar) { items.push({ bar: c.bar, idx: i }); return; }
      var dur = String(c.dur || 'h'), dots = c.dots || 0;
      var sl = { idx: i, c: c, dur: dur, dots: dots, beats: beatsOf(dur, dots), v: {} };
      VO.forEach(function (x) { sl.v[x] = parseVoice(c[x], dur, dots); });
      if (c.rh) { sl.v.s = [{ keys: [].concat(c.rh), d: dur, dots: dots, block: true }]; sl.v.a = []; }
      if (c.lh) { sl.v.b = [{ keys: [].concat(c.lh), d: dur, dots: dots, block: true }]; sl.v.t = []; }
      var hv = c.hl === true ? VO : c.hl ? [].concat(c.hl) : [];
      VO.forEach(function (x) { if (hv.indexOf(x) >= 0) sl.v[x].forEach(function (s) { if (!s.hl) s.hl = c.hlc || 'red'; }); });
      items.push(sl);
    });
    if (items.length && items[items.length - 1].bar) end = items.pop().bar;
    var staves = n.only === 'treble' ? ['treble'] : n.only === 'bass' ? ['bass'] : ['treble', 'bass'];
    var voices = VO.filter(function (x) { return staves.indexOf(STAFF[x]) >= 0; });
    var sounding = {};
    voices.forEach(function (x) { sounding[x] = items.some(function (it) { return !it.bar && it.v[x].some(function (s) { return !s.rest; }); }); });
    // บรรทัดที่มีแนวเดียวที่มีเสียง: วาดแนวนั้นแนวเดียว ก้านโน้ตอัตโนมัติ (ถ้าใส่แนวว่างไว้ด้วย VexFlow จะบังคับก้านขึ้นลงแบบสองแนว)
    var auto = {}, keep = [];
    staves.forEach(function (st) {
      var mine = voices.filter(function (x) { return STAFF[x] === st; });
      var vs = mine.filter(function (x) { return sounding[x]; });
      if (!vs.length) vs = [mine[0]];
      vs.forEach(function (x) { auto[x] = vs.length <= 1; keep.push(x); });
    });
    voices = VO.filter(function (x) { return keep.indexOf(x) >= 0; });
    return { items: items, end: end, staves: staves, voices: voices, auto: auto, src: src };
  }
  function keySigCount(key) { return Math.abs(KS[key || 'C'] || 0); }
  function keyLabelOf(key) {
    try { return keyInfo(key).label; } catch (e) {
      var minor = /m$/.test(key), t = show(minor ? key.slice(0, -1) : key);
      return (minor ? t.charAt(0).toLowerCase() + t.slice(1) : t) + ':';
    }
  }
  // เครื่องหมายที่ต้องเขียน: แยกตามบรรทัด เริ่มจากเครื่องหมายประจำกุญแจ จำไว้จนถึงเส้นกั้นห้อง · ในช่องเดียวกันแนวบนก่อน
  function markAccidentals(M, key) {
    var sig = sigAlt(key);
    M.staves.forEach(function (st) {
      var f = accState(sig), last = {};
      var vs = M.voices.filter(function (x) { return STAFF[x] === st; });
      M.items.forEach(function (it) {
        if (it.bar) { f = accState(sig); return; }
        vs.forEach(function (x) {
          if (!it.v[x].length) { last[x] = null; return; }
          it.v[x].forEach(function (s) {
            if (s.rest) { s.accs = []; last[x] = null; return; }
            s.accs = s.keys.map(function (k) { return f(k); });
            if (s.tie && last[x] && last[x].keys.join() === s.keys.join()) s.accs = s.keys.map(function () { return ''; });
            last[x] = s;
          });
        });
      });
    });
  }
  var MC = null;
  function mw(s, size, fam) {
    try {
      if (!MC) MC = document.createElement('canvas').getContext('2d');
      MC.font = size + 'px ' + (fam || FAM_RN);
      return MC.measureText(s).width;
    } catch (e) { return String(s).length * size * 0.55; }
  }
  function txt(ctx, s, x, y, size, fam, color) {
    ctx.save();
    ctx.setFont(fam || FAM_RN, size + 'px', 'normal');
    ctx.setFillStyle(color || '#000');
    ctx.fillText(s, x, y);
    ctx.restore();
  }
  var FIGSYM = function (t) { return String(t).replace(/#/g, '♯').replace(/b/g, '♭').replace(/n/g, '♮'); };
  // เลขโรมันพร้อมตัวเลขซ้อน · คืน {left, right}
  function drawRn(ctx, rn, cx, y, minLeft) {
    var p = parseRn(rn);
    if (!p) { var s0 = String(rn), w0 = mw(s0, 15); var l0 = Math.max(cx - w0 / 2, minLeft); txt(ctx, s0, l0, y, 15); return { left: l0, right: l0 + w0 }; }
    var main = accSym(p.acc) + p.num + p.qual, wm = mw(main, 15);
    var wf = 0; p.figs.forEach(function (f) { wf = Math.max(wf, mw(f, 10)); });
    var ofs = p.of ? '/' + ofDisp(p.of) : '', wo = ofs ? mw(ofs, 15) : 0;
    var x = Math.max(cx - wm / 2, minLeft);
    txt(ctx, main, x, y, 15);
    var fx = x + wm + 0.5;
    if (p.figs.length === 1) txt(ctx, p.figs[0], fx, y - 6, 10);
    if (p.figs.length === 2) { txt(ctx, p.figs[0], fx, y - 8, 10); txt(ctx, p.figs[1], fx, y + 2, 10); }
    if (ofs) txt(ctx, ofs, fx + wf + (wf ? 1 : 0), y, 15);
    return { left: x, right: fx + wf + (wf ? 1 : 0) + wo };
  }
  function extent(M, st, key) {
    var top = -2, bot = 42, headBot = 40, T = TOPD[st];
    // เครื่องหมายประจำกุญแจเสียงยื่นขึ้นเหนือเส้นบนสุด (ชาร์ปตัวที่ 3 ของกุญแจซอลอยู่เหนือบรรทัด แฟลตตัวที่ 2 มีก้านยาว) ถ้าไม่เผื่อ ภาพที่ไม่มีโน้ตสูงจะตัดหัวเครื่องหมาย
    var ks = KS[key || 'C'] || 0;
    top = Math.min(top, st === 'treble' ? (ks >= 3 ? -21 : ks >= 1 ? -16 : ks <= -2 ? -15 : -2) : (ks >= 3 ? -11 : ks >= 1 ? -6 : ks <= -2 ? -5 : -2));
    M.items.forEach(function (it) {
      if (it.bar) return;
      M.voices.forEach(function (x) {
        if (STAFF[x] !== st) return;
        it.v[x].forEach(function (s) {
          if (s.rest || !s.keys.length) return;
          var ds = s.keys.map(dia), hi = Math.max.apply(null, ds), lo = Math.min.apply(null, ds);
          var yh = (T - hi) * 5, yl = (T - lo) * 5, avg = ds.reduce(function (a, b) { return a + b; }, 0) / ds.length;
          var up = M.auto[x] ? avg < MIDD[st] : (x === 's' || x === 't');
          var stem = s.d !== 'w', sl = s.d === '16' ? 40 : 36;
          top = Math.min(top, yh - 7); bot = Math.max(bot, yl + 7); headBot = Math.max(headBot, yl + 6);
          (s.accs || []).forEach(function (a, j) { if (!a) return; var y = (T - ds[j]) * 5; top = Math.min(top, y - (a.charAt(0) === 'b' ? 19 : 15)); bot = Math.max(bot, y + 15); });
          if (stem && up) top = Math.min(top, yh - sl); if (stem && !up) bot = Math.max(bot, yl + sl);
          if (s.lab && x === 's') top = Math.min(top, (stem && up ? yh - sl : yh - 7) - 14);
          if (s.lab && x === 'b') bot = Math.max(bot, (stem && !up ? yl + sl : yl + 7) + 14);
        });
      });
    });
    return { top: top, bot: bot, headBot: headBot };
  }
  /** ความกว้างของภาพก่อนย่อขยาย (หน่วยของ VexFlow) */
  function wantWidth(M, n, key, label) {
    var want = 70 + 12 * keySigCount(key) + (n.time ? 28 : 0) + (label ? 34 : 0);
    M.items.forEach(function (it) {
      if (it.bar) { want += 14; return; }
      var most = 0; M.voices.forEach(function (x) { most = Math.max(most, it.v[x].length); });
      want += Math.max(SLOTW[it.dur] || 68, 34 * most);
    });
    return Math.max(want, n.minW || 0, 200);
  }
  function renderGrand(el, n) {
    el.innerHTML = '';
    if (!W.Vex) { el.textContent = NOVEX; return; }
    try { drawGrand(el, n); } catch (e) { try { console.warn('harmony:', (e && e.message) || e); } catch (e2) { /* ไม่มี console */ } el.innerHTML = ''; }
  }
  function drawGrand(el, n) {
    var VF = W.Vex.Flow, M = model(n), key = n.key || 'C';
    if (el.classList) el.classList.add('staff-grand');
    markAccidentals(M, key);
    var slots = M.items.filter(function (it) { return !it.bar; });
    var hasT = M.staves.indexOf('treble') >= 0, hasB = M.staves.indexOf('bass') >= 0;
    var anyRn = slots.some(function (s) { return s.c.rn; }), anyRn2 = slots.some(function (s) { return s.c.rn2; });
    var anyFig = slots.some(function (s) { return !s.c.rn && s.c.fig; });
    var figMax = 1; slots.forEach(function (s) { if (!s.c.rn && s.c.fig) figMax = Math.max(figMax, String(s.c.fig).split('/').length); });
    var kl = n.keyLabel === undefined ? anyRn : n.keyLabel;
    var label = typeof kl === 'string' ? kl : kl ? keyLabelOf(key) : '';
    var want = wantWidth(M, n, key, label);
    // ภาพย่อยในภาพหลายช่อง (ตัวเลือก A B C D หรือตัวอย่างเทียบกัน) ย่อได้ถึง 0.7 เท่า จะได้เรียงสองช่องต่อแถวบนมือถือ
    var inMulti = !!(el.parentNode && el.parentNode.parentNode && el.parentNode.parentNode.classList && el.parentNode.parentNode.classList.contains('staff-multi-grand'));
    var minS = inMulti ? 0.7 : 0.8;
    var availPx = Math.max((el.clientWidth || 320) - (inMulti ? 4 : 12), inMulti ? 130 : 240);
    var S = want * 1.35 > availPx ? Math.max(minS, availPx / want) : 1.35;
    var wide = want * minS > availPx;
    // ความสูง: คิดจากระดับเสียงก่อนวาด ไม่ให้หัวโน้ต เครื่องหมาย ป้าย หรือข้อความถูกตัด
    var tE = hasT ? extent(M, 'treble', key) : null, bE = hasB ? extent(M, 'bass', key) : null;
    var topTxt = slots.some(function (s) { return s.c.top; });
    var pad = 6 + (topTxt ? 14 : 0), yT = 0, yB = 0;
    if (hasT) yT = pad - tE.top;
    if (hasT && hasB) yB = yT + Math.max(95, tE.bot - bE.top + 8);
    else if (hasB) yB = pad - bE.top;
    var low = hasB ? bE : tE, yL = hasB ? yB : yT;
    var base = Math.max(74, low.headBot + 20, low.bot + 13);
    var below = anyRn || anyRn2 || anyFig ? base + 7 + (anyRn2 ? 20 : 0) + (anyFig ? (figMax - 1) * 11 : 0) : low.bot + 6;
    var Htot = yL + below + 4;
    var renderer = new VF.Renderer(el, VF.Renderer.Backends.SVG);
    renderer.resize(want * S, Htot * S);
    if (el.dataset.wide) { el.style.justifyContent = ''; delete el.dataset.wide; }
    var hintHost = el.parentNode && el.parentNode.classList && el.parentNode.classList.contains('sm-item') ? el.parentNode : el;
    var hint = hintHost.nextElementSibling && hintHost.nextElementSibling.classList.contains('staff-hint') ? hintHost.nextElementSibling : null;
    if (wide) {
      el.dataset.wide = '1';
      el.style.justifyContent = 'flex-start';
      var svgEl = el.querySelector('svg'); if (svgEl) { svgEl.style.maxWidth = 'none'; svgEl.style.flexShrink = '0'; }
      if (!hint && el.parentNode) { var hp = document.createElement('p'); hp.className = 'staff-hint'; hp.textContent = '← เลื่อนดูโน้ตต่อ →'; hp.style.cssText = 'margin:-10px 0 14px;font-size:.8rem;color:var(--muted,#888);text-align:center'; if (hintHost !== el) hp.style.margin = '0 0 6px'; hintHost.after(hp); }
    } else if (hint) hint.remove();
    var ctx = renderer.getContext();
    ctx.scale(S, S);
    var x0 = hasT && hasB ? 18 : 6, stW = want - x0 - 4;
    var BT = VF.Barline.type;
    var endType = M.end === 'final' ? BT.END : M.end === 'double' ? BT.DOUBLE : BT.SINGLE;
    var staffObj = {};
    M.staves.forEach(function (st) {
      var y = st === 'treble' ? yT : yB;
      var sv = new VF.Stave(x0, y - 40, stW);
      sv.addClef(st); if (key) sv.addKeySignature(key); if (n.time) sv.addTimeSignature(n.time);
      sv.setEndBarType(endType);
      staffObj[st] = sv;
    });
    var startX = 0; M.staves.forEach(function (st) { startX = Math.max(startX, staffObj[st].getNoteStartX()); });
    M.staves.forEach(function (st) { staffObj[st].setNoteStartX(startX); staffObj[st].setContext(ctx).draw(); });
    if (hasT && hasB) {
      var CT = VF.StaveConnector.type;
      new VF.StaveConnector(staffObj.treble, staffObj.bass).setType(CT.BRACE).setContext(ctx).draw();
      new VF.StaveConnector(staffObj.treble, staffObj.bass).setType(CT.SINGLE_LEFT).setContext(ctx).draw();
      new VF.StaveConnector(staffObj.treble, staffObj.bass).setType(M.end === 'final' ? CT.BOLD_DOUBLE_RIGHT : M.end === 'double' ? CT.THIN_DOUBLE : CT.SINGLE_RIGHT).setContext(ctx).draw();
    }
    var barType = function (b) { return b === 'final' ? BT.END : b === 'double' ? BT.DOUBLE : BT.SINGLE; };
    var RESTK = { s: 'e/5', a: 'f/4', t: 'f/3', b: 'f/2' }, RESTK1 = { treble: 'b/4', bass: 'd/3' };
    var tick = {}, notesAt = {}, beams = [], ties = [], labels = [], lastSn = {};
    M.voices.forEach(function (x) { tick[x] = []; });
    M.items.forEach(function (it) {
      if (it.bar) { M.voices.forEach(function (x) { tick[x].push(new VF.BarNote(barType(it.bar))); lastSn[x] = lastSn[x]; }); return; }
      notesAt[it.idx] = {};
      M.voices.forEach(function (x) {
        var subs = it.v[x], st = STAFF[x], auto = M.auto[x];
        notesAt[it.idx][x] = [];
        if (!subs.length) { tick[x].push(new VF.GhostNote({ duration: it.dur, dots: it.dots })); lastSn[x] = null; return; }
        var group = [];
        var flush = function () { if (group.length > 1) beams.push(new VF.Beam(group, auto)); group = []; };
        subs.forEach(function (s) {
          var keys = s.rest ? [auto ? RESTK1[st] : RESTK[x]] : s.keys.map(function (k) { return M_vexKey(k); });
          var opt = { clef: st, keys: keys, duration: s.d + (s.rest ? 'r' : ''), dots: s.dots || 0 };
          if (auto) opt.auto_stem = true; else opt.stem_direction = (x === 's' || x === 't') ? 1 : -1;
          var sn = new VF.StaveNote(opt);
          if (!s.rest) (s.accs || []).forEach(function (a, j) { if (a) sn.addModifier(new VF.Accidental(a), j); });
          if (s.dots && VF.Dot && VF.Dot.buildAndAttach) VF.Dot.buildAndAttach([sn], { all: true });
          var c = colorOf(s.hl);
          if (c && !s.rest) paint(sn, c, s.keys.length);
          if (s.tie && lastSn[x] && !s.rest) ties.push([lastSn[x], sn, s.keys.length]);
          if (s.lab && !s.rest) labels.push({ sn: sn, x: x, text: String(s.lab), color: c || '#000' });
          tick[x].push(sn); notesAt[it.idx][x].push(sn);
          lastSn[x] = s.rest ? null : sn;
          if (!s.rest && (s.d === '8' || s.d === '16')) group.push(sn); else flush();
        });
        flush();
      });
    });
    var voices = {};
    M.voices.forEach(function (x) {
      var st = staffObj[STAFF[x]];
      tick[x].forEach(function (t) { t.setStave(st); });
      voices[x] = new VF.Voice({ num_beats: 4, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
      voices[x].addTickables(tick[x]);
    });
    var fmt = new VF.Formatter();
    [['s', 'a'], ['t', 'b']].forEach(function (pr) { var j = pr.filter(function (x) { return voices[x]; }).map(function (x) { return voices[x]; }); if (j.length) fmt.joinVoices(j); });
    var anySt = staffObj[M.staves[0]];
    fmt.format(M.voices.map(function (x) { return voices[x]; }), Math.max(40, anySt.getNoteEndX() - anySt.getNoteStartX() - 14));
    M.voices.forEach(function (x) { voices[x].draw(ctx, staffObj[STAFF[x]]); }); // ลำดับ S A T B: ปุ่มฟังนับโน้ตตามลำดับนี้
    beams.forEach(function (b) { b.setContext(ctx).draw(); });
    ties.forEach(function (t) { var idx = []; for (var i = 0; i < t[2]; i++) idx.push(i); new VF.StaveTie({ first_note: t[0], last_note: t[1], first_indices: idx, last_indices: idx }).setContext(ctx).draw(); });
    var head = function (sn) { try { return { x0: sn.getNoteHeadBeginX(), x1: sn.getNoteHeadEndX(), ys: sn.getYs() }; } catch (e) { return null; } };
    var centerOf = function (it) {
      var order = ['b', 't', 'a', 's'];
      for (var i = 0; i < order.length; i++) { var l = notesAt[it.idx][order[i]]; if (l && l.length) { var h = head(l[0]); if (h) return (h.x0 + h.x1) / 2; } }
      var g = tick[M.voices[0]].filter(function (t) { return t instanceof VF.GhostNote; });
      try { return g.length ? g[0].getAbsoluteX() + 6 : startX; } catch (e) { return startX; }
    };
    // ป้ายข้างโน้ต
    labels.forEach(function (L) {
      var h = head(L.sn); if (!h) return;
      var up = false; try { up = L.sn.getStemDirection() === 1; } catch (e) {}
      var stem = L.sn.hasStem && L.sn.hasStem(), ex = null; try { ex = L.sn.getStemExtents(); } catch (e) {}
      var w = mw(L.text, 10, FAM_SANS), cx = (h.x0 + h.x1) / 2;
      if (L.x === 's') { var yy = stem && up && ex ? Math.min(ex.topY, ex.baseY) - 4 : Math.min.apply(null, h.ys) - 9; txt(ctx, L.text, cx - w / 2, yy, 10, FAM_SANS, L.color); }
      else if (L.x === 'b') { var yb = stem && !up && ex ? Math.max(ex.topY, ex.baseY) + 11 : Math.max.apply(null, h.ys) + 15; txt(ctx, L.text, cx - w / 2, yb, 10, FAM_SANS, L.color); }
      else txt(ctx, L.text, h.x1 + (up ? 4 : 3), h.ys[0] + 3.5, 10, FAM_SANS, L.color);
    });
    // ข้อความเหนือบรรทัด
    if (topTxt) {
      var ty = (hasT ? yT + tE.top : yB + bE.top) - 4;
      slots.forEach(function (it) { if (!it.c.top) return; var s = String(it.c.top), w = mw(s, 10, FAM_SANS); txt(ctx, s, centerOf(it) - w / 2, ty, 10, FAM_SANS, '#000'); });
    }
    // เส้นโยงหัวโน้ต (แสดงคู่ขนาน)
    (n.lines || []).forEach(function (Ln) {
      var a = notesAt[Ln[0]] && notesAt[Ln[0]][Ln[1]], b = notesAt[Ln[2]] && notesAt[Ln[2]][Ln[3]];
      if (!a || !b || !a.length || !b.length) return;
      var h1 = head(a[a.length - 1]), h2 = head(b[0]); if (!h1 || !h2) return;
      ctx.save(); ctx.setStrokeStyle(colorOf(Ln[4]) || COL.red); ctx.setLineWidth(1.6);
      ctx.beginPath(); ctx.moveTo(h1.x1 + 1, h1.ys[0]); ctx.lineTo(h2.x0 - 1, h2.ys[0]); ctx.stroke(); ctx.restore();
    });
    // แถววิเคราะห์ใต้บรรทัด
    var y1 = yL + base, row1 = -Infinity, row2 = -Infinity, first = true;
    slots.forEach(function (it) {
      var cx = centerOf(it), c = it.c;
      if (c.rn) {
        var r = drawRn(ctx, c.rn, cx, y1, row1 + 4);
        if (first && label) { var lw = mw(label, 15); txt(ctx, label, Math.max(2, r.left - lw - 6), y1, 15); }
        first = false; row1 = r.right;
      } else if (c.fig) {
        // เครื่องหมาย ♯ ♭ ♮ ในตัวเลขกำกับเบส: ฟอนต์สำรองวาดตัวเล็กมากเมื่อใช้ขนาดเดียวกับตัวเลข จึงวาดแยกและใหญ่กว่า
        String(c.fig).split('/').forEach(function (tk, i) {
          var m = /^([#bn]*)(.*)$/.exec(String(tk)), a = m[1], d = m[2]; if (!a && !d) return;
          var wa = 0, k; for (k = 0; k < a.length; k++) wa += FIGW[a.charAt(k)];
          var wd = d ? mw(d, 11) : 0, x = cx - (wa + wd) / 2, yy = y1 - 3 + i * 11 + (i && a ? 2.5 : 0);
          if (a) figAcc(ctx, a, x, yy);
          if (d) txt(ctx, d, x + wa + (a ? 1 : 0), yy, 11);
        });
      }
      if (c.rn2) {
        var k2 = c.key2 ? keyLabelOf(c.key2) : '', kw = k2 ? mw(k2, 15) + 6 : 0;
        var r2 = drawRn(ctx, c.rn2, cx, y1 + 20, row2 + 4 + kw);
        if (k2) txt(ctx, k2, r2.left - kw, y1 + 20, 15);
        row2 = r2.right;
      }
    });
  }
  // เครื่องหมาย ♯ ♭ ♮ ในตัวเลขกำกับเบส วาดด้วยรูปโน้ตของ VexFlow เอง จึงหน้าตาเหมือนกันทุกเครื่อง (ฟอนต์ตัวหนังสือของบางเครื่องวาดเล็กมากหรือไม่มีเครื่องหมายเหล่านี้)
  var FIGG = { '#': 'accidentalSharp', b: 'accidentalFlat', n: 'accidentalNatural' }, FIGW = { '#': 6.4, b: 5.6, n: 4.6 };
  function figAcc(ctx, chars, x, yBase) {
    var VF = W.Vex.Flow, w = 0;
    for (var i = 0; i < chars.length; i++) {
      var ch = chars.charAt(i);
      try { VF.Glyph.renderGlyph(ctx, x + w, yBase - (ch === 'b' ? 2.5 : 4), 20, FIGG[ch]); }
      catch (e) { txt(ctx, FIGSYM(ch), x + w, yBase, 13, FAM_ACC); }
      w += FIGW[ch];
    }
    return w;
  }
  function M_vexKey(k) { var q = parseN(k); return q.L.toLowerCase() + q.acc + '/' + q.oct; }
  function paint(sn, c, nk) {
    var st = { fillStyle: c, strokeStyle: c };
    try { sn.setStyle(st); } catch (e) {}
    try { for (var i = 0; i < nk; i++) sn.setKeyStyle(i, st); } catch (e) {}
    try { if (sn.setStemStyle) sn.setStemStyle(st); } catch (e) {}
    try { if (sn.setFlagStyle) sn.setFlagStyle(st); } catch (e) {}
  }
  function renderMultiGrand(el, n) {
    el.innerHTML = '';
    if (!W.Vex) { el.textContent = NOVEX; return; }
    el.classList.add('staff-multi'); el.classList.add('staff-multi-grand');
    // ความกว้างขั้นต่ำของแต่ละช่อง = ภาพที่กว้างที่สุดเมื่อย่อสุด (0.8 เท่า) ภาพสั้น ๆ จึงเรียงได้หลายช่องต่อแถวแม้บนมือถือ ส่วนภาพยาวได้แถวละภาพ
    var widest = 200;
    n.multi.forEach(function (it) {
      if (!it.n || !it.n.grand) { widest = Math.max(widest, 300); return; }
      try {
        var M = model(it.n), key = it.n.key || 'C', anyRn = M.items.some(function (x) { return !x.bar && x.c.rn; });
        var kl = it.n.keyLabel === undefined ? anyRn : it.n.keyLabel;
        widest = Math.max(widest, wantWidth(M, it.n, key, kl ? 'x' : ''));
      } catch (e) { /* ภาพที่อ่านไม่ได้จะว่างไว้ตอนวาด */ }
    });
    try { el.style.setProperty('--hm-col', Math.ceil(widest * 0.7) + 'px'); } catch (e) { /* เบราว์เซอร์เก่ามาก: ใช้ค่าปริยายใน css */ }
    // สร้างช่องให้ครบทุกภาพก่อน แล้วค่อยวาด: ถ้าวาดทีละช่องตอนที่ยังมีช่องเดียว ช่องแรกจะกว้างเต็มแถวและภาพแรกจะใหญ่กว่าภาพอื่น
    var inners = n.multi.map(function (it) {
      var w = document.createElement('div'); w.className = 'sm-item';
      var lab = document.createElement('span'); lab.className = 'sm-label'; lab.textContent = it.label || '';
      var inner = document.createElement('div'); inner.className = 'staff sm-staff';
      w.appendChild(lab); w.appendChild(inner); el.appendChild(w);
      return inner;
    });
    n.multi.forEach(function (it, i) {
      if (it.n && it.n.grand) renderGrand(inners[i], it.n); else Music.renderStaff(inners[i], it.n);
    });
  }

  /* ---------- เสียงของภาพบรรทัดคู่ ---------- */
  function grandScore(n) {
    if (!n || !n.grand) return null;
    var M; try { M = model(n); } catch (e) { return null; }
    var slots = M.items.filter(function (it) { return !it.bar; });
    if (!slots.length) return null;
    var q = 60 / (n.tempo || 66), shortest = Math.min.apply(null, slots.map(function (s) { return s.beats; }));
    if (shortest >= 2) q = Math.min(q, 1.4 / shortest);
    var pos = 0; slots.forEach(function (s) { s.start = pos; pos += s.beats; });
    var k = 0, notes = [];
    try {
      M.voices.forEach(function (x) {
        var last = null;
        slots.forEach(function (s) {
          if (!s.v[x].length) { last = null; return; }
          var off = 0;
          s.v[x].forEach(function (sub) {
            var b = beatsOf(sub.d, sub.dots), on = s.start + off, myk = k++;
            off += b;
            if (sub.rest) { last = null; return; }
            var ms = sub.keys.map(midi);
            if (sub.tie && last && last.midi.join() === ms.join() && Math.abs(last.on + last.len - on) < 1e-6) { last.len += b; last.more.push({ k: myk, on: on, len: b }); return; }
            last = { on: on, len: b, midi: ms, k: myk, more: [] }; notes.push(last);
          });
        });
      });
    } catch (e) { return null; }
    if (!notes.length) return null;
    var ev = [], marks = [], t = 0;
    var playSlots = slots.filter(function (s) { return M.voices.some(function (x) { return s.v[x].some(function (u) { return !u.rest; }); }); });
    var plain = playSlots.length === 1 && M.voices.every(function (x) { return playSlots[0].v[x].length <= 1; });
    if (plain) {
      var flat = []; notes.forEach(function (nt) { nt.midi.forEach(function (m) { flat.push({ m: m, k: nt.k }); }); });
      flat.sort(function (a, b) { return a.m - b.m; });
      flat.forEach(function (f) { ev.push({ notes: [f.m], dur: 0.4 }); marks.push({ k: f.k, t: t, d: 0.4 }); t += 0.4; });
      var ks = {}; ev.push({ notes: flat.map(function (f) { return f.m; }), dur: 1.4 });
      flat.forEach(function (f) { if (!ks[f.k]) { ks[f.k] = 1; marks.push({ k: f.k, t: t, d: 1.4 }); } });
      t += 1.4;
      return { ev: ev, marks: marks, total: t, kind: 'harmony' };
    }
    var P = {}, endP = 0;
    notes.forEach(function (nt) { var kk = Math.round(nt.on * 960); (P[kk] = P[kk] || { p: nt.on, list: [] }).list.push(nt); endP = Math.max(endP, nt.on + nt.len); });
    var pts = Object.keys(P).map(function (kk) { return P[kk]; }).sort(function (a, b) { return a.p - b.p; });
    if (pts[0].p > 1e-6) { ev.push({ rest: true, dur: pts[0].p * q }); t += pts[0].p * q; }
    pts.forEach(function (pt, j) {
      var next = j + 1 < pts.length ? pts[j + 1].p : endP, gap = (next - pt.p) * q;
      var byLen = {}; pt.list.forEach(function (nt) { (byLen[nt.len] = byLen[nt.len] || []).push(nt); });
      var lens = Object.keys(byLen).map(Number).sort(function (a, b) { return a - b; });
      lens.forEach(function (L, i) {
        var grp = byLen[L], ms = [];
        grp.forEach(function (nt) { ms = ms.concat(nt.midi); marks.push({ k: nt.k, t: t, d: L * q }); nt.more.forEach(function (m) { marks.push({ k: m.k, t: t + (m.on - pt.p) * q, d: m.len * q }); }); });
        ev.push({ notes: ms, dur: i === lens.length - 1 ? gap : 0, len: L * q });
      });
      t += gap;
    });
    return { ev: ev, marks: marks, total: t, kind: 'harmony' };
  }

  H.renderGrand = renderGrand;
  H.grandScore = grandScore;
  if (typeof Music !== 'undefined' && Music && Music.renderStaff) {
    var base = Music.renderStaff;
    Music.renderStaff = function (el, n) {
      if (n && n.grand) return renderGrand(el, n);
      if (n && n.multi && n.multi.some(function (it) { return it.n && it.n.grand; })) return renderMultiGrand(el, n);
      return base(el, n);
    };
    Music.grandScore = grandScore;
  }
})();
