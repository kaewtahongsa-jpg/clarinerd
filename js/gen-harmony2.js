/* =========================================================
   gen-harmony2.js — โจทย์สุ่มของวิชา Harmony: เสียงประสาน 4 แนว บทที่ 7–12 (28 ธ.ค. 2569)
   ตัวสร้างโจทย์ 34 ตัว: โน้ตนอกคอร์ด คอร์ด 6/4 คอร์ดเซเวนท์ secondary dominant การเปลี่ยนกุญแจเสียง คอร์ดโครมาติก
   ใช้ตัวช่วย Harmony.Q จาก js/gen-harmony1.js และคำตอบทุกข้อคำนวณจาก window.Harmony (js/harmony.js)
   ห้ามใช้ regex lookbehind, Array.prototype.at, structuredClone (Safari ก่อน 16.4)
   ========================================================= */
(() => {
  const M = Music, H = window.Harmony;
  if (!H || !H.Q) return;
  const G = M.GEN, Q = H.Q;
  const { TAG, MAJ, MIN, TQ, IQ, pick, shuffle, chance, until, choices, keyName, chordName, tonesText, grandOf, prog, v4, semis, pcUp, sameSound, soundSet, oneProblem, clean, hlPicture, closeTriad, isMinor, mode, anyKey } = Q;
  const show = H.show, rnT = H.rnText, VT = H.VOICE_TH, mid = H.midi, pcN = H.pc;
  const LET = ['C', 'D', 'E', 'F', 'G', 'A', 'B'], VO = ['s', 'a', 't', 'b'];
  const scaleOf = (key) => H.keyInfo(key).scale;
  /** โน้ตของบันไดเสียง (เมเจอร์ หรือไมเนอร์แบบเนเชอรัล) ที่ตำแหน่งตัวอักษร d */
  const noteAt = (key, d) => { const L = LET[((d % 7) + 7) % 7], o = Math.floor(d / 7); return scaleOf(key).filter((x) => x.charAt(0) === L)[0] + o; };
  const stepN = (key, n, k) => noteAt(key, H.dia(n) + k);
  const hasPc = (ch, n) => ch.tones.indexOf(pcN(n)) >= 0;
  const inRange = (x, n) => mid(n) >= mid(H.RANGE[x][0]) && mid(n) <= mid(H.RANGE[x][1]);
  const tonicRn = (key) => (isMinor(key) ? 'i' : 'I');
  const MEM = (ch, p) => (p === ch.root ? 'โน้ตราก' : p === ch.third ? 'โน้ตตัวที่ 3' : p === ch.fifth ? 'โน้ตตัวที่ 5' : p === ch.seventh ? 'โน้ตตัวที่ 7' : 'โน้ตในคอร์ด');
  const MEMS = (ch, p) => { const m = MEM(ch, p); return /\d$/.test(m) ? m + ' ' : m; };
  const sevFig = (rn) => /(7|65|43|42)$/.test(rn.split('/')[0]);
  const letterUp = (p, k) => LET[(LET.indexOf(p.charAt(0)) + k + 70) % 7];
  /** pc ในบันไดเสียงของคีย์ที่มีตัวอักษร L */
  const scalePcOfLetter = (key, L) => scaleOf(key).filter((x) => x.charAt(0) === L)[0];
  const ACC_SYM = { '#': '♯', b: '♭', '##': '𝄪', bb: '𝄫' };

  /* =========================================================
     บทที่ 7 โน้ตนอกคอร์ด
     ========================================================= */
  const NCT_KEYS = ['C', 'G', 'D', 'F', 'Bb', 'A', 'Eb'];
  const NCT_PAIRS = [['I', 'V'], ['I', 'IV'], ['IV', 'I'], ['V', 'I'], ['I', 'vi'], ['IV', 'V'], ['ii6', 'V'], ['V', 'vi'], ['I', 'I6']];
  const NCT_DESC = { PT: 'เข้าทีละขั้นและออกทีละขั้นในทิศเดิม', NT: 'เข้าทีละขั้นแล้วออกทีละขั้นกลับมาที่โน้ตเดิม', SUS: 'ค้างมาจากคอร์ดก่อนหน้าแล้วคลี่คลายลงทีละขั้น', RET: 'ค้างมาจากคอร์ดก่อนหน้าแล้วคลี่คลายขึ้นทีละขั้น', APP: 'กระโดดเข้าแล้วออกทีละขั้น และมักอยู่บนจังหวะหนัก', ET: 'เข้าทีละขั้นแล้วกระโดดออก', ANT: 'เป็นโน้ตของคอร์ดถัดไปที่มาถึงก่อนเวลา', PED: 'เป็นโน้ตเบสที่ลากยาวขณะที่คอร์ดข้างบนเปลี่ยนไป' };
  const NTH = H.NCT_TH;
  const NCT_CONF = { PT: ['NT', 'ET', 'ANT'], NT: ['PT', 'ET', 'APP'], SUS: ['RET', 'APP', 'ANT'], RET: ['SUS', 'APP', 'ANT'], APP: ['ET', 'SUS', 'NT'], ET: ['APP', 'NT', 'PT'], ANT: ['SUS', 'PT', 'ET'], PED: ['SUS', 'NT', 'ANT'] };
  const NCT_TYPES = ['PT', 'NT', 'SUS', 'RET', 'APP', 'ET', 'ANT'];
  const defLine = (t) => `${NTH[t]} คือโน้ตนอกคอร์ดที่${NCT_DESC[t]}`;
  const subNote = (v, h) => (Array.isArray(v) ? (typeof v[h] === 'string' ? v[h].split(':')[0] : v[h].k) : v);
  const QUARTER_RULES = ['par5', 'par8', 'contra5', 'contra8', 'crossing', 'range', 'spacing', 'leap', 'aug2'];

  /** ประดับแนว x ของสองคอร์ดที่แต่งไว้ ให้มีโน้ตนอกคอร์ดชนิด ty หนึ่งตัว (null ถ้าทำไม่ได้) */
  function nctBuild(key, rns, r, x, ty) {
    const X = r.chords[0][x], Y = r.chords[1][x];
    const ch1 = H.chord(key, rns[0]), ch2 = H.chord(key, rns[1]);
    const dX = H.dia(X), dY = H.dia(Y);
    const red = (k, extra) => Object.assign({ k, d: 'q', hl: 'red' }, extra || {});
    let v1 = X, v2 = Y, nn, si;
    if (ty === 'PT') { if (Math.abs(dY - dX) !== 2) return null; nn = noteAt(key, (dX + dY) / 2); if (hasPc(ch1, nn)) return null; v1 = [X + ':q', red(nn)]; si = 0; }
    else if (ty === 'NT') { if (mid(X) !== mid(Y)) return null; nn = stepN(key, X, chance(0.5) ? 1 : -1); if (hasPc(ch1, nn)) return null; v1 = [X + ':q', red(nn)]; si = 0; }
    else if (ty === 'SUS' || ty === 'RET') { if (dY - dX !== (ty === 'SUS' ? -1 : 1) || hasPc(ch2, X)) return null; nn = X; v2 = [red(X, { tie: true }), Y + ':q']; si = 1; }
    else if (ty === 'APP') { nn = stepN(key, Y, 1); if (hasPc(ch2, nn) || Math.abs(H.dia(nn) - dX) < 2) return null; v2 = [red(nn), Y + ':q']; si = 1; }
    else if (ty === 'ET') { nn = stepN(key, X, 1); if (hasPc(ch1, nn) || dY > dX - 2) return null; v1 = [X + ':q', red(nn)]; si = 0; }
    else { if (mid(X) === mid(Y) || hasPc(ch1, Y)) return null; nn = Y; v1 = [X + ':q', red(Y)]; si = 0; }
    if (H.nct(X, nn, Y) !== ty) return null;
    // โน้ตค้างและรีทาร์เดชัน: โน้ตปลายทางห้ามดังอยู่แล้วในแนวบนแนวอื่นของคอร์ดที่สอง (ยกเว้นเบส)
    if ((ty === 'SUS' || ty === 'RET') && ['s', 'a', 't'].some((y) => y !== x && pcN(r.chords[1][y]) === pcN(Y))) return null;
    if (!inRange(x, nn)) return null;
    // ไม่ไขว้และไม่ทับเสียงแนวข้างเคียงในขณะที่โน้ตนอกคอร์ดดังอยู่
    const vi = VO.indexOf(x), other = r.chords[si];
    if (vi > 0 && mid(nn) >= mid(other[VO[vi - 1]])) return null;
    if (vi < 3 && mid(nn) <= mid(other[VO[vi + 1]])) return null;
    // ตรวจทีละครึ่งช่อง: ไม่มีคู่ขนาน ไม่ไขว้ ไม่ห่างเกิน ไม่กระโดดกว้างเกิน
    const q4 = [];
    [0, 1].forEach((s) => [0, 1].forEach((h) => { const o = {}; VO.forEach((y) => { o[y] = subNote(y === x ? (s ? v2 : v1) : r.chords[s][y], h); }); q4.push(o); }));
    if (H.check({ key, chords: q4 }, { only: QUARTER_RULES }).length) return null;
    const c1 = Object.assign(v4(r.chords[0]), { rn: rns[0] }), c2 = Object.assign(v4(r.chords[1]), { rn: rns[1] });
    c1[x] = v1; c2[x] = v2;
    return { c1, c2, nn, prev: X, next: Y, si };
  }
  function nctQ(key, rns, x, ty, d) {
    const chs = H.chord(key, rns[d.si]);
    const s1 = H.dia(d.nn) - H.dia(d.prev), s2 = H.dia(d.next) - H.dia(d.nn);
    const entry = ty === 'SUS' || ty === 'RET' ? 'ค้างเสียงเดิมมาจากคอร์ดก่อน' : Math.abs(s1) === 1 ? 'เดินทีละขั้น' : 'กระโดด';
    const exit = ty === 'PT' ? 'เดินทีละขั้นในทิศเดิม' : ty === 'NT' ? 'เดินทีละขั้นกลับทางเดิม' : ty === 'ANT' ? 'อยู่ที่เสียงเดิม' : Math.abs(s2) === 1 ? (s2 < 0 ? 'เดินทีละขั้นลง' : 'เดินทีละขั้นขึ้น') : 'กระโดด';
    return {
      tag: TAG.nct, q: `โน้ตสีแดงในแนว${VT[x]}เป็นโน้ตนอกคอร์ดชนิดใด`,
      c: [NTH[ty]].concat(NCT_CONF[ty].map((t) => NTH[t])),
      ex: { th: [`โน้ตสีแดง ${show(d.nn)} ไม่ใช่โน้ตของคอร์ด ${rnT(rns[d.si])} ซึ่งมีโน้ต ${tonesText(chs.tones)}`,
        `เข้า จาก ${show(d.prev)} มา ${show(d.nn)} เป็นการ${entry}`, `ออก จาก ${show(d.nn)} ไป ${show(d.next)} เป็นการ${exit}`,
        `โน้ตนอกคอร์ดที่${NCT_DESC[ty]} เรียกว่า${NTH[ty]}`, `โน้ตสีแดงจึงเป็น${NTH[ty]}`].join('\n'),
        why: NCT_CONF[ty].map(defLine) },
      notation: grandOf(key, [d.c1, d.c2], { rn: true }),
    };
  }
  const NCT_FB_R = { key: 'C', chords: [{ s: 'E5', a: 'G4', t: 'C4', b: 'C3', rn: 'I' }, { s: 'D5', a: 'G4', t: 'B3', b: 'G2', rn: 'V' }] };
  // เลือกชนิดก่อน แล้วลองหลายคีย์หลายคู่คอร์ดจนได้ตัวอย่างของชนิดนั้น (เดิมสุ่มชนิดใหม่ทุกครั้งที่สร้างไม่สำเร็จ ชนิดที่สร้างยากอย่างโน้ตผ่านจึงออกแค่ 6%)
  // น้ำหนัก: โน้ตผ่าน โน้ตเคียง โน้ตค้าง อย่างละ 3 · อัปโปจจาตูรา โน้ตล้ำ อย่างละ 2 · เอสเคปโทน รีทาร์เดชัน อย่างละ 1
  const NCT_WEIGHTED = ['PT', 'PT', 'PT', 'NT', 'NT', 'NT', 'SUS', 'SUS', 'SUS', 'APP', 'APP', 'ANT', 'ANT', 'ET', 'RET'];
  G.hNCTType = () => until(() => {
    const ty = pick(NCT_WEIGHTED);
    for (let n = 0; n < 40; n++) {
      const key = pick(NCT_KEYS), rns = pick(NCT_PAIRS);
      const r = prog(key, rns); if (!r) continue;
      const order = chance(0.7) ? ['s'].concat(shuffle(['a', 't'])) : shuffle(['a', 't']).concat(['s']);
      for (const x of order) { const d = nctBuild(key, rns, r, x, ty); if (d) return nctQ(key, rns, x, ty, d); }
    }
    return null;
  }, () => nctQ('C', ['I', 'V'], 's', 'SUS', nctBuild('C', ['I', 'V'], NCT_FB_R, 's', 'SUS')), 'hNCTType');

  /* hNCTSpot: ทำนองห้าตัวบนคอร์ดเดียว หาโน้ตนอกคอร์ด */
  const SPOT_C = ['หมายเลข 2', 'หมายเลข 3', 'หมายเลข 4', 'ไม่มี ทุกตัวเป็นโน้ตของคอร์ด'];
  function spotQ(key, rn, notes, p, ty) {
    const ch = H.chord(key, rn), name = chordName(ch), tones = tonesText(ch.tones);
    const accs = H.accsFor(key, notes.map((n) => [n]));
    const right = p < 0 ? SPOT_C[3] : `หมายเลข ${p + 1}`;
    let lines;
    if (p < 0) lines = [`คอร์ด ${name} มีโน้ต ${tones}`, `โน้ตทั้งห้าตัวคือ ${notes.map(show).join(' ')} ทุกตัวเป็นโน้ตของคอร์ดนี้`, `จึงตอบว่า${SPOT_C[3]}`];
    else {
      const A = notes[p - 1], N = notes[p], B = notes[p + 1];
      lines = [`คอร์ด ${name} มีโน้ต ${tones}`, `โน้ตหมายเลข ${p + 1} คือ ${show(N)} ซึ่งไม่อยู่ในคอร์ดนี้ ส่วนโน้ตตัวอื่นเป็นโน้ตของคอร์ดทั้งหมด`,
        ty === 'PT' ? `${show(N)} เข้ามาจาก ${show(A)} ทีละขั้นและออกไปที่ ${show(B)} ทีละขั้นในทิศเดิม จึงเป็น${NTH.PT}` : `${show(N)} เข้ามาจาก ${show(A)} ทีละขั้นแล้วกลับมาที่ ${show(B)} โน้ตเดิม จึงเป็น${NTH.NT}`,
        `จึงตอบว่า${right}`];
    }
    return {
      tag: TAG.nct, q: `ทำนองนี้อยู่บนคอร์ด ${name} (${tones}) ในคีย์ ${keyName(key)} โน้ตหมายเลขใดเป็นโน้ตนอกคอร์ด`,
      c: [right].concat(SPOT_C.filter((x) => x !== right)),
      ex: { th: lines.join('\n') },
      notation: Object.assign({ clef: 'treble', notes: notes.map((n, i) => ({ keys: [n], dur: 'q', accs: accs[i], txtAbove: String(i + 1) })) }, key !== 'C' ? { key } : {}),
    };
  }
  G.hNCTSpot = () => until(() => {
    const key = pick(NCT_KEYS), rn = pick(['I', 'IV', 'V']), ch = H.chord(key, rn);
    const cts = []; for (let dd = H.dia('C4'); dd <= H.dia('A5'); dd++) { const n = noteAt(key, dd); if (hasPc(ch, n)) cts.push(n); }
    const none = chance(0.15), p = 1 + Math.floor(Math.random() * 3), ty = chance(0.5) ? 'PT' : 'NT';
    const walk = (from) => pick([-2, -1, 1, 2].map((k) => from + k).filter((i) => i >= 0 && i < cts.length));
    const idx = [];
    if (none) { idx[0] = Math.floor(Math.random() * cts.length); for (let i = 1; i < 5; i++) idx[i] = walk(idx[i - 1]); }
    else {
      const a = Math.floor(Math.random() * cts.length), b = ty === 'NT' ? a : a + (chance(0.5) ? 1 : -1);
      if (b < 0 || b >= cts.length) return null;
      idx[p - 1] = a; idx[p + 1] = b;
      for (let i = p - 2; i >= 0; i--) idx[i] = walk(idx[i + 1]);
      for (let i = p + 2; i < 5; i++) idx[i] = walk(idx[i - 1]);
    }
    const notes = idx.map((i) => (i === undefined ? null : cts[i]));
    if (!none) {
      const A = notes[p - 1], B = notes[p + 1];
      if (ty === 'PT' && Math.abs(H.dia(B) - H.dia(A)) !== 2) return null;
      const N = ty === 'PT' ? noteAt(key, (H.dia(A) + H.dia(B)) / 2) : stepN(key, A, chance(0.5) ? 1 : -1);
      if (hasPc(ch, N) || H.nct(A, N, B) !== ty || mid(N) < mid('C4') || mid(N) > mid('A5')) return null;
      notes[p] = N;
    }
    return spotQ(key, rn, notes, none ? -1 : p, ty);
  }, () => spotQ('C', 'I', ['E4', 'G4', 'A4', 'G4', 'C5'], 2, 'NT'), 'hNCTSpot');

  /* hNCTDef: นิยาม */
  const ABRSM_NCT = { PT: 'passing note', NT: 'auxiliary note' };
  G.hNCTDef = () => {
    const t = pick(['PT', 'NT', 'SUS', 'RET', 'APP', 'ET', 'ANT', 'PED']), form2 = chance(0.4);
    const others = NCT_CONF[t].concat(shuffle(Object.keys(NTH).filter((x) => x !== t && NCT_CONF[t].indexOf(x) < 0)));
    const lines = [`${NTH[t]} คือโน้ตนอกคอร์ดที่${NCT_DESC[t]}`];
    if (ABRSM_NCT[t]) lines.push(`ในระบบ ABRSM เรียกโน้ตชนิดนี้ว่า ${ABRSM_NCT[t]}`);
    if (form2) {
      lines.push(`จึงตอบว่า${NCT_DESC[t]}`);
      return { tag: TAG.nct, q: `${NTH[t]} มีลักษณะตามข้อใด`, c: choices(NCT_DESC[t], others.map((x) => NCT_DESC[x])), ex: { th: lines.join('\n') } };
    }
    lines.push(`จึงตอบว่า${NTH[t]}`);
    return { tag: TAG.nct, q: `โน้ตนอกคอร์ดที่${NCT_DESC[t]} เรียกว่าอะไร`, c: choices(NTH[t], others.map((x) => NTH[x])), ex: { th: lines.join('\n') } };
  };

  /* hSusType · hSusParts: แม่แบบใน C major ย้ายไปคีย์อื่นตามขั้นของบันไดเสียง */
  const SUS_T = [
    { id: '4–3', rn: ['I', 'V'], v: 's', c1: { s: 'C5', a: 'E4', t: 'G3', b: 'C3' }, c2: { s: 'B4', a: 'D4', t: 'G3', b: 'G2' }, X: 'C5' },
    { id: '7–6', rn: ['I', 'IV6'], v: 's', c1: { s: 'G4', a: 'E4', t: 'G3', b: 'C3' }, c2: { s: 'F4', a: 'C4', t: 'A3', b: 'A2' }, X: 'G4' },
    { id: '9–8', rn: ['V', 'I'], v: 't', c1: { s: 'B4', a: 'G4', t: 'D4', b: 'G2' }, c2: { s: 'C5', a: 'E4', t: 'C4', b: 'C3' }, X: 'D4' },
    { id: '2–3', rn: ['I', 'V6'], v: 'b', c1: { s: 'C5', a: 'E4', t: 'G3', b: 'C3' }, c2: { s: 'D5', a: 'D4', t: 'G3', b: 'B2' }, X: 'C3' },
  ];
  const SUS_C = ['4–3', '7–6', '9–8', '2–3 ซึ่งแนวเบสเป็นแนวที่ค้าง'];
  const SUS_CACHE = {};
  function susCase(T, key) {
    const ck = T.id + key;
    if (!SUS_CACHE[ck]) {
      const k0 = LET.indexOf(key.charAt(0));
      SUS_CACHE[ck] = [k0, k0 - 7].map((k) => {
        const tr = (n) => noteAt(key, H.dia(n) + k);
        const c1 = {}, c2 = {}; VO.forEach((y) => { c1[y] = tr(T.c1[y]); c2[y] = tr(T.c2[y]); });
        if (!VO.every((y) => inRange(y, c1[y]) && inRange(y, c2[y]))) return null;
        const sk = { key, chords: [Object.assign({ rn: T.rn[0] }, c1), Object.assign({ rn: T.rn[1] }, c2)] };
        if (H.check(sk).some((p) => p.sev === 'error')) return null;
        const X = c1[T.v], Y = c2[T.v];
        // คู่เหนือเบสตอนค้างและตอนคลี่คลาย
        const num = (lo, hi) => H.interval(lo, hi).num;
        let n1, n2, U = null;
        if (T.v !== 'b') { const rd = (n) => (n > 9 ? ((n - 2) % 7) + 2 : n); n1 = rd(num(c2.b, X)); n2 = rd(num(c2.b, Y)); }
        else {
          const ux = ['t', 'a', 's'].filter((y) => (LET.indexOf(c2[y].charAt(0)) - LET.indexOf(X.charAt(0)) + 7) % 7 === 1)[0];
          U = { x: ux, n: c2[ux] }; const rd = (n) => ((n - 1) % 7) + 1; n1 = rd(num(X, U.n)); n2 = rd(num(Y, U.n));
        }
        if (`${n1}–${n2}` !== T.id) throw new Error('suspension template ' + T.id);
        return { T, key, c1, c2, X, Y, n1, n2, U };
      }).filter(Boolean);
    }
    return SUS_CACHE[ck].length ? pick(SUS_CACHE[ck]) : null;
  }
  function susPicture(cs, labels) {
    const T = cs.T, p1 = Object.assign({ rn: T.rn[0] }, cs.c1), p2 = Object.assign({ rn: T.rn[1] }, cs.c2);
    if (labels) { p1[T.v] = { k: cs.X, lab: '1' }; p2[T.v] = [{ k: cs.X, d: 'q', tie: true, lab: '2' }, { k: cs.Y, d: 'q', lab: '3' }]; }
    else p2[T.v] = [{ k: cs.X, d: 'q', tie: true, hl: 'red' }, cs.Y + ':q'];
    return grandOf(cs.key, [p1, p2], { rn: true });
  }
  const susCasePick = () => { const T = pick(SUS_T), key = pick(NCT_KEYS); return susCase(T, key); };
  const SUS_FB = () => susCase(SUS_T[0], 'C');
  function susTypeQ(cs) {
    const T = cs.T, V = VT[T.v], bass = T.v === 'b';
    const lines = [`ขั้นเตรียม แนว${V}ร้อง ${show(cs.X)} ซึ่งเป็นโน้ตของคอร์ด ${rnT(T.rn[0])}`];
    if (!bass) {
      lines.push(`ขั้นค้าง ${show(cs.X)} ลากค้างไว้ขณะที่คอร์ดเปลี่ยนเป็น ${rnT(T.rn[1])} ห่างจากเบส ${show(cs.c2.b)} เป็นคู่ ${cs.n1}`);
      lines.push(`ขั้นคลี่คลาย ${show(cs.X)} ลงทีละขั้นไปที่ ${show(cs.Y)} ห่างจากเบสเป็นคู่ ${cs.n2}`);
    } else {
      lines.push(`ขั้นค้าง แนวเบสลากเสียง ${show(cs.X)} ค้างไว้ขณะที่แนวบนเปลี่ยนเป็นคอร์ด ${rnT(T.rn[1])} แนว${VT[cs.U.x]}ร้อง ${show(cs.U.n)} ห่างจากเบสเป็นคู่ ${cs.n1} เมื่อนับแบบตัดออกเทฟ`);
      lines.push(`ขั้นคลี่คลาย เบสลงทีละขั้นไปที่ ${show(cs.Y)} ห่างจาก ${show(cs.U.n)} เป็นคู่ ${cs.n2}`);
    }
    const right = SUS_C[SUS_T.indexOf(T)];
    lines.push(`จึงเป็นโน้ตค้างแบบ ${right}`);
    return { tag: TAG.nct, q: 'โน้ตค้างในตัวอย่างนี้เป็นแบบใด', c: [right].concat(SUS_C.filter((x) => x !== right)), ex: { th: lines.join('\n') }, notation: susPicture(cs, false) };
  }
  G.hSusType = () => until(() => { const cs = susCasePick(); return cs ? susTypeQ(cs) : null; }, () => susTypeQ(SUS_FB()), 'hSusType');

  const ROLE_C = ['เตรียม เป็นโน้ตของคอร์ดแรก', 'ค้าง เสียงเดิมค้างอยู่ขณะคอร์ดเปลี่ยน จึงกลายเป็นโน้ตนอกคอร์ด', 'คลี่คลาย ลงหรือขึ้นทีละขั้นไปหาโน้ตของคอร์ด'];
  const ROLE_SHORT = ['ขั้นเตรียม', 'ขั้นค้าง', 'ขั้นคลี่คลาย'];
  function susPartsQ(cs, n) {
    const T = cs.T, dir = H.dia(cs.Y) < H.dia(cs.X) ? 'ลง' : 'ขึ้น';
    const lines = [`โน้ตหมายเลข 1 คือ ${show(cs.X)} ในคอร์ด ${rnT(T.rn[0])} เป็นโน้ตของคอร์ดแรก จึงเป็นขั้นเตรียม`,
      `โน้ตหมายเลข 2 คือ ${show(cs.X)} เสียงเดิมที่ลากค้างไว้เมื่อคอร์ดเปลี่ยนเป็น ${rnT(T.rn[1])} จึงไม่เข้ากับคอร์ดใหม่และเป็นขั้นค้าง`,
      `โน้ตหมายเลข 3 คือ ${show(cs.Y)} ซึ่ง${dir}ทีละขั้นไปเป็นโน้ตของคอร์ด ${rnT(T.rn[1])} จึงเป็นขั้นคลี่คลาย`,
      `โน้ตหมายเลข ${n} จึงทำหน้าที่${ROLE_C[n - 1].split(' ')[0]}`];
    return { tag: TAG.nct, q: `ในโน้ตค้างนี้ โน้ตหมายเลข ${n} ทำหน้าที่ใด`, c: [ROLE_C[n - 1]].concat(ROLE_C.filter((_, i) => i !== n - 1)), ex: { th: lines.join('\n') }, notation: susPicture(cs, true) };
  }
  G.hSusParts = () => until(() => { const cs = susCasePick(); return cs ? susPartsQ(cs, 1 + Math.floor(Math.random() * 3)) : null; }, () => susPartsQ(SUS_FB(), 2), 'hSusParts');

  /* =========================================================
     บทที่ 8 คอร์ด 6/4
     ========================================================= */
  const S64 = {
    major: [['cad', 'ii6 I64 V I'], ['cad', 'IV I64 V7 I'], ['pas', 'I V64 I6'], ['pas', 'I6 V64 I'], ['pas', 'IV I64 IV6'], ['pas', 'IV6 I64 IV'], ['ped', 'I IV64 I'], ['ped', 'V I64 V'], ['arp', 'I I6 I64'], ['arp', 'I I64 I']],
    minor: [['cad', 'iv i64 V i'], ['cad', 'ii°6 i64 V7 i'], ['pas', 'i V64 i6'], ['pas', 'iv i64 iv6'], ['ped', 'i iv64 i'], ['arp', 'i i6 i64']],
  };
  const S64_C = { cad: 'เคเดนเชียล 6/4 อยู่หน้า V ตรงเคเดนซ์ บนเบสตัวเดียวกับ V', pas: 'พาสซิง 6/4 เบสเดินทีละขั้นผ่านไป', ped: 'เพดัล 6/4 เบสอยู่กับที่ แนวบนขยับแล้วกลับ', arp: 'อาร์เพจโจ 6/4 เบสไล่โน้ตของคอร์ดเดียวกัน' };
  const S64_ORDER = ['cad', 'pas', 'ped', 'arp'];
  /** พฤติกรรมของเบสรอบคอร์ด 6/4 ที่ตำแหน่ง i (ตรวจจากโน้ตจริง) */
  function bassKind(chs, i, rns, key) {
    const b = chs.map((c) => c.b), m = b.map(mid), d = b.map(H.dia);
    const hasPrev = i > 0, hasNext = i < b.length - 1;
    if (hasPrev && hasNext && m[i - 1] === m[i] && m[i] === m[i + 1]) return 'ped';
    if (hasNext && m[i] === m[i + 1] && /^V(7)?$/.test(rns[i + 1]) && (!hasPrev || m[i - 1] !== m[i])) return 'cad';
    if (hasPrev && hasNext && Math.abs(d[i] - d[i - 1]) === 1 && d[i + 1] - d[i] === d[i] - d[i - 1]) return 'pas';
    const roots = rns.map((r) => H.chord(key, r).root);
    const leaps = b.every((x, j) => j === 0 || Math.abs(d[j] - d[j - 1]) >= 2);
    if (roots.every((r) => r === roots[0]) && leaps) return 'arp';
    return null;
  }
  function sixFourQ(key, kind, rns, r) {
    const i = rns.findIndex((x) => /64$/.test(x)), rn = rns[i], ch = H.chord(key, rn), b = r.chords.map((c) => c.b);
    const bs = b.map((n) => show(n)).join(' ');
    let why;
    if (kind === 'cad') why = `คอร์ด ${rnT(rn)} อยู่ก่อน ${rnT(rns[i + 1])} และใช้โน้ตเบส ${show(b[i])} ตัวเดียวกับ ${rnT(rns[i + 1])} ตรงจุดจบวลี`;
    else if (kind === 'pas') why = `เบสเดินทีละขั้น${H.dia(b[i]) > H.dia(b[i - 1]) ? 'ขึ้น' : 'ลง'}จาก ${show(b[i - 1])} ผ่าน ${show(b[i])} ไป ${show(b[i + 1])} คอร์ด ${rnT(rn)} จึงเป็นทางผ่านระหว่างคอร์ดสองข้าง`;
    else if (kind === 'ped') why = `เบสร้อง ${show(b[i])} อยู่กับที่ทั้งสามคอร์ด แนวบนขยับไปเป็นคอร์ด ${rnT(rn)} แล้วกลับมาที่คอร์ดเดิม`;
    else why = `เบสกระโดดไปมาระหว่างโน้ตของคอร์ด ${chordName(ch)} (${tonesText(ch.tones)}) โดยที่คอร์ดไม่ได้เปลี่ยน`;
    return {
      tag: TAG.six4, q: `คอร์ด ${rnT(rn)} ในตัวอย่างนี้เป็นคอร์ด 6/4 แบบใด`,
      c: [S64_C[kind]].concat(S64_ORDER.filter((k) => k !== kind).map((k) => S64_C[k])),
      ex: { th: [`แนวเบสร้องตามลำดับว่า ${bs}`, why, `คอร์ด ${rnT(rn)} จึงเป็น${S64_C[kind].split(' ')[0]} 6/4`].join('\n') },
      notation: grandOf(key, r.chords, { rn: true, each: (j, s) => { if (j === i) s.top = '?'; } }),
    };
  }
  const S64_FB = () => { const r = { key: 'C', chords: [{ s: 'F5', a: 'A4', t: 'D4', b: 'D3', rn: 'ii6' }, { s: 'E5', a: 'G4', t: 'C4', b: 'G2', rn: 'I64' }, { s: 'D5', a: 'G4', t: 'B3', b: 'G2', rn: 'V' }, { s: 'C5', a: 'G4', t: 'E4', b: 'C3', rn: 'I' }] }; return sixFourQ('C', 'cad', ['ii6', 'I64', 'V', 'I'], r); };
  G.hSixFourType = () => until(() => {
    const key = anyKey(), it = pick(S64[mode(key)]), rns = it[1].split(' ');
    const r = prog(key, rns); if (!r) return null;
    const i = rns.findIndex((x) => /64$/.test(x));
    if (bassKind(r.chords, i, rns, key) !== it[0]) return null;
    return sixFourQ(key, it[0], rns, r);
  }, S64_FB, 'hSixFourType');

  G.hSixFourResolve = () => until(() => {
    const key = anyKey(), minor = isMinor(key), I64 = minor ? 'i64' : 'I64';
    const rns = pick(minor ? [['ii°6', 'i64', 'V', 'i'], ['iv', 'i64', 'V', 'i']] : [['ii6', 'I64', 'V', 'I'], ['IV', 'I64', 'V', 'I']]);
    const r = prog(key, rns); if (!r) return null;
    const v = r.chords[1], vn = r.chords[2], ch = H.chord(key, I64), chV = H.chord(key, 'V');
    const xs = ['s', 'a', 't'].filter((x) => (pcN(v[x]) === ch.third || pcN(v[x]) === ch.root) && H.dia(vn[x]) - H.dia(v[x]) === -1 && hasPc(chV, vn[x]));
    if (!xs.length) return null;
    const x = pick(xs), N = pcN(v[x]), six = N === ch.third ? 6 : 4, X = pcN(vn[x]);
    const up = pcN(stepN(key, v[x], 1)), B = pcN(v.b);
    const right = `${show(X)} โดยลงทีละขั้น`;
    const c = choices(right, [`${show(up)} โดยขึ้นทีละขั้น`, `อยู่ที่ ${show(N)} ตามเดิม`, `${show(B)} โดยกระโดดลงไปซ้ำเบส`]);
    return {
      tag: TAG.six4, q: `ในเคเดนเชียล 6/4 ของคีย์ ${keyName(key)} โน้ต ${show(N)} ที่ระบายสีอยู่สูงกว่าเบสเป็นคู่ ${six} เมื่อคอร์ดเปลี่ยนเป็น V โน้ตนี้ไปที่โน้ตใด`, c,
      ex: { th: [`เบสของคอร์ด ${rnT(I64)} คือ ${show(B)} และโน้ต ${show(N)} อยู่สูงกว่าเบสเป็นคู่ ${six}`,
        'คู่ 6 เหนือเบสลงไปเป็นคู่ 5 และคู่ 4 เหนือเบสลงไปเป็นคู่ 3 ส่วนโน้ตที่ซ้ำเบสอยู่กับที่',
        `เมื่อคอร์ดเปลี่ยนเป็น V โน้ต ${show(N)} จึงลงทีละขั้นไปที่ ${show(X)} ซึ่งอยู่สูงกว่าเบสเป็นคู่ ${six === 6 ? 5 : 3}`, `จึงตอบว่า ${right}`].join('\n'),
        img: [{ n: grandOf(key, r.chords, { rn: true, each: (j, s) => { if (j === 1 || j === 2) { s.hl = x; s.hlc = 'blue'; } } }), cap: 'เคเดนเชียล 6/4 ในวลีเต็ม' }] },
      notation: grandOf(key, [Object.assign(v4(v), { rn: I64, hl: x, hlc: 'blue' })], { rn: true }),
    };
  }, () => ({ tag: TAG.six4, q: 'ในเคเดนเชียล 6/4 ของคีย์ C major โน้ต E ที่ระบายสีอยู่สูงกว่าเบสเป็นคู่ 6 เมื่อคอร์ดเปลี่ยนเป็น V โน้ตนี้ไปที่โน้ตใด', c: ['D โดยลงทีละขั้น', 'F โดยขึ้นทีละขั้น', 'อยู่ที่ E ตามเดิม', 'G โดยกระโดดลงไปซ้ำเบส'],
    ex: { th: 'เบสของคอร์ด I⁶₄ คือ G และโน้ต E อยู่สูงกว่าเบสเป็นคู่ 6\nคู่ 6 เหนือเบสลงไปเป็นคู่ 5 และคู่ 4 เหนือเบสลงไปเป็นคู่ 3 ส่วนโน้ตที่ซ้ำเบสอยู่กับที่\nจึงตอบว่า D โดยลงทีละขั้น' },
    notation: grandOf('C', [{ s: 'E5', a: 'G4', t: 'C4', b: 'G2', rn: 'I64', hl: 's', hlc: 'blue' }], { rn: true }) }), 'hSixFourResolve');

  /* Q.analyze สำหรับบทที่ 8 9 10 12 */
  const VOC6 = { major: ['I', 'I6', 'ii', 'ii6', 'iii', 'IV', 'IV6', 'V', 'V6', 'vi', 'vii°6'], minor: ['i', 'i6', 'ii°6', 'III', 'iv', 'iv6', 'V', 'V6', 'VI', 'vii°6'] };
  const POOL6 = { major: ['I IV V I', 'I ii6 V I', 'I vi IV V I', 'I vi ii6 V I', 'I V6 I IV V I', 'I vii°6 I6 IV V I', 'I IV V vi', 'I iii IV V I'],
    minor: ['i iv V i', 'i ii°6 V i', 'i VI iv V i', 'i V6 i iv V i', 'i vii°6 i6 iv V i', 'i iv V VI'] };
  const hideAmong = (test, p) => (rns) => { const ix = rns.map((r, i) => (test(r) ? i : -1)).filter((i) => i >= 0); return ix.length && chance(p) ? pick(ix) : Math.floor(Math.random() * rns.length); };
  const anFallback = (V, safe) => () => Q.analyze(Object.assign({}, V, { name: V.name + 'Fallback', pool: safe, keys: (md) => (md === 'major' ? ['C'] : ['Am']), fallback: () => G.hAnalyze6() }))();

  const VOC8 = { major: VOC6.major.concat(['I64', 'V64', 'IV64']), minor: VOC6.minor.concat(['i64', 'V64', 'iv64']) };
  const AN8 = { name: 'hAnalyze8', tag: TAG.six4, vocab: VOC8,
    // วลีที่มีคอร์ด 6/4 ใส่ซ้ำสามรอบ จึงออกบ่อยกว่าวลีของบทที่ 6 และช่องที่ซ่อนเป็นคอร์ด 6/4 ราวสองในสามของทุกข้อ
    pool: { major: [0, 1, 2].reduce((a) => a.concat(S64.major.map((x) => x[1])), []).concat(POOL6.major), minor: [0, 1, 2].reduce((a) => a.concat(S64.minor.map((x) => x[1])), []).concat(POOL6.minor) },
    hide: hideAmong((r) => /64$/.test(r), 0.85) };
  AN8.fallback = anFallback(AN8, { major: ['ii6 I64 V I'], minor: ['iv i64 V i'] });
  G.hAnalyze8 = Q.analyze(AN8);

  /* =========================================================
     บทที่ 9 คอร์ดเซเวนท์
     ========================================================= */
  const V7S = ['V7', 'V65', 'V43', 'V42'];
  const CIRCLE_M = ['Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'B', 'F#'], CIRCLE_m = ['Ebm', 'Bbm', 'Fm', 'Cm', 'Gm', 'Dm', 'Am', 'Em', 'Bm', 'F#m', 'C#m', 'G#m', 'D#m'];
  const fifthKey = (key, dir) => { const L = isMinor(key) ? CIRCLE_m : CIRCLE_M, i = L.indexOf(key) + dir; return L[i]; };
  const fromBass = (ch) => ch.tones.slice(ch.inv).concat(ch.tones.slice(0, ch.inv));
  G.hV7Spell = () => until(() => {
    const key = anyKey(), rn = chance(0.7) ? 'V7' : pick(['V65', 'V43', 'V42']), ch = H.chord(key, rn), ki = H.keyInfo(key);
    const rot = (t) => t.slice(ch.inv).concat(t.slice(0, ch.inv));
    const right = tonesText(fromBass(ch)), set = soundSet(ch.tones);
    const maj7 = [ch.root, ch.third, ch.fifth, pcUp(ch.root, 6, 11)];
    const kUp = fifthKey(key, 1), kDn = fifthKey(key, -1);
    const up = H.KEYS_MAJOR.concat(H.KEYS_MINOR).indexOf(kUp) >= 0 ? H.chord(kUp, 'V7').tones : null;
    const dn = H.KEYS_MAJOR.concat(H.KEYS_MINOR).indexOf(kDn) >= 0 ? H.chord(kDn, 'V7').tones : null;
    const min3 = [ch.root, pcUp(ch.root, 2, 3), ch.fifth, ch.seventh];
    const wr = [maj7, up, dn, min3].filter((t) => t && t.every(Boolean) && soundSet(t) !== set).map((t) => tonesText(rot(t)));
    if (ch.inv) wr.push(tonesText(ch.tones));
    const lines = [`ขั้นที่ 5 ของ ${keyName(key)} คือ ${show(ch.root)}`, `สร้างทรัยแอดเมเจอร์บน ${show(ch.root)} ได้ ${tonesText(ch.tones.slice(0, 3))}${isMinor(key) ? ` ซึ่งต้องยกขั้นที่ 7 ของคีย์ไมเนอร์ขึ้นเป็น ${show(ki.lt)}` : ''}`,
      `เติมขั้นที่ 4 ของคีย์ คือ ${show(ch.seventh)} เป็นโน้ตตัวที่ 7 ซึ่งอยู่สูงกว่า ${show(ch.root)} เป็นคู่ 7 ไมเนอร์ ได้ ${tonesText(ch.tones)}`];
    if (ch.inv) lines.push(`${rnT(rn)} มี${MEM(ch, ch.bass)} ${show(ch.bass)} อยู่ในเบส นับจากเบสขึ้นไปจึงได้ ${right}`);
    else lines.push(`${rnT(rn)} ของคีย์ ${keyName(key)} จึงมีโน้ต ${right}`);
    return { tag: TAG.sev, q: ch.inv ? `${rnT(rn)} ของคีย์ ${keyName(key)} มีโน้ตอะไรบ้าง นับจากเบสขึ้นไป` : `${rnT(rn)} ของคีย์ ${keyName(key)} มีโน้ตอะไรบ้าง`, c: choices(right, wr), ex: { th: lines.join('\n') } };
  }, () => ({ tag: TAG.sev, q: 'V⁷ ของคีย์ C major มีโน้ตอะไรบ้าง', c: ['G B D F', 'G B D F♯', 'D F♯ A C', 'C E G B♭'], ex: { th: 'ขั้นที่ 5 ของ C major คือ G\nสร้างทรัยแอดเมเจอร์บน G ได้ G B D\nเติมขั้นที่ 4 ของคีย์ คือ F เป็นโน้ตตัวที่ 7 ได้ G B D F\nV⁷ ของคีย์ C major จึงมีโน้ต G B D F' } }), 'hV7Spell');

  const POS7 = ['รูปพื้นต้น', 'พลิกกลับครั้งที่ 1', 'พลิกกลับครั้งที่ 2', 'พลิกกลับครั้งที่ 3'];
  G.hV7Inversion = () => until(() => {
    const key = anyKey(), rn = pick(V7S), ch = H.chord(key, rn), v = pick(H.voicings(key, rn)); if (!v) return null;
    const c = Object.assign(v4(v), { rn });
    return {
      tag: TAG.sev, q: `ในคีย์ ${keyName(key)} คอร์ดนี้คือ V⁷ ในรูปใด`, c: [rnT(rn)].concat(V7S.filter((x) => x !== rn).map(rnT)),
      ex: { th: [`โน้ตทั้งสี่คือ ${tonesText(ch.tones)} เป็นคอร์ด V⁷ (${chordName(ch)}) ของ ${keyName(key)}`,
        `แนวเบสร้อง ${show(pcN(v.b))} ซึ่งเป็น${MEMS(ch, pcN(v.b))}ของคอร์ด คอร์ดจึงอยู่ใน${POS7[ch.inv]}`,
        `ตัวเลขกำกับคือ ${H.figOf(ch)} จึงเขียนว่า ${rnT(rn)}`].join('\n'),
        tip: 'ตัวเลขไล่ลงตามลำดับ 7 แล้ว 6/5 แล้ว 4/3 แล้ว 4/2', img: [{ n: grandOf(key, [c], { rn: true }), cap: `คอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)}` }] },
      notation: grandOf(key, [c]),
    };
  }, () => { const c = { s: 'D5', a: 'F4', t: 'B3', b: 'G2', rn: 'V7' }; return { tag: TAG.sev, q: 'ในคีย์ C major คอร์ดนี้คือ V⁷ ในรูปใด', c: ['V⁷', 'V⁶₅', 'V⁴₃', 'V⁴₂'], ex: { th: 'โน้ตทั้งสี่คือ G B D F เป็นคอร์ด V⁷ ของ C major\nแนวเบสร้อง G ซึ่งเป็นโน้ตรากของคอร์ด คอร์ดจึงอยู่ในรูปพื้นต้น\nตัวเลขกำกับคือ 7 จึงเขียนว่า V⁷' }, notation: grandOf('C', [c]) }; }, 'hV7Inversion');

  G.hV7Tendency = () => until(() => {
    const key = anyKey(), rn = pick(V7S), ch = H.chord(key, rn), ki = H.keyInfo(key), I = tonicRn(key), chI = H.chord(key, I);
    const u = Math.random(), want = u < 0.4 ? 'seventh' : u < 0.7 ? 'lt' : 'fifth';
    const target = want === 'seventh' ? ch.seventh : want === 'lt' ? ch.lt : ch.fifth;
    const ok = (v) => (want === 'lt' ? ['s'] : want === 'fifth' ? ['s', 'a', 't'] : VO).filter((x) => pcN(v[x]) === target);
    const L = H.voicings(key, rn).filter((v) => ok(v).length); if (!L.length) return null;
    const v = pick(L), x = pick(ok(v)), N = show(target), T = show(ki.tonic), T3 = show(chI.third);
    const C3 = { lt: `ขึ้นครึ่งเสียงไปหา ${T} เพราะเป็นลีดดิงโน้ต`, seventh: `ลงทีละขั้นไปหา ${T3} เพราะเป็นโน้ตตัวที่ 7 ของคอร์ด`, fifth: 'ไม่มีทิศบังคับ เพราะไม่ใช่ทั้งลีดดิงโน้ตและโน้ตตัวที่ 7' };
    const rule = want === 'lt' ? `${N} อยู่ต่ำกว่าโทนิก ${T} ครึ่งเสียง เป็นลีดดิงโน้ต และเมื่ออยู่ในแนวโซปราโนต้องขึ้นไปหา ${T} เสมอ`
      : want === 'seventh' ? `โน้ตตัวที่ 7 ของคอร์ดโดมิแนนต์เซเวนท์ต้องลงทีละขั้น จึงไปหา ${T3} ซึ่งเป็นโน้ตตัวที่ 3 ของคอร์ด ${I}`
        : `${N} ไม่ใช่ลีดดิงโน้ตและไม่ใช่โน้ตตัวที่ 7 จึงไม่มีทิศบังคับ เดินไปหาโน้ตของคอร์ด ${I} ที่ใกล้ที่สุดได้ เช่นลงไปหาโทนิก ${T}`;
    return {
      tag: TAG.sev, q: `โน้ต ${N} ที่ระบายสีในคอร์ด ${rnT(rn)} ของคีย์ ${keyName(key)} เมื่อไปคอร์ด ${I} ต้องเดินอย่างไร`,
      c: [C3[want]].concat(['lt', 'seventh', 'fifth'].filter((k) => k !== want).map((k) => C3[k])),
      ex: { th: [`คอร์ด ${rnT(rn)} มีโน้ต ${tonesText(ch.tones)} โดยมี ${show(ch.root)} เป็นโน้ตราก`, `${N} ในแนว${VT[x]}เป็น${MEMS(ch, target)}ของคอร์ด`, rule, `จึงตอบว่า${C3[want]}`].join('\n') },
      notation: grandOf(key, [Object.assign(v4(v), { rn, hl: x, hlc: 'blue' })], { rn: true }),
    };
  }, () => ({ tag: TAG.sev, q: 'โน้ต F ที่ระบายสีในคอร์ด V⁷ ของคีย์ C major เมื่อไปคอร์ด I ต้องเดินอย่างไร', c: ['ลงทีละขั้นไปหา E เพราะเป็นโน้ตตัวที่ 7 ของคอร์ด', 'ขึ้นครึ่งเสียงไปหา C เพราะเป็นลีดดิงโน้ต', 'ไม่มีทิศบังคับ เพราะไม่ใช่ทั้งลีดดิงโน้ตและโน้ตตัวที่ 7'],
    ex: { th: 'คอร์ด V⁷ มีโน้ต G B D F โดยมี G เป็นโน้ตราก\nF เป็นโน้ตตัวที่ 7 ของคอร์ด ต้องลงทีละขั้นไปหา E\nจึงตอบว่าลงทีละขั้นไปหา E เพราะเป็นโน้ตตัวที่ 7 ของคอร์ด' },
    notation: grandOf('C', [{ s: 'F5', a: 'D5', t: 'B3', b: 'G2', rn: 'V7', hl: 's', hlc: 'blue' }], { rn: true }) }), 'hV7Tendency');

  const VRE = { seventh: 'โน้ตตัวที่ 7 ของคอร์ดไม่ได้คลี่คลายลงทีละขั้น', lt: 'ลีดดิงโน้ตในแนวนอกไม่ได้ขึ้นไปหาโทนิก', par5: 'มีคู่ 5 ขนาน', none: 'ไม่ผิด คลี่คลายถูกต้องแล้ว' };
  const VRE_RULE = { seventh: 'โน้ตตัวที่ 7 ของคอร์ดโดมิแนนต์เซเวนท์ต้องลงทีละขั้นไปหาโน้ตของคอร์ดถัดไป', lt: 'ลีดดิงโน้ตที่อยู่ในแนวโซปราโนหรือแนวเบสต้องขึ้นครึ่งเสียงไปหาโทนิก', par5: 'สองแนวที่ห่างกันเป็นคู่ 5 แล้วเดินไปทิศเดียวกันเป็นคู่ 5 อีก จะฟังกลืนเป็นเสียงเดียว จึงห้ามใช้' };
  G.hV7ResolveError = () => until(() => {
    const key = anyKey(), I = tonicRn(key), pr = pick([['V7', I], ['V65', I], ['V43', I], ['V42', I + '6']]);
    const ty = chance(0.2) ? 'none' : pick(['seventh', 'lt', 'par5']);
    const P = H.pairs(key, pr[0], pr[1], { allowIncomplete: true }); if (!P) return null;
    const L = ty === 'none' ? clean(P.list) : oneProblem(P.list, [ty]); if (!L.length) return null;
    const e = pick(L), c1 = Object.assign(v4(P.v1), { rn: pr[0] }), c2 = Object.assign(v4(e.v2), { rn: pr[1] });
    const ch = H.chord(key, pr[0]);
    let lines, img;
    if (ty === 'none') {
      const xs = VO.filter((x) => pcN(c1[x]) === ch.seventh), xl = VO.filter((x) => pcN(c1[x]) === ch.lt);
      lines = [xs.map((x) => `โน้ตตัวที่ 7 ${show(c1[x])} ในแนว${VT[x]}ไปที่ ${show(c2[x])}`).concat(xl.map((x) => `ลีดดิงโน้ต ${show(c1[x])} ในแนว${VT[x]}ไปที่ ${show(c2[x])}`)).join(' และ'),
        'ทั้งสองโน้ตเดินตามทิศของมัน และไม่มีแนวคู่ใดเดินเป็นคู่ 5 ขนานหรือคู่ 8 ขนาน', `จึงตอบว่า${VRE.none}`];
    } else {
      const p = e.problems[0];
      lines = [p.th, VRE_RULE[ty], `จึงตอบว่า${VRE[ty]}`];
      img = [{ n: hlPicture(key, c1, c2, p.voices, 'red'), cap: 'แนวที่ผิด' }];
      const cl = clean(P.list);
      const fix = cl.length ? [c1, Object.assign(v4(pick(cl).v2), { rn: pr[1] })] : (prog(key, pr, { first: P.v1, rand: 0, allowIncomplete: true }) || {}).chords;
      if (fix) img.push({ n: grandOf(key, fix, { rn: true }), cap: 'การคลี่คลายที่ถูกต้อง' });
    }
    return {
      tag: TAG.sev, q: `การคลี่คลาย ${rnT(pr[0])} ไป ${rnT(pr[1])} ในคีย์ ${keyName(key)} นี้ ผิดตรงไหน`,
      c: [VRE[ty]].concat(['seventh', 'lt', 'par5', 'none'].filter((k) => k !== ty).map((k) => VRE[k])),
      ex: Object.assign({ th: lines.join('\n') }, img ? { img } : {}),
      notation: grandOf(key, [c1, c2], { rn: true }),
    };
  }, () => { const c1 = { s: 'F5', a: 'D5', t: 'B3', b: 'G2', rn: 'V7' }, c2 = { s: 'G5', a: 'C5', t: 'C4', b: 'C3', rn: 'I' }; return { tag: TAG.sev, q: 'การคลี่คลาย V⁷ ไป I ในคีย์ C major นี้ ผิดตรงไหน', c: [VRE.seventh, VRE.lt, VRE.par5, VRE.none], ex: { th: 'โน้ต F5 ในแนวโซปราโนต้องคลี่คลายลงทีละขั้น\n' + VRE_RULE.seventh + '\nจึงตอบว่า' + VRE.seventh }, notation: grandOf('C', [c1, c2], { rn: true }) }; }, 'hV7ResolveError');

  /* hSeventhQuality · hDiatonic7 */
  const SEV_NAME = { maj7: 'เมเจอร์เซเวนท์ (maj7)', dom7: 'โดมิแนนต์เซเวนท์ (7)', min7: 'ไมเนอร์เซเวนท์ (m7)', hdim7: 'ฮาล์ฟดิมินิชท์เซเวนท์ (ø7)', dim7: 'ดิมินิชท์เซเวนท์ (°7)' };
  const SEV_Q = ['maj7', 'dom7', 'min7', 'hdim7', 'dim7'];
  const SEV_SHAPE = { maj7: ['maj', 11], dom7: ['maj', 10], min7: ['min', 10], hdim7: ['dim', 10], dim7: ['dim', 9] };
  const TRI_ST = { maj: [4, 7], min: [3, 7], dim: [3, 6] };
  const ODD = /^(E#|B#|Cb|Fb)/;
  const sevLines = (tones, q) => {
    const sh = SEV_SHAPE[q], iv7 = { 11: 'เมเจอร์', 10: 'ไมเนอร์', 9: 'ดิมินิชท์' }[sh[1]];
    return [`ทรัยแอดข้างล่างคือ ${tonesText(tones.slice(0, 3))} เป็นทรัยแอด${TQ[sh[0]]}`,
      `จาก ${show(tones[0])} ถึง ${show(tones[3])} เป็นคู่ 7 ${iv7} (${sh[1]} ครึ่งเสียง)`,
      `ทรัยแอด${TQ[sh[0]]}กับคู่ 7 ${iv7} คือคอร์ด${SEV_NAME[q]}`];
  };
  G.hSeventhQuality = () => until(() => {
    const q = pick(SEV_Q), sh = SEV_SHAPE[q], root = pick(['C', 'D', 'E', 'F', 'G', 'A', 'B', 'Bb', 'Eb', 'Ab', 'F#', 'C#', 'Db']);
    const tones = [root, pcUp(root, 2, TRI_ST[sh[0]][0]), pcUp(root, 4, TRI_ST[sh[0]][1]), pcUp(root, 6, sh[1])];
    if (tones.some((t) => !t || /##|bb/.test(t) || ODD.test(t))) return null;
    const clef = chance(0.5) ? 'treble' : 'bass', notes = closeTriad({ tones }, clef === 'treble' ? 4 : ('CD'.indexOf(root.charAt(0)) >= 0 ? 3 : 2), 0);   // กุญแจฟา: รากอยู่ระหว่าง E2 ถึง D3 โน้ตทั้งสี่จึงอยู่ในบรรทัด
    return { tag: TAG.sev, q: 'คอร์ดเซเวนท์นี้เป็นชนิดใด', c: choices(SEV_NAME[q], shuffle(SEV_Q).map((x) => SEV_NAME[x])), ex: { th: sevLines(tones, q).join('\n') }, notation: Q.single(null, clef, [notes]) };
  }, () => ({ tag: TAG.sev, q: 'คอร์ดเซเวนท์นี้เป็นชนิดใด', c: [SEV_NAME.dom7, SEV_NAME.maj7, SEV_NAME.min7, SEV_NAME.dim7], ex: { th: sevLines(['G', 'B', 'D', 'F'], 'dom7').join('\n') }, notation: Q.single(null, 'treble', [['G4', 'B4', 'D5', 'F5']]) }), 'hSeventhQuality');

  const DIA7 = { major: ['I7', 'ii7', 'iii7', 'IV7', 'V7', 'vi7', 'viiø7'], minor: ['i7', 'iiø7', 'III7', 'iv7', 'V7', 'VI7', 'vii°7'] };
  G.hDiatonic7 = () => until(() => {
    const key = anyKey(), d = 1 + Math.floor(Math.random() * 7), rn = DIA7[mode(key)][d - 1], ch = H.chord(key, rn);
    const lines = sevLines(ch.tones, ch.quality);
    if (isMinor(key) && ch.tones.indexOf(H.keyInfo(key).lt) >= 0) lines.unshift(`คีย์ไมเนอร์ใช้ขั้นที่ 7 ที่ยกขึ้นเป็น ${show(H.keyInfo(key).lt)} ในคอร์ด ${rnT(rn)}`);
    lines.push(`คอร์ดนี้เขียนเป็น ${rnT(rn)} ในคีย์ ${keyName(key)}`);
    return { tag: TAG.sev, q: `ในคีย์ ${keyName(key)} คอร์ดเซเวนท์บนขั้นที่ ${d} มีโน้ต ${tonesText(ch.tones)} เป็นชนิดใด`, c: choices(SEV_NAME[ch.quality], shuffle(SEV_Q).map((x) => SEV_NAME[x])), ex: { th: lines.join('\n') } };
  }, () => ({ tag: TAG.sev, q: 'ในคีย์ C major คอร์ดเซเวนท์บนขั้นที่ 2 มีโน้ต D F A C เป็นชนิดใด', c: [SEV_NAME.min7, SEV_NAME.maj7, SEV_NAME.dom7, SEV_NAME.hdim7], ex: { th: sevLines(['D', 'F', 'A', 'C'], 'min7').join('\n') } }), 'hDiatonic7');

  const SRN = { major: [['ii7', 'V'], ['ii65', 'V'], ['V7', 'I'], ['V65', 'I'], ['V42', 'I6'], ['V7', 'vi']], minor: [['iiø65', 'V'], ['vii°7', 'i'], ['V7', 'i']] };
  G.hSeventhResolveNote = () => until(() => {
    const key = anyKey(), pr = pick(SRN[mode(key)]), a = H.chord(key, pr[0]), b = H.chord(key, pr[1]);
    const S = a.seventh, L = letterUp(S, -1), X = b.tones.filter((t) => t.charAt(0) === L)[0];
    if (!X) throw new Error('seventh target not in chord');
    const up = scalePcOfLetter(key, letterUp(S, 1));
    const Zs = b.tones.filter((t) => t !== X && t !== S && t !== up); if (!Zs.length) return null;
    const Z = pick(Zs), right = `${show(X)} โดยลงทีละขั้น`;
    return {
      tag: TAG.sev, q: `โน้ตตัวที่ 7 ของคอร์ด ${rnT(pr[0])} ในคีย์ ${keyName(key)} คือ ${show(S)} เมื่อไปคอร์ด ${rnT(pr[1])} โน้ตนี้ต้องคลี่คลายไปที่โน้ตใด`,
      c: choices(right, shuffle([`${show(up)} โดยขึ้นทีละขั้น`, `อยู่ที่ ${show(S)} ตามเดิม`, `${show(Z)} โดยกระโดด`])),
      ex: { th: [`คอร์ด ${rnT(pr[0])} มีโน้ต ${tonesText(a.tones)} โน้ตตัวที่ 7 คือ ${show(S)} ซึ่งอยู่สูงกว่าโน้ตราก ${show(a.root)} เป็นคู่ 7`,
        `โน้ตตัวที่ 7 ต้องคลี่คลายลงทีละขั้น และคอร์ด ${rnT(pr[1])} มีโน้ต ${tonesText(b.tones)}`, `ขั้นที่อยู่ต่ำกว่า ${show(S)} หนึ่งขั้นในคอร์ด ${rnT(pr[1])} คือ ${show(X)}`, `จึงตอบว่า ${right}`].join('\n') },
    };
  }, () => ({ tag: TAG.sev, q: 'โน้ตตัวที่ 7 ของคอร์ด V⁷ ในคีย์ C major คือ F เมื่อไปคอร์ด I โน้ตนี้ต้องคลี่คลายไปที่โน้ตใด', c: ['E โดยลงทีละขั้น', 'G โดยขึ้นทีละขั้น', 'อยู่ที่ F ตามเดิม', 'C โดยกระโดด'], ex: { th: 'คอร์ด V⁷ มีโน้ต G B D F โน้ตตัวที่ 7 คือ F\nโน้ตตัวที่ 7 ต้องคลี่คลายลงทีละขั้น\nจึงตอบว่า E โดยลงทีละขั้น' } }), 'hSeventhResolveNote');

  /* hKeyTone9: กดคีย์เปียโน */
  const MEMBER9 = { seventh: 'โน้ตตัวที่ 7', lt: 'ลีดดิงโน้ต', bass: 'โน้ตเบส' };
  function keyTone9Q(key, rn, m) {
    const ch = H.chord(key, rn), ki = H.keyInfo(key);
    const p = m === 'seventh' ? ch.seventh : m === 'lt' ? ch.lt : ch.bass;
    const why = m === 'seventh' ? `โน้ตตัวที่ 7 อยู่สูงกว่าโน้ตราก ${show(ch.root)} เป็นคู่ 7 ไมเนอร์ คือ ${show(p)}`
      : m === 'lt' ? `ลีดดิงโน้ตคือโน้ตตัวที่ 3 ของคอร์ด V⁷ ซึ่งอยู่ต่ำกว่าโทนิก ${show(ki.tonic)} ครึ่งเสียง คือ ${show(p)}`
        : `ตัวเลข ${H.figOf(ch)} บอกว่าคอร์ดอยู่ใน${POS7[ch.inv]} จึงมี${MEM(ch, p)} ${show(p)} อยู่ในเบส`;
    const base = { tag: TAG.sev, q: `ในคีย์ ${keyName(key)} โน้ตใดเป็น${MEMBER9[m]}${m === 'seventh' ? ' ' : ''}ของคอร์ด ${rnT(rn)}`,
      c: [show(p)].concat(ch.tones.filter((t) => t !== p).map(show)),
      ex: { th: [`คอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)} มีโน้ต ${tonesText(ch.tones)}`, why, `บนคีย์เปียโน ${Q.keyPos(p)}`, `จึงตอบว่า ${show(p)}`].join('\n') } };
    const I = Q.pianoInput(key, p, `กดคีย์ที่เป็น${MEMBER9[m]}${m === 'seventh' ? ' ' : ''}ของคอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)}`, base);
    return I ? Object.assign(base, { input: I }) : null;
  }
  G.hKeyTone9 = () => until(() => keyTone9Q(anyKey(), pick(V7S), pick(['seventh', 'lt', 'bass'])), () => keyTone9Q('C', 'V7', 'seventh'), 'hKeyTone9');

  const VOC9 = { major: VOC8.major.concat(['V7', 'V65', 'V43', 'V42', 'ii7', 'ii65', 'viiø7']), minor: VOC8.minor.concat(['V7', 'V65', 'V43', 'V42', 'iiø65', 'vii°7']) };
  const AN9 = { name: 'hAnalyze9', tag: TAG.sev, vocab: VOC9,
    pool: { major: ['I IV V7 I', 'I ii65 V7 I', 'I V65 I IV V7 I', 'I V43 I6 IV V I', 'I V42 I6 ii6 V7 I', 'I vi ii65 V7 I'], minor: ['i iv V7 i', 'i iiø65 V7 i', 'i V65 i iv V7 i', 'i V43 i6 iv V i', 'i vii°7 i'] },
    hide: hideAmong(sevFig, 2 / 3) };
  AN9.fallback = anFallback(AN9, { major: ['I IV V7 I'], minor: ['i iv V7 i'] });
  G.hAnalyze9 = Q.analyze(AN9);

  /* =========================================================
     บทที่ 10 Secondary dominant
     ========================================================= */
  const SEC = { major: ['V/V', 'V7/V', 'V65/V', 'V/ii', 'V7/ii', 'V65/ii', 'V7/IV', 'V/vi', 'V7/vi', 'V/iii'], minor: ['V7/iv', 'V/V', 'V7/V', 'V65/V'] };
  const SEC_ROOT = { major: SEC.major.filter((r) => !/65/.test(r)), minor: SEC.minor.filter((r) => !/65/.test(r)) };
  const outside = (key, tones) => tones.filter((t) => scaleOf(key).indexOf(t) < 0);
  /** คอร์ดในคีย์ที่สร้างบนตัวอักษรเดียวกับโน้ตราก (ใช้โน้ตตามเครื่องหมายประจำกุญแจ) */
  const diatonicOn = (key, root, n) => [0, 2, 4, 6].slice(0, n).map((k) => scalePcOfLetter(key, letterUp(root, k)));
  G.hSecSpell = () => until(() => {
    const key = anyKey(), rn = pick(SEC_ROOT[mode(key)]), ch = H.chord(key, rn), n = ch.tones.length;
    if (ch.tones.some((t) => /##|bb/.test(t))) return null;
    const right = tonesText(ch.tones), set = soundSet(ch.tones);
    const tgt = H.chord(key, ch.of), alt = outside(key, ch.tones);
    const keyV = H.chord(key, ch.isSeventh ? 'V7' : 'V').tones;
    const wi = Math.floor(Math.random() * n), wacc = ch.tones.slice(); wacc[wi] = pcUp(wacc[wi], 0, chance(0.5) ? 1 : -1);
    const wr = [diatonicOn(key, ch.root, n), keyV, tgt.tones, wacc].filter((t) => t.every(Boolean) && !t.some((x) => /##|bb/.test(x)) && soundSet(t) !== set).map(tonesText);
    return {
      tag: TAG.sec, q: `${rnT(rn)} ในคีย์ ${keyName(key)} มีโน้ตอะไรบ้าง`, c: choices(right, wr),
      ex: { th: [`คอร์ดเป้าหมายคือ ${rnT(ch.of)} (${chordName(tgt)}) มีโน้ตราก ${show(ch.targetRoot)}`, `ขึ้นไปคู่ 5 เพอร์เฟกต์จาก ${show(ch.targetRoot)} ได้ ${show(ch.root)}`,
        `สร้าง${ch.isSeventh ? 'คอร์ดโดมิแนนต์เซเวนท์' : 'ทรัยแอดเมเจอร์'}บน ${show(ch.root)} ได้ ${right}`, `โน้ตที่อยู่นอกคีย์คือ ${alt.map(show).join(' และ ')}`].join('\n') },
    };
  }, () => ({ tag: TAG.sec, q: 'V/V ในคีย์ C major มีโน้ตอะไรบ้าง', c: ['D F♯ A', 'D F A', 'G B D', 'D F♯ A♯'], ex: { th: 'คอร์ดเป้าหมายคือ V (G major) มีโน้ตราก G\nขึ้นไปคู่ 5 เพอร์เฟกต์จาก G ได้ D\nสร้างทรัยแอดเมเจอร์บน D ได้ D F♯ A\nโน้ตที่อยู่นอกคีย์คือ F♯' } }), 'hSecSpell');

  const SECT = { tri: ['V/ii', 'V/iii', 'V/V', 'V/vi'], sev: ['V7/ii', 'V7/IV', 'V7/V', 'V7/vi'], minor: ['V7/iv', 'V7/V', 'V/V', 'V7/VI'] };
  G.hSecTarget = () => until(() => {
    const key = anyKey(), minor = isMinor(key);
    const rn = minor ? pick(['V7/iv', 'V7/V', 'V/V']) : pick(SEC_ROOT.major), ch = H.chord(key, rn);
    if (ch.tones.some((t) => /##|bb/.test(t))) return null;
    const set = minor ? SECT.minor : ch.isSeventh ? SECT.sev : SECT.tri;
    const oct = mid(ch.root + '4') > 67 ? 3 : 4, notes = closeTriad(ch, oct, 0);
    const tgt = H.chord(key, ch.of), deg = tgt.degree, alt = outside(key, ch.tones);
    const lt = ch.lt && alt.indexOf(ch.lt) >= 0;
    return {
      tag: TAG.sec, q: `ในคีย์ ${keyName(key)} คอร์ดนี้เป็น secondary dominant ของคอร์ดใด`,
      c: [rnT(rn)].concat(set.filter((x) => x !== rn).map(rnT)),
      ex: { th: [`โน้ตรากของคอร์ดนี้คือ ${show(ch.root)} และคอร์ดเป็น${ch.isSeventh ? 'คอร์ดโดมิแนนต์เซเวนท์' : 'ทรัยแอดเมเจอร์'} (${tonesText(ch.tones)})`,
        `ต่ำลงไปคู่ 5 เพอร์เฟกต์จาก ${show(ch.root)} คือ ${show(ch.targetRoot)} ซึ่งเป็นขั้นที่ ${deg} ของ ${keyName(key)} คอร์ดบนขั้นนี้คือ ${rnT(ch.of)} (${chordName(tgt)})`,
        lt ? `โน้ต ${show(ch.lt)} ที่ไม่อยู่ในคีย์เป็นลีดดิงโน้ตของ ${chordName(tgt)}` : `โน้ต ${show(ch.seventh)} คือขั้นที่ 7 ของคีย์ที่ลดลงครึ่งเสียง และเป็นโน้ตตัวที่ 7 ของคอร์ดนี้`,
        `คอร์ดนี้จึงเป็น ${rnT(rn)}`].join('\n') },
      notation: { grand: true, only: 'treble', key, chords: [{ rh: notes, dur: 'w' }] },
    };
  }, () => ({ tag: TAG.sec, q: 'ในคีย์ C major คอร์ดนี้เป็น secondary dominant ของคอร์ดใด', c: ['V/V', 'V/ii', 'V/iii', 'V/vi'], ex: { th: 'โน้ตรากของคอร์ดนี้คือ D และคอร์ดเป็นทรัยแอดเมเจอร์ (D F♯ A)\nต่ำลงไปคู่ 5 เพอร์เฟกต์จาก D คือ G ซึ่งเป็นขั้นที่ 5 ของ C major\nคอร์ดนี้จึงเป็น V/V' }, notation: { grand: true, only: 'treble', key: 'C', chords: [{ rh: ['D4', 'F#4', 'A4'], dur: 'w' }] } }), 'hSecTarget');

  /** เครื่องหมายประจำกุญแจเป็นข้อความ */
  const sigText = (key) => { const s = scaleOf(key).filter((p) => p.length > 1); return s.length ? `เครื่องหมายประจำกุญแจของ ${keyName(key)} มี ${s.map(show).join(' ')}` : `${keyName(key)} ไม่มีชาร์ปหรือแฟลตในเครื่องหมายประจำกุญแจ`; };
  /** ชื่อโน้ตที่ต้องเขียนเครื่องหมายจร (โน้ตที่ไม่มีเครื่องหมายแต่ถูกเครื่องหมายประจำกุญแจแปลงไว้ แสดงเป็น ♮) */
  const accShow = (key, p) => (p.length === 1 && scalePcOfLetter(key, p) !== p ? p + '♮' : show(p));
  const oneOut = (key) => SEC[mode(key)].filter((rn) => outside(key, H.chord(key, rn).tones).length === 1);
  function secAccLines(key, rn, ch, alt) {
    return [`คอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)} สะกดได้ ${tonesText(ch.tones)}`, sigText(key),
      `เมื่อเทียบกันแล้ว ${alt.charAt(0)} ในคอร์ดนี้ต้องเป็น ${accShow(key, alt)} ซึ่งต่างจากโน้ตในคีย์ ส่วนโน้ตตัวอื่นตรงกับคีย์อยู่แล้ว`];
  }
  G.hSecAccidental = () => until(() => {
    const key = anyKey(), rn = pick(oneOut(key)), ch = H.chord(key, rn), alt = outside(key, ch.tones)[0];
    const right = accShow(key, alt), NONE = 'ไม่ต้องเติม ทุกตัวอยู่ในคีย์อยู่แล้ว';
    return {
      tag: TAG.sec, q: `ในคีย์ ${keyName(key)} คอร์ด ${rnT(rn)} เขียนบนบรรทัดห้าเส้นที่โน้ต ${ch.tones.map((t) => t.charAt(0)).join(' ')} ใต้เครื่องหมายประจำกุญแจของคีย์นี้ ต้องเติมเครื่องหมายจรหน้าโน้ตตัวใด`,
      c: choices(alt.charAt(0), [NONE].concat(shuffle(ch.tones.filter((t) => t !== alt).map((t) => t.charAt(0))))),
      ex: { th: secAccLines(key, rn, ch, alt).concat([`จึงต้องเติมเครื่องหมายจรหน้า ${alt.charAt(0)} ให้เป็น ${right}`]).join('\n') },
    };
  }, () => ({ tag: TAG.sec, q: 'ในคีย์ C major คอร์ด V/V เขียนบนบรรทัดห้าเส้นที่โน้ต D F A ใต้เครื่องหมายประจำกุญแจของคีย์นี้ ต้องเติมเครื่องหมายจรหน้าโน้ตตัวใด', c: ['F', 'ไม่ต้องเติม ทุกตัวอยู่ในคีย์อยู่แล้ว', 'D', 'A'], ex: { th: 'คอร์ด V/V ในคีย์ C major สะกดได้ D F♯ A\nC major ไม่มีชาร์ปหรือแฟลตในเครื่องหมายประจำกุญแจ\nจึงต้องเติมเครื่องหมายจรหน้า F ให้เป็น F♯' } }), 'hSecAccidental');

  G.hKeyTone10 = () => until(() => {
    const key = anyKey(), rn = pick(oneOut(key)), ch = H.chord(key, rn), alt = outside(key, ch.tones)[0];
    const base = { tag: TAG.sec, q: `ในคีย์ ${keyName(key)} คอร์ด ${rnT(rn)} มีโน้ตใดที่อยู่นอกคีย์`,
      c: choices(show(alt), ch.tones.filter((t) => t !== alt).map(show).concat(['ไม่มี ทุกตัวอยู่ในคีย์'])),
      ex: { th: secAccLines(key, rn, ch, alt).concat([`บนคีย์เปียโน ${Q.keyPos(alt)}`, `จึงตอบว่า ${show(alt)}`]).join('\n') } };
    const I = Q.pianoInput(key, alt, `กดคีย์ของโน้ตที่อยู่นอกคีย์ในคอร์ด ${rnT(rn)} ของคีย์ ${keyName(key)}`, base);
    return I ? Object.assign(base, { input: I }) : null;
  }, () => { const base = { tag: TAG.sec, q: 'ในคีย์ C major คอร์ด V/V มีโน้ตใดที่อยู่นอกคีย์', c: ['F♯', 'D', 'A', 'ไม่มี ทุกตัวอยู่ในคีย์'], ex: { th: 'คอร์ด V/V ในคีย์ C major สะกดได้ D F♯ A\nโน้ต F♯ ไม่อยู่ในคีย์ C major\nจึงตอบว่า F♯' } }; return Object.assign(base, { input: Q.pianoInput('C', 'F#', 'กดคีย์ของโน้ตที่อยู่นอกคีย์ในคอร์ด V/V ของคีย์ C major', base) }); }, 'hKeyTone10');

  const SECR = { major: ['I V65/V V I', 'I V7/IV IV V I', 'I V7/vi vi ii6 V I', 'I V65/ii ii V I'], minor: ['i V7/iv iv V i'] };
  G.hSecResolve = () => until(() => {
    const key = anyKey(), rns = pick(SECR[mode(key)]).split(' ');
    const r = prog(key, rns); if (!r) return null;
    const app = r.chords[1], nx = r.chords[2], ch = H.chord(key, rns[1]), tg = H.chord(key, rns[2]);
    const opts = [];
    VO.forEach((x) => {
      if (pcN(app[x]) === ch.lt && mid(nx[x]) === mid(app[x]) + 1 && pcN(nx[x]) === ch.ltTarget) opts.push({ x, kind: 'lt' });
      if (pcN(app[x]) === ch.seventh && H.dia(nx[x]) - H.dia(app[x]) === -1 && hasPc(tg, nx[x])) opts.push({ x, kind: 'sev' });
    });
    if (!opts.length) return null;
    const o = pick(opts), x = o.x, N = pcN(app[x]), X = pcN(nx[x]);
    const opp = o.kind === 'lt' ? `${show(pcN(stepN(key, app[x], -1)))} โดยลงทีละขั้น` : `${show(pcN(stepN(key, app[x], 1)))} โดยขึ้นทีละขั้น`;
    const oppPc = pcN(stepN(key, app[x], o.kind === 'lt' ? -1 : 1));
    const Zs = tg.tones.filter((t) => t !== X && t !== N && t !== oppPc); if (!Zs.length) return null;
    const right = o.kind === 'lt' ? `${show(X)} โดยขึ้นครึ่งเสียง` : `${show(X)} โดยลงทีละขั้น`;
    const lines = o.kind === 'lt'
      ? [`${show(N)} เป็นโน้ตตัวที่ 3 ของคอร์ด ${rnT(rns[1])} และอยู่ต่ำกว่า ${show(ch.ltTarget)} ครึ่งเสียง จึงเป็นลีดดิงโน้ตชั่วคราวของคอร์ด ${rnT(rns[2])}`, 'ลีดดิงโน้ตต้องขึ้นครึ่งเสียงไปหาโน้ตรากของคอร์ดเป้าหมาย']
      : [`${show(N)} เป็นโน้ตตัวที่ 7 ของคอร์ด ${rnT(rns[1])}`, `โน้ตตัวที่ 7 ของคอร์ดโดมิแนนต์เซเวนท์ต้องลงทีละขั้นไปหาโน้ตของคอร์ด ${rnT(rns[2])} (${tonesText(tg.tones)})`];
    lines.push(`จึงตอบว่า ${right}`);
    return {
      tag: TAG.sec, q: `โน้ต ${show(N)} ที่ระบายสีในคอร์ด ${rnT(rns[1])} ของคีย์ ${keyName(key)} เมื่อคอร์ดถัดไปคือ ${rnT(rns[2])} ควรไปที่โน้ตใด`,
      c: choices(right, shuffle([opp, `อยู่ที่ ${show(N)} ตามเดิม`, `${show(pick(Zs))} โดยกระโดด`])),
      ex: { th: lines.join('\n'), img: [{ n: grandOf(key, r.chords, { rn: true, each: (j, s) => { if (j === 1 || j === 2) { s.hl = x; s.hlc = 'blue'; } } }), cap: 'วลีเต็มและทางเดินของโน้ตที่ระบายสี' }] },
      notation: grandOf(key, [Object.assign(v4(app), { rn: rns[1], hl: x, hlc: 'blue' })], { rn: true }),
    };
  }, () => ({ tag: TAG.sec, q: 'โน้ต F♯ ที่ระบายสีในคอร์ด V⁶₅/V ของคีย์ C major เมื่อคอร์ดถัดไปคือ V ควรไปที่โน้ตใด', c: ['G โดยขึ้นครึ่งเสียง', 'E โดยลงทีละขั้น', 'อยู่ที่ F♯ ตามเดิม', 'D โดยกระโดด'], ex: { th: 'F♯ เป็นโน้ตตัวที่ 3 ของคอร์ด V⁶₅/V และอยู่ต่ำกว่า G ครึ่งเสียง\nลีดดิงโน้ตต้องขึ้นครึ่งเสียงไปหาโน้ตรากของคอร์ดเป้าหมาย\nจึงตอบว่า G โดยขึ้นครึ่งเสียง' }, notation: grandOf('C', [{ s: 'D5', a: 'A4', t: 'C4', b: 'F#3', rn: 'V65/V', hl: 'b', hlc: 'blue' }], { rn: true }) }), 'hSecResolve');

  /** คอร์ดในคีย์บนโน้ตรากเดียวกับ secondary dominant (เช่น ii สำหรับ V/V) ในรูปเดียวกัน */
  const DIA_TRI = { major: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], minor: ['i', 'ii°', 'III', 'iv', 'V', 'VI', 'vii°'] };
  const DIA_SEV = { major: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'viiø'], minor: ['i', 'iiø', 'III', 'iv', 'V', 'VI', 'vii°'] };
  const sameRootDiatonic = (rn, key) => {
    const ch = H.chord(key, rn); if (!ch.of) return [];
    const d = degreeOfPc(key, ch.root); if (!d) return [];
    const fig = H.parseRn(rn).fig, sev = sevFig(rn);
    return [(sev ? DIA_SEV : DIA_TRI)[mode(key)][d - 1] + fig];
  };
  const degreeOfPc = (key, p) => { const i = scaleOf(key).map((x) => x.charAt(0)).indexOf(p.charAt(0)); return i < 0 ? null : i + 1; };
  const VOC10 = { major: VOC9.major.concat(SEC.major), minor: VOC9.minor.concat(SEC.minor) };
  const AN10 = { name: 'hAnalyze10', tag: TAG.sec, vocab: VOC10,
    pool: { major: ['I V/V V I', 'I V65/V V I', 'I V7/IV IV V7 I', 'I V65/ii ii V7 I', 'I V7/vi vi ii6 V7 I', 'I vi V65/V V I'], minor: ['i V7/iv iv V7 i', 'i V65/V V i'] },
    hide: hideAmong((r) => r.indexOf('/') >= 0, 3 / 4), first: sameRootDiatonic };
  AN10.fallback = anFallback(AN10, { major: ['I V/V V I'], minor: ['i V7/iv iv V7 i'] });
  G.hAnalyze10 = Q.analyze(AN10);

  /* =========================================================
     บทที่ 11 การเปลี่ยนกุญแจเสียง
     ========================================================= */
  const KEYSET = H.KEYS_MAJOR.concat(H.KEYS_MINOR);
  const sigNum = (t, minor) => { const T = minor ? pcUp(t, 2, 3) : t; return [0, 2, 4, 5, 7, 9, 11].map((s, i) => pcUp(T, i, s)).reduce((a, p) => a + (p.length > 1 ? (p.charAt(1) === '#' ? 1 : -1) * (p.length - 1) : 0), 0); };
  const CAND = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'F', 'Bb', 'Eb', 'Ab', 'Db'].map((t) => ({ t, minor: false })).concat(['A', 'E', 'B', 'F#', 'C#', 'G#', 'D#', 'D', 'G', 'C', 'F', 'Bb'].map((t) => ({ t, minor: true })));
  CAND.forEach((c) => { c.sig = sigNum(c.t, c.minor); c.name = show(c.t) + (c.minor ? ' minor' : ' major'); c.id = c.t + (c.minor ? 'm' : ''); });
  const candOf = (key) => CAND.filter((c) => c.id === key)[0] || { t: key.replace(/m$/, ''), minor: isMinor(key), sig: sigNum(key.replace(/m$/, ''), isMinor(key)), name: keyName(key), id: key };
  const closeKeys = (key) => { const k = candOf(key); return CAND.filter((c) => c.id !== key && Math.abs(c.sig - k.sig) <= 1); };
  const sigWord = (s) => (s === 0 ? 'ไม่มีชาร์ปหรือแฟลต' : s > 0 ? `มีชาร์ป ${s} ตัว` : `มีแฟลต ${-s} ตัว`);
  G.hCloseKeys = () => until(() => {
    const key = anyKey(), k = candOf(key), close = closeKeys(key);
    if (close.length !== 5) return null;
    const par = CAND.filter((c) => c.t === k.t && c.minor !== k.minor);
    const far = shuffle(CAND.filter((c) => c.id !== key && Math.abs(c.sig - k.sig) >= 2 && Math.abs(c.sig - k.sig) <= 3)).concat(par);
    const form2 = chance(0.4);
    let right, wr;
    if (!form2) { right = pick(close); wr = shuffle(far).slice(0, 3); }
    else { right = pick(chance(0.3) && par.length ? par : far); wr = shuffle(close).slice(0, 3); }
    const all = [right].concat(wr);
    const c = choices(right.name, wr.map((x) => x.name));
    return {
      tag: TAG.mod, q: form2 ? `คีย์ใดไม่ใช่คีย์ใกล้ชิดของ ${keyName(key)}` : `คีย์ใดเป็นคีย์ใกล้ชิดของ ${keyName(key)}`, c,
      ex: { th: [`${keyName(key)} ${sigWord(k.sig)}`, all.map((x) => `${x.name} ${sigWord(x.sig)}`).join(' '),
        'คีย์ใกล้ชิดคือคีย์ที่เครื่องหมายประจำกุญแจต่างกันไม่เกิน 1 ตัว',
        `${right.name} ${Math.abs(right.sig - k.sig) <= 1 ? 'ต่างจาก ' + keyName(key) + ' ไม่เกิน 1 ตัว จึงเป็นคีย์ใกล้ชิด' : 'ต่างจาก ' + keyName(key) + ' ' + Math.abs(right.sig - k.sig) + ' ตัว จึงไม่ใช่คีย์ใกล้ชิด'} คำตอบคือ ${right.name}`].join('\n') },
    };
  }, () => ({ tag: TAG.mod, q: 'คีย์ใดเป็นคีย์ใกล้ชิดของ C major', c: ['G major', 'D major', 'E major', 'C minor'], ex: { th: 'C major ไม่มีชาร์ปหรือแฟลต\nG major มีชาร์ป 1 ตัว D major มีชาร์ป 2 ตัว E major มีชาร์ป 4 ตัว C minor มีแฟลต 3 ตัว\nคีย์ใกล้ชิดคือคีย์ที่เครื่องหมายประจำกุญแจต่างกันไม่เกิน 1 ตัว คำตอบคือ G major' } }), 'hCloseKeys');

  /* คอร์ดร่วม */
  const CORE = { major: ['I', 'ii', 'iii', 'IV', 'V', 'vi'], minor: ['i', 'III', 'iv', 'V', 'VI'] };
  const REL_K = { major: [[2, true], [3, true], [4, false], [5, false], [6, true]], minor: [[3, false], [5, true], [6, false]] };
  const relKeyOf = (K, deg, minor) => { const k = scaleOf(K)[deg - 1] + (minor ? 'm' : ''); return KEYSET.indexOf(k) >= 0 ? k : null; };
  const pivotPair = () => { const K1 = anyKey(), opts = REL_K[mode(K1)].map((r) => relKeyOf(K1, r[0], r[1])).filter(Boolean); return [K1, pick(opts)]; };
  const commonChords = (K1, K2) => {
    const out = [];
    CORE[mode(K1)].forEach((r1) => { const a = H.chord(K1, r1); CORE[mode(K2)].forEach((r2) => { const b = H.chord(K2, r2); if (a.tones.join() === b.tones.join()) out.push([r1, r2, a]); }); });
    return out;
  };
  const keySemis = (K) => scaleOf(K).map(semis).concat(isMinor(K) ? [semis(H.keyInfo(K).lt)] : []);
  const TRI_ROOTS = ['C', 'C#', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  const ALL_TRI = []; TRI_ROOTS.forEach((r) => ['maj', 'min'].forEach((q) => { const t = [r, pcUp(r, 2, q === 'maj' ? 4 : 3), pcUp(r, 4, 7)]; if (t.every((x) => x && !/##|bb/.test(x) && !ODD.test(x))) ALL_TRI.push({ root: r, quality: q, tones: t, rn: '' }); }));
  G.hPivot = () => until(() => {
    const [K1, K2] = pivotPair(), com = commonChords(K1, K2); if (!com.length) return null;
    const cc = pick(com), ks = keySemis(K2), name = chordName(cc[2]);
    const outNote = (t) => t.tones.filter((p) => ks.indexOf(semis(p)) < 0)[0];
    const fromK1 = shuffle(CORE[mode(K1)].map((r) => H.chord(K1, r)).filter((c) => (c.quality === 'maj' || c.quality === 'min') && outNote(c)));
    const others = shuffle(ALL_TRI.filter((t) => outNote(t)));
    const seen = [soundSet(cc[2].tones)], wr = [];
    fromK1.concat(others).forEach((t) => { const s = soundSet(t.tones); if (wr.length < 3 && seen.indexOf(s) < 0) { seen.push(s); wr.push(t); } });
    if (wr.length < 3) return null;
    return {
      tag: TAG.mod, q: `คอร์ดใดเป็นคอร์ดร่วมของคีย์ ${keyName(K1)} กับคีย์ ${keyName(K2)} ได้`, c: choices(name, wr.map(chordName)),
      ex: { th: [`${name} เป็น ${rnT(cc[0])} ใน ${keyName(K1)} และเป็น ${rnT(cc[1])} ใน ${keyName(K2)}`,
        'ส่วน' + wr.map((t) => ` ${chordName(t)} มี ${accShow(K2, outNote(t))}`).join(' และ') + ` ซึ่งคีย์ ${keyName(K2)} ไม่มี`, `จึงตอบว่า ${name}`].join('\n') },
    };
  }, () => ({ tag: TAG.mod, q: 'คอร์ดใดเป็นคอร์ดร่วมของคีย์ C major กับคีย์ G major ได้', c: ['A minor', 'F major', 'D minor', 'B♭ major'], ex: { th: 'A minor เป็น vi ใน C major และเป็น ii ใน G major\nส่วน F major มี F D minor มี F และ B♭ major มี B♭ ซึ่งคีย์ G major ไม่มี\nจึงตอบว่า A minor' } }), 'hPivot');

  G.hPivotRoman = () => until(() => {
    const [K1, K2] = pivotPair(), com = commonChords(K1, K2); if (!com.length) return null;
    const cc = pick(com), name = chordName(cc[2]), b = H.chord(K2, cc[1]);
    return {
      tag: TAG.mod, q: `คอร์ด ${name} เป็น ${rnT(cc[0])} ในคีย์ ${keyName(K1)} ถ้าอ่านในคีย์ ${keyName(K2)} คอร์ดนี้คือคอร์ดใด`,
      c: choices(rnT(cc[1]), shuffle(CORE[mode(K2)].filter((r) => r !== cc[1])).map(rnT)),
      ex: { th: [`โน้ตราก ${show(b.root)} เป็นขั้นที่ ${b.degree} ของ ${keyName(K2)}`, `${name} เป็นทรัยแอด${TQ[b.quality]} จึงเขียนด้วย${b.quality === 'maj' ? 'ตัวพิมพ์ใหญ่' : 'ตัวพิมพ์เล็ก'}`,
        `ในคีย์ ${keyName(K2)} คอร์ดนี้จึงเป็น ${rnT(cc[1])}`].join('\n') },
    };
  }, () => ({ tag: TAG.mod, q: 'คอร์ด A minor เป็น vi ในคีย์ C major ถ้าอ่านในคีย์ G major คอร์ดนี้คือคอร์ดใด', c: ['ii', 'vi', 'IV', 'iii'], ex: { th: 'โน้ตราก A เป็นขั้นที่ 2 ของ G major\nA minor เป็นทรัยแอดไมเนอร์ จึงเขียนด้วยตัวพิมพ์เล็ก\nในคีย์ G major คอร์ดนี้จึงเป็น ii' } }), 'hPivotRoman');

  /* วลีที่เปลี่ยนกุญแจเสียง */
  const MODS = [
    { from: 'major', deg: 5, minor: false, piv: ['vi', 'ii'], pre: ['I vi', 'I V vi', 'I IV V vi'] },
    { from: 'major', deg: 4, minor: false, piv: ['ii', 'vi'], pre: ['I ii', 'I vi ii', 'I V vi ii'] },
    { from: 'major', deg: 6, minor: true, piv: ['ii', 'iv'], pre: ['I ii', 'I IV ii', 'I vi ii'] },
    { from: 'major', deg: 2, minor: true, piv: ['IV', 'III'], pre: ['I IV', 'I vi IV', 'I V vi IV'] },
    { from: 'major', deg: 3, minor: true, piv: ['vi', 'iv'], pre: ['I vi', 'I V vi', 'I IV V vi'] },
    { from: 'minor', deg: 3, minor: false, piv: ['iv', 'ii'], pre: ['i iv', 'i VI iv', 'i V i iv'] },
    { from: 'minor', deg: 5, minor: true, piv: ['i', 'iv'], pre: ['i V i', 'i iv V i'] },
  ];
  function modPhrase(K1, m, preStr, rand) {
    const K2 = relKeyOf(K1, m.deg, m.minor); if (!K2) return null;
    if (H.chord(K1, m.piv[0]).tones.join() !== H.chord(K2, m.piv[1]).tones.join()) throw new Error('pivot mismatch');
    const pre = preStr.split(' '), T2 = tonicRn(K2);
    const r = prog(K1, pre.concat([{ rn: 'V7', key: K2 }, T2]), rand === 0 ? { rand: 0 } : {}); if (!r) return null;
    const p = pre.length - 1, n = r.chords.length;
    const pic = grandOf(K1, r.chords, { each: (i, s) => { s.top = String(i + 1); } });
    const rn2 = { [p]: m.piv[1], [p + 1]: 'V7', [p + 2]: T2 };
    const img = grandOf(K1, r.chords, { keyLabel: true, each: (i, s) => { s.top = String(i + 1); if (i <= p) s.rn = pre[i]; if (i >= p) s.rn2 = rn2[i]; if (i === p) s.key2 = K2; } });
    // โน้ตใหม่ที่บอกว่าเปลี่ยนคีย์
    const ks = keySemis(K1), v7 = H.chord(K2, 'V7'), ton = H.chord(K2, T2);
    const news = v7.tones.concat(ton.tones).filter((t, i, a) => a.indexOf(t) === i && ks.indexOf(semis(t)) < 0);
    let newLine, natural = false;
    if (news.indexOf(v7.lt) >= 0) newLine = `คอร์ดที่ ${p + 2} มีโน้ต ${accShow(K1, v7.lt)} ซึ่งไม่อยู่ในคีย์ ${keyName(K1)} และเป็นลีดดิงโน้ตของ ${keyName(K2)}`;
    else if (news.indexOf(v7.seventh) >= 0) newLine = `คอร์ดที่ ${p + 2} มีโน้ต ${accShow(K1, v7.seventh)} ซึ่งไม่อยู่ในคีย์ ${keyName(K1)} และเป็นโน้ตตัวที่ 7 ของคอร์ด V⁷ ในคีย์ใหม่`;
    else { natural = true; newLine = `คอร์ดที่ ${p + 2} ใช้ ${show(v7.root)} ที่ไม่ได้ยกขึ้นเป็น ${show(H.keyInfo(K1).lt)} แบบลีดดิงโน้ตของ ${keyName(K1)} คอร์ดนี้คือ V⁷ ของ ${keyName(K2)}`; }
    const extra = news.filter((t) => t !== v7.lt && t !== v7.seventh);
    if (extra.length && news.length > 1) newLine += ` ส่วน ${extra.map((t) => accShow(K1, t)).join(' และ ')} ก็เป็นโน้ตของ ${keyName(K2)} ที่ไม่มีในคีย์เดิม`;
    const pivName = chordName(H.chord(K1, m.piv[0]));
    return { K1, K2, r, p, n, pic, img, newLine, natural, v7, ton, m, pivName, T2 };
  }
  const randomMod = (keyFilter) => {
    const m = pick(MODS), K1 = pick(m.from === 'major' ? MAJ : MIN);
    if (keyFilter && !keyFilter(K1, m)) return null;
    return modPhrase(K1, m, pick(m.pre));
  };
  const modFB = () => modPhrase('C', MODS[0], 'I IV V vi', 0);
  function modWhereQ(P) {
    const wr = shuffle(closeKeys(P.K1).filter((c) => c.id !== P.K2)).map((c) => c.name);
    return {
      tag: TAG.mod, q: `วลีนี้เริ่มในคีย์ ${keyName(P.K1)} แล้วไปจบในคีย์ใด`, c: choices(keyName(P.K2), wr),
      ex: { th: [P.newLine, `สองคอร์ดสุดท้ายคือ ${chordName(P.v7)} ไป ${chordName(P.ton)} ซึ่งเป็น V⁷ ไป ${P.T2} ของ ${keyName(P.K2)}`,
        `คอร์ดร่วมคือคอร์ดที่ ${P.p + 1} (${P.pivName}) ซึ่งเป็น ${rnT(P.m.piv[0])} ใน ${keyName(P.K1)} และเป็น ${rnT(P.m.piv[1])} ใน ${keyName(P.K2)}`, `วลีนี้จึงไปจบในคีย์ ${keyName(P.K2)}`].join('\n'),
        img: [{ n: P.img, cap: `วิเคราะห์สองแถว ${keyName(P.K1)} และ ${keyName(P.K2)}` }] },
      notation: P.pic,
    };
  }
  G.hModWhere = () => until(() => { const P = randomMod(); return P ? modWhereQ(P) : null; }, () => modWhereQ(modFB()), 'hModWhere');
  function modSpotQ(P) {
    const wr = shuffle(Array.from({ length: P.n }, (_, i) => i).filter((i) => i !== P.p)).map((i) => `คอร์ดที่ ${i + 1}`);
    return {
      tag: TAG.mod, q: `วลีนี้เปลี่ยนจากคีย์ ${keyName(P.K1)} ไปคีย์ ${keyName(P.K2)} คอร์ดหมายเลขใดเป็นคอร์ดร่วม คือคอร์ดสุดท้ายที่ยังอ่านได้ทั้งสองคีย์ก่อนถึง V⁷ ของคีย์ใหม่`,
      c: choices(`คอร์ดที่ ${P.p + 1}`, wr),
      ex: { th: [`คอร์ดที่ ${P.p + 1} คือ ${P.pivName} เป็น ${rnT(P.m.piv[0])} ใน ${keyName(P.K1)} และเป็น ${rnT(P.m.piv[1])} ใน ${keyName(P.K2)}`,
        P.natural ? `${P.newLine} และวลีไปจบที่โทนิกของคีย์นั้น จึงอ่านคอร์ดนี้ในคีย์ ${keyName(P.K2)}` : `${P.newLine} จึงอ่านได้ในคีย์ ${keyName(P.K2)} เท่านั้น`, `คอร์ดร่วมจึงเป็นคอร์ดที่ ${P.p + 1}`].join('\n'),
        img: [{ n: P.img, cap: `วิเคราะห์สองแถว ${keyName(P.K1)} และ ${keyName(P.K2)}` }] },
      notation: P.pic,
    };
  }
  G.hModPivotSpot = () => until(() => { const P = randomMod(); return P ? modSpotQ(P) : null; }, () => modSpotQ(modFB()), 'hModPivotSpot');

  G.hNewKeyAcc = () => until(() => {
    const K1 = pick(MAJ), r = pick(REL_K.major), K2 = relKeyOf(K1, r[0], r[1]); if (!K2) return null;
    const ki2 = H.keyInfo(K2), flat = r[0] === 4, X = flat ? ki2.scale[3] : ki2.lt;
    if (scaleOf(K1).indexOf(X) >= 0) throw new Error('not a new note');
    const T2 = tonicRn(K2), Vn = chordName(H.chord(K2, 'V')), In = chordName(H.chord(K2, T2));
    const XS = accShow(K1, X);
    const wr = shuffle(closeKeys(K1).filter((c) => c.id !== K2)).map((c) => c.name);
    return {
      tag: TAG.mod, q: `เพลงในคีย์ ${keyName(K1)} มีโน้ต ${XS} ปรากฏซ้ำหลายครั้งกลางเพลง และวลีนั้นจบด้วยคอร์ด ${Vn} ไป ${In} เพลงน่าจะเปลี่ยนไปคีย์ใด`,
      c: choices(keyName(K2), wr),
      ex: { th: [flat ? `${XS} เป็นโน้ตที่ลดลงจากคีย์เดิม โน้ตที่ลดลงแบบนี้มักเป็นขั้นที่ 4 ของคีย์ใหม่ นับลงไปคู่ 4 เพอร์เฟกต์จาก ${XS} ได้โทนิกใหม่ ${show(ki2.tonic)}`
        : `${XS} เป็นโน้ตที่ยกขึ้นจากคีย์เดิม โน้ตที่ยกขึ้นมักเป็นลีดดิงโน้ตตัวใหม่ โทนิกใหม่จึงอยู่สูงกว่าครึ่งเสียง คือ ${show(ki2.tonic)}`,
        `คอร์ด ${Vn} ไป ${In} คือ V ไป ${T2} ของ ${keyName(K2)} ยืนยันว่าเปลี่ยนคีย์แล้ว`, `เพลงจึงน่าจะเปลี่ยนไปคีย์ ${keyName(K2)}`].join('\n') },
    };
  }, () => ({ tag: TAG.mod, q: 'เพลงในคีย์ C major มีโน้ต F♯ ปรากฏซ้ำหลายครั้งกลางเพลง และวลีนั้นจบด้วยคอร์ด D major ไป G major เพลงน่าจะเปลี่ยนไปคีย์ใด', c: ['G major', 'F major', 'A minor', 'D minor'], ex: { th: 'F♯ เป็นโน้ตที่ยกขึ้นจากคีย์เดิม โน้ตที่ยกขึ้นมักเป็นลีดดิงโน้ตตัวใหม่ โทนิกใหม่จึงอยู่สูงกว่าครึ่งเสียง คือ G\nคอร์ด D major ไป G major คือ V ไป I ของ G major ยืนยันว่าเปลี่ยนคีย์แล้ว\nเพลงจึงน่าจะเปลี่ยนไปคีย์ G major' } }), 'hNewKeyAcc');

  /* =========================================================
     บทที่ 12 คอร์ดโครมาติกเบื้องต้น
     ========================================================= */
  const isChrom = (r, key) => /^(N6|It\+6|Fr\+6|Ger\+6|bVI)$/.test(r) || (!isMinor(key) && r === 'iv');
  const AUG_TH = { It: 'อิตาเลียน', Fr: 'ฝรั่งเศส', Ger: 'เยอรมัน' };
  function chromLines(c) {
    const { key, rn, ch, v } = c, ki = H.keyInfo(key), minor = isMinor(key);
    const L = [`รวมโน้ตของคอร์ดนั้นได้ ${Q.uniqPcs(v).map(show).join(' ')}`];
    if (rn === 'N6') {
      L.push(`มีขั้นที่ 2 ของบันไดเสียงที่ลดลงครึ่งเสียง คือ ${show(ch.root)} และมีขั้นที่ 4 คือ ${show(ki.scale[3])} อยู่ในเบส`);
      L.push(`โน้ตทั้งสามคือ ${tonesText(ch.tones)} เป็นทรัยแอดเมเจอร์บน ${show(ch.root)} ในรูปพลิกกลับครั้งที่ 1`);
    } else if (/\+6$/.test(rn)) {
      const t = ch.tones, s4 = t[t.length - 1], kind = rn.slice(0, -2);
      L.push(`แนวเบสมี ${show(t[0])} และแนวบนมี ${show(s4)} สองโน้ตนี้ห่างกันเป็นคู่ 6 ออกเมนเต็ด`);
      L.push(`นอกจากโทนิก ${show(ki.tonic)} แล้ว ${kind === 'It' ? 'ไม่มีโน้ตอื่น จึงเป็นแบบอิตาเลียน' : kind === 'Fr' ? `มี ${show(t[2])} จึงเป็นแบบฝรั่งเศส` : `มี ${show(t[2])} จึงเป็นแบบเยอรมัน`}`);
    } else {
      const bor = ch.tones.filter((p) => scaleOf(key).indexOf(p) < 0);
      L.push(`คอร์ดนี้มีโน้ต ${tonesText(ch.tones)} ซึ่งมี ${bor.map(show).join(' และ ')} ที่ลดลงครึ่งเสียงจากคีย์ ${keyName(key)} เป็นโน้ตที่ยืมมาจาก ${show(ki.tonic)} minor`);
    }
    L.push(`คอร์ดที่มีเครื่องหมาย ? จึงเป็น ${rnT(rn)}`);
    return L;
  }
  const AN12 = { name: 'hAnalyze12', tag: TAG.chrom,
    vocab: { major: ['N6', 'It+6', 'Fr+6', 'Ger+6', 'iv', 'bVI', 'ii6', 'IV'], minor: ['N6', 'It+6', 'Fr+6', 'Ger+6', 'iv', 'VI', 'ii°6', 'iv6'] },
    pool: { major: ['I N6 V7 I', 'I It+6 V I', 'I Fr+6 V I', 'I Ger+6 I64 V7 I', 'I iv V I', 'I bVI V I'], minor: ['i N6 V7 i', 'i It+6 V i', 'i Fr+6 V i', 'i Ger+6 i64 V7 i'] },
    explain: chromLines, keys: (md) => (md === 'major' ? MAJ.filter((k) => k !== 'Ab') : MIN) };
  AN12.hide = (rns, key) => rns.findIndex((r) => isChrom(r, key));
  AN12.fallback = anFallback(AN12, { major: ['I N6 V7 I'], minor: ['i N6 V7 i'] });
  G.hAnalyze12 = Q.analyze(AN12);

  const AUG = ['It+6', 'Fr+6', 'Ger+6'];
  /** บทที่ 12 ไม่ใช้ A♭ major เพราะ N⁶ และ ♭VI ต้องใช้ดับเบิลแฟลต (B𝄫 F♭) */
  const chromKey = () => (chance(0.6) ? pick(MAJ.filter((k) => k !== 'Ab')) : pick(MIN));
  G.hAug6Spell = () => until(() => {
    const key = chromKey(), minor = isMinor(key), rn = pick(AUG.concat(['N6'])), ch = H.chord(key, rn), ki = H.keyInfo(key);
    let right, wr, lines;
    if (rn === 'N6') {
      right = tonesText(fromBass(ch));
      const ii6 = fromBass(H.chord(key, minor ? 'ii°6' : 'ii6')), iv = H.chord(key, 'iv').tones;
      wr = [ii6, iv, ch.tones].map(tonesText);
      lines = [`N⁶ คือทรัยแอดเมเจอร์บนขั้นที่ 2 ที่ลดลงครึ่งเสียง (${show(ch.root)}) มีโน้ต ${tonesText(ch.tones)}`, `ใช้ในรูปพลิกกลับครั้งที่ 1 จึงมีขั้นที่ 4 (${show(ki.scale[3])}) อยู่ในเบส`, `นับจากเบสขึ้นไปจึงได้ ${right}`];
    } else {
      const t = ch.tones, s4 = t[t.length - 1], b5 = pcUp(s4, 1, 0);
      right = tonesText(t);
      wr = AUG.filter((x) => x !== rn).map((x) => tonesText(H.chord(key, x).tones)).concat([tonesText(t.slice(0, -1).concat([b5]))]);
      const kind = rn.slice(0, -2);
      lines = [`คอร์ดออกเมนเต็ดซิกซ์มีขั้นที่ 6 ${minor ? 'ของคีย์ไมเนอร์' : 'ที่ลดลงครึ่งเสียง'} (${show(t[0])}) อยู่ในเบส มีโทนิก (${show(t[1])}) และขั้นที่ 4 ที่ยกขึ้น (${show(s4)})`,
        kind === 'It' ? 'แบบอิตาเลียนมีเพียงสามโน้ตนี้' : kind === 'Fr' ? `แบบฝรั่งเศสเพิ่มขั้นที่ 2 (${show(t[2])})` : `แบบเยอรมันเพิ่มขั้นที่ 3 ${minor ? 'ของคีย์ไมเนอร์' : 'ที่ลดลงครึ่งเสียง'} (${show(t[2])})`,
        `${show(s4)} ต้องสะกดบนตัวอักษรของขั้นที่ 4 จึงห่างจากเบสเป็นคู่ 6 ออกเมนเต็ด ถ้าเขียนเป็น ${show(b5)} จะกลายเป็นคู่ 7 ไมเนอร์`, `นับจากเบสขึ้นไปจึงได้ ${right}`];
    }
    return { tag: TAG.chrom, q: `${rnT(rn)} ในคีย์ ${keyName(key)} มีโน้ตอะไรบ้าง นับจากเบสขึ้นไป`, c: choices(right, wr), ex: { th: lines.join('\n') } };
  }, () => ({ tag: TAG.chrom, q: 'N⁶ ในคีย์ C major มีโน้ตอะไรบ้าง นับจากเบสขึ้นไป', c: ['F A♭ D♭', 'F A D', 'F A♭ C', 'D♭ F A♭'], ex: { th: 'N⁶ คือทรัยแอดเมเจอร์บนขั้นที่ 2 ที่ลดลงครึ่งเสียง (D♭) มีโน้ต D♭ F A♭\nใช้ในรูปพลิกกลับครั้งที่ 1 จึงมีขั้นที่ 4 (F) อยู่ในเบส\nนับจากเบสขึ้นไปจึงได้ F A♭ D♭' } }), 'hAug6Spell');

  G.hAug6Resolve = () => until(() => {
    const key = chromKey(), rn = pick(AUG), ch = H.chord(key, rn), t = ch.tones, b6 = show(t[0]), s4 = show(t[t.length - 1]), five = show(H.keyInfo(key).scale[4]);
    const right = `${b6} ลงครึ่งเสียงและ ${s4} ขึ้นครึ่งเสียง ไปพบกันที่ ${five} ห่างกันเป็นออกเทฟ`;
    return {
      tag: TAG.chrom, q: `ในคอร์ดออกเมนเต็ดซิกซ์แบบ${AUG_TH[rn.slice(0, -2)]} (${rnT(rn)}) ของคีย์ ${keyName(key)} โน้ต ${b6} ในแนวเบสกับโน้ต ${s4} ในแนวบนคลี่คลายอย่างไร`,
      c: [right, `${b6} ขึ้นครึ่งเสียงและ ${s4} ลงครึ่งเสียง`, 'ทั้งสองโน้ตลงทีละขั้นไปด้วยกัน', 'ทั้งสองโน้ตอยู่กับที่ ให้แนวอื่นเป็นฝ่ายขยับ'],
      ex: { th: [`ขั้นที่ 5 ของคีย์คือ ${five} โน้ต ${b6} อยู่สูงกว่า ${five} ครึ่งเสียง ส่วน ${s4} อยู่ต่ำกว่า ${five} ครึ่งเสียง`, `สองโน้ตนี้ห่างกันเป็นคู่ 6 ออกเมนเต็ด จึงขยายออกไปหา ${five} ทั้งคู่ เบสลงและแนวบนขึ้น`, `จึงตอบว่า ${right}`].join('\n') },
    };
  }, () => ({ tag: TAG.chrom, q: 'ในคอร์ดออกเมนเต็ดซิกซ์แบบเยอรมัน (Ger⁺⁶) ของคีย์ C major โน้ต A♭ ในแนวเบสกับโน้ต F♯ ในแนวบนคลี่คลายอย่างไร', c: ['A♭ ลงครึ่งเสียงและ F♯ ขึ้นครึ่งเสียง ไปพบกันที่ G ห่างกันเป็นออกเทฟ', 'A♭ ขึ้นครึ่งเสียงและ F♯ ลงครึ่งเสียง', 'ทั้งสองโน้ตลงทีละขั้นไปด้วยกัน', 'ทั้งสองโน้ตอยู่กับที่ ให้แนวอื่นเป็นฝ่ายขยับ'], ex: { th: 'ขั้นที่ 5 ของคีย์คือ G โน้ต A♭ อยู่สูงกว่า G ครึ่งเสียง ส่วน F♯ อยู่ต่ำกว่า G ครึ่งเสียง\nจึงตอบว่า A♭ ลงครึ่งเสียงและ F♯ ขึ้นครึ่งเสียง ไปพบกันที่ G ห่างกันเป็นออกเทฟ' } }), 'hAug6Resolve');

  const BOR_KEYS = ['C', 'G', 'D', 'A', 'E', 'F', 'Bb', 'Eb', 'B'];
  G.hBorrowed = () => until(() => {
    const key = pick(BOR_KEYS), ki = H.keyInfo(key), rn = pick(['iv', 'bVI', 'ii°']), ch = H.chord(key, rn);
    const lab = (r) => `${chordName(H.chord(key, r))} (${rnT(r)})`;
    const low = [3, 6, 7].map((d) => pcUp(ki.scale[d - 1], 0, -1));
    const bor = ch.tones.filter((p) => low.indexOf(p) >= 0);
    if (!bor.length) throw new Error('no borrowed note');
    return {
      tag: TAG.chrom, q: `ในคีย์ ${keyName(key)} คอร์ดใดเป็นคอร์ดยืมจากคีย์ไมเนอร์คู่ขนาน (${show(ki.tonic)} minor)`,
      c: choices(lab(rn), shuffle(['IV', 'ii', 'vi', 'iii']).map(lab)),
      ex: { th: [`คีย์ ${show(ki.tonic)} minor ต่างจาก ${keyName(key)} ตรงที่ขั้นที่ 3 ขั้นที่ 6 และขั้นที่ 7 ต่ำลงครึ่งเสียง คือ ${low.map(show).join(' ')}`,
        `${chordName(ch)} มีโน้ต ${tonesText(ch.tones)} ซึ่งมี ${bor.map(show).join(' และ ')} ที่ยืมมาจาก ${show(ki.tonic)} minor`, `คอร์ดอื่นในตัวเลือกใช้โน้ตของ ${keyName(key)} ทั้งหมด`, `จึงตอบว่า ${lab(rn)}`].join('\n') },
    };
  }, () => ({ tag: TAG.chrom, q: 'ในคีย์ C major คอร์ดใดเป็นคอร์ดยืมจากคีย์ไมเนอร์คู่ขนาน (C minor)', c: ['F minor (iv)', 'F major (IV)', 'D minor (ii)', 'A minor (vi)'], ex: { th: 'คีย์ C minor ต่างจาก C major ตรงที่ขั้นที่ 3 ขั้นที่ 6 และขั้นที่ 7 ต่ำลงครึ่งเสียง คือ E♭ A♭ B♭\nF minor มีโน้ต F A♭ C ซึ่งมี A♭ ที่ยืมมาจาก C minor\nจึงตอบว่า F minor (iv)' } }), 'hBorrowed');

  G.hChromFacts = () => {
    const key = chromKey(), ki = H.keyInfo(key), it = H.chord(key, 'It+6').tones, fr = H.chord(key, 'Fr+6').tones, ger = H.chord(key, 'Ger+6').tones, n6 = H.chord(key, 'N6');
    const b6 = show(it[0]), one = show(it[1]), s4 = show(it[2]), two = show(fr[2]), b3 = show(ger[2]), b2 = show(n6.root), four = show(ki.scale[3]), five = show(ki.scale[4]), seven = show(ki.lt);
    const K = keyName(key), item = Math.floor(Math.random() * 6);
    let q, c, th;
    if (item === 0) { q = 'N⁶ และคอร์ดออกเมนเต็ดซิกซ์ทำหน้าที่ใดในวลีเพลง'; c = ['พรีโดมิแนนต์ มักไปหา V', 'โทนิก ใช้จบวลี', 'โดมิแนนต์ มักไปหา I', 'ใช้แทน vi ในดีเซปทีฟเคเดนซ์'];
      th = ['N⁶ และคอร์ดออกเมนเต็ดซิกซ์อยู่ในกลุ่มพรีโดมิแนนต์ เช่นเดียวกับ ii และ IV', 'คอร์ดเหล่านี้มีโน้ตที่ดึงเข้าหาโดมิแนนต์ จึงมักไปหา V หรือผ่าน I⁶₄ ก่อนเข้า V']; }
    else if (item === 1) { q = 'ทำไม Ger⁺⁶ จึงมักผ่าน I⁶₄ ก่อนเข้า V แทนที่จะไป V ทันที'; c = ['เพื่อเลี่ยงคู่ 5 ขนานระหว่างแนวเบสกับแนวที่ร้องขั้นที่ 3 ลดเสียง', 'เพราะ Ger⁺⁶ ไม่มีโน้ตที่ต้องคลี่คลาย', 'เพราะแนวเบสต้องกระโดดคู่ 4', 'เพื่อให้ซ้ำโน้ตรากได้'];
      th = ['ใน Ger⁺⁶ ขั้นที่ 3 ลดเสียงอยู่สูงกว่าเบสเป็นคู่ 5 เพอร์เฟกต์ ถ้าไป V ทันที ทั้งสองแนวจะลงพร้อมกันเป็นคู่ 5 ขนาน', 'ถ้าผ่าน I⁶₄ ก่อน เบสจะลงไปถึงขั้นที่ 5 ขณะที่แนวนั้นยังอยู่บนโน้ตของ I⁶₄ แล้วจึงลงเมื่อเข้า V สองแนวจึงไม่ได้ลงพร้อมกัน นี่คือการใช้ I⁶₄ เพื่อเลี่ยงคู่ 5 ขนาน']; }
    else if (item === 2) { q = `ในคีย์ ${K} คอร์ดออกเมนเต็ดซิกซ์ทั้งสามชนิดมีโน้ตใดเหมือนกัน`; c = [`${b6} ${one} และ ${s4}`, `${b6} ${b3} และ ${s4}`, `${b2} ${four} และ ${b6}`, `${five} ${seven} และ ${two}`];
      th = [`คอร์ดออกเมนเต็ดซิกซ์ทุกชนิดมีขั้นที่ 6 ${isMinor(key) ? 'ของคีย์ไมเนอร์' : 'ลดเสียง'} (${b6}) ในเบส โทนิก (${one}) และขั้นที่ 4 ยกเสียง (${s4})`, `แบบอิตาเลียนมีเพียงสามโน้ตนี้ แบบฝรั่งเศสเพิ่ม ${two} และแบบเยอรมันเพิ่ม ${b3}`]; }
    else if (item === 3) { q = `ในคีย์ ${K} คอร์ด N⁶ ใช้ในรูปใด และมีโน้ตใดอยู่ในเบส`; c = [`พลิกกลับครั้งที่ 1 มี ${four} อยู่ในเบส`, `รูปพื้นต้น มี ${b2} อยู่ในเบส`, `พลิกกลับครั้งที่ 2 มี ${b6} อยู่ในเบส`, `รูปพื้นต้น มี ${one} อยู่ในเบส`];
      th = [`N⁶ คือทรัยแอดเมเจอร์บนขั้นที่ 2 ที่ลดลงครึ่งเสียง (${b2}) ซึ่งนิยมใช้ในรูปพลิกกลับครั้งที่ 1`, `เบสจึงเป็นขั้นที่ 4 (${four}) เหมือนเบสของคอร์ดพรีโดมิแนนต์อย่าง ii⁶ และ iv`]; }
    else if (item === 4) { const fr1 = chance(0.5); q = `ในคีย์ ${K} คอร์ด ${fr1 ? 'Fr⁺⁶' : 'Ger⁺⁶'} ต่างจาก It⁺⁶ ตรงที่เพิ่มโน้ตใด`; c = fr1 ? [two, b3, five, seven] : [b3, two, five, seven];
      th = [`It⁺⁶ มีสามโน้ตคือ ${b6} ${one} และ ${s4}`, fr1 ? `Fr⁺⁶ เพิ่มขั้นที่ 2 คือ ${two} ส่วน Ger⁺⁶ เพิ่ม ${b3}` : `Ger⁺⁶ เพิ่มขั้นที่ 3 ${isMinor(key) ? 'ของคีย์ไมเนอร์' : 'ลดเสียง'} คือ ${b3} ส่วน Fr⁺⁶ เพิ่ม ${two}`]; }
    else { q = 'เพลงคีย์ไมเนอร์ที่เปลี่ยนคอร์ดสุดท้ายเป็นคอร์ดเมเจอร์ เรียกโน้ตตัวที่ 3 ที่ยกขึ้นนั้นว่าอะไร'; c = ['Picardy third', 'Neapolitan sixth', 'leading note', 'pedal point'];
      const mk = pick(MIN), mt = H.keyInfo(mk).tonic, maj3 = pcUp(mt, 2, 4);
      th = ['Picardy third คือการยกโน้ตตัวที่ 3 ของคอร์ดโทนิกสุดท้ายในเพลงคีย์ไมเนอร์ให้กลายเป็นคอร์ดเมเจอร์', `เช่นเพลงใน ${keyName(mk)} ที่จบด้วยคอร์ด ${show(mt)} major ซึ่งมี ${show(maj3)} แทน ${show(H.keyInfo(mk).scale[2])}`]; }
    return { tag: TAG.chrom, q, c, ex: { th: th.join('\n') } };
  };
})();
