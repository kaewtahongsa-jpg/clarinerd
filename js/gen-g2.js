/* =========================================================
   gen-g2.js — ตัวสร้างโจทย์ ABRSM Theory Grade 2 รูปแบบข้อสอบออนไลน์ (7 ธ.ค. 2569)
   ตามรูปแบบคำถามของ Music Theory Sample Paper 2020 Grade 2 ของ ABRSM แต่สุ่มโจทย์ใหม่ทุกครั้ง
   เนื้อหาเพิ่มจาก G1 ตาม Qualification Specification หน้า 16–18: 2/2 3/2 4/2 ¢ 3/8 · triplet · dotted semibreve ·
   ตัวหยุดประจุด · เส้นน้อย 2 เส้น · โน้ตเสียงเดียวกันในกุญแจซอลและฟา · A B♭ E♭ major · A E D minor (harmonic) ·
   ศัพท์ 24 คำและเครื่องหมาย 8 อย่างของ G2 (ถามรวมกับของ G1 ด้วย เพราะหลักสูตรสะสม)
   ใช้ตัวช่วยจาก js/gen-g14more.js (Music.G14H) · โจทย์ภาษาอังกฤษ เฉลยสองภาษา · c[0] = คำตอบที่ถูก
   ========================================================= */
(() => {
  const M = Music, H = M.G14H;
  if (!H) return;
  const { pick, shuffle, parse, pc, pretty, addInterval, midi, dIndex, fromDIndex, letterWalk, LETTERS } = M;
  const { reg, TF, ORD, IVL, SYM, ACCTH, ACCEN, fr, W, natOf, withAcc, badAcc, sigOf, sigList, KN, nats, CL, posOf, VAL, VD, valNote, nameOfVal, mk, walker, TERMS1, SIGNS1, NOTE4 } = H;
  const tag = (t) => `G2 ${t}`;

  /* ---------------- คีย์ของ G2 (สะสมจาก G1) ---------------- */
  const KEYS2 = [['C', 'major'], ['G', 'major'], ['D', 'major'], ['F', 'major'], ['A', 'major'], ['Bb', 'major'], ['Eb', 'major'], ['A', 'minor'], ['E', 'minor'], ['D', 'minor']];
  const NEW2 = KEYS2.slice(4);
  const pickKey = () => pick(Math.random() < 0.7 ? NEW2 : KEYS2);
  const REL = { A: 'C', E: 'G', D: 'F' };
  const RELMIN = { C: 'A', G: 'E', F: 'D' };
  const sigKey = ([t, m]) => (m === 'major' ? t : REL[t]);
  const KName = ([t, m]) => `${pretty(t)} ${m}`;
  const MAJ = [['P', 1], ['M', 2], ['M', 3], ['P', 4], ['P', 5], ['M', 6], ['M', 7], ['P', 8]];
  const HMIN = [['P', 1], ['M', 2], ['m', 3], ['P', 4], ['P', 5], ['m', 6], ['M', 7], ['P', 8]];
  const scale2 = (tonic, m) => (m === 'minor' ? HMIN : MAJ).map(([q, n]) => addInterval(tonic, q, n));
  const triad2 = (tonic, m) => [tonic, addInterval(tonic, m === 'minor' ? 'm' : 'M', 3), addInterval(tonic, 'P', 5)];
  const TON2 = { treble: { C: 'C4', G: 'G4', D: 'D4', F: 'F4', A: 'A4', Bb: 'Bb4', Eb: 'Eb4', 'A-': 'A4', 'E-': 'E4', 'D-': 'D4' }, bass: { C: 'C3', G: 'G2', D: 'D3', F: 'F2', A: 'A2', Bb: 'Bb2', Eb: 'Eb3', 'A-': 'A2', 'E-': 'E3', 'D-': 'D3' } };
  const ton = (clef, [t, m]) => TON2[clef][m === 'minor' ? `${t}-` : t];
  const R2 = { treble: ['A3', 'C6'], bass: ['C2', 'E4'] };   // เส้นน้อยไม่เกิน 2 เส้น
  const sc2Txt = (sc) => sc.map((x, i) => `${pc(x)}(${i + 1})`).join(' ');
  const keyFacts = 'ไมเนอร์ใช้ key signature เดียวกับเมเจอร์ที่เป็นคู่ (relative) และยกขั้นที่ 7 ขึ้นครึ่งเสียงด้วยเครื่องหมายจร';
  const sigDesc = (k) => { const l = sigList(sigKey(k)); return l.length ? l.join(' ') : 'ไม่มีชาร์ปหรือแฟลต'; };
  const sigDescEn = (k) => { const l = sigList(sigKey(k)); return l.length ? l.join(' ') : 'no sharps or flats'; };
  const raised = (k) => (k[1] === 'minor' ? scale2(ton('treble', k), 'minor')[6] : null);   // ขั้นที่ 7 ที่ยกขึ้น เช่น G♯4

  /* ---------------- จังหวะ: ชิ้นจังหวะคิดเป็น “จังหวะ” แล้วแปลงตามชนิดของจังหวะ ---------------- */
  // B = 1 จังหวะ · B2 B3 = 2 3 จังหวะ · B. = 1½ · H = ½ · H. = ¾ · Q = ¼ · T = triplet (3 ตัวใน 1 จังหวะ) · r = ตัวหยุด
  const UNIT = {
    4: { B: 'q', B2: 'h', B3: 'h.', H: '8', Q: '16', 'B.': 'q.', 'H.': '8.', T: '8' },
    2: { B: 'h', B2: 'w', B3: 'w.', H: 'q', Q: '8', 'B.': 'h.', 'H.': 'q.', T: 'q' },
    8: { B: '8', B2: 'q', B3: 'q.', H: '16', 'B.': '8.', T: '16' },
  };
  const BEATN = { 4: ['crotchet', 'crotchet'], 2: ['minim', 'minim'], 8: ['quaver', 'quaver'] };
  const P2 = [
    { d: ['B'], b: 1, th: '1 จังหวะ', en: 'one beat' },
    { d: ['H', 'H'], b: 1, th: 'ครึ่งจังหวะ 2 ตัว', en: 'two half-beats' },
    { d: ['Q', 'Q', 'Q', 'Q'], b: 1, q: true, th: 'เศษหนึ่งส่วนสี่จังหวะ 4 ตัว', en: 'four quarter-beats' },
    { d: ['H', 'Q', 'Q'], b: 1, q: true, th: '½ + ¼ + ¼', en: '½ + ¼ + ¼' },
    { d: ['H.', 'Q'], b: 1, q: true, th: '¾ + ¼', en: '¾ + ¼' },
    { d: ['T', 'T', 'T'], b: 1, trip: true, th: 'triplet 3 ตัว = 1 จังหวะ', en: 'a triplet = one beat' },
    { d: ['Br'], b: 1, rest: true, th: 'ตัวหยุด 1 จังหวะ', en: 'a one-beat rest' },
    { d: ['H', 'Hr'], b: 1, rest: true, th: '½ + ตัวหยุด ½', en: '½ + ½ rest' },
    { d: ['B2'], b: 2, th: '2 จังหวะ', en: 'two beats' },
    { d: ['B.', 'H'], b: 2, th: '1½ + ½', en: '1½ + ½' },
    { d: ['B3'], b: 3, th: '3 จังหวะ', en: 'three beats' },
  ];
  const DN = { q: 'crotchet', h: 'minim', 'h.': 'dotted minim', w: 'semibreve', 'w.': 'dotted semibreve', '8': 'quaver', '16': 'semiquaver', 'q.': 'dotted crotchet', '8.': 'dotted quaver' };
  function okAt(p, b0, N) {
    if (b0 + p.b > N) return false;
    if (p.b === 1) return true;
    if (N === 2) return b0 === 0 && p.b === 2;
    if (N === 3) return p.b === 3 ? b0 === 0 : b0 <= 1;
    return p.b === 3 ? b0 === 0 : (b0 === 0 || b0 === 2);
  }
  function bar2(N, unit, opt) {
    for (let t = 0; t < 80; t++) {
      const out = []; let b = 0, rests = 0, trips = 0;
      while (b < N) {
        const ok = P2.filter((p) => okAt(p, b, N) && !(p.q && unit === 8) && !(p.rest && (rests >= 1 || (opt && opt.noRest))) && !(p.trip && (trips >= 1 || (opt && opt.noTrip))) && !(p.b === 3 && unit === 2 && N === 4 && opt && opt.noLong));
        if (!ok.length) break;
        const p = pick(ok); out.push(p); b += p.b; if (p.rest) rests++; if (p.trip) trips++;
      }
      if (b === N && out.length > 1) return out;
    }
    return Array.from({ length: N }, () => P2[0]);
  }
  // แปลงชิ้นจังหวะเป็นโน้ต · คืน {notes, tuplets}
  function render(pcsList, unit, next, key, barlines) {
    const notes = [], tuplets = [];
    pcsList.forEach((pcs, bi) => {
      if (bi && barlines !== false) notes.push({ bar: true });
      pcs.forEach((p) => {
        if (p.trip) tuplets.push({ start: notes.length, count: 3 });
        p.d.forEach((code) => {
          const r = code.endsWith('r'), c = r ? code.slice(0, -1) : code, dur = UNIT[unit][c];
          const x = mk((dur || 'q') + (r ? 'r' : ''), next());
          if (!x.rest && key && key !== 'C') x.accs = [''];
          notes.push(x);
        });
      });
    });
    return { notes, tuplets };
  }
  const SIGS2 = [[2, 4], [3, 4], [4, 4], [2, 2], [3, 2], [4, 2], [3, 8]];
  const total = ([n, u]) => n * 4 / u;   // ยาวกี่ crotchet
  const sigLab = (s, alt) => (alt === 'C' ? 'C (common time)' : alt === 'C|' ? '¢ (alla breve)' : `${s[0]}/${s[1]}`);
  const grp = (u) => [u === 2 ? '1/2' : u === 8 ? '3/8' : '1/4'];
  const pool2 = (clef, key) => nats(clef === 'treble' ? 'C4' : 'F2', clef === 'treble' ? 'G5' : 'C4').map((n) => withAcc(n, sigOf(key)[n[0]]));

  // 1.1 อัตราจังหวะของห้อง
  function timeSigGen() {
    return () => {
      const s = pick(SIGS2), [N, u] = s, clef = pick(['treble', 'bass']), key = pick(['C', 'G', 'D', 'F', 'A', 'Bb', 'Eb']);
      const pcs = bar2(N, u, { noLong: false });
      const { notes, tuplets } = render([pcs], u, walker(pool2(clef, key)), key);
      const alt = s[0] === 4 && s[1] === 4 && Math.random() < 0.3 ? 'C' : s[0] === 2 && s[1] === 2 && Math.random() < 0.4 ? 'C|' : null;
      const same = SIGS2.filter((x) => x !== s && x[0] === N && total(x) !== total(s));
      const other = SIGS2.filter((x) => x !== s && x[0] !== N && total(x) !== total(s));
      const wrong = shuffle(same).concat(shuffle(other)).slice(0, 2);
      const base = { clef, ...(key !== 'C' ? { key } : {}), beam: true, groups: grp(u), end: 'final', ...(tuplets.length ? { tuplets } : {}), notes };
      const bn = BEATN[u][0];
      const why = wrong.map((w) => [`${w[0]}/${w[1]} คือห้องละ ${w[0]} จังหวะ จังหวะละ ${BEATN[w[1]][0]} (รวม ${fr(total(w))} crotchet) ไม่ตรงกับห้องนี้`, `${w[0]}/${w[1]} means ${w[0]} ${BEATN[w[1]][0]} beats (${fr(total(w))} crotchets), which does not fit this bar`]);
      const showTime = alt || `${N}/${u}`;
      return {
        tag: tag('Rhythm'), q: 'Choose the correct time signature for this bar.', c: [sigLab(s, alt), ...wrong.map((w) => sigLab(w))], notation: base,
        ex: {
          qAlt: 'เลือกอัตราจังหวะที่ถูกต้องของห้องนี้',
          th: `ขั้นที่ 1: รวมค่าโน้ตทั้งห้องได้เท่ากับ crotchet ${fr(total(s))} ตัว\nขั้นที่ 2: ดูการจับกลุ่ม: แต่ละจังหวะเป็น ${bn} (${u === 2 ? 'quaver จับกลุ่มละ 4 ตัวตาม minim' : u === 8 ? 'ทั้งห้องจับเป็นกลุ่มเดียว 3 quaver' : 'จับกลุ่มตาม crotchet'}) และมี ${N} จังหวะ\nคำตอบ: ${sigLab(s, alt)}${alt === 'C|' ? ' (¢ เท่ากับ 2/2)' : alt === 'C' ? ' (C เท่ากับ 4/4)' : ''}`,
          en: `Step 1: the whole bar lasts ${fr(total(s))} crotchets.\nStep 2: the beat is a ${bn} and there are ${N} of them.\nAnswer: ${sigLab(s, alt)}${alt === 'C|' ? ' (¢ = 2/2)' : alt === 'C' ? ' (C = 4/4)' : ''}`,
          why: why.map((x) => x[0]), whyEn: why.map((x) => x[1]),
          tip: 'ตัวเลขล่าง: 4 = crotchet · 2 = minim · 8 = quaver · ตัวเลขบน = จำนวนจังหวะ', tipEn: 'Bottom number: 4 = crotchet · 2 = minim · 8 = quaver · top number = how many beats',
          img: [{ cap: `ใส่อัตราจังหวะ ${sigLab(s, alt)} แล้ว`, capEn: `With ${sigLab(s, alt)}`, n: { ...base, time: showTime } }],
        },
      };
    };
  }
  // 1.2 เติมเส้นกั้นห้อง
  function barlineGen() {
    return () => {
      const s = pick(SIGS2), [N, u] = s, ts = `${N}/${u}`, clef = pick(['treble', 'bass']), key = pick(['C', 'G', 'D', 'F', 'A', 'Bb', 'Eb']);
      const nb = N === 4 ? 2 : pick([2, 3]);
      const bars = Array.from({ length: nb }, () => bar2(N, u));
      const miss = Math.floor(Math.random() * (nb - 1));
      const next = walker(pool2(clef, key));
      const notes = [], start = [], tuplets = [];
      bars.forEach((pcs, bi) => {
        if (bi > 0 && bi - 1 !== miss) notes.push({ bar: true });
        start.push(notes.length);
        const r = render([pcs], u, next, key);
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
      const marks = [ans, ...picks.slice(0, 2)].sort((a, b) => a - b), L = ['A', 'B', 'C'], plain = notes.slice();
      marks.forEach((i, k) => { notes[i] = { ...notes[i], txtAbove: L[k] }; });
      const ansL = L[marks.indexOf(ans)], wrongL = L.filter((x) => x !== ansL);
      const valOfNote = (i) => { const x = notes[i]; const base = { w: 4, h: 2, q: 1, '8': 0.5, '16': 0.25 }[x.dur] * (x.dots ? 1.5 : 1); return tuplets.some((t) => i >= t.start && i < t.start + t.count) ? base * 2 / 3 : base; };
      const beatsTo = (i) => { let s2 = 0; for (let j = start[miss]; j < i; j++) if (!notes[j].bar) s2 += valOfNote(j); return s2 * u / 4; };
      const fixed = plain.slice(); fixed.splice(ans, 0, { bar: true });
      const fixedT = tuplets.map((t) => (t.start >= ans ? { ...t, start: t.start + 1 } : t));
      const bn = BEATN[u][0], why = wrongL.map((l) => { const v = beatsTo(marks[L.indexOf(l)]); return [`ถ้าวางหน้าโน้ต ${l} ห้องที่ ${miss + 1} จะมี ${fr(v)} จังหวะ ${bn} ไม่ใช่ ${N}`, `Before note ${l}, bar ${miss + 1} would have ${fr(v)} ${bn} beats, not ${N}`]; });
      return {
        tag: tag('Rhythm'), q: 'One bar-line is missing from this melody. Where should it go?',
        c: [`just before note ${ansL}`, ...wrongL.map((l) => `just before note ${l}`)],
        notation: { clef, time: ts, ...(key !== 'C' ? { key } : {}), beam: true, groups: grp(u), end: 'final', quiz: 'missing-barline', ...(tuplets.length ? { tuplets } : {}), notes },
        ex: {
          qAlt: 'ทำนองนี้ขาดเส้นกั้นห้องไป 1 เส้น ต้องวางไว้หน้าโน้ตที่มีป้ายตัวใด',
          th: `ขั้นที่ 1: ${ts} = ห้องละ ${N} จังหวะ จังหวะละ ${bn}\nขั้นที่ 2: นับจาก${miss === 0 ? 'ต้นเพลง' : `ต้นห้องที่ ${miss + 1}`}: ${bars[miss].map((p) => p.th).join(' + ')} = ${N} จังหวะ${bars[miss].some((p) => p.trip) ? ' (triplet 3 ตัวนับเป็น 1 จังหวะ)' : ''}\nขั้นที่ 3: ครบห้องก่อนโน้ต ${ansL}\nคำตอบ: just before note ${ansL}`,
          en: `Step 1: ${ts} = ${N} ${bn} beats in a bar.\nStep 2: count from ${miss === 0 ? 'the beginning' : `bar ${miss + 1}`}: ${bars[miss].map((p) => p.en).join(' + ')} = ${N} beats${bars[miss].some((p) => p.trip) ? ' (a triplet counts as one beat)' : ''}.\nStep 3: the bar is full just before note ${ansL}.\nAnswer: just before note ${ansL}`,
          why: why.map((x) => x[0]), whyEn: why.map((x) => x[1]),
          tip: 'นับเป็นจังหวะตามตัวเลขล่าง (2/2 นับ minim · 3/8 นับ quaver) และ triplet 3 ตัวเท่ากับ 2 ตัว', tipEn: 'Count beats in the unit of the bottom number; three triplet notes take the time of two',
          img: [{ cap: 'เติมเส้นกั้นห้องแล้ว', capEn: 'With the bar-line added', n: { clef, time: ts, ...(key !== 'C' ? { key } : {}), beam: true, groups: grp(u), end: 'final', ...(fixedT.length ? { tuplets: fixedT } : {}), notes: fixed } }],
        },
      };
    };
  }
  // 1.3 นับค่าโน้ต (รวม dotted semibreve)
  const VAL2 = { ...VAL, 'dotted semibreve': 6 };
  const HM2 = [['semiquaver', 'dotted crotchet'], ['quaver', 'dotted semibreve'], ['crotchet', 'dotted semibreve'], ['minim', 'dotted semibreve'], ['semiquaver', 'minim'], ['quaver', 'dotted minim'], ['crotchet', 'semibreve'], ['semiquaver', 'dotted quaver'], ['quaver', 'semibreve']];
  const vNote = (name) => (name === 'dotted semibreve' ? { keys: ['B4'], dur: 'w', dots: 1 } : valNote(name));
  function howManyGen() {
    return () => {
      const [uu, t] = pick(HM2), ans = VAL2[t] / VAL2[uu], img = Math.random() < 0.5;
      const cand = shuffle([...new Set([ans - 1, ans + 1, ans + 2, ans - 2, ans * 2, ans / 2, ans + 3])].filter((x) => x > 0 && Number.isInteger(x) && x !== ans)).slice(0, 3);
      const how = VAL2[uu] < 1 ? [`${t} ยาว ${fr(VAL2[t])} จังหวะ crotchet และ 1 จังหวะมี ${uu} ${1 / VAL2[uu]} ตัว: ${fr(VAL2[t])} × ${1 / VAL2[uu]} = ${ans}`, `A ${t} lasts ${fr(VAL2[t])} crotchets; each crotchet holds ${1 / VAL2[uu]} ${uu}s: ${fr(VAL2[t])} × ${1 / VAL2[uu]} = ${ans}`]
        : [`${t} ยาว ${VAL2[t]} จังหวะ crotchet ส่วน ${uu} ยาว ${VAL2[uu]}: ${VAL2[t]} ÷ ${VAL2[uu]} = ${ans}`, `A ${t} lasts ${VAL2[t]} crotchets and a ${uu} ${VAL2[uu]}: ${VAL2[t]} ÷ ${VAL2[uu]} = ${ans}`];
      const why = cand.map((w) => { const v = w * VAL2[uu], nm = Object.keys(VAL2).find((k) => Math.abs(VAL2[k] - v) < 1e-9); return [`${uu} ${w} ตัวยาว ${fr(v)} จังหวะ${nm ? ` เท่ากับ ${nm}` : ''}`, `${w} ${uu}s = ${fr(v)} beats${nm ? ` (a ${nm})` : ''}`]; });
      return {
        tag: tag('Rhythm'), q: img ? `How many ${uu}s are there in this note?` : `How many ${uu}s are there in a ${t}?`, c: [String(ans), ...cand.map(String)],
        ...(img ? { notation: { clef: 'treble', notes: [vNote(t)] } } : {}),
        ex: { qAlt: `${img ? 'โน้ตตัวนี้' : t} เท่ากับ ${uu} กี่ตัว`, th: `${img ? `โน้ตในโจทย์คือ ${t}\n` : ''}${how[0]}\nคำตอบ: ${ans}`, en: `${img ? `The note is a ${t}.\n` : ''}${how[1]}.\nAnswer: ${ans}`, why: why.map((x) => x[0]), whyEn: why.map((x) => x[1]), tip: 'dotted semibreve = 6 crotchet · จุดเพิ่มครึ่งหนึ่งเสมอ', tipEn: 'A dotted semibreve = 6 crotchets · a dot always adds half' },
      };
    };
  }
  // 1.6 เขียนใหม่ด้วยค่าโน้ตครึ่งหนึ่งหรือสองเท่า
  const HALF = { '2/2': '2/4', '3/2': '3/4', '4/2': '4/4', '3/4': '3/8' }, DOUBLE = { '2/4': '2/2', '3/4': '3/2', '4/4': '4/2', '3/8': '3/4' };
  function rewriteGen() {
    return () => {
      const half = Math.random() < 0.55, map = half ? HALF : DOUBLE, src = pick(Object.keys(map)), dst = map[src];
      const [N, u] = src.split('/').map(Number), u2 = +dst.split('/')[1], clef = pick(['treble', 'bass']);
      const pcs = bar2(N, u, { noRest: true, noTrip: true });
      if ((u2 === 8 || u === 8) && pcs.some((p) => p.q)) throw new Error('needs 32nd');
      const pool = nats(clef === 'treble' ? 'D4' : 'G2', clef === 'treble' ? 'F5' : 'B3');
      const ks = []; const nx = walker(pool); pcs.forEach((p) => p.d.forEach(() => ks.push(nx())));
      let ki = 0; const seq = () => ks[ki++ % ks.length];
      const orig = render([pcs], u, seq, 'C').notes; ki = 0;
      const right = render([pcs], u2, seq, 'C').notes; ki = 0;
      // ตัวเลือกผิด 1: ค่าโน้ตถูกแต่อัตราจังหวะเดิม · ผิด 2: แปลงไม่ครบ (ตัวสุดท้ายยังเป็นค่าเดิม)
      const lazy = right.slice(); lazy[lazy.length - 1] = { ...orig[orig.length - 1] };
      if (JSON.stringify(lazy) === JSON.stringify(right)) throw new Error('same');
      const opts = shuffle([{ n: right, t: dst, ok: true }, { n: right, t: src, th: `อัตราจังหวะยังเป็น ${src} ซึ่งต้องเปลี่ยนเป็น ${dst} ด้วย`, en: `the time signature should change to ${dst}` }, { n: lazy, t: dst, th: 'โน้ตตัวสุดท้ายยังไม่ได้แปลงค่า', en: 'the last note has not been changed' }]);
      const L = ['A', 'B', 'C'], ci = opts.findIndex((o) => o.ok), wi = [0, 1, 2].filter((k) => k !== ci);
      const g2 = grp(u2), g1 = grp(u);
      return {
        tag: tag('Rhythm'), q: `Which shows this bar correctly rewritten using notes of ${half ? 'half' : 'double'} the value?`, c: [L[ci], ...wi.map((k) => L[k])],
        notation: { multi: [{ label: 'โจทย์', n: { clef, time: src, beam: true, groups: g1, notes: orig } }, ...opts.map((o, k) => ({ label: L[k], n: { clef, time: o.t, beam: true, groups: o.t === src ? g1 : g2, quiz: o.ok ? undefined : 'rewrite', notes: o.n } }))] },
        ex: {
          qAlt: `บรรทัดใดเขียนห้องนี้ใหม่ด้วยค่าโน้ต${half ? 'ครึ่งหนึ่ง' : 'สองเท่า'}ได้ถูกต้อง`,
          th: `${half ? 'ค่าโน้ตครึ่งหนึ่ง: minim → crotchet · crotchet → quaver · quaver → semiquaver' : 'ค่าโน้ตสองเท่า: quaver → crotchet · crotchet → minim · minim → semibreve'}\nอัตราจังหวะต้องเปลี่ยนตาม: ${src} → ${dst} (จำนวนจังหวะเท่าเดิม แต่ชนิดของจังหวะเปลี่ยน) = บรรทัด ${L[ci]}`,
          en: `${half ? 'Half the value: minim → crotchet, crotchet → quaver, quaver → semiquaver' : 'Double the value: quaver → crotchet, crotchet → minim, minim → semibreve'}.\nThe time signature changes too: ${src} → ${dst} (same number of beats, different beat) = line ${L[ci]}.`,
          why: wi.map((k) => `${L[k]}: ${opts[k].th}`), whyEn: wi.map((k) => `${L[k]}: ${opts[k].en}`),
          tip: 'ตัวเลขบนเท่าเดิม ตัวเลขล่างคูณหรือหาร 2 ตามค่าโน้ต', tipEn: 'The top number stays; the bottom number doubles or halves with the note values',
        },
      };
    };
  }

  /* ---------------- 2 PITCH ---------------- */
  function noteGen2() {
    return () => {
      const clef = pick(['treble', 'bass']), C = CL[clef];
      const all = nats(R2[clef][0], R2[clef][1]), ledger = all.filter((n) => dIndex(n) < dIndex(clef === 'treble' ? 'D4' : 'F2') || dIndex(n) > dIndex(clef === 'treble' ? 'G5' : 'B3'));
      const nat = Math.random() < 0.55 ? pick(ledger) : pick(all);
      let kind = pick(['nat', 'acc', 'key', 'key']), key = null, acc = '';
      if (kind === 'acc') { acc = pick(['#', 'b']); if (badAcc(nat[0], acc)) acc = acc === '#' ? 'b' : '#'; }
      if (kind === 'key') { const ks = ['A', 'Bb', 'Eb', 'G', 'D', 'F'].filter((k) => sigOf(k)[nat[0]]); if (!ks.length) kind = 'nat'; else { key = pick(ks); acc = sigOf(key)[nat[0]]; } }
      const note = withAcc(nat, acc), name = pc(note), L = nat[0], li = LETTERS.indexOf(L), s = SYM[acc];
      const otherL = clef === 'treble' ? LETTERS[(li + 2) % 7] : LETTERS[(li + 5) % 7];
      const cands = [];
      if (kind !== 'nat') cands.push([L, kind === 'key' ? [`${L}: ลืมดู key signature ซึ่งมี ${L}${s}`, `${L}: the key signature has ${L}${s}`] : [`${L}: ลืมเครื่องหมายหน้าโน้ต`, `${L}: the accidental was missed`]]);
      shuffle([[otherL + s, [`${otherL}${s}: เป็นชื่อของตำแหน่งนี้ใน${clef === 'treble' ? 'กุญแจฟา' : 'กุญแจซอล'}`, `${otherL}${s} is this position in the ${clef === 'treble' ? 'bass' : 'treble'} clef`]], [LETTERS[(li + 1) % 7] + s, [`${LETTERS[(li + 1) % 7]}${s}: สูงกว่า 1 ขั้น (นับเส้นน้อยผิด)`, `${LETTERS[(li + 1) % 7]}${s} is one step too high`]], [LETTERS[(li + 6) % 7] + s, [`${LETTERS[(li + 6) % 7]}${s}: ต่ำกว่า 1 ขั้น (นับเส้นน้อยผิด)`, `${LETTERS[(li + 6) % 7]}${s} is one step too low`]]]).forEach((c) => cands.push(c));
      const wrong = []; cands.forEach((c) => { if (c[0] !== name && wrong.length < 3 && !wrong.some((w) => w[0] === c[0])) wrong.push(c); });
      const [pTh, pEn] = posOf(nat, clef), walk = letterWalk(C.ref, nat).map((x) => x[0]);
      return {
        tag: tag('Pitch'), q: 'Choose the correct name of this note.', c: [name, ...wrong.map((w) => w[0])],
        notation: { clef, ...(key ? { key } : {}), notes: [W(note, key ? { accs: [''] } : {})] },
        ex: {
          qAlt: 'เลือกชื่อที่ถูกต้องของโน้ตตัวนี้',
          th: `ขั้นที่ 1: ${C.th} ${C.refTh}\nขั้นที่ 2: โน้ตอยู่ที่${pTh} ไล่จาก ${C.ref[0]}: ${walk.join(' → ')}${kind === 'acc' ? `\nขั้นที่ 3: มี${ACCTH[acc]}หน้าโน้ต → ${name}` : ''}${kind === 'key' ? `\nขั้นที่ 3: key signature มี ${L}${s} → ${name}` : ''}\nคำตอบ: ${name}`,
          en: `Step 1: ${C.en}: ${C.refEn}.\nStep 2: the note is on ${pEn}; count from ${C.ref[0]}: ${walk.join(' → ')}.${kind === 'acc' ? `\nStep 3: it has a ${ACCEN[acc]} → ${name}.` : ''}${kind === 'key' ? `\nStep 3: the key signature has ${L}${s} → ${name}.` : ''}\nAnswer: ${name}`,
          why: wrong.map((w) => w[1][0]), whyEn: wrong.map((w) => w[1][1]),
          tip: clef === 'treble' ? 'เส้นน้อยใต้กุญแจซอล: C (เส้นแรก) A (เส้นที่สอง) · เหนือบรรทัด: A (เส้นแรก) C (เส้นที่สอง)' : 'เส้นน้อยใต้กุญแจฟา: E (เส้นแรก) C (เส้นที่สอง) · เหนือบรรทัด: C (เส้นแรก) E (เส้นที่สอง)',
          tipEn: clef === 'treble' ? 'Ledger lines below the treble stave: C, A · above: A, C' : 'Ledger lines below the bass stave: E, C · above: C, E',
        },
      };
    };
  }
  function clefForGen2() {
    return () => {
      const pos = pick(nats('A3', 'C6')), bassNat = fromDIndex(dIndex(pos) - 12), ans = pick(['treble', 'bass']), other = ans === 'treble' ? 'bass' : 'treble';
      const named = (ans === 'treble' ? pos : bassNat)[0];
      const [pTh, pEn] = posOf(pos, 'treble');
      return {
        tag: tag('Pitch'), q: `Which clef is needed to make this note ${named}?`, c: [`${ans} clef`, `${other} clef`],
        notation: { clef: 'none', notes: [W(pos)] },
        ex: {
          qAlt: `ต้องใส่กุญแจอะไรโน้ตตัวนี้จึงจะเป็น ${named}`,
          th: `โน้ตอยู่ที่${pTh}\nถ้าใส่กุญแจซอลคือ ${pos[0]} · ถ้าใส่กุญแจฟาคือ ${bassNat[0]}\nโจทย์ต้องการ ${named} จึงใช้${ans === 'treble' ? 'กุญแจซอล' : 'กุญแจฟา'}`,
          en: `The note is on ${pEn}.\nTreble clef: ${pos[0]} · bass clef: ${bassNat[0]}.\nWe want ${named}, so the ${ans} clef is needed.`,
          why: [`ถ้าใส่${other === 'treble' ? 'กุญแจซอล' : 'กุญแจฟา'}จะเป็น ${(other === 'treble' ? pos : bassNat)[0]}`], whyEn: [`With the ${other} clef it would be ${(other === 'treble' ? pos : bassNat)[0]}`],
          tip: 'ตำแหน่งเดียวกัน ชื่อในกุญแจฟาสูงกว่ากุญแจซอล 2 ตัวอักษร (รวมบนเส้นน้อยด้วย)', tipEn: 'On the same line or space, the bass-clef name is two letters higher (ledger lines too)',
          img: [{ cap: `กุญแจซอล = ${pos[0]} · กุญแจฟา = ${bassNat[0]}`, capEn: `Treble = ${pos[0]} · bass = ${bassNat[0]}`, n: { multi: [{ label: pos[0], n: { clef: 'treble', notes: [W(pos)] } }, { label: bassNat[0], n: { clef: 'bass', notes: [W(bassNat)] } }] } }],
        },
      };
    };
  }
  // 2.3 เขียนโน้ตเสียงเดียวกันในอีกกุญแจ (ช่วง A3–E4 ที่เขียนได้ทั้งสองกุญแจ)
  function samePitchGen() {
    return () => {
      const from = pick(['treble', 'bass']), to = from === 'treble' ? 'bass' : 'treble';
      const nat = pick(['A3', 'B3', 'C4', 'D4', 'E4']), acc = Math.random() < 0.3 ? pick(['#', 'b']) : '';
      if (acc && badAcc(nat[0], acc)) throw new Error('acc');
      const k = withAcc(nat, acc);
      const samePos = to === 'bass' ? fromDIndex(dIndex(nat) - 12) : fromDIndex(dIndex(nat) + 12);   // ตำแหน่งเดียวกันบนบรรทัด (ผิด)
      const octUp = fromDIndex(dIndex(nat) + 7), octDn = fromDIndex(dIndex(nat) - 7);
      const wrongs = [{ k: withAcc(samePos, acc), th: 'เขียนไว้ตำแหน่งเดียวกันบนบรรทัด ทำให้เป็นคนละโน้ต', en: 'same line or space, so a different note' }, { k: withAcc(Math.random() < 0.5 ? octUp : octDn, acc), th: 'ชื่อถูกแต่ผิด octave', en: 'right letter, wrong octave' }];
      const rng = (x) => dIndex(x) >= dIndex(R2[to][0]) && dIndex(x) <= dIndex(R2[to][1]);
      if (!wrongs.every((w) => rng(natOf(w.k)))) throw new Error('range');
      const opts = shuffle([{ k, ok: true }, ...wrongs]), L = ['A', 'B', 'C'], ci = opts.findIndex((o) => o.ok), wi = [0, 1, 2].filter((x) => x !== ci);
      return {
        tag: tag('Pitch'), q: `Which shows this note written at the same pitch in the ${to} clef?`, c: [L[ci], ...wi.map((x) => L[x])],
        notation: { multi: [{ label: 'โจทย์', n: { clef: from, notes: [W(k)] } }, ...opts.map((o, i) => ({ label: L[i], n: { clef: to, notes: [W(o.k)] } }))] },
        ex: {
          qAlt: `ข้อใดเขียนโน้ตตัวนี้เสียงเดิมใน${to === 'bass' ? 'กุญแจฟา' : 'กุญแจซอล'}`,
          th: `โน้ตในโจทย์คือ ${pc(k)} ${nat.slice(-1) === '4' && nat[0] === 'C' ? '(middle C)' : dIndex(nat) < dIndex('C4') ? '(ต่ำกว่า middle C)' : '(สูงกว่า middle C)'}\nใน${to === 'bass' ? 'กุญแจฟา' : 'กุญแจซอล'} ${pc(k)} ตัวเดียวกันอยู่ที่${posOf(nat, to)[0]} = ข้อ ${L[ci]}`,
          en: `The note is ${pc(k)}${nat === 'C4' ? ' (middle C)' : dIndex(nat) < dIndex('C4') ? ', below middle C' : ', above middle C'}.\nIn the ${to} clef the same ${pc(k)} is on ${posOf(nat, to)[1]} = ${L[ci]}.`,
          why: wi.map((x) => `${L[x]}: ${opts[x].th}`), whyEn: wi.map((x) => `${L[x]}: ${opts[x].en}`),
          tip: 'เทียบกับ middle C ก่อนเสมอ: middle C อยู่เส้นน้อยใต้กุญแจซอลและเส้นน้อยเหนือกุญแจฟา', tipEn: 'Measure from middle C: one ledger line below the treble stave, one above the bass stave',
        },
      };
    };
  }
  // 2.4 เทียบเสียงของโน้ตสองตัวในคนละกุญแจ
  function compareGen() {
    return () => {
      const c1 = pick(['treble', 'bass']), c2 = c1 === 'treble' ? 'bass' : 'treble';
      const pickIn = (clef) => pick(nats(clef === 'treble' ? 'A3' : 'E3', clef === 'treble' ? 'F4' : 'E4'));
      const n1 = pickIn(c1), n2 = pickIn(c2), a1 = pick(['', '#', 'b']), a2 = pick(['', '#', 'b']);
      if (badAcc(n1[0], a1) || badAcc(n2[0], a2)) throw new Error('acc');
      const k1 = withAcc(n1, a1), k2 = withAcc(n2, a2);
      if (midi(k1) === midi(k2)) throw new Error('equal');
      const kind = pick(['firstLower', 'secondLower', 'secondHigher']);
      const truth = kind === 'firstLower' ? midi(k1) < midi(k2) : kind === 'secondLower' ? midi(k2) < midi(k1) : midi(k2) > midi(k1);
      const stmt = { firstLower: 'The first note sounds lower than the second note.', secondLower: 'The second note sounds lower than the first note.', secondHigher: 'The second note sounds higher than the first note.' }[kind];
      const lower = midi(k1) < midi(k2) ? k1 : k2;
      const desc = (k) => `${pc(k)}${k.slice(-1)}`;
      return {
        tag: tag('Pitch'), q: `${stmt} True or false?`, c: TF(truth),
        notation: { multi: [{ label: '1', n: { clef: c1, notes: [W(k1, { accs: [a1 || 'n'] })], courtesy: true } }, { label: '2', n: { clef: c2, notes: [W(k2, { accs: [a2 || 'n'] })], courtesy: true } }] },
        ex: {
          qAlt: 'ข้อความนี้จริงหรือเท็จ',
          th: `ตัวที่ 1 (${c1 === 'treble' ? 'กุญแจซอล' : 'กุญแจฟา'}) คือ ${desc(k1)} · ตัวที่ 2 (${c2 === 'treble' ? 'กุญแจซอล' : 'กุญแจฟา'}) คือ ${desc(k2)} (ตัวเลขบอก octave: 4 = octave ของ middle C)\n${desc(lower)} ต่ำกว่า → ข้อความนี้${truth ? 'ถูก' : 'ผิด'}`,
          en: `Note 1 (${c1} clef) is ${desc(k1)}; note 2 (${c2} clef) is ${desc(k2)} (4 = the octave of middle C).\n${desc(lower)} is lower, so the statement is ${truth ? 'true' : 'false'}.`,
          why: [truth ? 'ข้อความถูกต้อง' : `${desc(lower)} คือตัวที่ต่ำกว่า`], whyEn: [truth ? 'The statement is correct' : `${desc(lower)} is the lower note`],
          tip: 'อ่านชื่อและ octave ของทั้งสองตัวก่อน แล้วค่อยเทียบ อย่าเทียบจากตำแหน่งบนบรรทัด', tipEn: 'Name both notes with their octave first; never compare their positions on the staves',
        },
      };
    };
  }

  /* ---------------- 3 KEYS AND SCALES ---------------- */
  const KP = { treble: { F: 'F5', C: 'C5', G: 'G5', B: 'B4', E: 'E5', A: 'A4' }, bass: { F: 'F3', C: 'C3', G: 'G3', B: 'B2', E: 'E3', A: 'A2' } };
  const KLOW2 = { treble: { E: 'E4', G: 'G4', F: 'F4' }, bass: { G: 'G2', A: 'A3', F: 'F2', B: 'B3' } };
  function keySigPicGen2() {
    return () => {
      const k = pick(['A', 'Bb', 'Eb', 'A', 'Bb', 'Eb', 'D', 'F', 'G']), clef = pick(['treble', 'bass']), P = KP[clef];
      const list = sigList(k).map((x) => [x[0], x.endsWith('♯') ? '#' : 'b']);
      const g = (arr) => arr.map(([l, a, pos]) => ({ keys: [pos || P[l]], dur: 'w', accs: [a], ghost: true }));
      const wr = [];
      if (list.length > 1) { const sw = list.slice(); [sw[0], sw[1]] = [sw[1], sw[0]]; wr.push({ v: g(sw), th: `เรียงผิด ต้องเริ่มที่ ${list[0][0]}${SYM[list[0][1]]}`, en: `wrong order: it must start with ${list[0][0]}${SYM[list[0][1]]}` }); wr.push({ v: g(list.slice(0, -1)), th: `ขาด ${list[list.length - 1][0]}${SYM[list[list.length - 1][1]]}`, en: `${list[list.length - 1][0]}${SYM[list[list.length - 1][1]]} is missing` }); }
      const low = list.find(([l]) => KLOW2[clef][l]);
      if (low) wr.push({ v: g(list.map(([l, a]) => [l, a, l === low[0] ? KLOW2[clef][l] : null])), th: `${low[0]}${SYM[low[1]]} อยู่ผิดตำแหน่ง (${posOf(KLOW2[clef][low[0]], clef)[0]})`, en: `${low[0]}${SYM[low[1]]} is in the wrong place` });
      const flip = list.map(([l, a]) => [l, a === '#' ? 'b' : '#']);
      wr.push({ v: g(flip), th: `ใช้${list[0][1] === '#' ? 'แฟลต' : 'ชาร์ป'}แทน${list[0][1] === '#' ? 'ชาร์ป' : 'แฟลต'}`, en: `it uses ${list[0][1] === '#' ? 'flats' : 'sharps'} instead of ${list[0][1] === '#' ? 'sharps' : 'flats'}` });
      if (list.length < 3) { const more = sigList(['G', 'D', 'A'].includes(k) ? { G: 'D', D: 'A', A: 'E' }[k] : { F: 'Bb', Bb: 'Eb', Eb: 'Ab' }[k]).map((x) => [x[0], x.endsWith('♯') ? '#' : 'b']); wr.push({ v: g(more), th: `มีเครื่องหมาย ${more.length} ตัว มากเกินไป`, en: `it has ${more.length} accidentals, one too many` }); }
      const opts = shuffle([{ v: g(list), ok: true }, ...shuffle(wr).slice(0, 3)]), L = ['A', 'B', 'C', 'D'].slice(0, opts.length), ci = opts.findIndex((o) => o.ok), wi = L.map((_, i) => i).filter((i) => i !== ci);
      return {
        tag: tag('Keys & scales'), q: `Which is the correctly written key signature of ${KN(k)}?`, c: [L[ci], ...wi.map((i) => L[i])],
        notation: { multi: opts.map((o, i) => ({ label: L[i], n: { clef, notes: o.v } })) },
        ex: {
          qAlt: `ข้อใดเขียน key signature ของ ${KN(k)} ได้ถูกต้อง`,
          th: `${KN(k)} มี ${sigList(k).join(' ')} เรียงตามลำดับ${list[0][1] === '#' ? 'ชาร์ป F C G' : 'แฟลต B E A'} และวางบนเส้นหรือช่องของโน้ตนั้นพอดี = ข้อ ${L[ci]}`,
          en: `${KN(k)} has ${sigList(k).join(' ')}, in the order ${list[0][1] === '#' ? 'F C G' : 'B E A'}, each on its own line or space = ${L[ci]}.`,
          why: wi.map((i) => `${L[i]}: ${opts[i].th}`), whyEn: wi.map((i) => `${L[i]}: ${opts[i].en}`),
          tip: 'ชาร์ป F C G D A E B · แฟลต B E A D G C F', tipEn: 'Sharps F C G D A E B · flats B E A D G C F',
          img: [{ cap: `${KN(k)} ใน${CL[clef].th}`, capEn: `${KN(k)} in the ${CL[clef].en}`, n: { clef, key: k } }],
        },
      };
    };
  }
  // 3.3 โน้ตตัวไหนต้องเติมเครื่องหมาย (ทำนองที่ไม่มี key signature) — รวมคีย์ไมเนอร์ (ขั้นที่ 7 ต้องยก)
  function needAccGen2() {
    return () => {
      const k = pick(NEW2.concat([['D', 'major'], ['F', 'major']])), clef = pick(['treble', 'bass']);
      const sig = sigOf(sigKey(k)), need = { ...sig };
      if (k[1] === 'minor') { const r = raised(k); need[r[0]] = parse(r).acc || 'n'; }
      const sp = Object.keys(need).filter((l) => need[l] !== 'n');
      if (!sp.length) throw new Error('none');
      const ok = nats(clef === 'treble' ? 'C4' : 'F2', clef === 'treble' ? 'G5' : 'C4').filter((n) => !sp.includes(n[0]));
      const next = walker(ok), N = pick([3, 4]), notes = [];
      [bar2(N, 4, { noRest: true, noTrip: true }), bar2(N, 4, { noRest: true, noTrip: true })].forEach((pcs, bi) => { if (bi) notes.push({ bar: true }); render([pcs], 4, next, 'C').notes.forEach((x) => notes.push(x)); });
      const idx = notes.map((x, i) => (x.bar ? -1 : i)).filter((i) => i > 0);
      if (idx.length < 5) throw new Error('short');
      const j = pick(idx.slice(0, -1)), spec = pick(sp);
      const near = nats(clef === 'treble' ? 'C4' : 'F2', clef === 'treble' ? 'G5' : 'C4').filter((n) => n[0] === spec).sort((a, b) => Math.abs(dIndex(a) - dIndex(notes[j].keys[0])) - Math.abs(dIndex(b) - dIndex(notes[j].keys[0])))[0];
      notes[j] = { ...notes[j], keys: [near] };
      const others = shuffle(idx.filter((i) => i !== j)).slice(0, 3), marks = [j, ...others].sort((a, b) => a - b), L = ['A', 'B', 'C', 'D'];
      const plain = notes.slice(); marks.forEach((i, x) => { notes[i] = { ...notes[i], txtAbove: L[x] }; });
      const ansL = L[marks.indexOf(j)], wl = L.filter((l) => l !== ansL), isR = k[1] === 'minor' && raised(k)[0] === spec;
      const fixed = plain.map((x, i) => (i === j ? { ...x, keys: [withAcc(near, need[spec])] } : x));
      return {
        tag: tag('Keys & scales'), q: `This melody is in ${KName(k)}, but the key signature has been left out. Which marked note needs an accidental?`, c: [ansL, ...wl],
        notation: { clef, time: `${N}/4`, end: 'final', beam: true, groups: ['1/4'], notes },
        ex: {
          qAlt: `ทำนองนี้อยู่ในคีย์ ${KName(k)} แต่ไม่ได้เขียน key signature โน้ตที่มีป้ายตัวใดต้องเติมเครื่องหมาย`,
          th: `${KName(k)}: key signature ${sigDesc(k)}${k[1] === 'minor' ? ` และขั้นที่ 7 ต้องยกเป็น ${pc(raised(k))} (harmonic minor)` : ''}\nโน้ต ${ansL} คือ ${spec} ต้องเป็น ${spec}${SYM[need[spec]]}${isR ? ' ซึ่งเป็นขั้นที่ 7 ที่ยกขึ้น' : ''}\nคำตอบ: ${ansL}`,
          en: `${KName(k)}: key signature ${sigDescEn(k)}${k[1] === 'minor' ? `, plus the raised 7th ${pc(raised(k))} (harmonic minor)` : ''}.\nNote ${ansL} is ${spec}, which must be ${spec}${SYM[need[spec]]}.\nAnswer: ${ansL}`,
          why: wl.map((l) => `${l} คือ ${plain[marks[L.indexOf(l)]].keys[0][0]} ซึ่งไม่ต้องเติมเครื่องหมายใน ${KName(k)}`), whyEn: wl.map((l) => `${l} is ${plain[marks[L.indexOf(l)]].keys[0][0]}, which needs no accidental in ${KName(k)}`),
          tip: keyFacts, tipEn: 'A minor key uses its relative major’s key signature and raises the 7th with an accidental',
          img: [{ cap: 'เติมเครื่องหมายแล้ว', capEn: 'With the accidental added', n: { clef, time: `${N}/4`, end: 'final', beam: true, groups: ['1/4'], notes: fixed } }],
        },
      };
    };
  }
  // 3.4 ทำนองนี้อยู่ในคีย์อะไร
  function melodyKeyGen() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), maj = sigKey(k), minor = k[1] === 'minor';
      const sc = scale2(ton(clef, k), k[1]), deg = (i) => sc[i];
      // ทำนอง 2 ห้อง 4/4: เริ่มที่ขั้น 1 หรือ 5 · ไมเนอร์มีขั้นที่ 7 ที่ยกขึ้น · จบที่โทนิก
      const pat = minor ? pick([[0, 2, 4, 2, 6, 7], [4, 3, 2, 1, 6, 7], [0, 1, 2, 3, 6, 7]]) : pick([[0, 2, 4, 2, 6, 7], [4, 5, 4, 2, 1, 0], [0, 1, 2, 3, 1, 0]]);
      const ks = pat.map(deg).filter(Boolean);
      if (ks.length < 6) throw new Error('scale');
      const notes = [K2(ks[0]), K2(ks[1]), K2(ks[2]), K2(ks[3]), { bar: true }, K2(ks[4], 'h'), K2(ks[5], 'h')];
      function K2(x, d) { const p = parse(x), inSig = (sigOf(maj)[p.letter] || '') === (p.acc || ''); return { keys: [x], dur: d || 'q', accs: [inSig ? '' : (p.acc || 'n')] }; }
      const twin = minor ? [maj, 'major'] : (RELMIN[maj] ? [RELMIN[maj], 'minor'] : null);
      const others = shuffle(KEYS2.filter((x) => KName(x) !== KName(k) && (!twin || KName(x) !== KName(twin)))).slice(0, twin ? 2 : 3);
      const c = [KName(k), ...(twin ? [KName(twin)] : []), ...others.map(KName)];
      return {
        tag: tag('Keys & scales'), q: 'What is the key of this melody?', c,
        notation: { clef, ...(maj !== 'C' ? { key: maj } : {}), time: '4/4', end: 'final', notes },
        ex: {
          qAlt: 'ทำนองนี้อยู่ในคีย์อะไร',
          th: `ขั้นที่ 1: key signature ${sigDesc(k)} = ${KN(maj)}${RELMIN[maj] ? ` หรือ ${pretty(RELMIN[maj])} minor` : ''}\nขั้นที่ 2: ${minor ? `มี ${pc(raised(k))} ซึ่งเป็นขั้นที่ 7 ที่ยกขึ้นของ ${KName(k)} → คีย์ไมเนอร์` : 'ไม่มีขั้นที่ 7 ที่ยกขึ้นของไมเนอร์ → คีย์เมเจอร์'}\nขั้นที่ 3: ทำนองจบที่ ${pc(ks[5])} ซึ่งเป็นโทนิก\nคำตอบ: ${KName(k)}`,
          en: `Step 1: the key signature (${sigDescEn(k)}) means ${KN(maj)}${RELMIN[maj] ? ` or ${pretty(RELMIN[maj])} minor` : ''}.\nStep 2: ${minor ? `${pc(raised(k))}, the raised 7th of ${KName(k)}, appears → minor` : 'there is no raised minor 7th → major'}.\nStep 3: it ends on the tonic ${pc(ks[5])}.\nAnswer: ${KName(k)}`,
          why: c.slice(1).map((x) => (twin && x === KName(twin) ? `${x} ใช้ key signature เดียวกัน แต่${minor ? 'ไม่มีขั้นที่ 7 ที่ยกขึ้น' : 'จะต้องมีขั้นที่ 7 ที่ยกขึ้น'} และจบที่ ${x.split(' ')[0]}` : `${x} มี key signature ต่างกัน`)),
          whyEn: c.slice(1).map((x) => (twin && x === KName(twin) ? `${x} shares the key signature but ${minor ? 'would have no raised 7th' : 'would need a raised 7th'}` : `${x} has a different key signature`)),
          tip: 'key signature บอกได้ 2 คีย์ (เมเจอร์และไมเนอร์คู่กัน) ดูเครื่องหมายจรของขั้นที่ 7 และโน้ตตัวสุดท้าย', tipEn: 'A key signature gives two keys; check for the raised 7th and the last note',
        },
      };
    };
  }
  // 3.5 ขั้นของบันไดเสียง (จริงหรือเท็จ)
  function degreeGen2() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), sc = scale2(ton(clef, k), k[1]), d = 1 + Math.floor(Math.random() * 7);
      // Qual Spec G2: “degrees of scale beyond one octave, above the tonic” → บางข้อแสดงโน้ตสูงขึ้นอีก 1 octave (ไม่เกินเส้นน้อย 2 เส้น)
      const up8 = (x) => x.replace(/\d+$/, (o) => String(+o + 1));
      const high = d >= 2 && dIndex(natOf(up8(sc[d - 1]))) <= dIndex(R2[clef][1]) && Math.random() < 0.4, real = high ? up8(sc[d - 1]) : sc[d - 1];
      const hiTh = high ? `\nโน้ตตัวนี้สูงกว่าโทนิกเกินหนึ่ง octave แต่ขั้นนับตามชื่อโน้ต จึงยังเป็นขั้นที่ ${d}` : '', hiEn = high ? ` The note is more than an octave above the tonic, but it is still degree ${d}.` : '';
      let shown = real, stated = d, truth = Math.random() < 0.45, why = 'ข้อความถูกต้อง', whyEn = 'The statement is correct';
      if (!truth) { if (parse(real).acc && Math.random() < 0.5) { shown = natOf(real); why = `ขั้นที่ ${d} คือ ${pc(real)} แต่โน้ตไม่มีเครื่องหมาย`; whyEn = `degree ${d} is ${pc(real)}, but the note has no accidental`; } else { stated = pick([d - 1, d + 1, d - 2, d + 2].filter((x) => x >= 1 && x <= 8 && x !== d && !(d === 1 && x === 8))); why = `โน้ตนี้คือขั้นที่ ${d}`; whyEn = `this is degree ${d}`; } }
      return {
        tag: tag('Keys & scales'), q: `This is the ${ORD[stated]} degree of the scale of ${KName(k)}${k[1] === 'minor' ? ' (harmonic)' : ''}. True or false?`, c: TF(truth),
        notation: { clef, notes: [W(shown)] },
        ex: { qAlt: `โน้ตตัวนี้คือขั้นที่ ${stated} ของบันไดเสียง ${KName(k)} จริงหรือเท็จ`, th: `${KName(k)}${k[1] === 'minor' ? ' (harmonic)' : ''}: ${sc2Txt(sc)}\n${truth ? `${pc(real)} คือขั้นที่ ${d} จริง` : why} ข้อความนี้${truth ? 'ถูก' : 'ผิด'}${hiTh}`, en: `${KName(k)}: ${sc2Txt(sc)}.\n${truth ? `${pc(real)} is degree ${d}.` : whyEn + '.'} ${truth ? 'True' : 'False'}.${hiEn}`, why: [why], whyEn: [whyEn], tip: 'harmonic minor ยกขั้นที่ 7 ขึ้นครึ่งเสียงเสมอ', tipEn: 'The harmonic minor always raises the 7th' },
      };
    };
  }
  // 3.6–3.8 บันไดเสียงเขียนถูกไหม · 3.4 semitone · 3.9 เติมโน้ตให้ครบ
  function errorsOf(k, sc) {
    const out = [], sig = sigOf(sigKey(k));
    sc.forEach((x, i) => {
      if (i === 0 || i === 7) return;
      const a = parse(x).acc;
      if (a) out.push({ i, a: natOf(x), th: `${pc(x)} ขาดเครื่องหมาย (เขียนเป็น ${x[0]})`, en: `${pc(x)} has lost its accidental` });
      else { const ac = sig[x[0]] ? '' : (!badAcc(x[0], '#') ? '#' : 'b'); if (ac) out.push({ i, a: withAcc(x, ac), th: `${pc(withAcc(x, ac))} มีเครื่องหมายเกินมา`, en: `${pc(withAcc(x, ac))} has an extra accidental` }); }
    });
    return out;
  }
  function scaleCheckGen2() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), sc = scale2(ton(clef, k), k[1]), asc = Math.random() < 0.5, dir = asc ? 'ascending' : 'descending', dirTh = asc ? 'ขาขึ้น' : 'ขาลง';
      const errs = errorsOf(k, sc), show = (a) => (asc ? a : a.slice().reverse()), apply = (l) => { const a = sc.slice(); l.forEach((e) => { a[e.i] = e.a; }); return a; };
      const right = show(sc).map(pc).join(' '), nm = `${KName(k)}${k[1] === 'minor' ? ' harmonic' : ''}`;
      const mode = pick(['pick', 'tf', 'two']);
      if (mode === 'pick') {
        const e1 = pick(errs), e2 = pick(errs.filter((e) => e.i !== e1.i));
        const vers = shuffle([{ a: show(sc), ok: true }, { a: show(apply([e1])), th: e1.th, en: e1.en }, Math.random() < 0.5 && e2 ? { a: show(apply([e2])), th: e2.th, en: e2.en } : { a: asc ? sc.slice().reverse() : sc.slice(), th: `เรียง${asc ? 'ลง' : 'ขึ้น'} ไม่ใช่${dirTh}`, en: `it runs ${asc ? 'down' : 'up'}` }]);
        const L = ['A', 'B', 'C'], ci = vers.findIndex((v) => v.ok), wi = [0, 1, 2].filter((x) => x !== ci);
        return { tag: tag('Keys & scales'), q: `Which is the correctly written scale of ${nm}, ${dir}?`, c: [L[ci], ...wi.map((x) => L[x])], notation: { multi: vers.map((v, i) => ({ label: L[i], n: { clef, notes: v.a.map((x) => W(x)) } })) },
          ex: { qAlt: `บรรทัดใดเขียนบันไดเสียง ${nm} ${dirTh} ถูกต้อง`, th: `${nm} ${dirTh}: ${right} = บรรทัด ${L[ci]}${k[1] === 'minor' ? `\n${keyFacts}` : ''}`, en: `${nm}, ${dir}: ${right} = line ${L[ci]}.`, why: wi.map((x) => `${L[x]}: ${vers[x].th}`), whyEn: wi.map((x) => `${L[x]}: ${vers[x].en}`), tip: 'เริ่มจบที่โทนิก · ทิศถูก · เครื่องหมายตรงคีย์ (ไมเนอร์ยกขั้นที่ 7)', tipEn: 'Tonic to tonic · right direction · right accidentals (minor: raised 7th)' } };
      }
      if (mode === 'tf') {
        const truth = Math.random() < 0.5, e = pick(errs), arr = truth ? show(sc) : show(apply([e]));
        return { tag: tag('Keys & scales'), q: `This is the scale of ${nm}, ${dir}. True or false?`, c: TF(truth), notation: { clef, notes: arr.map((x) => W(x)) },
          ex: { qAlt: `นี่คือบันไดเสียง ${nm} ${dirTh} จริงหรือเท็จ`, th: `${nm} ${dirTh}: ${right}\n${truth ? 'ตรงกับในโจทย์ทุกตัว ข้อความนี้ถูก' : `ในโจทย์ ${e.th} ข้อความนี้ผิด`}`, en: `${nm}, ${dir}: ${right}.\n${truth ? 'Exactly as shown. True.' : `Here ${e.en}. False.`}`, why: [truth ? 'ข้อความถูกต้อง' : e.th], whyEn: [truth ? 'The statement is correct' : e.en], tip: keyFacts, tipEn: 'Minor keys raise the 7th' } };
      }
      const pos = shuffle(errs.map((e) => e.i).filter((v, i, a) => a.indexOf(v) === i)).slice(0, 2).sort((a, b) => a - b);
      if (pos.length < 2) throw new Error('few');
      const es = pos.map((i) => errs.find((e) => e.i === i)), arr = show(apply(es)), numOf = (i) => (asc ? i + 1 : 8 - i);
      const ans = es.map((e) => numOf(e.i)).sort((a, b) => a - b), pt = (p) => `notes ${p[0]} and ${p[1]}`;
      const allP = []; for (let a = 2; a <= 7; a++) for (let b = a + 1; b <= 7; b++) allP.push([a, b]);
      const wp = shuffle(allP.filter((p) => !(p[0] === ans[0] && p[1] === ans[1]))).slice(0, 3);
      return { tag: tag('Keys & scales'), q: `Two notes in this scale of ${nm}, ${dir}, are wrong. Which two?`, c: [pt(ans), ...wp.map(pt)], notation: { clef, notes: arr.map((x, i) => W(x, { txtAbove: String(i + 1) })) },
        ex: { qAlt: `บันไดเสียง ${nm} ${dirTh} นี้มีโน้ตผิด 2 ตัว ตัวไหนบ้าง`, th: `${nm} ${dirTh}: ${right}\n${es.map((e) => `โน้ตที่ ${numOf(e.i)} ควรเป็น ${pc(sc[e.i])}`).join(' · ')}`, en: `${nm}, ${dir}: ${right}.\n${es.map((e) => `Note ${numOf(e.i)} should be ${pc(sc[e.i])}`).join('; ')}.`, why: wp.map((p) => `โน้ตที่ ${p.filter((x) => !ans.includes(x)).join(' และ ')} ถูกต้องอยู่แล้ว`), whyEn: wp.map((p) => `note(s) ${p.filter((x) => !ans.includes(x)).join(' and ')} are correct`), tip: keyFacts, tipEn: 'Minor keys raise the 7th', img: [{ cap: 'บันไดเสียงที่ถูกต้อง', capEn: 'The correct scale', n: { clef, notes: show(sc).map((x) => W(x)) } }] } };
    };
  }
  function scaleSemiGen2() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), sc = scale2(ton(clef, k), k[1]);
      const semis = k[1] === 'minor' ? [1, 4, 6] : [2, 6], others = [0, 1, 2, 3, 4, 5, 6].filter((i) => !semis.includes(i));
      const ci = pick(semis), wrong = shuffle(others).slice(0, 3), pn = (i) => `${pc(sc[i])} – ${pc(sc[i + 1])}`;
      const gap = (i) => midi(sc[i + 1]) - midi(sc[i]);
      return {
        tag: tag('Keys & scales'), q: `Which pair of notes in this scale of ${KName(k)}${k[1] === 'minor' ? ' (harmonic)' : ''} is a semitone apart?`, c: [pn(ci), ...wrong.map(pn)],
        notation: { clef, notes: sc.map((x) => W(x)) },
        ex: {
          qAlt: `โน้ตคู่ใดในบันไดเสียง ${KName(k)} นี้ห่างกัน semitone`,
          th: k[1] === 'minor' ? `harmonic minor มี semitone 3 คู่ คือขั้นที่ 2–3, 5–6 และ 7–8 (ขั้นที่ 6–7 ห่าง 3 semitones)\nใน ${KName(k)}: ${semis.map(pn).join(' · ')}` : `เมเจอร์มี semitone ที่ขั้นที่ 3–4 และ 7–8\nใน ${KName(k)}: ${semis.map(pn).join(' · ')}`,
          en: k[1] === 'minor' ? `A harmonic minor scale has three semitones: degrees 2–3, 5–6 and 7–8 (6–7 is three semitones).\nIn ${KName(k)}: ${semis.map(pn).join(', ')}.` : `A major scale has semitones at 3–4 and 7–8.\nIn ${KName(k)}: ${semis.map(pn).join(', ')}.`,
          why: wrong.map((i) => `${pn(i)} ห่าง ${gap(i) === 2 ? 'tone' : `${gap(i)} semitones`}`), whyEn: wrong.map((i) => `${pn(i)} is ${gap(i) === 2 ? 'a tone' : `${gap(i)} semitones`}`),
          tip: 'เมเจอร์ T T S T T T S · harmonic minor T S T T S 3S S', tipEn: 'Major T T S T T T S · harmonic minor T S T T S 3S S',
        },
      };
    };
  }
  function scaleCompleteGen() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), sc = scale2(ton(clef, k), k[1]), asc = Math.random() < 0.5;
      const pos = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 2).sort((a, b) => a - b);
      const order = asc ? sc.slice() : sc.slice().reverse(), di = (i) => (asc ? i : 7 - i);
      const notes = order.map((x, i) => { const realIdx = di(i); return pos.includes(realIdx) ? { keys: [x], dur: 'w', accs: [''], ghost: true, txtAbove: realIdx === pos[0] ? 'X' : 'Y' } : W(x); });
      const ansX = pc(sc[pos[0]]), ansY = pc(sc[pos[1]]);
      const alt = (x) => { const p = parse(x); if (p.acc) return p.letter; const a = badAcc(p.letter, '#') ? 'b' : '#'; return p.letter + SYM[a]; };
      const nb = (i) => pc(sc[Math.min(7, i + 1)]);
      const opt = (x, y) => `X = ${x} · Y = ${y}`;
      const cands = [opt(alt(sc[pos[0]]), ansY), opt(ansX, alt(sc[pos[1]])), opt(alt(sc[pos[0]]), alt(sc[pos[1]])), opt(nb(pos[0]), ansY), opt(ansX, nb(pos[1]))];
      const wrong = [...new Set(cands)].filter((x) => x !== opt(ansX, ansY)).slice(0, 3);
      return {
        tag: tag('Keys & scales'), q: `Which notes are needed at X and Y to complete the scale of ${KName(k)}${k[1] === 'minor' ? ' (harmonic)' : ''}, ${asc ? 'ascending' : 'descending'}?`, c: [opt(ansX, ansY), ...wrong],
        notation: { clef, notes },
        ex: {
          qAlt: `ต้องเติมโน้ตอะไรที่ X และ Y จึงจะเป็นบันไดเสียง ${KName(k)}`,
          th: `${KName(k)}${k[1] === 'minor' ? ' (harmonic)' : ''}: ${sc2Txt(sc)}\nX คือขั้นที่ ${pos[0] + 1} = ${ansX} · Y คือขั้นที่ ${pos[1] + 1} = ${ansY}`,
          en: `${KName(k)}: ${sc2Txt(sc)}.\nX is degree ${pos[0] + 1} = ${ansX}; Y is degree ${pos[1] + 1} = ${ansY}.`,
          why: wrong.map((w) => `${w}: เครื่องหมายหรือตัวอักษรไม่ตรงกับบันไดเสียง`), whyEn: wrong.map((w) => `${w}: wrong letter or accidental for this scale`),
          tip: keyFacts, tipEn: 'Minor keys raise the 7th',
        },
      };
    };
  }

  /* ---------------- 4 INTERVALS · 5 TONIC TRIADS ---------------- */
  function intervalNumGen2() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), sc = scale2(ton(clef, k), k[1]), n = 2 + Math.floor(Math.random() * 7), up = sc[n - 1];
      const st = Math.max(1, Math.min(5, n - pick([0, 1, 2, 3]))), nums = [st, st + 1, st + 2, st + 3].filter((x) => x !== n);
      const walk = letterWalk(sc[0], up).map((x) => x[0]);
      return {
        tag: tag('Intervals'), q: `What is the number of this interval? The key is ${KName(k)}.`, c: [IVL(n), ...nums.map(IVL)],
        notation: { clef, notes: [W(sc[0]), W(up)] },
        ex: { qAlt: `ขั้นคู่นี้เป็นขั้นคู่ที่เท่าไร (คีย์ ${KName(k)})`, th: `นับชื่อโน้ตจากโทนิกขึ้นไป นับตัวแรกด้วย: ${walk.join(' → ')} = ${n} ตัว\nคำตอบ: ${IVL(n)}`, en: `Count the letters from the tonic, including both: ${walk.join(' → ')} = ${n}.\nAnswer: ${IVL(n)}`, why: nums.map((x) => (x === 1 ? '1st คือโน้ตตัวเดียวกัน' : `${IVL(x)} ต้องนับได้ ${x} ตัว`)), whyEn: nums.map((x) => (x === 1 ? 'A 1st is the same note' : `A ${IVL(x)} needs ${x} letters`)), tip: 'เครื่องหมาย (♯ ♭) ไม่เปลี่ยนตัวเลขของขั้นคู่', tipEn: 'Sharps and flats do not change the interval number' },
      };
    };
  }
  function intervalBuildGen2() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), sc = scale2(ton(clef, k), k[1]), n = 2 + Math.floor(Math.random() * 7), ans = sc[n - 1];
      const cand = [];
      if (parse(ans).acc) cand.push([natOf(ans), [`${ans[0]}: ลืมเครื่องหมายของคีย์`, `${ans[0]}: the accidental is missing`]]);
      else if (k[1] === 'minor' && n === 7) cand.push([withAcc(ans, 'b'), ['ขั้นที่ 7 ของ harmonic minor ต้องยกขึ้น', 'the 7th must be raised']]);
      [n - 1, n + 1, n - 2, n + 2, n - 3].forEach((m) => { if (m >= 2 && m <= 8 && m !== n) cand.push([sc[m - 1], [`${pc(sc[m - 1])} อยู่ห่าง ${IVL(m)}`, `${pc(sc[m - 1])} is a ${IVL(m)}`]]); });
      const wrong = []; cand.forEach((c) => { if (pc(c[0]) !== pc(ans) && pc(c[0]) !== pc(sc[0]) && wrong.length < 3 && !wrong.some((w) => pc(w[0]) === pc(c[0]))) wrong.push(c); });
      if (wrong.length < 3) throw new Error('few');
      return {
        tag: tag('Intervals'), q: `Which note is a ${n === 8 ? '8th (octave)' : ORD[n]} above this tonic? The key is ${KName(k)}.`, c: [pc(ans), ...wrong.map((w) => pc(w[0]))],
        notation: { clef, notes: [W(sc[0])] },
        ex: { qAlt: `โน้ตใดอยู่สูงกว่าโทนิกนี้เป็นขั้นคู่ ${ORD[n]} (คีย์ ${KName(k)})`, th: `นับขึ้นตามบันไดเสียง ${KName(k)}${k[1] === 'minor' ? ' (harmonic)' : ''}: ${sc.slice(0, n).map((x, i) => `${pc(x)}(${i + 1})`).join(' ')}\nคำตอบ: ${pc(ans)}`, en: `Count up the ${KName(k)} scale: ${sc.slice(0, n).map((x, i) => `${pc(x)}(${i + 1})`).join(' ')}.\nAnswer: ${pc(ans)}`, why: wrong.map((w) => w[1][0]), whyEn: wrong.map((w) => w[1][1]), tip: 'ใช้เครื่องหมายของคีย์ (และขั้นที่ 7 ที่ยกขึ้นในไมเนอร์)', tipEn: 'Use the key’s accidentals (and the raised 7th in minor)' },
      };
    };
  }
  const triTxt = (t) => t.map(pc).join(' – ');
  function triadKeyGen2() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), tr = triad2(ton(clef, k), k[1]);
      const sameT = KEYS2.find((x) => x[0] === k[0] && x[1] !== k[1]);
      const others = shuffle(KEYS2.filter((x) => KName(x) !== KName(k) && (!sameT || KName(x) !== KName(sameT)))).slice(0, sameT ? 2 : 3);
      const c = [KName(k), ...(sameT ? [KName(sameT)] : []), ...others.map(KName)];
      return {
        tag: tag('Tonic triads'), q: 'This is a tonic triad. Which key is it in?', c, notation: { clef, notes: [{ keys: tr, dur: 'w' }] },
        ex: { qAlt: 'นี่คือทรัยแอดโทนิก เป็นของคีย์อะไร', th: `โน้ตล่างสุด (โทนิก) คือ ${pc(tr[0])} · คู่ 3 ล่าง ${pc(tr[0])}–${pc(tr[1])} ห่าง ${midi(tr[1]) - midi(tr[0])} semitones = ${k[1] === 'minor' ? 'minor 3rd → ไมเนอร์' : 'major 3rd → เมเจอร์'}\nคำตอบ: ${KName(k)}`, en: `The lowest note (tonic) is ${pc(tr[0])}; the lower 3rd ${pc(tr[0])}–${pc(tr[1])} is ${midi(tr[1]) - midi(tr[0])} semitones, a ${k[1] === 'minor' ? 'minor' : 'major'} 3rd.\nAnswer: ${KName(k)}`, why: c.slice(1).map((x) => { const kk = KEYS2.find((y) => KName(y) === x); return `ทรัยแอดโทนิกของ ${x} คือ ${triTxt(triad2(ton(clef, kk), kk[1]))}`; }), whyEn: c.slice(1).map((x) => { const kk = KEYS2.find((y) => KName(y) === x); return `The tonic triad of ${x} is ${triTxt(triad2(ton(clef, kk), kk[1]))}`; }), tip: 'โน้ตล่างสุด = ชื่อคีย์ · คู่ 3 ล่างห่าง 4 semitones = เมเจอร์ · 3 semitones = ไมเนอร์', tipEn: 'Lowest note = key · lower 3rd of 4 semitones = major, 3 = minor' },
      };
    };
  }
  function triadTFGen2() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), tr = triad2(ton(clef, k), k[1]), truth = Math.random() < 0.45;
      let shown = tr, why = 'ข้อความถูกต้อง', whyEn = 'The statement is correct';
      if (!truth) {
        const opt = pick(['mode', 'other', 'acc']);
        if (opt === 'mode') { shown = [tr[0], addInterval(tr[0], k[1] === 'minor' ? 'M' : 'm', 3), tr[2]]; why = `โน้ตกลางทำให้เป็นคอร์ด${k[1] === 'minor' ? 'เมเจอร์' : 'ไมเนอร์'}`; whyEn = `the middle note makes it ${k[1] === 'minor' ? 'major' : 'minor'}`; }
        else if (opt === 'acc' && (parse(tr[1]).acc || parse(tr[2]).acc)) { const i = parse(tr[1]).acc ? 1 : 2; shown = tr.map((x, j) => (j === i ? natOf(x) : x)); why = `ขาดเครื่องหมายที่ ${pc(tr[i])}`; whyEn = `${pc(tr[i])} has lost its accidental`; }
        else { const o = pick(KEYS2.filter((x) => KName(x) !== KName(k))); shown = triad2(ton(clef, o), o[1]); why = `นี่คือทรัยแอดโทนิกของ ${KName(o)}`; whyEn = `this is the tonic triad of ${KName(o)}`; }
        if (shown.some((x) => !x)) throw new Error('null');
      }
      return {
        tag: tag('Tonic triads'), q: `This is the tonic triad of ${KName(k)}. True or false?`, c: TF(truth), notation: { clef, notes: [{ keys: shown, dur: 'w' }] },
        ex: { qAlt: `นี่คือทรัยแอดโทนิกของ ${KName(k)} จริงหรือเท็จ`, th: `ทรัยแอดโทนิกของ ${KName(k)} คือ ${triTxt(tr)}\n${truth ? 'ตรงกับในโจทย์ ข้อความนี้ถูก' : `ในโจทย์คือ ${triTxt(shown)}: ${why} ข้อความนี้ผิด`}`, en: `The tonic triad of ${KName(k)} is ${triTxt(tr)}.\n${truth ? 'Exactly as shown. True.' : `The chord shown is ${triTxt(shown)}: ${whyEn}. False.`}`, why: [why], whyEn: [whyEn], tip: 'เมเจอร์: คู่ 3 ล่าง 4 semitones · ไมเนอร์: 3 semitones', tipEn: 'Major: lower 3rd of 4 semitones · minor: 3' },
      };
    };
  }
  function triadMissingGen2() {
    return () => {
      const k = pickKey(), clef = pick(['treble', 'bass']), tr = triad2(ton(clef, k), k[1]), sc = scale2(ton(clef, k), k[1]), miss = pick([1, 2]);
      const shown = tr.filter((_, i) => i !== miss), ans = tr[miss], cand = [];
      if (miss === 1) cand.push([addInterval(tr[0], k[1] === 'minor' ? 'M' : 'm', 3), [`ทำให้เป็นคอร์ด${k[1] === 'minor' ? 'เมเจอร์' : 'ไมเนอร์'} ไม่ใช่ทรัยแอดโทนิกของ ${KName(k)}`, `that makes a ${k[1] === 'minor' ? 'major' : 'minor'} chord`]]);
      if (parse(ans).acc && miss === 2) cand.push([natOf(ans), ['ลืมเครื่องหมาย', 'the accidental is missing']]);
      (miss === 1 ? [3, 1, 5] : [5, 3, 6, 1]).forEach((d) => cand.push([sc[d], [`${pc(sc[d])} เป็นขั้นที่ ${d + 1}`, `${pc(sc[d])} is degree ${d + 1}`]]));
      const wrong = []; cand.forEach((c) => { if (c[0] && pc(c[0]) !== pc(ans) && !shown.some((s) => pc(s) === pc(c[0])) && wrong.length < 3 && !wrong.some((w) => pc(w[0]) === pc(c[0]))) wrong.push(c); });
      if (wrong.length < 3) throw new Error('few');
      return {
        tag: tag('Tonic triads'), q: `Which note completes the tonic triad of ${KName(k)}, with the tonic as the lowest note?`, c: [pc(ans), ...wrong.map((w) => pc(w[0]))], notation: { clef, notes: [{ keys: shown, dur: 'w' }] },
        ex: { qAlt: `โน้ตใดทำให้ทรัยแอดโทนิกของ ${KName(k)} ครบ`, th: `ทรัยแอดโทนิกของ ${KName(k)} = ${triTxt(tr)} · ขาด${miss === 1 ? 'ขั้นที่ 3' : 'ขั้นที่ 5'} คือ ${pc(ans)}`, en: `The tonic triad of ${KName(k)} is ${triTxt(tr)}; the missing ${miss === 1 ? '3rd' : '5th'} is ${pc(ans)}.`, why: wrong.map((w) => w[1][0]), whyEn: wrong.map((w) => w[1][1]), tip: 'ไมเนอร์ใช้คู่ 3 ไมเนอร์ (เช่น A C E) เมเจอร์ใช้คู่ 3 เมเจอร์ (เช่น A C♯ E)', tipEn: 'Minor triads have a minor 3rd (A C E); major triads a major 3rd (A C♯ E)', img: [{ cap: `ทรัยแอดโทนิกของ ${KName(k)}`, capEn: `Tonic triad of ${KName(k)}`, n: { clef, notes: [{ keys: tr, dur: 'w' }] } }] },
      };
    };
  }

  /* ---------------- 6 TERMS AND SIGNS (G2 + ทบทวน G1) ---------------- */
  const TERMS2 = [
    ['grave', 'very slow, solemn', 'tempo', 'ช้ามาก หนักแน่น จริงจัง', 'grave ช้าที่สุดในบรรดาศัพท์ G1–G2'],
    ['largo', 'slow, stately', 'tempo', 'ช้า กว้าง และสง่า', 'largo มาจากคำว่ากว้าง (large)'],
    ['lento', 'slow', 'tempo', 'ช้า', 'lento คล้าย lent ในภาษาฝรั่งเศสที่แปลว่าช้า'],
    ['presto', 'fast (faster than allegro)', 'tempo', 'เร็วมาก', 'presto เร็วกว่า allegro'],
    ['vivace, vivo', 'lively, quick', 'tempo', 'มีชีวิตชีวา เร็ว', 'vivace คล้ายคำว่า vivid'],
    ['con moto', 'with movement', 'tempo', 'มีความเคลื่อนไหว ไม่ยืดยาด', 'moto แปลว่าการเคลื่อนไหว'],
    ['allargando', 'broadening (getting slower and probably louder)', 'tchange', 'ขยายออก ช้าลงและมักดังขึ้นด้วย', 'allargando มาจาก largo (กว้าง)'],
    ['meno mosso', 'less movement (slower)', 'tchange', 'เคลื่อนไหวน้อยลง คือช้าลง', 'meno = น้อยลง · mosso = เคลื่อนไหว'],
    ['più mosso', 'more movement (quicker)', 'tchange', 'เคลื่อนไหวมากขึ้น คือเร็วขึ้น', 'più = มากขึ้น'],
    ['ritenuto (riten. or rit.)', 'held back', 'tchange', 'รั้งไว้ ช้าลงทันที', 'ต่างจาก rallentando ที่ค่อย ๆ ช้าลง'],
    ['con, col', 'with', 'word', 'กับ ด้วย', 'con moto = ด้วยความเคลื่อนไหว'],
    ['e, ed', 'and', 'word', 'และ', 'ใช้ ed เมื่อคำถัดไปขึ้นต้นด้วยสระ'],
    ['ma', 'but', 'word', 'แต่', 'ma non troppo = แต่ไม่มากเกินไป'],
    ['meno', 'less', 'word', 'น้อยลง', 'ตรงข้ามกับ più'],
    ['molto', 'very, much', 'word', 'มาก', 'molto allegro = เร็วมาก'],
    ['non troppo', 'not too much', 'word', 'ไม่มากเกินไป', 'troppo = มากเกินไป · non = ไม่'],
    ['più', 'more', 'word', 'มากขึ้น', 'ตรงข้ามกับ meno'],
    ['poco, poco a poco', 'a little · little by little', 'word', 'เล็กน้อย · ทีละน้อย', 'cresc. poco a poco = ค่อย ๆ ดังขึ้นทีละน้อย'],
    ['senza', 'without', 'word', 'ไม่มี ปราศจาก', 'senza ตรงข้ามกับ con'],
    ['alla marcia', 'in the style of a march', 'style', 'ในลักษณะเพลงมาร์ช', 'marcia = มาร์ช'],
    ['espressivo (espress.)', 'expressive', 'style', 'อย่างมีอารมณ์ความรู้สึก', 'คล้ายคำว่า expressive'],
    ['grazioso', 'graceful', 'style', 'อย่างสง่างาม นุ่มนวล', 'คล้ายคำว่า graceful'],
    ['fp (fortepiano)', 'loud, then immediately soft', 'dyn', 'ดังแล้วเบาลงทันที', 'f แล้วตามด้วย p ทันที'],
    ['dal segno (D.S.)', 'repeat from the sign', 'form', 'กลับไปเล่นซ้ำจากเครื่องหมาย segno', 'segno แปลว่าเครื่องหมาย'],
  ];
  const ALLT = [...TERMS2, ...TERMS1.map((t) => (t[2] === 'tempo' || t[2] === 'tchange' || t[2] === 'dyn' || t[2] === 'dchange' || t[2] === 'style' || t[2] === 'form' ? t : t))];
  const DIST2 = { tempo: ['tempo'], tchange: ['tchange', 'tempo'], word: ['word'], style: ['style'], dyn: ['dyn', 'dchange'], dchange: ['dchange', 'dyn'], form: ['form', 'tchange'] };
  const NEAR = { slow: ['slow, stately', 'very slow, solemn'], 'slow, stately': ['slow', 'very slow, solemn'], 'very slow, solemn': ['slow', 'slow, stately'] };
  function termGen2(newOnly) {
    return () => {
      const src = newOnly || Math.random() < 0.7 ? TERMS2 : TERMS1;
      const [t, m, cat, th, tip] = pick(src);
      const poolCat = DIST2[cat] || [cat];
      const pool = [...new Set(ALLT.filter((x) => poolCat.includes(x[2]) && x[1] !== m && !(NEAR[m] || []).includes(x[1])).map((x) => x[1]))];
      if (pool.length < 3) throw new Error('pool');
      const wrong = shuffle(pool).slice(0, 3), owner = (mm) => ALLT.filter((x) => x[1] === mm).map((x) => x[0]).join(' / ');
      return {
        tag: tag('Terms & signs'), q: `What does ${t} mean?`, c: [m, ...wrong],
        ex: { qAlt: `${t} แปลว่าอะไร`, th: `${t} = ${th}`, en: `${t} = ${m}.`, why: wrong.map((w) => `“${w}” คือความหมายของ ${owner(w)}`), whyEn: wrong.map((w) => `“${w}” is ${owner(w)}`), tip, tipEn: `${t}: ${m}` },
      };
    };
  }
  const SIGNS2 = [
    { m: 'strongly accented', th: 'เครื่องหมายรูปหมวก (^) คือ strong accent เน้นหนักมากกว่า accent ธรรมดา', q: 'What does the sign above these notes mean?', n: { clef: 'treble', time: '2/4', notes: [...NOTE4(['C5', 'A4'], [{ art: 'a^' }, { art: 'a^' }]), { bar: true }, { keys: ['F4'], dur: 'h' }] } },
    { m: 'slightly separated (semi-staccato)', th: 'จุดกับขีดสั้นรวมกันคือ semi-staccato ให้แยกเสียงเล็กน้อย ไม่สั้นเท่า staccato', q: 'What do the signs on these notes mean?', n: { clef: 'treble', time: '2/4', notes: [...NOTE4(['G4', 'A4'], [{ art: ['a.', 'a-'] }, { art: ['a.', 'a-'] }]), { bar: true }, { keys: ['B4'], dur: 'h' }] } },
    { m: 'very short and detached (staccatissimo)', th: 'เครื่องหมายลิ่ม (▾) คือ staccatissimo ให้เล่นสั้นมาก แยกเสียงชัดกว่า staccato', q: 'What does the sign above these notes mean?', n: { clef: 'treble', time: '2/4', notes: [...NOTE4(['E5', 'D5'], [{ art: 'av' }, { art: 'av' }]), { bar: true }, { keys: ['C5'], dur: 'h' }] } },
    { m: 'held (give the note its full value)', th: 'ขีดสั้นเหนือหรือใต้โน้ตคือ tenuto ให้ลากเสียงเต็มค่าและเน้นเล็กน้อย', q: 'What does the line above these notes mean?', n: { clef: 'treble', time: '2/4', notes: [...NOTE4(['D5', 'C5'], [{ art: 'a-' }, { art: 'a-' }]), { bar: true }, { keys: ['B4'], dur: 'h' }] } },
    { m: 'play an octave higher', th: '8va พร้อมเส้นประ ให้เล่นสูงขึ้น 1 octave ตลอดช่วงที่มีเส้น', q: 'What does the sign above these notes mean?', n: { clef: 'treble', time: '2/4', notes: [...NOTE4(['C5', 'D5']), { bar: true }, { keys: ['E5'], dur: 'h' }], brackets: [[0, 3, '', '8va']] } },
    { m: 'two minim beats in a bar (alla breve)', th: 'ตัว C มีเส้นตั้งผ่าน (¢) คือ alla breve มีความหมายเดียวกับ 2/2 คือห้องละ 2 จังหวะ minim', q: 'What does the time signature mean?', n: { clef: 'treble', time: 'C|', notes: [{ keys: ['G4'], dur: 'h' }, { keys: ['E5'], dur: 'h' }] } },
    { m: 'rest for the number of bars shown', th: 'ตัวหยุดหลายห้อง (multiple-bar rest) เป็นแถบหนาพร้อมตัวเลข ให้เงียบเท่าจำนวนห้องที่เขียนไว้', q: 'What does this sign mean?', n: { clef: 'treble', time: '4/4', multiRest: 4 } },
    { m: 'first- and second-time bars', th: 'วงเล็บที่มีเลข 1. และ 2. คือ volta brackets รอบแรกเล่นห้องในวงเล็บ 1. แล้วย้อนกลับ รอบที่สองข้ามไปเล่นวงเล็บ 2.', q: 'What do the brackets marked 1. and 2. mean?', n: { clef: 'treble', time: '2/4', notes: [{ keys: ['C5'], dur: 'q' }, { keys: ['B4'], dur: 'q' }, { bar: 'repeat-end' }, { keys: ['C5'], dur: 'h' }], brackets: [[0, 1, '1.', 'volta'], [3, 3, '2.', 'volta']] } },
  ];
  function signGen2() {
    return () => {
      const s = Math.random() < 0.75 ? pick(SIGNS2) : pick(SIGNS1), pool = [...SIGNS2, ...SIGNS1].filter((x) => x !== s);
      const wrong = shuffle(pool).slice(0, 3);
      return {
        tag: tag('Terms & signs'), q: s.q, c: [s.m, ...wrong.map((x) => x.m)], notation: s.n,
        ex: { qAlt: 'เครื่องหมายนี้หมายความว่าอะไร', th: s.th, en: `It means: ${s.m}.`, why: wrong.map((x) => `“${x.m}” เป็นความหมายของเครื่องหมายอื่น`), whyEn: wrong.map((x) => `“${x.m}” belongs to a different sign`), tip: 'staccato (จุด) · staccatissimo (ลิ่ม) · semi-staccato (จุด + ขีด) · tenuto (ขีด)', tipEn: 'Staccato (dot) · staccatissimo (wedge) · semi-staccato (dot + line) · tenuto (line)' },
      };
    };
  }

  /* ---------------- ลงทะเบียน ---------------- */
  reg('a2TimeSig', timeSigGen()); reg('a2Barline', barlineGen()); reg('a2HowMany', howManyGen()); reg('a2Rewrite', rewriteGen());
  reg('a2NoteName', noteGen2()); reg('a2ClefFor', clefForGen2()); reg('a2SamePitch', samePitchGen()); reg('a2Compare', compareGen());
  reg('a2KeySigPic', keySigPicGen2()); reg('a2NeedAcc', needAccGen2()); reg('a2MelodyKey', melodyKeyGen()); reg('a2Degree', degreeGen2());
  reg('a2ScaleCheck', scaleCheckGen2()); reg('a2ScaleSemi', scaleSemiGen2()); reg('a2ScaleComplete', scaleCompleteGen());
  reg('a2IntervalNum', intervalNumGen2()); reg('a2IntervalBuild', intervalBuildGen2());
  reg('a2TriadKey', triadKeyGen2()); reg('a2TriadTF', triadTFGen2()); reg('a2TriadMissing', triadMissingGen2());
  reg('a2TermNew', termGen2(true)); reg('a2Term', termGen2(false)); reg('a2Sign', signGen2());
  M.G14H.G2 = { KEYS2, scale2, triad2, ton, sigKey, KName, TERMS2, SIGNS2 };
})();
