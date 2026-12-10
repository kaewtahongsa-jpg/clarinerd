/* =========================================================
   gen-g3.js — ตัวสร้างโจทย์ ABRSM Theory Grade 3 รูปแบบข้อสอบออนไลน์ (8 ธ.ค. 2569)
   ตามรูปแบบคำถามของ Music Theory Sample Paper 2020 Grade 3 ของ ABRSM แต่สุ่มโจทย์ใหม่ทุกครั้ง
   เนื้อหาเพิ่มจาก G2 ตาม Qualification Specification หน้า 16–18: 6/8 9/8 12/8 · จังหวะยก (upbeat) · demisemiquaver ·
   dotted semiquaver · เส้นน้อย 3 เส้น · ย้าย octave ระหว่างกุญแจซอลกับกุญแจฟา · E และ A♭ major · B F♯ C♯ G C F minor ·
   melodic minor · ขั้นของบันไดเสียงเหนือหรือใต้โทนิก · ขั้นคู่บอกชนิด (major minor perfect) เหนือโทนิก · ศัพท์ 23 คำของ G3
   ใช้ตัวช่วยจาก js/gen-g14more.js (Music.G14H) และศัพท์ของ G2 (Music.G14H.G2) · โจทย์ภาษาอังกฤษ เฉลยสองภาษา · c[0] = คำตอบที่ถูก
   ========================================================= */
(() => {
  const M = Music, H = M.G14H;
  if (!H || !H.G2) return;
  const { pick, shuffle, parse, pc, pretty, addInterval, midi, dIndex, fromDIndex, letterWalk, LETTERS } = M;
  const { reg, TF, ORD, SYM, ACCTH, ACCEN, W, natOf, withAcc, badAcc, sigOf, sigList, KN, nats, CL, mk, walker, TERMS1, SIGNS1, NOTE4 } = H;
  const { TERMS2, SIGNS2 } = H.G2;
  const tag = (t) => `G3 ${t}`;
  const FRAC = { 0.125: '⅛', 0.25: '¼', 0.375: '⅜', 0.5: '½', 0.625: '⅝', 0.75: '¾', 0.875: '⅞' };
  const frx = (x) => { const i = Math.floor(x + 1e-9), f = Math.round((x - i) * 1000) / 1000; return f && FRAC[f] ? `${i || ''}${FRAC[f]}` : String(x); };
  const L3 = ['A', 'B', 'C'];

  /* ---------------- คีย์ของ G3 (สะสมจาก G1–G2: ถึง 4 ชาร์ปและ 4 แฟลต) ---------------- */
  const KEYS3 = [['C', 'major'], ['G', 'major'], ['D', 'major'], ['A', 'major'], ['E', 'major'], ['F', 'major'], ['Bb', 'major'], ['Eb', 'major'], ['Ab', 'major'],
    ['A', 'minor'], ['E', 'minor'], ['B', 'minor'], ['F#', 'minor'], ['C#', 'minor'], ['D', 'minor'], ['G', 'minor'], ['C', 'minor'], ['F', 'minor']];
  const NEW3 = KEYS3.filter(([t, m]) => (m === 'major' ? ['E', 'Ab'] : ['B', 'F#', 'C#', 'G', 'C', 'F']).includes(t));
  const MINORS = KEYS3.filter((k) => k[1] === 'minor');
  const pickKey = () => pick(Math.random() < 0.65 ? NEW3 : KEYS3);
  const REL = { A: 'C', E: 'G', B: 'D', 'F#': 'A', 'C#': 'E', D: 'F', G: 'Bb', C: 'Eb', F: 'Ab' };
  const RELMIN = { C: 'A', G: 'E', D: 'B', A: 'F#', E: 'C#', F: 'D', Bb: 'G', Eb: 'C', Ab: 'F' };
  const sigKey = ([t, m]) => (m === 'major' ? t : REL[t]);
  const KName = ([t, m]) => `${pretty(t)} ${m}`;
  const sigDesc = (k) => { const l = sigList(sigKey(k)); return l.length ? l.join(' ') : 'ไม่มีชาร์ปหรือแฟลต'; };
  const sigDescEn = (k) => { const l = sigList(sigKey(k)); return l.length ? l.join(' ') : 'no sharps or flats'; };
  const TON3 = {
    treble: { C: 'C4', G: 'G4', D: 'D4', A: 'A4', E: 'E4', F: 'F4', Bb: 'Bb4', Eb: 'Eb4', Ab: 'Ab4', 'A-': 'A4', 'E-': 'E4', 'B-': 'B4', 'F#-': 'F#4', 'C#-': 'C#4', 'D-': 'D4', 'G-': 'G4', 'C-': 'C4', 'F-': 'F4' },
    bass: { C: 'C3', G: 'G2', D: 'D3', A: 'A2', E: 'E2', F: 'F2', Bb: 'Bb2', Eb: 'Eb3', Ab: 'Ab2', 'A-': 'A2', 'E-': 'E3', 'B-': 'B2', 'F#-': 'F#2', 'C#-': 'C#3', 'D-': 'D3', 'G-': 'G2', 'C-': 'C3', 'F-': 'F2' },
  };
  const ton = (clef, [t, m]) => TON3[clef][m === 'minor' ? `${t}-` : t];
  const R3 = { treble: ['E3', 'F6'], bass: ['G1', 'A4'] };            // เส้นน้อยไม่เกิน 3 เส้น
  const inR = (clef, k) => dIndex(k) >= dIndex(R3[clef][0]) && dIndex(k) <= dIndex(R3[clef][1]);

  /* ---------------- บันไดเสียง: major · harmonic minor · melodic minor ---------------- */
  const IV = {
    major: [['P', 1], ['M', 2], ['M', 3], ['P', 4], ['P', 5], ['M', 6], ['M', 7], ['P', 8]],
    harmonic: [['P', 1], ['M', 2], ['m', 3], ['P', 4], ['P', 5], ['m', 6], ['M', 7], ['P', 8]],
    melUp: [['P', 1], ['M', 2], ['m', 3], ['P', 4], ['P', 5], ['M', 6], ['M', 7], ['P', 8]],
    natural: [['P', 1], ['M', 2], ['m', 3], ['P', 4], ['P', 5], ['m', 6], ['m', 7], ['P', 8]],
  };
  const build = (tonic, ivs) => ivs.map(([q, n]) => addInterval(tonic, q, n));
  // คืนโน้ต 8 ตัวเรียงจากโทนิกขึ้นไปเสมอ · melodic ขาขึ้นยกขั้นที่ 6 และ 7 ขาลงกลับเป็นไมเนอร์ธรรมชาติ
  const scaleUp = (tonic, form, dir) => build(tonic, form === 'major' ? IV.major : form === 'harmonic' ? IV.harmonic : dir === 'desc' ? IV.natural : IV.melUp);
  const FORMN = { major: '', harmonic: ' harmonic', melodic: ' melodic' };
  const scTxt = (sc) => sc.map((x, i) => `${pc(x)}(${i + 1})`).join(' ');
  const pcN = (x) => pc(x) + (parse(x).acc ? "" : "♮");   // โน้ตที่ยกขึ้นแล้วกลายเป็นเนเชอรัล เช่น E♮ ใน F minor
  const triad3 = (tonic, m) => [tonic, addInterval(tonic, m === 'minor' ? 'm' : 'M', 3), addInterval(tonic, 'P', 5)];
  const MINFACT = 'ไมเนอร์ใช้ key signature เดียวกับเมเจอร์คู่สัมพันธ์ (relative major) · harmonic ยกขั้นที่ 7 ทั้งขาขึ้นและขาลง · melodic ยกขั้นที่ 6 และ 7 เฉพาะขาขึ้น ขาลงไม่ยก';
  const MINFACTEN = 'Minor keys share the key signature of the relative major · harmonic: raised 7th both ways · melodic: raised 6th and 7th going up, unraised coming down';

  /* ---------------- ขั้นคู่: ตัวเลข + ชนิด ---------------- */
  const BASE = { 1: 0, 2: 2, 3: 4, 4: 5, 5: 7, 6: 9, 7: 11, 8: 12 };
  const PERF = [1, 4, 5, 8];
  const ivlNum = (lo, hi) => dIndex(hi) - dIndex(lo) + 1;
  const ivlQual = (lo, hi) => { const n = ivlNum(lo, hi), d = midi(hi) - midi(lo) - BASE[n]; if (PERF.includes(n)) return d === 0 ? 'perfect' : d > 0 ? 'augmented' : 'diminished'; return d === 0 ? 'major' : d === -1 ? 'minor' : d > 0 ? 'augmented' : 'diminished'; };
  const NUMN = (n) => (n === 8 ? '8ve' : ORD[n]);
  const ivlName = (lo, hi) => `${ivlQual(lo, hi)} ${NUMN(ivlNum(lo, hi))}`;
  const semis = (q, n) => BASE[n] + (q === 'minor' ? -1 : 0);
  const ACCV = { '': 0, n: 0, '#': 1, b: -1 };
  const shiftAcc = (k, d) => { const p = parse(k), v = ACCV[p.acc] + d; if (v > 1 || v < -1) return null; return p.letter + { 0: '', 1: '#', '-1': 'b' }[v] + p.oct; };

  /* ---------------- ตำแหน่งบนบรรทัด (รวมเส้นน้อยถึง 3 เส้น) ---------------- */
  function posOf3(note, clef) {
    const p = dIndex(note) - dIndex(CL[clef].bottom);
    if (p >= 0 && p <= 8) return p % 2 === 0 ? [`เส้นที่ ${p / 2 + 1}`, `line ${p / 2 + 1}`] : [`ช่องที่ ${(p + 1) / 2}`, `space ${(p + 1) / 2}`];
    if (p === -1) return ['ใต้เส้นที่ 1', 'just below the stave'];
    if (p === 9) return ['เหนือเส้นที่ 5', 'just above the stave'];
    if (p < 0) { const k = Math.floor(-p / 2); return -p % 2 === 0 ? [`เส้นน้อยเส้นที่ ${k} ใต้บรรทัด`, `ledger line ${k} below the stave`] : [`ใต้เส้นน้อยเส้นที่ ${k}`, `just below ledger line ${k}`]; }
    const k = Math.floor((p - 8) / 2);
    return (p - 8) % 2 === 0 ? [`เส้นน้อยเส้นที่ ${k} เหนือบรรทัด`, `ledger line ${k} above the stave`] : [`เหนือเส้นน้อยเส้นที่ ${k}`, `just above ledger line ${k}`];
  }
  const LEDGER = { treble: ['ใต้กุญแจซอล: C (เส้นน้อยเส้นที่ 1) A (เส้นที่ 2) F (เส้นที่ 3) · เหนือกุญแจซอล: A C E', 'Below the treble stave: C, A, F · above: A, C, E'], bass: ['ใต้กุญแจฟา: E (เส้นน้อยเส้นที่ 1) C (เส้นที่ 2) A (เส้นที่ 3) · เหนือกุญแจฟา: C E G', 'Below the bass stave: E, C, A · above: C, E, G'] };

  /* ================= 1 RHYTHM ================= */
  // ชิ้นจังหวะของ simple time คิดเป็น “จังหวะ” แล้วแปลงตามตัวเลขล่าง
  // B = 1 จังหวะ · H = ½ · Q = ¼ · E = ⅛ · B. H. Q. = มีจุด · T = triplet · r = ตัวหยุด
  const UNIT = {
    4: { B: 'q', B2: 'h', B3: 'h.', H: '8', Q: '16', E: '32', 'B.': 'q.', 'H.': '8.', 'Q.': '16.', T: '8' },
    2: { B: 'h', B2: 'w', B3: 'w.', H: 'q', Q: '8', E: '16', 'B.': 'h.', 'H.': 'q.', 'Q.': '8.', T: 'q' },
    8: { B: '8', B2: 'q', B3: 'q.', H: '16', Q: '32', 'B.': '8.', 'H.': '16.', T: '16' },
  };
  const P3 = [
    { d: ['B'], b: 1, th: '1 จังหวะ', en: 'one beat' },
    { d: ['H', 'H'], b: 1, th: 'ครึ่งจังหวะ 2 ตัว', en: 'two half-beats' },
    { d: ['Q', 'Q', 'Q', 'Q'], b: 1, q: true, th: '¼ จังหวะ 4 ตัว', en: 'four quarter-beats' },
    { d: ['H.', 'Q'], b: 1, q: true, th: '¾ + ¼', en: '¾ + ¼' },
    { d: ['H', 'E', 'E', 'E', 'E'], b: 1, e: true, th: '½ + ⅛ จังหวะ 4 ตัว', en: '½ + four eighth-beats' },
    { d: ['Q.', 'E', 'H'], b: 1, e: true, th: '⅜ + ⅛ + ½', en: '⅜ + ⅛ + ½' },
    { d: ['T', 'T', 'T'], b: 1, trip: true, th: 'triplet 3 ตัว = 1 จังหวะ', en: 'a triplet = one beat' },
    { d: ['Br'], b: 1, rest: true, th: 'ตัวหยุด 1 จังหวะ', en: 'a one-beat rest' },
    { d: ['B2'], b: 2, th: '2 จังหวะ', en: 'two beats' },
    { d: ['B.', 'H'], b: 2, th: '1½ + ½', en: '1½ + ½' },
    { d: ['B3'], b: 3, th: '3 จังหวะ', en: 'three beats' },
  ];
  function okAt(p, b0, N) {
    if (b0 + p.b > N) return false;
    if (p.b === 1) return true;
    if (N === 2) return b0 === 0 && p.b === 2;
    if (N === 3) return p.b === 3 ? b0 === 0 : b0 <= 1;
    return p.b === 3 ? b0 === 0 : (b0 === 0 || b0 === 2);
  }
  function bar3(N, unit, opt) {
    const o = opt || {};
    for (let t = 0; t < 80; t++) {
      const out = []; let b = 0, rests = 0, trips = 0;
      while (b < N) {
        const ok = P3.filter((p) => okAt(p, b, N) && !(p.e && (unit === 8 || o.noE)) && !(p.q && o.noQ) && !(p.rest && (rests >= 1 || o.noRest)) && !(p.trip && (trips >= 1 || o.noTrip)));
        if (!ok.length) break;
        const p = pick(ok); out.push(p); b += p.b; if (p.rest) rests++; if (p.trip) trips++;
      }
      if (b === N && out.length > 1) return out;
    }
    return Array.from({ length: N }, () => P3[0]);
  }
  // ชิ้นจังหวะของ compound time (นับเป็นจังหวะ dotted crotchet · ค่าโน้ตเขียนตรง ๆ)
  const CP = [
    { d: ['q.'], b: 1, th: 'dotted crotchet', en: 'a dotted crotchet' },
    { d: ['8', '8', '8'], b: 1, tri: true, th: 'quaver 3 ตัว', en: 'three quavers' },
    { d: ['q', '8'], b: 1, th: 'crotchet + quaver', en: 'crotchet + quaver' },
    { d: ['8', 'q'], b: 1, th: 'quaver + crotchet', en: 'quaver + crotchet' },
    { d: ['8.', '16', '8'], b: 1, tri: true, th: 'dotted quaver + semiquaver + quaver', en: 'dotted quaver, semiquaver, quaver' },
    { d: ['16', '16', '16', '16', '16', '16'], b: 1, tri: true, s: true, th: 'semiquaver 6 ตัว', en: 'six semiquavers' },
    { d: ['8', '16', '16', '8'], b: 1, tri: true, s: true, th: 'quaver + semiquaver 2 ตัว + quaver', en: 'quaver, two semiquavers, quaver' },
    { d: ['q.r'], b: 1, rest: true, th: 'ตัวหยุด dotted crotchet', en: 'a dotted crotchet rest' },
    { d: ['q', '8r'], b: 1, rest: true, th: 'crotchet + ตัวหยุด quaver', en: 'crotchet + quaver rest' },
    { d: ['h.'], b: 2, th: 'dotted minim (2 จังหวะ)', en: 'a dotted minim (two beats)' },
  ];
  const okAtC = (p, b0, N) => { if (b0 + p.b > N) return false; if (p.b === 1) return true; if (N === 2) return b0 === 0; if (N === 3) return b0 <= 1; return b0 === 0 || b0 === 2; };
  function barC(N, opt) {
    const o = opt || {};
    for (let t = 0; t < 80; t++) {
      const out = []; let b = 0, rests = 0, tri = 0;
      while (b < N) {
        const ok = CP.filter((p) => okAtC(p, b, N) && !(p.rest && (rests >= 1 || o.noRest)) && !(p.s && o.noSemi));
        if (!ok.length) break;
        const p = pick(ok); out.push(p); b += p.b; if (p.rest) rests++; if (p.tri) tri++;
      }
      if (b === N && out.length > 1 && (!o.needTri || tri > 0)) return out;
    }
    return Array.from({ length: N }, () => CP[1]);
  }
  const SIMPLE3 = [[2, 4], [3, 4], [4, 4], [2, 2], [3, 2], [4, 2], [3, 8]];
  const COMP3 = [[6, 8], [9, 8], [12, 8]];
  const ALLSIG = [...SIMPLE3, ...COMP3];
  const isComp = (s) => s[1] === 8 && s[0] > 3 && s[0] % 3 === 0;
  const total = ([n, u]) => n * 4 / u;
  const beatsOf = (s) => (isComp(s) ? s[0] / 3 : s[0]);
  const beatName = (s) => (isComp(s) ? 'dotted crotchet' : { 4: 'crotchet', 2: 'minim', 8: 'quaver' }[s[1]]);
  const KIND = { 2: 'duple', 3: 'triple', 4: 'quadruple' };
  const KINDTH = { duple: 'ห้องละ 2 จังหวะ', triple: 'ห้องละ 3 จังหวะ', quadruple: 'ห้องละ 4 จังหวะ' };
  const DESC = (s) => `${isComp(s) ? 'compound' : 'simple'} ${KIND[beatsOf(s)]}`;
  const sl = (s) => `${s[0]}/${s[1]}`;
  const sigLab = (s, alt) => (alt === 'C' ? 'C (common time)' : alt === 'C|' ? '¢ (alla breve)' : sl(s));
  const grpOf = (s) => (isComp(s) ? ['3/8'] : s[1] === 2 ? ['1/2'] : s[1] === 8 ? ['3/8'] : ['1/4']);
  const MKEYS = ['C', 'G', 'D', 'A', 'E', 'F', 'Bb', 'Eb', 'Ab'];
  const pool3 = (clef, key) => nats(clef === 'treble' ? 'C4' : 'F2', clef === 'treble' ? 'G5' : 'C4').map((n) => withAcc(n, sigOf(key)[n[0]]));
  // แปลงชิ้นจังหวะเป็นโน้ต · คืน { notes, tuplets }
  function renderBars(s, bars, next, key, barlines) {
    const notes = [], tuplets = [], comp = isComp(s);
    bars.forEach((pcs, bi) => {
      if (bi && barlines !== false) notes.push({ bar: true });
      pcs.forEach((p) => {
        if (p.trip) tuplets.push({ start: notes.length, count: 3 });
        p.d.forEach((code) => {
          const r = code.endsWith('r'), c = r ? code.slice(0, -1) : code, dur = comp || p.lit ? c : UNIT[s[1]][c];
          const x = mk((dur || 'q') + (r ? 'r' : ''), next());
          if (!x.rest && key && key !== 'C') x.accs = [''];
          notes.push(x);
        });
      });
    });
    return { notes, tuplets };
  }
  const DV = { w: 4, h: 2, q: 1, '8': 0.5, '16': 0.25, '32': 0.125 };
  const valOf = (x) => DV[x.dur] * (x.dots ? 1.5 : 1);

  // 1.1 อัตราจังหวะของห้อง (simple และ compound)
  function timeSigGen3() {
    return () => {
      const s = Math.random() < 0.55 ? pick(COMP3) : pick(SIMPLE3), comp = isComp(s);
      const clef = pick(['treble', 'bass']), key = pick(MKEYS);
      const pcs = comp ? barC(s[0] / 3, { needTri: true }) : bar3(s[0], s[1]);
      const { notes, tuplets } = renderBars(s, [pcs], walker(pool3(clef, key)), key);
      const alt = !comp && s[0] === 4 && s[1] === 4 && Math.random() < 0.3 ? 'C' : !comp && s[0] === 2 && s[1] === 2 && Math.random() < 0.3 ? 'C|' : null;
      // ตัวเลือกผิดยาวไม่เท่าห้องนี้ ยกเว้น “คู่ที่ยาวเท่ากัน” ของ compound (6/8 กับ 3/4 · 12/8 กับ 3/2) ซึ่งดูจากการจับกลุ่มละ 3 ได้ชัด
      const twin = comp ? SIMPLE3.find((x) => total(x) === total(s)) : null;
      const diff = shuffle(ALLSIG.filter((x) => x !== s && total(x) !== total(s)));
      const wrong = ((twin && Math.random() < 0.7) ? [twin] : []).concat(diff).slice(0, 3);
      const base = { clef, ...(key !== 'C' ? { key } : {}), beam: true, groups: grpOf(s), end: 'final', ...(tuplets.length ? { tuplets } : {}), notes };
      const why = wrong.map((w) => (w === twin
        ? [`${sl(w)} ยาวเท่ากัน (crotchet ${frx(total(w))} ตัว) แต่เป็น simple time ซึ่งจับกลุ่มตาม ${beatName(w)} ห้องนี้จับกลุ่มละ 3 quaver จึงเป็น compound`, `${sl(w)} lasts as long, but it is simple time, grouped in ${beatName(w)}s; this bar is grouped in threes`]
        : [`${sl(w)} ยาวห้องละ crotchet ${frx(total(w))} ตัว ไม่เท่ากับห้องนี้`, `${sl(w)} lasts ${frx(total(w))} crotchets, which does not fit this bar`]));
      const groupTh = comp ? `โน้ตจับกลุ่มละ 3 quaver แต่ละกลุ่มยาว dotted crotchet = 1 จังหวะ มี ${s[0] / 3} จังหวะ จึงเป็น compound ${KIND[s[0] / 3]}` : `จังหวะละ ${beatName(s)} มี ${s[0]} จังหวะ (${DESC(s)})`;
      const groupEn = comp ? `the notes are grouped in threes (dotted-crotchet beats), ${s[0] / 3} of them: compound ${KIND[s[0] / 3]}` : `the beat is a ${beatName(s)} and there are ${s[0]} of them (${DESC(s)})`;
      return {
        tag: tag('Rhythm'), q: 'Choose the correct time signature for this bar.', c: [sigLab(s, alt), ...wrong.map((w) => sl(w))], notation: base,
        ex: {
          qAlt: 'เลือกอัตราจังหวะที่ถูกต้องของห้องนี้',
          th: `ขั้นที่ 1: รวมค่าโน้ตทั้งห้องได้เท่ากับ crotchet ${frx(total(s))} ตัว\nขั้นที่ 2: ${groupTh}\nคำตอบ: ${sigLab(s, alt)}`,
          en: `Step 1: the whole bar lasts ${frx(total(s))} crotchets.\nStep 2: ${groupEn}.\nAnswer: ${sigLab(s, alt)}`,
          why: why.map((x) => x[0]), whyEn: why.map((x) => x[1]),
          tip: '6/8 กับ 3/4 ยาวเท่ากัน ต่างกันที่การแบ่ง: 6/8 = 2 จังหวะ จังหวะละ 3 quaver · 3/4 = 3 จังหวะ จังหวะละ 2 quaver', tipEn: '6/8 and 3/4 last the same time: 6/8 = two beats of three quavers; 3/4 = three beats of two quavers',
          img: [{ cap: `ใส่อัตราจังหวะ ${sigLab(s, alt)} แล้ว`, capEn: `With ${sigLab(s, alt)}`, n: { ...base, time: alt || sl(s) } }],
        },
      };
    };
  }

  // 1.4 บอกชนิดของอัตราจังหวะ (simple/compound · duple/triple/quadruple)
  function describeGen(simpleOnly) {
    return () => {
      const pool = simpleOnly ? SIMPLE3 : ALLSIG, s = pick(simpleOnly ? pool : (Math.random() < 0.5 ? COMP3 : SIMPLE3));
      const right = DESC(s), comp = isComp(s), n = beatsOf(s);
      const allD = ['simple duple', 'simple triple', 'simple quadruple', ...(simpleOnly ? [] : ['compound duple', 'compound triple', 'compound quadruple'])];
      const how = comp ? [`ตัวเลขล่าง 8 และตัวเลขบน ${s[0]} หารด้วย 3 ลงตัว → compound time จังหวะละ dotted crotchet (quaver 3 ตัว) · ${s[0]} ÷ 3 = ${n} จังหวะ → ${KIND[n]}`, `The top number ${s[0]} divides by 3 → compound time with dotted-crotchet beats; ${s[0]} ÷ 3 = ${n} beats → ${KIND[n]}`]
        : [`ตัวเลขบน ${s[0]} คือจำนวนจังหวะโดยตรง → simple time จังหวะละ ${beatName(s)} · ${s[0]} จังหวะ → ${KIND[n]}`, `The top number ${s[0]} is the number of beats → simple time, ${s[0]} ${beatName(s)} beats → ${KIND[n]}`];
      if (!simpleOnly && Math.random() < 0.35) {
        // แบบกลับด้าน: อัตราจังหวะใดเป็น … (มีคำตอบถูกตัวเดียว)
        const wrong = shuffle(ALLSIG.filter((x) => DESC(x) !== right)).sort((a, b) => (beatsOf(b) === n) - (beatsOf(a) === n) || (isComp(b) === comp) - (isComp(a) === comp)).slice(0, 3);
        return {
          tag: tag('Rhythm'), q: `Which time signature is ${right}?`, c: [sl(s), ...wrong.map(sl)],
          ex: {
            qAlt: `อัตราจังหวะใดเป็น ${right}`,
            th: `${how[0]}\nคำตอบ: ${sl(s)}`, en: `${how[1]}.\nAnswer: ${sl(s)}`,
            why: wrong.map((w) => `${sl(w)} เป็น ${DESC(w)}`), whyEn: wrong.map((w) => `${sl(w)} is ${DESC(w)}`),
            tip: 'compound: 6/8 (duple) 9/8 (triple) 12/8 (quadruple) · simple: ตัวเลขบน 2 3 4', tipEn: 'Compound: 6/8 duple, 9/8 triple, 12/8 quadruple · simple: top number 2, 3 or 4',
          },
        };
      }
      const alt = s[0] === 4 && s[1] === 4 && Math.random() < 0.25 ? 'C' : s[0] === 2 && s[1] === 2 && Math.random() < 0.25 ? 'C|' : null;
      // ตัวหลอก: จำนวนจังหวะเท่ากันแต่คนละประเภท · ประเภทเดียวกันแต่จำนวนจังหวะต่างกัน · กับดักอ่านตัวเลขบนเป็นจำนวนจังหวะ
      const trap = comp ? `simple ${KIND[s[0] === 6 ? 3 : s[0] === 12 ? 4 : 3]}` : null;
      const sameN = `${comp ? 'simple' : 'compound'} ${KIND[n]}`;
      const sameF = allD.filter((d) => d !== right && d.startsWith(comp ? 'compound' : 'simple'));
      const cands = [...new Set([...(simpleOnly ? [] : [sameN]), ...(trap ? [trap] : []), ...shuffle(sameF), ...shuffle(allD)])].filter((d) => d !== right && allD.includes(d));
      const wrong = cands.slice(0, 3);
      const what = (d) => { const [f, k] = d.split(' '); return f === 'compound' ? `${d} คืออัตราจังหวะแบบ ${({ duple: '6/8', triple: '9/8', quadruple: '12/8' })[k]}` : `${d} คือ ${({ duple: '2/4 หรือ 2/2', triple: '3/4 3/2 หรือ 3/8', quadruple: '4/4 หรือ 4/2' })[k]}`; };
      const whatEn = (d) => { const [f, k] = d.split(' '); return f === 'compound' ? `${d} is ${({ duple: '6/8', triple: '9/8', quadruple: '12/8' })[k]}` : `${d} is ${({ duple: '2/4 or 2/2', triple: '3/4, 3/2 or 3/8', quadruple: '4/4 or 4/2' })[k]}`; };
      return {
        tag: tag('Rhythm'), q: `Describe the time signature ${alt === 'C' ? 'C' : alt === 'C|' ? '¢' : sl(s)}.`, c: [right, ...wrong],
        ex: {
          qAlt: `อัตราจังหวะ ${alt === 'C' ? 'C' : alt === 'C|' ? '¢' : sl(s)} เป็นแบบใด`,
          th: `${alt === 'C' ? 'C = 4/4\n' : alt === 'C|' ? '¢ = 2/2\n' : ''}${how[0]}\nคำตอบ: ${right} (${KINDTH[KIND[n]]})`,
          en: `${alt === 'C' ? 'C = 4/4. ' : alt === 'C|' ? '¢ = 2/2. ' : ''}${how[1]}.\nAnswer: ${right}`,
          why: wrong.map(what), whyEn: wrong.map(whatEn),
          tip: 'simple: จังหวะแบ่งเป็น 2 ส่วน · compound: จังหวะแบ่งเป็น 3 ส่วน (dotted crotchet = quaver 3 ตัว)', tipEn: 'Simple beats divide into two; compound beats divide into three',
        },
      };
    };
  }

  // 1.3 ค่าโน้ตเทียบกัน (demisemiquaver และ dotted semiquaver)
  const VAL3 = { semibreve: 4, 'dotted minim': 3, minim: 2, 'dotted crotchet': 1.5, crotchet: 1, 'dotted quaver': 0.75, quaver: 0.5, 'dotted semiquaver': 0.375, semiquaver: 0.25, demisemiquaver: 0.125 };
  const VD3 = { semibreve: ['w', 0], 'dotted minim': ['h', 1], minim: ['h', 0], 'dotted crotchet': ['q', 1], crotchet: ['q', 0], 'dotted quaver': ['8', 1], quaver: ['8', 0], 'dotted semiquaver': ['16', 1], semiquaver: ['16', 0], demisemiquaver: ['32', 0] };
  const vNote3 = (name) => ({ keys: ['B4'], dur: VD3[name][0], ...(VD3[name][1] ? { dots: 1 } : {}) });
  const HM3 = [['demisemiquaver', 'dotted quaver'], ['demisemiquaver', 'crotchet'], ['demisemiquaver', 'dotted semiquaver'], ['demisemiquaver', 'quaver'], ['demisemiquaver', 'dotted crotchet'], ['demisemiquaver', 'semiquaver'], ['demisemiquaver', 'minim'], ['semiquaver', 'dotted crotchet'], ['demisemiquaver', 'dotted minim'], ['semiquaver', 'dotted minim'], ['quaver', 'dotted minim'], ['semiquaver', 'dotted quaver']];
  function howManyGen3() {
    return () => {
      const [uu, t] = pick(HM3), ans = VAL3[t] / VAL3[uu], img = Math.random() < 0.4, dotted = t.startsWith('dotted '), bse = t.replace('dotted ', '');
      const cnt = VAL3[bse] / VAL3[uu];
      const cand = shuffle([...new Set([ans - 1, ans + 1, ans + 2, ans - 2, ans * 2, ans / 2, cnt, cnt * 2])].filter((x) => x > 0 && Number.isInteger(x) && x !== ans)).slice(0, 3);
      const how = dotted ? [`${bse} 1 ตัว = ${uu} ${cnt} ตัว · จุดเพิ่มอีกครึ่งหนึ่งของค่าเดิม (${cnt / 2} ตัว) → ${cnt} + ${cnt / 2} = ${ans}`, `A ${bse} = ${cnt} ${uu}s; the dot adds half as much again (${cnt / 2}): ${cnt} + ${cnt / 2} = ${ans}`]
        : [`ค่าโน้ตแต่ละขั้นยาวเป็น 2 เท่าของขั้นถัดลงไป: ${t} 1 ตัว = ${uu} ${ans} ตัว`, `Each note value is twice the next one down: a ${t} = ${ans} ${uu}s`];
      const why = cand.map((w) => { const v = w * VAL3[uu], nm = Object.keys(VAL3).find((k) => Math.abs(VAL3[k] - v) < 1e-9); return [`${uu} ${w} ตัว${nm ? `เท่ากับ ${nm}` : 'ไม่เท่ากับค่าโน้ตในโจทย์'}`, `${w} ${uu}s ${nm ? `make a ${nm}` : 'do not match'}`]; });
      return {
        tag: tag('Rhythm'), q: img ? `How many ${uu}s are there in this note?` : `A ${t} is equal to how many ${uu}s?`, c: [String(ans), ...cand.map(String)],
        ...(img ? { notation: { clef: 'treble', notes: [vNote3(t)] } } : {}),
        ex: { qAlt: `${img ? 'โน้ตตัวนี้' : t} เท่ากับ ${uu} กี่ตัว`, th: `${img ? `โน้ตในโจทย์คือ ${t}\n` : ''}${how[0]}\nคำตอบ: ${ans}`, en: `${img ? `The note is a ${t}.\n` : ''}${how[1]}.\nAnswer: ${ans}`, why: why.map((x) => x[0]), whyEn: why.map((x) => x[1]), tip: 'crotchet = quaver 2 = semiquaver 4 = demisemiquaver 8 · demisemiquaver มีหาง 3 ชั้น', tipEn: 'Crotchet = 2 quavers = 4 semiquavers = 8 demisemiquavers; a demisemiquaver has three tails' },
      };
    };
  }

  // 1.7 เขียนใหม่ด้วยค่าโน้ตสองเท่าหรือครึ่งหนึ่ง (มี demisemiquaver แล้ว)
  const HALF3 = { '2/2': '2/4', '3/2': '3/4', '4/2': '4/4', '3/4': '3/8' }, DOUBLE3 = { '2/4': '2/2', '3/4': '3/2', '4/4': '4/2', '3/8': '3/4' };
  function rewriteGen3() {
    return () => {
      const half = Math.random() < 0.45, map = half ? HALF3 : DOUBLE3, src = pick(Object.keys(map)), dst = map[src];
      const [N, u] = src.split('/').map(Number), u2 = +dst.split('/')[1], clef = pick(['treble', 'bass']);
      const pcs = bar3(N, u, { noRest: true, noTrip: true, noE: u === 8 || u2 === 8 });
      const pool = nats(clef === 'treble' ? 'D4' : 'G2', clef === 'treble' ? 'F5' : 'B3');
      const ks = []; const nx = walker(pool); pcs.forEach((p) => p.d.forEach(() => ks.push(nx())));
      let ki = 0; const seq = () => ks[ki++ % ks.length];
      const orig = renderBars([N, u], [pcs], seq, 'C').notes; ki = 0;
      const right = renderBars([N, u2], [pcs], seq, 'C').notes; ki = 0;
      const lazy = right.slice(); lazy[lazy.length - 1] = { ...orig[orig.length - 1] };
      if (JSON.stringify(lazy) === JSON.stringify(right)) throw new Error('same');
      const opts = shuffle([{ n: right, t: dst, ok: true }, { n: right, t: src, th: `อัตราจังหวะยังเป็น ${src} ซึ่งต้องเปลี่ยนเป็น ${dst} ด้วย`, en: `the time signature should change to ${dst}` }, { n: lazy, t: dst, th: 'โน้ตตัวสุดท้ายยังไม่ได้แปลงค่า', en: 'the last note has not been changed' }]);
      const ci = opts.findIndex((o) => o.ok), wi = [0, 1, 2].filter((k) => k !== ci);
      const g2 = grpOf([N, u2]), g1 = grpOf([N, u]);
      return {
        tag: tag('Rhythm'), q: `Which shows this bar correctly rewritten using notes of ${half ? 'half' : 'twice'} the value?`, c: [L3[ci], ...wi.map((k) => L3[k])],
        notation: { multi: [{ label: 'โจทย์', n: { clef, time: src, beam: true, groups: g1, notes: orig } }, ...opts.map((o, k) => ({ label: L3[k], n: { clef, time: o.t, beam: true, groups: o.t === src ? g1 : g2, quiz: o.ok ? undefined : 'rewrite', notes: o.n } }))] },
        ex: {
          qAlt: `บรรทัดใดเขียนห้องนี้ใหม่ด้วยค่าโน้ต${half ? 'ครึ่งหนึ่ง' : 'สองเท่า'}ได้ถูกต้อง`,
          th: `${half ? 'ค่าโน้ตครึ่งหนึ่ง: minim → crotchet · crotchet → quaver · quaver → semiquaver · semiquaver → demisemiquaver' : 'ค่าโน้ตสองเท่า: demisemiquaver → semiquaver · semiquaver → quaver · quaver → crotchet · crotchet → minim'}\nอัตราจังหวะต้องเปลี่ยนตาม: ${src} → ${dst} (จำนวนจังหวะเท่าเดิม แต่ชนิดของจังหวะเปลี่ยน) = บรรทัด ${L3[ci]}`,
          en: `${half ? 'Half the value: minim → crotchet, crotchet → quaver, quaver → semiquaver, semiquaver → demisemiquaver' : 'Twice the value: demisemiquaver → semiquaver, semiquaver → quaver, quaver → crotchet, crotchet → minim'}.\nThe time signature changes too: ${src} → ${dst} = line ${L3[ci]}.`,
          why: wi.map((k) => `${L3[k]}: ${opts[k].th}`), whyEn: wi.map((k) => `${L3[k]}: ${opts[k].en}`),
          tip: 'ตัวเลขบนเท่าเดิม ตัวเลขล่างคูณหรือหาร 2 ตามค่าโน้ต · จุดยังอยู่ที่โน้ตตัวเดิม', tipEn: 'The top number stays; the bottom number doubles or halves; dots stay on the same notes',
        },
      };
    };
  }

  // 1.2 เติมเส้นกั้นห้อง (simple หรือ compound · บางข้อมีจังหวะยก)
  function barlineGen3(only) {
    return () => {
      const s = only === 'comp' ? pick(COMP3) : only === 'simple' ? pick(SIMPLE3) : (Math.random() < 0.5 ? pick(COMP3) : pick(SIMPLE3));
      const comp = isComp(s), [N, u] = s, ts = sl(s), clef = pick(['treble', 'bass']), key = pick(MKEYS);
      const nb = (comp ? N === 12 : N === 4) ? 2 : pick([2, 3]);
      const bars = Array.from({ length: nb }, () => (comp ? barC(N / 3) : bar3(N, u)));
      const miss = Math.floor(Math.random() * (nb - 1));
      const up = Math.random() < 0.45;
      const upP = comp ? pick([{ d: ['8'], b: 0, lit: true, th: 'quaver 1 ตัว', en: 'one quaver', q8: 1 }, { d: ['8', '8'], b: 0, lit: true, th: 'quaver 2 ตัว', en: 'two quavers', q8: 2 }]) : pick([P3[0], P3[1]]);
      const next = walker(pool3(clef, key));
      const notes = [], start = [], tuplets = [];
      if (up) { renderBars(s, [[upP]], next, key).notes.forEach((x) => notes.push(x)); notes.push({ bar: true }); }
      bars.forEach((pcs, bi) => {
        if (bi > 0 && bi - 1 !== miss) notes.push({ bar: true });
        start.push(notes.length);
        const r = renderBars(s, [pcs], next, key);
        r.tuplets.forEach((t) => tuplets.push({ ...t, start: t.start + notes.length }));
        r.notes.forEach((x) => notes.push(x));
      });
      const ans = start[miss + 1];
      const inTrip = (i) => tuplets.some((t) => i > t.start && i < t.start + t.count);
      const lo = start[miss] + 1, hi = miss + 2 < nb ? start[miss + 2] - 2 : notes.length - 1;
      const cands = []; for (let i = lo; i <= hi; i++) if (i !== ans && !notes[i].bar && !inTrip(i)) cands.push(i);
      const near = cands.sort((a, b) => Math.abs(a - ans) - Math.abs(b - ans));
      const picks = [near.find((i) => i < ans), near.find((i) => i > ans)].filter((x) => x !== undefined);
      near.forEach((i) => { if (picks.length < 2 && !picks.includes(i)) picks.push(i); });
      if (picks.length < 2) throw new Error('few');
      const marks = [ans, ...picks.slice(0, 2)].sort((a, b) => a - b), plain = notes.slice();
      marks.forEach((i, k) => { notes[i] = { ...notes[i], txtAbove: L3[k] }; });
      const ansL = L3[marks.indexOf(ans)], wrongL = L3.filter((x) => x !== ansL);
      const isT = (i) => tuplets.some((t) => i >= t.start && i < t.start + t.count);
      const crotchetsTo = (i) => { let s2 = 0; for (let j = start[miss]; j < i; j++) if (!notes[j].bar) s2 += valOf(notes[j]) * (isT(j) ? 2 / 3 : 1); return s2; };
      const unitTo = (i) => (comp ? crotchetsTo(i) * 2 : crotchetsTo(i) * u / 4);   // compound นับเป็น quaver · simple นับเป็นจังหวะ
      const unitTh = comp ? 'quaver' : `จังหวะ ${beatName(s)}`, unitEn = comp ? 'quavers' : `${beatName(s)} beats`, need = comp ? N : N;
      const fixed = plain.slice(); fixed.splice(ans, 0, { bar: true });
      const fixedT = tuplets.map((t) => (t.start >= ans ? { ...t, start: t.start + 1 } : t));
      const why = wrongL.map((l) => { const v = unitTo(marks[L3.indexOf(l)]); return [`ถ้าวางหน้าโน้ต ${l} ห้องนั้นจะมี ${frx(v)} ${unitTh} ไม่ใช่ ${need}`, `Before note ${l}, that bar would have ${frx(v)} ${unitEn}, not ${need}`]; });
      const barNo = miss + 1 + (up ? 1 : 0);
      const head = comp ? `${ts} = ห้องละ ${N} quaver (${N / 3} จังหวะ dotted crotchet)` : `${ts} = ห้องละ ${N} จังหวะ จังหวะละ ${beatName(s)}`;
      const headEn = comp ? `${ts} = ${N} quavers (${N / 3} dotted-crotchet beats) in a bar` : `${ts} = ${N} ${beatName(s)} beats in a bar`;
      const upTh = up ? `\nห้องแรกเป็นจังหวะยก (upbeat): ${upP.th} ก่อนจังหวะแรกของห้องเต็ม จึงสั้นกว่าห้องอื่น ไม่ต้องนับรวม` : '';
      const upEn = up ? `\nThe first bar is an upbeat (${upP.en}), so it is shorter than a full bar.` : '';
      const base = { clef, time: ts, ...(key !== 'C' ? { key } : {}), beam: true, groups: grpOf(s), end: 'final', ...(up ? { upbeat: true } : {}) };
      return {
        tag: tag('Rhythm'), q: 'One bar-line is missing from this melody. Where should it go?',
        c: [`just before note ${ansL}`, ...wrongL.map((l) => `just before note ${l}`)],
        notation: { ...base, quiz: 'missing-barline', ...(tuplets.length ? { tuplets } : {}), notes },
        ex: {
          qAlt: 'ทำนองนี้ขาดเส้นกั้นห้องไป 1 เส้น ต้องวางไว้หน้าโน้ตที่มีป้ายตัวใด',
          th: `ขั้นที่ 1: ${head}${upTh}\nขั้นที่ 2: นับห้องที่ ${barNo}: ${bars[miss].map((p) => p.th).join(' + ')} = ${comp ? `${N / 3} จังหวะ (${N} quaver)` : `${N} จังหวะ`}${bars[miss].some((p) => p.trip) ? ' (triplet 3 ตัวนับเป็น 1 จังหวะ)' : ''}\nขั้นที่ 3: ครบห้องพอดีก่อนโน้ต ${ansL}\nคำตอบ: just before note ${ansL}`,
          en: `Step 1: ${headEn}.${upEn}\nStep 2: count bar ${barNo}: ${bars[miss].map((p) => p.en).join(' + ')} = a full bar.\nStep 3: the bar is full just before note ${ansL}.\nAnswer: just before note ${ansL}`,
          why: why.map((x) => x[0]), whyEn: why.map((x) => x[1]),
          tip: comp ? 'compound time นับเป็น quaver ง่ายที่สุด: 6/8 = 6 ตัว · 9/8 = 9 ตัว · 12/8 = 12 ตัว (dotted crotchet = 3 · crotchet = 2)' : 'นับเป็นจังหวะตามตัวเลขล่าง และ triplet 3 ตัวเท่ากับ 2 ตัว',
          tipEn: comp ? 'Count compound time in quavers: 6/8 = 6, 9/8 = 9, 12/8 = 12 (dotted crotchet = 3, crotchet = 2)' : 'Count in the beat of the bottom number; three triplet notes take the time of two',
          img: [{ cap: 'เติมเส้นกั้นห้องแล้ว', capEn: 'With the bar-line added', n: { ...base, ...(fixedT.length ? { tuplets: fixedT } : {}), notes: fixed } }],
        },
      };
    };
  }

  /* ================= 2 PITCH ================= */
  function noteGen3() {
    return () => {
      const clef = pick(['treble', 'bass']), C = CL[clef];
      const all = nats(R3[clef][0], R3[clef][1]);
      const ledger = all.filter((n) => dIndex(n) < dIndex(clef === 'treble' ? 'D4' : 'F2') || dIndex(n) > dIndex(clef === 'treble' ? 'G5' : 'B3'));
      const far = ledger.filter((n) => dIndex(n) <= dIndex(clef === 'treble' ? 'G3' : 'B1') || dIndex(n) >= dIndex(clef === 'treble' ? 'D6' : 'F4'));
      const nat = Math.random() < 0.35 ? pick(far) : Math.random() < 0.6 ? pick(ledger) : pick(all);
      let kind = pick(['nat', 'acc', 'acc', 'key', 'key']), key = null, acc = '';
      if (kind === 'acc') { acc = pick(['#', 'b']); if (acc === 'b' && 'CF'.includes(nat[0])) acc = '#'; if (acc === '#' && 'EB'.includes(nat[0]) && Math.random() < 0.5) acc = 'b'; }
      if (kind === 'key') { const ks = ['E', 'Ab', 'A', 'Eb', 'D', 'Bb', 'G', 'F'].filter((k) => sigOf(k)[nat[0]]); if (!ks.length) kind = 'nat'; else { key = pick(ks); acc = sigOf(key)[nat[0]]; } }
      const note = withAcc(nat, acc), name = pc(note), Lt = nat[0], li = LETTERS.indexOf(Lt), s = SYM[acc];
      const otherL = clef === 'treble' ? LETTERS[(li + 2) % 7] : LETTERS[(li + 5) % 7];
      const cands = [];
      if (acc === '#' && 'EB'.includes(Lt)) cands.push([Lt === 'E' ? 'F' : 'C', [`${Lt === 'E' ? 'F' : 'C'}: เสียงเดียวกันบนเปียโน แต่โน้ตอยู่ตำแหน่งของ ${Lt} ชื่อจึงต้องเป็น ${name}`, `${Lt === 'E' ? 'F' : 'C'} sounds the same, but the note is written on ${Lt}, so it is ${name}`]]);
      if (kind !== 'nat') cands.push([Lt, kind === 'key' ? [`${Lt}: ลืมดู key signature ซึ่งมี ${Lt}${s}`, `${Lt}: the key signature has ${Lt}${s}`] : [`${Lt}: ลืมเครื่องหมายหน้าโน้ต`, `${Lt}: the accidental was missed`]]);
      shuffle([[otherL + s, [`${otherL}${s}: เป็นชื่อของตำแหน่งนี้ใน${clef === 'treble' ? 'กุญแจฟา' : 'กุญแจซอล'}`, `${otherL}${s} is this position in the ${clef === 'treble' ? 'bass' : 'treble'} clef`]], [LETTERS[(li + 1) % 7] + s, [`${LETTERS[(li + 1) % 7]}${s}: สูงกว่า 1 ขั้น (นับเส้นน้อยผิด)`, `${LETTERS[(li + 1) % 7]}${s} is one step too high`]], [LETTERS[(li + 6) % 7] + s, [`${LETTERS[(li + 6) % 7]}${s}: ต่ำกว่า 1 ขั้น (นับเส้นน้อยผิด)`, `${LETTERS[(li + 6) % 7]}${s} is one step too low`]]]).forEach((c) => cands.push(c));
      const wrong = []; cands.forEach((c) => { if (c[0] !== name && wrong.length < 3 && !wrong.some((w) => w[0] === c[0])) wrong.push(c); });
      const [pTh, pEn] = posOf3(nat, clef);
      return {
        tag: tag('Pitch'), q: 'Choose the correct name of this note.', c: [name, ...wrong.map((w) => w[0])],
        notation: { clef, ...(key ? { key } : {}), notes: [W(note, key ? { accs: [''] } : {})] },
        ex: {
          qAlt: 'เลือกชื่อที่ถูกต้องของโน้ตตัวนี้',
          th: `ขั้นที่ 1: ${C.th} ${C.refTh}\nขั้นที่ 2: โน้ตอยู่ที่${pTh} → ${Lt}${kind === 'acc' ? `\nขั้นที่ 3: มี${ACCTH[acc]}หน้าโน้ต → ${name}` : ''}${kind === 'key' ? `\nขั้นที่ 3: key signature มี ${Lt}${s} → ${name}` : ''}\nคำตอบ: ${name}`,
          en: `Step 1: ${C.en}: ${C.refEn}.\nStep 2: the note is on ${pEn} → ${Lt}.${kind === 'acc' ? `\nStep 3: it has a ${ACCEN[acc]} → ${name}.` : ''}${kind === 'key' ? `\nStep 3: the key signature has ${Lt}${s} → ${name}.` : ''}\nAnswer: ${name}`,
          why: wrong.map((w) => w[1][0]), whyEn: wrong.map((w) => w[1][1]),
          tip: LEDGER[clef][0], tipEn: LEDGER[clef][1],
        },
      };
    };
  }
  function clefForGen3() {
    return () => {
      const pos = pick(nats('F3', 'E6')), bassNat = fromDIndex(dIndex(pos) - 12), ans = pick(['treble', 'bass']), other = ans === 'treble' ? 'bass' : 'treble';
      const named = (ans === 'treble' ? pos : bassNat)[0];
      const [pTh, pEn] = posOf3(pos, 'treble');
      return {
        tag: tag('Pitch'), q: `Which clef is needed to make this note ${named}?`, c: [`${ans} clef`, `${other} clef`],
        notation: { clef: 'none', notes: [W(pos)] },
        ex: {
          qAlt: `ต้องใส่กุญแจอะไรโน้ตตัวนี้จึงจะเป็น ${named}`,
          th: `โน้ตอยู่ที่${pTh}\nถ้าใส่กุญแจซอลคือ ${pos[0]} · ถ้าใส่กุญแจฟาคือ ${bassNat[0]}\nโจทย์ต้องการ ${named} จึงใช้${ans === 'treble' ? 'กุญแจซอล' : 'กุญแจฟา'}`,
          en: `The note is on ${pEn}.\nTreble clef: ${pos[0]} · bass clef: ${bassNat[0]}.\nWe want ${named}, so the ${ans} clef is needed.`,
          why: [`ถ้าใส่${other === 'treble' ? 'กุญแจซอล' : 'กุญแจฟา'}จะเป็น ${(other === 'treble' ? pos : bassNat)[0]}`], whyEn: [`With the ${other} clef it would be ${(other === 'treble' ? pos : bassNat)[0]}`],
          tip: 'ตำแหน่งเดียวกัน ชื่อในกุญแจฟาสูงกว่ากุญแจซอล 2 ตัวอักษร (บนเส้นน้อยก็เช่นกัน)', tipEn: 'On the same line or space, the bass-clef name is two letters higher (ledger lines too)',
          img: [{ cap: `กุญแจซอล = ${pos[0]} · กุญแจฟา = ${bassNat[0]}`, capEn: `Treble = ${pos[0]} · bass = ${bassNat[0]}`, n: { multi: [{ label: pos[0], n: { clef: 'treble', notes: [W(pos)] } }, { label: bassNat[0], n: { clef: 'bass', notes: [W(bassNat)] } }] } }],
        },
      };
    };
  }
  // 2.2 เทียบห้องสองห้อง: เสียงเดิม · สูงขึ้นหนึ่ง octave · ต่ำลงหนึ่ง octave (จริงหรือเท็จ)
  const SAY = { same: 'at the same pitch as', up: 'one octave higher than', down: 'one octave lower than' };
  const RELTH = (r, b, a) => (r === 'same' ? `${b} เสียงเดียวกับ${a}` : `${b} ${r === 'up' ? 'สูง' : 'ต่ำ'}กว่า${a} หนึ่ง octave`);
  function compareGen3() {
    return () => {
      const c1 = pick(['treble', 'bass']), c2 = Math.random() < 0.7 ? (c1 === 'treble' ? 'bass' : 'treble') : c1;
      const pool = c1 === 'treble' ? nats('C4', 'E5') : nats('E2', 'C4'), nx = walker(pool), mel = [nx(), nx(), nx()];
      const rel = c2 === c1 ? pick(['up', 'down']) : pick(['same', 'up', 'down']), sh = { same: 0, up: 7, down: -7 }[rel];
      const cand = mel.map((k) => fromDIndex(dIndex(k) + sh));
      if (!cand.every((k) => inR(c2, k))) throw new Error('range');
      const said = Math.random() < 0.5 ? rel : pick(['same', 'up', 'down'].filter((x) => x !== rel && !(c1 === c2 && x === 'same')));
      const truth = said === rel, nm = (a) => a.map((k) => k).join(' ');
      return {
        tag: tag('Pitch'), q: `Bar B is written ${SAY[said]} bar A. True or false?`, c: TF(truth),
        notation: { multi: [{ label: 'A', n: { clef: c1, time: '3/4', notes: mel.map((k) => ({ keys: [k], dur: 'q' })) } }, { label: 'B', n: { clef: c2, time: '3/4', notes: cand.map((k) => ({ keys: [k], dur: 'q' })) } }] },
        ex: {
          qAlt: `${RELTH(said, 'ห้อง B เขียน', 'ห้อง A')} จริงหรือเท็จ`,
          th: `อ่านชื่อพร้อม octave (4 = octave ของ middle C)\nA (${c1 === 'treble' ? 'กุญแจซอล' : 'กุญแจฟา'}): ${nm(mel)}\nB (${c2 === 'treble' ? 'กุญแจซอล' : 'กุญแจฟา'}): ${nm(cand)}\n${RELTH(rel, 'B', ' A')} → ข้อความนี้${truth ? 'ถูก' : 'ผิด'}`,
          en: `Name every note with its octave (4 = the octave of middle C).\nA: ${nm(mel)} · B: ${nm(cand)}.\nB is written ${SAY[rel]} A, so the statement is ${truth ? 'true' : 'false'}.`,
          why: [truth ? 'ข้อความถูกต้อง' : RELTH(rel, 'B', ' A')], whyEn: [truth ? 'The statement is correct' : `B is ${SAY[rel]} A`],
          tip: 'อย่าเทียบจากตำแหน่งบนบรรทัด ให้เทียบจาก middle C หรือเลข octave ของแต่ละตัว', tipEn: 'Never compare positions on the staves; compare each note with middle C',
        },
      };
    };
  }
  // 2.4 ย้ายทำนองลงหรือขึ้นหนึ่ง octave ไปอีกกุญแจ
  function octaveGen3() {
    return () => {
      const from = pick(['treble', 'bass']), to = from === 'treble' ? 'bass' : 'treble', dir = from === 'treble' ? 'lower' : 'higher', sh = from === 'treble' ? -7 : 7;
      const useKey = Math.random() < 0.5, key = useKey ? pick(['G', 'D', 'F', 'Bb', 'A', 'Eb', 'E', 'Ab']) : 'C';
      const pool = from === 'treble' ? nats('C4', 'C5') : nats('C3', 'C4'), nx = walker(pool), N = pick([3, 4]);
      const mel = Array.from({ length: N }, () => nx());
      const mkN = (arr) => arr.map((k) => ({ keys: [withAcc(k, sigOf(key)[k[0]])], dur: 'q', ...(key !== 'C' ? { accs: [''] } : {}) }));
      const right = mel.map((k) => fromDIndex(dIndex(k) + sh));
      const wrongs = [
        { a: mel.map((k) => fromDIndex(dIndex(k) + (from === 'treble' ? -12 : 12))), th: 'ลอกตำแหน่งเดิมบนบรรทัด ชื่อโน้ตจึงเปลี่ยน', en: 'it copies the positions on the stave, so the note names change' },
        { a: mel.map((k) => fromDIndex(dIndex(k) + 2 * sh)), th: `ย้ายไป 2 octave ไม่ใช่ 1 octave`, en: 'it moves two octaves, not one' },
        { a: mel.slice(), th: 'ยังเป็นเสียงเดิม ไม่ได้ย้าย octave', en: 'it is still at the same pitch' },
      ].filter((w) => w.a.every((k) => inR(to, k)));
      if (wrongs.length < 2) throw new Error('range');
      const opts = shuffle([{ a: right, ok: true }, ...shuffle(wrongs).slice(0, 2)]), ci = opts.findIndex((o) => o.ok), wi = [0, 1, 2].filter((x) => x !== ci);
      const ts = `${N}/4`, kk = key !== 'C' ? { key } : {}, nameOf = (k) => pc(withAcc(k, sigOf(key)[k[0]])) + k.slice(-1);
      return {
        tag: tag('Pitch'), q: `Which shows this melody rewritten one octave ${dir} in the ${to} clef?`, c: [L3[ci], ...wi.map((x) => L3[x])],
        notation: { multi: [{ label: 'โจทย์', n: { clef: from, time: ts, ...kk, notes: mkN(mel) } }, ...opts.map((o, i) => ({ label: L3[i], n: { clef: to, time: ts, ...kk, notes: mkN(o.a) } }))] },
        ex: {
          qAlt: `บรรทัดใดเขียนทำนองนี้${dir === 'lower' ? 'ต่ำลง' : 'สูงขึ้น'}หนึ่ง octave ใน${to === 'bass' ? 'กุญแจฟา' : 'กุญแจซอล'}`,
          th: `ทำนองโจทย์: ${mel.map(nameOf).join(' ')}\nย้าย${dir === 'lower' ? 'ลง' : 'ขึ้น'}หนึ่ง octave ชื่อโน้ตเหมือนเดิมทุกตัว แค่เลข octave ${dir === 'lower' ? 'ลด' : 'เพิ่ม'} 1: ${right.map(nameOf).join(' ')}${key !== 'C' ? `\nkey signature เหมือนเดิม (${sigList(key).join(' ')})` : ''} = บรรทัด ${L3[ci]}`,
          en: `The melody: ${mel.map(nameOf).join(' ')}.\nOne octave ${dir}: same letter names, octave number ${dir === 'lower' ? 'minus' : 'plus'} one: ${right.map(nameOf).join(' ')} = line ${L3[ci]}.`,
          why: wi.map((x) => `${L3[x]}: ${opts[x].th}`), whyEn: wi.map((x) => `${L3[x]}: ${opts[x].en}`),
          tip: 'ย้าย octave ระหว่างกุญแจซอลกับกุญแจฟา: middle C ในกุญแจซอล (เส้นน้อยใต้บรรทัด) ต่ำลงหนึ่ง octave = ช่องที่ 2 ของกุญแจฟา', tipEn: 'Middle C in the treble clef, one octave lower, is the second space of the bass clef',
        },
      };
    };
  }

  /* ================= 3 KEYS AND SCALES ================= */
  const KP = { treble: { F: 'F5', C: 'C5', G: 'G5', D: 'D5', B: 'B4', E: 'E5', A: 'A4' }, bass: { F: 'F3', C: 'C3', G: 'G3', D: 'D3', B: 'B2', E: 'E3', A: 'A2' } };
  const KLOW = { treble: { E: 'E4', G: 'G4', F: 'F4', D: 'D4' }, bass: { G: 'G2', A: 'A3', F: 'F2', B: 'B3' } };
  const NEXTK = { C: null, G: 'D', D: 'A', A: 'E', F: 'Bb', Bb: 'Eb', Eb: 'Ab' };
  function keySigPicGen3() {
    return () => {
      const k = Math.random() < 0.7 ? pick(KEYS3.filter((x) => sigList(sigKey(x)).length >= 2)) : pick(KEYS3.filter((x) => sigList(sigKey(x)).length >= 1));
      const maj = sigKey(k), clef = pick(['treble', 'bass']), P = KP[clef];
      const list = sigList(maj).map((x) => [x[0], x.endsWith('♯') ? '#' : 'b']);
      const g = (arr) => arr.map(([l, a, pos]) => ({ keys: [pos || P[l]], dur: 'q', accs: [a], ghost: true }));
      const wr = [];
      if (list.length > 1) { const sw = list.slice(); [sw[0], sw[1]] = [sw[1], sw[0]]; wr.push({ v: g(sw), th: `เรียงผิด ต้องเริ่มที่ ${list[0][0]}${SYM[list[0][1]]}`, en: `wrong order: it must start with ${list[0][0]}${SYM[list[0][1]]}` }); wr.push({ v: g(list.slice(0, -1)), th: `ขาด ${list[list.length - 1][0]}${SYM[list[list.length - 1][1]]}`, en: `${list[list.length - 1][0]}${SYM[list[list.length - 1][1]]} is missing` }); }
      const low = list.find(([l]) => KLOW[clef][l]);
      if (low) wr.push({ v: g(list.map(([l, a]) => [l, a, l === low[0] ? KLOW[clef][l] : null])), th: `${low[0]}${SYM[low[1]]} อยู่ผิดตำแหน่ง (${posOf3(KLOW[clef][low[0]], clef)[0]})`, en: `${low[0]}${SYM[low[1]]} is in the wrong place` });
      wr.push({ v: g(list.map(([l, a]) => [l, a === '#' ? 'b' : '#'])), th: `ใช้${list[0][1] === '#' ? 'แฟลต' : 'ชาร์ป'}แทน${list[0][1] === '#' ? 'ชาร์ป' : 'แฟลต'}`, en: `it uses ${list[0][1] === '#' ? 'flats' : 'sharps'} instead of ${list[0][1] === '#' ? 'sharps' : 'flats'}` });
      if (list.length < 4 && NEXTK[maj]) { const more = sigList(NEXTK[maj]).map((x) => [x[0], x.endsWith('♯') ? '#' : 'b']); wr.push({ v: g(more), th: `มีเครื่องหมาย ${more.length} ตัว มากเกินไป 1 ตัว`, en: `it has ${more.length} accidentals, one too many` }); }
      const opts = shuffle([{ v: g(list), ok: true }, ...shuffle(wr).slice(0, 3)]), LL = ['A', 'B', 'C', 'D'].slice(0, opts.length), ci = opts.findIndex((o) => o.ok), wi = LL.map((_, i) => i).filter((i) => i !== ci);
      const minor = k[1] === 'minor';
      return {
        tag: tag('Keys & scales'), q: `Which is the correctly written key signature of ${KName(k)}?`, c: [LL[ci], ...wi.map((i) => LL[i])],
        notation: { multi: opts.map((o, i) => ({ label: LL[i], n: { clef, notes: o.v } })) },
        ex: {
          qAlt: `ข้อใดเขียน key signature ของ ${KName(k)} ได้ถูกต้อง`,
          th: `${minor ? `${KName(k)} ใช้ key signature เดียวกับ ${KN(maj)} (คู่สัมพันธ์)\n` : ''}${KN(maj)} มี ${sigList(maj).join(' ')} เรียงตามลำดับ${list[0][1] === '#' ? 'ชาร์ป F C G D' : 'แฟลต B E A D'} และวางบนเส้นหรือช่องของโน้ตนั้นพอดี = ข้อ ${LL[ci]}`,
          en: `${minor ? `${KName(k)} uses the key signature of ${KN(maj)}.\n` : ''}${KN(maj)} has ${sigList(maj).join(' ')}, in the order ${list[0][1] === '#' ? 'F C G D' : 'B E A D'}, each on its own line or space = ${LL[ci]}.`,
          why: wi.map((i) => `${LL[i]}: ${opts[i].th}`), whyEn: wi.map((i) => `${LL[i]}: ${opts[i].en}`),
          tip: 'ชาร์ป F C G D A E B · แฟลต B E A D G C F · ไมเนอร์ใช้ key signature ของเมเจอร์ที่อยู่สูงขึ้นไป minor 3rd', tipEn: 'Sharps F C G D A E B · flats B E A D G C F · a minor key uses the signature of the major a minor 3rd above',
          img: [{ cap: `${KName(k)} ใน${CL[clef].th}`, capEn: `${KName(k)} in the ${CL[clef].en}`, n: { clef, key: maj } }],
        },
      };
    };
  }
  // 3.3 ทำนองไม่มี key signature: โน้ตตัวไหนต้องเติมเครื่องหมาย / ไม่ต้องเติม (ไมเนอร์ใช้ขั้นที่ 7 ที่ยกขึ้น)
  function needAccGen3() {
    return () => {
      const k = Math.random() < 0.6 ? pick(MINORS.filter((x) => x[0] !== 'A')) : pick(KEYS3.filter((x) => x[1] === 'major' && x[0] !== 'C'));
      const clef = pick(['treble', 'bass']), minor = k[1] === 'minor';
      const sig = sigOf(sigKey(k)), need = { ...sig };
      if (minor) { const r = scaleUp(ton('treble', k), 'harmonic')[6]; need[r[0]] = parse(r).acc || 'n'; }
      const sp = Object.keys(need).filter((l) => need[l] !== 'n' && need[l]);
      const mode = sp.length >= 3 && Math.random() < 0.55 ? 'not' : 'need';
      if (!sp.length) throw new Error('none');
      const lo = clef === 'treble' ? 'C4' : 'F2', hi = clef === 'treble' ? 'G5' : 'C4';
      const ok = nats(lo, hi).filter((n) => !sp.includes(n[0]));
      const next = walker(ok), N = pick([3, 4]), notes = [];
      [bar3(N, 4, { noRest: true, noTrip: true, noE: true, noQ: true }), bar3(N, 4, { noRest: true, noTrip: true, noE: true, noQ: true })].forEach((pcs, bi) => { if (bi) notes.push({ bar: true }); renderBars([N, 4], [pcs], next, 'C').notes.forEach((x) => notes.push(x)); });
      const idx = notes.map((x, i) => (x.bar ? -1 : i)).filter((i) => i > 0);
      if (idx.length < 6) throw new Error('short');
      const nearL = (L, ref) => nats(lo, hi).filter((n) => n[0] === L).sort((a, b) => Math.abs(dIndex(a) - dIndex(ref)) - Math.abs(dIndex(b) - dIndex(ref)))[0];
      const chosen = shuffle(idx.slice(0, -1)).slice(0, 4).sort((a, b) => a - b);
      let specIdx;
      if (mode === 'need') specIdx = [pick(chosen)]; else { const plainI = pick(chosen); specIdx = chosen.filter((i) => i !== plainI); }
      const specL = {};
      specIdx.forEach((i, x) => { const L = sp[x % sp.length]; specL[i] = L; notes[i] = { ...notes[i], keys: [nearL(L, notes[i].keys[0])] }; });
      const plain = notes.slice(); chosen.forEach((i, x) => { notes[i] = { ...notes[i], txtAbove: L3.concat(['D'])[x] }; });
      const LL = ['A', 'B', 'C', 'D'], lab = (i) => LL[chosen.indexOf(i)];
      const ansI = mode === 'need' ? specIdx[0] : chosen.find((i) => !specIdx.includes(i)), ansL = lab(ansI), wl = LL.filter((l) => l !== ansL);
      const fixed = plain.map((x, i) => (specL[i] ? { ...x, keys: [withAcc(x.keys[0], need[specL[i]])] } : x));
      const accTxt = sp.map((l) => `${l}${SYM[need[l]]}`).join(' ');
      const r7 = minor ? scaleUp(ton('treble', k), 'harmonic')[6] : null;
      return {
        tag: tag('Keys & scales'), q: `This melody is in ${KName(k)}, but the key signature has been left out. Which marked note ${mode === 'need' ? 'needs' : 'does NOT need'} an accidental?`, c: [ansL, ...wl],
        notation: { clef, time: `${N}/4`, end: 'final', beam: true, groups: ['1/4'], notes },
        ex: {
          qAlt: `ทำนองนี้อยู่ในคีย์ ${KName(k)} แต่ไม่ได้เขียน key signature โน้ตที่มีป้ายตัวใด${mode === 'need' ? 'ต้องเติม' : 'ไม่ต้องเติม'}เครื่องหมาย`,
          th: `${KName(k)}: key signature ${sigDesc(k)}${minor ? ` และขั้นที่ 7 ต้องยกเป็น ${pcN(r7)} (harmonic minor)` : ''}\nโน้ตที่ต้องมีเครื่องหมายในคีย์นี้: ${accTxt}\n${mode === 'need' ? `โน้ต ${ansL} คือ ${plain[ansI].keys[0][0]} ต้องเป็น ${plain[ansI].keys[0][0]}${SYM[need[plain[ansI].keys[0][0]]]}` : `โน้ต ${ansL} คือ ${plain[ansI].keys[0][0]} ซึ่งไม่ต้องมีเครื่องหมาย ส่วนตัวอื่นต้องเติมทั้งหมด`}\nคำตอบ: ${ansL}`,
          en: `${KName(k)}: key signature ${sigDescEn(k)}${minor ? `, plus the raised 7th ${pcN(r7)} (harmonic minor)` : ''}.\nNotes that need accidentals: ${accTxt}.\nAnswer: ${ansL}`,
          why: wl.map((l) => { const i = chosen[LL.indexOf(l)], L = plain[i].keys[0][0]; return specL[i] ? `${l} คือ ${L} ซึ่งต้องเป็น ${L}${SYM[need[L]]}` : `${l} คือ ${L} ซึ่งไม่ต้องเติมเครื่องหมาย`; }),
          whyEn: wl.map((l) => { const i = chosen[LL.indexOf(l)], L = plain[i].keys[0][0]; return specL[i] ? `${l} is ${L}, which must be ${L}${SYM[need[L]]}` : `${l} is ${L}, which needs no accidental`; }),
          tip: MINFACT, tipEn: MINFACTEN,
          img: [{ cap: 'เติมเครื่องหมายแล้ว', capEn: 'With the accidentals added', n: { clef, time: `${N}/4`, end: 'final', beam: true, groups: ['1/4'], notes: fixed } }],
        },
      };
    };
  }
  // 3.4 ทำนองนี้อยู่ในคีย์อะไร
  function melodyKeyGen3() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), maj = sigKey(k), minor = k[1] === 'minor', t0 = ton(clef, k);
      let ks, mel = false;
      if (!minor) { const sc = scaleUp(t0, 'major'); ks = pick([[0, 2, 4, 2, 6, 7], [4, 5, 4, 2, 1, 0], [0, 1, 2, 3, 1, 0], [7, 6, 5, 4, 2, 0]]).map((i) => sc[i]); }
      else if (Math.random() < 0.5) { const sc = scaleUp(t0, 'harmonic'); ks = pick([[0, 2, 4, 2, 6, 7], [4, 3, 2, 1, 6, 7], [0, 1, 2, 3, 6, 7], [2, 1, 0, 4, 6, 7]]).map((i) => sc[i]); }
      else { const sc = scaleUp(t0, 'melodic', 'asc'); mel = true; ks = pick([[0, 2, 4, 5, 6, 7], [2, 3, 4, 5, 6, 7]]).map((i) => sc[i]); }
      if (ks.some((x) => !x)) throw new Error('scale');
      const K2 = (x, d) => { const p = parse(x), inSig = (sigOf(maj)[p.letter] || '') === (p.acc || ''); return { keys: [x], dur: d || 'q', accs: [inSig ? '' : (p.acc || 'n')] }; };
      const notes = [K2(ks[0]), K2(ks[1]), K2(ks[2]), K2(ks[3]), { bar: true }, K2(ks[4], 'h'), K2(ks[5], 'h')];
      const twin = minor ? [maj, 'major'] : [RELMIN[maj], 'minor'];
      const others = shuffle(KEYS3.filter((x) => KName(x) !== KName(k) && KName(x) !== KName(twin))).slice(0, 2);
      const c = [KName(k), KName(twin), ...others.map(KName)];
      const raisedTxt = minor ? (mel ? `มี ${pcN(ks[3])} และ ${pcN(ks[4])} ซึ่งเป็นขั้นที่ 6 และ 7 ที่ยกขึ้น (melodic minor ขาขึ้น)` : `มี ${pcN(scaleUp(t0, "harmonic")[6])} ซึ่งเป็นขั้นที่ 7 ที่ยกขึ้น`) : '';
      return {
        tag: tag('Keys & scales'), q: 'What is the key of this melody?', c,
        notation: { clef, ...(maj !== 'C' ? { key: maj } : {}), time: '4/4', end: 'final', notes },
        ex: {
          qAlt: 'ทำนองนี้อยู่ในคีย์อะไร',
          th: `ขั้นที่ 1: key signature ${sigDesc(k)} = ${KN(maj)} หรือ ${pretty(RELMIN[maj])} minor\nขั้นที่ 2: ${minor ? `${raisedTxt} → คีย์ไมเนอร์` : `ไม่มีเครื่องหมายจรของขั้นที่ 7 ที่ยกขึ้นของ ${pretty(RELMIN[maj])} minor → คีย์เมเจอร์`}\nขั้นที่ 3: ทำนองจบที่ ${pc(ks[5])} ซึ่งเป็นโทนิก\nคำตอบ: ${KName(k)}`,
          en: `Step 1: the key signature (${sigDescEn(k)}) means ${KN(maj)} or ${pretty(RELMIN[maj])} minor.\nStep 2: ${minor ? 'raised notes of the minor key appear → minor' : 'no raised minor 7th → major'}.\nStep 3: it ends on the tonic ${pc(ks[5])}.\nAnswer: ${KName(k)}`,
          why: c.slice(1).map((x) => (x === KName(twin) ? `${x} ใช้ key signature เดียวกัน แต่${minor ? 'จะไม่มีเครื่องหมายจรของขั้นที่ยกขึ้น' : 'จะต้องมีขั้นที่ 7 ที่ยกขึ้น'} และจบที่ ${x.split(' ')[0]}` : `${x} มี key signature ต่างกัน`)),
          whyEn: c.slice(1).map((x) => (x === KName(twin) ? `${x} shares the key signature but ${minor ? 'would have no raised notes' : 'would need a raised 7th'}` : `${x} has a different key signature`)),
          tip: 'key signature บอกได้ 2 คีย์ (เมเจอร์และไมเนอร์คู่กัน) ดูเครื่องหมายจรของขั้นที่ 7 (และ 6 ใน melodic) กับโน้ตตัวสุดท้าย', tipEn: 'A key signature gives two keys; look for the raised 7th (and 6th) and the last note',
        },
      };
    };
  }
  // ขั้นของบันไดเสียง: โน้ตอาจอยู่สูงกว่าโทนิกเกินหนึ่ง octave หรืออยู่ต่ำกว่าโทนิก
  function degreeGen3() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), minor = k[1] === 'minor', sc = scaleUp(ton(clef, k), minor ? 'harmonic' : 'major'), d = 1 + Math.floor(Math.random() * 7);
      const mv = (x, o) => x.replace(/\d+$/, (n) => String(+n + o));
      const where = d >= 2 ? pick(['normal', 'high', 'low', 'low']) : 'normal';
      let real = sc[d - 1];
      if (where === 'high' && inR(clef, mv(real, 1))) real = mv(real, 1);
      if (where === 'low' && inR(clef, mv(real, -1))) real = mv(real, -1);
      const pos = dIndex(real) > dIndex(sc[7]) ? 'high' : dIndex(real) < dIndex(sc[0]) ? 'low' : 'normal';
      const posTh = pos === 'high' ? `\nโน้ตตัวนี้สูงกว่าโทนิกเกินหนึ่ง octave แต่ขั้นนับตามชื่อโน้ต จึงยังเป็นขั้นที่ ${d}` : pos === 'low' ? `\nโน้ตตัวนี้อยู่ต่ำกว่าโทนิก แต่ขั้นนับตามชื่อโน้ต จึงยังเป็นขั้นที่ ${d}` : '';
      const posEn = pos === 'high' ? ` It is more than an octave above the tonic, but it is still degree ${d}.` : pos === 'low' ? ` It is below the tonic, but it is still degree ${d}.` : '';
      let shown = real, stated = d, truth = Math.random() < 0.45, why = 'ข้อความถูกต้อง', whyEn = 'The statement is correct';
      if (!truth) { if (parse(real).acc && Math.random() < 0.5) { shown = natOf(real); why = `ขั้นที่ ${d} คือ ${pc(real)} แต่โน้ตไม่มีเครื่องหมาย`; whyEn = `degree ${d} is ${pc(real)}, but the note has no accidental`; } else { stated = pick([d - 1, d + 1, d - 2, d + 2].filter((x) => x >= 1 && x <= 7 && x !== d)); why = `โน้ตนี้คือขั้นที่ ${d}`; whyEn = `this is degree ${d}`; } }
      return {
        tag: tag('Keys & scales'), q: `This note is the ${ORD[stated]} degree of the scale of ${KName(k)}${minor ? ' (harmonic)' : ''}. True or false?`, c: TF(truth),
        notation: { clef, notes: [W(shown)] },
        ex: { qAlt: `โน้ตตัวนี้คือขั้นที่ ${stated} ของบันไดเสียง ${KName(k)} จริงหรือเท็จ`, th: `${KName(k)}${minor ? ' (harmonic)' : ''}: ${scTxt(sc)}\n${truth ? `${pc(real)} คือขั้นที่ ${d} จริง` : why} ข้อความนี้${truth ? 'ถูก' : 'ผิด'}${posTh}`, en: `${KName(k)}: ${scTxt(sc)}.\n${truth ? `${pc(real)} is degree ${d}.` : `${whyEn}.`} ${truth ? 'True' : 'False'}.${posEn}`, why: [why], whyEn: [whyEn], tip: 'ขั้นของบันไดเสียงดูจากชื่อโน้ต ไม่ว่าจะอยู่ octave ไหน เหนือหรือใต้โทนิก', tipEn: 'A degree depends on the letter name, in any octave, above or below the tonic' },
      };
    };
  }
  // 3.5 · 3.7 บันไดเสียงเขียนถูกไหม (major · harmonic · melodic ขาขึ้นและขาลง)
  function errs3(sc) {
    const out = [];
    sc.forEach((x, i) => {
      if (i === 0 || i === 7) return;
      const p = parse(x);
      if (p.acc) out.push({ i, a: natOf(x), th: `${pc(x)} ขาดเครื่องหมาย (เขียนเป็น ${x[0]})`, en: `${pc(x)} has lost its accidental` });
      else { const ac = 'EB'.includes(p.letter) ? 'b' : 'CF'.includes(p.letter) ? '#' : pick(['#', 'b']); out.push({ i, a: withAcc(x, ac), th: `${pc(withAcc(x, ac))} มีเครื่องหมายเกินมา ต้องเป็น ${x[0]}`, en: `${pc(withAcc(x, ac))} has an extra accidental` }); }
    });
    return out;
  }
  function scaleCheckGen3(minorOnly) {
    return () => {
      const k = minorOnly ? pick(MINORS) : pickKey(), minor = k[1] === 'minor', form = minor ? pick(['harmonic', 'melodic', 'melodic']) : 'major';
      const clef = pick(['treble', 'bass']), asc = Math.random() < 0.5, dir = asc ? 'ascending' : 'descending', dirTh = asc ? 'ขาขึ้น' : 'ขาลง';
      const sc = scaleUp(ton(clef, k), form, asc ? 'asc' : 'desc');
      if (sc.some((x) => !x)) throw new Error('scale');
      const show = (a) => (asc ? a : a.slice().reverse()), apply = (l) => { const a = sc.slice(); l.forEach((e) => { a[e.i] = e.a; }); return a; };
      const errs = errs3(sc);
      // melodic: เพิ่มข้อผิดแบบใช้รูปของอีกทิศ (ขาขึ้นไม่ยก หรือขาลงยก)
      if (form === 'melodic') {
        const other = scaleUp(ton(clef, k), 'melodic', asc ? 'desc' : 'asc');
        [5, 6].forEach((i) => { if (other[i] && other[i] !== sc[i]) errs.push({ i, a: other[i], th: `${pc(other[i])} เป็นรูปของ${asc ? 'ขาลง' : 'ขาขึ้น'} ${dirTh}ต้องเป็น ${pc(sc[i])}`, en: `${pc(other[i])} belongs to the ${asc ? 'descending' : 'ascending'} form` }); });
      }
      const right = show(sc).map(pc).join(' '), nm = `${KName(k)}${FORMN[form]}`;
      const formTh = form === 'melodic' ? (asc ? `\nmelodic minor ขาขึ้นยกขั้นที่ 6 และ 7 (${pcN(sc[5])} ${pcN(sc[6])})` : `\nmelodic minor ขาลงไม่ยกขั้นที่ 6 และ 7 (${pc(sc[6])} ${pc(sc[5])}) ตาม key signature`) : form === 'harmonic' ? `\nharmonic minor ยกขั้นที่ 7 เป็น ${pcN(sc[6])}` : '';
      const mode = pick(['pick', 'tf', 'two']);
      if (mode === 'pick') {
        const e1 = pick(errs), e2 = pick(errs.filter((e) => e.i !== e1.i));
        const vers = shuffle([{ a: show(sc), ok: true }, { a: show(apply([e1])), th: e1.th, en: e1.en }, e2 && Math.random() < 0.6 ? { a: show(apply([e2])), th: e2.th, en: e2.en } : { a: asc ? sc.slice().reverse() : sc.slice(), th: `เรียง${asc ? 'ลง' : 'ขึ้น'} ไม่ใช่${dirTh}`, en: `it runs ${asc ? 'down' : 'up'}` }]);
        const ci = vers.findIndex((v) => v.ok), wi = [0, 1, 2].filter((x) => x !== ci);
        return { tag: tag('Keys & scales'), q: `Which is the correctly written scale of ${nm}, ${dir}?`, c: [L3[ci], ...wi.map((x) => L3[x])], notation: { multi: vers.map((v, i) => ({ label: L3[i], n: { clef, notes: v.a.map((x) => W(x)) } })) },
          ex: { qAlt: `บรรทัดใดเขียนบันไดเสียง ${nm} ${dirTh} ถูกต้อง`, th: `${nm} ${dirTh}: ${right}${formTh} = บรรทัด ${L3[ci]}`, en: `${nm}, ${dir}: ${right} = line ${L3[ci]}.`, why: wi.map((x) => `${L3[x]}: ${vers[x].th}`), whyEn: wi.map((x) => `${L3[x]}: ${vers[x].en}`), tip: MINFACT, tipEn: MINFACTEN } };
      }
      if (mode === 'tf') {
        const truth = Math.random() < 0.5, e = pick(errs), arr = truth ? show(sc) : show(apply([e]));
        return { tag: tag('Keys & scales'), q: `This is the scale of ${nm}, ${dir}. True or false?`, c: TF(truth), notation: { clef, notes: arr.map((x) => W(x)) },
          ex: { qAlt: `นี่คือบันไดเสียง ${nm} ${dirTh} จริงหรือเท็จ`, th: `${nm} ${dirTh}: ${right}${formTh}\n${truth ? 'ตรงกับในโจทย์ทุกตัว ข้อความนี้ถูก' : `ในโจทย์ ${e.th} ข้อความนี้ผิด`}`, en: `${nm}, ${dir}: ${right}.\n${truth ? 'Exactly as shown. True.' : `Here ${e.en}. False.`}`, why: [truth ? 'ข้อความถูกต้อง' : e.th], whyEn: [truth ? 'The statement is correct' : e.en], tip: MINFACT, tipEn: MINFACTEN } };
      }
      const pos = shuffle([...new Set(errs.map((e) => e.i))]).slice(0, 2).sort((a, b) => a - b);
      if (pos.length < 2) throw new Error('few');
      const es = pos.map((i) => pick(errs.filter((e) => e.i === i))), arr = show(apply(es)), numOf = (i) => (asc ? i + 1 : 8 - i);
      const ans = es.map((e) => numOf(e.i)).sort((a, b) => a - b), pt = (p) => `notes ${p[0]} and ${p[1]}`;
      const allP = []; for (let a = 2; a <= 7; a++) for (let b = a + 1; b <= 7; b++) allP.push([a, b]);
      const wp = shuffle(allP.filter((p) => !(p[0] === ans[0] && p[1] === ans[1]))).slice(0, 3);
      return { tag: tag('Keys & scales'), q: `Two notes in this scale of ${nm}, ${dir}, are wrong. Which two?`, c: [pt(ans), ...wp.map(pt)], notation: { clef, notes: arr.map((x, i) => W(x, { txtAbove: String(i + 1) })) },
        ex: { qAlt: `บันไดเสียง ${nm} ${dirTh} นี้มีโน้ตผิด 2 ตัว ตัวไหนบ้าง`, th: `${nm} ${dirTh}: ${right}${formTh}\n${es.map((e) => `โน้ตที่ ${numOf(e.i)} ควรเป็น ${pc(sc[e.i])}`).join(' · ')}`, en: `${nm}, ${dir}: ${right}.\n${es.map((e) => `Note ${numOf(e.i)} should be ${pc(sc[e.i])}`).join('; ')}.`, why: wp.map((p) => `โน้ตที่ ${p.filter((x) => !ans.includes(x)).join(' และ ')} ถูกต้องอยู่แล้ว`), whyEn: wp.map((p) => `note(s) ${p.filter((x) => !ans.includes(x)).join(' and ')} are correct`), tip: MINFACT, tipEn: MINFACTEN, img: [{ cap: 'บันไดเสียงที่ถูกต้อง', capEn: 'The correct scale', n: { clef, notes: show(sc).map((x) => W(x)) } }] } };
    };
  }
  // 3.6 เติมโน้ต X และ Y ให้ครบบันไดเสียง (เน้น melodic minor)
  function scaleCompleteGen3() {
    return () => {
      const k = Math.random() < 0.7 ? pick(MINORS) : pickKey(), minor = k[1] === 'minor', form = minor ? (Math.random() < 0.7 ? 'melodic' : 'harmonic') : 'major';
      const clef = pick(['treble', 'bass']), asc = Math.random() < 0.5, sc = scaleUp(ton(clef, k), form, asc ? 'asc' : 'desc');
      if (sc.some((x) => !x)) throw new Error('scale');
      const pos = (form === 'melodic' ? [pick([5, 6]), pick([1, 2, 3, 4])] : shuffle([1, 2, 3, 4, 5, 6]).slice(0, 2)).filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
      if (pos.length < 2) throw new Error('pos');
      const order = asc ? sc.slice() : sc.slice().reverse(), di = (i) => (asc ? i : 7 - i);
      const notes = order.map((x, i) => { const ri = di(i); return pos.includes(ri) ? { keys: [x], dur: 'w', accs: [''], ghost: true, txtAbove: ri === pos[0] ? 'X' : 'Y' } : W(x); });
      const ansX = pc(sc[pos[0]]), ansY = pc(sc[pos[1]]);
      const other = form === 'melodic' ? scaleUp(ton(clef, k), 'melodic', asc ? 'desc' : 'asc') : null;
      const alt = (i) => { if (other && other[i] !== sc[i]) return pc(other[i]); const x = sc[i], p = parse(x); if (p.acc) return p.letter; return p.letter + SYM['EB'.includes(p.letter) ? 'b' : 'CF'.includes(p.letter) ? '#' : pick(['#', 'b'])]; };
      const nb = (i) => pc(sc[Math.min(7, i + 1)]);
      const opt = (x, y) => `X = ${x} · Y = ${y}`;
      const cands = [opt(alt(pos[0]), ansY), opt(ansX, alt(pos[1])), opt(alt(pos[0]), alt(pos[1])), opt(nb(pos[0]), ansY), opt(ansX, nb(pos[1]))];
      const wrong = [...new Set(cands)].filter((x) => x !== opt(ansX, ansY)).slice(0, 3);
      if (wrong.length < 3) throw new Error('few');
      const nm = `${KName(k)}${FORMN[form]}`;
      return {
        tag: tag('Keys & scales'), q: `Which notes are needed at X and Y to complete the scale of ${nm}, ${asc ? 'ascending' : 'descending'}?`, c: [opt(ansX, ansY), ...wrong],
        notation: { clef, notes },
        ex: {
          qAlt: `ต้องเติมโน้ตอะไรที่ X และ Y จึงจะเป็นบันไดเสียง ${nm} ${asc ? 'ขาขึ้น' : 'ขาลง'}`,
          th: `${nm} ${asc ? 'ขาขึ้น' : 'ขาลง'}: ${scTxt(sc)}${form === 'melodic' ? (asc ? '\nขาขึ้นยกขั้นที่ 6 และ 7' : '\nขาลงไม่ยกขั้นที่ 6 และ 7') : ''}\nX คือขั้นที่ ${pos[0] + 1} = ${ansX} · Y คือขั้นที่ ${pos[1] + 1} = ${ansY}`,
          en: `${nm}: ${scTxt(sc)}.\nX is degree ${pos[0] + 1} = ${ansX}; Y is degree ${pos[1] + 1} = ${ansY}.`,
          why: wrong.map((w) => `${w}: เครื่องหมายหรือตัวอักษรไม่ตรงกับบันไดเสียง${form === 'melodic' ? 'ในทิศนี้' : ''}`), whyEn: wrong.map((w) => `${w}: wrong letter or accidental for this scale`),
          tip: MINFACT, tipEn: MINFACTEN,
        },
      };
    };
  }

  /* ================= 4 INTERVALS ================= */
  const upOptions = (t0, k, n) => { if (k[1] === 'major') return [scaleUp(t0, 'major')[n - 1]]; return [...new Set([scaleUp(t0, 'harmonic')[n - 1], scaleUp(t0, 'melodic', 'asc')[n - 1], scaleUp(t0, 'melodic', 'desc')[n - 1]])]; };
  const ivlWhy = (lo, hi, opt) => { const [q, num] = opt.split(' '), n = num === '8ve' ? 8 : parseInt(num, 10), real = ivlNum(lo, hi), st = midi(hi) - midi(lo); if (n !== real) return [`นับตัวอักษรได้ ${real} ตัว จึงเป็นคู่ ${real} ไม่ใช่คู่ ${n}`, `the letters count to ${real}, not ${n}`]; return [`คู่ ${n} ที่เป็น ${q} ต้องห่าง ${semis(q, n)} semitones แต่คู่นี้ห่าง ${st}`, `a ${opt} spans ${semis(q, n)} semitones; this one spans ${st}`]; };
  function ivlTypeGen() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), t0 = ton(clef, k), n = 2 + Math.floor(Math.random() * 7);
      const hi = pick(upOptions(t0, k, n)); if (!hi) throw new Error('null');
      const right = ivlName(t0, hi), q = ivlQual(t0, hi);
      const cands = [];
      if ([2, 3, 6, 7].includes(n)) cands.push(`${q === 'major' ? 'minor' : 'major'} ${NUMN(n)}`);
      [n - 1, n + 1].forEach((m) => { if (m >= 2 && m <= 8) { if (PERF.includes(m)) cands.push(`perfect ${NUMN(m)}`); else { cands.push(`${q === 'perfect' ? 'major' : q} ${NUMN(m)}`); cands.push(`${q === 'minor' ? 'major' : 'minor'} ${NUMN(m)}`); } } });
      if (PERF.includes(n)) PERF.filter((m) => m !== n && m !== 1).forEach((m) => cands.push(`perfect ${NUMN(m)}`));
      const wrong = shuffle([...new Set(cands)].filter((x) => x !== right)).slice(0, 3);
      if (wrong.length < 3) throw new Error('few');
      const walk = letterWalk(t0, hi).map((x) => x[0]), st = midi(hi) - midi(t0);
      return {
        tag: tag('Intervals'), q: `Describe this interval (type and number). The lower note is the key note of ${KName(k)}.`, c: [right, ...wrong],
        notation: { clef, notes: [W(t0), W(hi)] },
        ex: {
          qAlt: `ขั้นคู่นี้เป็นชนิดใดและคู่ที่เท่าไร (โน้ตล่างคือโทนิกของ ${KName(k)})`,
          th: `ขั้นที่ 1 ตัวเลข: นับตัวอักษรจาก ${pc(t0)} ถึง ${pc(hi)} นับตัวแรกด้วย: ${walk.join(' → ')} = ${n} → คู่ ${n}\nขั้นที่ 2 ชนิด: ${pc(t0)} ถึง ${pc(hi)} ห่าง ${st} semitones · คู่ ${n} ที่ห่าง ${st} semitones คือ ${q}${k[1] === 'major' ? `\n(ในบันไดเสียงเมเจอร์ ขั้นคู่เหนือโทนิกเป็น major หรือ perfect เสมอ)` : ''}\nคำตอบ: ${right}`,
          en: `Step 1, number: count the letters ${walk.join(' → ')} = ${n}.\nStep 2, type: ${pc(t0)}–${pc(hi)} spans ${st} semitones, so it is ${q}.\nAnswer: ${right}`,
          why: wrong.map((w) => ivlWhy(t0, hi, w)[0]), whyEn: wrong.map((w) => ivlWhy(t0, hi, w)[1]),
          tip: 'เหนือโทนิกของเมเจอร์: major 2nd 3rd 6th 7th · perfect 4th 5th 8ve · ของไมเนอร์: คู่ 3 เป็น minor เสมอ คู่ 6 และ 7 เป็นได้ทั้ง major และ minor', tipEn: 'Above a major tonic: major 2nd, 3rd, 6th, 7th and perfect 4th, 5th, 8ve; above a minor tonic the 3rd is minor and the 6th and 7th can be major or minor',
        },
      };
    };
  }
  function ivlBuildGen() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), t0 = ton(clef, k), n = 2 + Math.floor(Math.random() * 7);
      const ans = pick(upOptions(t0, k, n)); if (!ans) throw new Error('null');
      const right = ivlName(t0, ans), cand = [];
      [shiftAcc(ans, 1), shiftAcc(ans, -1)].forEach((x) => { if (x && ivlNum(t0, x) === n) cand.push(x); });
      [n - 1, n + 1].forEach((m) => { if (m >= 2 && m <= 8) upOptions(t0, k, m).forEach((x) => { if (x) cand.push(x); }); });
      const wrong = []; shuffle(cand).forEach((x) => { if (pc(x) !== pc(ans) && pc(x) !== pc(t0) && wrong.length < 3 && !wrong.some((w) => pc(w) === pc(x))) wrong.push(x); });
      if (wrong.length < 3) throw new Error('few');
      return {
        tag: tag('Intervals'), q: `Which note is a ${right} above this key note of ${KName(k)}?`, c: [pc(ans), ...wrong.map(pc)],
        notation: { clef, notes: [W(t0)] },
        ex: {
          qAlt: `โน้ตใดอยู่สูงกว่าโทนิกนี้เป็นขั้นคู่ ${right} (คีย์ ${KName(k)})`,
          th: `ขั้นที่ 1: คู่ ${n} → นับขึ้น ${n} ตัวอักษรจาก ${pc(t0)}: ${letterWalk(t0, ans).map((x) => x[0]).join(' → ')}\nขั้นที่ 2: ${right} ต้องห่าง ${midi(ans) - midi(t0)} semitones → ${pc(ans)}${k[1] === 'minor' ? ' (เป็นโน้ตของบันไดเสียงไมเนอร์นี้ด้วย)' : ''}\nคำตอบ: ${pc(ans)}`,
          en: `Step 1: a ${NUMN(n)} → count ${n} letters up from ${pc(t0)}.\nStep 2: a ${right} spans ${midi(ans) - midi(t0)} semitones → ${pc(ans)}.\nAnswer: ${pc(ans)}`,
          why: wrong.map((w) => `${pc(w)} อยู่ห่าง ${ivlName(t0, w)}`), whyEn: wrong.map((w) => `${pc(w)} is a ${ivlName(t0, w)}`),
          tip: 'นับตัวอักษรก่อนเพื่อได้ตัวเลข แล้วค่อยนับ semitone เพื่อเลือกเครื่องหมาย', tipEn: 'Count letters for the number first, then semitones for the accidental',
        },
      };
    };
  }

  /* ================= 5 TONIC TRIADS ================= */
  const triTxt = (t) => t.map(pc).join(' – ');
  function triadKeyGen3() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), tr = triad3(ton(clef, k), k[1]);
      const sameT = KEYS3.find((x) => x[0] === k[0] && x[1] !== k[1]);
      const others = shuffle(KEYS3.filter((x) => KName(x) !== KName(k) && (!sameT || KName(x) !== KName(sameT)))).slice(0, sameT ? 2 : 3);
      const c = [KName(k), ...(sameT ? [KName(sameT)] : []), ...others.map(KName)];
      const sig = Math.random() < 0.4;   // บางข้อมี key signature (แบบข้อ 5.3)
      const accs = sig ? tr.map((x) => { const p = parse(x), inS = (sigOf(sigKey(k))[p.letter] || '') === (p.acc || ''); return inS ? '' : (p.acc || 'n'); }) : null;
      return {
        tag: tag('Tonic triads'), q: 'This is a tonic triad. Which key is it in?', c, notation: { clef, ...(sig && sigKey(k) !== 'C' ? { key: sigKey(k) } : {}), notes: [{ keys: tr, dur: 'w', ...(accs ? { accs } : {}) }] },
        ex: { qAlt: 'นี่คือทรัยแอดโทนิก เป็นของคีย์อะไร', th: `โน้ตล่างสุด (โทนิก) คือ ${pc(tr[0])}${sig ? ` (อ่านเครื่องหมายจาก key signature ด้วย)` : ''} · คู่ 3 ล่าง ${pc(tr[0])}–${pc(tr[1])} ห่าง ${midi(tr[1]) - midi(tr[0])} semitones = ${k[1] === 'minor' ? 'minor 3rd → ไมเนอร์' : 'major 3rd → เมเจอร์'}\nคำตอบ: ${KName(k)}`, en: `The lowest note (tonic) is ${pc(tr[0])}; the lower 3rd ${pc(tr[0])}–${pc(tr[1])} is ${midi(tr[1]) - midi(tr[0])} semitones, a ${k[1] === 'minor' ? 'minor' : 'major'} 3rd.\nAnswer: ${KName(k)}`, why: c.slice(1).map((x) => { const kk = KEYS3.find((y) => KName(y) === x); return `ทรัยแอดโทนิกของ ${x} คือ ${triTxt(triad3(ton(clef, kk), kk[1]))}`; }), whyEn: c.slice(1).map((x) => { const kk = KEYS3.find((y) => KName(y) === x); return `The tonic triad of ${x} is ${triTxt(triad3(ton(clef, kk), kk[1]))}`; }), tip: 'โน้ตล่างสุด = ชื่อคีย์ · คู่ 3 ล่างห่าง 4 semitones = เมเจอร์ · 3 semitones = ไมเนอร์', tipEn: 'Lowest note = key · lower 3rd of 4 semitones = major, 3 = minor' },
      };
    };
  }
  function triadTFGen3() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), tr = triad3(ton(clef, k), k[1]), truth = Math.random() < 0.45;
      let shown = tr, why = 'ข้อความถูกต้อง', whyEn = 'The statement is correct';
      if (!truth) {
        const opt = pick(['mode', 'other', 'acc']);
        if (opt === 'mode') { shown = [tr[0], addInterval(tr[0], k[1] === 'minor' ? 'M' : 'm', 3), tr[2]]; why = `โน้ตกลางทำให้เป็นคอร์ด${k[1] === 'minor' ? 'เมเจอร์' : 'ไมเนอร์'}`; whyEn = `the middle note makes it ${k[1] === 'minor' ? 'major' : 'minor'}`; }
        else if (opt === 'acc' && (parse(tr[1]).acc || parse(tr[2]).acc)) { const i = parse(tr[1]).acc ? 1 : 2; shown = tr.map((x, j) => (j === i ? natOf(x) : x)); why = `ขาดเครื่องหมายที่ ${pc(tr[i])}`; whyEn = `${pc(tr[i])} has lost its accidental`; }
        else { const o = pick(KEYS3.filter((x) => KName(x) !== KName(k))); shown = triad3(ton(clef, o), o[1]); why = `นี่คือทรัยแอดโทนิกของ ${KName(o)}`; whyEn = `this is the tonic triad of ${KName(o)}`; }
        if (shown.some((x) => !x)) throw new Error('null');
      }
      return {
        tag: tag('Tonic triads'), q: `This is the tonic triad of ${KName(k)}. True or false?`, c: TF(truth), notation: { clef, notes: [{ keys: shown, dur: 'w' }] },
        ex: { qAlt: `นี่คือทรัยแอดโทนิกของ ${KName(k)} จริงหรือเท็จ`, th: `ทรัยแอดโทนิกของ ${KName(k)} คือ ${triTxt(tr)}\n${truth ? 'ตรงกับในโจทย์ ข้อความนี้ถูก' : `ในโจทย์คือ ${triTxt(shown)}: ${why} ข้อความนี้ผิด`}`, en: `The tonic triad of ${KName(k)} is ${triTxt(tr)}.\n${truth ? 'Exactly as shown. True.' : `The chord shown is ${triTxt(shown)}: ${whyEn}. False.`}`, why: [why], whyEn: [whyEn], tip: 'เมเจอร์: คู่ 3 ล่าง 4 semitones · ไมเนอร์: 3 semitones', tipEn: 'Major: lower 3rd of 4 semitones · minor: 3' },
      };
    };
  }
  function triadMissingGen3() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), tr = triad3(ton(clef, k), k[1]), sc = scaleUp(ton(clef, k), k[1] === 'minor' ? 'harmonic' : 'major'), miss = pick([1, 2]);
      const shown = tr.filter((_, i) => i !== miss), ans = tr[miss], cand = [];
      if (miss === 1) cand.push([addInterval(tr[0], k[1] === 'minor' ? 'M' : 'm', 3), [`ทำให้เป็นคอร์ด${k[1] === 'minor' ? 'เมเจอร์' : 'ไมเนอร์'} ไม่ใช่ทรัยแอดโทนิกของ ${KName(k)}`, `that makes a ${k[1] === 'minor' ? 'major' : 'minor'} chord`]]);
      if (miss === 2) { const a = shiftAcc(ans, parse(ans).acc === 'b' ? 1 : -1); if (a) cand.push([a, [`${pc(a)} ทำให้คู่ 5 ไม่เป็น perfect 5th`, `${pc(a)} does not make a perfect 5th`]]); }
      (miss === 1 ? [3, 1, 5] : [5, 3, 6, 1]).forEach((d) => cand.push([sc[d], [`${pc(sc[d])} เป็นขั้นที่ ${d + 1}`, `${pc(sc[d])} is degree ${d + 1}`]]));
      const wrong = []; cand.forEach((c) => { if (c[0] && pc(c[0]) !== pc(ans) && !shown.some((s) => pc(s) === pc(c[0])) && wrong.length < 3 && !wrong.some((w) => pc(w[0]) === pc(c[0]))) wrong.push(c); });
      if (wrong.length < 3) throw new Error('few');
      return {
        tag: tag('Tonic triads'), q: `Which note completes the tonic triad of ${KName(k)}, with the tonic as the lowest note?`, c: [pc(ans), ...wrong.map((w) => pc(w[0]))], notation: { clef, notes: [{ keys: shown, dur: 'w' }] },
        ex: { qAlt: `โน้ตใดทำให้ทรัยแอดโทนิกของ ${KName(k)} ครบ`, th: `ทรัยแอดโทนิกของ ${KName(k)} = ${triTxt(tr)} · ขาด${miss === 1 ? 'ขั้นที่ 3' : 'ขั้นที่ 5'} คือ ${pc(ans)}`, en: `The tonic triad of ${KName(k)} is ${triTxt(tr)}; the missing ${miss === 1 ? '3rd' : '5th'} is ${pc(ans)}.`, why: wrong.map((w) => w[1][0]), whyEn: wrong.map((w) => w[1][1]), tip: 'ทรัยแอดโทนิก = ขั้นที่ 1 3 5 ของบันไดเสียง · ไมเนอร์ใช้คู่ 3 ไมเนอร์', tipEn: 'A tonic triad = degrees 1, 3 and 5; minor triads use a minor 3rd', img: [{ cap: `ทรัยแอดโทนิกของ ${KName(k)}`, capEn: `Tonic triad of ${KName(k)}`, n: { clef, notes: [{ keys: tr, dur: 'w' }] } }] },
      };
    };
  }

  /* ================= 6 TERMS AND SIGNS (G3 + ทบทวน G1–G2) ================= */
  // ศัพท์ 23 คำของ G3 ตามรายการใน Qualification Specification หน้า 18
  const TERMS3 = [
    ['agitato', 'agitated', 'style', 'อย่างร้อนรน กระวนกระวาย', 'คล้ายคำว่า agitated'],
    ['andantino', 'slightly faster than andante', 'tempo', 'เร็วกว่า andante เล็กน้อย', 'andantino คือ andante ที่ “เล็กลง” จึงเดินเร็วขึ้นนิดหน่อย'],
    ['animato', 'animated, lively', 'style', 'อย่างมีชีวิตชีวา คึกคัก', 'คล้ายคำว่า animated'],
    ['ben', 'well', 'word', 'อย่างดี ให้ชัดเจน', 'ben marcato = เน้นให้ชัด'],
    ['con forza', 'with force', 'style', 'อย่างมีพลัง หนักแน่น', 'forza คล้าย force'],
    ['energico', 'energetic', 'style', 'อย่างกระฉับกระเฉง มีพลัง', 'คล้ายคำว่า energetic'],
    ['giocoso', 'playful, merry', 'style', 'อย่างสนุกสนานร่าเริง', 'gioco แปลว่าการเล่น'],
    ['leggiero', 'light, nimble', 'style', 'อย่างเบาและคล่องแคล่ว', 'leggiero ฟังคล้าย light'],
    ['maestoso', 'majestic', 'style', 'อย่างยิ่งใหญ่ สง่างาม', 'maestoso คล้าย majesty'],
    ['marcato (marc.)', 'emphatic, accented', 'style', 'เน้นทุกโน้ตให้ชัด', 'marcato มาจากคำว่าทำเครื่องหมาย (mark)'],
    ['pesante', 'heavy', 'style', 'อย่างหนัก ๆ', 'pesante ใกล้คำว่า peso ที่แปลว่าน้ำหนัก'],
    ['prestissimo', 'as fast as possible', 'tempo', 'เร็วที่สุดเท่าที่จะทำได้', '-issimo = ที่สุด จึงเร็วกว่า presto'],
    ['prima, primo', 'first', 'word', 'ที่หนึ่ง แรก', 'prima volta = รอบแรก · tempo primo = กลับไปความเร็วเดิม'],
    ['risoluto', 'bold, strong', 'style', 'อย่างเด็ดเดี่ยว แข็งแรง', 'คล้ายคำว่า resolute'],
    ['scherzando', 'playful, joking', 'style', 'อย่างขี้เล่น เหมือนล้อเล่น', 'scherzo แปลว่าเรื่องตลก'],
    ['semplice', 'simple, plain', 'style', 'อย่างเรียบง่าย', 'คล้ายคำว่า simple'],
    ['sempre', 'always', 'word', 'ตลอด เสมอ', 'sempre legato = เล่นต่อเนื่องตลอด'],
    ['sforzando, sforzato (sf, sfz)', 'forced, accented', 'dyn', 'เน้นแรงทันทีที่โน้ตนั้น', 'เขียนย่อว่า sf หรือ sfz ใต้โน้ต'],
    ['simile (sim.)', 'in the same way', 'word', 'เล่นแบบเดิมต่อไป', 'ใช้แทนการเขียนเครื่องหมายเดิมซ้ำทุกห้อง'],
    ['sostenuto', 'sustained', 'style', 'ลากเสียงให้ยาวเต็มค่า', 'คล้ายคำว่า sustain'],
    ['subito', 'suddenly', 'word', 'ทันที', 'subito p = เบาลงทันที'],
    ['tranquillo', 'calm', 'style', 'อย่างสงบ', 'คล้ายคำว่า tranquil'],
    ['triste, tristamente', 'sad, sorrowful', 'style', 'อย่างเศร้า', 'triste แปลว่าเศร้า'],
  ];
  const ALLT = [...TERMS3, ...TERMS2, ...TERMS1];
  const DIST3 = { tempo: ['tempo'], tchange: ['tchange', 'tempo'], word: ['word'], style: ['style'], dyn: ['dyn', 'dchange'], dchange: ['dchange', 'dyn'], form: ['form', 'tchange'] };
  // ความหมายที่ใกล้กันเกินไป ไม่ใช้เป็นตัวหลอกของกันและกัน
  const NEARG = [['playful, merry', 'playful, joking'], ['with force', 'bold, strong', 'energetic', 'emphatic, accented', 'heavy'], ['animated, lively', 'lively, quick'], ['slow', 'slow, stately', 'very slow, solemn'], ['sweet', 'graceful']];
  const near = (a, b) => NEARG.some((g) => g.includes(a) && g.includes(b));
  function termGen3(newOnly) {
    return () => {
      const src = newOnly || Math.random() < 0.6 ? TERMS3 : pick([TERMS2, TERMS1]);
      const [t, m, cat, th, tip] = pick(src);
      const poolCat = DIST3[cat] || [cat];
      const pool = [...new Set(ALLT.filter((x) => poolCat.includes(x[2]) && x[1] !== m && !near(m, x[1])).map((x) => x[1]))];
      if (pool.length < 3) throw new Error('pool');
      const wrong = shuffle(pool).slice(0, 3), owner = (mm) => ALLT.filter((x) => x[1] === mm).map((x) => x[0]).join(' / ');
      return {
        tag: tag('Terms & signs'), q: `What does ${t} mean?`, c: [m, ...wrong],
        ex: { qAlt: `${t} แปลว่าอะไร`, th: `${t} = ${th}`, en: `${t} = ${m}.`, why: wrong.map((w) => `“${w}” คือความหมายของ ${owner(w)}`), whyEn: wrong.map((w) => `“${w}” is ${owner(w)}`), tip, tipEn: `${t}: ${m}` },
      };
    };
  }
  const SIGNS3 = [
    { m: 'forced, accented (sforzando)', th: 'sfz (หรือ sf) ใต้โน้ตคือ sforzando ให้เน้นแรงทันทีที่โน้ตนั้นตัวเดียว แล้วกลับไปความดังเดิม', q: 'What does the marking under the first note mean?', n: { clef: 'treble', time: '2/4', notes: [{ keys: ['G4'], dur: 'q', txt: 'sfz' }, { keys: ['A4'], dur: 'q' }, { bar: true }, { keys: ['B4'], dur: 'h' }] } },
  ];
  function signGen3() {
    return () => {
      const s = Math.random() < 0.3 ? SIGNS3[0] : pick(Math.random() < 0.6 ? SIGNS2 : SIGNS1), pool = [...SIGNS3, ...SIGNS2, ...SIGNS1].filter((x) => x !== s && x.m !== s.m);
      const wrong = shuffle(pool).slice(0, 3);
      return {
        tag: tag('Terms & signs'), q: s.q, c: [s.m, ...wrong.map((x) => x.m)], notation: s.n,
        ex: { qAlt: 'เครื่องหมายนี้หมายความว่าอะไร', th: s.th, en: `It means: ${s.m}.`, why: wrong.map((x) => `“${x.m}” เป็นความหมายของเครื่องหมายอื่น`), whyEn: wrong.map((x) => `“${x.m}” belongs to a different sign`), tip: 'เครื่องหมายของ Grade 1–2 ยังออกสอบใน Grade 3 ด้วย', tipEn: 'Signs from Grades 1–2 are still tested at Grade 3' },
      };
    };
  }

  /* ---------------- ลงทะเบียน ---------------- */
  reg('a3TimeSig', timeSigGen3()); reg('a3Describe', describeGen(false)); reg('a3DescribeS', describeGen(true)); reg('a3HowMany', howManyGen3()); reg('a3Rewrite', rewriteGen3());
  reg('a3Barline', barlineGen3()); reg('a3BarlineS', barlineGen3('simple')); reg('a3BarlineC', barlineGen3('comp'));
  reg('a3NoteName', noteGen3()); reg('a3ClefFor', clefForGen3()); reg('a3Compare', compareGen3()); reg('a3Octave', octaveGen3());
  reg('a3KeySigPic', keySigPicGen3()); reg('a3NeedAcc', needAccGen3()); reg('a3MelodyKey', melodyKeyGen3()); reg('a3Degree', degreeGen3());
  reg('a3ScaleCheck', scaleCheckGen3(false)); reg('a3ScaleMinor', scaleCheckGen3(true)); reg('a3ScaleComplete', scaleCompleteGen3());
  reg('a3IvlType', ivlTypeGen()); reg('a3IvlBuild', ivlBuildGen());
  reg('a3TriadKey', triadKeyGen3()); reg('a3TriadTF', triadTFGen3()); reg('a3TriadMissing', triadMissingGen3());
  reg('a3TermNew', termGen3(true)); reg('a3Term', termGen3(false)); reg('a3Sign', signGen3());
  M.G14H.G3 = { KEYS3, scaleUp, triad3, ton, sigKey, KName, TERMS3, SIGNS3, ivlName };
})();
