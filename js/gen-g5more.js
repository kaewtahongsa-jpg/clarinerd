/* =========================================================
   gen-g5more.js — โจทย์สุ่มของ ABRSM Grade 5 ตามรูปแบบข้อสอบจริง (หลักสูตร 2020)
   ส่วนที่ 1 Rhythm:      g5TimeSigBar (อัตราจังหวะของห้อง)
   ส่วนที่ 2 Pitch:       g5OctaveCompare (เทียบ A B C ที่เขียนต่ำลง 1–2 octave ในกุญแจอื่น)
                          g5TransposeCheck (ฉบับทดเสียงมีอะไรผิด) · g5Enharmonic · g5KeyTranspose
   ส่วนที่ 3 Keys:        g5DegreeTF (โน้ตนี้เป็นขั้นที่…ของคีย์ จริง/เท็จ) · g5ClefForScale (เลือกกุญแจให้เป็นบันไดเสียงไมเนอร์)
   ส่วนที่ 4 Intervals:   g5IntervalType · g5IntervalBuild · g5IntervalKeyed
   ส่วนที่ 5 Chords:      g5CadenceName · g5CadenceChords (เลือกคอร์ดให้โน้ตที่จุดเคเดนซ์ คีย์ C G D F)
   ส่วนที่ 6 Instruments: g5InstrTF (ข้อความเกี่ยวกับเครื่องดนตรีและเสียงร้อง จริง/เท็จ)
   ทุกตัวคืน {tag, q, c:[ถูก, ผิด…], ex:{th, en, why, whyEn, tip}, notation?, sub?}
   ========================================================= */
(() => {
  const M = Music;
  const { pick, shuffle, parse, pc, pretty, addInterval, midi, distinctChoices, dIndex, fromDIndex } = M;
  const LET = 'CDEFGAB', PCV = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const SHARPS = ['F', 'C', 'G', 'D', 'A', 'E', 'B'], FLATS = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];
  const DEG = ['tonic', 'supertonic', 'mediant', 'subdominant', 'dominant', 'submediant', 'leading note'];
  const DEG_TH = ['โทนิก (ขั้นที่ 1)', 'ซูเปอร์โทนิก (ขั้นที่ 2)', 'มีเดียนต์ (ขั้นที่ 3)', 'ซับโดมิแนนต์ (ขั้นที่ 4)', 'โดมิแนนต์ (ขั้นที่ 5)', 'ซับมีเดียนต์ (ขั้นที่ 6)', 'ลีดดิงโน้ต (ขั้นที่ 7)'];
  const TF = (t) => (t ? ['True', 'False'] : ['False', 'True']);
  const shiftOct = (n, d) => n.replace(/-?\d+$/, (o) => +o + d);
  const name = (n) => pc(n) + parse(n).oct; // เช่น F♯4
  const keyEntry = (tonic, mode) => M.KEYS.find((x) => (mode === 'major' ? x.major === tonic : x.minor === tonic));
  const sigOf = (major) => { const k = M.KEYS.find((x) => x.major === major); const m = {}; (k.type === '#' ? SHARPS : FLATS).slice(0, k.n).forEach((l) => (m[l] = k.type)); return m; };
  const sigText = (major) => { const k = M.KEYS.find((x) => x.major === major); return k.n ? `${k.n} ${k.type === '#' ? 'ชาร์ป' : 'แฟลต'}` : 'ไม่มีชาร์ปหรือแฟลต'; };
  const sigTextEn = (major) => { const k = M.KEYS.find((x) => x.major === major); return k.n ? `${k.n} ${k.type === '#' ? 'sharp' : 'flat'}${k.n > 1 ? 's' : ''}` : 'no sharps or flats'; };
  /** เครื่องหมายที่ต้องเขียนจริงเมื่อมี key signature (ตรงกับกุญแจเสียง = ไม่เขียน, โน้ตธรรมดาในคีย์ที่มีเครื่องหมาย = เนเชอรัล) */
  const accIn = (n, sig) => { const p = parse(n); const s = sig[p.letter] || ''; return p.acc === s ? '' : (p.acc || 'n'); };
  const inKey = (ns, sig, dur) => ns.map((n) => ({ keys: [n], dur: dur || 'q', accs: [accIn(n, sig)] }));
  const FORMS = {
    major: [['P', 1], ['M', 2], ['M', 3], ['P', 4], ['P', 5], ['M', 6], ['M', 7], ['P', 8]],
    natural: [['P', 1], ['M', 2], ['m', 3], ['P', 4], ['P', 5], ['m', 6], ['m', 7], ['P', 8]],
    harmonic: [['P', 1], ['M', 2], ['m', 3], ['P', 4], ['P', 5], ['m', 6], ['M', 7], ['P', 8]],
    melodic: [['P', 1], ['M', 2], ['m', 3], ['P', 4], ['P', 5], ['M', 6], ['M', 7], ['P', 8]],
  };
  /** บันไดเสียง 8 ตัวขาขึ้น (null ถ้าต้องใช้ดับเบิลชาร์ป/แฟลต) */
  const scale = (tonic, form) => { const out = []; for (const [q, n] of FORMS[form]) { const x = addInterval(tonic, q, n); if (!x) return null; out.push(x); } return out; };
  const MAJORS = M.KEYS.map((k) => k.major), MINORS = M.KEYS.map((k) => k.minor);

  /* =========================================================
     1. อัตราจังหวะของห้อง (ข้อสอบ 1.1 · ดูการจับกลุ่มเพื่อรู้ชนิดและจำนวนจังหวะ)
     ========================================================= */
  const QV = { w: 8, h: 4, q: 2, 8: 1, 16: 0.5 };
  const d = (s) => { const dot = s.endsWith('.'); const b = dot ? s.slice(0, -1) : s; return { dur: b, dots: dot ? 1 : 0, qv: QV[b] * (dot ? 1.5 : 1) }; };
  const SIGS = {
    '2/4': { type: 'simple duple', th: 'simple duple (2 จังหวะ จังหวะละ crotchet)', groups: ['1/4'], tpl: [['q', 'q'], ['8', '8', 'q'], ['q', '8', '8'], ['h'], ['8', '8', '8', '8'], ['q.', '8']] },
    '3/4': { type: 'simple triple', th: 'simple triple (3 จังหวะ จังหวะละ crotchet)', groups: ['1/4'], tpl: [['h', 'q'], ['q', 'q', 'q'], ['q.', '8', 'q'], ['h.'], ['8', '8', '8', '8', 'q'], ['q', 'h'], ['q', '8', '8', '8', '8']] },
    '4/4': { type: 'simple quadruple', th: 'simple quadruple (4 จังหวะ จังหวะละ crotchet)', groups: ['1/4'], tpl: [['h', 'q', 'q'], ['q', '8', '8', 'h'], ['w'], ['q', 'q', 'h'], ['h.', 'q'], ['8', '8', 'q', 'q', 'q'], ['q', 'q', 'q', '8', '8']] },
    '3/2': { type: 'simple triple', th: 'simple triple (3 จังหวะ จังหวะละ minim)', groups: ['2/4'], tpl: [['w', 'h'], ['h', 'h', 'h'], ['h', 'w'], ['h.', 'q', 'h'], ['q', 'q', 'h', 'h']] },
    '6/8': { type: 'compound duple', th: 'compound duple (2 จังหวะ จังหวะละ dotted crotchet)', groups: ['3/8'], tpl: [['q.', 'q.'], ['8', '8', '8', 'q.'], ['q', '8', 'q', '8'], ['q.', '8', '8', '8'], ['h.'], ['q', '8', '8', '8', '8']] },
    '9/8': { type: 'compound triple', th: 'compound triple (3 จังหวะ จังหวะละ dotted crotchet)', groups: ['3/8'], tpl: [['q.', 'q.', 'q.'], ['8', '8', '8', 'q.', 'q.'], ['q', '8', 'q', '8', 'q', '8'], ['q.', '8', '8', '8', 'q.']] },
    '12/8': { type: 'compound quadruple', th: 'compound quadruple (4 จังหวะ จังหวะละ dotted crotchet)', groups: ['3/8'], tpl: [['q.', 'q.', 'q.', 'q.'], ['8', '8', '8', 'q.', 'q.', 'q.'], ['h.', 'q.', 'q.'], ['q.', 'q', '8', 'q.', '8', '8', '8']] },
    '6/4': { type: 'compound duple', th: 'compound duple (2 จังหวะ จังหวะละ dotted minim)', groups: ['3/4'], tpl: [['h.', 'h.'], ['q', 'q', 'q', 'h.'], ['h', 'q', 'h', 'q'], ['h.', 'q', 'q', 'q']] },
    '5/4': { type: 'irregular (quintuple)', th: 'irregular / quintuple (5 จังหวะ จังหวะละ crotchet จับกลุ่ม 3+2 หรือ 2+3)', groups: ['1/4'], tpl: [['h.', 'h'], ['h', 'h.'], ['q', 'q', 'q', 'h'], ['h', 'q', 'q', 'q'], ['q', 'q', 'q', 'q', 'q']] },
    '5/8': { type: 'irregular (quintuple)', th: 'irregular / quintuple (5 จังหวะ จังหวะละ quaver จับกลุ่ม 3+2 หรือ 2+3)', groups: ['3/8', '2/8'], tpl: [['q.', 'q'], { d: ['q', 'q.'], g: ['2/8', '3/8'] }, ['8', '8', '8', 'q'], { d: ['q', '8', '8', '8'], g: ['2/8', '3/8'] }, ['8', '8', '8', '8', '8']] },
    '7/4': { type: 'irregular (septuple)', th: 'irregular / septuple (7 จังหวะ จังหวะละ crotchet จับกลุ่ม 3+4 หรือ 4+3)', groups: ['1/4'], tpl: [['h.', 'w'], ['w', 'h.'], ['q', 'q', 'q', 'h', 'h'], ['h', 'h', 'h.'], ['h.', 'h', 'h']] },
    '7/8': { type: 'irregular (septuple)', th: 'irregular / septuple (7 จังหวะ จังหวะละ quaver จับกลุ่ม 2+2+3, 3+2+2 หรือ 2+3+2)', groups: ['2/8', '2/8', '3/8'], tpl: [['q', 'q', 'q.'], { d: ['q.', 'q', 'q'], g: ['3/8', '2/8', '2/8'] }, ['8', '8', '8', '8', '8', '8', '8'], { d: ['8', '8', '8', 'q', 'q'], g: ['3/8', '2/8', '2/8'] }, ['q', '8', '8', 'q.']] },
  };
  const SIG_QV = {}; Object.keys(SIGS).forEach((s) => { const [a, b] = s.split('/').map(Number); SIG_QV[s] = a * (8 / b); });
  // คู่ที่ยาวเท่ากัน ใช้เป็นตัวลวงได้เมื่อการจับกลุ่มบอกความต่างชัด (มีโน้ตประจุดหรือเขบ็ตติดกัน 3 ตัว)
  const SAME_OK = { '3/4': ['6/8'], '6/8': ['3/4'], '6/4': ['12/8', '3/2'], '12/8': ['6/4', '3/2'], '3/2': ['6/4', '12/8'] };
  M.GEN.g5TimeSigBar = () => {
    const sig = pick(Object.keys(SIGS)), S = SIGS[sig];
    const t = pick(S.tpl), durs = Array.isArray(t) ? t : t.d, groups = Array.isArray(t) ? S.groups : t.g;
    const compound = /^(6|9|12)\//.test(sig);
    // ทำนองในคีย์ง่าย ๆ เดินทีละขั้น
    const key = pick(['C', 'G', 'F', 'D', 'Bb']), sg = sigOf(key), clef = Math.random() < 0.7 ? 'treble' : 'bass';
    const sc = scale(key + (clef === 'treble' ? '4' : '2'), 'major');
    let idx = pick([2, 3, 4]);
    const notes = durs.map((s, i) => {
      const { dur, dots } = d(s);
      idx += pick([-1, 1, 1, 0]); idx = Math.max(0, Math.min(7, idx));
      const restOK = i > 0 && Math.random() < 0.22 && (dur === '8' || (dur === 'q' && !compound && !dots) || (compound && dur === 'q' && dots));
      return restOK ? { rest: true, dur, dots } : { keys: [sc[idx]], dur, dots, accs: [accIn(sc[idx], sg)] };
    });
    const dotted = durs.some((s) => s.endsWith('.')), runs = durs.join(',').includes('8,8,8');
    const same = Object.keys(SIGS).filter((s) => s !== sig && SIG_QV[s] === SIG_QV[sig]);
    const okSame = (dotted || runs) ? (SAME_OK[sig] || []) : [];
    const pool = Object.keys(SIGS).filter((s) => s !== sig && (!same.includes(s) || okSame.includes(s)));
    const wrong = shuffle(pool).slice(0, 3);
    const total = durs.reduce((n, s) => n + d(s).qv, 0);
    const whyOf = (s) => SIG_QV[s] !== SIG_QV[sig]
      ? `${s} มีความยาวห้อง ${SIG_QV[s]} quaver ไม่เท่ากับค่าโน้ตในห้องนี้ (${total} quaver)`
      : `${s} ยาวเท่ากัน แต่การจับกลุ่มโน้ตในห้องนี้ไม่ตรงกับ ${s} (${SIGS[s].th})`;
    const whyEnOf = (s) => SIG_QV[s] !== SIG_QV[sig]
      ? `${s} would need ${SIG_QV[s]} quavers in the bar, but this bar contains ${total}`
      : `${s} has the same length, but the grouping of the notes does not fit ${s} (${SIGS[s].type})`;
    return {
      tag: 'Rhythm & metre', sub: 'timesig',
      q: 'Which time signature fits this bar?',
      c: [sig, ...wrong],
      ex: {
        qAlt: 'ห้องนี้ใช้อัตราจังหวะใด',
        th: `1) นับค่าโน้ตและตัวหยุดทั้งห้อง: ${durs.join(' ')} = ${total} quaver\n2) ดูการจับกลุ่ม (เส้นคาน โน้ตประจุด): ${compound ? 'จับกลุ่มละ 3 quaver จังหวะหลักเป็นโน้ตประจุด → compound' : /^(5|7)\//.test(sig) ? 'จำนวนจังหวะเป็น 5 หรือ 7 แบ่งเท่ากันไม่ได้ → irregular' : 'จังหวะแบ่งเป็น 2 → simple'}\n3) ${SIGS[sig].th} → ${sig}`,
        en: `1) Add up the notes and rests: ${durs.join(' ')} = ${total} quavers\n2) Look at the grouping (beams, dotted notes): ${compound ? 'groups of three quavers with dotted main beats → compound' : /^(5|7)\//.test(sig) ? '5 or 7 beats that cannot divide equally → irregular' : 'beats divide into two → simple'}\n3) ${SIGS[sig].type} → ${sig}`,
        why: wrong.map(whyOf), whyEn: wrong.map(whyEnOf),
        tip: 'นับความยาวทั้งห้องก่อน แล้วดูว่าเส้นคานจับกลุ่มละ 2 หรือ 3 quaver', tipEn: 'Count the whole bar first, then check whether beams group quavers in twos or threes',
        // ภาพในเฉลยใส่อัตราจังหวะให้เห็น ส่วนภาพในโจทย์ต้องไม่มี (8 ธ.ค. 2569 เดิมพิมพ์คำตอบไว้ในโจทย์)
        img: [{ cap: `ใส่อัตราจังหวะ ${sig} แล้ว`, capEn: `With the ${sig} time signature`, n: { clef, key, time: sig, beam: true, groups, notes } }],
      },
      notation: { clef, key, beam: true, groups, notes },
    };
  };

  /* =========================================================
     2. เทียบท่อน A B C ที่เขียนใหม่ในกุญแจอื่น (ข้อสอบ 2.4 และ 7.1)
     ========================================================= */
  const HOW = [{ sh: -1, en: 'one octave lower', th: 'ต่ำลง 1 octave' }, { sh: -2, en: 'two octaves lower', th: 'ต่ำลง 2 octave' }, { sh: 0, en: 'at the same pitch', th: 'ที่ระดับเสียงเดิม' }];
  const SUBSETS = ['ABC', 'A', 'B', 'C', 'AB', 'AC', 'BC'];
  const stmt = (s, how) => (s === 'ABC' ? `A, B and C are correctly written ${how}.` : s.length === 1 ? `Only ${s} is correctly written ${how}.` : `Only ${s[0]} and ${s[1]} are correctly written ${how}.`);
  M.GEN.g5OctaveCompare = () => {
    const k = pick(M.KEYS.filter((x) => x.n <= 4)), sg = sigOf(k.major);
    const sc = scale(k.major + '4', 'major'); if (!sc) return M.GEN.g5OctaveCompare();
    const pool = [...sc, ...sc.slice(1).map((n) => shiftOct(n, 1))].filter((n) => midi(n) >= 71 && midi(n) <= 81);
    const mel = Array.from({ length: 4 }, () => pick(pool));
    const how = pick([HOW[0], HOW[0], HOW[1], HOW[1], HOW[2]]);
    const clefs = shuffle(['alto', 'tenor', 'bass']);
    const correct = pick(SUBSETS);
    const items = ['A', 'B', 'C'].map((L, i) => {
      let notes = mel.map((n) => shiftOct(n, how.sh)), err = '';
      if (!correct.includes(L)) {
        if (Math.random() < 0.65) { // ผิด octave: เลือก octave ที่ผิดแต่ยังอยู่ในช่วงปกติของกุญแจนั้น (เหมือนตัวลวงในข้อสอบ)
          const center = { alto: 60, tenor: 57, bass: 50 }[clefs[i]];
          const cands = [how.sh - 1, how.sh + 1].filter((s) => s >= -3 && s <= 0);
          const mean = (s) => mel.reduce((a, n) => a + midi(n) + 12 * s, 0) / mel.length;
          const alt = cands.sort((a, b) => Math.abs(mean(a) - center) - Math.abs(mean(b) - center))[0];
          notes = mel.map((n) => shiftOct(n, alt)); err = `เขียน${alt === 0 ? 'ที่ระดับเสียงเดิม' : `ต่ำลง ${-alt} octave`} ไม่ใช่${how.th}`;
        } else { // ผิดโน้ต 1 ตัว (เลื่อนไป 1 ขั้นในคีย์)
          const j = Math.floor(Math.random() * 4), di = Math.max(0, sc.findIndex((x) => x.replace(/\d$/, '') === mel[j].replace(/\d$/, '')));
          const nn = sc[(di + (di >= 6 ? -1 : 1)) % 8].replace(/\d$/, '') + parse(mel[j]).oct;
          notes = notes.map((n, q) => (q === j ? shiftOct(nn, how.sh) : n)); err = `โน้ตตัวที่ ${j + 1} เป็น ${name(notes[j])} แต่ต้องเป็น ${name(shiftOct(mel[j], how.sh))}`;
        }
      }
      return { L, clef: clefs[i], notes, err };
    });
    const others = shuffle(SUBSETS.filter((s) => s !== correct)).slice(0, 3);
    return {
      tag: 'Clefs & pitch', sub: 'octave',
      q: `Compare bars A, B and C with the original bar. Which statement is correct?`,
      c: [stmt(correct, how.en), ...others.map((s) => stmt(s, how.en))],
      ex: {
        qAlt: `เทียบห้อง A B C กับต้นฉบับ ข้อความใดถูกต้อง (โจทย์: เขียนใหม่${how.th})`,
        th: `ต้นฉบับ: ${mel.map(name).join(' ')} (กุญแจซอล)\nเมื่อ${how.th}ต้องได้ ${mel.map((n) => name(shiftOct(n, how.sh))).join(' ')}\n` + items.map((it) => `${it.L} (กุญแจ${{ alto: 'อัลโต', tenor: 'เทเนอร์', bass: 'ฟา' }[it.clef]}): ${it.notes.map(name).join(' ')} → ${it.err ? 'ผิด: ' + it.err : 'ถูกต้อง'}`).join('\n'),
        en: `Original: ${mel.map(name).join(' ')} (treble clef)\nWritten ${how.en} it must read ${mel.map((n) => name(shiftOct(n, how.sh))).join(' ')}\n` + items.map((it) => `${it.L} (${it.clef} clef): ${it.notes.map(name).join(' ')} → ${it.err ? 'wrong' : 'correct'}`).join('\n'),
        why: others.map((s) => `“${stmt(s, how.en)}” ไม่ตรงกับที่ตรวจได้ (ถูกเฉพาะ ${correct.split('').join(', ')})`), whyEn: others.map((s) => `Only ${correct.split('').join(', ')} ${correct.length > 1 ? 'are' : 'is'} correct`),
        tip: 'หา middle C ในแต่ละกุญแจ แล้วเทียบโน้ตตัวแรกก่อน ถ้าตัวแรกผิดก็ตัดทิ้งได้เลย', tipEn: 'Find middle C in each clef and check the first note first',
      },
      notation: { multi: [{ label: 'ต้นฉบับ', n: { clef: 'treble', key: k.major, time: '4/4', notes: inKey(mel, sg) } }, ...items.map((it) => ({ label: it.L, n: { clef: it.clef, key: k.major, time: '4/4', notes: inKey(it.notes, sg) } }))] },
    };
  };

  /* =========================================================
     2b. ฉบับทดเสียงสำหรับเครื่องทดเสียง มีอะไรผิด (ข้อสอบ 2.3)
     ========================================================= */
  const INSTS = [
    { n: 'trumpet in B♭', iv: ['M', 2], en: 'up a major 2nd', th: 'ขึ้น major 2nd' }, { n: 'clarinet in B♭', iv: ['M', 2], en: 'up a major 2nd', th: 'ขึ้น major 2nd' },
    { n: 'clarinet in A', iv: ['m', 3], en: 'up a minor 3rd', th: 'ขึ้น minor 3rd' }, { n: 'horn in F', iv: ['P', 5], en: 'up a perfect 5th', th: 'ขึ้น perfect 5th' }, { n: 'cor anglais', iv: ['P', 5], en: 'up a perfect 5th', th: 'ขึ้น perfect 5th' },
  ];
  const describeE = (E) => {
    const ns = E.filter((x) => x !== 'sig').map((x) => x + 1);
    if (!E.length) return 'Nothing is wrong — the transposition is correct';
    if (E.includes('sig')) return ns.length ? `The key signature and note ${ns[0]}` : 'The key signature';
    return ns.length === 1 ? `Note ${ns[0]}` : `Notes ${ns[0]} and ${ns[1]}`;
  };
  M.GEN.g5TransposeCheck = () => {
    for (let tries = 0; tries < 40; tries++) {
      const inst = pick(INSTS), k = pick(M.KEYS.filter((x) => x.n <= 4)), sg = sigOf(k.major);
      const sc = scale(k.major + '4', 'major'); if (!sc) continue;
      const pool = [...sc, ...sc.slice(1, 5).map((n) => shiftOct(n, 1))].filter((n) => midi(n) >= 62 && midi(n) <= 79);
      const mel = Array.from({ length: 4 }, () => pick(pool));
      if (Math.random() < 0.35) { // เครื่องหมายจร 1 ตัว
        const j = Math.floor(Math.random() * 4), p = parse(mel[j]), v = { '': 0, '#': 1, b: -1 }[p.acc] + pick([1, -1]);
        if (Math.abs(v) <= 1) mel[j] = p.letter + { 0: '', 1: '#', '-1': 'b' }[v] + p.oct;
      }
      const newTonic = addInterval(k.major + '4', inst.iv[0], inst.iv[1]); if (!newTonic) continue;
      const nkEntry = M.KEYS.find((x) => x.major === newTonic.replace(/\d$/, '')); if (!nkEntry) continue;
      const nsg = sigOf(nkEntry.major);
      const tr = mel.map((n) => addInterval(n, inst.iv[0], inst.iv[1])); if (tr.some((x) => !x)) continue;
      // ชุดข้อผิด
      const r = Math.random();
      const E = r < 0.15 ? [] : r < 0.5 ? [Math.floor(Math.random() * 4)] : r < 0.65 ? shuffle([0, 1, 2, 3]).slice(0, 2).sort() : r < 0.8 ? ['sig'] : ['sig', Math.floor(Math.random() * 4)];
      let shownKey = nkEntry.major, shownSig = nsg, sigWhy = '';
      if (E.includes('sig')) {
        const alt = Math.random() < 0.5 && k.major !== nkEntry.major ? k : M.KEYS.find((x) => x.type === nkEntry.type && x.n === nkEntry.n + pick([1, -1])) || k;
        if (alt.major === nkEntry.major) continue;
        shownKey = alt.major; shownSig = sigOf(alt.major);
        sigWhy = alt.major === k.major ? 'ลืมเปลี่ยน key signature ยังใช้ของคีย์เดิม' : `ใช้ key signature ของ ${pretty(alt.major)} major (${sigText(alt.major)}) แทนที่จะเป็นของ ${pretty(nkEntry.major)} major (${sigText(nkEntry.major)})`;
      }
      const shown = tr.map((n, i) => {
        if (!E.includes(i)) return n;
        const p = parse(n), v = { '': 0, '#': 1, b: -1 }[p.acc];
        const nv = Math.abs(v + 1) <= 1 && Math.random() < 0.5 ? v + 1 : Math.abs(v - 1) <= 1 ? v - 1 : v + 1;
        return p.letter + { 0: '', 1: '#', '-1': 'b' }[nv] + p.oct;
      });
      if (shown.some((x, i) => !E.includes(i) && x !== tr[i])) continue;
      const correct = describeE(E);
      const cand = ['Nothing is wrong — the transposition is correct', 'Note 1', 'Note 2', 'Note 3', 'Note 4', 'Notes 1 and 3', 'Notes 2 and 4', 'Notes 1 and 2', 'Notes 3 and 4', 'The key signature', 'The key signature and note 2', 'The key signature and note 3'].filter((x) => x !== correct);
      const wrong = shuffle(cand).slice(0, 3);
      const stepTh = tr.map((n, i) => `โน้ต ${i + 1}: ${name(mel[i])} ${inst.th} = ${name(n)}${E.includes(i) ? ` แต่ฉบับทดเสียงเขียน ${name(shown[i])} → ผิด` : ' ✓'}`).join('\n');
      const stepEn = tr.map((n, i) => `Note ${i + 1}: ${name(mel[i])} ${inst.en} = ${name(n)}${E.includes(i) ? ` but the transposed bar shows ${name(shown[i])} → wrong` : ' ✓'}`).join('\n');
      return {
        tag: 'Transposition', sub: 'check',
        q: `Here is a bar at sounding pitch for the ${inst.n}. It has been transposed ${inst.en} to be at written pitch, but it may contain mistakes. What is wrong in the transposed version?`,
        c: [correct, ...wrong],
        ex: {
          qAlt: `ห้องนี้เป็นเสียงจริงของ ${inst.n} ฉบับล่างทดเสียง${inst.th}เพื่อเป็นโน้ตที่เขียน มีอะไรผิดบ้าง`,
          th: `1) คีย์ใหม่: ${pretty(k.major)} major ${inst.th} = ${pretty(nkEntry.major)} major (${sigText(nkEntry.major)}) → key signature ${E.includes('sig') ? `ผิด: ${sigWhy}` : 'ถูกต้อง'}\n2) ทดโน้ตทีละตัว (นับตัวอักษรก่อน แล้วนับครึ่งเสียง)\n${stepTh}\nสรุป: ${correct}`,
          en: `1) New key: ${pretty(k.major)} major ${inst.en} = ${pretty(nkEntry.major)} major (${sigTextEn(nkEntry.major)}) → key signature ${E.includes('sig') ? 'wrong' : 'correct'}\n2) Transpose each note (letter name first, then semitones)\n${stepEn}\nAnswer: ${correct}`,
          why: wrong.map((w) => `“${w}” ไม่ตรงกับผลการตรวจทีละตัวข้างบน`), whyEn: wrong.map((w) => `“${w}” does not match the note-by-note check above`),
          tip: 'ตรวจ key signature ก่อนเสมอ แล้วค่อยไล่โน้ตทีละตัว เครื่องหมายจรต้อง “ยกหรือลดจากคีย์ใหม่” เท่ากับที่ยกหรือลดจากคีย์เดิม', tipEn: 'Check the key signature first, then every note; an accidental must raise or lower the note by the same amount in the new key',
        },
        notation: { multi: [{ label: 'เสียงจริง', n: { clef: 'treble', key: k.major, time: '4/4', notes: inKey(mel, sg) } }, { label: 'ทดเสียง', n: { clef: 'treble', key: shownKey, time: '4/4', notes: inKey(shown, shownSig).map((x, i) => ({ ...x, txtAbove: String(i + 1) })) } }] },
      };
    }
    return M.GEN.g5KeyTranspose();
  };

  /* =========================================================
     2c. enharmonic equivalent (ข้อสอบ 2.2)
     ========================================================= */
  const ENH = ['F##', 'C##', 'G##', 'D##', 'A##', 'B#', 'E#', 'Fb', 'Cb', 'Bbb', 'Ebb', 'Abb', 'Dbb', 'Gbb', 'G#', 'Ab', 'D#', 'Eb', 'A#', 'Bb', 'C#', 'Db', 'F#', 'Gb'];
  const spellings = (m) => { const out = []; LET.split('').forEach((l) => { const v = ((m - PCV[l]) % 12 + 12) % 12; const a = v <= 2 ? v : v - 12; if (Math.abs(a) <= 2) out.push(l + { 0: '', 1: '#', 2: '##', '-1': 'b', '-2': 'bb' }[a]); }); return out; };
  M.GEN.g5Enharmonic = () => {
    const bareN = pick(ENH), clef = Math.random() < 0.5 ? 'treble' : 'bass', oct = clef === 'treble' ? pick([4, 5]) : pick([2, 3]);
    const note = bareN + oct, m = midi(note) % 12;
    const alts = spellings(m).filter((x) => x !== bareN);
    const simple = alts.filter((x) => !/##|bb/.test(x)), nat = simple.find((x) => x.length === 1);
    const correct = pretty(nat || simple[0]);
    const near = [...spellings((m + 1) % 12), ...spellings((m + 11) % 12)].filter((x) => !/##|bb/.test(x)).map(pretty);
    const wrong = shuffle([...new Set([bareN[0], ...near].map(pretty).filter((x) => x !== correct && x !== pretty(bareN)))]).slice(0, 3);
    const p = parse(note), how = { '##': 'ดับเบิลชาร์ป = ยกขึ้น 2 ครึ่งเสียง', '#': 'ชาร์ป = ยกขึ้น 1 ครึ่งเสียง', bb: 'ดับเบิลแฟลต = ลดลง 2 ครึ่งเสียง', b: 'แฟลต = ลดลง 1 ครึ่งเสียง' }[p.acc];
    return {
      tag: 'Clefs & pitch', sub: 'enharmonic',
      q: 'Which note is the enharmonic equivalent of this note?',
      c: [correct, ...wrong],
      ex: {
        qAlt: 'โน้ตใดเป็น enharmonic equivalent (เสียงเดียวกัน ชื่อต่างกัน) ของโน้ตนี้',
        th: `โน้ตในโจทย์คือ ${pc(note)} (${how})\nนับจาก ${p.letter}: ${p.acc.includes('#') ? 'ขึ้น' : 'ลง'} ${Math.abs({ '##': 2, '#': 1, bb: -2, b: -1 }[p.acc])} ครึ่งเสียง ได้เสียงเดียวกับ ${correct}\nenharmonic equivalent คือโน้ตเสียงเดียวกันแต่เขียนคนละชื่อ`,
        en: `The note is ${pc(note)}. ${p.acc.includes('#') ? 'Raise' : 'Lower'} ${p.letter} by ${Math.abs({ '##': 2, '#': 1, bb: -2, b: -1 }[p.acc])} semitone(s): the same sound is ${correct}`,
        why: wrong.map((w) => `${w} ไม่ใช่เสียงเดียวกับ ${pc(note)}`), whyEn: wrong.map((w) => `${w} is not the same sound as ${pc(note)}`),
        tip: 'นับครึ่งเสียงบนคีย์เปียโนในใจ: ดับเบิลชาร์ปขึ้น 2 ช่อง ดับเบิลแฟลตลง 2 ช่อง', tipEn: 'Count semitones on an imaginary keyboard: double sharp = up 2, double flat = down 2',
      },
      notation: { clef, notes: [{ keys: [note] }] },
    };
  };

  /* =========================================================
     3. โน้ตนี้เป็นขั้นที่ … ของคีย์ … จริงหรือเท็จ (ข้อสอบ 3.7)
     ========================================================= */
  M.GEN.g5DegreeTF = () => {
    for (let tries = 0; tries < 40; tries++) {
      const minor = Math.random() < 0.45, k = pick(M.KEYS), tonic = minor ? k.minor : k.major;
      const clef = Math.random() < 0.6 ? 'treble' : 'bass', oct = clef === 'treble' ? 4 : 2;
      const sc = scale(tonic + oct, minor ? 'harmonic' : 'major'); if (!sc) continue;
      const deg = Math.floor(Math.random() * 7), target = sc[deg];
      const truth = Math.random() < 0.5;
      let shown = target;
      if (!truth) {
        if (Math.random() < 0.5) shown = sc[(deg + pick([1, 6])) % 7];
        else { const p = parse(target), v = { '': 0, '#': 1, b: -1 }[p.acc] + pick([1, -1]); if (Math.abs(v) > 1) continue; shown = p.letter + { 0: '', 1: '#', '-1': 'b' }[v] + p.oct; }
        if (midi(shown) % 12 === midi(target) % 12) continue;
      }
      if (clef === 'treble' && Math.random() < 0.5) shown = shiftOct(shown, 1);
      const keyName = `${pretty(tonic)} ${minor ? 'minor' : 'major'}`;
      return {
        tag: 'Keys & scales', sub: 'degree',
        q: `True or false: this note is the ${DEG[deg]} in ${keyName}.`,
        c: TF(truth),
        ex: {
          qAlt: `จริงหรือเท็จ: โน้ตนี้คือ ${DEG_TH[deg]} ของ ${keyName}`,
          th: `บันไดเสียง ${keyName}${minor ? ' (harmonic)' : ''}: ${sc.slice(0, 7).map(pc).join(' ')}\n${DEG_TH[deg]} คือ ${pc(target)}\nโน้ตในโจทย์คือ ${pc(shown)} → ${truth ? 'ตรงกัน จึงเป็นจริง' : 'ไม่ตรง จึงเป็นเท็จ'}`,
          en: `${keyName}${minor ? ' (harmonic)' : ''}: ${sc.slice(0, 7).map(pc).join(' ')}\nThe ${DEG[deg]} is ${pc(target)}; the note shown is ${pc(shown)} → ${truth ? 'TRUE' : 'FALSE'}`,
          why: [truth ? 'โน้ตตรงกับขั้นที่ถาม จึงไม่ใช่เท็จ' : `โน้ตที่ถูกต้องคือ ${pc(target)} ไม่ใช่ ${pc(shown)}`], whyEn: [truth ? 'The note matches the degree asked' : `The correct note would be ${pc(target)}, not ${pc(shown)}`],
          tip: 'เขียนบันไดเสียงของคีย์ไว้ก่อน แล้วนับขั้นจากโทนิก ไมเนอร์ให้ใช้ harmonic (ขั้นที่ 7 ยกขึ้น)', tipEn: 'Write out the scale first, then count from the tonic; use the harmonic minor for the leading note',
        },
        notation: { clef, notes: [{ keys: [shown] }] },
      };
    }
    return M.GEN.g5KeySig();
  };

  /* =========================================================
     3b. เลือกกุญแจที่ทำให้โน้ตชุดนี้เป็นบันไดเสียงไมเนอร์ (ข้อสอบ 3.5)
     ========================================================= */
  const OFF = { treble: 0, bass: 12, alto: 6, tenor: 8 }; // ระยะเส้นล่างสุดของแต่ละกุญแจเทียบกุญแจซอล (เป็นขั้นตัวอักษร)
  const CLEF_EN = { treble: 'Treble clef', bass: 'Bass clef', alto: 'Alto clef', tenor: 'Tenor clef' }, CLEF_TH = { treble: 'กุญแจซอล', bass: 'กุญแจฟา', alto: 'กุญแจอัลโต', tenor: 'กุญแจเทเนอร์' };
  const PAT = { natural: [2, 1, 2, 2, 1, 2, 2], harmonic: [2, 1, 2, 2, 1, 3, 1], melodic: [2, 1, 2, 2, 2, 2, 1] };
  const asMinor = (ns) => { // คืนชื่อรูปแบบถ้าโน้ต 8 ตัวเป็นบันไดเสียงไมเนอร์ (ขึ้นหรือลง) ไม่ใช่คืน null
    const steps = ns.slice(1).map((n, i) => midi(n) - midi(ns[i]));
    const letters = ns.slice(1).map((n, i) => (dIndex(n) - dIndex(ns[i])));
    const up = letters.every((x) => x === 1), down = letters.every((x) => x === -1);
    if (!up && !down) return null;
    const st = down ? steps.map((x) => -x).reverse() : steps;
    return Object.keys(PAT).find((f) => PAT[f].every((v, i) => v === st[i])) || null;
  };
  M.GEN.g5ClefForScale = () => {
    for (let tries = 0; tries < 60; tries++) {
      const k = pick(M.KEYS), form = pick(['harmonic', 'harmonic', 'melodic', 'natural']), T = pick(['treble', 'bass', 'alto', 'tenor']);
      const range = { treble: [60, 71], bass: [43, 55], alto: [53, 64], tenor: [50, 62] }[T];
      let tonic = null;
      for (let o = 1; o <= 5; o++) { const t = k.minor + o; if (midi(t) >= range[0] && midi(t) <= range[1]) tonic = t; }
      if (!tonic) continue;
      let sc = scale(tonic, form); if (!sc) continue;
      if (Math.random() < 0.4) sc = sc.slice().reverse(); // ขาลง
      const shown = sc.map((n) => { const p = parse(n); return fromDIndex(dIndex(n) + OFF[T]).replace(/^([A-G])/, (m) => m + p.acc); });
      // ต้องมีกุญแจเดียวที่ทำให้เป็นบันไดเสียงไมเนอร์
      const fits = Object.keys(OFF).filter((c) => asMinor(shown.map((n) => { const p = parse(n); return fromDIndex(dIndex(n) - OFF[c]).replace(/^([A-G])/, (m) => m + p.acc); })));
      if (fits.length !== 1 || fits[0] !== T) continue;
      const others = shuffle(Object.keys(OFF).filter((c) => c !== T)).slice(0, 3);
      const readAs = (c) => shown.map((n) => { const p = parse(n); return pc(fromDIndex(dIndex(n) - OFF[c]).replace(/^([A-G])/, (m) => m + p.acc)); }).join(' ');
      return {
        tag: 'Keys & scales', sub: 'clefscale',
        q: 'Which clef would make these notes a minor scale? (The accidentals are written in; there is no key signature.)',
        c: [CLEF_EN[T], ...others.map((c) => CLEF_EN[c])],
        ex: {
          qAlt: 'ควรใส่กุญแจใดเพื่อให้โน้ตชุดนี้เป็นบันไดเสียงไมเนอร์',
          th: `ลองอ่านด้วยกุญแจแต่ละแบบ\n${[T, ...others].map((c) => `${CLEF_TH[c]}: ${readAs(c)}${c === T ? ` = ${pretty(k.minor)} minor (${form}) ✓` : ' ✗ ไม่ใช่บันไดเสียงไมเนอร์'}`).join('\n')}\nคำตอบ: ${CLEF_TH[T]}`,
          en: [T, ...others].map((c) => `${CLEF_EN[c]}: ${readAs(c)}${c === T ? ` = ${pretty(k.minor)} minor (${form}) ✓` : ' ✗'}`).join('\n'),
          why: others.map((c) => `${CLEF_TH[c]} อ่านได้ ${readAs(c)} ซึ่งขั้นระหว่างโน้ตไม่ตรงกับบันไดเสียงไมเนอร์แบบใดเลย`), whyEn: others.map((c) => `In the ${CLEF_EN[c].toLowerCase()} the notes read ${readAs(c)}, which is not a minor scale`),
          tip: 'ดูตำแหน่งของเครื่องหมายแปลงเสียง: ชาร์ปที่ขั้นที่ 7 (harmonic) หรือขั้นที่ 6–7 (melodic) ต้องตกที่โน้ตตัวที่ 7 เมื่ออ่านด้วยกุญแจที่ถูก', tipEn: 'Check where the accidentals fall: the raised 7th (and 6th) must land on the right degree in the correct clef',
        },
        notation: { clef: 'none', notes: shown.map((n) => ({ keys: [n], dur: 'w' })) },
      };
    }
    return M.GEN.g5KeySig();
  };

  /* =========================================================
     4. ขั้นคู่: ชนิด · สร้างโน้ตบน · มี key signature (ข้อสอบ 4.1–4.3)
     ========================================================= */
  const IV_ALL = [['m', 2], ['M', 2], ['A', 2], ['m', 3], ['M', 3], ['d', 4], ['P', 4], ['A', 4], ['d', 5], ['P', 5], ['A', 5], ['m', 6], ['M', 6], ['A', 6], ['d', 7], ['m', 7], ['M', 7], ['P', 8], ['A', 8]];
  const IV_COMP = [['M', 9], ['m', 9], ['M', 10], ['m', 10], ['P', 11], ['A', 11], ['P', 12], ['m', 13], ['M', 13]];
  const NUM = { 9: '9th', 10: '10th', 11: '11th', 12: '12th', 13: '13th' };
  const lbl = (q, num, style) => (num > 8 ? (style === 'number' ? `${M.Q_EN[q]} ${NUM[num]}` : `compound ${M.Q_EN[q]} ${M.NUM_EN[num - 7]}`) : `${M.Q_EN[q]} ${M.NUM_EN[num]}`);
  const build = (lower, q, num) => { const simple = num > 8 ? num - 7 : num; const u = addInterval(lower, q, simple); return u && num > 8 ? shiftOct(u, 1) : u; };
  /** ตั้งชื่อขั้นคู่จากโน้ตสองตัว → [q, num] */
  const nameIv = (lower, upper) => {
    const num = dIndex(upper) - dIndex(lower) + 1, simple = num > 8 ? num - 7 : num, semis = midi(upper) - midi(lower) - (num > 8 ? 12 : 0);
    const diff = semis - { 1: 0, 2: 2, 3: 4, 4: 5, 5: 7, 6: 9, 7: 11, 8: 12 }[simple];
    const q = M.PERFECT.includes(simple) ? { 0: 'P', 1: 'A', '-1': 'd' }[diff] : { 0: 'M', '-1': 'm', 1: 'A', '-2': 'd' }[diff];
    return q ? [q, num] : null;
  };
  M.GEN.g5IntervalType = () => {
    for (let tries = 0; tries < 40; tries++) {
      const lower = pick(['C4', 'D4', 'E4', 'F4', 'G4', 'A3', 'B3', 'Bb3', 'Eb4', 'F#4', 'Ab3', 'C#4', 'Db4', 'G#3', 'E3', 'A2', 'G2']);
      const [q, num] = pick(IV_ALL), upper = addInterval(lower, q, num); if (!upper) continue;
      const clef = midi(lower) < 57 ? 'bass' : 'treble';
      const correct = M.Q_EN[q], wrong = shuffle(['perfect', 'major', 'minor', 'diminished', 'augmented'].filter((x) => x !== correct)).slice(0, 3);
      return {
        tag: 'Intervals', sub: 'type',
        q: 'What type of interval is this? (perfect, major, minor, diminished or augmented)',
        c: [correct, ...wrong],
        ex: { qAlt: 'ขั้นคู่นี้เป็นชนิดใด', th: M.intervalExplain(lower, upper, q, num, lbl(q, num)), en: `Count the letter names (${num}), then compare the upper note with the major scale of the lower note: ${lbl(q, num)}`, why: wrong.map((w) => `${w} ไม่ตรงกับจำนวนครึ่งเสียง (${midi(upper) - midi(lower)})`), whyEn: wrong.map((w) => `${w} does not match ${midi(upper) - midi(lower)} semitones`), tip: 'คู่ 1 4 5 8 ใช้คำว่า perfect · คู่ 2 3 6 7 ใช้ major/minor · กว้างกว่า perfect/major 1 ครึ่งเสียง = augmented · แคบกว่า perfect/minor 1 ครึ่งเสียง = diminished', tipEn: '1 4 5 8 are perfect; 2 3 6 7 are major/minor; one semitone wider = augmented, one narrower than perfect/minor = diminished' },
        notation: { clef, notes: [{ keys: [lower] }, { keys: [upper] }] },
      };
    }
    return M.GEN.g5Interval();
  };
  M.GEN.g5IntervalBuild = () => {
    for (let tries = 0; tries < 40; tries++) {
      const clef = Math.random() < 0.6 ? 'treble' : 'bass';
      const lower = pick(clef === 'treble' ? ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'Bb3', 'Eb4', 'F#4', 'Ab4', 'B3', 'Db4'] : ['C3', 'D3', 'E3', 'F3', 'G2', 'A2', 'Bb2', 'Eb3', 'F#2', 'Ab2', 'B2']);
      const [q, num] = pick([...IV_ALL, ...IV_COMP, ...IV_COMP]), upper = build(lower, q, num); if (!upper) continue;
      const style = Math.random() < 0.5 ? 'number' : 'compound', L = lbl(q, num, style);
      const p = parse(upper), v = { '': 0, '#': 1, b: -1 }[p.acc];
      const same = [1, -1].map((dv) => v + dv).filter((x) => Math.abs(x) <= 1).map((x) => p.letter + { 0: '', 1: '#', '-1': 'b' }[x]);
      const adj = [LET[(LET.indexOf(p.letter) + 1) % 7], LET[(LET.indexOf(p.letter) + 6) % 7]];
      const wrong = shuffle([...same, ...adj].map(pretty).filter((x) => x !== pc(upper))).slice(0, 3);
      return {
        tag: 'Intervals', sub: 'build',
        q: `Which note is a ${L} above this note?`,
        c: [pc(upper), ...wrong],
        ex: { qAlt: `โน้ตใดอยู่สูงกว่าโน้ตนี้เป็นขั้นคู่ ${L}`, th: `1) นับตัวอักษรขึ้นไป ${num} ตัว (นับตัวแรกด้วย): ${M.letterWalk(lower, upper).map((x) => x[0]).join(' ')} → ตัวอักษร ${p.letter}\n2) ${num > 8 ? `compound: คิดเหมือนคู่ ${num - 7} แล้วเพิ่ม 1 octave\n3) ` : ''}นับครึ่งเสียงให้ได้ ${midi(upper) - midi(lower)} ครึ่งเสียง → ${pc(upper)}`, en: `Count ${num} letter names up (${M.letterWalk(lower, upper).map((x) => x[0]).join(' ')}), then ${midi(upper) - midi(lower)} semitones → ${pc(upper)}`, why: wrong.map((w) => `${w} ให้จำนวนครึ่งเสียงหรือตัวอักษรไม่ตรงกับ ${L}`), whyEn: wrong.map((w) => `${w} gives the wrong letter name or number of semitones for a ${L}`), tip: 'ตัวอักษรต้องถูกก่อน ถ้าตัวอักษรผิดชื่อขั้นคู่จะผิดทั้งที่เสียงอาจเหมือนกัน', tipEn: 'Get the letter name right first; the same sound with a different letter is a different interval' },
        notation: { clef, notes: [{ keys: [lower] }] },
      };
    }
    return M.GEN.g5Interval();
  };
  M.GEN.g5IntervalKeyed = () => {
    for (let tries = 0; tries < 40; tries++) {
      const k = pick(M.KEYS.filter((x) => x.n > 0)), sg = sigOf(k.major), clef = Math.random() < 0.6 ? 'treble' : 'bass';
      const sc = scale(k.major + (clef === 'treble' ? '4' : '2'), 'major'); if (!sc) continue;
      const pool = [...sc, ...sc.slice(1, 7).map((n) => shiftOct(n, 1))];
      const i = Math.floor(Math.random() * 7), j = i + 1 + Math.floor(Math.random() * Math.min(12, pool.length - i - 1));
      const lower = pool[i], upper = pool[j], iv = nameIv(lower, upper); if (!iv) continue;
      const [q, num] = iv; if (num > 13) continue;
      const style = Math.random() < 0.5 ? 'number' : 'compound', correct = lbl(q, num, style);
      const cand = [...IV_ALL, ...IV_COMP].filter(([a, b]) => Math.abs(b - num) <= 1 || (b > 8 && Math.abs(b - num) <= 7)).map(([a, b]) => lbl(a, b, style)).filter((x) => x !== correct);
      const wrong = shuffle([...new Set(cand)]).slice(0, 3);
      return {
        tag: 'Intervals', sub: 'keyed',
        q: 'Name this interval. Remember to include the key signature.',
        c: [correct, ...wrong],
        ex: { qAlt: 'ขั้นคู่นี้ชื่ออะไร (อย่าลืม key signature)', th: `key signature ของ ${pretty(k.major)} major มี ${sigText(k.major)} → โน้ตสองตัวคือ ${pc(lower)} และ ${pc(upper)}\n` + M.intervalExplain(lower, upper, q, num, correct), en: `The key signature (${sigTextEn(k.major)}) makes the notes ${pc(lower)} and ${pc(upper)}. Count letters (${num}) and semitones (${midi(upper) - midi(lower)}): ${correct}`, why: wrong.map((w) => `${w} ไม่ตรงกับจำนวนตัวอักษรหรือครึ่งเสียง`), whyEn: wrong.map((w) => `${w} has the wrong number or quality`), tip: 'อ่านเครื่องหมายประจำกุญแจเสียงใส่โน้ตก่อน แล้วค่อยนับ', tipEn: 'Apply the key signature to both notes before counting' },
        notation: { clef, key: k.major, notes: [{ keys: [lower], accs: [''] }, { keys: [upper], accs: [''] }] },
      };
    }
    return M.GEN.g5Interval();
  };

  /* =========================================================
     5. เคเดนซ์ในคีย์ C G D F major (ข้อสอบ 5.1–5.2)
     ========================================================= */
  const CAD_KEYS = ['C', 'G', 'D', 'F'];
  const CHORDS = { I: 0, II: 1, IV: 3, V: 4 };
  const CADS = [[['V', 'I'], 'perfect'], [['IV', 'I'], 'plagal'], [['I', 'V'], 'imperfect'], [['II', 'V'], 'imperfect'], [['IV', 'V'], 'imperfect']];
  const chordNotes = (sc, R) => [0, 2, 4].map((j) => sc[(CHORDS[R] + j) % 7]); // ชื่อโน้ต (ไม่สน octave)
  const bareOf = (n) => n.replace(/\d$/, '');
  M.GEN.g5CadenceName = () => {
    const key = pick(CAD_KEYS), sg = sigOf(key), sc = scale(key + '4', 'major');
    const [[X, Y], cad] = pick(CADS);
    const voice = (R) => { const ns = chordNotes(sc, R).map(bareOf); const root = ns[0] + (midi(ns[0] + '4') < 64 ? '4' : '3'); return [root, addInterval(root, 'M', 3) || addInterval(root, 'm', 3), addInterval(root, 'P', 5)]; };
    const A = voice(X), B = voice(Y);
    const wrong = ['perfect', 'plagal', 'imperfect'].filter((x) => x !== cad);
    return {
      tag: 'Chords & cadences', sub: 'cadname',
      q: `The key is ${key} major. What type of cadence is this?`,
      c: [cad, ...wrong],
      ex: { qAlt: `คีย์ ${key} major สองคอร์ดนี้เป็นเคเดนซ์แบบใด`, th: `คอร์ดแรก: ${A.map(pc).join(' ')} = คอร์ด ${X} (ราก ${pc(A[0])})\nคอร์ดที่สอง: ${B.map(pc).join(' ')} = คอร์ด ${Y} (ราก ${pc(B[0])})\n${X} – ${Y} = ${cad} cadence${cad === 'imperfect' ? ' (จบที่ V ยังไม่จบจริง)' : cad === 'perfect' ? ' (V ไป I จบสมบูรณ์)' : ' (IV ไป I จบแบบ Amen)'}`, en: `First chord ${A.map(pc).join(' ')} = ${X}, second chord ${B.map(pc).join(' ')} = ${Y}: ${X} – ${Y} is a ${cad} cadence`, why: wrong.map((w) => (w === 'perfect' ? 'perfect ต้องเป็น V – I' : w === 'plagal' ? 'plagal ต้องเป็น IV – I' : 'imperfect ต้องจบที่คอร์ด V')), whyEn: wrong.map((w) => (w === 'perfect' ? 'perfect = V–I' : w === 'plagal' ? 'plagal = IV–I' : 'imperfect ends on V')), tip: 'ดูคอร์ดสุดท้ายก่อน: จบที่ I แล้วดูคอร์ดก่อนหน้า (V = perfect, IV = plagal) · จบที่ V = imperfect', tipEn: 'Look at the last chord: ending on I → V–I perfect or IV–I plagal; ending on V → imperfect' },
      notation: { clef: 'treble', key, time: '2/2', notes: [{ keys: A, dur: 'h', accs: A.map((n) => accIn(n, sg)) }, { keys: B, dur: 'h', accs: B.map((n) => accIn(n, sg)) }] },
    };
  };
  M.GEN.g5CadenceChords = () => {
    for (let tries = 0; tries < 80; tries++) {
      const key = pick(CAD_KEYS), sg = sigOf(key), sc = scale(key + '4', 'major');
      const pool = [...sc.slice(0, 7), ...sc.slice(0, 5).map((n) => shiftOct(n, 1))].filter((n) => midi(n) >= 62 && midi(n) <= 79);
      const [[X, Y], cad] = pick(CADS);
      const inChord = (n, R) => chordNotes(sc, R).map(bareOf).includes(bareOf(n));
      const a = pick(pool.filter((n) => inChord(n, X))), b = pick(pool.filter((n) => inChord(n, Y)));
      if (!a || !b) continue;
      const fits = CADS.filter(([[P, Q]]) => inChord(a, P) && inChord(b, Q));
      if (fits.length !== 1) continue;
      let idx = pool.indexOf(a); const lead = Array.from({ length: 4 }, () => { idx += pick([-1, 1, -2, 2]); idx = Math.max(0, Math.min(pool.length - 1, idx)); return pool[idx]; });
      const correct = `${X} – ${Y}`, wrong = shuffle(CADS.map(([[P, Q]]) => `${P} – ${Q}`).filter((x) => x !== correct)).slice(0, 3);
      const chordList = ['I', 'II', 'IV', 'V'].map((R) => `${R} = ${chordNotes(sc, R).map(pc).join(' ')}`).join(' · ');
      return {
        tag: 'Chords & cadences', sub: 'cadchords',
        q: `The key is ${key} major. Which chords (I, II, IV or V) fit the notes marked A and B to make a cadence?`,
        c: [correct, ...wrong],
        ex: { qAlt: `คีย์ ${key} major ควรใช้คอร์ดใดกับโน้ต A และ B ให้เป็นเคเดนซ์`, th: `คอร์ดของคีย์: ${chordList}\nโน้ต A = ${pc(a)} อยู่ในคอร์ด ${['I', 'II', 'IV', 'V'].filter((R) => inChord(a, R)).join(', ')} · โน้ต B = ${pc(b)} อยู่ในคอร์ด ${['I', 'II', 'IV', 'V'].filter((R) => inChord(b, R)).join(', ')}\nคู่ที่เป็นเคเดนซ์ได้มีคู่เดียวคือ ${correct} = ${cad} cadence`, en: `Chords: ${chordList}\nNote A (${pc(a)}) belongs to ${['I', 'II', 'IV', 'V'].filter((R) => inChord(a, R)).join(', ')}; note B (${pc(b)}) belongs to ${['I', 'II', 'IV', 'V'].filter((R) => inChord(b, R)).join(', ')}. The only pair that forms a cadence is ${correct} (${cad})`, why: wrong.map((w) => { const [P, Q] = w.split(' – '); return !inChord(a, P) ? `${w}: โน้ต A ไม่อยู่ในคอร์ด ${P}` : !inChord(b, Q) ? `${w}: โน้ต B ไม่อยู่ในคอร์ด ${Q}` : `${w}: ไม่ใช่เคเดนซ์ที่ต้องการ`; }), whyEn: wrong.map((w) => { const [P, Q] = w.split(' – '); return !inChord(a, P) ? `${w}: note A is not in chord ${P}` : !inChord(b, Q) ? `${w}: note B is not in chord ${Q}` : `${w}: not the cadence that fits`; }), tip: 'เขียนโน้ตของคอร์ด I II IV V ไว้ข้างกระดาษ แล้วเลือกคอร์ดที่มีโน้ตทำนองตัวนั้น สองคอร์ดสุดท้ายต้องเป็น V–I, IV–I หรือ …–V', tipEn: 'List the notes of I, II, IV and V; choose chords that contain the melody note and end with V–I, IV–I or …–V' },
        notation: { clef: 'treble', key, time: '4/4', notes: [...inKey(lead, sg), { bar: true }, { keys: [a], dur: 'h', accs: [accIn(a, sg)], txtAbove: 'A' }, { keys: [b], dur: 'h', accs: [accIn(b, sg)], txtAbove: 'B' }] },
      };
    }
    return M.GEN.g5ChordInKey();
  };

  /* =========================================================
     6. เครื่องดนตรีและเสียงร้อง: จริงหรือเท็จ (ข้อสอบ 6.3)
     ========================================================= */
  const FAM = { strings: 'strings', woodwind: 'woodwind', brass: 'brass', percussion: 'percussion' };
  const INS = [
    { n: 'violin', f: 'strings', clef: 'treble', bow: true },
    { n: 'viola', f: 'strings', clef: 'alto', bow: true },
    { n: 'cello', f: 'strings', clef: 'bass', bow: true, also: 'tenor' },
    { n: 'double bass', f: 'strings', clef: 'bass', bow: true, trans: 'an octave lower than written' },
    { n: 'harp', f: 'strings', clef: 'treble and bass (two staves)', plucked: true },
    { n: 'piccolo', f: 'woodwind', clef: 'treble', reed: 'none', trans: 'an octave higher than written' },
    { n: 'flute', f: 'woodwind', clef: 'treble', reed: 'none' },
    { n: 'oboe', f: 'woodwind', clef: 'treble', reed: 'double' },
    { n: 'cor anglais', f: 'woodwind', clef: 'treble', reed: 'double', trans: 'a perfect 5th lower than written' },
    { n: 'clarinet', f: 'woodwind', clef: 'treble', reed: 'single', trans: 'a major 2nd lower than written (in B♭)' },
    { n: 'bassoon', f: 'woodwind', clef: 'bass', reed: 'double', also: 'tenor' },
    { n: 'trumpet', f: 'brass', clef: 'treble', trans: 'a major 2nd lower than written (in B♭)', mute: true },
    { n: 'horn', f: 'brass', clef: 'treble', trans: 'a perfect 5th lower than written (in F)', mute: true },
    { n: 'trombone', f: 'brass', clef: 'bass', also: 'tenor', slide: true, mute: true },
    { n: 'tuba', f: 'brass', clef: 'bass' },
    ...['timpani', 'tubular bells', 'xylophone', 'marimba', 'glockenspiel', 'vibraphone', 'celesta'].map((n) => ({ n, f: 'percussion', pitch: true })),
    ...['side drum', 'bass drum', 'cymbals', 'tambourine', 'castanets', 'tam-tam', 'triangle'].map((n) => ({ n, f: 'percussion', pitch: false })),
  ];
  const RANGE = { strings: ['violin', 'viola', 'cello', 'double bass'], woodwind: ['piccolo', 'flute', 'oboe', 'bassoon'], brass: ['trumpet', 'horn', 'trombone', 'tuba'], voices: ['soprano', 'mezzo-soprano', 'alto', 'tenor', 'baritone', 'bass'] };
  const art = (n) => (/^[aeiou]/.test(n) ? 'an' : 'a');
  M.GEN.g5InstrTF = () => {
    const x = pick(INS), truth = Math.random() < 0.5;
    const kind = pick(['family', 'family', 'clef', 'reed', 'trans', 'pitch', 'range', 'range', 'technique', 'sound']);
    let s, th, en;
    const other = (arr, v) => pick(arr.filter((a) => a !== v));
    if (kind === 'family' || (kind === 'reed' && x.f !== 'woodwind') || (kind === 'pitch' && x.f !== 'percussion') || (kind === 'clef' && x.f === 'percussion')) {
      const f = truth ? x.f : other(Object.keys(FAM), x.f);
      s = `The ${x.n} belongs to the ${f} family.`; th = `${x.n} อยู่ในกลุ่ม ${x.f}`; en = `The ${x.n} is a ${x.f} instrument`;
    } else if (kind === 'clef') {
      const c = truth ? x.clef : other(['treble', 'bass', 'alto', 'tenor'].filter((v) => v !== x.also), x.clef.split(' ')[0]);
      s = `The ${x.n} normally reads the ${c} clef.`; th = `${x.n} ปกติอ่าน${x.clef === 'treble and bass (two staves)' ? 'สองบรรทัด กุญแจซอลและกุญแจฟา เหมือนเปียโน' : `กุญแจ ${x.clef}`}${x.also ? ` (และกุญแจ ${x.also} เมื่อโน้ตสูง)` : ''}`; en = `The ${x.n} normally reads the ${x.clef} clef${x.also ? ` (and the ${x.also} clef for high notes)` : ''}`;
    } else if (kind === 'reed') {
      const r = truth ? x.reed : other(['none', 'single', 'double'], x.reed);
      s = r === 'none' ? `The ${x.n} does not use a reed.` : `The ${x.n} uses a ${r} reed.`; th = x.reed === 'none' ? `${x.n} ไม่มีลิ้น เป่าผ่านรูที่ปากเป่า` : `${x.n} ใช้ลิ้น${x.reed === 'single' ? 'เดี่ยว' : 'คู่'} (${x.reed} reed)`; en = x.reed === 'none' ? `The ${x.n} has no reed` : `The ${x.n} uses a ${x.reed} reed`;
    } else if (kind === 'trans') {
      if (truth) { s = x.trans ? `The ${x.n} sounds ${x.trans}.` : `The ${x.n} is not a transposing instrument.`; }
      else { s = x.trans ? (Math.random() < 0.5 ? `The ${x.n} is not a transposing instrument.` : `The ${x.n} sounds ${other(['a major 2nd lower than written', 'a minor 3rd lower than written', 'a perfect 5th lower than written', 'an octave lower than written', 'an octave higher than written'], x.trans.split(' (')[0])}.`) : `The ${x.n} is a transposing instrument.`; }
      th = x.trans ? `${x.n} เป็นเครื่องทดเสียง เสียงจริง ${x.trans}` : `${x.n} ไม่ใช่เครื่องทดเสียง เสียงจริงตรงกับที่เขียน`; en = x.trans ? `The ${x.n} sounds ${x.trans}` : `The ${x.n} sounds as written`;
    } else if (kind === 'pitch') {
      s = `The ${x.n} produces sounds of ${(truth ? x.pitch : !x.pitch) ? 'definite' : 'indefinite'} pitch.`; th = `${x.n} ${x.pitch ? 'เล่นโน้ตที่มีระดับเสียงแน่นอนได้ (definite pitch)' : 'ไม่มีระดับเสียงแน่นอน (indefinite pitch)'}`; en = `The ${x.n} is of ${x.pitch ? 'definite' : 'indefinite'} pitch`;
    } else if (kind === 'range') {
      const grp = pick(Object.keys(RANGE)), list = RANGE[grp], i = Math.floor(Math.random() * list.length), j = other(list.map((_, q) => q), i);
      const hi = Math.min(i, j), lo = Math.max(i, j);
      const [A, B] = truth ? [list[hi], list[lo]] : [list[lo], list[hi]];
      s = grp === 'voices' ? `The ${A} voice is higher in range than the ${B}.` : `The ${A} has a higher range than the ${B}.`;
      th = `เรียงจากสูงไปต่ำ: ${list.join(' > ')} ดังนั้น ${list[hi]} สูงกว่า ${list[lo]}`; en = `From highest to lowest: ${list.join(' > ')}`;
    } else if (kind === 'technique') {
      const t = pick(['pizzicato', 'con sordino', 'arco']);
      const can = t === 'con sordino' ? !!(x.bow || x.mute) : !!x.bow;
      s = `${art(x.n)[0].toUpperCase() + art(x.n).slice(1)} ${x.n} might be played ${t}.`;
      const truthHere = can; // ข้อความนี้จริงตามเครื่อง
      th = t === 'pizzicato' ? `pizzicato = ดีดสาย ใช้กับเครื่องสายที่ใช้คันชัก (${x.bow ? `${x.n} ทำได้` : `${x.n} ทำไม่ได้`})` : t === 'arco' ? `arco = ใช้คันชัก ใช้กับเครื่องสายที่สี (${x.bow ? 'ทำได้' : `${x.n} ไม่ใช้คันชัก`})` : `con sordino = ใส่ที่ลดเสียง (mute) ใช้กับเครื่องสายและเครื่องทองเหลือง (${can ? `${x.n} ทำได้` : `${x.n} ทำไม่ได้`})`;
      en = `${t} applies to ${t === 'con sordino' ? 'bowed strings and brass' : 'bowed string instruments'}`;
      return { tag: 'Instruments', sub: 'tf', q: `True or false: ${s}`, c: TF(truthHere), ex: { qAlt: `จริงหรือเท็จ: ${s}`, th, en, why: [truthHere ? 'ข้อความนี้ถูกต้อง' : 'ข้อความนี้ไม่ถูกต้อง'], whyEn: [truthHere ? 'The statement is correct' : 'The statement is incorrect'], tip: 'คำสั่งเฉพาะเครื่อง: pizz./arco เครื่องสายสี · con sord. เครื่องสายและทองเหลือง · a 2 / div. ใช้กับผู้เล่นหลายคน', tipEn: 'pizz./arco: bowed strings · con sord.: strings and brass' } };
    } else { // sound production
      const how = { strings: x.plucked ? 'has strings that are plucked' : 'has strings played with a bow', woodwind: x.reed === 'none' ? 'is played by blowing across a hole in the mouthpiece' : `is played with a ${x.reed} reed`, brass: 'is played by vibrating the lips in a mouthpiece', percussion: 'is struck or shaken' }[x.f];
      const wrongHow = other(['has strings played with a bow', 'is played by vibrating the lips in a mouthpiece', 'is struck or shaken', 'is played with a double reed', 'is played with a single reed'], how);
      s = `The ${x.n} ${truth ? how : wrongHow}.`; th = `${x.n} (${x.f}) ${how.replace('has strings that are plucked', 'มีสายที่ใช้ดีด').replace('has strings played with a bow', 'มีสายที่สีด้วยคันชัก').replace('is played by blowing across a hole in the mouthpiece', 'เป่าผ่านรูที่ปากเป่า ไม่มีลิ้น').replace(/is played with a (\w+) reed/, (m, r) => `ใช้ลิ้น${r === 'single' ? 'เดี่ยว' : 'คู่'}`).replace('is played by vibrating the lips in a mouthpiece', 'เกิดเสียงจากริมฝีปากสั่นในกำพวด').replace('is struck or shaken', 'เกิดเสียงจากการตีหรือเขย่า')}`; en = `The ${x.n} ${how}`;
    }
    return { tag: 'Instruments', sub: 'tf', q: `True or false: ${s}`, c: TF(truth), ex: { qAlt: `จริงหรือเท็จ: ${s}`, th: `${th} → ข้อความนี้${truth ? 'ถูกต้อง' : 'ไม่ถูกต้อง'}`, en: `${en} → ${truth ? 'TRUE' : 'FALSE'}`, why: [truth ? 'ข้อความตรงกับข้อเท็จจริง' : 'ข้อความขัดกับข้อเท็จจริงข้างบน'], whyEn: [truth ? 'The statement matches the facts' : 'The statement contradicts the facts above'], tip: 'ท่องเป็นตาราง: ชื่อ · กลุ่ม · กุญแจ · ลิ้น/วิธีเกิดเสียง · ทดเสียงหรือไม่', tipEn: 'Learn a table: name · family · clef · reed or sound production · transposing or not' } };
  };

  /* =========================================================
     ย้ายกุญแจเสียงขึ้นหรือลง major 2nd · minor 3rd · perfect 5th
     ========================================================= */
  const MAJ = ['C', 'G', 'D', 'A', 'E', 'B', 'F♯', 'F', 'B♭', 'E♭', 'A♭', 'D♭', 'G♭'];
  const MIN = ['A', 'E', 'B', 'F♯', 'C♯', 'G♯', 'D♯', 'D', 'G', 'C', 'F', 'B♭', 'E♭'];
  const IVL = [
    { en: 'a major 2nd', th: 'คู่ 2 เมเจอร์', l: 1, s: 2 },
    { en: 'a minor 3rd', th: 'คู่ 3 ไมเนอร์', l: 2, s: 3 },
    { en: 'a perfect 5th', th: 'คู่ 5 เพอร์เฟกต์', l: 4, s: 7 },
  ];
  const parseK = (k) => ({ l: k[0], a: k.includes('♯') ? 1 : k.includes('♭') ? -1 : 0 });
  const nm = (l, a) => l + (a === 1 ? '♯' : a === -1 ? '♭' : a === 2 ? '𝄪' : a === -2 ? '𝄫' : '');
  function move(k, iv, dir) {
    const p = parseK(k), li = LET.indexOf(p.l);
    const nl = LET[(li + dir * iv.l + 70) % 7];
    const target = (PCV[p.l] + p.a + dir * iv.s + 120) % 12;
    let a = target - PCV[nl]; if (a > 6) a -= 12; if (a < -6) a += 12;
    return { name: nm(nl, a), a };
  }
  const steps = (k, iv, dir) => { const li = LET.indexOf(k[0]), out = []; for (let i = 0; i <= iv.l; i++) out.push(LET[(li + dir * i + 70) % 7]); return out.join(' – '); };
  M.GEN.g5KeyTranspose = () => {
    for (let tries = 0; tries < 60; tries++) {
      const minor = Math.random() < 0.4, list = minor ? MIN : MAJ, mode = minor ? 'minor' : 'major';
      const k = pick(list), iv = pick(IVL), dir = Math.random() < 0.5 ? 1 : -1;
      const r = move(k, iv, dir);
      if (Math.abs(r.a) > 1 || !list.includes(r.name)) continue;
      const ans = `${r.name} ${mode}`;
      const pool = [];
      IVL.forEach((v) => [1, -1].forEach((dd) => {
        if (v === iv && dd === dir) return;
        const x = move(k, v, dd);
        if (Math.abs(x.a) <= 1) pool.push({ c: `${x.name} ${mode}`, why: `${x.name} ${mode} ได้จากการย้าย${dd === 1 ? 'ขึ้น' : 'ลง'} ${v.th}`, whyEn: `${x.name} ${mode} would be ${dd === 1 ? 'up' : 'down'} ${v.en}` });
      }));
      const alt = nm(r.name[0], r.a === 0 ? (Math.random() < 0.5 ? 1 : -1) : 0);
      pool.push({ c: `${alt} ${mode}`, why: `ตัวอักษร ${r.name[0]} ถูก แต่เครื่องหมายผิด ต้องนับครึ่งเสียงให้ครบ ${iv.s} ครึ่งเสียง`, whyEn: `Right letter, wrong accidental: count all ${iv.s} semitones` });
      const seen = new Set([ans]);
      const wrong = shuffle(pool).filter((w) => !seen.has(w.c) && seen.add(w.c)).slice(0, 3);
      if (wrong.length < 3) continue;
      const dirTh = dir === 1 ? 'ขึ้น' : 'ลง', dirEn = dir === 1 ? 'up' : 'down';
      return {
        tag: 'Transposition', sub: 'key',
        q: `The key of ${k} ${mode} is transposed ${dirEn} ${iv.en}. What is the new key?`,
        c: [ans, ...wrong.map((w) => w.c)],
        ex: {
          qAlt: `กุญแจเสียง ${k} ${mode} เมื่อย้าย${dirTh} ${iv.th} จะได้กุญแจเสียงใด`,
          th: `ย้ายโทนิก ${k} ${dirTh} ${iv.th}\n1) นับตัวอักษร: ${steps(k, iv, dir)} ได้ตัว ${r.name[0]}\n2) นับครึ่งเสียงให้ครบ ${iv.s} ครึ่งเสียง ได้ ${r.name}\nชนิดของคีย์ไม่เปลี่ยน คีย์ ${mode} ย้ายแล้วยังเป็น ${mode} จึงได้ ${ans}`,
          en: `Move the tonic ${k} ${dirEn} ${iv.en}.\n1) Count letter names: ${steps(k, iv, dir)} → ${r.name[0]}\n2) Count ${iv.s} semitones → ${r.name}\nThe tonality stays the same, so the new key is ${ans}.`,
          why: wrong.map((w) => w.why), whyEn: wrong.map((w) => w.whyEn),
          tip: 'นับตัวอักษรก่อนเสมอ แล้วค่อยนับครึ่งเสียง · major ยังเป็น major และ minor ยังเป็น minor', tipEn: 'Letters first, then semitones · major stays major, minor stays minor',
        },
      };
    }
    return M.GEN.g5KeySig();
  };
})();
