/* =========================================================
   gen-g4.js — ตัวสร้างโจทย์ ABRSM Theory Grade 4 รูปแบบข้อสอบออนไลน์ (9 ธ.ค. 2569)
   ตามรูปแบบคำถามของ Music Theory Sample Paper 2020 Grade 4 ของ ABRSM (อ่านจาก PDF จริงพร้อมเฉลย) แต่สุ่มโจทย์ใหม่ทุกครั้ง
   เนื้อหาตาม Qualification Specification หัวข้อ Grade 4: อัตราจังหวะ simple และ compound ทุกแบบ · breve · โน้ตประจุดสองจุด ·
   duplet · กุญแจอัลโต · double sharp/flat · enharmonic · คีย์ถึง 5 ชาร์ป 5 แฟลต · ชื่อขั้นของบันไดเสียง · chromatic scale ·
   ขั้นคู่ทุกชนิดระหว่างโน้ตในบันไดเสียง · ทรัยแอดและคอร์ด I IV V · ornaments · ศัพท์ใหม่ · เครื่องดนตรีในวงออร์เคสตรา 16 ชิ้น
   ใช้ตัวช่วยจาก js/gen-g14more.js (Music.G14H) และศัพท์ของ G2–G3 · โจทย์ภาษาอังกฤษ เฉลยสองภาษา · c[0] = คำตอบที่ถูก
   ========================================================= */
(() => {
  const M = Music, H = M.G14H;
  if (!H || !H.G2 || !H.G3) return;
  const { pick, shuffle, parse, pc, pretty, midi, dIndex, fromDIndex, letterWalk, LETTERS } = M;
  const { reg, TF, ORD, SYM, W, natOf, withAcc, sigOf, sigList, KN, nats, mk, walker, TERMS1, SIGNS1 } = H;
  const { TERMS2, SIGNS2 } = H.G2;
  const { KEYS3, TERMS3, SIGNS3 } = H.G3;
  const tag = (t) => `G4 ${t}`;
  const L3 = ['A', 'B', 'C'];
  const FRAC = { 0.125: '⅛', 0.25: '¼', 0.375: '⅜', 0.5: '½', 0.625: '⅝', 0.75: '¾', 0.875: '⅞' };
  const frx = (x) => { const i = Math.floor(x + 1e-9), f = Math.round((x - i) * 1000) / 1000; return f && FRAC[f] ? `${i || ''}${FRAC[f]}` : String(x); };

  /* ---------------- ชื่อโน้ต (ดับเบิลชาร์ป/แฟลตเขียนเป็นคำ เพราะบางเครื่องไม่มีฟอนต์ 𝄪 𝄫) ---------------- */
  const ACCW = { '': '', n: '', '#': ' sharp', b: ' flat', '##': ' double sharp', bb: ' double flat' };
  const ACCTH4 = { '': 'ไม่มีเครื่องหมาย', n: 'เนเชอรัล', '#': 'ชาร์ป', b: 'แฟลต', '##': 'ดับเบิลชาร์ป', bb: 'ดับเบิลแฟลต' };
  const nmW = (k) => { const p = parse(k); return p.letter + ACCW[p.acc]; };
  const nm = (k) => { const p = parse(k); return p.acc === '##' || p.acc === 'bb' ? nmW(k) : pc(k); };
  const ACCS = { '-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: '##' };
  const accOf = (k) => { const a = parse(k).acc; return a === 'n' ? '' : a; };
  const spell = (letter, oct, av) => letter + ACCS[av] + oct;
  const avOf = (k) => midi(k) - midi(natOf(k));

  /* ---------------- คีย์ของ G4: ถึง 5 ชาร์ปและ 5 แฟลต ---------------- */
  const NEW4 = [['B', 'major'], ['Db', 'major'], ['G#', 'minor'], ['Bb', 'minor']];
  const KEYS4 = [...KEYS3, ...NEW4];
  const MINORS = KEYS4.filter((k) => k[1] === 'minor');
  const pickKey = () => pick(Math.random() < 0.45 ? NEW4 : KEYS4);
  const REL = { A: 'C', E: 'G', B: 'D', 'F#': 'A', 'C#': 'E', 'G#': 'B', D: 'F', G: 'Bb', C: 'Eb', F: 'Ab', Bb: 'Db' };
  const RELMIN = { C: 'A', G: 'E', D: 'B', A: 'F#', E: 'C#', B: 'G#', F: 'D', Bb: 'G', Eb: 'C', Ab: 'F', Db: 'Bb' };
  const sigKey = ([t, m]) => (m === 'major' ? t : REL[t]);
  const KName = ([t, m]) => `${pretty(t)} ${m}`;
  const sigDesc = (k) => { const l = sigList(sigKey(k)); return l.length ? l.join(' ') : 'ไม่มีชาร์ปหรือแฟลต'; };
  const sigDescEn = (k) => { const l = sigList(sigKey(k)); return l.length ? l.join(' ') : 'no sharps or flats'; };
  const TON4 = {
    treble: { C: 'C4', G: 'G4', D: 'D4', A: 'A4', E: 'E4', B: 'B3', F: 'F4', Bb: 'Bb4', Eb: 'Eb4', Ab: 'Ab4', Db: 'Db4', 'A-': 'A4', 'E-': 'E4', 'B-': 'B4', 'F#-': 'F#4', 'C#-': 'C#4', 'G#-': 'G#4', 'D-': 'D4', 'G-': 'G4', 'C-': 'C4', 'F-': 'F4', 'Bb-': 'Bb4' },
    bass: { C: 'C3', G: 'G2', D: 'D3', A: 'A2', E: 'E2', B: 'B2', F: 'F2', Bb: 'Bb2', Eb: 'Eb3', Ab: 'Ab2', Db: 'Db3', 'A-': 'A2', 'E-': 'E3', 'B-': 'B2', 'F#-': 'F#2', 'C#-': 'C#3', 'G#-': 'G#2', 'D-': 'D3', 'G-': 'G2', 'C-': 'C3', 'F-': 'F2', 'Bb-': 'Bb2' },
    alto: { C: 'C4', G: 'G3', D: 'D4', A: 'A3', E: 'E4', B: 'B3', F: 'F3', Bb: 'Bb3', Eb: 'Eb4', Ab: 'Ab3', Db: 'Db4', 'A-': 'A3', 'E-': 'E4', 'B-': 'B3', 'F#-': 'F#3', 'C#-': 'C#4', 'G#-': 'G#3', 'D-': 'D4', 'G-': 'G3', 'C-': 'C4', 'F-': 'F3', 'Bb-': 'Bb3' },
  };
  const ton = (clef, [t, m]) => TON4[clef][m === 'minor' ? `${t}-` : t];
  const CLEFS = ['treble', 'bass', 'alto'];
  const CLTH = { treble: 'กุญแจซอล', bass: 'กุญแจฟา', alto: 'กุญแจอัลโต' };
  const CLINFO = {
    treble: { bottom: 'E4', ref: 'G4', refTh: 'เส้นที่ 2 คือ G', refEn: 'line 2 is G' },
    bass: { bottom: 'G2', ref: 'F3', refTh: 'เส้นที่ 4 คือ F', refEn: 'line 4 is F' },
    alto: { bottom: 'F3', ref: 'C4', refTh: 'เส้นที่ 3 (เส้นกลาง) คือ middle C', refEn: 'the middle line is middle C' },
  };
  const R4 = { treble: ['A3', 'C6'], bass: ['C2', 'E4'], alto: ['D3', 'B4'] };   // อ่านโน้ตไม่เกินเส้นน้อย 2 เส้น
  const inR = (clef, k) => dIndex(k) >= dIndex(R4[clef][0]) && dIndex(k) <= dIndex(R4[clef][1]);
  function posOf4(note, clef) {
    const p = dIndex(note) - dIndex(CLINFO[clef].bottom);
    if (p >= 0 && p <= 8) return p % 2 === 0 ? [`เส้นที่ ${p / 2 + 1}`, `line ${p / 2 + 1}`] : [`ช่องที่ ${(p + 1) / 2}`, `space ${(p + 1) / 2}`];
    if (p === -1) return ['ใต้เส้นที่ 1', 'just below the stave'];
    if (p === 9) return ['เหนือเส้นที่ 5', 'just above the stave'];
    if (p < 0) { const k = Math.floor(-p / 2); return -p % 2 === 0 ? [`เส้นน้อยเส้นที่ ${k} ใต้บรรทัด`, `ledger line ${k} below`] : [`ใต้เส้นน้อยเส้นที่ ${k}`, `below ledger line ${k}`]; }
    const k = Math.floor((p - 8) / 2);
    return (p - 8) % 2 === 0 ? [`เส้นน้อยเส้นที่ ${k} เหนือบรรทัด`, `ledger line ${k} above`] : [`เหนือเส้นน้อยเส้นที่ ${k}`, `above ledger line ${k}`];
  }

  /* ---------------- บันไดเสียงและขั้นคู่ (รองรับดับเบิลชาร์ป เช่น F𝄪 ใน G♯ minor) ---------------- */
  const BASE = { 1: 0, 2: 2, 3: 4, 4: 5, 5: 7, 6: 9, 7: 11, 8: 12 };
  const PERF = [1, 4, 5, 8];
  function addIv(lower, q, n) {
    const p = parse(lower), li = LETTERS.indexOf(p.letter) + n - 1, letter = LETTERS[li % 7], oct = p.oct + Math.floor(li / 7);
    const off = q === 'P' || q === 'M' ? 0 : q === 'm' ? -1 : q === 'A' ? 1 : (PERF.includes(n) ? -1 : -2);
    const av = midi(lower) + BASE[n] + off - midi(letter + oct);
    return av < -2 || av > 2 ? null : spell(letter, oct, av);
  }
  const IV = {
    major: [['P', 1], ['M', 2], ['M', 3], ['P', 4], ['P', 5], ['M', 6], ['M', 7], ['P', 8]],
    harmonic: [['P', 1], ['M', 2], ['m', 3], ['P', 4], ['P', 5], ['m', 6], ['M', 7], ['P', 8]],
    melUp: [['P', 1], ['M', 2], ['m', 3], ['P', 4], ['P', 5], ['M', 6], ['M', 7], ['P', 8]],
    natural: [['P', 1], ['M', 2], ['m', 3], ['P', 4], ['P', 5], ['m', 6], ['m', 7], ['P', 8]],
  };
  const scale4 = (tonic, form, dir) => (form === 'major' ? IV.major : form === 'harmonic' ? IV.harmonic : dir === 'desc' ? IV.natural : IV.melUp).map(([q, n]) => addIv(tonic, q, n));
  const FORMN = { major: '', harmonic: ' harmonic', melodic: ' melodic' };
  const scTxt = (sc) => sc.map((x, i) => `${nm(x)}(${i + 1})`).join(' ');
  const ivlNum = (lo, hi) => dIndex(hi) - dIndex(lo) + 1;
  const ivlQual = (lo, hi) => { const n = ivlNum(lo, hi), d = midi(hi) - midi(lo) - BASE[n]; if (!BASE.hasOwnProperty(n)) return null; if (PERF.includes(n)) return d === 0 ? 'perfect' : d === 1 ? 'augmented' : d === -1 ? 'diminished' : null; return d === 0 ? 'major' : d === -1 ? 'minor' : d === 1 ? 'augmented' : d === -2 ? 'diminished' : null; };
  const NUMN = (n) => (n === 8 ? '8ve' : ORD[n]);
  const ivlName = (lo, hi) => { const q = ivlQual(lo, hi); return q ? `${q} ${NUMN(ivlNum(lo, hi))}` : null; };
  const QSEMI = (q, n) => BASE[n] + (q === 'augmented' ? 1 : q === 'minor' ? -1 : q === 'diminished' ? (PERF.includes(n) ? -1 : -2) : 0);
  const TECH = ['tonic', 'supertonic', 'mediant', 'subdominant', 'dominant', 'submediant', 'leading note'];
  const TECHTH = ['โทนิก', 'ซูเปอร์โทนิก', 'มีเดียนต์', 'ซับโดมิแนนต์', 'โดมิแนนต์', 'ซับมีเดียนต์', 'ลีดดิงโน้ต'];
  const MINFACT = 'ไมเนอร์ใช้ key signature เดียวกับเมเจอร์คู่สัมพันธ์ · harmonic ยกขั้นที่ 7 ทั้งขาขึ้นและขาลง · melodic ยกขั้นที่ 6 และ 7 เฉพาะขาขึ้น';
  const MINFACTEN = 'Minor keys share the relative major’s key signature · harmonic: raised 7th both ways · melodic: raised 6th and 7th going up only';

  /* ================= 1 RHYTHM ================= */
  const UNIT = {
    4: { B: 'q', B2: 'h', B3: 'h.', H: '8', Q: '16', E: '32', 'B.': 'q.', 'H.': '8.', 'Q.': '16.', T: '8' },
    2: { B: 'h', B2: 'w', B3: 'w.', H: 'q', Q: '8', E: '16', 'B.': 'h.', 'H.': 'q.', 'Q.': '8.', T: 'q' },
    8: { B: '8', B2: 'q', B3: 'q.', H: '16', Q: '32', 'B.': '8.', 'H.': '16.', T: '16' },
  };
  const P4 = [
    { d: ['B'], b: 1, th: '1 จังหวะ', en: 'one beat' },
    { d: ['H', 'H'], b: 1, th: 'ครึ่งจังหวะ 2 ตัว', en: 'two half-beats' },
    { d: ['Q', 'Q', 'Q', 'Q'], b: 1, q: true, th: '¼ จังหวะ 4 ตัว', en: 'four quarter-beats' },
    { d: ['H.', 'Q'], b: 1, q: true, th: '¾ + ¼', en: '¾ + ¼' },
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
  function barS(N, unit, opt) {
    const o = opt || {};
    for (let t = 0; t < 80; t++) {
      const out = []; let b = 0, rests = 0, trips = 0;
      while (b < N) {
        const ok = P4.filter((p) => okAt(p, b, N) && !(p.q && unit === 8 && o.noQ8) && !(p.rest && (rests >= 1 || o.noRest)) && !(p.trip && (trips >= 1 || o.noTrip)));
        if (!ok.length) break;
        const p = pick(ok); out.push(p); b += p.b; if (p.rest) rests++; if (p.trip) trips++;
      }
      if (b === N && out.length > 1) return out;
    }
    return Array.from({ length: N }, () => P4[0]);
  }
  // compound: เขียนเป็นค่าโน้ตของ 6/8 แล้วแปลงตามตัวเลขล่าง (4 = คูณสอง · 16 = หารสอง)
  const CP = [
    { d: ['q.'], b: 1, th: 'โน้ตยาว 1 จังหวะ', en: 'one whole beat' },
    { d: ['8', '8', '8'], b: 1, tri: true, th: 'โน้ต 3 ตัวเท่ากัน', en: 'three equal notes' },
    { d: ['q', '8'], b: 1, th: 'ยาว + สั้น (2 : 1)', en: 'long + short (2 : 1)' },
    { d: ['8', 'q'], b: 1, th: 'สั้น + ยาว (1 : 2)', en: 'short + long (1 : 2)' },
    { d: ['8.', '16', '8'], b: 1, tri: true, th: 'จังหวะประจุด + โน้ตสั้น', en: 'dotted rhythm + short note' },
    { d: ['16', '16', '16', '16', '16', '16'], b: 1, tri: true, th: 'โน้ตเล็ก 6 ตัว', en: 'six small notes' },
    { d: ['q.r'], b: 1, rest: true, th: 'ตัวหยุด 1 จังหวะ', en: 'a one-beat rest' },
    { d: ['h.'], b: 2, th: 'โน้ตยาว 2 จังหวะ', en: 'a two-beat note' },
  ];
  const okAtC = (p, b0, N) => { if (b0 + p.b > N) return false; if (p.b === 1) return true; if (N === 2) return b0 === 0; if (N === 3) return b0 <= 1; return b0 === 0 || b0 === 2; };
  function barC(N, opt) {
    const o = opt || {};
    for (let t = 0; t < 80; t++) {
      const out = []; let b = 0, rests = 0, tri = 0;
      while (b < N) {
        const ok = CP.filter((p) => okAtC(p, b, N) && !(p.rest && (rests >= 1 || o.noRest)) && !(o.unit === 16 && p.d.includes('16')));
        if (!ok.length) break;
        const p = pick(ok); out.push(p); b += p.b; if (p.rest) rests++; if (p.tri) tri++;
      }
      if (b === N && out.length > 1 && (!o.needTri || tri > 0)) return out;
    }
    return Array.from({ length: N }, () => CP[1]);
  }
  const SCALE = { 8: (d) => d, 4: (d) => ({ '16': '8', '8': 'q', '8.': 'q.', q: 'h', 'q.': 'h.', 'h.': 'w.' }[d]), 16: (d) => ({ '8': '16', '8.': '16.', q: '8', 'q.': '8.', 'h.': 'q.' }[d]) };
  const SIMPLE4 = [[2, 4], [3, 4], [4, 4], [2, 2], [3, 2], [4, 2], [3, 8], [4, 8]];
  const COMP4 = [[6, 8], [9, 8], [12, 8], [6, 4], [9, 4], [6, 16], [9, 16], [12, 16]];
  const ALLSIG = [...SIMPLE4, ...COMP4];
  const isComp = (s) => s[0] > 3 && s[0] % 3 === 0;
  const total = ([n, u]) => n * 4 / u;
  const beatLen = (s) => (isComp(s) ? 12 / s[1] : 4 / s[1]);   // ยาวกี่ crotchet
  const beatsOf = (s) => (isComp(s) ? s[0] / 3 : s[0]);
  const BEATN = { 4: 'crotchet', 2: 'minim', 8: 'quaver', 16: 'semiquaver' };
  const DOTBEATN = { 8: 'dotted crotchet', 4: 'dotted minim', 16: 'dotted quaver' };
  const beatName = (s) => (isComp(s) ? DOTBEATN[s[1]] : BEATN[s[1]]);
  const KIND = { 2: 'duple', 3: 'triple', 4: 'quadruple' };
  const DESC = (s) => `${isComp(s) ? 'compound' : 'simple'} ${KIND[beatsOf(s)]}`;
  const sl = (s) => `${s[0]}/${s[1]}`;
  const grpOf = (s) => (isComp(s) ? [`3/${s[1]}`] : s[1] === 2 ? ['1/2'] : s[1] === 8 ? (s[0] === 3 ? ['3/8'] : ['2/8']) : ['1/4']);
  const MKEYS4 = ['C', 'G', 'D', 'A', 'E', 'B', 'F', 'Bb', 'Eb', 'Ab', 'Db'];
  const pool4 = (clef, key) => nats(clef === 'treble' ? 'C4' : 'F2', clef === 'treble' ? 'G5' : 'C4').map((n) => withAcc(n, sigOf(key)[n[0]]));
  function renderBars(s, bars, next, key) {
    const notes = [], tuplets = [], comp = isComp(s);
    bars.forEach((pcs, bi) => {
      if (bi) notes.push({ bar: true });
      pcs.forEach((p) => {
        if (p.trip) tuplets.push({ start: notes.length, count: 3 });
        p.d.forEach((code) => {
          const r = code.endsWith('r'), c = r ? code.slice(0, -1) : code, dur = comp ? SCALE[s[1]](c) : UNIT[s[1]][c];
          const x = mk((dur || 'q') + (r ? 'r' : ''), next());
          if (!x.rest && key && key !== 'C') x.accs = [''];
          notes.push(x);
        });
      });
    });
    return { notes, tuplets };
  }
  const DV = { w: 4, h: 2, q: 1, '8': 0.5, '16': 0.25, '32': 0.125, '1/2': 8 };
  const valOf = (x) => DV[x.dur] * (x.dots === 2 ? 1.75 : x.dots ? 1.5 : 1);
  function spansOf(notes, tuplets) {
    const out = []; let t = 0;
    notes.forEach((x, i) => { if (x.bar) return; const tp = tuplets.find((u) => i >= u.start && i < u.start + u.count); const d = valOf(x) * (tp ? (tp.occupied || 2) / tp.count : 1); out.push({ s: t, e: t + d, i }); t += d; });
    return out;
  }
  // โน้ตตัวใดคร่อมจังหวะของอัตราจังหวะนี้ (เริ่มกลางจังหวะแล้วข้ามเส้นจังหวะ หรือยาวไม่เต็มจำนวนจังหวะ) → คืน index ของโน้ตตัวนั้น
  function crosses(spans, bl) {
    const eps = 1e-9;
    for (const sp of spans) {
      const firstB = Math.floor(sp.s / bl + eps) + 1;
      for (let b = firstB * bl; b < sp.e - eps; b += bl) {
        if (b > sp.s + eps) { const onBeat = Math.abs(sp.s / bl - Math.round(sp.s / bl)) < eps, whole = Math.abs((sp.e - sp.s) / bl - Math.round((sp.e - sp.s) / bl)) < eps; if (!onBeat || !whole) return sp.i; }
      }
    }
    return -1;
  }

  // 1.1 อัตราจังหวะของห้อง (มีตัวเลือกที่ยาวเท่ากัน ตัดสินจากการจับกลุ่มเหมือนข้อสอบตัวอย่าง)
  function timeSigGen4() {
    return () => {
      const s = Math.random() < 0.55 ? pick(COMP4) : pick(SIMPLE4), comp = isComp(s), clef = pick(['treble', 'bass']), key = pick(MKEYS4);
      const pcs = comp ? barC(s[0] / 3, { needTri: s[1] !== 4, unit: s[1] }) : barS(s[0], s[1], { noQ8: true });
      const { notes, tuplets } = renderBars(s, [pcs], walker(pool4(clef, key)), key);
      const spans = spansOf(notes, tuplets);
      const same = ALLSIG.filter((x) => x !== s && Math.abs(total(x) - total(s)) < 1e-9 && crosses(spans, beatLen(x)) >= 0);
      const diff = shuffle(ALLSIG.filter((x) => Math.abs(total(x) - total(s)) > 1e-9));
      const wrong = [...shuffle(same).slice(0, 2), ...diff].slice(0, 3);
      const base = { clef, ...(key !== 'C' ? { key } : {}), beam: true, groups: grpOf(s), end: 'final', ...(tuplets.length ? { tuplets } : {}), notes };
      const why = wrong.map((w) => { if (Math.abs(total(w) - total(s)) < 1e-9) { const ci = crosses(spans, beatLen(w)), pos = notes.slice(0, ci).filter((x) => !x.bar).length + 1; return [`${sl(w)} ยาวเท่ากัน แต่จังหวะละ ${beatName(w)} โน้ตตัวที่ ${pos} จะคร่อมจังหวะ จึงเขียนแบบนี้ไม่ได้`, `${sl(w)} lasts as long, but its beat is a ${beatName(w)}; note ${pos} would cross a beat`]; } return [`${sl(w)} ยาวห้องละ crotchet ${frx(total(w))} ตัว ไม่เท่ากับห้องนี้`, `${sl(w)} lasts ${frx(total(w))} crotchets, which does not fit`]; });
      return {
        tag: tag('Rhythm'), q: 'Choose the correct time signature for this bar.', c: [sl(s), ...wrong.map(sl)], notation: base,
        ex: {
          qAlt: 'เลือกอัตราจังหวะที่ถูกต้องของห้องนี้',
          th: `ขั้นที่ 1: รวมค่าโน้ตทั้งห้องได้เท่ากับ crotchet ${frx(total(s))} ตัว\nขั้นที่ 2: ดูการจับกลุ่ม: จังหวะละ ${beatName(s)} มี ${beatsOf(s)} จังหวะ (${DESC(s)})\nคำตอบ: ${sl(s)}`,
          en: `Step 1: the bar lasts ${frx(total(s))} crotchets.\nStep 2: the grouping shows ${beatsOf(s)} ${beatName(s)} beats (${DESC(s)}).\nAnswer: ${sl(s)}`,
          why: why.map((x) => x[0]), whyEn: why.map((x) => x[1]),
          tip: 'อัตราจังหวะที่ยาวเท่ากันแยกกันได้ด้วยการจับกลุ่ม: 3/2 จับตาม minim · 6/4 ตาม dotted minim · 12/8 ตาม dotted crotchet', tipEn: 'Time signatures of equal length differ in grouping: 3/2 by minims, 6/4 by dotted minims, 12/8 by dotted crotchets',
          img: [{ cap: `ใส่อัตราจังหวะ ${sl(s)} แล้ว`, capEn: `With ${sl(s)}`, n: { ...base, time: sl(s) } }],
        },
      };
    };
  }
  // 1.4 บอกชนิดของอัตราจังหวะ (รวมอัตราจังหวะใหม่ของ G4)
  function describeGen4() {
    return () => {
      const s = pick(Math.random() < 0.6 ? COMP4.concat([[4, 8]]) : SIMPLE4), right = DESC(s), comp = isComp(s), n = beatsOf(s);
      const allD = ['simple duple', 'simple triple', 'simple quadruple', 'compound duple', 'compound triple', 'compound quadruple'];
      const sameN = `${comp ? 'simple' : 'compound'} ${KIND[n]}`;
      const trap = comp ? `simple ${KIND[s[0] === 6 ? 3 : s[0] === 12 ? 4 : 3]}` : null;
      const wrong = [...new Set([sameN, ...(trap ? [trap] : []), ...shuffle(allD)])].filter((d) => d !== right).slice(0, 3);
      const how = comp ? [`ตัวเลขบน ${s[0]} หารด้วย 3 ลงตัว → compound time จังหวะละ ${DOTBEATN[s[1]]} · ${s[0]} ÷ 3 = ${n} จังหวะ → ${KIND[n]}`, `${s[0]} divides by 3 → compound time with ${DOTBEATN[s[1]]} beats; ${s[0]} ÷ 3 = ${n} → ${KIND[n]}`]
        : [`ตัวเลขบน ${s[0]} คือจำนวนจังหวะ → simple time จังหวะละ ${BEATN[s[1]]} → ${KIND[n]}`, `The top number ${s[0]} is the number of beats → simple time, ${BEATN[s[1]]} beats → ${KIND[n]}`];
      return {
        tag: tag('Rhythm'), q: `Describe the time signature ${sl(s)}.`, c: [right, ...wrong],
        ex: { qAlt: `อัตราจังหวะ ${sl(s)} เป็นแบบใด`, th: `${how[0]}\nคำตอบ: ${right}`, en: `${how[1]}.\nAnswer: ${right}`, why: wrong.map((w) => `${w} ไม่ตรงกับ ${sl(s)}`), whyEn: wrong.map((w) => `${w} does not describe ${sl(s)}`), tip: 'จังหวะของ compound: 6/4 9/4 = dotted minim · 6/8 9/8 12/8 = dotted crotchet · 6/16 9/16 12/16 = dotted quaver', tipEn: 'Compound beats: 6/4 9/4 dotted minim · 6/8 9/8 12/8 dotted crotchet · 6/16 9/16 12/16 dotted quaver' },
      };
    };
  }
  // 1.3 เติมตัวเลขให้ประโยค (จำนวนจังหวะ · triplet · duplet · breve · โน้ตประจุดสองจุด)
  const SENT = [
    ['In 9/16 there are how many dotted-quaver beats in a bar?', 3, '9/16 = semiquaver 9 ตัว · dotted quaver = semiquaver 3 ตัว → 9 ÷ 3 = 3 จังหวะ', '9 semiquavers ÷ 3 = 3 dotted-quaver beats'],
    ['In 12/16 there are how many dotted-quaver beats in a bar?', 4, '12/16 = semiquaver 12 ตัว ÷ 3 = 4 จังหวะ dotted quaver', '12 semiquavers ÷ 3 = 4 dotted-quaver beats'],
    ['In 6/16 there are how many dotted-quaver beats in a bar?', 2, '6/16 = semiquaver 6 ตัว ÷ 3 = 2 จังหวะ dotted quaver', '6 semiquavers ÷ 3 = 2 dotted-quaver beats'],
    ['In 9/4 there are how many dotted-minim beats in a bar?', 3, '9/4 = crotchet 9 ตัว · dotted minim = crotchet 3 ตัว → 3 จังหวะ', '9 crotchets ÷ 3 = 3 dotted-minim beats'],
    ['In 6/4 there are how many dotted-minim beats in a bar?', 2, '6/4 = crotchet 6 ตัว ÷ 3 = 2 จังหวะ dotted minim', '6 crotchets ÷ 3 = 2 dotted-minim beats'],
    ['In 4/8 there are how many quaver beats in a bar?', 4, '4/8 เป็น simple quadruple: ห้องละ 4 จังหวะ quaver', '4/8 is simple quadruple: four quaver beats'],
    ['In 3/2, a crotchet triplet (three crotchets marked 3) is equal to how many minims?', 1, 'triplet = 3 ตัวในเวลาของ 2 ตัว · crotchet 2 ตัว = minim 1 ตัว', 'Three crotchets in the time of two = one minim'],
    ['A quaver triplet is equal to how many crotchets?', 1, 'quaver 3 ตัวในเวลาของ 2 ตัว = crotchet 1 ตัว', 'Three quavers in the time of two = one crotchet'],
    ['In 6/8, a quaver duplet (two quavers marked 2) is equal to how many quavers?', 3, 'duplet = 2 ตัวในเวลาของ 3 ตัว จึงยาวเท่า quaver 3 ตัว (1 จังหวะ dotted crotchet)', 'Two quavers in the time of three = three quavers (one dotted-crotchet beat)'],
    ['In 6/4, a crotchet duplet is equal to how many crotchets?', 3, 'crotchet 2 ตัวในเวลาของ crotchet 3 ตัว = 1 จังหวะ dotted minim', 'Two crotchets in the time of three = three crotchets'],
    ['A breve is equal to how many minims?', 4, 'breve = semibreve 2 ตัว = minim 4 ตัว', 'A breve = 2 semibreves = 4 minims'],
    ['A breve is equal to how many crotchets?', 8, 'breve = semibreve 2 ตัว = crotchet 8 ตัว', 'A breve = 8 crotchets'],
    ['A double-dotted crotchet is equal to how many semiquavers?', 7, 'crotchet = 4 · จุดแรกเพิ่มครึ่งหนึ่ง (2) · จุดที่สองเพิ่มครึ่งของจุดแรก (1) → 4 + 2 + 1 = 7', 'crotchet 4 + first dot 2 + second dot 1 = 7 semiquavers'],
    ['A double-dotted minim is equal to how many quavers?', 7, 'minim = 4 · จุดแรก 2 · จุดที่สอง 1 → 7', 'minim 4 + 2 + 1 = 7 quavers'],
    ['A double-dotted quaver is equal to how many demisemiquavers?', 7, 'quaver = 4 · จุดแรก 2 · จุดที่สอง 1 → 7', 'quaver 4 + 2 + 1 = 7 demisemiquavers'],
    ['A double-dotted minim is equal to how many crotchets?', 3.5, 'minim (2) + ครึ่งหนึ่ง (1) + ครึ่งของครึ่ง (½) = 3½', 'minim 2 + 1 + ½ = 3½ crotchets'],
  ];
  function sentenceGen() {
    return () => {
      const [q, a, th, en] = pick(SENT), show = (x) => frx(x);
      const cand = shuffle([...new Set([a + 1, a - 1, a * 2, a / 2, a + 2, Math.round(a + 0.5), 6].filter((x) => x > 0 && x !== a && (Number.isInteger(x) || x === 3.5 || x === 1.5)))]).slice(0, 3);
      return {
        tag: tag('Rhythm'), q, c: [show(a), ...cand.map(show)],
        ex: { qAlt: 'เติมตัวเลขให้ถูกต้อง', th: `${th}\nคำตอบ: ${show(a)}`, en: `${en}.\nAnswer: ${show(a)}`, why: cand.map((x) => `${show(x)} ไม่ตรงกับการคิดข้างต้น`), whyEn: cand.map((x) => `${show(x)} does not fit`), tip: 'จุดที่สองเพิ่มครึ่งหนึ่งของจุดแรก · duplet = 2 ตัวในเวลาของ 3 · triplet = 3 ตัวในเวลาของ 2', tipEn: 'A second dot adds half the first dot · duplet = 2 in the time of 3 · triplet = 3 in the time of 2' },
      };
    };
  }
  // 1.2 เขียนห้อง simple time ใหม่เป็น compound time (หรือกลับกัน)
  const CV = [
    { s: ['q'], c: ['q.'], th: 'crotchet → dotted crotchet', en: 'crotchet → dotted crotchet' },
    { s: ['8', '8', '8'], st: true, c: ['8', '8', '8'], th: 'triplet quaver → quaver 3 ตัวธรรมดา', en: 'triplet quavers → three ordinary quavers' },
    { s: ['8', '8'], c: ['8', '8'], cd: true, th: 'quaver 2 ตัว → duplet', en: 'two quavers → a duplet' },
  ];
  function convertGen() {
    return () => {
      const N = pick([2, 3]), toC = Math.random() < 0.65, clef = pick(['treble', 'bass']);
      const pcs = []; for (let i = 0; i < N; i++) pcs.push(pick(CV));
      if (!pcs.some((p) => p.st || p.cd)) pcs[Math.floor(Math.random() * N)] = CV[1 + Math.floor(Math.random() * 2)];
      const pool = nats(clef === 'treble' ? 'D4' : 'G2', clef === 'treble' ? 'F5' : 'B3'), nx = walker(pool), ks = [];
      pcs.forEach((p) => p.s.forEach(() => ks.push(nx())));
      const build = (side, opts) => { const notes = [], tuplets = []; let ki = 0; pcs.forEach((p) => { const durs = side === 's' ? p.s : p.c; const st = notes.length; durs.forEach((d) => notes.push({ keys: [ks[ki++]], dur: d.replace('.', ''), ...(d.endsWith('.') ? { dots: 1 } : {}) })); if (side === 's' && p.st && !opts.dropT) tuplets.push({ start: st, count: 3 }); if (side === 'c' && p.st && opts.keepT) tuplets.push({ start: st, count: 3 }); if (side === 'c' && p.cd && !opts.dropD) tuplets.push({ start: st, count: 2, occupied: 3 }); }); return { notes, tuplets }; };
      const sT = `${N}/4`, cT = `${N * 3}/8`;
      const S = build('s', {}), Cr = build('c', {});
      const hasT = pcs.some((p) => p.st), hasD = pcs.some((p) => p.cd);
      let wrongs;
      if (toC) {
        wrongs = [];
        if (hasT) wrongs.push({ n: build('c', { keepT: true }), t: cT, quiz: true, th: 'quaver 3 ตัวยังมีเลข 3 กำกับ ซึ่งใน compound time ไม่ต้องมี เพราะจังหวะแบ่งเป็น 3 อยู่แล้ว', en: 'the three quavers still carry a 3, which compound time does not need' });
        if (hasD) wrongs.push({ n: build('c', { dropD: true }), t: cT, quiz: true, th: 'quaver 2 ตัวไม่ได้เขียนเป็น duplet ห้องจึงสั้นไป', en: 'the two quavers are not marked as a duplet, so the bar is too short' });
        wrongs.push({ n: Cr, t: `${N * 3}/16`, quiz: true, th: `อัตราจังหวะต้องเป็น ${cT} ไม่ใช่ ${N * 3}/16`, en: `the time signature should be ${cT}` });
      } else {
        wrongs = [];
        if (hasT) wrongs.push({ n: build('s', { dropT: true }), t: sT, quiz: true, th: 'quaver 3 ตัวไม่มีเลข 3 กำกับ จึงยาวเกินจังหวะ', en: 'the three quavers are missing the triplet sign' });
        wrongs.push({ n: S, t: `${N}/2`, quiz: true, th: `อัตราจังหวะต้องเป็น ${sT} ไม่ใช่ ${N}/2`, en: `the time signature should be ${sT}` });
        if (hasD) wrongs.push({ n: { notes: S.notes, tuplets: S.tuplets.concat([]) }, t: `${N * 3}/8`, quiz: true, th: `ยังเป็นอัตราจังหวะ compound (${N * 3}/8) โจทย์ต้องการ simple time`, en: 'it is still in compound time' });
      }
      const target = toC ? { n: Cr, t: cT } : { n: S, t: sT }, given = toC ? { n: S, t: sT } : { n: Cr, t: cT };
      const opts = shuffle([{ ...target, ok: true }, ...shuffle(wrongs).slice(0, 2)]), ci = opts.findIndex((o) => o.ok), wi = [0, 1, 2].filter((i) => i !== ci);
      const nn = (o) => ({ clef, time: o.t, beam: true, groups: grpOf(o.t.split('/').map(Number)), ...(o.n.tuplets.length ? { tuplets: o.n.tuplets } : {}), ...(o.quiz ? { quiz: 'convert' } : {}), notes: o.n.notes });
      const steps = pcs.map((p) => (toC ? p.th : p.th.split(' → ').reverse().join(' → '))).filter((v, i, a) => a.indexOf(v) === i).join(' · ');
      return {
        tag: tag('Rhythm'), q: `Here is a bar in ${toC ? 'simple' : 'compound'} time. Which shows it correctly rewritten in ${toC ? 'compound' : 'simple'} time?`, c: [L3[ci], ...wi.map((i) => L3[i])],
        notation: { multi: [{ label: 'โจทย์', n: nn(given) }, ...opts.map((o, i) => ({ label: L3[i], n: nn(o) }))] },
        ex: {
          qAlt: `ห้องนี้อยู่ใน ${toC ? 'simple' : 'compound'} time บรรทัดใดเขียนใหม่เป็น ${toC ? 'compound' : 'simple'} time ได้ถูกต้อง`,
          th: `${sT} (จังหวะละ crotchet) ↔ ${cT} (จังหวะละ dotted crotchet) จำนวนจังหวะเท่าเดิม\n${steps} = บรรทัด ${L3[ci]}`,
          en: `${sT} (crotchet beats) ↔ ${cT} (dotted-crotchet beats), same number of beats.\n${steps.replace(/ · /g, '; ')} = line ${L3[ci]}.`,
          why: wi.map((i) => `${L3[i]}: ${opts[i].th}`), whyEn: wi.map((i) => `${L3[i]}: ${opts[i].en}`),
          tip: 'triplet ใน simple time = โน้ตธรรมดาใน compound time · โน้ต 2 ตัวใน compound time = duplet', tipEn: 'A simple-time triplet becomes plain notes in compound time; two notes in a compound beat need a duplet',
        },
      };
    };
  }

  /* ================= 2 PITCH ================= */
  function noteGen4() {
    return () => {
      const clef = pick(['alto', 'alto', 'treble', 'bass']), nat = pick(nats(R4[clef][0], R4[clef][1]));
      const acc = pick(['##', 'bb', '#', 'b', '', '##', 'bb']), note = withAcc(nat, acc), Lt = nat[0], li = LETTERS.indexOf(Lt);
      const others = { treble: { bass: -12, alto: -6 }, bass: { treble: 12, alto: 6 }, alto: { treble: 6, bass: -6 } }[clef];   // ชื่อของตำแหน่งเดียวกันในกุญแจอื่น
      // ตัวหลอก: ชื่อตำแหน่งนี้ในกุญแจอื่น · ตัวอักษรเดิมแต่เครื่องหมายต่าง · ตัวอักษรถัดไป
      const oc = pick(Object.keys(others)), otherL = fromDIndex(dIndex(nat) + others[oc])[0];
      const NEARA = { '##': ['#', ''], bb: ['b', ''], '#': ['##', ''], b: ['bb', ''], '': ['#', 'b'] };
      const a2 = pick(NEARA[acc]), step = fromDIndex(dIndex(nat) + pick([1, -1]))[0];
      const cands = [
        [otherL + ACCW[acc], [`${otherL + ACCW[acc]}: เป็นชื่อของตำแหน่งนี้ใน${CLTH[oc]}`, `${otherL + ACCW[acc]} is this position in the ${oc} clef`]],
        [Lt + ACCW[a2], [`${Lt + ACCW[a2]}: ตัวอักษรถูก แต่เครื่องหมายต้องเป็น${ACCTH4[acc]}`, `${Lt + ACCW[a2]}: right letter, wrong accidental`]],
        [step + ACCW[acc], [`${step + ACCW[acc]}: นับตำแหน่งผิดไป 1 ขั้น`, `${step + ACCW[acc]} is one step out`]],
        [Lt + ACCW[NEARA[acc].find((x) => x !== a2)], [`${Lt + ACCW[NEARA[acc].find((x) => x !== a2)]}: เครื่องหมายไม่ถูก`, 'wrong accidental']],
      ];
      const right = nmW(note), wrong = [];
      cands.forEach((c) => { if (c[0] !== right && wrong.length < 3 && !wrong.some((w) => w[0] === c[0])) wrong.push(c); });
      if (wrong.length < 3) throw new Error('few');
      const [pTh, pEn] = posOf4(nat, clef);
      return {
        tag: tag('Pitch'), q: 'Choose the correct name of this note.', c: [right, ...wrong.map((w) => w[0])],
        notation: { clef, notes: [W(note)] },
        ex: {
          qAlt: 'เลือกชื่อที่ถูกต้องของโน้ตตัวนี้',
          th: `ขั้นที่ 1: ${CLTH[clef]} ${CLINFO[clef].refTh}\nขั้นที่ 2: โน้ตอยู่ที่${pTh} → ${Lt}\nขั้นที่ 3: เครื่องหมาย${ACCTH4[acc]} → ${right}\nคำตอบ: ${right}`,
          en: `Step 1: ${clef} clef: ${CLINFO[clef].refEn}.\nStep 2: the note is on ${pEn} → ${Lt}.\nStep 3: ${acc ? `the sign is a ${ACCW[acc].trim()}` : 'no accidental'} → ${right}.\nAnswer: ${right}`,
          why: wrong.map((w) => w[1][0]), whyEn: wrong.map((w) => w[1][1]),
          tip: 'กุญแจอัลโต: เส้นกลางคือ middle C · ดับเบิลชาร์ป (×) สูงขึ้น 2 ครึ่งเสียง · ดับเบิลแฟลต (♭♭) ต่ำลง 2 ครึ่งเสียง', tipEn: 'Alto clef: the middle line is middle C · double sharp raises two semitones · double flat lowers two',
        },
      };
    };
  }
  // 2.2 เขียนโน้ตเสียงเดิมในอีกกุญแจ (มีกุญแจอัลโต)
  function samePitchGen4() {
    return () => {
      const pair = pick([['alto', 'treble'], ['treble', 'alto'], ['alto', 'bass'], ['bass', 'alto'], ['bass', 'treble'], ['treble', 'bass']]), [from, to] = pair;
      const nat = pick(nats(R4[from][0], R4[from][1]).filter((n) => inR(to, n))), acc = pick(['', '', '#', 'b']), k = withAcc(nat, acc);
      const off = { treble: { bass: -12, alto: -6 }, bass: { treble: 12, alto: 6 }, alto: { treble: 6, bass: -6 } }[from][to];
      const samePos = withAcc(fromDIndex(dIndex(nat) + off), acc), oct = withAcc(fromDIndex(dIndex(nat) + pick([7, -7])), acc);
      const wr = [{ k: samePos, th: 'ลอกตำแหน่งเดิมบนบรรทัด ชื่อโน้ตจึงเปลี่ยน', en: 'it copies the position on the stave, so the note changes' }, { k: oct, th: 'ชื่อถูกแต่ผิด octave', en: 'right letter, wrong octave' }].filter((w) => inR(to, natOf(w.k)) && w.k !== k);
      if (wr.length < 2) throw new Error('range');
      const opts = shuffle([{ k, ok: true }, ...wr]), ci = opts.findIndex((o) => o.ok), wi = [0, 1, 2].filter((i) => i !== ci);
      return {
        tag: tag('Pitch'), q: `Which shows this note written at the same pitch in the ${to} clef?`, c: [L3[ci], ...wi.map((i) => L3[i])],
        notation: { multi: [{ label: 'โจทย์', n: { clef: from, notes: [W(k)] } }, ...opts.map((o, i) => ({ label: L3[i], n: { clef: to, notes: [W(o.k)] } }))] },
        ex: {
          qAlt: `ข้อใดเขียนโน้ตนี้เสียงเดิมใน${CLTH[to]}`,
          th: `โน้ตในโจทย์คือ ${nm(k)}${k.slice(-1)} (${CLTH[from]} ${posOf4(nat, from)[0]})\nเสียงเดิมใน${CLTH[to]}อยู่ที่${posOf4(nat, to)[0]} = ข้อ ${L3[ci]}`,
          en: `The note is ${nm(k)}${k.slice(-1)}. In the ${to} clef it sits on ${posOf4(nat, to)[1]} = ${L3[ci]}.`,
          why: wi.map((i) => `${L3[i]}: ${opts[i].th}`), whyEn: wi.map((i) => `${L3[i]}: ${opts[i].en}`),
          tip: 'เทียบกับ middle C: เส้นน้อยใต้กุญแจซอล · เส้นกลางของกุญแจอัลโต · เส้นน้อยเหนือกุญแจฟา', tipEn: 'Middle C: a ledger line below the treble stave, the middle line of the alto clef, a ledger line above the bass stave',
        },
      };
    };
  }
  // 2.3 เทียบห้อง: เสียงเดิม · สูงขึ้นหรือต่ำลงหนึ่ง octave (มีกุญแจอัลโต)
  const SAY = { same: 'at the same pitch as', up: 'one octave higher than', down: 'one octave lower than' };
  const RELTH = (r, b, a) => (r === 'same' ? `${b} เสียงเดียวกับ${a}` : `${b} ${r === 'up' ? 'สูง' : 'ต่ำ'}กว่า${a} หนึ่ง octave`);
  function compareGen4() {
    return () => {
      const c1 = pick(CLEFS), c2 = pick(CLEFS.filter((c) => c !== c1));
      const pool = nats(R4[c1][0], R4[c1][1]).filter((n) => dIndex(n) >= dIndex(R4[c1][0]) + 2 && dIndex(n) <= dIndex(R4[c1][1]) - 2), nx = walker(pool), mel = [nx(), nx(), nx()];
      const rel = pick(['same', 'up', 'down']), sh = { same: 0, up: 7, down: -7 }[rel], cand = mel.map((k) => fromDIndex(dIndex(k) + sh));
      if (!cand.every((k) => inR(c2, k))) throw new Error('range');
      const said = Math.random() < 0.5 ? rel : pick(['same', 'up', 'down'].filter((x) => x !== rel)), truth = said === rel;
      return {
        tag: tag('Pitch'), q: `Bar B is written ${SAY[said]} bar A. True or false?`, c: TF(truth),
        notation: { multi: [{ label: 'A', n: { clef: c1, time: '3/4', notes: mel.map((k) => ({ keys: [k], dur: 'q' })) } }, { label: 'B', n: { clef: c2, time: '3/4', notes: cand.map((k) => ({ keys: [k], dur: 'q' })) } }] },
        ex: { qAlt: `${RELTH(said, 'ห้อง B เขียน', 'ห้อง A')} จริงหรือเท็จ`, th: `A (${CLTH[c1]}): ${mel.join(' ')}\nB (${CLTH[c2]}): ${cand.join(' ')}\n${RELTH(rel, 'B', ' A')} → ข้อความนี้${truth ? 'ถูก' : 'ผิด'}`, en: `A: ${mel.join(' ')} · B: ${cand.join(' ')}. B is ${SAY[rel]} A, so ${truth ? 'true' : 'false'}.`, why: [truth ? 'ข้อความถูกต้อง' : RELTH(rel, 'B', ' A')], whyEn: [truth ? 'The statement is correct' : `B is ${SAY[rel]} A`], tip: 'อ่านชื่อพร้อมเลข octave ของโน้ตตัวแรกทั้งสองห้อง (4 = octave ของ middle C)', tipEn: 'Name the first note of each bar with its octave number' },
      };
    };
  }
  // 2.4 โน้ตเสียงเดียวกันต่างชื่อ (enharmonic)
  function enharmonics(k) { const out = [], m0 = midi(k), d0 = dIndex(k); [-2, -1, 1, 2].forEach((dl) => { const n = fromDIndex(d0 + dl), av = m0 - midi(n); if (av >= -2 && av <= 2) out.push(spell(n[0], n.slice(-1), av)); }); return out; }
  function enharmonicGen() {
    return () => {
      const clef = pick(CLEFS), nat = pick(nats(R4[clef][0], R4[clef][1]).slice(2, -2)), acc = pick(['#', 'b', '##', 'bb', '#', 'b']), k = withAcc(nat, acc);
      const eq = enharmonics(k).filter((x) => Math.abs(avOf(x)) <= (Math.abs(avOf(k)) === 2 ? 1 : 2));
      if (!eq.length) throw new Error('none');
      const ans = pick(eq.filter((x) => Math.abs(avOf(x)) <= 1).length ? eq.filter((x) => Math.abs(avOf(x)) <= 1) : eq);
      const cand = [];
      [1, -1].forEach((d) => { const av = avOf(ans) + d; if (av >= -2 && av <= 2) cand.push(spell(ans[0], ans.slice(-1), av)); });
      const nb = fromDIndex(dIndex(ans) + pick([1, -1])); cand.push(spell(nb[0], nb.slice(-1), Math.max(-2, Math.min(2, avOf(ans)))));
      [1, -1].forEach((d) => { const av = avOf(k) + d; if (av >= -2 && av <= 2) cand.push(spell(k[0], k.slice(-1), av)); });
      const wrong = []; shuffle(cand).forEach((x) => { if (midi(x) !== midi(k) && !wrong.some((w) => nmW(w) === nmW(x)) && wrong.length < 3) wrong.push(x); });
      if (wrong.length < 3) throw new Error('few');
      return {
        tag: tag('Pitch'), q: 'Which is the enharmonic equivalent of this note?', c: [nmW(ans), ...wrong.map(nmW)],
        notation: { clef, notes: [W(k)] },
        ex: {
          qAlt: 'โน้ตใดเป็นเสียงเดียวกันแต่ชื่อต่างกัน (enharmonic) กับโน้ตตัวนี้',
          th: `โน้ตในโจทย์คือ ${nmW(k)} · ${nmW(ans)} เป็นเสียงเดียวกัน (กดคีย์เปียโนตัวเดียวกัน) แต่ใช้ตัวอักษรต่างกัน\nคำตอบ: ${nmW(ans)}`,
          en: `The note is ${nmW(k)}; ${nmW(ans)} is the same pitch with a different letter name.\nAnswer: ${nmW(ans)}`,
          why: wrong.map((w) => `${nmW(w)} สูงหรือต่ำกว่า ${nmW(k)} ไม่ใช่เสียงเดียวกัน`), whyEn: wrong.map((w) => `${nmW(w)} is a different pitch`),
          tip: 'enharmonic = เสียงเดียวกันคนละชื่อ เช่น F♯ = G♭ · E♯ = F · C double sharp = D', tipEn: 'Enharmonic = same pitch, different name: F♯ = G♭, E♯ = F, C double sharp = D',
        },
      };
    };
  }

  /* ================= 3 KEYS AND SCALES ================= */
  const KPOS = {
    '#': { treble: { F: 'F5', C: 'C5', G: 'G5', D: 'D5', A: 'A4', E: 'E5', B: 'B4' }, bass: { F: 'F3', C: 'C3', G: 'G3', D: 'D3', A: 'A2', E: 'E3', B: 'B2' }, alto: { F: 'F4', C: 'C4', G: 'G4', D: 'D4', A: 'A3', E: 'E4', B: 'B3' } },
    b: { treble: { B: 'B4', E: 'E5', A: 'A4', D: 'D5', G: 'G4', C: 'C5', F: 'F4' }, bass: { B: 'B2', E: 'E3', A: 'A2', D: 'D3', G: 'G2', C: 'C3', F: 'F2' }, alto: { B: 'B3', E: 'E4', A: 'A3', D: 'D4', G: 'G3', C: 'C4', F: 'F3' } },
  };
  const NEXTK = { G: 'D', D: 'A', A: 'E', E: 'B', B: 'F#', F: 'Bb', Bb: 'Eb', Eb: 'Ab', Ab: 'Db', Db: 'Gb' };
  function keySigPicGen4() {
    return () => {
      const k = Math.random() < 0.6 ? pick(KEYS4.filter((x) => sigList(sigKey(x)).length >= 3)) : pick(KEYS4.filter((x) => sigList(sigKey(x)).length >= 1));
      const maj = sigKey(k), clef = pick(['treble', 'bass', 'alto', 'treble', 'bass']);
      const list = sigList(maj).map((x) => [x[0], x.endsWith('♯') ? '#' : 'b']), a0 = list[0][1], P = KPOS[a0][clef];
      const lowOf = (pos) => fromDIndex(dIndex(pos) - 7);
      const g = (arr) => arr.map(([l, a, pos]) => ({ keys: [pos || KPOS[a][clef][l]], dur: 'q', accs: [a], ghost: true }));
      const wr = [];
      if (list.length > 1) { const sw = list.slice(); [sw[0], sw[1]] = [sw[1], sw[0]]; wr.push({ v: g(sw), th: `เรียงผิด ต้องเริ่มที่ ${list[0][0]}${SYM[a0]}`, en: `wrong order: it must start with ${list[0][0]}${SYM[a0]}` }); wr.push({ v: g(list.slice(0, -1)), th: `ขาด ${list[list.length - 1][0]}${SYM[a0]}`, en: `${list[list.length - 1][0]}${SYM[a0]} is missing` }); }
      const li = Math.floor(Math.random() * list.length), lowPos = lowOf(P[list[li][0]]);
      if (inR(clef, lowPos)) wr.push({ v: g(list.map(([l, a], i) => [l, a, i === li ? lowPos : null])), th: `${list[li][0]}${SYM[a0]} อยู่ผิด octave (${posOf4(lowPos, clef)[0]})`, en: `${list[li][0]}${SYM[a0]} is in the wrong octave` });
      wr.push({ v: g(list.map(([l]) => [l, a0 === '#' ? 'b' : '#', KPOS[a0][clef][l]])), th: `ใช้${a0 === '#' ? 'แฟลต' : 'ชาร์ป'}แทน${a0 === '#' ? 'ชาร์ป' : 'แฟลต'}`, en: `it uses ${a0 === '#' ? 'flats' : 'sharps'} instead of ${a0 === '#' ? 'sharps' : 'flats'}` });
      if (list.length < 5 && NEXTK[maj]) { const more = sigList(NEXTK[maj]).map((x) => [x[0], x.endsWith('♯') ? '#' : 'b']); wr.push({ v: g(more), th: `มีเครื่องหมาย ${more.length} ตัว มากเกินไป 1 ตัว`, en: `it has ${more.length} accidentals, one too many` }); }
      const opts = shuffle([{ v: g(list), ok: true }, ...shuffle(wr).slice(0, 3)]), LL = ['A', 'B', 'C', 'D'].slice(0, opts.length), ci = opts.findIndex((o) => o.ok), wi = LL.map((_, i) => i).filter((i) => i !== ci);
      return {
        tag: tag('Keys & scales'), q: `Which is the correctly written key signature of ${KName(k)}?`, c: [LL[ci], ...wi.map((i) => LL[i])],
        notation: { multi: opts.map((o, i) => ({ label: LL[i], n: { clef, notes: o.v } })) },
        ex: {
          qAlt: `ข้อใดเขียน key signature ของ ${KName(k)} ได้ถูกต้อง`,
          th: `${k[1] === 'minor' ? `${KName(k)} ใช้ key signature เดียวกับ ${KN(maj)} (คู่สัมพันธ์)\n` : ''}${KN(maj)} มี ${sigList(maj).join(' ')} เรียงตามลำดับ${a0 === '#' ? 'ชาร์ป F C G D A' : 'แฟลต B E A D G'} วางบนเส้นหรือช่องของโน้ตนั้นใน${CLTH[clef]}พอดี = ข้อ ${LL[ci]}`,
          en: `${k[1] === 'minor' ? `${KName(k)} uses the key signature of ${KN(maj)}.\n` : ''}${KN(maj)} has ${sigList(maj).join(' ')}, in order, each on its own line or space = ${LL[ci]}.`,
          why: wi.map((i) => `${LL[i]}: ${opts[i].th}`), whyEn: wi.map((i) => `${LL[i]}: ${opts[i].en}`),
          tip: 'ชาร์ป F C G D A E B · แฟลต B E A D G C F · 5 ชาร์ป = B major / G♯ minor · 5 แฟลต = D♭ major / B♭ minor', tipEn: 'Five sharps = B major / G♯ minor · five flats = D♭ major / B♭ minor',
          img: [{ cap: `${KName(k)} ใน${CLTH[clef]}`, capEn: `${KName(k)} in the ${clef} clef`, n: { clef, key: maj } }],
        },
      };
    };
  }
  // 3.3 คีย์ของทำนอง
  function melodyKeyGen4() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), maj = sigKey(k), minor = k[1] === 'minor', t0 = ton(clef, k);
      let ks, mel = false;
      if (!minor) { const sc = scale4(t0, 'major'); ks = pick([[0, 2, 4, 2, 6, 7], [4, 5, 4, 2, 1, 0], [7, 6, 5, 4, 2, 0]]).map((i) => sc[i]); }
      else if (Math.random() < 0.5) { const sc = scale4(t0, 'harmonic'); ks = pick([[0, 2, 4, 2, 6, 7], [4, 3, 2, 1, 6, 7], [2, 1, 0, 4, 6, 7]]).map((i) => sc[i]); }
      else { const sc = scale4(t0, 'melodic', 'asc'); mel = true; ks = pick([[0, 2, 4, 5, 6, 7], [2, 3, 4, 5, 6, 7]]).map((i) => sc[i]); }
      if (ks.some((x) => !x)) throw new Error('scale');
      const K2 = (x, d) => { const p = parse(x), inSig = (sigOf(maj)[p.letter] || '') === accOf(x); return { keys: [x], dur: d || 'q', accs: [inSig ? '' : (accOf(x) || 'n')] }; };
      const notes = [K2(ks[0]), K2(ks[1]), K2(ks[2]), K2(ks[3]), { bar: true }, K2(ks[4], 'h'), K2(ks[5], 'h')];
      const twin = minor ? [maj, 'major'] : [RELMIN[maj], 'minor'];
      const others = shuffle(KEYS4.filter((x) => KName(x) !== KName(k) && KName(x) !== KName(twin))).slice(0, 2), c = [KName(k), KName(twin), ...others.map(KName)];
      const r7 = minor ? scale4(t0, 'harmonic')[6] : null, nmN = (x) => nm(x) + (accOf(x) ? '' : '♮');
      return {
        tag: tag('Keys & scales'), q: 'What is the key of this melody?', c,
        notation: { clef, ...(maj !== 'C' ? { key: maj } : {}), time: '4/4', end: 'final', notes },
        ex: {
          qAlt: 'ทำนองนี้อยู่ในคีย์อะไร',
          th: `ขั้นที่ 1: key signature ${sigDesc(k)} = ${KN(maj)} หรือ ${pretty(RELMIN[maj])} minor\nขั้นที่ 2: ${minor ? `มี ${mel ? `${nmN(ks[3])} และ ${nmN(ks[4])} (ขั้นที่ 6 และ 7 ที่ยกขึ้น)` : `${nmN(r7)} (ขั้นที่ 7 ที่ยกขึ้น)`} → ไมเนอร์` : 'ไม่มีขั้นที่ 7 ที่ยกขึ้นของไมเนอร์ → เมเจอร์'}\nขั้นที่ 3: จบที่โทนิก ${nm(ks[5])}\nคำตอบ: ${KName(k)}`,
          en: `Step 1: the key signature (${sigDescEn(k)}) gives ${KN(maj)} or ${pretty(RELMIN[maj])} minor.\nStep 2: ${minor ? 'raised notes of the minor key appear' : 'no raised minor 7th'}.\nStep 3: it ends on ${nm(ks[5])}.\nAnswer: ${KName(k)}`,
          why: c.slice(1).map((x) => (x === KName(twin) ? `${x} ใช้ key signature เดียวกัน แต่${minor ? 'จะไม่มีโน้ตที่ยกขึ้น' : 'ต้องมีขั้นที่ 7 ที่ยกขึ้น'}` : `${x} มี key signature ต่างกัน`)),
          whyEn: c.slice(1).map((x) => (x === KName(twin) ? `${x} shares the key signature but ${minor ? 'has no raised notes' : 'would need a raised 7th'}` : `${x} has a different key signature`)),
          tip: 'G♯ minor ยกขั้นที่ 7 เป็น F double sharp · B♭ minor ยกขั้นที่ 7 เป็น A♮', tipEn: 'G♯ minor raises its 7th to F double sharp; B♭ minor raises its 7th to A♮',
        },
      };
    };
  }
  // 3.4 chromatic scale เขียนถูกไหม (ทุกตัวอักษรต้องมี และไม่ใช้ตัวอักษรเดียวกันเกิน 2 ครั้งติดกัน)
  const STARTS = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B3', 'Bb3', 'Eb4', 'F#4'];
  // ขาขึ้นใช้ชื่อแบบชาร์ป ขาลงใช้ชื่อแบบแฟลต · โน้ตแรกและโน้ตสุดท้ายใช้ชื่อเดียวกับโน้ตเริ่ม
  const SHN = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'], FLN = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  function chromaticOf(start, asc) {
    const m0 = midi(start), out = [];
    for (let i = 0; i <= 12; i++) {
      const m = m0 + (asc ? i : -i);
      if (i === 0 || i === 12) { out.push(start.replace(/-?\d$/, String(Math.floor(m / 12) - 1 + (start[0] === 'B' && accOf(start) === '#' ? -1 : 0) + (start[0] === 'C' && accOf(start) === 'b' ? 1 : 0)))); continue; }
      out.push((asc ? SHN : FLN)[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1));
    }
    return out;
  }
  function chromaticOk(sc) {
    if (sc.length !== 13) return false;
    const d = sc.slice(1).map((x, i) => midi(x) - midi(sc[i]));
    if (!d.every((x) => Math.abs(x) === 1 && x === d[0])) return false;
    if (new Set(sc.map((x) => x[0])).size !== 7) return false;
    for (let i = 2; i < sc.length; i++) if (sc[i][0] === sc[i - 1][0] && sc[i][0] === sc[i - 2][0]) return false;
    return sc.every((x) => Math.abs(avOf(x)) <= 1 || true);
  }
  function chromaticGen() {
    return () => {
      const st = pick(STARTS), asc = Math.random() < 0.55, start = asc ? st : st.replace(/\d$/, (o) => String(+o + 1));
      const sc = chromaticOf(start, asc);
      if (!chromaticOk(sc) || sc.some((x) => !x || Math.abs(avOf(x)) > 1)) throw new Error('bad');
      const truth = Math.random() < 0.5; let shown = sc, why = 'ข้อความถูกต้อง', whyEn = 'The statement is correct';
      if (!truth) {
        const kind = pick(['triple', 'pitch', 'skip']), i = 2 + Math.floor(Math.random() * 9);
        shown = sc.slice();
        if (kind === 'pitch') { shown.splice(i, 1); shown.splice(i, 0, shown[i - 1]); why = `โน้ตตัวที่ ${i + 1} ซ้ำเสียงกับตัวก่อนหน้า จึงขาดไป 1 semitone`; whyEn = `note ${i + 1} repeats the previous pitch, so a semitone is missing`; }
        else if (kind === 'triple') { const p = parse(sc[i]); const alt = [-1, 1].map((d) => fromDIndex(dIndex(sc[i]) + d)).find((n) => n[0] === sc[i - 1][0] || n[0] === sc[i + 1][0]); if (!alt) throw new Error('alt'); const av = midi(sc[i]) - midi(alt); if (Math.abs(av) > 2) throw new Error('av'); shown[i] = spell(alt[0], alt.slice(-1), av); if (!(shown[i][0] === shown[i - 1][0] && (shown[i - 2] || '')[0] === shown[i][0]) && !(shown[i][0] === (shown[i + 1] || '')[0] && shown[i][0] === (shown[i + 2] || '')[0]) && !(shown[i][0] === shown[i - 1][0] && shown[i][0] === (shown[i + 1] || '')[0])) throw new Error('not triple'); why = `ตัวอักษร ${shown[i][0]} ถูกใช้ 3 ครั้งติดกัน (${p.letter !== shown[i][0] ? `โน้ตตัวที่ ${i + 1} ควรเขียนเป็น ${nm(sc[i])}` : ''})`; whyEn = `the letter ${shown[i][0]} is used three times in a row`; }
        else { const j = sc.findIndex((x, n) => n > 0 && n < 12 && x[0] !== sc[n - 1][0] && x[0] !== sc[n + 1][0]); if (j < 0) throw new Error('skip'); const alt = fromDIndex(dIndex(sc[j]) + (asc ? -1 : 1)), av = midi(sc[j]) - midi(alt); if (Math.abs(av) > 2) throw new Error('av'); shown[j] = spell(alt[0], alt.slice(-1), av); if (new Set(shown.map((x) => x[0])).size === 7) throw new Error('still all'); why = `ไม่มีตัวอักษร ${sc[j][0]} เลย (โน้ตตัวที่ ${j + 1} ควรเขียนเป็น ${nm(sc[j])})`; whyEn = `the letter ${sc[j][0]} is never used`; }
        if (chromaticOk(shown)) throw new Error('still ok');
      }
      const first = nm(start), dir = asc ? 'ascending' : 'descending';
      // เครื่องหมายจรมีผลทั้งห้อง: โน้ตเนเชอรัลที่ตามหลังโน้ตตัวอักษรเดียวกันที่มีเครื่องหมาย ต้องใส่เนเชอรัล
      const state = {}, withA = shown.map((x) => { const id = natOf(x), a = accOf(x), cur = state[id] || ''; state[id] = a; return { keys: [x], dur: 'q', accs: [a === cur ? '' : (a || 'n')] }; });
      return {
        tag: tag('Keys & scales'), q: `This is a correctly written chromatic scale beginning on ${first} (${dir}). True or false?`, c: TF(truth),
        notation: { clef: 'treble', notes: withA },
        ex: {
          qAlt: `นี่คือ chromatic scale ที่เขียนถูกต้อง เริ่มที่ ${first} (${asc ? 'ขาขึ้น' : 'ขาลง'}) จริงหรือเท็จ`,
          th: `chromatic scale ไล่ทีละครึ่งเสียงครบ 12 ครั้ง กติกาการเขียน: ใช้ทุกตัวอักษร A–G และไม่ใช้ตัวอักษรเดียวกันเกิน 2 ครั้งติดกัน\nตัวอย่างที่ถูก: ${sc.map(nm).join(' ')}\n${truth ? 'บรรทัดในโจทย์เขียนถูกตามกติกา ข้อความนี้ถูก' : `${why} ข้อความนี้ผิด`}`,
          en: `A chromatic scale moves by 12 semitones; every letter is used and no letter more than twice in a row.\nA correct version: ${sc.map(nm).join(' ')}.\n${truth ? 'The scale shown follows the rules. True.' : `${whyEn}. False.`}`,
          why: [why], whyEn: [whyEn],
          tip: 'วิธีที่ง่ายที่สุด: ขาขึ้นใช้ชาร์ป ขาลงใช้แฟลต แล้วตรวจว่าไม่มีตัวอักษรไหนหายหรือซ้ำ 3 ครั้ง', tipEn: 'Easiest: sharps going up, flats coming down; then check no letter is missing or used three times',
        },
      };
    };
  }
  // 3.5 เติม X Y ให้ครบบันไดเสียง (harmonic และ melodic)
  function scaleCompleteGen4() {
    return () => {
      const k = Math.random() < 0.7 ? pick(MINORS) : pickKey(), minor = k[1] === 'minor', form = minor ? pick(['harmonic', 'melodic']) : 'major';
      const clef = pick(['treble', 'bass']), asc = form === 'melodic' ? Math.random() < 0.5 : Math.random() < 0.6, sc = scale4(ton(clef, k), form, asc ? 'asc' : 'desc');
      if (sc.some((x) => !x)) throw new Error('scale');
      const pos = [pick([5, 6]), pick([1, 2, 3, 4])].sort((a, b) => a - b);
      const order = asc ? sc.slice() : sc.slice().reverse(), di = (i) => (asc ? i : 7 - i);
      const notes = order.map((x, i) => { const ri = di(i); return pos.includes(ri) ? { keys: [x], dur: 'w', accs: [''], ghost: true, txtAbove: ri === pos[0] ? 'X' : 'Y' } : W(x); });
      const other = form === 'melodic' ? scale4(ton(clef, k), 'melodic', asc ? 'desc' : 'asc') : form === 'harmonic' ? scale4(ton(clef, k), 'melodic', 'desc') : null;
      const alt = (i) => { if (other && other[i] && other[i] !== sc[i]) return nm(other[i]); const av = avOf(sc[i]) + (Math.random() < 0.5 ? 1 : -1); return Math.abs(av) <= 2 ? nm(spell(sc[i][0], sc[i].slice(-1), av)) : nm(spell(sc[i][0], sc[i].slice(-1), avOf(sc[i]) - Math.sign(av))); };
      const nb = (i) => nm(sc[Math.min(7, i + 1)]);
      const ansX = nm(sc[pos[0]]), ansY = nm(sc[pos[1]]), opt = (x, y) => `X = ${x} · Y = ${y}`;
      const wrong = [...new Set([opt(alt(pos[0]), ansY), opt(ansX, alt(pos[1])), opt(alt(pos[0]), alt(pos[1])), opt(nb(pos[0]), ansY), opt(ansX, nb(pos[1]))])].filter((x) => x !== opt(ansX, ansY)).slice(0, 3);
      if (wrong.length < 3) throw new Error('few');
      const nmS = `${KName(k)}${FORMN[form]}`;
      return {
        tag: tag('Keys & scales'), q: `Which notes are needed at X and Y to complete the scale of ${nmS}, ${asc ? 'ascending' : 'descending'}?`, c: [opt(ansX, ansY), ...wrong],
        notation: { clef, notes },
        ex: { qAlt: `ต้องเติมโน้ตอะไรที่ X และ Y จึงจะเป็นบันไดเสียง ${nmS}`, th: `${nmS} ${asc ? 'ขาขึ้น' : 'ขาลง'}: ${scTxt(sc)}\nX คือขั้นที่ ${pos[0] + 1} = ${ansX} · Y คือขั้นที่ ${pos[1] + 1} = ${ansY}`, en: `${nmS}: ${scTxt(sc)}.\nX = degree ${pos[0] + 1} = ${ansX}; Y = degree ${pos[1] + 1} = ${ansY}.`, why: wrong.map((w) => `${w}: ตัวอักษรหรือเครื่องหมายไม่ตรงกับบันไดเสียงนี้`), whyEn: wrong.map((w) => `${w}: wrong letter or accidental`), tip: MINFACT, tipEn: MINFACTEN },
      };
    };
  }
  // 3.6 บันไดเสียงที่เขียนถูก (A B C)
  function scaleCheckGen4() {
    return () => {
      const k = pickKey(), minor = k[1] === 'minor', form = minor ? pick(['harmonic', 'melodic']) : 'major', clef = pick(['treble', 'bass']), asc = Math.random() < 0.5;
      const sc = scale4(ton(clef, k), form, asc ? 'asc' : 'desc');
      if (sc.some((x) => !x)) throw new Error('scale');
      const show = (a) => (asc ? a : a.slice().reverse()), errs = [];
      sc.forEach((x, i) => { if (i === 0 || i === 7) return; [1, -1].forEach((d) => { const av = avOf(x) + d; if (Math.abs(av) <= 2) errs.push({ i, a: spell(x[0], x.slice(-1), av) }); }); });
      if (form === 'melodic') { const oth = scale4(ton(clef, k), 'melodic', asc ? 'desc' : 'asc'); [5, 6].forEach((i) => { if (oth[i] !== sc[i]) errs.push({ i, a: oth[i], mel: true }); }); }
      const e1 = pick(errs), e2 = pick(errs.filter((e) => e.i !== e1.i));
      const mkV = (e) => { const a = sc.slice(); a[e.i] = e.a; return { a: show(a), th: `${nm(e.a)} ควรเป็น ${nm(sc[e.i])}${e.mel ? ` (${asc ? 'ขาขึ้นต้องยก' : 'ขาลงไม่ยก'})` : ''}`, en: `${nm(e.a)} should be ${nm(sc[e.i])}` }; };
      const vers = shuffle([{ a: show(sc), ok: true }, mkV(e1), mkV(e2)]), ci = vers.findIndex((v) => v.ok), wi = [0, 1, 2].filter((i) => i !== ci), nmS = `${KName(k)}${FORMN[form]}`;
      return {
        tag: tag('Keys & scales'), q: `Which is the correctly written scale of ${nmS}, ${asc ? 'ascending' : 'descending'}?`, c: [L3[ci], ...wi.map((i) => L3[i])],
        notation: { multi: vers.map((v, i) => ({ label: L3[i], n: { clef, notes: v.a.map((x) => W(x)) } })) },
        ex: { qAlt: `บรรทัดใดเขียนบันไดเสียง ${nmS} ${asc ? 'ขาขึ้น' : 'ขาลง'} ถูกต้อง`, th: `${nmS} ${asc ? 'ขาขึ้น' : 'ขาลง'}: ${show(sc).map(nm).join(' ')} = บรรทัด ${L3[ci]}`, en: `${nmS}: ${show(sc).map(nm).join(' ')} = line ${L3[ci]}.`, why: wi.map((i) => `${L3[i]}: ${vers[i].th}`), whyEn: wi.map((i) => `${L3[i]}: ${vers[i].en}`), tip: MINFACT, tipEn: MINFACTEN },
      };
    };
  }
  // 3.7 ข้อความเกี่ยวกับบันไดเสียงที่ให้มา (ชื่อบันไดเสียง · ขั้นคู่ที่กว้างที่สุด · จำนวนคู่ semitone · ชื่อขั้น)
  function scaleFactsGen() {
    return () => {
      const k = pickKey(), minor = k[1] === 'minor', form = minor ? pick(['harmonic', 'melodic']) : 'major', clef = pick(['treble', 'bass']), asc = form === 'melodic' ? true : Math.random() < 0.6;
      const sc = scale4(ton(clef, k), form, asc ? 'asc' : 'desc');
      if (sc.some((x) => !x)) throw new Error('scale');
      let shown = asc ? sc : sc.slice().reverse();
      const semis = form === 'harmonic' ? 3 : 2, aug = form === 'harmonic';
      const kind = pick(['name', 'name', 'largest', 'semis', 'tech']);
      let stmt, truth, th, en;
      if (kind === 'name') {
        const fake = minor ? (form === 'harmonic' ? 'melodic' : 'harmonic') : null, how = pick(fake ? ['ok', 'fake', 'bad'] : ['ok', 'bad']);
        truth = how === 'ok'; stmt = `This is the correctly written scale of ${KName(k)}${FORMN[how === 'fake' ? fake : form]}, ${asc ? 'ascending' : 'descending'}`;
        th = `บันไดเสียงที่ให้คือ ${KName(k)}${FORMN[form]} ${asc ? 'ขาขึ้น' : 'ขาลง'}${how === 'fake' ? ` ไม่ใช่${FORMN[fake]}` : ''}`; en = `It is ${KName(k)}${FORMN[form]}.`;
        if (how === 'bad') { const i = 1 + Math.floor(Math.random() * 6), av = avOf(sc[i]) + pick([1, -1]); if (Math.abs(av) > 2) throw new Error('av'); const bad = sc.slice(); bad[i] = spell(sc[i][0], sc[i].slice(-1), av); shown = asc ? bad : bad.reverse(); th = `โน้ตขั้นที่ ${i + 1} ต้องเป็น ${nm(sc[i])} แต่ในภาพเป็น ${nm(spell(sc[i][0], sc[i].slice(-1), av))}`; en = `Degree ${i + 1} should be ${nm(sc[i])}.`; }
      }
      else if (kind === 'largest') { const said = pick(['major 2nd', 'augmented 2nd']); truth = aug ? said === 'augmented 2nd' : said === 'major 2nd'; stmt = `The largest interval between two notes next to each other is a${said[0] === 'a' ? 'n' : ''} ${said}`; th = aug ? 'harmonic minor มีช่องกว้างระหว่างขั้นที่ 6 กับ 7 = augmented 2nd (3 semitones) ซึ่งกว้างที่สุด' : 'บันไดเสียงนี้ไม่มี augmented 2nd โน้ตที่อยู่ติดกันห่างกันไม่เกิน major 2nd (tone)'; en = aug ? 'The harmonic minor has an augmented 2nd between degrees 6 and 7.' : 'No step is wider than a major 2nd.'; }
      else if (kind === 'semis') { const said = pick([2, 3]); truth = said === semis; stmt = `There are ${said === 2 ? 'two' : 'three'} pairs of semitones in this scale`; th = `${form === 'harmonic' ? 'harmonic minor มี semitone 3 คู่ (2–3 · 5–6 · 7–8)' : form === 'melodic' ? 'melodic minor ขาขึ้นมี semitone 2 คู่ (2–3 · 7–8)' : 'เมเจอร์มี semitone 2 คู่ (3–4 · 7–8)'}`; en = `This scale has ${semis} semitone pairs.`; }
      else { const d = Math.floor(Math.random() * 7), nOk = sc[d], fake = sc[(d + pick([1, 2, 5, 6])) % 7]; truth = Math.random() < 0.5; const nShow = truth ? nOk : fake; stmt = `The ${TECH[d]} is ${nm(nShow)}`; th = `${TECH[d]} (${TECHTH[d]}) คือขั้นที่ ${d + 1} ของ ${KName(k)} = ${nm(nOk)}`; en = `The ${TECH[d]} is degree ${d + 1}: ${nm(nOk)}.`; }
      return {
        tag: tag('Keys & scales'), q: `Look at this scale. ${stmt}. True or false?`, c: TF(truth),
        notation: { clef, notes: shown.map((x) => W(x)) },
        ex: { qAlt: `ดูบันไดเสียงนี้ ข้อความต่อไปนี้จริงหรือเท็จ`, th: `${th}\nข้อความนี้${truth ? 'ถูก' : 'ผิด'}`, en: `${en} ${truth ? 'True' : 'False'}.`, why: [truth ? 'ข้อความถูกต้อง' : th], whyEn: [truth ? 'The statement is correct' : en], tip: 'ชื่อขั้น: tonic supertonic mediant subdominant dominant submediant leading note', tipEn: 'Technical names: tonic, supertonic, mediant, subdominant, dominant, submediant, leading note' },
      };
    };
  }
  // ชื่อขั้นของบันไดเสียง
  function techNameGen() {
    return () => {
      const k = pickKey(), sc = scale4(ton('treble', k), k[1] === 'minor' ? 'harmonic' : 'major'), d = Math.floor(Math.random() * 7);
      if (sc.some((x) => !x)) throw new Error('scale');
      if (Math.random() < 0.5) {
        const wrong = shuffle([0, 1, 2, 3, 4, 5, 6].filter((x) => x !== d)).slice(0, 3);
        return { tag: tag('Keys & scales'), q: `Which note is the ${TECH[d]} of ${KName(k)}?`, c: [nm(sc[d]), ...wrong.map((x) => nm(sc[x]))],
          ex: { qAlt: `โน้ตใดคือ ${TECH[d]} ของ ${KName(k)}`, th: `${TECH[d]} (${TECHTH[d]}) คือขั้นที่ ${d + 1}\n${KName(k)}${k[1] === 'minor' ? ' (harmonic)' : ''}: ${scTxt(sc)}\nคำตอบ: ${nm(sc[d])}`, en: `The ${TECH[d]} is degree ${d + 1}: ${nm(sc[d])}.`, why: wrong.map((x) => `${nm(sc[x])} คือ ${TECH[x]} (ขั้นที่ ${x + 1})`), whyEn: wrong.map((x) => `${nm(sc[x])} is the ${TECH[x]}`), tip: 'tonic(1) supertonic(2) mediant(3) subdominant(4) dominant(5) submediant(6) leading note(7)', tipEn: 'tonic 1, supertonic 2, mediant 3, subdominant 4, dominant 5, submediant 6, leading note 7' } };
      }
      const wrong = shuffle([0, 1, 2, 3, 4, 5, 6].filter((x) => x !== d)).slice(0, 3);
      return { tag: tag('Keys & scales'), q: `In ${KName(k)}, ${nm(sc[d])} is the…`, c: [TECH[d], ...wrong.map((x) => TECH[x])],
        ex: { qAlt: `ใน ${KName(k)} โน้ต ${nm(sc[d])} มีชื่อขั้นว่าอะไร`, th: `${nm(sc[d])} คือขั้นที่ ${d + 1} ของ ${KName(k)} = ${TECH[d]} (${TECHTH[d]})`, en: `${nm(sc[d])} is degree ${d + 1}: the ${TECH[d]}.`, why: wrong.map((x) => `${TECH[x]} คือขั้นที่ ${x + 1} (${nm(sc[x])})`), whyEn: wrong.map((x) => `the ${TECH[x]} is degree ${x + 1}`), tip: 'dominant = ขั้นที่ 5 · subdominant = ขั้นที่ 4 · submediant = ขั้นที่ 6', tipEn: 'Dominant 5 · subdominant 4 · submediant 6' } };
    };
  }

  /* ================= 4 INTERVALS (ระหว่างโน้ตสองตัวในบันไดเสียงเดียวกัน) ================= */
  function diatonicPair() {
    const k = pickKey(), form = k[1] === 'minor' ? pick(['harmonic', 'melodic']) : 'major', clef = pick(['treble', 'bass']);
    const sc = scale4(ton(clef, k), form, 'asc'); if (sc.some((x) => !x)) return null;
    const up8 = (x) => x.replace(/\d$/, (o) => String(+o + 1)), two = sc.slice(0, 7).concat(sc.slice(0, 7).map(up8));
    const i = Math.floor(Math.random() * 7), j = i + 1 + (Math.random() < 0.08 ? 6 : Math.floor(Math.random() * 6)), lo = two[i], hi = two[j];   // คู่ 8 ไม่บ่อย
    if (!lo || !hi || !inR(clef, natOf(lo)) || !inR(clef, natOf(hi))) return null;
    const q = ivlQual(lo, hi); if (!q) return null;
    return { k, form, clef, lo, hi, n: j - i + 1, q, name: ivlName(lo, hi) };
  }
  const QUALS = ['perfect', 'major', 'minor', 'diminished', 'augmented'];
  function ivlTypeGen4() {
    return () => {
      const P = diatonicPair(); if (!P) throw new Error('pair');
      const wrong = QUALS.filter((q) => q !== P.q), st = midi(P.hi) - midi(P.lo), walk = letterWalk(P.lo, P.hi).map((x) => x[0]);
      return {
        tag: tag('Intervals'), q: 'Name the type of this interval (perfect, major, minor, diminished or augmented).', c: [P.q, ...wrong],
        notation: { clef: P.clef, notes: [W(P.lo), W(P.hi)] },
        ex: {
          qAlt: 'ขั้นคู่นี้เป็นชนิดใด',
          th: `ขั้นที่ 1: นับตัวอักษร ${walk.join(' → ')} = คู่ ${P.n}\nขั้นที่ 2: ${nm(P.lo)} ถึง ${nm(P.hi)} ห่าง ${st} semitones\nขั้นที่ 3: คู่ ${P.n} ${PERF.includes(P.n) ? `perfect = ${BASE[P.n]} · ขาด 1 = diminished · เกิน 1 = augmented` : `major = ${BASE[P.n]} · minor = ${BASE[P.n] - 1} · diminished = ${BASE[P.n] - 2} · augmented = ${BASE[P.n] + 1}`}\nคำตอบ: ${P.name}`,
          en: `Count letters: ${walk.join(' → ')} = a ${NUMN(P.n)}. ${nm(P.lo)}–${nm(P.hi)} spans ${st} semitones, so it is ${P.name}.`,
          why: wrong.map((q) => (PERF.includes(P.n) && (q === 'major' || q === 'minor') ? `คู่ ${P.n} ไม่มีชนิด ${q}` : !PERF.includes(P.n) && q === 'perfect' ? `คู่ ${P.n} ไม่มีชนิด perfect` : `${q} ${NUMN(P.n)} ต้องห่าง ${QSEMI(q, P.n)} semitones`)),
          whyEn: wrong.map((q) => (PERF.includes(P.n) && (q === 'major' || q === 'minor') ? `a ${NUMN(P.n)} cannot be ${q}` : !PERF.includes(P.n) && q === 'perfect' ? `a ${NUMN(P.n)} cannot be perfect` : `a ${q} ${NUMN(P.n)} spans ${QSEMI(q, P.n)} semitones`)),
          tip: 'perfect ±1 ครึ่งเสียง = augmented/diminished · major −1 = minor · minor −1 = diminished · major +1 = augmented', tipEn: 'Perfect ±1 = augmented/diminished · major −1 = minor −1 = diminished · major +1 = augmented',
        },
      };
    };
  }
  function ivlBuildGen4() {
    return () => {
      const P = diatonicPair(); if (!P) throw new Error('pair');
      const cand = [];
      [1, -1].forEach((d) => { const av = avOf(P.hi) + d; if (Math.abs(av) <= 2) cand.push(spell(P.hi[0], P.hi.slice(-1), av)); });
      enharmonics(P.hi).forEach((x) => cand.push(x));
      [1, -1].forEach((d) => { const n = fromDIndex(dIndex(P.hi) + d); cand.push(spell(n[0], n.slice(-1), Math.max(-2, Math.min(2, avOf(P.hi))))); });
      const wrong = []; shuffle(cand).forEach((x) => { if (nm(x) !== nm(P.hi) && dIndex(x) > dIndex(P.lo) && !wrong.some((w) => nm(w) === nm(x)) && wrong.length < 3) wrong.push(x); });
      if (wrong.length < 3) throw new Error('few');
      const desc = (x) => { const n = ivlName(P.lo, x); if (n && midi(x) !== midi(P.hi)) return `ขั้นคู่ ${n}`; return `เสียงเดียวกับ ${nm(P.hi)} แต่ใช้ตัวอักษร ${x[0]} จึงเป็นคู่ ${ivlNum(P.lo, x)} ไม่ใช่คู่ ${P.n}`; };
      const descEn = (x) => { const n = ivlName(P.lo, x); if (n && midi(x) !== midi(P.hi)) return `a ${n}`; return `the same sound as ${nm(P.hi)}, but the letter ${x[0]} makes it a ${NUMN(ivlNum(P.lo, x))}`; };
      return {
        tag: tag('Intervals'), q: `Which note is a ${P.name} higher than this note?`, c: [nm(P.hi), ...wrong.map(nm)],
        notation: { clef: P.clef, notes: [W(P.lo)] },
        ex: {
          qAlt: `โน้ตใดสูงกว่าโน้ตนี้เป็นขั้นคู่ ${P.name}`,
          th: `ขั้นที่ 1: คู่ ${P.n} → นับขึ้น ${P.n} ตัวอักษรจาก ${nm(P.lo)}: ${letterWalk(P.lo, P.hi).map((x) => x[0]).join(' → ')}\nขั้นที่ 2: ${P.name} ต้องห่าง ${QSEMI(P.q, P.n)} semitones → ${nm(P.hi)}\nคำตอบ: ${nm(P.hi)}`,
          en: `Count ${P.n} letters up from ${nm(P.lo)}, then ${QSEMI(P.q, P.n)} semitones for a ${P.name}: ${nm(P.hi)}.`,
          why: wrong.map((w) => `${nm(w)}: ${desc(w)}`), whyEn: wrong.map((w) => `${nm(w)}: ${descEn(w)}`),
          tip: 'augmented 4th กับ diminished 5th เสียงเท่ากันแต่คนละตัวอักษร ต้องนับตัวอักษรก่อนเสมอ', tipEn: 'An augmented 4th and a diminished 5th sound the same but use different letters: count letters first',
        },
      };
    };
  }

  /* ================= 5 TRIADS AND CHORDS (I IV V · ไมเนอร์ใช้ harmonic) ================= */
  const RN = ['I', 'IV', 'V'], RD = { I: 0, IV: 3, V: 4 }, RNAME = { I: 'tonic', IV: 'subdominant', V: 'dominant' };
  const triadOn = (k, clef, rn) => { const sc = scale4(ton(clef, k), k[1] === 'minor' ? 'harmonic' : 'major'); const up8 = (x) => x.replace(/\d$/, (o) => String(+o + 1)); const two = sc.slice(0, 7).concat(sc.slice(0, 7).map(up8)); const d = RD[rn]; return [two[d], two[d + 2], two[d + 4]]; };
  function triadTFGen4() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), rn = pick(RN), tr = triadOn(k, clef, rn);
      if (tr.some((x) => !x)) throw new Error('tri');
      const truth = Math.random() < 0.45; let shown = tr, saidRn = rn, why = 'ข้อความถูกต้อง', whyEn = 'The statement is correct';
      if (!truth) { if (Math.random() < 0.5) { saidRn = pick(RN.filter((r) => r !== rn)); why = `นี่คือ ${RNAME[rn]} triad (${rn}) ไม่ใช่ ${RNAME[saidRn]} (${saidRn})`; whyEn = `this is the ${RNAME[rn]} triad (${rn})`; } else { const i = pick([1, 2]), av = avOf(tr[i]) + (Math.random() < 0.5 ? 1 : -1); if (Math.abs(av) > 2) throw new Error('av'); shown = tr.slice(); shown[i] = spell(tr[i][0], tr[i].slice(-1), av); why = `${nm(shown[i])} ควรเป็น ${nm(tr[i])}`; whyEn = `${nm(shown[i])} should be ${nm(tr[i])}`; } }
      const right = triadOn(k, clef, saidRn);
      return {
        tag: tag('Triads & chords'), q: `This is the ${RNAME[saidRn]} triad in ${KName(k)}. True or false?`, c: TF(truth),
        notation: { clef, notes: [{ keys: shown, dur: 'w' }] },
        ex: { qAlt: `นี่คือ ${RNAME[saidRn]} triad ของ ${KName(k)} จริงหรือเท็จ`, th: `${RNAME[saidRn]} triad (${saidRn}) ของ ${KName(k)} สร้างบนขั้นที่ ${RD[saidRn] + 1}: ${right.map(nm).join(' – ')}${k[1] === 'minor' && saidRn === 'V' ? ' (ใช้ขั้นที่ 7 ที่ยกขึ้นตาม harmonic minor)' : ''}\n${truth ? 'ตรงกับในโจทย์ ข้อความนี้ถูก' : `${why} ข้อความนี้ผิด`}`, en: `The ${RNAME[saidRn]} triad of ${KName(k)} is ${right.map(nm).join(' – ')}.\n${truth ? 'True.' : `${whyEn}. False.`}`, why: [why], whyEn: [whyEn], tip: 'I = ขั้นที่ 1 · IV = ขั้นที่ 4 · V = ขั้นที่ 5 · ในไมเนอร์ V มีขั้นที่ 7 ที่ยกขึ้น', tipEn: 'I on degree 1, IV on 4, V on 5; in minor keys V contains the raised 7th' },
      };
    };
  }
  function triadNameGen() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), rn = pick(RN), tr = triadOn(k, clef, rn);
      if (tr.some((x) => !x)) throw new Error('tri');
      const sig = Math.random() < 0.5, maj = sigKey(k), accs = tr.map((x) => (sig ? ((sigOf(maj)[x[0]] || '') === accOf(x) ? '' : (accOf(x) || 'n')) : null));
      return {
        tag: tag('Triads & chords'), q: `Name this triad in ${KName(k)}: I, IV or V?`, c: [rn, ...RN.filter((r) => r !== rn)],
        notation: { clef, ...(sig && maj !== 'C' ? { key: maj } : {}), notes: [{ keys: tr, dur: 'w', ...(sig ? { accs } : {}) }] },
        ex: { qAlt: `ทรัยแอดนี้ใน ${KName(k)} คือ I IV หรือ V`, th: `โน้ตล่างสุด (root) คือ ${nm(tr[0])} ซึ่งเป็นขั้นที่ ${RD[rn] + 1} ของ ${KName(k)} → ${rn} (${RNAME[rn]})`, en: `The root ${nm(tr[0])} is degree ${RD[rn] + 1} of ${KName(k)}: ${rn}.`, why: RN.filter((r) => r !== rn).map((r) => `${r} สร้างบนขั้นที่ ${RD[r] + 1} (${nm(triadOn(k, clef, r)[0])})`), whyEn: RN.filter((r) => r !== rn).map((r) => `${r} is built on degree ${RD[r] + 1}`), tip: 'ทรัยแอดใน root position: โน้ตล่างสุดบอกขั้นของคอร์ด', tipEn: 'In root position the lowest note tells you the chord' },
      };
    };
  }
  // 5.3 บอกคอร์ดในท่อนเพลง (คอร์ด 4 เสียง โน้ตล่างเป็น root)
  function chordNameGen() {
    return () => {
      const k = pickKey(), rns = shuffle(RN.slice()), mark = Math.floor(Math.random() * 3), clef = 'treble';
      const dn = (x) => x.replace(/\d$/, (o) => String(+o - 1)), upo = (x) => x.replace(/\d$/, (o) => String(+o + 1));
      const chords = rns.map((rn) => { let t = triadOn(k, 'bass', rn); if (dIndex(t[0]) > dIndex('D3')) t = t.map(dn); return { rn, keys: [t[0], t[2], upo(t[1]), upo(t[0])].sort((a, b) => dIndex(a) - dIndex(b)) }; });
      if (chords.some((c) => c.keys.some((x) => !x))) throw new Error('chord');
      const maj = sigKey(k), acc = (x) => ((sigOf(maj)[x[0]] || '') === accOf(x) ? '' : (accOf(x) || 'n'));
      const notes = chords.map((c, i) => ({ keys: c.keys, dur: 'h', accs: c.keys.map(acc), ...(i === mark ? { txtAbove: '*' } : {}) }));
      const rn = rns[mark];
      return {
        tag: tag('Triads & chords'), q: `The key is ${KName(k)}. Name the chord marked * : I, IV or V?`, c: [rn, ...RN.filter((r) => r !== rn)],
        notation: { clef: 'bass', ...(maj !== 'C' ? { key: maj } : {}), notes },
        ex: { qAlt: `คีย์ ${KName(k)} คอร์ดที่มีเครื่องหมาย * คือ I IV หรือ V`, th: `คอร์ดนี้มีโน้ต ${[...new Set(chords[mark].keys.map(nm))].join(' ')} โน้ตล่างสุด (root) คือ ${nm(chords[mark].keys[0])} = ขั้นที่ ${RD[rn] + 1} → ${rn}`, en: `The chord contains ${[...new Set(chords[mark].keys.map(nm))].join(' ')}; its root ${nm(chords[mark].keys[0])} is degree ${RD[rn] + 1}: ${rn}.`, why: RN.filter((r) => r !== rn).map((r) => `${r} มีโน้ต ${triadOn(k, 'bass', r).map(nm).join(' ')}`), whyEn: RN.filter((r) => r !== rn).map((r) => `${r} contains ${triadOn(k, 'bass', r).map(nm).join(' ')}`), tip: 'คอร์ดอาจมีโน้ตซ้ำและเรียงสลับ ให้รวบรวมชื่อโน้ตทั้งหมดก่อน แล้วหาว่าตรงกับทรัยแอดไหน', tipEn: 'Collect all the note names (ignore doubling), then match them to I, IV or V' },
      };
    };
  }

  /* ================= 6 TERMS, SIGNS AND INSTRUMENTS ================= */
  // ศัพท์ของ G4 ตามรายการใน Qualification Specification (อิตาเลียน 15 · ฝรั่งเศส 6)
  const TERMS4 = [
    ['affettuoso', 'tenderly', 'style', 'อย่างอ่อนโยน', 'คล้ายคำว่า affection'],
    ['alla breve', 'with a minim beat (2/2)', 'word', 'นับ minim เป็นจังหวะ เท่ากับ 2/2', 'เขียนแทนด้วย ¢ ได้'],
    ['amabile', 'pleasant', 'style', 'อย่างน่ารัก น่าฟัง', 'คล้ายคำว่า amiable'],
    ['appassionato', 'with passion', 'style', 'อย่างเร่าร้อน', 'คล้ายคำว่า passionate'],
    ['assai', 'very', 'word', 'มาก', 'allegro assai = เร็วมาก'],
    ['come prima', 'as before', 'word', 'เหมือนตอนแรก', 'come = เหมือน · prima = แรก'],
    ['comodo, tempo comodo', 'at a comfortable speed', 'tempo', 'ด้วยความเร็วที่สบาย ๆ', 'คล้ายคำว่า comfortable'],
    ['con brio', 'with vigour, lively', 'style', 'อย่างมีพลัง มีชีวิตชีวา', 'brio = ความกระฉับกระเฉง'],
    ['deciso', 'with determination', 'style', 'อย่างเด็ดขาด', 'คล้ายคำว่า decisive'],
    ['larghetto', 'rather slow (but not as slow as largo)', 'tempo', 'ค่อนข้างช้า แต่ไม่ช้าเท่า largo', '-etto = เล็กลง จึงช้าน้อยกว่า largo'],
    ['mesto', 'sad', 'style', 'อย่างเศร้า', 'ความหมายเดียวกับ triste'],
    ['misterioso', 'mysterious', 'style', 'อย่างลึกลับ', 'คล้ายคำว่า mysterious'],
    ['ritmico', 'rhythmically', 'style', 'อย่างมีจังหวะชัดเจน', 'คล้ายคำว่า rhythmic'],
    ['rubato, tempo rubato', 'with some freedom of time', 'tchange', 'ยืดหดจังหวะได้บ้างอย่างอิสระ', 'rubato แปลตรงตัวว่า “ขโมย” เวลา'],
    ['stringendo', 'gradually getting faster', 'tchange', 'ค่อย ๆ เร็วขึ้น', 'ความหมายใกล้กับ accelerando'],
    ['animé', 'animated, lively', 'style', 'มีชีวิตชีวา (ฝรั่งเศส)', 'ฝรั่งเศสของ animato'],
    ['douce', 'sweet', 'style', 'อ่อนหวาน (ฝรั่งเศส)', 'ฝรั่งเศสของ dolce'],
    ['lent', 'slow', 'tempo', 'ช้า (ฝรั่งเศส)', 'ฝรั่งเศสของ lento'],
    ['modéré', 'at a moderate speed', 'tempo', 'ความเร็วปานกลาง (ฝรั่งเศส)', 'ฝรั่งเศสของ moderato'],
    ['retenu', 'held back', 'tchange', 'รั้งไว้ (ฝรั่งเศส)', 'ฝรั่งเศสของ ritenuto'],
    ['vite', 'quick', 'tempo', 'เร็ว (ฝรั่งเศส)', 'vite ฟังคล้าย “ไว”'],
  ];
  const ALLT = [...TERMS4, ...TERMS3, ...TERMS2, ...TERMS1];
  const DIST4 = { tempo: ['tempo'], tchange: ['tchange', 'tempo'], word: ['word'], style: ['style'], dyn: ['dyn', 'dchange'], dchange: ['dchange', 'dyn'], form: ['form', 'tchange'] };
  const NEARG = [['sad', 'sad, sorrowful'], ['sweet', 'graceful'], ['animated, lively', 'lively, quick', 'with vigour, lively'], ['slow', 'slow, stately', 'very slow, solemn', 'rather slow (but not as slow as largo)'], ['with force', 'bold, strong', 'energetic', 'with determination', 'emphatic, accented'], ['playful, merry', 'playful, joking'], ['held back', 'held back'], ['gradually getting faster', 'gradually getting quicker', 'getting faster'], ['at a moderate speed', 'moderately', 'at a medium speed'], ['quick', 'fast', 'lively, quick', 'fast (faster than allegro)', 'quick, lively', 'fairly quick (but not as quick as allegro)'], ['tenderly', 'sweet', 'pleasant']];
  const near = (a, b) => a === b || NEARG.some((g) => g.includes(a) && g.includes(b));
  function termGen4(newOnly) {
    return () => {
      const src = newOnly || Math.random() < 0.6 ? TERMS4 : pick([TERMS3, TERMS2, TERMS1]);
      const [t, m, cat, th, tip] = pick(src), poolCat = DIST4[cat] || [cat];
      const pool = [...new Set(ALLT.filter((x) => poolCat.includes(x[2]) && !near(m, x[1])).map((x) => x[1]))];
      if (pool.length < 3) throw new Error('pool');
      const wrong = shuffle(pool).slice(0, 3), owner = (mm) => ALLT.filter((x) => x[1] === mm).map((x) => x[0]).join(' / ');
      return { tag: tag('Terms & signs'), q: `What does ${t} mean?`, c: [m, ...wrong], ex: { qAlt: `${t} แปลว่าอะไร`, th: `${t} = ${th}`, en: `${t} = ${m}.`, why: wrong.map((w) => `“${w}” คือความหมายของ ${owner(w)}`), whyEn: wrong.map((w) => `“${w}” is ${owner(w)}`), tip, tipEn: `${t}: ${m}` } };
    };
  }
  // 6.2 ศัพท์ที่ความหมายใกล้เคียงกัน
  const SIMILAR = [['mesto', 'triste'], ['lent', 'lento'], ['modéré', 'moderato'], ['douce', 'dolce'], ['retenu', 'ritenuto'], ['animé', 'animato'], ['stringendo', 'accelerando'], ['deciso', 'risoluto'], ['rallentando', 'ritardando'], ['giocoso', 'scherzando']];
  const SIMPOOL = ['largo', 'presto', 'tranquillo', 'pesante', 'leggiero', 'cantabile', 'maestoso', 'grazioso', 'sostenuto', 'agitato', 'andante', 'allegretto', 'misterioso', 'affettuoso', 'vite', 'comodo', 'subito', 'sempre'];
  function similarGen() {
    return () => {
      const pair = pick(SIMILAR), flip = Math.random() < 0.5, a = flip ? pair[1] : pair[0], b = flip ? pair[0] : pair[1];
      const mean = (t) => { const e = ALLT.find((x) => x[0].split(/,\s*/).map((s) => s.replace(/\s*\(.*$/, '').trim()).includes(t)); if (!e) throw new Error('no term ' + t); return e[1]; };
      const wrong = shuffle(SIMPOOL.filter((t) => !pair.includes(t) && !near(mean(t), mean(a)))).slice(0, 3);
      return { tag: tag('Terms & signs'), q: `Which term has a meaning similar to ${a}?`, c: [b, ...wrong], ex: { qAlt: `ศัพท์ใดมีความหมายใกล้เคียงกับ ${a}`, th: `${a} = ${mean(a)} · ${b} = ${mean(b)} ความหมายใกล้เคียงกัน`, en: `${a} = ${mean(a)}; ${b} = ${mean(b)}.`, why: wrong.map((w) => `${w} = ${mean(w)}`), whyEn: wrong.map((w) => `${w} = ${mean(w)}`), tip: 'ศัพท์ฝรั่งเศสของ G4 หลายคำมีคู่ภาษาอิตาเลียน: lent = lento · modéré = moderato · douce = dolce · retenu = ritenuto · animé = animato', tipEn: 'Several French terms pair with Italian ones: lent/lento, modéré/moderato, douce/dolce, retenu/ritenuto, animé/animato' } };
    };
  }
  // 6.3 ชื่อ ornament
  const ORN = [
    { m: 'trill', th: 'tr เหนือโน้ตคือ trill ให้รัวสลับโน้ตนั้นกับโน้ตที่อยู่สูงกว่า 1 ขั้นเร็ว ๆ', x: { orn: 'tr' } },
    { m: 'upper turn', th: 'เครื่องหมายรูปตัว S นอน (∾) คือ upper turn เล่นโน้ตบน → โน้ตหลัก → โน้ตล่าง → โน้ตหลัก', x: { orn: 'turn' } },
    { m: 'upper mordent', th: 'เส้นหยักสั้นไม่มีขีดตั้งคือ upper mordent เล่นโน้ตหลัก → โน้ตบน → โน้ตหลักเร็ว ๆ', x: { orn: 'mordent' } },
    { m: 'lower mordent', th: 'เส้นหยักสั้นที่มีขีดตั้งผ่านคือ lower mordent เล่นโน้ตหลัก → โน้ตล่าง → โน้ตหลักเร็ว ๆ', x: { orn: 'mordent_inverted' } },
    { m: 'acciaccatura', th: 'โน้ตเล็กที่มีขีดเฉียงผ่านหางคือ acciaccatura เล่นเร็วมากก่อนโน้ตหลัก (ขยี้)', x: { grace: { keys: ['E5'], dur: '8', slash: true } } },
    { m: 'appoggiatura', th: 'โน้ตเล็กที่ไม่มีขีดเฉียงคือ appoggiatura กินเวลาจากโน้ตหลัก มักครึ่งหนึ่งของค่าโน้ต', x: { grace: { keys: ['E5'], dur: '8', slash: false } } },
  ];
  function ornamentGen() {
    return () => {
      const o = pick(ORN), wrong = shuffle(ORN.filter((x) => x !== o)).slice(0, 3);
      return { tag: tag('Terms & signs'), q: 'What is the name of this ornament?', c: [o.m, ...wrong.map((x) => x.m)], notation: { clef: 'treble', time: '2/4', notes: [{ keys: ['D5'], dur: 'q', ...o.x }, { keys: ['C5'], dur: 'q' }, { bar: true }, { keys: ['B4'], dur: 'h' }] },
        ex: { qAlt: 'ornament นี้ชื่ออะไร', th: o.th, en: `It is ${o.m === 'acciaccatura' || o.m === 'appoggiatura' ? 'an' : 'a'} ${o.m}.`, why: wrong.map((x) => `${x.m}: ${x.th.split(' คือ ')[0]}`), whyEn: wrong.map((x) => `that would be a different sign (${x.m})`), tip: 'mordent มีขีดตั้ง = lower · ไม่มีขีด = upper · โน้ตประดับมีขีดเฉียง = acciaccatura', tipEn: 'A mordent with a vertical line is lower, without it upper; a slashed grace note is an acciaccatura' } };
    };
  }
  // 6.4 เครื่องดนตรีในวงออร์เคสตรา 16 ชิ้น (ตาม Qual Spec) และคำสั่งของเครื่องสาย
  const INST = [
    ['violin', 'string', 'treble'], ['viola', 'string', 'alto'], ['cello', 'string', 'bass'], ['double bass', 'string', 'bass'],
    ['flute', 'woodwind', 'treble'], ['oboe', 'woodwind', 'treble'], ['clarinet', 'woodwind', 'treble'], ['bassoon', 'woodwind', 'bass'],
    ['trumpet', 'brass', 'treble'], ['horn', 'brass', 'treble'], ['trombone', 'brass', 'bass'], ['tuba', 'brass', 'bass'],
    ['timpani', 'percussion', 'bass'], ['side drum', 'percussion', null], ['bass drum', 'percussion', null], ['cymbals', 'percussion', null],
  ];
  const FAMTH = { string: 'เครื่องสาย', woodwind: 'เครื่องลมไม้', brass: 'เครื่องทองเหลือง', percussion: 'เครื่องกระทบ' };
  const LOWEST = { string: 'double bass', woodwind: 'bassoon', brass: 'tuba' }, HIGHEST = { string: 'violin', woodwind: 'flute', brass: 'trumpet' };
  const DIRS = [['pizz.', 'pluck the strings', 'ดีดสาย'], ['arco', 'play with the bow', 'สีด้วยคันชัก (หลังจาก pizz.)'], ['con sord.', 'with a mute', 'ใส่ที่ลดเสียง (mute)'], ['senza sord.', 'without a mute', 'ไม่ใส่ที่ลดเสียง'], ['sul G', 'play on the G string', 'เล่นบนสาย G'], ['avec sourdine', 'with a mute (French)', 'ใส่ที่ลดเสียง (ภาษาฝรั่งเศส)']];
  function instrumentGen() {
    return () => {
      const kind = pick(['family', 'family', 'clef', 'lowest', 'pitch', 'dir', 'mute']), A = (s) => (/^[aeiou]/.test(s) ? 'an' : 'a');
      let stmt, truth, th, en;
      if (kind === 'family') { const [n, f] = pick(INST), said = Math.random() < 0.5 ? f : pick(['string', 'woodwind', 'brass', 'percussion'].filter((x) => x !== f)); truth = said === f; stmt = `The ${n} is ${A(said)} ${said} instrument`; th = `${n} อยู่ในกลุ่ม${FAMTH[f]} (${f})`; en = `The ${n} is ${A(f)} ${f} instrument.`; }
      else if (kind === 'clef') { const [n, , c] = pick(INST.filter((x) => x[2])), said = Math.random() < 0.5 ? c : pick(['treble', 'alto', 'bass'].filter((x) => x !== c)); truth = said === c; stmt = `Music for the ${n} is usually written in the ${said} clef`; th = `${n} ปกติเขียนด้วย${CLTH[c]}${n === 'viola' ? ' (วิโอลาเป็นเครื่องหลักที่ใช้กุญแจอัลโต)' : ''}`; en = `The ${n} usually reads the ${c} clef.`; }
      else if (kind === 'lowest') {
        // เทียบเฉพาะเครื่องดนตรีของ G4 · ไม่ถามเครื่องลมไม้ที่สูงที่สุด เพราะ piccolo (G5) สูงกว่า flute
        const f = pick(['string', 'woodwind', 'brass']), lo = f === 'woodwind' ? true : Math.random() < 0.5, ans = lo ? LOWEST[f] : HIGHEST[f];
        const cand = INST.filter((x) => x[1] === f).map((x) => x[0]), said = Math.random() < 0.5 ? ans : pick(cand.filter((x) => x !== ans));
        truth = said === ans; stmt = `Of the ${cand.join(', ')}, the ${said} is the ${lo ? 'lowest' : 'highest'}-sounding`;
        th = `ในกลุ่ม ${cand.join(' ')} เสียง${lo ? 'ต่ำ' : 'สูง'}ที่สุดคือ ${ans}`; en = `Of these, the ${ans} is the ${lo ? 'lowest' : 'highest'}.`;
      }
      else if (kind === 'pitch') { const [n] = pick(INST.filter((x) => x[1] === 'percussion')), def = n === 'timpani', said = pick(['definite', 'indefinite']); truth = (said === 'definite') === def; stmt = `The ${n} ${n === 'cymbals' ? 'produce' : 'produces'} sounds of ${said} pitch`; th = `${n} ${def ? 'ตั้งเสียงเป็นโน้ตได้ (definite pitch)' : 'ไม่มีระดับเสียงแน่นอน (indefinite pitch)'}`; en = `The ${n} ${def ? 'has definite pitch' : 'has indefinite pitch'}.`; }
      else if (kind === 'dir') { const d = pick(DIRS), other = pick(DIRS.filter((x) => x !== d)), useOther = Math.random() < 0.5; truth = !useOther; stmt = `‘${d[0]}’ means ${useOther ? other[1] : d[1]}`; th = `${d[0]} = ${d[2]}`; en = `${d[0]} means ${d[1]}.`; }
      else { const [n, f] = pick(INST.filter((x) => x[1] === 'string' || x[1] === 'brass' || x[1] === 'woodwind')); truth = f !== 'woodwind'; stmt = `The ${n} can be played ‘con sord.’ (with a mute)`; th = f === 'woodwind' ? `เครื่องลมไม้อย่าง ${n} ไม่ใช้ mute คำสั่ง con sord. ใช้กับเครื่องสายและเครื่องทองเหลือง` : `${n} เป็น${FAMTH[f]} ใส่ mute ได้ จึงเล่น con sord. ได้`; en = f === 'woodwind' ? 'Woodwind instruments do not use mutes; con sord. is for strings and brass.' : `${n === 'horn' ? 'Horns' : `The ${n}`} can use a mute.`; }
      return { tag: tag('Terms & signs'), q: `${stmt}. True or false?`, c: TF(truth), ex: { qAlt: 'ข้อความเกี่ยวกับเครื่องดนตรีนี้จริงหรือเท็จ', th: `${th}\nข้อความนี้${truth ? 'ถูก' : 'ผิด'}`, en: `${en} ${truth ? 'True' : 'False'}.`, why: [truth ? 'ข้อความถูกต้อง' : th], whyEn: [truth ? 'The statement is correct' : en], tip: 'สาย: violin viola cello double bass · ลมไม้: flute oboe clarinet bassoon · ทองเหลือง: trumpet horn trombone tuba · กระทบ: timpani (definite) side drum bass drum cymbals (indefinite)', tipEn: 'Strings, woodwind, brass and percussion: timpani are the only definite-pitch percussion of the four' } };
    };
  }

  /* ---------------- ลงทะเบียน ---------------- */
  reg('a4TimeSig', timeSigGen4()); reg('a4Describe', describeGen4()); reg('a4Sentence', sentenceGen()); reg('a4Convert', convertGen());
  reg('a4NoteName', noteGen4()); reg('a4SamePitch', samePitchGen4()); reg('a4Compare', compareGen4()); reg('a4Enharmonic', enharmonicGen());
  reg('a4KeySigPic', keySigPicGen4()); reg('a4MelodyKey', melodyKeyGen4()); reg('a4Chromatic', chromaticGen()); reg('a4ScaleComplete', scaleCompleteGen4());
  reg('a4ScaleCheck', scaleCheckGen4()); reg('a4ScaleFacts', scaleFactsGen()); reg('a4TechName', techNameGen());
  reg('a4IvlType', ivlTypeGen4()); reg('a4IvlBuild', ivlBuildGen4());
  reg('a4TriadTF', triadTFGen4()); reg('a4TriadName', triadNameGen()); reg('a4ChordName', chordNameGen());
  reg('a4TermNew', termGen4(true)); reg('a4Term', termGen4(false)); reg('a4Similar', similarGen()); reg('a4Ornament', ornamentGen()); reg('a4Instrument', instrumentGen());
  M.G14H.G4 = { KEYS4, scale4, ton, sigKey, KName, TERMS4, nm, nmW, addIv, ivlName };
})();
