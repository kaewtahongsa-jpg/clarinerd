/* =========================================================
   gen-harmony1.js — โจทย์สุ่มของวิชา Harmony: เสียงประสาน 4 แนว บทที่ 1–6 (28 ธ.ค. 2569)
   ส่วนที่ 1  Harmony.Q: ตัวช่วยที่ใช้ร่วมกับ gen-harmony2.js (คีย์ ชื่อคอร์ด ภาพโน้ต การสุ่มซ้ำ ตัวเลือก)
   ส่วนที่ 2  ตัวสร้างโจทย์ 34 ตัวของบทที่ 1–6 และ Q.analyze(variant) สำหรับโจทย์วิเคราะห์เลขโรมัน
   ทุกคำตอบที่ถูกคำนวณจาก window.Harmony (js/harmony.js) ไม่พิมพ์เอง
   ห้ามใช้ regex lookbehind, Array.prototype.at, structuredClone (Safari ก่อน 16.4)
   ========================================================= */
(() => {
  const M = Music, H = window.Harmony;
  if (!H) return;
  const G = M.GEN;
  const show = H.show, VT = H.VOICE_TH, rnT = H.rnText;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = b[i]; b[i] = b[j]; b[j] = t; } return b; };
  const chance = (p) => Math.random() < p;

  /* =========================================================
     1) Harmony.Q
     ========================================================= */
  const TAG = { rev: 'ทรัยแอดและคอร์ดในคีย์', rn: 'เลขโรมันและการพลิกกลับ', fb: 'ตัวเลขกำกับเบส', voic: 'การวางคอร์ด 4 แนว', vl: 'การเดินแนวเสียง', cad: 'เคเดนซ์', prog: 'หน้าที่ของคอร์ดและทางเดินคอร์ด', nct: 'โน้ตนอกคอร์ด', six4: 'คอร์ด 6/4', sev: 'คอร์ดเซเวนท์', sec: 'Secondary dominant', mod: 'การเปลี่ยนกุญแจเสียง', chrom: 'คอร์ดโครมาติก' };
  const MAJ = ['C', 'G', 'D', 'A', 'E', 'F', 'Bb', 'Eb', 'Ab'], MAJ_EASY = ['C', 'G', 'D', 'F', 'Bb'], MIN = ['Am', 'Em', 'Bm', 'Dm', 'Gm', 'Cm'];
  const TABLE = { major: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], minor: ['i', 'ii°', 'III', 'iv', 'V', 'VI', 'vii°'] };
  const LET = ['C', 'D', 'E', 'F', 'G', 'A', 'B'], NAT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const ACCV = { '': 0, '#': 1, '##': 2, b: -1, bb: -2 }, ACCS = { '-2': 'bb', '-1': 'b', '0': '', '1': '#', '2': '##' };
  const mod12 = (x) => ((x % 12) + 12) % 12;
  const isMinor = (key) => /m$/.test(key);
  const mode = (key) => (isMinor(key) ? 'minor' : 'major');
  const anyKey = () => (chance(0.6) ? pick(MAJ) : pick(MIN));
  const keyName = (key) => H.keyInfo(key).th;
  const QN = { maj: 'major', min: 'minor', dim: 'diminished', aug: 'augmented', dom7: 'dominant seventh', maj7: 'major seventh', min7: 'minor seventh', hdim7: 'half-diminished seventh', dim7: 'diminished seventh' };
  const chordName = (ch) => (QN[ch.quality] ? show(ch.root) + ' ' + QN[ch.quality] : rnT(ch.rn));
  const TQ = { maj: 'เมเจอร์', min: 'ไมเนอร์', dim: 'ดิมินิชท์', aug: 'ออกเมนเต็ด' };
  const IQ = { P: 'เพอร์เฟกต์', M: 'เมเจอร์', m: 'ไมเนอร์', A: 'ออกเมนเต็ด', d: 'ดิมินิชท์' };
  const POS = ['รูปพื้นต้น', 'พลิกกลับครั้งที่ 1', 'พลิกกลับครั้งที่ 2', 'พลิกกลับครั้งที่ 3'];
  const posTh = (ch) => POS[ch.inv] || POS[0];
  const semis = (p) => { const m = /^([A-G])(##|#|bb|b)?/.exec(p); return mod12(NAT[m[1]] + ACCV[m[2] || '']); };
  const pcOf = (note) => H.pc(note);
  /** pc ที่อยู่สูงกว่า root ตามจำนวนตัวอักษรและครึ่งเสียง (null ถ้าต้องใช้เครื่องหมายเกินสองชั้น) */
  const pcUp = (root, steps, st) => {
    const L = LET[(LET.indexOf(root.charAt(0)) + steps + 70) % 7];
    let a = mod12(semis(root) + st - NAT[L]); if (a > 6) a -= 12;
    return Math.abs(a) > 2 ? null : L + ACCS[a];
  };
  const soundSet = (tones) => tones.map(semis).filter((x, i, a) => a.indexOf(x) === i).sort((x, y) => x - y).join(',');
  const chordOf = (key, rn) => (typeof rn === 'string' ? H.chord(key, rn) : rn);
  /** เสียงเดียวกันทั้งชุดโน้ตและโน้ตเบส */
  const sameSound = (a, b) => soundSet(a.tones) === soundSet(b.tones) && semis(a.bass) === semis(b.bass);
  const sameSet = (a, b) => soundSet(a.tones) === soundSet(b.tones);
  const memberTh0 = (ch, p) => (p === ch.root ? 'โน้ตราก' : p === ch.third ? 'โน้ตตัวที่ 3' : p === ch.fifth ? 'โน้ตตัวที่ 5' : p === ch.seventh ? 'โน้ตตัวที่ 7' : 'โน้ตในคอร์ด');
  const memberTh = (ch, p) => memberTh0(ch, p) + (/\d$/.test(memberTh0(ch, p)) ? ' ' : '');
  const voiceTh = (x) => VT[x];
  const tonesText = (tones) => tones.map(show).join(' ');
  const mapNotes = (notes) => notes.map(show).join(' ');
  /** ขั้นของบันไดเสียง 1–7 ของ pc (ขั้นที่ 7 ที่ยกขึ้นในคีย์ไมเนอร์นับเป็น 7) */
  const degreeOf = (key, p) => { const ki = H.keyInfo(key); const i = ki.scale.indexOf(p); if (i >= 0) return i + 1; if (p === ki.lt) return 7; const j = ki.scale.map((x) => x.charAt(0)).indexOf(p.charAt(0)); return j + 1; };
  const DEG_TH = ['โทนิก', 'ซูเปอร์โทนิก', 'มีเดียนต์', 'ซับโดมิแนนต์', 'โดมิแนนต์', 'ซับมีเดียนต์', 'ลีดดิงโน้ต'];
  const degreeName = (d) => DEG_TH[d - 1];
  const FB = {};
  /** ลองสร้างโจทย์ไม่เกิน 60 ครั้ง ไม่ได้ก็ใช้กรณีสำรองที่ปลอดภัย (FB นับจำนวนครั้งที่ใช้กรณีสำรอง) */
  function until(make, fallback, name) {
    for (let i = 0; i < 60; i++) { try { const q = make(); if (q) return q; } catch (e) { /* ลองใหม่ */ } }
    if (name) FB[name] = (FB[name] || 0) + 1;
    return fallback();
  }
  /** ตัวเลือก: ตัดตัวซ้ำ ตัดตัวที่เท่ากับคำตอบ เก็บตัวผิด need ตัว ถ้าไม่พอให้ throw เพื่อสุ่มใหม่ */
  function choices(correct, wrongs, need) {
    need = need === undefined ? 3 : need;
    const out = [];
    wrongs.forEach((w) => { if (w && w !== correct && out.indexOf(w) < 0) out.push(w); });
    if (out.length < need) throw new Error('choices: not enough wrong answers');
    return [correct].concat(out.slice(0, need));
  }
  const upFrom = (prev, p) => { let o = +/-?\d+$/.exec(prev)[0]; let n = p + o; if (H.dia(n) <= H.dia(prev)) n = p + (o + 1); return n; };
  /** โน้ตของคอร์ดซ้อนชิดขึ้นไปจากเบส (inv = รูปพลิกกลับ) */
  function closeTriad(ch, octave, inv) {
    inv = inv === undefined ? 0 : inv;
    const t = ch.tones, order = t.slice(inv).concat(t.slice(0, inv));
    const out = [order[0] + octave];
    for (let i = 1; i < order.length; i++) out.push(upFrom(out[i - 1], order[i]));
    return out;
  }
  /** ภาพบรรทัดเดียวแบบเดิม: groups = [[โน้ต…], …] วาดเป็นคอร์ดตัวกลม */
  function single(key, clef, groups) {
    const accs = H.accsFor(key || 'C', groups);
    const n = { clef: clef || 'treble', notes: groups.map((g, i) => ({ keys: g, dur: 'w', accs: accs[i] })) };
    if (key && key !== 'C' && key !== 'Am') n.key = key;
    else if (key === 'Am') n.key = 'Am';
    return n;
  }
  /** ภาพบรรทัดคู่จากรายการวางคอร์ด o = { rn, hide, dur, final, keyLabel, each(i, slot) } */
  function grandOf(key, chords, o) {
    o = o || {};
    const n = chords.length;
    const dur = o.dur || (n === 1 ? 'w' : n > 5 ? 'q' : 'h');
    const slots = chords.map((c, i) => {
      const s = { s: c.s, a: c.a, t: c.t, b: c.b, dur };
      ['hl', 'hlc', 'top', 'fig', 'dots'].forEach((k) => { if (c[k] !== undefined) s[k] = c[k]; });
      if (o.rn && c.rn) s.rn = i === o.hide ? '?' : c.rn;
      if (o.each) o.each(i, s, c);
      return s;
    });
    const fin = o.final === undefined ? n > 1 : o.final;
    if (fin) slots.push({ bar: 'final' });
    return { grand: true, key, chords: slots, keyLabel: o.keyLabel !== undefined ? o.keyLabel : !!o.rn };
  }
  /** แต่งเสียงประสานแบบสุ่ม คืนผลที่ไม่มีปัญหาใดเลยตาม H.check (หรือ null) */
  function prog(key, rns, opts) {
    opts = opts || {};
    let r = null;
    try { r = H.realize(key, rns, Object.assign({ rand: 1 }, opts)); } catch (e) { return null; }
    if (!r) return null;
    if (!opts.allowWarn && H.check(r).length) return null;
    return r;
  }
  const oneProblem = (list, types) => list.filter((e) => e.problems.length === 1 && types.indexOf(e.problems[0].type) >= 0);
  const clean = (list) => list.filter((e) => !e.problems.length);
  /** ภาพเฉลย: สองคอร์ด แนวที่ระบุเป็นสีและมีเส้นโยง */
  function hlPicture(key, c1, c2, voices, color, extra) {
    const p = grandOf(key, [c1, c2], Object.assign({ rn: true }, extra || {}));
    [0, 1].forEach((i) => { p.chords[i].hl = voices.slice(); p.chords[i].hlc = color || 'red'; });
    p.lines = voices.map((x) => [0, x, 1, x, color || 'red']);
    return p;
  }
  const v4 = (v) => ({ s: v.s, a: v.a, t: v.t, b: v.b });
  const voicesLine = (v) => `โซปราโน ${show(v.s)} อัลโต ${show(v.a)} เทเนอร์ ${show(v.t)} เบส ${show(v.b)}`;
  const uniqPcs = (v) => ['b', 't', 'a', 's'].map((x) => pcOf(v[x])).filter((p, i, a) => a.indexOf(p) === i);
  const scaleText = (key) => H.keyInfo(key).scale.map(show).join(' ');
  const sp = (x) => (/[A-Za-z0-9°]$/.test(x) ? ' ' : '');
  const ans = (x) => (/^[A-Za-z0-9]/.test(x) ? ' ' + x : x);

  const Q = H.Q = {
    TAG, MAJ, MAJ_EASY, MIN, TABLE, TQ, IQ, POS, QN, FB, DEG_TH,
    isMinor, mode, anyKey, keyName, chordName, pick, shuffle, chance, until, choices, closeTriad, single, grandOf, sameSound, sameSet,
    soundSet, semis, pcUp, prog, oneProblem, clean, hlPicture, mapNotes, tonesText, degreeOf, degreeName, voiceTh, memberTh, posTh,
    voicesLine, uniqPcs, scaleText, chordOf, v4,
  };

  /* =========================================================
     บทที่ 1 ทบทวนขั้นคู่ ทรัยแอด และคอร์ดในคีย์
     ========================================================= */
  const ROOTS = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'Bb', 'Eb', 'Ab', 'Db', 'F#', 'C#'];
  const TRI_Q = { maj: 'major', min: 'minor', dim: 'dim', aug: 'aug' };
  const ODD = /^(E#|B#|Cb|Fb)/;
  const triadNotes = (root, oct, q) => { const t = M.triad(root + oct, TRI_Q[q]); return t && !t.some((n) => /##|bb/.test(n) || ODD.test(n)) ? t : null; };
  const QUAL_C = { maj: 'เมเจอร์ (major)', min: 'ไมเนอร์ (minor)', dim: 'ดิมินิชท์ (diminished)', aug: 'ออกเมนเต็ด (augmented)' };
  const ivLine = (a, b, num) => { const iv = H.interval(a, b); return `จาก ${show(H.pc(a))} ถึง ${show(H.pc(b))} เป็นคู่ ${num} ${IQ[iv.quality]} (${iv.semis} ครึ่งเสียง)`; };
  const ivQ = (a, b) => IQ[H.interval(a, b).quality];

  G.hTriadQuality = () => until(() => {
    const q = pick(['maj', 'min', 'dim', 'aug']), clef = chance(0.5) ? 'treble' : 'bass';
    const t = triadNotes(pick(ROOTS), clef === 'treble' ? 4 : 3, q);
    if (!t) return null;
    const [R, T, F] = t.map(H.pc).map(show);
    return {
      tag: TAG.rev, q: 'ทรัยแอดนี้เป็นชนิดใด',
      c: [QUAL_C[q]].concat(['maj', 'min', 'dim', 'aug'].filter((x) => x !== q).map((x) => QUAL_C[x])),
      ex: { th: [`โน้ตรากคือ ${R} โน้ตทั้งสามคือ ${R} ${T} ${F}`, ivLine(t[0], t[1], 3), ivLine(t[0], t[2], 5), `คู่ 3 ${ivQ(t[0], t[1])} กับคู่ 5 ${ivQ(t[0], t[2])} คือทรัยแอด${TQ[q]}`].join('\n'),
        tip: 'เมเจอร์ = คู่ 3 เมเจอร์ + คู่ 5 เพอร์เฟกต์ ไมเนอร์ = คู่ 3 ไมเนอร์ + คู่ 5 เพอร์เฟกต์ ดิมินิชท์ = คู่ 3 ไมเนอร์ + คู่ 5 ดิมินิชท์ ออกเมนเต็ด = คู่ 3 เมเจอร์ + คู่ 5 ออกเมนเต็ด' },
      notation: single(null, clef, [t]),
    };
  }, () => ({ tag: TAG.rev, q: 'ทรัยแอดนี้เป็นชนิดใด', c: [QUAL_C.maj, QUAL_C.min, QUAL_C.dim, QUAL_C.aug],
    ex: { th: 'โน้ตรากคือ C โน้ตทั้งสามคือ C E G\nจาก C ถึง E เป็นคู่ 3 เมเจอร์ (4 ครึ่งเสียง)\nจาก C ถึง G เป็นคู่ 5 เพอร์เฟกต์ (7 ครึ่งเสียง)\nคู่ 3 เมเจอร์ กับคู่ 5 เพอร์เฟกต์ คือทรัยแอดเมเจอร์' },
    notation: single(null, 'treble', [['C4', 'E4', 'G4']]) }), 'hTriadQuality');

  const CONS = {
    perf: 'เสียงกลมกลืนสมบูรณ์ (คู่ 1 คู่ 5 และคู่ 8 เพอร์เฟกต์)',
    imp: 'เสียงกลมกลืนไม่สมบูรณ์ (คู่ 3 และคู่ 6)',
    dis: 'เสียงไม่กลมกลืน (คู่ 2 คู่ 7 และคู่ออกเมนเต็ดหรือดิมินิชท์)',
    p4: 'คู่ 4 เพอร์เฟกต์ ซึ่งกลมกลืนระหว่างแนวบน แต่ถือว่าไม่กลมกลืนเมื่ออยู่เหนือเบส',
  };
  const CONS_WHY = {
    perf: ['คู่ 5 และคู่ 8 เพอร์เฟกต์ฟังกลวงและนิ่งที่สุด จัดเป็นเสียงกลมกลืนสมบูรณ์', 'กฎห้ามคู่ 5 ขนานและคู่ 8 ขนานพูดถึงขั้นคู่กลุ่มนี้ เพราะถ้าสองแนวเดินขนานกันด้วยขั้นคู่นี้ จะฟังกลืนเป็นเสียงเดียว'],
    imp: ['คู่ 3 และคู่ 6 ฟังอิ่มและนุ่ม จัดเป็นเสียงกลมกลืนไม่สมบูรณ์', 'ขั้นคู่กลุ่มนี้เดินขนานกันได้ ไม่ผิดกฎการเดินแนวเสียง'],
    dis: ['คู่ 2 คู่ 7 และคู่ที่เป็นออกเมนเต็ดหรือดิมินิชท์ฟังตึงและขัดหู จัดเป็นเสียงไม่กลมกลืน', 'เสียงไม่กลมกลืนต้องคลี่คลายไปหาเสียงกลมกลืนเสมอ'],
    p4: ['คู่ 4 เพอร์เฟกต์ระหว่างแนวบนสองแนวฟังกลมกลืน', 'แต่ถ้าคู่ 4 อยู่เหนือแนวเบส จะถือว่าไม่กลมกลืน คอร์ดพลิกกลับครั้งที่ 2 จึงต้องใช้อย่างระวัง'],
  };
  const IVS = [['m', 2], ['M', 2], ['m', 3], ['M', 3], ['A', 4], ['d', 5], ['P', 5], ['m', 6], ['M', 6], ['m', 7], ['M', 7], ['P', 8]];
  G.hConsonance = () => until(() => {
    const lo = pick(['C4', 'D4', 'E4', 'F4', 'G4', 'A4']);
    const iv = chance(1 / 8) ? ['P', 4] : pick(IVS);
    const hi = M.addInterval(lo, iv[0], iv[1]);
    if (!hi || ODD.test(hi)) return null;
    const grp = iv[0] === 'P' && iv[1] === 4 ? 'p4' : (iv[0] === 'P' ? 'perf' : (iv[0] === 'A' || iv[0] === 'd' || iv[1] === 2 || iv[1] === 7) ? 'dis' : 'imp');
    const order = ['perf', 'imp', 'dis', 'p4'];
    return {
      tag: TAG.rev, q: 'ขั้นคู่นี้อยู่ในกลุ่มใด',
      c: [CONS[grp]].concat(order.filter((x) => x !== grp).map((x) => CONS[x])),
      ex: { th: [`${show(lo)} ถึง ${show(hi)} เป็นคู่ ${iv[1]} ${IQ[iv[0]]}`].concat(CONS_WHY[grp]).concat([`ข้อนี้จึงอยู่ในกลุ่ม${CONS[grp]}`]).join('\n') },
      notation: single(null, 'treble', [[lo, hi]]),
    };
  }, () => ({ tag: TAG.rev, q: 'ขั้นคู่นี้อยู่ในกลุ่มใด', c: [CONS.imp, CONS.perf, CONS.dis, CONS.p4], ex: { th: 'C4 ถึง E4 เป็นคู่ 3 เมเจอร์\n' + CONS_WHY.imp.join('\n') + '\nข้อนี้จึงอยู่ในกลุ่ม' + CONS.imp }, notation: single(null, 'treble', [['C4', 'E4']]) }), 'hConsonance');

  /** ทรัยแอดบนขั้นของคีย์ที่ได้จากบันไดเสียง (ตามเครื่องหมายประจำกุญแจ ไม่ยกขั้นที่ 7) */
  const naturalTriad = (key, d) => { const s = H.keyInfo(key).scale; return [s[(d - 1) % 7], s[(d + 1) % 7], s[(d + 3) % 7]]; };
  const caseTh = (q) => (q === 'maj' ? 'ตัวพิมพ์ใหญ่' : q === 'min' ? 'ตัวพิมพ์เล็ก' : q === 'dim' ? 'ตัวพิมพ์เล็กตามด้วยเครื่องหมาย °' : 'ตัวพิมพ์ใหญ่ตามด้วยเครื่องหมาย +');
  const raisedLine = (key, ch) => { const ki = H.keyInfo(key); return isMinor(key) && ch.tones.indexOf(ki.lt) >= 0 ? `คีย์ไมเนอร์ยกขั้นที่ 7 ขึ้นครึ่งเสียงเป็น ${show(ki.lt)} เมื่อสร้างคอร์ด V และ vii°` : ''; };
  const TIP_TABLE = { major: 'คีย์เมเจอร์เรียง I ii iii IV V vi vii° เหมือนกันทุกคีย์', minor: 'คีย์ไมเนอร์เรียง i ii° III iv V VI vii°' };
  function diatonicPic(key, ch) { return single(key, 'treble', [closeTriad(ch, 4, 0)]); }

  G.hDiatonicQuality = () => until(() => {
    const key = anyKey(), d = 1 + Math.floor(Math.random() * 7), rn = TABLE[mode(key)][d - 1], ch = H.chord(key, rn);
    const up = rn.replace(/[°+]/g, '').toUpperCase(), lo = up.toLowerCase();
    const forms = [up, lo, lo + '°', up + '+'];
    const nts = closeTriad(ch, 4, 0);
    const lines = [`ขั้นที่ ${d} ของ ${keyName(key)} คือ ${show(ch.root)} ทรัยแอดบนขั้นนี้มีโน้ต ${tonesText(ch.tones)}`];
    const rl = raisedLine(key, ch); if (rl) lines.push(rl);
    lines.push(`${ivLine(nts[0], nts[1], 3)} และ${ivLine(nts[0], nts[2], 5)} จึงเป็นทรัยแอด${TQ[ch.quality]}`);
    lines.push(`ทรัยแอด${TQ[ch.quality]}เขียนด้วย${caseTh(ch.quality)} ข้อนี้จึงเป็น ${rnT(rn)}`);
    return {
      tag: TAG.rev, q: `ในคีย์ ${keyName(key)} ทรัยแอดที่สร้างบนขั้นที่ ${d} ของบันไดเสียง (${show(ch.root)}) เขียนเป็นเลขโรมันแบบใด`,
      c: choices(rnT(rn), shuffle(forms.filter((f) => f !== rn)).map(rnT)),
      ex: { th: lines.join('\n'), tip: TIP_TABLE[mode(key)] },
      notation: diatonicPic(key, ch),
    };
  }, () => ({ tag: TAG.rev, q: 'ในคีย์ C major ทรัยแอดที่สร้างบนขั้นที่ 2 ของบันไดเสียง (D) เขียนเป็นเลขโรมันแบบใด', c: ['ii', 'II', 'ii°', 'II+'],
    ex: { th: 'ขั้นที่ 2 ของ C major คือ D ทรัยแอดบนขั้นนี้มีโน้ต D F A\nจาก D ถึง F เป็นคู่ 3 ไมเนอร์ (3 ครึ่งเสียง) และจาก D ถึง A เป็นคู่ 5 เพอร์เฟกต์ (7 ครึ่งเสียง) จึงเป็นทรัยแอดไมเนอร์\nทรัยแอดไมเนอร์เขียนด้วยตัวพิมพ์เล็ก ข้อนี้จึงเป็น ii', tip: TIP_TABLE.major },
    notation: single('C', 'treble', [['D4', 'F4', 'A4']]) }), 'hDiatonicQuality');

  const otherQuality = (root, q) => (q === 'maj' ? [root, pcUp(root, 2, 3), pcUp(root, 4, 7)] : [root, pcUp(root, 2, 4), pcUp(root, 4, 7)]);
  G.hDiatonicSpell = () => until(() => {
    const key = anyKey(), d = 1 + Math.floor(Math.random() * 7), T = TABLE[mode(key)], rn = T[d - 1], ch = H.chord(key, rn);
    const right = tonesText(ch.tones), set = soundSet(ch.tones);
    const cands = [otherQuality(ch.root, ch.quality), ch.tones.map((p) => p.charAt(0)), H.chord(key, T[d % 7]).tones, H.chord(key, T[(d + 5) % 7]).tones];
    const wr = cands.filter((t) => t.every(Boolean) && soundSet(t) !== set).map(tonesText);
    const nat = naturalTriad(key, d), lines = [`บันไดเสียง ${keyName(key)}${isMinor(key) ? ' แบบเนเชอรัล' : ''} คือ ${scaleText(key)}`,
      `คอร์ด ${rnT(rn)} สร้างบนขั้นที่ ${d} คือ ${show(ch.root)}`, `ซ้อนคู่ 3 ขึ้นไปจาก ${show(ch.root)} ตามโน้ตในบันไดเสียงได้ ${tonesText(nat)}`];
    if (nat.join() !== ch.tones.join()) lines.push(`คีย์ไมเนอร์ยกขั้นที่ 7 ขึ้นครึ่งเสียงเป็น ${show(H.keyInfo(key).lt)} เมื่อสร้างคอร์ด V และ vii°`);
    lines.push(`คอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)} จึงมีโน้ต ${right}`);
    return { tag: TAG.rev, q: `คอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)} มีโน้ตอะไรบ้าง`, c: choices(right, wr), ex: { th: lines.join('\n') } };
  }, () => ({ tag: TAG.rev, q: 'คอร์ด IV ในคีย์ C major มีโน้ตอะไรบ้าง', c: ['F A C', 'F A♭ C', 'G B D', 'E G B'], ex: { th: 'บันไดเสียง C major คือ C D E F G A B\nคอร์ด IV สร้างบนขั้นที่ 4 คือ F\nซ้อนคู่ 3 ขึ้นไปจาก F ตามโน้ตในบันไดเสียงได้ F A C\nคอร์ด IV ในคีย์ C major จึงมีโน้ต F A C' } }), 'hDiatonicSpell');

  G.hTriadInKey = () => until(() => {
    const key = anyKey(), d = 1 + Math.floor(Math.random() * 7), T = TABLE[mode(key)], rn = T[d - 1], ch = H.chord(key, rn);
    const near = [d % 7, (d + 5) % 7, (d + 1) % 7, (d + 4) % 7].map((i) => rnT(T[i]));
    const lines = [`โน้ตล่างสุดคือ ${show(ch.root)} ซึ่งเป็นขั้นที่ ${d} ของ ${keyName(key)} และเป็นโน้ตรากของทรัยแอดนี้`,
      `โน้ตทั้งสามคือ ${tonesText(ch.tones)} เป็นทรัยแอด${TQ[ch.quality]}`];
    const rl = raisedLine(key, ch); if (rl) lines.push(rl);
    lines.push(`ทรัยแอด${TQ[ch.quality]}บนขั้นที่ ${d} เขียนเป็น ${rnT(rn)}`);
    return { tag: TAG.rev, q: `ในคีย์ ${keyName(key)} ทรัยแอดนี้คือคอร์ดใด`, c: choices(rnT(rn), near), ex: { th: lines.join('\n'), tip: TIP_TABLE[mode(key)] }, notation: diatonicPic(key, ch) };
  }, () => ({ tag: TAG.rev, q: 'ในคีย์ C major ทรัยแอดนี้คือคอร์ดใด', c: ['V', 'vi', 'IV', 'iii'], ex: { th: 'โน้ตล่างสุดคือ G ซึ่งเป็นขั้นที่ 5 ของ C major และเป็นโน้ตรากของทรัยแอดนี้\nโน้ตทั้งสามคือ G B D เป็นทรัยแอดเมเจอร์\nทรัยแอดเมเจอร์บนขั้นที่ 5 เขียนเป็น V' }, notation: single('C', 'treble', [['G4', 'B4', 'D5']]) }), 'hTriadInKey');

  /* =========================================================
     บทที่ 2 เลขโรมัน การพลิกกลับ และตัวเลขกำกับเบส
     ========================================================= */
  const INV_C = ['รูปพื้นต้น (root position)', 'พลิกกลับครั้งที่ 1 (first inversion)', 'พลิกกลับครั้งที่ 2 (second inversion)'];
  const FIG_LINE = ['ไม่ต้องเขียนตัวเลขกำกับ', 'เขียนตัวเลขกำกับว่า 6', 'เขียนตัวเลขกำกับว่า 6/4'];
  const MEMBER3 = ['โน้ตราก', 'โน้ตตัวที่ 3', 'โน้ตตัวที่ 5'];
  G.hInversion = () => until(() => {
    const q = pick(['maj', 'min', 'dim']), clef = chance(0.5) ? 'treble' : 'bass', inv = Math.floor(Math.random() * 3);
    const t = triadNotes(pick(ROOTS), clef === 'treble' ? 4 : 3, q);
    if (!t) return null;
    const up8 = (n) => n.replace(/(-?\d+)$/, (o) => +o + 1);
    const notes = inv === 0 ? t : inv === 1 ? [t[1], t[2], up8(t[0])] : [t[2], up8(t[0]), up8(t[1])];
    const [R, T, F] = t.map(H.pc).map(show);
    return {
      tag: TAG.rn, q: 'ทรัยแอดนี้อยู่ในรูปใด', c: [INV_C[inv]].concat(INV_C.filter((_, i) => i !== inv)),
      ex: { th: [`เรียงโน้ตใหม่ให้ซ้อนกันเป็นคู่ 3 ได้ ${R} ${T} ${F} โน้ตรากคือ ${R}`, `โน้ตล่างสุดในโจทย์คือ ${show(H.pc(notes[0]))} ซึ่งเป็น${MEMBER3[inv]}${inv ? ' ' : ''}ของคอร์ด`, `คอร์ดนี้จึงอยู่ใน${POS[inv]} ${FIG_LINE[inv]}`].join('\n'),
        tip: 'ทรัยแอดที่วางชิด ถ้ามีคู่ 4 อยู่ด้านบนเป็นพลิกกลับครั้งที่ 1 ถ้าคู่ 4 อยู่ด้านล่างเป็นพลิกกลับครั้งที่ 2' },
      notation: single(null, clef, [notes]),
    };
  }, () => ({ tag: TAG.rn, q: 'ทรัยแอดนี้อยู่ในรูปใด', c: [INV_C[1], INV_C[0], INV_C[2]], ex: { th: 'เรียงโน้ตใหม่ให้ซ้อนกันเป็นคู่ 3 ได้ C E G โน้ตรากคือ C\nโน้ตล่างสุดในโจทย์คือ E ซึ่งเป็นโน้ตตัวที่ 3ของคอร์ด\nคอร์ดนี้จึงอยู่ในพลิกกลับครั้งที่ 1 เขียนตัวเลขกำกับว่า 6' }, notation: single(null, 'treble', [['E4', 'G4', 'C5']]) }), 'hInversion');

  const SATB_POOL = { major: ['I', 'I6', 'I64', 'ii', 'ii6', 'IV', 'IV6', 'V', 'V6', 'vi', 'vii°6'], minor: ['i', 'i6', 'i64', 'iv', 'iv6', 'V', 'V6', 'VI', 'ii°6', 'vii°6'] };
  const baseOf = (rn) => { const p = H.parseRn(rn); return p.acc + p.num + p.qual + (p.of ? '' : ''); };
  const figOfRn = (rn) => H.parseRn(rn).fig;
  /** บรรทัดเฉลยที่อ่านคอร์ดจากโน้ตในภาพ (ใช้ซ้ำใน hRomanSATB และ Q.analyze) */
  function readLines(key, rn, v) {
    const ch = H.chord(key, rn), ki = H.keyInfo(key);
    const present = uniqPcs(v);
    const missing = ch.tones.filter((t) => present.indexOf(t) < 0);
    const lines = [`รวมโน้ตทั้งสี่แนวแล้วตัดตัวซ้ำ เหลือ ${present.map(show).join(' ')}`];
    const deg = degreeOf(key, ch.root), raised = isMinor(key) && ch.root === ki.lt ? ' (ขั้นที่ 7 ที่ยกขึ้นครึ่งเสียง)' : '';
    const kind = ch.isSeventh ? 'คอร์ด' + (ch.quality === 'dom7' ? 'โดมิแนนต์เซเวนท์' : 'เซเวนท์') : 'ทรัยแอด' + (TQ[ch.quality] || '');
    lines.push(`เรียงเป็นคู่ 3 ซ้อนกันได้ ${tonesText(ch.tones)}${missing.length ? ` (ละโน้ต ${missing.map(show).join(' ')} ไว้)` : ''} โน้ตราก ${show(ch.root)} เป็นขั้นที่ ${deg}${raised} ของ ${keyName(key)} และเป็น${kind} จึงใช้เลขโรมัน ${rnT(baseOf(rn))}`);
    lines.push(`แนวเบสร้อง ${show(pcOf(v.b))} ซึ่งเป็น${memberTh(ch, pcOf(v.b))}ของคอร์ด จึงเป็น${posTh(ch)}`);
    lines.push(`คอร์ดนี้คือ ${rnT(rn)}`);
    return lines;
  }
  const otherPositions = (rn) => { const b = baseOf(rn); return (['7', '65', '43', '42'].indexOf(figOfRn(rn)) >= 0 ? ['7', '65', '43', '42'] : ['', '6', '64']).map((f) => b + f).filter((x) => x !== rn); };
  G.hRomanSATB = () => until(() => {
    const key = anyKey(), pool = SATB_POOL[mode(key)], rn = pick(pool), ch = H.chord(key, rn);
    const v = pick(H.voicings(key, rn)); if (!v) return null;
    const same = (r) => { try { return sameSound(ch, H.chord(key, r)); } catch (e) { return true; } };
    const bassSame = pool.filter((r) => r !== rn && semis(H.chord(key, r).bass) === semis(ch.bass));
    const wr = shuffle(otherPositions(rn)).concat(shuffle(bassSame), shuffle(pool)).filter((r) => r !== rn && !same(r)).map(rnT);
    const c = { s: v.s, a: v.a, t: v.t, b: v.b, rn };
    return {
      tag: TAG.rn, q: `ในคีย์ ${keyName(key)} คอร์ดนี้คือคอร์ดใด`, c: choices(rnT(rn), wr),
      ex: { th: readLines(key, rn, v).join('\n'), img: [{ n: grandOf(key, [c], { rn: true }), cap: `คอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)}` }] },
      notation: grandOf(key, [c]),
    };
  }, () => { const v = { s: 'E5', a: 'G4', t: 'C4', b: 'C3', rn: 'I' }; return { tag: TAG.rn, q: 'ในคีย์ C major คอร์ดนี้คือคอร์ดใด', c: ['I', 'I⁶', 'I⁶₄', 'vi'], ex: { th: readLines('C', 'I', v).join('\n') }, notation: grandOf('C', [v]) }; }, 'hRomanSATB');

  const BASS_POOL = { major: ['I6', 'I64', 'ii6', 'IV6', 'V', 'V6', 'vii°6'], minor: ['i6', 'i64', 'iv6', 'V6', 'ii°6'] };
  const FIG_SAYS = (ch) => (ch.inv === 0 ? 'ไม่มีตัวเลขกำกับ จึงอยู่ในรูปพื้นต้น โน้ตรากอยู่ในเบส' : ch.inv === 1 ? 'ตัวเลข 6 บอกว่าเป็นพลิกกลับครั้งที่ 1 โน้ตตัวที่ 3 อยู่ในเบส' : 'ตัวเลข 6/4 บอกว่าเป็นพลิกกลับครั้งที่ 2 โน้ตตัวที่ 5 อยู่ในเบส');
  function bassQ() {
    const key = anyKey(), rn = pick(BASS_POOL[mode(key)]), ch = H.chord(key, rn);
    const out = H.keyInfo(key).scale.filter((p) => ch.tones.indexOf(p) < 0 && ch.tones.every((t) => semis(t) !== semis(p)));
    const others = ch.tones.filter((t) => t !== ch.bass).map(show);
    return { key, rn, ch, q: {
      tag: TAG.rn, q: `ในคีย์ ${keyName(key)} คอร์ด ${rnT(rn)} มีโน้ตใดอยู่ในแนวเบส`,
      c: choices(show(ch.bass), others.concat([show(pick(out))])),
      ex: { th: [`คอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)} มีโน้ต ${tonesText(ch.tones)} โน้ตรากคือ ${show(ch.root)}`, FIG_SAYS(ch), `โน้ตเบสจึงเป็น ${show(ch.bass)} ซึ่งเป็น${memberTh0(ch, ch.bass)}`].join('\n') },
    } };
  }
  const BASS_FB = () => ({ tag: TAG.rn, q: 'ในคีย์ C major คอร์ด I⁶ มีโน้ตใดอยู่ในแนวเบส', c: ['E', 'C', 'G', 'D'], ex: { th: 'คอร์ด I⁶ ในคีย์ C major มีโน้ต C E G โน้ตรากคือ C\nตัวเลข 6 บอกว่าเป็นพลิกกลับครั้งที่ 1 โน้ตตัวที่ 3 อยู่ในเบส\nโน้ตเบสจึงเป็น E ซึ่งเป็นโน้ตตัวที่ 3' } });
  G.hBassNote = () => until(() => bassQ().q, BASS_FB, 'hBassNote');

  const SHARP_KEYS = ['G', 'D', 'A', 'E', 'B', 'Em', 'Bm', 'F#m', 'C#m'];
  const WHITE = [0, 2, 4, 5, 7, 9, 11];
  /** คีย์เปียโนหนึ่งออกเทฟเริ่มที่ C4 ทุกคีย์มีชื่อ คีย์ที่ถูกมีชื่อเท่ากับ c[0] */
  function pianoInput(key, answerPc, qText, base) {
    const lo = 60, keys = {}, text = {}, sharp = SHARP_KEYS.indexOf(key) >= 0 || key === 'C' || key === 'Am';
    for (let m = lo; m < lo + 12; m++) {
      const s = m - lo, w = WHITE.indexOf(s);
      const lab = w >= 0 ? LET[w] : sharp ? show(LET[WHITE.indexOf(s - 1)] + '#') : show(LET[WHITE.indexOf(s + 1)] + 'b');
      keys[m] = lab;
    }
    const target = lo + semis(answerPc);
    if (/[#b]/.test(answerPc) && WHITE.indexOf(semis(answerPc)) >= 0) return null; // E♯ B♯ C♭ F♭ ตกคีย์ขาว
    keys[target] = base.c[0];
    const labs = Object.keys(keys).map((k) => keys[k]);
    if (labs.filter((l, i) => labs.indexOf(l) !== i).length) return null;
    Object.keys(keys).forEach((k) => { text[k] = [keys[k], '']; });
    return { kind: 'piano', lo, whites: 7, keys, text, show: 'all', where: 'คีย์ซ้ายสุดของชุดนี้คือโดกลาง (Middle C)', q: qText };
  }
  const KEYPOS = { C: 'คีย์ขาวที่อยู่ชิดซ้ายของคีย์ดำกลุ่ม 2 คีย์', D: 'คีย์ขาวที่อยู่ระหว่างคีย์ดำกลุ่ม 2 คีย์', E: 'คีย์ขาวที่อยู่ชิดขวาของคีย์ดำกลุ่ม 2 คีย์', F: 'คีย์ขาวที่อยู่ชิดซ้ายของคีย์ดำกลุ่ม 3 คีย์', G: 'คีย์ขาวที่อยู่ระหว่างคีย์ดำตัวที่ 1 กับตัวที่ 2 ของกลุ่ม 3 คีย์', A: 'คีย์ขาวที่อยู่ระหว่างคีย์ดำตัวที่ 2 กับตัวที่ 3 ของกลุ่ม 3 คีย์', B: 'คีย์ขาวที่อยู่ชิดขวาของคีย์ดำกลุ่ม 3 คีย์' };
  const keyPos = (p) => (p.length === 1 ? `${p} คือ${KEYPOS[p]}` : `${show(p)} คือคีย์ดำที่อยู่ชิด${p.charAt(1) === '#' ? 'ขวา' : 'ซ้าย'}ของ ${p.charAt(0)}`);
  Q.pianoInput = (...a) => pianoInput(...a); Q.keyPos = keyPos;
  G.hKeyTone2 = () => until(() => {
    const b = bassQ(), I = pianoInput(b.key, b.ch.bass, `กดคีย์ที่เป็นโน้ตเบสของคอร์ด ${rnT(b.rn)} ในคีย์ ${keyName(b.key)}`, b.q);
    if (!I) return null;
    const ex = Object.assign({}, b.q.ex, { th: b.q.ex.th + `\nบนคีย์เปียโน ${keyPos(b.ch.bass)}` });
    return Object.assign({}, b.q, { ex, input: I });
  }, () => { const q = BASS_FB(); return Object.assign(q, { input: pianoInput('C', 'E', 'กดคีย์ที่เป็นโน้ตเบสของคอร์ด I⁶ ในคีย์ C major', q) }); }, 'hKeyTone2');

  const FIGS = [
    { f: '', full: '5/3', th: 'ทรัยแอดรูปพื้นต้น', ivs: 'คู่ 5 และคู่ 3' },
    { f: '6', full: '6/3', th: 'ทรัยแอดพลิกกลับครั้งที่ 1', ivs: 'คู่ 6 และคู่ 3' },
    { f: '6/4', full: '6/4', th: 'ทรัยแอดพลิกกลับครั้งที่ 2', ivs: 'คู่ 6 และคู่ 4' },
    { f: '7', full: '7/5/3', th: 'คอร์ดเซเวนท์รูปพื้นต้น', ivs: 'คู่ 7 คู่ 5 และคู่ 3' },
    { f: '6/5', full: '6/5/3', th: 'คอร์ดเซเวนท์พลิกกลับครั้งที่ 1', ivs: 'คู่ 6 คู่ 5 และคู่ 3' },
    { f: '4/3', full: '6/4/3', th: 'คอร์ดเซเวนท์พลิกกลับครั้งที่ 2', ivs: 'คู่ 6 คู่ 4 และคู่ 3' },
    { f: '4/2', full: '6/4/2', th: 'คอร์ดเซเวนท์พลิกกลับครั้งที่ 3', ivs: 'คู่ 6 คู่ 4 และคู่ 2' },
  ];
  const figLabel = (f) => (f === '' ? 'ไม่ต้องเขียนตัวเลข' : f);
  const figFamily = (i) => (i < 3 ? [0, 1, 2] : [3, 4, 5, 6]);
  const figOrder = (i) => shuffle(figFamily(i).filter((x) => x !== i)).concat(shuffle([0, 1, 2, 3, 4, 5, 6].filter((x) => figFamily(i).indexOf(x) < 0)));
  G.hFigMeaning = () => until(() => {
    const i = Math.floor(Math.random() * 7), F = FIGS[i], form2 = chance(0.4);
    const lines = [`ตัวเลขเต็มคือ ${F.full} หมายถึงมีโน้ตที่อยู่สูงกว่าเบสเป็น${F.ivs}`,
      F.f === '' ? 'ทรัยแอดรูปพื้นต้นเป็นแบบที่พบบ่อยที่สุด จึงไม่ต้องเขียนตัวเลขเลย' : `เขียนย่อเหลือ ${F.f} โดยตัดตัวเลขที่เดาได้ออก`,
      `ดังนั้น ${F.f === '' ? 'โน้ตเบสที่ไม่มีตัวเลข' : 'ตัวเลข ' + F.f} หมายถึง${F.th}`];
    if (form2) return { tag: TAG.fb, q: `${F.th} เขียนตัวเลขกำกับเบสว่าอย่างไร`, c: choices(figLabel(F.f), figOrder(i).map((j) => figLabel(FIGS[j].f))), ex: { th: lines.concat([`จึงตอบว่า ${figLabel(F.f)}`]).join('\n') } };
    return { tag: TAG.fb, q: F.f === '' ? 'โน้ตเบสที่ไม่มีตัวเลขกำกับ บอกว่าคอร์ดอยู่ในรูปใด' : `ตัวเลขกำกับเบส ${F.f} ใต้โน้ตเบส บอกว่าคอร์ดอยู่ในรูปใด`, c: choices(F.th, figOrder(i).map((j) => FIGS[j].th)), ex: { th: lines.join('\n') } };
  }, () => ({ tag: TAG.fb, q: 'ตัวเลขกำกับเบส 6 ใต้โน้ตเบส บอกว่าคอร์ดอยู่ในรูปใด', c: [FIGS[1].th, FIGS[0].th, FIGS[2].th, FIGS[4].th], ex: { th: 'ตัวเลขเต็มคือ 6/3 หมายถึงมีโน้ตที่อยู่สูงกว่าเบสเป็นคู่ 6 และคู่ 3\nเขียนย่อเหลือ 6 โดยตัดตัวเลขที่เดาได้ออก\nดังนั้น ตัวเลข 6 หมายถึงทรัยแอดพลิกกลับครั้งที่ 1' } }), 'hFigMeaning');

  /* hFigRealize: เบสกับตัวเลข อ่านโน้ตตามเครื่องหมายประจำกุญแจ */
  const FR_POOL = {
    major: ['I', 'ii', 'iii', 'IV', 'V', 'vi'].reduce((a, r) => a.concat([r, r + '6', r + '64']), []).concat(['vii°6']),
    minor: ['i', 'III', 'iv', 'VI'].reduce((a, r) => a.concat([r, r + '6', r + '64']), []).concat(['ii°6']),
  };
  const bassOct = (p) => { for (const o of [2, 3]) { const m = H.midi(p + o); if (m >= 43 && m <= 55) return p + o; } return p + 3; };
  const fromBass = (tones, inv) => tones.slice(inv).concat(tones.slice(0, inv));
  G.hFigRealize = () => until(() => {
    const key = anyKey(), ki = H.keyInfo(key), sc = ki.scale, minor = isMinor(key);
    const acc = minor && chance(0.3);
    const rn = acc ? 'V' : pick(FR_POOL[mode(key)]), ch = H.chord(key, rn);
    const fig = acc ? (ki.lt.length > 1 ? '#' : 'n') : ['', '6', '6/4'][ch.inv];
    const figShow = fig === '#' ? '♯' : fig === 'n' ? '♮' : fig;
    const right = fromBass(ch.tones, ch.inv);
    const bi = sc.map((p) => p.charAt(0)).indexOf(ch.bass.charAt(0));
    const s = (k) => sc[((bi + k) % 7 + 7) % 7];
    const reads = [[s(0), s(2), s(4)], [s(0), s(2), s(5)], [s(0), s(3), s(5)]];
    const extra = [fromBass(ch.tones.map((p) => p.charAt(0)), ch.inv), fromBass(otherQuality(ch.root, ch.quality === 'dim' ? 'min' : ch.quality), ch.inv)];
    const rs = tonesText(right), rset = soundSet(right);
    const wr = reads.concat(extra).filter((t) => t.every(Boolean) && (soundSet(t) !== rset || semis(t[0]) !== semis(right[0]))).map(tonesText);
    const B = bassOct(ch.bass);
    const L = [];
    if (fig === '' || fig === '6' || fig === '6/4') {
      const ivs = fig === '' ? 'คู่ 3 และคู่ 5' : fig === '6' ? 'คู่ 3 และคู่ 6' : 'คู่ 4 และคู่ 6';
      L.push(`${fig === '' ? 'เมื่อไม่มีตัวเลขกำกับ ให้นับ' : 'ตัวเลข ' + fig + ' บอกให้นับ'}${ivs} ขึ้นไปจาก ${show(ch.bass)} โดยใช้โน้ตตามเครื่องหมายประจำกุญแจของ ${keyName(key)}`);
      L.push(`ได้โน้ต ${rs} จากเบสขึ้นไป`);
    } else {
      L.push(`เครื่องหมาย ${figShow} ที่อยู่ตัวเดียวใต้เบส หมายถึงคู่ 3 ที่อยู่สูงกว่าเบสต้องยกขึ้นครึ่งเสียง ส่วนคู่ 5 ใช้ตามเครื่องหมายประจำกุญแจ`);
      L.push(`คู่ 3 เหนือ ${show(ch.bass)} จึงเป็น ${show(ki.lt)} ซึ่งเป็นลีดดิงโน้ตของ ${keyName(key)} ได้โน้ต ${rs}`);
    }
    L.push(`โน้ตทั้งสามคือคอร์ด ${chordName(ch)} หรือ ${rnT(rn)} ในคีย์ ${keyName(key)}`);
    return {
      tag: TAG.fb, q: `ในคีย์ ${keyName(key)} โน้ตเบส ${show(ch.bass)} ${fig === '' ? 'ไม่มีตัวเลขกำกับ' : 'มีตัวเลขกำกับ ' + figShow} คอร์ดนี้มีโน้ตอะไรบ้าง นับจากเบสขึ้นไป`,
      c: choices(rs, wr), ex: { th: L.join('\n') },
      notation: { grand: true, only: 'bass', key, chords: [{ lh: [B], dur: 'w', fig }] },
    };
  }, () => ({ tag: TAG.fb, q: 'ในคีย์ C major โน้ตเบส E มีตัวเลขกำกับ 6 คอร์ดนี้มีโน้ตอะไรบ้าง นับจากเบสขึ้นไป', c: ['E G C', 'E G B', 'E A C', 'E♭ G C'], ex: { th: 'ตัวเลข 6 บอกให้นับคู่ 3 และคู่ 6 ขึ้นไปจาก E โดยใช้โน้ตตามเครื่องหมายประจำกุญแจของ C major\nได้โน้ต E G C จากเบสขึ้นไป\nโน้ตทั้งสามคือคอร์ด C major หรือ I⁶ ในคีย์ C major' }, notation: { grand: true, only: 'bass', key: 'C', chords: [{ lh: ['E3'], dur: 'w', fig: '6' }] } }), 'hFigRealize');

  const FFC_POOL = { major: SATB_POOL.major.concat(['V7', 'V65', 'V43', 'V42']), minor: SATB_POOL.minor.concat(['V7', 'V65', 'V43', 'V42']) };
  G.hFigFromChord = () => until(() => {
    const key = anyKey(), rn = pick(FFC_POOL[mode(key)]), ch = H.chord(key, rn);
    const v = pick(H.voicings(key, rn)); if (!v) return null;
    const f = H.figOf(ch), i = FIGS.map((x) => x.f).indexOf(f);
    const c = { s: v.s, a: v.a, t: v.t, b: v.b, rn };
    return {
      tag: TAG.fb, q: `ถ้าเขียนตัวเลขกำกับเบสให้คอร์ดนี้ในคีย์ ${keyName(key)} ต้องเขียนว่าอย่างไร`,
      c: choices(figLabel(f), figOrder(i).map((j) => figLabel(FIGS[j].f))),
      ex: { th: [`คอร์ดนี้มีโน้ต ${tonesText(ch.tones)} คือคอร์ด ${rnT(baseOf(rn))} (${chordName(ch)}) ในคีย์ ${keyName(key)}`,
        `แนวเบสร้อง ${show(pcOf(v.b))} ซึ่งเป็น${memberTh(ch, pcOf(v.b))}ของคอร์ด คอร์ดจึงเป็น${FIGS[i].th}`,
        f === '' ? 'ทรัยแอดรูปพื้นต้นไม่ต้องเขียนตัวเลข' : `จึงเขียนตัวเลขกำกับว่า ${f} (ย่อมาจาก ${FIGS[i].full}) เลขโรมันเต็มคือ ${rnT(rn)}`].join('\n'),
        img: [{ n: grandOf(key, [c], { rn: true }), cap: `คอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)}` }] },
      notation: grandOf(key, [c]),
    };
  }, () => { const c = { s: 'D5', a: 'F4', t: 'B3', b: 'G2', rn: 'V7' }; return { tag: TAG.fb, q: 'ถ้าเขียนตัวเลขกำกับเบสให้คอร์ดนี้ในคีย์ C major ต้องเขียนว่าอย่างไร', c: ['7', '6/5', '4/3', '4/2'], ex: { th: 'คอร์ดนี้มีโน้ต G B D F คือคอร์ด V (G dominant seventh) ในคีย์ C major\nแนวเบสร้อง G ซึ่งเป็นโน้ตรากของคอร์ด คอร์ดจึงเป็นคอร์ดเซเวนท์รูปพื้นต้น\nจึงเขียนตัวเลขกำกับว่า 7 (ย่อมาจาก 7/5/3) เลขโรมันเต็มคือ V⁷' }, notation: grandOf('C', [c]) }; }, 'hFigFromChord');

  /* =========================================================
     บทที่ 3 วางคอร์ดลง 4 แนว
     ========================================================= */
  const MIS = { spacingSA: 'โซปราโนกับอัลโตห่างกันเกิน 1 ออกเทฟ', spacingAT: 'อัลโตกับเทเนอร์ห่างกันเกิน 1 ออกเทฟ', crossing: 'แนวเสียงไขว้กัน', range: 'มีโน้ตอยู่นอกช่วงเสียงของแนวนั้น', dblLT: 'ซ้ำลีดดิงโน้ต', noThird: 'ไม่มีโน้ตตัวที่ 3 ของคอร์ด', none: 'ไม่ผิดกฎข้อใด' };
  const MIS_RULE = {
    spacingSA: 'โซปราโนกับอัลโต และอัลโตกับเทเนอร์ ต้องห่างกันไม่เกิน 1 ออกเทฟ ส่วนเทเนอร์กับเบสห่างกันมากกว่านั้นได้',
    spacingAT: 'โซปราโนกับอัลโต และอัลโตกับเทเนอร์ ต้องห่างกันไม่เกิน 1 ออกเทฟ ส่วนเทเนอร์กับเบสห่างกันมากกว่านั้นได้',
    crossing: 'แนวที่อยู่สูงกว่าต้องร้องโน้ตที่ไม่ต่ำกว่าแนวที่อยู่ข้างล่าง เรียงจากบนลงล่างเป็นโซปราโน อัลโต เทเนอร์ และเบสเสมอ',
    range: 'แต่ละแนวต้องอยู่ในช่วงเสียงของตัวเอง โซปราโน C4 ถึง G5 อัลโต G3 ถึง D5 เทเนอร์ C3 ถึง G4 และเบส E2 ถึง C4',
    dblLT: 'ลีดดิงโน้ตต้องขึ้นไปหาโทนิก ถ้ามีสองแนวจะเกิดคู่ 8 ขนาน จึงใส่ไว้ได้แนวเดียว',
    noThird: 'โน้ตตัวที่ 3 เป็นตัวบอกว่าคอร์ดเป็นเมเจอร์หรือไมเนอร์ จึงต้องมีอยู่เสมอ',
  };
  const VE_POOL = { major: ['I', 'IV', 'V', 'V6', 'vi', 'ii6', 'vii°6'], minor: ['i', 'iv', 'V', 'V6', 'VI', 'ii°6'] };
  const MCACHE = {};
  /** วางคอร์ดผิดทีละข้อ: คงเบสของการวางที่ถูก ลองโน้ตของคอร์ดในช่วงเสียงที่ขยายข้างละ 4 ครึ่งเสียง เก็บเฉพาะที่ผิดข้อเดียว */
  function mistakeVoicings(key, rn) {
    const ck = key + '|' + rn; if (MCACHE[ck]) return MCACHE[ck];
    const ch = H.chord(key, rn), good = H.voicings(key, rn);
    const basses = good.map((v) => v.b).filter((b, i, a) => a.indexOf(b) === i);
    const notesIn = (x) => { const lo = H.midi(H.RANGE[x][0]) - 4, hi = H.midi(H.RANGE[x][1]) + 4, out = []; ch.tones.forEach((p) => { for (let o = 1; o <= 6; o++) { const m = H.midi(p + o); if (m >= lo && m <= hi) out.push(p + o); } }); return out; };
    const S = notesIn('s'), A = notesIn('a'), T = notesIn('t');
    const out = { spacingSA: [], spacingAT: [], crossing: [], range: [], dblLT: [], noThird: [] };
    basses.forEach((b) => T.forEach((t) => A.forEach((a) => S.forEach((s) => {
      const ms = [H.midi(s), H.midi(a), H.midi(t), H.midi(b)];
      if (ms[0] === ms[1] || ms[1] === ms[2] || ms[2] === ms[3]) return;
      const pr = H.checkChord(key, { s, a, t, b, rn });
      if (pr.length !== 1 || pr[0].sev !== 'error') return;
      const p = pr[0];
      const ty = p.type === 'spacing' ? (p.voices[0] === 's' ? 'spacingSA' : 'spacingAT') : p.type;
      if (out[ty]) out[ty].push({ s, a, t, b, th: p.th });
    }))));
    MCACHE[ck] = out;
    return out;
  }
  const misTypes = (rn) => ['spacingSA', 'spacingAT', 'crossing', 'range', 'noThird'].concat(/^(V|V6|vii°6)$/.test(rn) ? ['dblLT'] : []);
  G.hVoicingError = () => until(() => {
    const key = anyKey(), rn = pick(VE_POOL[mode(key)]), none = chance(1 / 6);
    const goodL = H.voicings(key, rn); if (!goodL.length) return null;
    let v, ty, msg;
    if (none) { v = pick(goodL); ty = 'none'; }
    else {
      ty = pick(misTypes(rn));
      const L = mistakeVoicings(key, rn)[ty]; if (!L.length) return null;
      v = pick(L); msg = v.th;
    }
    const others = ['spacingSA', 'spacingAT', 'crossing', 'range', 'noThird', 'dblLT'].filter((x) => x !== ty);
    const wr = ty === 'none' ? shuffle(others).map((x) => MIS[x]) : [MIS.none].concat(shuffle(others).map((x) => MIS[x]));
    const ok = goodL.filter((g) => g.b === v.b && (g.s !== v.s || g.a !== v.a || g.t !== v.t));
    const c = { s: v.s, a: v.a, t: v.t, b: v.b, rn };
    const lines = ty === 'none'
      ? [`โน้ตแต่ละแนวคือ ${voicesLine(v)}`, 'ตรวจครบแล้วทั้งช่วงเสียงของทุกแนว ระยะห่างระหว่างโซปราโนกับอัลโตและระหว่างอัลโตกับเทเนอร์ การไขว้ของแนว และการซ้ำโน้ต ไม่พบข้อผิด', `คอร์ดนี้จึง${MIS.none}`]
      : [msg, MIS_RULE[ty], `ข้อนี้จึงผิดเรื่อง${MIS[ty]}`];
    const img = ok.length && ty !== 'none' ? [{ n: grandOf(key, [Object.assign(v4(pick(ok)), { rn })], { rn: true }), cap: 'ตัวอย่างที่วางถูก' }] : undefined;
    return {
      tag: TAG.voic, q: `คอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)} ที่เขียนไว้นี้ ผิดกฎการวางคอร์ดข้อใด`, c: choices(MIS[ty], wr),
      ex: Object.assign({ th: lines.join('\n') }, img ? { img } : {}),
      notation: grandOf(key, [c], { rn: true }),
    };
  }, () => { const c = { s: 'G5', a: 'E4', t: 'C4', b: 'C3', rn: 'I' }; return { tag: TAG.voic, q: 'คอร์ด I ในคีย์ C major ที่เขียนไว้นี้ ผิดกฎการวางคอร์ดข้อใด', c: [MIS.spacingSA, MIS.none, MIS.crossing, MIS.range], ex: { th: 'แนวโซปราโนกับแนวอัลโตห่างกันเกิน 1 ออกเทฟ\n' + MIS_RULE.spacingSA + '\nข้อนี้จึงผิดเรื่อง' + MIS.spacingSA }, notation: grandOf('C', [c], { rn: true }) }; }, 'hVoicingError');

  G.hSpacingWhich = () => until(() => {
    const key = anyKey(), rn = pick(VE_POOL[mode(key)]);
    const goodL = H.voicings(key, rn); if (!goodL.length) return null;
    const mv = mistakeVoicings(key, rn);
    const types = shuffle(misTypes(rn).filter((t) => mv[t].length)).slice(0, 3);
    if (types.length < 3) return null;
    const items = [{ v: pick(goodL), ok: true }].concat(types.map((t) => ({ v: pick(mv[t]), ty: t })));
    const order = shuffle([0, 1, 2, 3]), LBL = ['A', 'B', 'C', 'D'];
    const lab = {}; order.forEach((it, pos) => { lab[it] = LBL[pos]; });
    const multi = order.map((it) => ({ label: LBL[order.indexOf(it)], n: grandOf(key, [v4(items[it].v)]) }));
    return {
      tag: TAG.voic, q: `ข้อใดวางคอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)} ได้ถูกต้องทุกข้อกำหนด`,
      c: ['ข้อ ' + lab[0], 'ข้อ ' + lab[1], 'ข้อ ' + lab[2], 'ข้อ ' + lab[3]],
      ex: { th: [`ตรวจทีละข้อ ทั้งช่วงเสียงของแต่ละแนว ระยะห่างของแนวบน การไขว้ของแนว และโน้ตที่คอร์ด ${rnT(rn)} ต้องมี`, `ข้อ ${lab[0]} ถูกต้อง ทุกแนวอยู่ในช่วงเสียง ระยะห่างไม่เกิน 1 ออกเทฟ และไม่ไขว้กัน`].join('\n'),
        why: [1, 2, 3].map((i) => `ข้อ ${lab[i]}: ${items[i].v.th}`) },
      notation: { multi },
    };
  }, () => G.hVoicingError(), 'hSpacingWhich');

  const RANGES = { s: ['C4', 'G5'], a: ['G3', 'D5'], t: ['C3', 'G4'], b: ['E2', 'C4'] };
  const rangeText = (x) => `${RANGES[x][0]} ถึง ${RANGES[x][1]}`;
  G.hRange = () => until(() => {
    const x = pick(['s', 'a', 't', 'b']), V = VT[x];
    if (chance(0.35)) {
      return { tag: TAG.voic, q: `ในคอร์สนี้ แนว${V}มีช่วงเสียงตามข้อใด`, c: choices(rangeText(x), ['s', 'a', 't', 'b'].filter((y) => y !== x).map(rangeText)),
        ex: { th: `ช่วงเสียงที่ใช้ในคอร์สนี้คือ โซปราโน ${rangeText('s')} อัลโต ${rangeText('a')} เทเนอร์ ${rangeText('t')} และเบส ${rangeText('b')}\nแนว${V}จึงใช้ช่วง ${rangeText(x)}`, tip: 'แต่ละแนวกว้างประมาณ 1 ออกเทฟครึ่ง และแนวที่อยู่ติดกันมีช่วงซ้อนทับกัน' } };
    }
    const lo = H.midi(RANGES[x][0]), hi = H.midi(RANGES[x][1]), edge = chance(0.5) ? lo : hi;
    const cands = [];
    for (let o = 1; o <= 6; o++) LET.forEach((L) => { const n = L + o, m = H.midi(n); if (Math.abs(m - edge) <= 5) cands.push(n); });
    const n = pick(cands), m = H.midi(n);
    const where = m < lo ? 'low' : m > hi ? 'high' : 'in';
    const C3 = { in: `ได้ อยู่ในช่วงเสียงของแนว${V}`, low: `ไม่ได้ ต่ำกว่าช่วงเสียงของแนว${V}`, high: `ไม่ได้ สูงกว่าช่วงเสียงของแนว${V}` };
    const cmp = where === 'in' ? (m === lo || m === hi ? `${show(n)} เป็นโน้ต${m === lo ? 'ต่ำสุด' : 'สูงสุด'}ของช่วงนี้พอดี จึงยังอยู่ในช่วง` : `${show(n)} อยู่ระหว่าง ${RANGES[x][0]} กับ ${RANGES[x][1]}`) : where === 'low' ? `${show(n)} ต่ำกว่า ${RANGES[x][0]} ซึ่งเป็นโน้ตต่ำสุดของแนวนี้` : `${show(n)} สูงกว่า ${RANGES[x][1]} ซึ่งเป็นโน้ตสูงสุดของแนวนี้`;
    return {
      tag: TAG.voic, q: `โน้ต ${show(n)} นี้ เขียนให้แนว${V}ได้หรือไม่`,
      c: [C3[where]].concat(['in', 'low', 'high'].filter((w) => w !== where).map((w) => C3[w])),
      ex: { th: `แนว${V}มีช่วงเสียง ${rangeText(x)}\n${cmp}\nจึงตอบว่า${C3[where]}` },
      notation: single(null, x === 's' || x === 'a' ? 'treble' : 'bass', [[n]]),
    };
  }, () => ({ tag: TAG.voic, q: 'ในคอร์สนี้ แนวโซปราโนมีช่วงเสียงตามข้อใด', c: ['C4 ถึง G5', 'G3 ถึง D5', 'C3 ถึง G4', 'E2 ถึง C4'], ex: { th: 'ช่วงเสียงที่ใช้ในคอร์สนี้คือ โซปราโน C4 ถึง G5 อัลโต G3 ถึง D5 เทเนอร์ C3 ถึง G4 และเบส E2 ถึง C4\nแนวโซปราโนจึงใช้ช่วง C4 ถึง G5' } }), 'hRange');

  const DT_POOL = { major: SATB_POOL.major.concat(['V7', 'V7']), minor: SATB_POOL.minor.concat(['V7', 'V7']) };
  G.hDoubledTone = () => until(() => {
    const key = anyKey(), rn = pick(DT_POOL[mode(key)]), ch = H.chord(key, rn);
    const v = pick(H.voicings(key, rn)); if (!v) return null;
    const cnt = {}; ['s', 'a', 't', 'b'].forEach((x) => { const p = pcOf(v[x]); cnt[p] = (cnt[p] || 0) + 1; });
    const dbl = Object.keys(cnt).filter((p) => cnt[p] >= 2);
    if (dbl.length > 1 || (ch.isSeventh && dbl.length) || (!ch.isSeventh && dbl.length !== 1)) return null;
    const [R, T, F] = ch.tones;
    const C = { root: `โน้ตราก (${show(R)})`, third: `โน้ตตัวที่ 3 (${show(T)})`, fifth: `โน้ตตัวที่ 5 (${show(F)})`, none: 'ไม่มีโน้ตซ้ำ ทั้งสี่แนวร้องโน้ตต่างกัน' };
    const d = dbl[0], which = !d ? 'none' : d === R ? 'root' : d === T ? 'third' : 'fifth';
    let usual;
    if (which === 'none') usual = 'คอร์ด V⁷ แบบครบมีโน้ตสี่ตัวพอดีกับสี่แนว จึงไม่ต้องซ้ำโน้ตใด';
    else if (ch.quality === 'dim') usual = 'คอร์ดดิมินิชท์นิยมซ้ำโน้ตตัวที่ 3 เพราะเป็นโน้ตตัวเดียวที่ไม่อยู่ในคู่ 4 ออกเมนเต็ดของคอร์ด การซ้ำแบบนี้จึงเป็นแบบที่นิยม';
    else if (ch.inv === 2) usual = 'คอร์ดพลิกกลับครั้งที่ 2 นิยมซ้ำโน้ตเบส ซึ่งก็คือโน้ตตัวที่ 5 การซ้ำแบบนี้จึงเป็นแบบที่นิยม';
    else if (ch.inv === 1) usual = which === 'root' || pcOf(v.s) === d ? 'คอร์ดพลิกกลับครั้งที่ 1 ซ้ำได้หลายแบบ ที่นิยมคือซ้ำโน้ตรากหรือซ้ำโน้ตที่โซปราโนร้อง การซ้ำแบบนี้จึงใช้ได้ดี' : 'คอร์ดพลิกกลับครั้งที่ 1 ซ้ำได้หลายแบบ แบบนี้ใช้ได้ แม้ที่นิยมกว่าคือซ้ำโน้ตรากหรือโน้ตที่โซปราโนร้อง';
    else usual = which === 'root' ? 'คอร์ดในรูปพื้นต้นนิยมซ้ำโน้ตราก การซ้ำแบบนี้จึงเป็นแบบที่นิยมที่สุด' : which === 'fifth' ? 'คอร์ดในรูปพื้นต้นนิยมซ้ำโน้ตรากมากกว่า แต่ซ้ำโน้ตตัวที่ 5 ก็ใช้ได้' : 'คอร์ดไมเนอร์ในรูปพื้นต้นซ้ำโน้ตตัวที่ 3 ได้ แต่ซ้ำโน้ตรากจะนิยมกว่า';
    const c = { s: v.s, a: v.a, t: v.t, b: v.b, rn };
    return {
      tag: TAG.voic, q: `คอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)} ที่เขียนไว้นี้ ซ้ำโน้ตตัวใด`,
      c: [C[which]].concat(['root', 'third', 'fifth', 'none'].filter((w) => w !== which).map((w) => C[w])),
      ex: { th: [`โน้ตแต่ละแนวคือ ${voicesLine(v)}`, d ? `โน้ต ${show(d)} ปรากฏสองครั้ง ซึ่งเป็น${memberTh(ch, d)}ของคอร์ด` : `โน้ตทั้งสี่ ${tonesText(ch.tones)} ปรากฏแนวละหนึ่งตัว`, usual, `จึงตอบว่า${C[which]}`].join('\n') },
      notation: grandOf(key, [c], { rn: true }),
    };
  }, () => { const c = { s: 'E5', a: 'G4', t: 'C4', b: 'C3', rn: 'I' }; return { tag: TAG.voic, q: 'คอร์ด I ในคีย์ C major ที่เขียนไว้นี้ ซ้ำโน้ตตัวใด', c: ['โน้ตราก (C)', 'โน้ตตัวที่ 3 (E)', 'โน้ตตัวที่ 5 (G)', 'ไม่มีโน้ตซ้ำ ทั้งสี่แนวร้องโน้ตต่างกัน'], ex: { th: 'โน้ตแต่ละแนวคือ โซปราโน E5 อัลโต G4 เทเนอร์ C4 เบส C3\nโน้ต C ปรากฏสองครั้ง ซึ่งเป็นโน้ตรากของคอร์ด\nคอร์ดในรูปพื้นต้นนิยมซ้ำโน้ตราก การซ้ำแบบนี้จึงเป็นแบบที่นิยมที่สุด\nจึงตอบว่าโน้ตราก (C)' }, notation: grandOf('C', [c], { rn: true }) }; }, 'hDoubledTone');

  G.hDoublingRule = () => until(() => {
    const key = anyKey(), minor = isMinor(key);
    const cases = [];
    (minor ? ['i', 'iv', 'VI'] : ['I', 'IV', 'vi', 'ii']).forEach((r) => cases.push({ rn: r, c: 'a', ans: 'root' }));
    cases.push({ rn: minor ? 'i64' : 'I64', c: 'b', ans: 'fifth' });
    cases.push({ rn: 'vii°6', c: 'c', ans: 'third' }); if (minor) cases.push({ rn: 'ii°6', c: 'c', ans: 'third' });
    ['V', 'V6'].forEach((r) => cases.push({ rn: r, c: 'd', ans: 'third' })); cases.push({ rn: 'vii°6', c: 'd', ans: 'root' });
    const grp = pick(['a', 'b', 'c', 'd']), cs = pick(cases.filter((x) => x.c === grp)), ch = H.chord(key, cs.rn);
    const [R, T, F] = ch.tones;
    const C = { root: `${show(R)} ซึ่งเป็นโน้ตราก`, third: `${show(T)} ซึ่งเป็นโน้ตตัวที่ 3`, fifth: `${show(F)} ซึ่งเป็นโน้ตตัวที่ 5` };
    const why = {
      a: `คอร์ดในรูปพื้นต้นนิยมซ้ำโน้ตราก เพราะโน้ตรากเป็นโน้ตที่มั่นคงที่สุดของคอร์ด`,
      b: `คอร์ดพลิกกลับครั้งที่ 2 นิยมซ้ำโน้ตเบส ซึ่งในคอร์ด 6/4 คือโน้ตตัวที่ 5`,
      c: `ในทรัยแอดดิมินิชท์ โน้ตรากกับโน้ตตัวที่ 5 ห่างกันเป็นคู่ 5 ดิมินิชท์ซึ่งต้องคลี่คลาย โน้ตตัวที่ 3 เป็นโน้ตตัวเดียวที่ไม่อยู่ในคู่นี้ จึงเหมาะที่จะซ้ำ`,
      d: `${show(ch.lt)} เป็นลีดดิงโน้ตซึ่งต้องขึ้นไปหาโทนิก ${show(ch.ltTarget)} ถ้าซ้ำไว้สองแนว ทั้งสองแนวต้องขึ้นไปพร้อมกันและเกิดคู่ 8 ขนาน`,
    }[grp];
    return {
      tag: TAG.voic, q: `คอร์ด ${rnT(cs.rn)} ในคีย์ ${keyName(key)} มีโน้ต ${tonesText(ch.tones)} ${grp === 'd' ? 'ห้ามซ้ำโน้ตตัวใด' : 'ตามหลักทั่วไปควรซ้ำโน้ตตัวใด'}`,
      c: [C[cs.ans]].concat(['root', 'third', 'fifth'].filter((w) => w !== cs.ans).map((w) => C[w])),
      ex: { th: [`คอร์ด ${rnT(cs.rn)} มีโน้ตราก ${show(R)} โน้ตตัวที่ 3 ${show(T)} และโน้ตตัวที่ 5 ${show(F)}`, why, `จึงตอบว่า${ans(C[cs.ans])}`].join('\n') },
    };
  }, () => ({ tag: TAG.voic, q: 'คอร์ด I ในคีย์ C major มีโน้ต C E G ตามหลักทั่วไปควรซ้ำโน้ตตัวใด', c: ['C ซึ่งเป็นโน้ตราก', 'E ซึ่งเป็นโน้ตตัวที่ 3', 'G ซึ่งเป็นโน้ตตัวที่ 5'], ex: { th: 'คอร์ด I มีโน้ตราก C โน้ตตัวที่ 3 E และโน้ตตัวที่ 5 G\nคอร์ดในรูปพื้นต้นนิยมซ้ำโน้ตราก เพราะโน้ตรากเป็นโน้ตที่มั่นคงที่สุดของคอร์ด\nจึงตอบว่า C ซึ่งเป็นโน้ตราก' } }), 'hDoublingRule');

  const CO = ['วางชิด (close position) โซปราโนกับเทเนอร์ห่างกันไม่ถึง 1 ออกเทฟ', 'วางกว้าง (open position) โซปราโนกับเทเนอร์ห่างกันตั้งแต่ 1 ออกเทฟขึ้นไป'];
  G.hCloseOpen = () => until(() => {
    const key = anyKey(), rn = pick(SATB_POOL[mode(key)]), want = chance(0.5);
    const L = H.voicings(key, rn).filter((v) => (H.midi(v.s) - H.midi(v.t) < 12) === want); if (!L.length) return null;
    const v = pick(L), d = H.midi(v.s) - H.midi(v.t), i = d < 12 ? 0 : 1;
    return {
      tag: TAG.voic, q: 'คอร์ดนี้วางแบบใด', c: [CO[i], CO[1 - i]],
      ex: { th: [`โซปราโนร้อง ${show(v.s)} และเทเนอร์ร้อง ${show(v.t)} ห่างกัน ${d} ครึ่งเสียง`, i === 0 ? 'น้อยกว่า 12 ครึ่งเสียง จึงไม่ถึง 1 ออกเทฟ แนวบนทั้งสามอยู่ชิดกัน' : 'ตั้งแต่ 12 ครึ่งเสียงขึ้นไป จึงห่างกันอย่างน้อย 1 ออกเทฟ แนวบนทั้งสามกระจายกว้าง', `คอร์ดนี้จึง${CO[i].split(' (')[0]}`].join('\n') },
      notation: grandOf(key, [{ s: v.s, a: v.a, t: v.t, b: v.b }]),
    };
  }, () => ({ tag: TAG.voic, q: 'คอร์ดนี้วางแบบใด', c: [CO[0], CO[1]], ex: { th: 'โซปราโนร้อง E5 และเทเนอร์ร้อง C4 ห่างกัน 16 ครึ่งเสียง\nตั้งแต่ 12 ครึ่งเสียงขึ้นไป จึงห่างกันอย่างน้อย 1 ออกเทฟ\nคอร์ดนี้จึงวางกว้าง' }, notation: grandOf('C', [{ s: 'G4', a: 'E4', t: 'C4', b: 'C3' }]) }), 'hCloseOpen');

  /* =========================================================
     บทที่ 4 การเดินแนวเสียง
     ========================================================= */
  const MOT = { par: 'ขนาน ไปทิศเดียวกันและห่างกันเท่าเดิม', sim: 'ทิศเดียวกัน ไปทางเดียวกันแต่ระยะห่างเปลี่ยน', con: 'สวนทาง ไปคนละทิศ', obl: 'เฉียง แนวหนึ่งอยู่กับที่ อีกแนวขยับ' };
  const MOT_NAME = { par: 'ขนาน', sim: 'ทิศเดียวกัน', con: 'สวนทาง', obl: 'เฉียง' };
  const noteAtDia = (key, d) => { const L = LET[((d % 7) + 7) % 7], o = Math.floor(d / 7); const p = H.keyInfo(key).scale.filter((x) => x.charAt(0) === L)[0]; return p + o; };
  const consonant = (lo, hi) => { const iv = H.interval(lo, hi); return H.midi(hi) > H.midi(lo) && [3, 5, 6, 8].indexOf(iv.simple) >= 0 && 'PMm'.indexOf(iv.quality) >= 0; };
  const moveTh = (a, b, who) => { const d = H.midi(b) - H.midi(a); return `${who}${d > 0 ? 'ขึ้น' : d < 0 ? 'ลง' : 'อยู่กับที่'}${d ? ` จาก ${show(a)} ไป ${show(b)}` : `ที่ ${show(a)}`}`; };
  const numTh = (n) => (n > 8 ? `${n} (คือคู่ ${((n - 1) % 7) + 1 === 1 ? 8 : ((n - 1) % 7) + 1} ที่ห่างออกไปอีก ${Math.floor((n - 2) / 7)} ออกเทฟ)` : String(n));
  G.hMotion = () => until(() => {
    const key = pick(MAJ_EASY), ty = pick(['par', 'sim', 'con', 'obl']);
    const dS = H.dia('E4') + Math.floor(Math.random() * 9), dB = H.dia('G2') + Math.floor(Math.random() * 9);
    const s1 = noteAtDia(key, dS), b1 = noteAtDia(key, dB);
    const mv = () => pick([-4, -3, -2, -1, 1, 2, 3, 4]);
    let ms = mv(), mb = mv();
    if (ty === 'obl') { if (chance(0.5)) ms = 0; else mb = 0; }
    const s2 = noteAtDia(key, dS + ms), b2 = noteAtDia(key, dB + mb);
    if (H.midi(s2) < H.midi('C4') || H.midi(s2) > H.midi('G5') || H.midi(b2) < H.midi('E2') || H.midi(b2) > H.midi('C4')) return null;
    if (!consonant(b1, s1) || !consonant(b2, s2)) return null;
    const n1 = H.interval(b1, s1).num, n2 = H.interval(b2, s2).num;
    const sS = Math.sign(H.midi(s2) - H.midi(s1)), sB = Math.sign(H.midi(b2) - H.midi(b1));
    let got;
    if (!sS && !sB) return null;
    if (!sS || !sB) got = 'obl'; else if (sS !== sB) got = 'con';
    else if (n1 === n2) got = [3, 6, 10].indexOf(n1) >= 0 ? 'par' : null;
    else got = [5, 8, 1].indexOf(H.interval(b2, s2).simple) >= 0 ? null : 'sim';
    if (got !== ty) return null;
    const pic = { grand: true, key, chords: [{ s: s1, b: b1, dur: 'h' }, { s: s2, b: b2, dur: 'h' }, { bar: 'final' }], keyLabel: false };
    if (H.check({ key, chords: [{ s: s1, b: b1 }, { s: s2, b: b2 }] }).length) return null;
    return {
      tag: TAG.vl, q: 'โซปราโนกับเบสเคลื่อนที่แบบใด', c: [MOT[ty]].concat(['par', 'sim', 'con', 'obl'].filter((x) => x !== ty).map((x) => MOT[x])),
      ex: { th: [moveTh(s1, s2, 'โซปราโน'), moveTh(b1, b2, 'เบส'), n1 === n2 ? `ระยะห่างระหว่างสองแนวเป็นคู่ ${numTh(n1)} ทั้งสองครั้ง` : `ระยะห่างระหว่างสองแนวเปลี่ยนจากคู่ ${numTh(n1)} เป็นคู่ ${numTh(n2)}`, `จึงเป็นการเคลื่อนที่แบบ${MOT_NAME[ty]}`].join('\n') },
      notation: pic,
    };
  }, () => ({ tag: TAG.vl, q: 'โซปราโนกับเบสเคลื่อนที่แบบใด', c: [MOT.con, MOT.par, MOT.sim, MOT.obl], ex: { th: 'โซปราโนขึ้น จาก E5 ไป F5\nเบสลง จาก C3 ไป A2\nระยะห่างระหว่างสองแนวเปลี่ยนจากคู่ 17 เป็นคู่ 20\nจึงเป็นการเคลื่อนที่แบบสวนทาง' }, notation: { grand: true, key: 'C', chords: [{ s: 'E5', b: 'C3', dur: 'h' }, { s: 'F5', b: 'A2', dur: 'h' }, { bar: 'final' }], keyLabel: false } }), 'hMotion');

  const FP_PAIRS = { major: [['I', 'ii'], ['IV', 'V'], ['V', 'vi'], ['I', 'V'], ['I', 'IV'], ['ii', 'V'], ['vi', 'V']], minor: [['iv', 'V'], ['V', 'VI'], ['i', 'iv'], ['i', 'V']] };
  const PAIRS6 = [['s', 'a'], ['s', 't'], ['s', 'b'], ['a', 't'], ['a', 'b'], ['t', 'b']];
  const pairTh = (u, l) => `${VT[u]}กับ${VT[l]}`;
  /** วิธีเชื่อมสองคอร์ดที่ไม่มีปัญหา โดยคงคอร์ดแรกไว้ */
  function cleanJoin(key, rn1, rn2, v1, list) {
    const cl = list ? clean(list) : [];
    if (cl.length) return [Object.assign(v4(v1), { rn: rn1 }), Object.assign(v4(pick(cl).v2), { rn: rn2 })];
    const r = prog(key, [rn1, rn2], { first: v1, rand: 0 });
    return r ? r.chords : null;
  }
  const afterTh = (c1, c2, u, l) => {
    const mu = H.midi(c2[u]) - H.midi(c1[u]), ml = H.midi(c2[l]) - H.midi(c1[l]);
    if (!mu && !ml) return 'อยู่กับที่ทั้งสองแนว';
    if (!mu || !ml) return 'มีแนวหนึ่งอยู่กับที่';
    const d = Math.abs(H.midi(c2[u]) - H.midi(c2[l])) % 12;
    if (d === 7 || d === 0) return 'เดินสวนทางกัน';
    return 'เปลี่ยนเป็นคู่ ' + H.interval(c2[l], c2[u]).simple;
  };
  G.hFindParallel = () => until(() => {
    const key = anyKey(), pr = pick(FP_PAIRS[mode(key)]), useClean = chance(0.25);
    const P = H.pairs(key, pr[0], pr[1]); if (!P) return null;
    const L = useClean ? clean(P.list) : oneProblem(P.list, ['par5', 'par8']);
    if (!L.length) return null;
    const e = pick(L), c1 = Object.assign(v4(P.v1), { rn: pr[0] }), c2 = Object.assign(v4(e.v2), { rn: pr[1] });
    const NONE = 'ไม่มีคู่ขนานต้องห้าม';
    let c, lines, img;
    if (!useClean) {
      const p = e.problems[0], u = p.voices[0], l = p.voices[1], n = p.type === 'par5' ? '5' : '8';
      c = choices(pairTh(u, l), shuffle(PAIRS6.filter((x) => !(x[0] === u && x[1] === l))).slice(0, 2).map((x) => pairTh(x[0], x[1])).concat([NONE]));
      lines = [p.th, `ทั้งสองแนวขยับไปทิศเดียวกัน และยังห่างกันเป็นคู่ ${n} เหมือนเดิม`, `แนวคู่ที่เดินขนานคือ${pairTh(u, l)}`];
      img = [{ n: hlPicture(key, c1, c2, [u, l], 'red'), cap: 'สองแนวที่เดินขนานกัน' }];
      const cj = cleanJoin(key, pr[0], pr[1], P.v1, P.list);
      if (cj) img.push({ n: grandOf(key, cj, { rn: true }), cap: 'เชื่อมสองคอร์ดเดียวกันโดยไม่มีคู่ขนาน' });
    } else {
      c = choices(NONE, shuffle(PAIRS6).map((x) => pairTh(x[0], x[1])));
      const perf = PAIRS6.filter((x) => { const d = Math.abs(H.midi(c1[x[0]]) - H.midi(c1[x[1]])) % 12; return d === 7 || d === 0; });
      lines = [perf.length ? `ในคอร์ดแรก ${perf.map((x) => { const d = Math.abs(H.midi(c1[x[0]]) - H.midi(c1[x[1]])) % 12; return pairTh(x[0], x[1]) + 'ห่างกันเป็นคู่ ' + (d === 7 ? '5' : '8'); }).join(' และ')}` : 'ในคอร์ดแรกไม่มีแนวคู่ใดห่างกันเป็นคู่ 5 หรือคู่ 8',
        perf.length ? 'เมื่อไปคอร์ดที่สอง ' + perf.map((x) => pairTh(x[0], x[1]) + afterTh(c1, c2, x[0], x[1])).join(' และ') : 'สองคอร์ดนี้จึงไม่มีทางเกิดคู่ 5 ขนานหรือคู่ 8 ขนาน', `จึงตอบว่า${NONE}`];
    }
    return {
      tag: TAG.vl, q: 'ในสองคอร์ดนี้ แนวคู่ใดเดินเป็นคู่ 5 ขนานหรือคู่ 8 ขนาน', c,
      ex: Object.assign({ th: lines.join('\n') }, img ? { img } : {}),
      notation: grandOf(key, [c1, c2], { rn: true }),
    };
  }, () => { const c1 = { s: 'G4', a: 'E4', t: 'C4', b: 'C3', rn: 'I' }, c2 = { s: 'A4', a: 'F4', t: 'D4', b: 'D3', rn: 'ii' }; return { tag: TAG.vl, q: 'ในสองคอร์ดนี้ แนวคู่ใดเดินเป็นคู่ 5 ขนานหรือคู่ 8 ขนาน', c: ['โซปราโนกับเบส', 'อัลโตกับเทเนอร์', 'โซปราโนกับอัลโต', 'ไม่มีคู่ขนานต้องห้าม'], ex: { th: 'แนวโซปราโนกับแนวเบสเดินเป็นคู่ 5 ขนาน จาก C3 กับ G4 ไป D3 กับ A4\nทั้งสองแนวขยับไปทิศเดียวกัน และยังห่างกันเป็นคู่ 5 เหมือนเดิม\nแนวคู่ที่เดินขนานคือโซปราโนกับเบส' }, notation: grandOf('C', [c1, c2], { rn: true }) }; }, 'hFindParallel');

  const commonTones = (a, b) => a.tones.filter((t) => b.tones.indexOf(t) >= 0);
  const CT_RNS = { major: ['I', 'ii', 'iii', 'IV', 'V', 'vi'], minor: ['i', 'III', 'iv', 'V', 'VI'] };
  /** ทางเดินคอร์ดที่เดินตามแผนผังของบทที่ 6 (I ไปได้ทุกคอร์ด) · โจทย์ที่ให้ "เชื่อม" หรือ "เดินจาก…ไป" ใช้เฉพาะคู่ในตารางนี้ จะได้ไม่มีตัวอย่างที่เดินย้อนแผนผัง เช่น V ไป iii หรือ IV ไป vi */
  const FLOW = { major: { I: ['ii', 'iii', 'IV', 'V', 'vi'], iii: ['vi', 'IV'], vi: ['ii', 'IV'], IV: ['V', 'ii', 'I'], ii: ['V'], V: ['I', 'vi'] },
    minor: { i: ['III', 'iv', 'V', 'VI'], III: ['VI', 'iv'], VI: ['iv'], iv: ['V', 'i'], V: ['i', 'VI'] } };
  const flowOK = (key, a, b) => ((FLOW[mode(key)] || {})[a] || []).indexOf(b) >= 0;
  const letterDist = (r1, r2) => (LET.indexOf(r2.charAt(0)) - LET.indexOf(r1.charAt(0)) + 7) % 7;
  const patternCount = (st) => (st === 3 || st === 4 ? 1 : st === 2 || st === 5 ? 2 : 0);
  const distTh = (st) => (st === 3 || st === 4 ? 'คู่ 4 หรือคู่ 5' : st === 2 || st === 5 ? 'คู่ 3 หรือคู่ 6' : 'คู่ 2');
  const CT_C = ['ไม่มีโน้ตร่วม', '1 ตัว', '2 ตัว', '3 ตัว'];
  G.hCommonTone = () => until(() => {
    const key = anyKey(), rs = shuffle(CT_RNS[mode(key)]).slice(0, 2), a = H.chord(key, rs[0]), b = H.chord(key, rs[1]);
    const ct = commonTones(a, b), st = letterDist(a.root, b.root), pat = patternCount(st);
    const lines = [`${rnT(rs[0])} มีโน้ต ${tonesText(a.tones)} และ ${rnT(rs[1])} มีโน้ต ${tonesText(b.tones)}`,
      ct.length ? `โน้ตที่มีทั้งสองคอร์ดคือ ${ct.map(show).join(' กับ ')}` : 'ไม่มีโน้ตตัวใดอยู่ในทั้งสองคอร์ด',
      `โน้ตรากของสองคอร์ดนี้ห่างกัน${distTh(st)}`, 'หลักจำคือ รากห่างกันคู่ 4 หรือคู่ 5 มีโน้ตร่วม 1 ตัว รากห่างกันคู่ 3 หรือคู่ 6 มี 2 ตัว และรากห่างกันคู่ 2 ไม่มีโน้ตร่วมเลย'];
    if (pat !== ct.length) lines.push(`ข้อนี้มีโน้ตร่วมน้อยกว่าปกติ เพราะคอร์ด V ในคีย์ไมเนอร์ใช้ลีดดิงโน้ต ${show(H.keyInfo(key).lt)} ที่ยกขึ้นครึ่งเสียง`);
    lines.push(`จึงตอบว่า${ans(CT_C[ct.length])}`);
    return { tag: TAG.vl, q: `คอร์ด ${rnT(rs[0])} (${chordName(a)}) กับ ${rnT(rs[1])} (${chordName(b)}) ในคีย์ ${keyName(key)} มีโน้ตร่วมกันกี่ตัว`,
      c: [CT_C[ct.length]].concat(CT_C.filter((_, i) => i !== ct.length)),
      ex: { th: lines.join('\n'), tip: 'เวลาเชื่อมสองคอร์ด ให้แนวที่ร้องโน้ตร่วมอยู่กับที่ก่อน แล้วค่อยขยับแนวที่เหลือ' } };
  }, () => ({ tag: TAG.vl, q: 'คอร์ด I (C major) กับ IV (F major) ในคีย์ C major มีโน้ตร่วมกันกี่ตัว', c: ['1 ตัว', 'ไม่มีโน้ตร่วม', '2 ตัว', '3 ตัว'], ex: { th: 'I มีโน้ต C E G และ IV มีโน้ต F A C\nโน้ตที่มีทั้งสองคอร์ดคือ C\nจึงตอบว่า 1 ตัว' } }), 'hCommonTone');

  const VLE = { par5: 'มีคู่ 5 ขนาน', par8: 'มีคู่ 8 ขนาน', lt: 'ลีดดิงโน้ตในแนวนอกไม่ได้ขึ้นไปหาโทนิก', aug2: 'มีแนวที่เดินเป็นคู่ 2 ออกเมนเต็ด', leap: 'มีแนวที่กระโดดกว้างเกินไป', direct: 'โซปราโนกระโดดเข้าหาคู่ 5 หรือคู่ 8 กับเบสในทิศเดียวกัน', none: 'ไม่มีข้อผิดพลาด' };
  const VLE_RULE = {
    par5: 'สองแนวที่ห่างกันเป็นคู่ 5 แล้วเดินไปทิศเดียวกันจนเป็นคู่ 5 อีก จะฟังกลืนเป็นเสียงเดียว จึงห้ามใช้',
    par8: 'สองแนวที่ห่างกันเป็นคู่ 8 หรือคู่ 1 แล้วเดินไปทิศเดียวกันจนเป็นขั้นคู่เดิมอีก จะฟังเป็นแนวเดียวกัน จึงห้ามใช้',
    lt: 'ลีดดิงโน้ตในแนวโซปราโนหรือเบสต้องขึ้นครึ่งเสียงไปหาโทนิกเสมอ',
    aug2: 'ในคีย์ไมเนอร์ ขั้นที่ 6 กับขั้นที่ 7 ที่ยกขึ้นห่างกันเป็นคู่ 2 ออกเมนเต็ด ซึ่งร้องยาก จึงให้แนวนั้นเดินทางอื่น',
    leap: 'แนวเสียงไม่ควรกระโดดเกิน 1 ออกเทฟ หรือกระโดดคู่ 7',
    direct: 'ถ้าโซปราโนกับเบสไปทิศเดียวกันเข้าหาคู่ 5 หรือคู่ 8 โซปราโนต้องเดินทีละขั้น ห้ามกระโดด',
  };
  const VLE_TYPES = { par5: ['par5'], par8: ['par8'], lt: ['lt'], aug2: ['aug2'], leap: ['leap'], direct: ['direct5', 'direct8'] };
  G.hVLError = () => until(() => {
    const key = anyKey(), minor = isMinor(key), useClean = chance(1 / 6);
    const ty = useClean ? 'none' : pick(['par5', 'par8', 'lt', 'aug2', 'leap', 'direct'].filter((t) => t !== 'aug2' || minor));
    const tonic = minor ? 'i' : 'I';
    const pool = ty === 'lt' ? [['V', tonic]] : ty === 'aug2' ? [['iv', 'V'], ['ii°6', 'V']] : FP_PAIRS[mode(key)].concat([['V', tonic]]);
    const pr = pick(pool), P = H.pairs(key, pr[0], pr[1]); if (!P) return null;
    const L = useClean ? clean(P.list) : oneProblem(P.list, VLE_TYPES[ty]);
    if (!L.length) return null;
    const e = pick(L), c1 = Object.assign(v4(P.v1), { rn: pr[0] }), c2 = Object.assign(v4(e.v2), { rn: pr[1] });
    const others = ['par5', 'par8', 'lt', 'aug2', 'leap', 'direct'].filter((t) => t !== ty);
    const wr = ty === 'none' ? shuffle(others).map((t) => VLE[t]) : [VLE.none].concat(shuffle(others).map((t) => VLE[t]));
    let lines, img;
    if (ty === 'none') lines = ['ตรวจครบแล้วทั้งคู่ 5 ขนานและคู่ 8 ขนาน ลีดดิงโน้ต การกระโดดของแต่ละแนว และคู่ 2 ออกเมนเต็ด', 'ทุกแนวของทั้งสองคอร์ดอยู่ในช่วงเสียง ไม่ไขว้กัน และไม่มีแนวคู่ใดเดินขนานเป็นคู่ 5 หรือคู่ 8', `จึงตอบว่า${VLE.none}`];
    else {
      const p = e.problems[0];
      lines = [p.th, VLE_RULE[ty], `จึงตอบว่า${VLE[ty]}`];
      img = [{ n: hlPicture(key, c1, c2, p.voices, 'red'), cap: 'แนวที่ผิด' }];
      const cj = cleanJoin(key, pr[0], pr[1], P.v1, P.list);
      if (cj) img.push({ n: grandOf(key, cj, { rn: true }), cap: 'แบบที่แก้แล้ว' });
    }
    return {
      tag: TAG.vl, q: `การเชื่อมสองคอร์ดนี้ในคีย์ ${keyName(key)} มีข้อผิดพลาดข้อใด`, c: choices(VLE[ty], wr),
      ex: Object.assign({ th: lines.join('\n') }, img ? { img } : {}),
      notation: grandOf(key, [c1, c2], { rn: true }),
    };
  }, () => G.hFindParallel(), 'hVLError');

  G.hLTResolve = () => until(() => {
    const key = anyKey(), ki = H.keyInfo(key), inBass = chance(0.4), rn = inBass ? 'V6' : 'V';
    const L = H.voicings(key, rn).filter((v) => pcOf(inBass ? v.b : v.s) === ki.lt); if (!L.length) return null;
    const v = pick(L), x = inBass ? 'b' : 's', LT = show(ki.lt), T = show(ki.tonic);
    const d5 = show(ki.scale[4]), d3 = show(ki.scale[2]), I = isMinor(key) ? 'i' : 'I';
    const c = { s: v.s, a: v.a, t: v.t, b: v.b, rn, hl: x, hlc: 'blue' };
    return {
      tag: TAG.vl, q: `โน้ต ${LT} ในแนว${VT[x]}เป็นลีดดิงโน้ตของคีย์ ${keyName(key)} ถ้าคอร์ดถัดไปคือ ${I} โน้ตนี้ต้องไปที่โน้ตใด`,
      c: [`${T} โดยขึ้นครึ่งเสียง`, `${d5} โดยลงคู่ 3`, `${d3} โดยกระโดดขึ้น`, `อยู่ที่ ${LT} ตามเดิม`],
      ex: { th: [`${LT} อยู่ต่ำกว่าโทนิก ${T} ครึ่งเสียง จึงมีแรงดึงขึ้นไปหาโทนิก`, `เมื่อลีดดิงโน้ตอยู่ในแนวนอก คือโซปราโนหรือเบส ต้องขึ้นครึ่งเสียงไปหา ${T} เสมอ`, `มีเพียงแนวใน คืออัลโตหรือเทเนอร์ ที่ยอมให้ลงคู่ 3 ไปหาโน้ต ${d5} ซึ่งเป็นโน้ตตัวที่ 5 ของคอร์ดโทนิกได้`, `จึงตอบว่า ${T} โดยขึ้นครึ่งเสียง`].join('\n') },
      notation: grandOf(key, [c], { rn: true }),
    };
  }, () => ({ tag: TAG.vl, q: 'โน้ต B ในแนวโซปราโนเป็นลีดดิงโน้ตของคีย์ C major ถ้าคอร์ดถัดไปคือ I โน้ตนี้ต้องไปที่โน้ตใด', c: ['C โดยขึ้นครึ่งเสียง', 'G โดยลงคู่ 3', 'E โดยกระโดดขึ้น', 'อยู่ที่ B ตามเดิม'], ex: { th: 'B อยู่ต่ำกว่าโทนิก C ครึ่งเสียง จึงมีแรงดึงขึ้นไปหาโทนิก\nเมื่อลีดดิงโน้ตอยู่ในแนวนอก คือโซปราโนหรือเบส ต้องขึ้นครึ่งเสียงไปหา C เสมอ\nจึงตอบว่า C โดยขึ้นครึ่งเสียง' }, notation: grandOf('C', [{ s: 'B4', a: 'G4', t: 'D4', b: 'G2', rn: 'V', hl: 's', hlc: 'blue' }], { rn: true }) }), 'hLTResolve');

  const CR = { one: 'ให้แนวที่ร้องโน้ตร่วมอยู่กับที่ แล้วขยับอีกสองแนวทีละขั้น', two: 'ให้สองแนวที่ร้องโน้ตร่วมอยู่กับที่ แล้วขยับแนวที่เหลือทีละขั้น', zero: 'ให้สามแนวบนเดินสวนทางกับเบส ไปหาโน้ตของคอร์ดใหม่ที่ใกล้ที่สุด', bad: 'ให้ทุกแนวขยับตามเบสไปทิศเดียวกันเป็นระยะเท่ากัน' };
  G.hConnectRule = () => until(() => {
    const key = anyKey(), rs = shuffle(CT_RNS[mode(key)]).slice(0, 2), a = H.chord(key, rs[0]), b = H.chord(key, rs[1]);
    if (!flowOK(key, rs[0], rs[1])) return null;
    const ct = commonTones(a, b), st = letterDist(a.root, b.root);
    if (patternCount(st) !== ct.length) return null;
    const k = ct.length === 1 ? 'one' : ct.length === 2 ? 'two' : 'zero';
    const why = { one: 'โน้ตร่วมที่อยู่กับที่ช่วยยึดเสียงไว้ และสองแนวที่ขยับทีละขั้นไม่มีโอกาสเกิดคู่ขนาน', two: 'สองแนวที่อยู่กับที่เชื่อมสองคอร์ดไว้แน่น แนวที่เหลือขยับเพียงขั้นเดียว จึงเรียบที่สุด', zero: 'เมื่อไม่มีโน้ตร่วม การให้แนวบนเดินสวนทางกับเบสเป็นวิธีเลี่ยงคู่ 5 ขนานและคู่ 8 ขนาน' }[k];
    return {
      tag: TAG.vl, q: `จะเชื่อม ${rnT(rs[0])} ไป ${rnT(rs[1])} ในคีย์ ${keyName(key)} โดยทั้งสองคอร์ดอยู่ในรูปพื้นต้น วิธีใดเดินแนวเสียงได้เรียบและปลอดภัยที่สุด`,
      c: [CR[k]].concat(['one', 'two', 'zero', 'bad'].filter((x) => x !== k).map((x) => CR[x])),
      ex: { th: [`โน้ตรากคือ ${show(a.root)} กับ ${show(b.root)} ห่างกัน${distTh(st)} ${ct.length ? 'และมีโน้ตร่วม ' + ct.length + ' ตัว คือ ' + ct.map(show).join(' กับ ') : 'และไม่มีโน้ตร่วมเลย'}`, why,
        'ส่วนการให้ทุกแนวขยับตามเบสไปทิศเดียวกันเป็นระยะเท่ากันจะทำให้เกิดคู่ 5 ขนานและคู่ 8 ขนาน จึงใช้ไม่ได้เลย', `วิธีที่เหมาะคือ${CR[k]}`].join('\n') },
    };
  }, () => ({ tag: TAG.vl, q: 'จะเชื่อม I ไป IV ในคีย์ C major โดยทั้งสองคอร์ดอยู่ในรูปพื้นต้น วิธีใดเดินแนวเสียงได้เรียบและปลอดภัยที่สุด', c: [CR.one, CR.two, CR.zero, CR.bad], ex: { th: 'โน้ตรากคือ C กับ F ห่างกันคู่ 4 หรือคู่ 5 และมีโน้ตร่วม 1 ตัว คือ C\nโน้ตร่วมที่อยู่กับที่ช่วยยึดเสียงไว้\nวิธีที่เหมาะคือ' + CR.one } }), 'hConnectRule');

  /* =========================================================
     บทที่ 5 คอร์ดหลัก I IV V และเคเดนซ์
     ========================================================= */
  const CAD = { PAC: 'เพอร์เฟกต์ออเทนติกเคเดนซ์ (PAC)', IAC: 'อิมเพอร์เฟกต์ออเทนติกเคเดนซ์ (IAC)', HC: 'ฮาล์ฟเคเดนซ์ (HC)', PC: 'เพลกัลเคเดนซ์ (PC)', DC: 'ดีเซปทีฟเคเดนซ์ (DC)' };
  const ABRSM = { PAC: 'ระบบ ABRSM เรียกทั้ง PAC และ IAC ว่า perfect cadence', IAC: 'ระบบ ABRSM เรียกทั้ง PAC และ IAC ว่า perfect cadence', HC: 'ระบบ ABRSM เรียกว่า imperfect cadence', PC: 'ระบบ ABRSM เรียกว่า plagal cadence เช่นกัน', DC: 'ระบบ ABRSM เรียกว่า interrupted cadence' };
  const CT_POOL = {
    major: [['PAC', 'I IV V I', 1], ['PAC', 'I ii6 V I', 1], ['PAC', 'IV V7 I', 1], ['IAC', 'I IV V I', 3], ['IAC', 'I ii6 V I', 5], ['IAC', 'IV V7 I', 3], ['IAC', 'I IV V I', 5], ['IAC', 'I IV vii°6 I'],
      ['HC', 'I IV V'], ['HC', 'I ii6 V'], ['HC', 'I vi V'], ['PC', 'I IV I'], ['PC', 'V I IV I'], ['DC', 'I IV V vi'], ['DC', 'I ii6 V vi']],
    minor: [['PAC', 'i iv V i', 1], ['PAC', 'i ii°6 V i', 1], ['IAC', 'i iv V i', 3], ['IAC', 'i ii°6 V i', 5], ['HC', 'i iv V'], ['HC', 'i iv6 V'], ['PC', 'i iv i'], ['DC', 'i iv V VI']],
  };
  function cadFeature(key, ty, p, l) {
    const ki = H.keyInfo(key), top = show(pcOf(l.s)), cp = H.chord(key, p.rn), cl = H.chord(key, l.rn);
    if (ty === 'PAC') return `คอร์ด ${rnT(p.rn)} ไป ${rnT(l.rn)} ทั้งสองคอร์ดอยู่ในรูปพื้นต้น และโซปราโนจบที่โทนิก ${top} จึงเป็น PAC`;
    if (ty === 'IAC') return cp.parts.num === 'vii' ? `คอร์ดก่อนสุดท้ายเป็น ${rnT(p.rn)} ไม่ใช่ V ในรูปพื้นต้น จึงเป็น IAC แม้จะจบที่ ${rnT(l.rn)}` : `ทั้งสองคอร์ดอยู่ในรูปพื้นต้น แต่โซปราโนจบที่ ${top} ซึ่งไม่ใช่โทนิก ${show(ki.tonic)} จึงเป็น IAC`;
    if (ty === 'HC') return `วลีหยุดที่คอร์ด ${rnT(l.rn)} ฟังค้างเหมือนยังไม่จบ จึงเป็นฮาล์ฟเคเดนซ์ (HC)`;
    if (ty === 'PC') return `คอร์ด ${rnT(p.rn)} ไป ${rnT(l.rn)} เป็นการจบแบบนุ่ม ๆ ที่ไม่ผ่านคอร์ด V จึงเป็นเพลกัลเคเดนซ์ (PC)`;
    return `คอร์ด V ไปหา ${rnT(l.rn)} แทนที่จะไป ${isMinor(key) ? 'i' : 'I'} ฟังเหมือนถูกหลอก จึงเป็นดีเซปทีฟเคเดนซ์ (DC)`;
  }
  G.hCadenceType = () => until(() => {
    const key = anyKey(), it = pick(CT_POOL[mode(key)]), ty = it[0], rns = it[1].split(' ');
    const r = prog(key, rns, it[2] ? { lastSop: it[2] } : {}); if (!r) return null;
    const n = r.chords.length, p = r.chords[n - 2], l = r.chords[n - 1];
    if (H.cadence(key, p, l) !== ty) return null;
    const others = shuffle(['PAC', 'IAC', 'HC', 'PC', 'DC'].filter((x) => x !== ty)).slice(0, 3);
    return {
      tag: TAG.cad, q: `วลีนี้อยู่ในคีย์ ${keyName(key)} สองคอร์ดสุดท้ายเป็นเคเดนซ์ชนิดใด`, c: [CAD[ty]].concat(others.map((x) => CAD[x])),
      ex: { th: [`สองคอร์ดสุดท้ายคือ ${chordName(H.chord(key, p.rn))} ไป ${chordName(H.chord(key, l.rn))} หรือ ${rnT(p.rn)} ไป ${rnT(l.rn)}`, cadFeature(key, ty, p, l), ABRSM[ty]].join('\n'),
        img: [{ n: grandOf(key, r.chords, { rn: true }), cap: `วลีเดียวกันพร้อมเลขโรมันในคีย์ ${keyName(key)}` }] },
      notation: grandOf(key, r.chords, { keyLabel: false }),
    };
  }, () => { const ch = [{ s: 'E5', a: 'G4', t: 'C4', b: 'C3', rn: 'I' }, { s: 'D5', a: 'G4', t: 'B3', b: 'G2', rn: 'V' }, { s: 'C5', a: 'G4', t: 'E4', b: 'C3', rn: 'I' }]; return { tag: TAG.cad, q: 'วลีนี้อยู่ในคีย์ C major สองคอร์ดสุดท้ายเป็นเคเดนซ์ชนิดใด', c: [CAD.PAC, CAD.IAC, CAD.HC, CAD.DC], ex: { th: 'สองคอร์ดสุดท้ายคือ G major ไป C major หรือ V ไป I\nคอร์ด V ไป I ทั้งสองคอร์ดอยู่ในรูปพื้นต้น และโซปราโนจบที่โทนิก C จึงเป็น PAC\n' + ABRSM.PAC, img: [{ n: grandOf('C', ch, { rn: true }), cap: 'วลีเดียวกันพร้อมเลขโรมันในคีย์ C major' }] }, notation: grandOf('C', ch, { keyLabel: false }) }; }, 'hCadenceType');

  const PI_C = { PAC: 'PAC เพราะทั้งสองคอร์ดอยู่ในรูปพื้นต้น และโซปราโนจบที่โทนิก', sop: 'IAC เพราะโซปราโนไม่ได้จบที่โทนิก', pos: 'IAC เพราะมีคอร์ดที่ไม่ได้อยู่ในรูปพื้นต้น หรือใช้ vii° แทน V' };
  G.hPacIac = () => until(() => {
    const key = anyKey(), minor = isMinor(key), I = minor ? 'i' : 'I', IV = minor ? 'iv' : 'IV', ty = pick(['PAC', 'sop', 'pos']);
    let rns, ls;
    if (ty === 'PAC') { rns = pick([['V', I], ['V7', I], [IV, 'V', I], [I, 'V7', I]]); ls = 1; }
    else if (ty === 'sop') { rns = pick([[IV, 'V', I], ['V', I], [I, 'V', I]]); ls = pick([3, 5]); }
    else { rns = pick([[I, 'V6', I], [I, 'V43', I], [I, 'vii°6', I], [IV, 'V', I + '6'], ['V6', I]]); ls = 1; }
    const r = prog(key, rns, { lastSop: ls }); if (!r) return null;
    const n = r.chords.length, p = r.chords[n - 2], l = r.chords[n - 1], cad = H.cadence(key, p, l);
    if (cad !== (ty === 'PAC' ? 'PAC' : 'IAC')) return null;
    const cp = H.chord(key, p.rn), cl = H.chord(key, l.rn), top = pcOf(l.s), T = H.keyInfo(key).tonic;
    const rootPos = cp.inv === 0 && cl.inv === 0 && cp.parts.num === 'V';
    const l1 = rootPos ? `เงื่อนไขแรก คอร์ด ${rnT(p.rn)} และ ${rnT(l.rn)} อยู่ในรูปพื้นต้นทั้งคู่ และคอร์ดก่อนสุดท้ายเป็น V`
      : cp.parts.num === 'vii' ? `เงื่อนไขแรก คอร์ดก่อนสุดท้ายเป็น ${rnT(p.rn)} ซึ่งใช้ vii° แทน V จึงไม่ผ่าน` : `เงื่อนไขแรก คอร์ด ${rnT(cp.inv ? p.rn : l.rn)} ไม่ได้อยู่ในรูปพื้นต้น จึงไม่ผ่าน`;
    const l2 = `เงื่อนไขที่สอง โซปราโนจบที่ ${show(top)} ซึ่ง${top === T ? 'เป็นโทนิก จึงผ่าน' : 'ไม่ใช่โทนิก ' + show(T) + ' จึงไม่ผ่าน'}`;
    return {
      tag: TAG.cad, q: `วลีนี้ในคีย์ ${keyName(key)} จบด้วยออเทนติกเคเดนซ์ เป็น PAC หรือ IAC`,
      c: [PI_C[ty]].concat(['PAC', 'sop', 'pos'].filter((x) => x !== ty).map((x) => PI_C[x])),
      ex: { th: [l1, l2, ty === 'PAC' ? 'ผ่านทั้งสองเงื่อนไข จึงเป็น PAC' : `ไม่ผ่านเงื่อนไข${ty === 'sop' ? 'ที่สอง' : 'แรก'} จึงเป็น IAC`].join('\n') },
      notation: grandOf(key, r.chords, { rn: true }),
    };
  }, () => { const ch = [{ s: 'D5', a: 'G4', t: 'B3', b: 'G2', rn: 'V' }, { s: 'C5', a: 'G4', t: 'E4', b: 'C3', rn: 'I' }]; return { tag: TAG.cad, q: 'วลีนี้ในคีย์ C major จบด้วยออเทนติกเคเดนซ์ เป็น PAC หรือ IAC', c: [PI_C.PAC, PI_C.sop, PI_C.pos], ex: { th: 'เงื่อนไขแรก คอร์ด V และ I อยู่ในรูปพื้นต้นทั้งคู่ และคอร์ดก่อนสุดท้ายเป็น V\nเงื่อนไขที่สอง โซปราโนจบที่ C ซึ่งเป็นโทนิก จึงผ่าน\nผ่านทั้งสองเงื่อนไข จึงเป็น PAC' }, notation: grandOf('C', ch, { rn: true }) }; }, 'hPacIac');

  G.hCadenceChords = () => until(() => {
    const key = anyKey(), minor = isMinor(key);
    const nm = (rn) => chordName(H.chord(key, rn));
    const I = minor ? 'i' : 'I', IV = minor ? 'iv' : 'IV', vi = minor ? 'VI' : 'vi';
    const C = { aut: `${nm('V')} ไป ${nm(I)}`, half: `${nm(IV)} ไป ${nm('V')}`, pl: `${nm(IV)} ไป ${nm(I)}`, dec: `${nm('V')} ไป ${nm(vi)}` };
    const NAME = { aut: 'ออเทนติกเคเดนซ์', half: 'ฮาล์ฟเคเดนซ์ที่มาจากคอร์ด IV', pl: 'เพลกัลเคเดนซ์', dec: 'ดีเซปทีฟเคเดนซ์' };
    const RN = { aut: `V ไป ${I}`, half: `${IV} ไป V`, pl: `${IV} ไป ${I}`, dec: `V ไป ${vi}` };
    const k = pick(['aut', 'half', 'pl', 'dec']);
    return {
      tag: TAG.cad, q: `ในคีย์ ${keyName(key)} ${NAME[k]}${sp(NAME[k])}ใช้คอร์ดคู่ใด`, c: [C[k]].concat(['aut', 'half', 'pl', 'dec'].filter((x) => x !== k).map((x) => C[x])),
      ex: { th: [`ออเทนติกเคเดนซ์คือ ${RN.aut} ฮาล์ฟเคเดนซ์ที่มาจาก ${IV} คือ ${RN.half} เพลกัลเคเดนซ์คือ ${RN.pl} และดีเซปทีฟเคเดนซ์คือ ${RN.dec}`,
        `ในคีย์ ${keyName(key)} คอร์ด ${I} คือ ${nm(I)} คอร์ด ${IV} คือ ${nm(IV)} คอร์ด V คือ ${nm('V')} และคอร์ด ${vi} คือ ${nm(vi)}`, `${NAME[k]}${sp(NAME[k])}จึงใช้ ${C[k]}`].join('\n') },
    };
  }, () => ({ tag: TAG.cad, q: 'ในคีย์ C major เพลกัลเคเดนซ์ใช้คอร์ดคู่ใด', c: ['F major ไป C major', 'G major ไป C major', 'F major ไป G major', 'G major ไป A minor'], ex: { th: 'เพลกัลเคเดนซ์คือ IV ไป I\nในคีย์ C major คอร์ด IV คือ F major และคอร์ด I คือ C major\nเพลกัลเคเดนซ์จึงใช้ F major ไป C major' } }), 'hCadenceChords');

  const CN_ITEMS = [
    ['ระบบ ABRSM เรียก V ไป I ว่า perfect cadence ตำราแบบอเมริกันเรียกว่าอะไร', 'authentic cadence', 'us'],
    ['ระบบ ABRSM เรียกเคเดนซ์ที่จบที่คอร์ด V ว่า imperfect cadence ตำราแบบอเมริกันเรียกว่าอะไร', 'half cadence', 'us'],
    ['ระบบ ABRSM เรียก V ไป vi ว่า interrupted cadence ตำราแบบอเมริกันเรียกว่าอะไร', 'deceptive cadence', 'us'],
    ['half cadence ของตำราแบบอเมริกัน ตรงกับชื่อใดในระบบ ABRSM', 'imperfect cadence', 'uk'],
    ['deceptive cadence ของตำราแบบอเมริกัน ตรงกับชื่อใดในระบบ ABRSM', 'interrupted cadence', 'uk'],
    ['imperfect authentic cadence หรือ IAC หมายถึงเคเดนซ์แบบใด', 'V ไป I ที่โซปราโนไม่ได้จบที่โทนิก หรือมีคอร์ดที่ไม่ได้อยู่ในรูปพื้นต้น', 'iac'],
  ];
  const CN_W = { us: ['authentic cadence', 'half cadence', 'plagal cadence', 'deceptive cadence'], uk: ['perfect cadence', 'imperfect cadence', 'plagal cadence', 'interrupted cadence'], iac: ['เคเดนซ์ที่จบที่คอร์ด V', 'IV ไป I', 'V ไป vi'] };
  G.hCadenceNames = () => {
    const it = pick(CN_ITEMS);
    return { tag: TAG.cad, q: it[0], c: choices(it[1], shuffle(CN_W[it[2]])),
      ex: { th: ['ชื่อสองระบบเทียบกันดังนี้ perfect ตรงกับ authentic, imperfect ตรงกับ half, plagal ใช้คำเดียวกัน, interrupted ตรงกับ deceptive', 'ระวังคำว่า imperfect ของ ABRSM หมายถึงจบที่ V ส่วน imperfect authentic cadence ของตำราอเมริกันยังเป็น V ไป I', `คำตอบข้อนี้คือ ${it[1]}`].join('\n') } };
  };

  const FN = { T: 'โทนิก เป็นจุดพัก ให้ความรู้สึกถึงบ้าน', PD: 'พรีโดมิแนนต์ พาออกจากโทนิกและเตรียมเข้าโดมิแนนต์', D: 'โดมิแนนต์ ตึงและต้องการกลับไปหาโทนิก' };
  function functionQ(pools) {
    const key = anyKey(), ki = H.keyInfo(key), rn = pick(pools[mode(key)]), ch = H.chord(key, rn);
    const degs = ch.tones.map((t) => degreeOf(key, t));
    const fn = ch.degree === 1 && !ch.of ? 'T' : ch.tones.indexOf(ki.lt) >= 0 ? 'D' : 'PD';
    const dl = (d) => `ขั้นที่ ${d} (${show(ch.tones[degs.indexOf(d)])})`;
    let why;
    if (fn === 'T') why = `คอร์ดนี้สร้างบนโทนิก ${show(ki.tonic)} ซึ่งเป็นศูนย์กลางของคีย์`;
    else if (fn === 'D') why = degs.indexOf(5) >= 0 ? `คอร์ดนี้มีลีดดิงโน้ต ${show(ki.lt)} และ${dl(5)} ลีดดิงโน้ตต้องการขึ้นไปหาโทนิก คอร์ดจึงตึง` : `คอร์ดนี้มีลีดดิงโน้ต ${show(ki.lt)} และ${dl(4)} ซึ่งเป็นโน้ตของคอร์ด V⁷ ด้วย จึงทำหน้าที่แทน V⁷`;
    else why = `คอร์ดนี้มี${degs.filter((d) => d === 4 || d === 6 || d === 2).sort().map(dl).join(' และ')} และไม่มีลีดดิงโน้ต จึงพาออกจากโทนิกไปเตรียมเข้าโดมิแนนต์`;
    const vs = H.voicings(key, rn).filter((v) => v.cost <= 2), v = pick(vs.length ? vs : H.voicings(key, rn));
    return { tag: TAG.cad, q: `ในคีย์ ${keyName(key)} คอร์ด ${rnT(rn)} (${chordName(ch)}) ทำหน้าที่ใดในวลีเพลง`,
      c: [FN[fn]].concat(['T', 'PD', 'D'].filter((x) => x !== fn).map((x) => FN[x])),
      notation: grandOf(key, [{ s: v.s, a: v.a, t: v.t, b: v.b, rn }], { rn: true }),   // ภาพคอร์ดพร้อมเลขโรมัน: ชื่อคอร์ดบอกไว้ในโจทย์อยู่แล้ว ภาพช่วยให้เห็นโน้ตและกดฟังได้หลังตอบ
      ex: { th: [`คอร์ด ${rnT(rn)} ในคีย์ ${keyName(key)} มีโน้ต ${tonesText(ch.tones)}`, why, `จึงทำหน้าที่${FN[fn].split(' ')[0]}`].join('\n') } };
  }
  const F5 = { major: ['I', 'I6', 'IV', 'IV6', 'V', 'V6', 'V7'], minor: ['i', 'i6', 'iv', 'iv6', 'V', 'V6', 'V7'] };
  const F6 = { major: ['I', 'I6', 'ii', 'ii6', 'IV', 'IV6', 'V', 'V6', 'V7', 'vii°6'], minor: ['i', 'i6', 'ii°6', 'iv', 'iv6', 'V', 'V6', 'V7', 'vii°6'] };
  const FN_FB = () => ({ tag: TAG.cad, q: 'ในคีย์ C major คอร์ด V (G major) ทำหน้าที่ใดในวลีเพลง', c: [FN.D, FN.T, FN.PD], ex: { th: 'คอร์ด V ในคีย์ C major มีโน้ต G B D\nคอร์ดนี้มีลีดดิงโน้ต B และขั้นที่ 5 (G)\nจึงทำหน้าที่โดมิแนนต์' } });
  G.hFunction5 = () => until(() => Object.assign(functionQ(F5), { tag: TAG.prog }), () => Object.assign(FN_FB(), { tag: TAG.prog }), 'hFunction5');   // โจทย์หน้าที่ของคอร์ดใช้หัวข้อเดียวกันทั้งบทที่ 5 และ 6

  /* =========================================================
     บทที่ 6 คอร์ด ii vi iii vii° และทางเดินคอร์ด
     ========================================================= */
  G.hFunction6 = () => until(() => Object.assign(functionQ(F6), { tag: TAG.prog }), () => Object.assign(FN_FB(), { tag: TAG.prog }), 'hFunction6');

  G.hSubstitute = () => until(() => {
    const minor = chance(0.3), key = minor ? pick(MIN) : pick(MAJ);
    const form = minor ? pick(['A', 'B', 'C']) : pick(['A', 'B', 'C', 'D']);
    const R = minor ? { I: 'i', ii: 'ii°', iii: 'III', IV: 'iv', V: 'V', vi: 'VI', vii: 'vii°' } : { I: 'I', ii: 'ii', iii: 'iii', IV: 'IV', V: 'V', vi: 'vi', vii: 'vii°' };
    const lab = (r) => `${rnT(R[r])} (${chordName(H.chord(key, R[r]))})`;
    const sp = (r) => tonesText(H.chord(key, R[r]).tones);
    const shared = (a, b) => commonTones(H.chord(key, R[a]), H.chord(key, R[b])).map(show).join(' กับ ');
    let q, c, lines;
    const K = keyName(key);
    if (form === 'A') { q = `ในคีย์ ${K} คอร์ด ${rnT(R.ii)} (${chordName(H.chord(key, R.ii))}) มีโน้ตร่วมสองตัวกับคอร์ดหลักตัวใด จึงทำหน้าที่พรีโดมิแนนต์แทนกันได้`; c = [lab('IV'), lab('I'), lab('V')];
      lines = [`${rnT(R.ii)} มีโน้ต ${sp('ii')} และ ${rnT(R.IV)} มีโน้ต ${sp('IV')}`, `ทั้งสองคอร์ดมีโน้ตร่วมกันสองตัวคือ ${shared('ii', 'IV')}`, `${rnT(R.ii)} จึงทำหน้าที่พรีโดมิแนนต์แทน ${lab('IV')} ได้`]; }
    else if (form === 'B') { q = `ในคีย์ ${K} คอร์ด ${rnT(R.vii)} (${chordName(H.chord(key, R.vii))}) มีโน้ตร่วมสองตัวกับคอร์ดหลักตัวใด จึงทำหน้าที่โดมิแนนต์แทนกันได้`; c = [lab('V'), lab('I'), lab('IV')];
      lines = [`${rnT(R.vii)} มีโน้ต ${sp('vii')} และ V มีโน้ต ${sp('V')}`, `ทั้งสองคอร์ดมีโน้ตร่วมกันสองตัวคือ ${shared('vii', 'V')} ซึ่งรวมลีดดิงโน้ตด้วย`, `${rnT(R.vii)} จึงทำหน้าที่โดมิแนนต์แทน ${lab('V')} ได้`]; }
    else if (form === 'C') { q = `ในคีย์ ${K} คอร์ดรองตัวใดใช้แทน ${rnT(R.IV)} ได้ เพราะมีโน้ตร่วมสองตัวและมีขั้นที่ 4 ของบันไดเสียงเหมือนกัน`; c = [lab('ii'), lab('iii'), lab('vi'), lab('vii')];
      lines = [`${rnT(R.IV)} มีโน้ต ${sp('IV')} และ ${rnT(R.ii)} มีโน้ต ${sp('ii')}`, `ทั้งสองคอร์ดมีโน้ตร่วมกันสองตัวคือ ${shared('ii', 'IV')} และมีขั้นที่ 4 คือ ${show(H.keyInfo(key).scale[3])} เหมือนกัน`, `${rnT(R.vi)} มีโน้ตร่วมกับ ${rnT(R.IV)} สองตัวก็จริง แต่ไม่มีขั้นที่ 4 ข้อนี้จึงตอบ ${lab('ii')}`]; }
    else { q = `ในคีย์ ${K} คอร์ดรองตัวใดมาแทน I หลังคอร์ด V ในดีเซปทีฟเคเดนซ์`; c = [lab('vi'), lab('ii'), lab('iii'), lab('IV')];
      lines = [`I มีโน้ต ${sp('I')} และ vi มีโน้ต ${sp('vi')}`, `ทั้งสองคอร์ดมีโน้ตร่วมกันสองตัวคือ ${shared('I', 'vi')} หูจึงคาดว่าจะได้ยิน I แต่ได้ยิน vi แทน`, `คอร์ดที่มาแทน I จึงเป็น ${lab('vi')}`]; }
    const pair = form === 'A' || form === 'C' ? ['IV', 'ii'] : form === 'B' ? ['V', 'vii'] : ['I', 'vi'];
    const tri = (r) => closeTriad(H.chord(key, R[r]), pair.indexOf(r) === 0 && r !== 'I' ? 4 : 4, 0);
    let img = null;
    try { const g = pair.map(tri); if (g.every((x) => x.every((n2) => H.midi(n2) <= 81))) img = [{ n: single(key, 'treble', g), cap: `${rnT(R[pair[0]])} กับ ${rnT(R[pair[1]])} ในคีย์ ${K} มีโน้ตร่วมกันสองตัวคือ ${shared(pair[0], pair[1])}` }]; } catch (e) { img = null; }
    return { tag: TAG.prog, q, c, ex: Object.assign({ th: lines.join('\n') }, img ? { img } : {}) };
  }, () => ({ tag: TAG.prog, q: 'ในคีย์ C major คอร์ด ii (D minor) มีโน้ตร่วมสองตัวกับคอร์ดหลักตัวใด จึงทำหน้าที่พรีโดมิแนนต์แทนกันได้', c: ['IV (F major)', 'I (C major)', 'V (G major)'], ex: { th: 'ii มีโน้ต D F A และ IV มีโน้ต F A C\nทั้งสองคอร์ดมีโน้ตร่วมกันสองตัวคือ F กับ A\nii จึงทำหน้าที่พรีโดมิแนนต์แทน IV (F major) ได้' } }), 'hSubstitute');

  const NC_ROWS = {
    major: [['ii6', 'V', ['I', 'vi', 'iii'], 'อยู่ในกลุ่มพรีโดมิแนนต์ จึงไปหา V ต่อ'], ['V7', 'I', ['IV', 'ii', 'iii'], 'เป็นโดมิแนนต์ จึงกลับไปหา I'], ['vii°6', 'I', ['IV', 'ii', 'vi'], 'เป็นโดมิแนนต์ จึงกลับไปหา I'],
      ['iii', 'vi', ['V', 'I', 'ii'], 'อยู่ต้นแผนผัง จึงไปหา vi ต่อ'], ['vi', 'ii6', ['I', 'iii', 'vii°6'], 'ไปหาคอร์ดพรีโดมิแนนต์ เช่น ii⁶']],
    minor: [['ii°6', 'V', ['i', 'VI', 'III'], 'อยู่ในกลุ่มพรีโดมิแนนต์ จึงไปหา V ต่อ'], ['V7', 'i', ['iv', 'ii°6', 'III'], 'เป็นโดมิแนนต์ จึงกลับไปหา i'], ['vii°6', 'i', ['iv', 'ii°6', 'VI'], 'เป็นโดมิแนนต์ จึงกลับไปหา i'],
      ['VI', 'ii°6', ['i', 'III', 'vii°6'], 'ไปหาคอร์ดพรีโดมิแนนต์ เช่น ii°⁶']],
  };
  const MAP = { major: 'แผนผังคือ iii ไป vi ไป ii หรือ IV ไป V หรือ vii° ไป I ส่วน I ไปได้ทุกคอร์ด', minor: 'แผนผังในคีย์ไมเนอร์คือ III ไป VI ไป ii° หรือ iv ไป V หรือ vii° ไป i ส่วน i ไปได้ทุกคอร์ด' };
  G.hNextChord = () => until(() => {
    if (chance(0.3)) {
      const right = pick(['V ไป IV', 'V ไป ii', 'vii° ไป IV']);
      return { tag: TAG.prog, q: 'ทางเดินคอร์ดคู่ใดเป็นการเดินย้อนแผนผัง ซึ่งแบบฝึกหัดเสียงประสานแนวนี้ให้เลี่ยง',
        c: choices(right, shuffle(['IV ไป V', 'ii ไป V', 'vi ไป ii', 'V ไป vi', 'I ไป IV', 'iii ไป vi', 'vi ไป IV', 'IV ไป ii'])),
        ex: { th: [MAP.major, 'V และ vii° อยู่ท้ายแผนผังก่อนกลับไปหา I ถ้าย้อนกลับไปหา IV หรือ ii จะเป็นการเดินถอยหลัง', `จึงตอบว่า ${right}`].join('\n') } };
    }
    const key = anyKey(), row = pick(NC_ROWS[mode(key)]);
    return { tag: TAG.prog, q: `ตามแผนผังทางเดินคอร์ดที่ใช้กันบ่อย คอร์ด ${rnT(row[0])} ในคีย์ ${keyName(key)} มักไปหาคอร์ดใดต่อ`,
      c: choices(rnT(row[1]), row[2].map(rnT)),
      ex: { th: [MAP[mode(key)], `คอร์ด ${rnT(row[0])} ${row[3]}`, `จึงตอบว่า ${rnT(row[1])}`].join('\n') } };
  }, () => ({ tag: TAG.prog, q: 'ตามแผนผังทางเดินคอร์ดที่ใช้กันบ่อย คอร์ด ii⁶ ในคีย์ C major มักไปหาคอร์ดใดต่อ', c: ['V', 'I', 'vi', 'iii'], ex: { th: MAP.major + '\nคอร์ด ii⁶ อยู่ในกลุ่มพรีโดมิแนนต์ จึงไปหา V ต่อ\nจึงตอบว่า V' } }), 'hNextChord');

  /* ---------- Q.analyze(variant): วิเคราะห์เลขโรมันของคอร์ดที่มีเครื่องหมาย ? ----------
     variant = { name, tag, vocab:{major,minor}, pool:{major,minor} (สตริงคั่นด้วยช่องว่าง หรืออาร์เรย์),
                 hide(rns, key) → index (ไม่ใส่ = สุ่ม), first(rn, key) → เลขโรมันที่ต้องอยู่ในตัวเลือกผิดก่อน,
                 keys(mode) → รายชื่อคีย์, explain(ctx) → บรรทัดเฉลย (ไม่ใส่ = แบบคอร์ดในคีย์), fallback() } */
  function analyze(V) {
    const tag = V.tag || TAG.prog;
    return () => until(() => {
      const key = V.keys ? pick(V.keys(chance(0.6) ? 'major' : 'minor')) : anyKey(), md = mode(key);
      const poolL = V.pool[md]; if (!poolL || !poolL.length) return null;
      const it = pick(poolL), rns = Array.isArray(it) ? it : it.split(' ');
      const r = prog(key, rns, V.realizeOpts || {}); if (!r) return null;
      const i = V.hide ? V.hide(rns, key) : Math.floor(Math.random() * rns.length);
      if (i === null || i === undefined || i < 0) return null;
      const rn = rns[i], ch = H.chord(key, rn), v = r.chords[i];
      const vocab = V.vocab[md].indexOf(rn) >= 0 ? V.vocab[md] : V.vocab[md].concat([rn]);
      const ok = (x) => { try { return x !== rn && !sameSound(ch, H.chord(key, x)); } catch (e) { return false; } };
      const chs = {}; vocab.forEach((x) => { try { chs[x] = H.chord(key, x); } catch (e) { /* ข้าม */ } });
      const voc = vocab.filter((x) => chs[x] && ok(x));
      const g0 = V.first ? V.first(rn, key).filter(ok) : [];
      const g1 = shuffle(voc.filter((x) => semis(chs[x].bass) === semis(ch.bass)));
      const g2 = shuffle(voc.filter((x) => semis(chs[x].root) === semis(ch.root)));
      const g3 = shuffle(voc);
      const wr = g0.concat(g1.slice(0, 2), g2.slice(0, 2), g3).map(rnT);
      const ctx = { key, rn, ch, v, rns, i, prog: r };
      const lines = V.explain ? V.explain(ctx) : analyzeLines(ctx);
      return {
        tag, q: `ในคีย์ ${keyName(key)} คอร์ดที่มีเครื่องหมาย ? คือคอร์ดใด`, c: choices(rnT(rn), wr),
        ex: { th: lines.join('\n'), img: [{ n: grandOf(key, r.chords, { rn: true }), cap: `เลขโรมันของทุกคอร์ดในคีย์ ${keyName(key)}` }] },
        notation: grandOf(key, r.chords, { rn: true, hide: i, final: true }),
      };
    }, V.fallback || (() => G.hRomanSATB()), V.name);
  }
  function analyzeLines(c) {
    const { key, rn, ch, v } = c, ki = H.keyInfo(key);
    const present = uniqPcs(v), missing = ch.tones.filter((t) => present.indexOf(t) < 0);
    const L = [`รวมโน้ตของคอร์ดนั้นได้ ${present.map(show).join(' ')}`];
    if (ch.of) L.push(`เรียงเป็นคู่ 3 ได้ ${tonesText(ch.tones)}${missing.length ? ` (ละโน้ต ${missing.map(show).join(' ')} ไว้)` : ''} โน้ตรากคือ ${show(ch.root)} ซึ่งอยู่สูงกว่า ${show(ch.targetRoot)} คู่ 5 เพอร์เฟกต์ จึงเป็นคอร์ดโดมิแนนต์ของ ${rnT(ch.of)}`);
    else if (ch.degree) L.push(`เรียงเป็นคู่ 3 ได้ ${tonesText(ch.tones)}${missing.length ? ` (ละโน้ต ${missing.map(show).join(' ')} ไว้)` : ''} โน้ตรากคือ ${show(ch.root)} ซึ่งเป็นขั้นที่ ${ch.degree}${isMinor(key) && ch.root === ki.lt ? ' ที่ยกขึ้นครึ่งเสียง' : ''} ของ ${keyName(key)}`);
    else L.push(`คอร์ดนี้มีโน้ต ${tonesText(ch.tones)}`);
    if (ch.third) L.push(`แนวเบสมี ${show(pcOf(v.b))} ซึ่งเป็น${memberTh(ch, pcOf(v.b))}ของคอร์ด จึงเป็น${posTh(ch)}`);
    else L.push(`แนวเบสมี ${show(pcOf(v.b))}`);
    L.push(`คอร์ดที่มีเครื่องหมาย ? จึงเป็น ${rnT(rn)}`);
    return L;
  }
  Q.analyze = analyze; Q.analyzeLines = analyzeLines; Q.readLines = readLines;

  const AN6 = {
    name: 'hAnalyze6', tag: TAG.prog,
    vocab: { major: ['I', 'I6', 'ii', 'ii6', 'iii', 'IV', 'IV6', 'V', 'V6', 'vi', 'vii°6'], minor: ['i', 'i6', 'ii°6', 'III', 'iv', 'iv6', 'V', 'V6', 'VI', 'vii°6'] },
    pool: { major: ['I IV V I', 'I ii6 V I', 'I vi IV V I', 'I vi ii6 V I', 'I V6 I IV V I', 'I vii°6 I6 IV V I', 'I IV V vi', 'I iii IV V I'],
      minor: ['i iv V i', 'i ii°6 V i', 'i VI iv V i', 'i V6 i iv V i', 'i vii°6 i6 iv V i', 'i iv V VI'] },
  };
  G.hAnalyze6 = analyze(AN6);

  const RM = { 1: 'ขึ้นคู่ 2', 2: 'ขึ้นคู่ 3', 3: 'ขึ้นคู่ 4 ซึ่งเท่ากับลงคู่ 5', 4: 'ขึ้นคู่ 5 ซึ่งเท่ากับลงคู่ 4', 5: 'ลงคู่ 3', 6: 'ลงคู่ 2' };
  G.hRootMotion = () => until(() => {
    const key = anyKey(), rs = shuffle(CT_RNS[mode(key)]).slice(0, 2), a = H.chord(key, rs[0]), b = H.chord(key, rs[1]);
    const st = letterDist(a.root, b.root);
    if (!flowOK(key, rs[0], rs[1])) return null;   // ใช้เฉพาะคู่ที่เดินตามแผนผังทางเดินคอร์ด ไม่เอาทางเดินที่บทเรียนบอกให้เลี่ยงมาเป็นตัวอย่าง
    const up = st <= 4, n = up ? st : 7 - st, seq = [];
    for (let k = 0; k <= n; k++) seq.push(LET[(LET.indexOf(a.root.charAt(0)) + (up ? k : -k) + 7) % 7]);
    const scl = H.keyInfo(key).scale; for (let k = 0; k < seq.length; k++) seq[k] = show(scl.filter((x) => x.charAt(0) === seq[k])[0]);
    seq[0] = show(a.root); seq[seq.length - 1] = show(b.root);
    return { tag: TAG.prog, q: `จาก ${rnT(rs[0])} ไป ${rnT(rs[1])} ในคีย์ ${keyName(key)} โน้ตรากเคลื่อนที่อย่างไร`,
      c: choices(RM[st], shuffle([1, 2, 3, 4, 5, 6].filter((k) => k !== st)).map((k) => RM[k])),
      ex: { th: [`โน้ตรากของ ${rnT(rs[0])} คือ ${show(a.root)} และของ ${rnT(rs[1])} คือ ${show(b.root)}`, `นับชื่อโน้ต${up ? 'ขึ้น' : 'ลง'}จาก ${seq[0]} ไป ${seq[seq.length - 1]} ได้ ${seq.join(' ')} ห่างกัน ${n} ขั้น คือคู่ ${n + 1} จึงเป็นการ${RM[st]}`, 'โน้ตรากที่ลงคู่ 5 ให้แรงขับมากที่สุด รองลงมาคือลงคู่ 3 และขึ้นคู่ 2'].join('\n') } };
  }, () => ({ tag: TAG.prog, q: 'จาก I ไป IV ในคีย์ C major โน้ตรากเคลื่อนที่อย่างไร', c: [RM[3], RM[1], RM[4], RM[5]], ex: { th: 'โน้ตรากของ I คือ C และของ IV คือ F\nนับชื่อโน้ตขึ้นจาก C ไป F ได้ C D E F ห่างกัน 3 ขั้น คือคู่ 4 จึงเป็นการ' + RM[3] + '\nโน้ตรากที่ลงคู่ 5 ให้แรงขับมากที่สุด รองลงมาคือลงคู่ 3 และขึ้นคู่ 2' } }), 'hRootMotion');
})();
