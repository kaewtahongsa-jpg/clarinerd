/* =========================================================
   gen-g14more.js — ตัวสร้างโจทย์รูปแบบข้อสอบออนไลน์ ABRSM Theory Grade 1–4 (เริ่ม 7 ธ.ค. 2569)
   ทำตามรูปแบบคำถามของ Music Theory Sample Paper (Online 2020) ของ ABRSM แต่สุ่มโจทย์ใหม่ทุกครั้ง
   Grade 1: อัตราจังหวะ · เส้นกั้นห้อง · นับค่าโน้ต · เรียงค่าโน้ต · ค่าของตัวหยุด · ชื่อโน้ต (รวม key signature) ·
   โน้ตตัวไหนต่ำกว่า · เลือกกุญแจ · tone/semitone · ขั้นของบันไดเสียง · semitone ในบันไดเสียง · บันไดเสียงเขียนถูกไหม ·
   key signature ที่เขียนถูก · โน้ตที่ต้องเติมเครื่องหมาย · จริง/เท็จเรื่องคีย์ · ขั้นคู่ (ตัวเลข) · หาโน้ตบนของขั้นคู่ ·
   ทรัยแอดโทนิก · ศัพท์อิตาเลียน 24 คำ · เครื่องหมาย 10 อย่าง (รายการตาม Qualification Specification หน้า 18)
   ช่วงโน้ต G1 ตาม Qualification Specification หน้า 16: กุญแจซอล C4–G5 · กุญแจฟา F2–C4 (บันไดเสียง D major ในกุญแจฟาขึ้นถึง D4)
   โจทย์ภาษาอังกฤษ เฉลยสองภาษา (q.ex) · c[0] = คำตอบที่ถูก · ชื่อตัวสร้าง a{เกรด}{หัวข้อ}
   ========================================================= */
(() => {
  const M = Music;
  const { pick, shuffle, parse, pc, pretty, addInterval, midi, dIndex, fromDIndex, letterWalk, LETTERS } = M;
  const reg = (name, fn) => {
    M.GEN[name] = () => {
      for (let i = 0; i < 40; i++) { try { const q = fn(); if (q && !/undefined|NaN/.test(JSON.stringify(q))) return q; } catch (e) { /* สุ่มใหม่ */ } }
      return fn();
    };
  };
  const tag = (g, t) => `G${g} ${t}`;
  const TF = (t) => (t ? ['True', 'False'] : ['False', 'True']);
  const ORD = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th', 5: '5th', 6: '6th', 7: '7th', 8: '8th' };
  const IVL = (n) => (n === 8 ? '8th/8ve' : ORD[n]);
  const SYM = { '#': '♯', b: '♭', n: '♮', '': '' };
  const ACCTH = { '#': 'ชาร์ป', b: 'แฟลต', n: 'เนเชอรัล' };
  const ACCEN = { '#': 'sharp', b: 'flat', n: 'natural' };
  const fr = (x) => ({ 0.25: '¼', 0.5: '½', 0.75: '¾', 1.5: '1½' }[x] || String(x));
  const W = (k, x) => ({ keys: [k], dur: 'w', ...(x || {}) });
  const oct = (k) => +k.slice(-1);
  const natOf = (k) => k[0] + k.slice(-1);                       // 'F#4' → 'F4'
  const withAcc = (k, a) => k[0] + (a || '') + k.slice(-1);     // ('F4', '#') → 'F#4'
  const badAcc = (letter, a) => (a === '#' && 'EB'.includes(letter)) || (a === 'b' && 'CF'.includes(letter)); // E♯ B♯ C♭ F♭ ไม่ใช้ใน G1

  /* ---------------- กุญแจเสียงและบันไดเสียง ---------------- */
  const SH = ['F', 'C', 'G', 'D', 'A', 'E', 'B'], FL = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];
  const KCOUNT = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5, Gb: -6 };
  const sigOf = (major) => { const n = KCOUNT[major], s = {}; if (n > 0) SH.slice(0, n).forEach((l) => { s[l] = '#'; }); if (n < 0) FL.slice(0, -n).forEach((l) => { s[l] = 'b'; }); return s; };
  const sigList = (major) => { const n = KCOUNT[major]; return n > 0 ? SH.slice(0, n).map((l) => l + '♯') : FL.slice(0, -n).map((l) => l + '♭'); };
  const sigTh = (major) => { const l = sigList(major); return l.length ? l.join(' ') : 'ไม่มีชาร์ปหรือแฟลต'; };
  const sigEn = (major) => { const l = sigList(major); return l.length ? l.join(' ') : 'no sharps or flats'; };
  const inKey = (nat, major) => withAcc(nat, sigOf(major)[nat[0]]);
  const KN = (k) => `${pretty(k)} major`;
  const SC = [['P', 1], ['M', 2], ['M', 3], ['P', 4], ['P', 5], ['M', 6], ['M', 7], ['P', 8]];
  const scaleOf = (tonic) => SC.map(([q, n]) => addInterval(tonic, q, n));
  const triadOf = (tonic) => [tonic, addInterval(tonic, 'M', 3), addInterval(tonic, 'P', 5)];
  const K1 = ['C', 'G', 'D', 'F'];
  const TON1 = { treble: { C: 'C4', G: 'G4', D: 'D4', F: 'F4' }, bass: { C: 'C3', G: 'G2', D: 'D3', F: 'F2' } };
  const R1 = { treble: ['C4', 'G5'], bass: ['F2', 'C4'] };
  const nats = (lo, hi) => { const o = []; for (let i = dIndex(lo); i <= dIndex(hi); i++) o.push(fromDIndex(i)); return o; };
  const pool1 = (clef, key) => nats(R1[clef][0], R1[clef][1]).map((n) => inKey(n, key));
  const scaleTxt = (sc) => sc.map((x, i) => `${pc(x)}(${i + 1})`).join(' ');

  /* ---------------- ตำแหน่งบนบรรทัด ---------------- */
  const CL = {
    treble: { bottom: 'E4', ref: 'G4', th: 'กุญแจซอล', en: 'treble clef', refTh: 'เส้นที่ 2 คือ G (เส้นที่ขดของกุญแจพันอยู่)', refEn: 'line 2 is G (the line the clef curls around)', tip: 'กุญแจซอล: เส้น E G B D F · ช่อง F A C E', tipEn: 'Treble clef: lines E G B D F · spaces F A C E' },
    bass: { bottom: 'G2', ref: 'F3', th: 'กุญแจฟา', en: 'bass clef', refTh: 'เส้นที่ 4 คือ F (เส้นที่อยู่ระหว่างจุดสองจุด)', refEn: 'line 4 is F (the line between the two dots)', tip: 'กุญแจฟา: เส้น G B D F A · ช่อง A C E G', tipEn: 'Bass clef: lines G B D F A · spaces A C E G' },
  };
  function posOf(note, clef) {
    const p = dIndex(note) - dIndex(CL[clef].bottom);
    if (p >= 0 && p <= 8) return p % 2 === 0 ? [`เส้นที่ ${p / 2 + 1}`, `line ${p / 2 + 1}`] : [`ช่องที่ ${(p + 1) / 2}`, `space ${(p + 1) / 2}`];
    if (p === -1) return ['ใต้เส้นที่ 1 (ห้อยอยู่ใต้บรรทัด)', 'just below the stave'];
    if (p === 9) return ['เหนือเส้นที่ 5 (วางอยู่บนบรรทัด)', 'just above the stave'];
    if (p === -2) return ['เส้นน้อย 1 เส้นใต้บรรทัด', 'the first ledger line below'];
    if (p === 10) return ['เส้นน้อย 1 เส้นเหนือบรรทัด', 'the first ledger line above'];
    return p < 0 ? ['ใต้บรรทัด (มีเส้นน้อย)', 'below the stave (ledger lines)'] : ['เหนือบรรทัด (มีเส้นน้อย)', 'above the stave (ledger lines)'];
  }

  /* ---------------- ค่าโน้ต ---------------- */
  const VAL = { semibreve: 4, 'dotted minim': 3, minim: 2, 'dotted crotchet': 1.5, crotchet: 1, 'dotted quaver': 0.75, quaver: 0.5, semiquaver: 0.25 };
  const VD = { semibreve: ['w', 0], 'dotted minim': ['h', 1], minim: ['h', 0], 'dotted crotchet': ['q', 1], crotchet: ['q', 0], 'dotted quaver': ['8', 1], quaver: ['8', 0], semiquaver: ['16', 0] };
  const valNote = (name, k) => ({ keys: [k || 'B4'], dur: VD[name][0], ...(VD[name][1] ? { dots: 1 } : {}) });
  const nameOfVal = (v) => Object.keys(VAL).find((k) => Math.abs(VAL[k] - v) < 1e-9);
  const BEATS = { w: 4, h: 2, q: 1, '8': 0.5, '16': 0.25 };
  const dv = (x) => BEATS[x.dur] * (x.dots ? 1.5 : 1);

  /* ---------------- ชิ้นจังหวะ G1 (b = ยาวกี่ crotchet) ----------------
     lv A = บทที่ 1 (crotchet quaver minim) · B = เพิ่ม semiquaver และตัวหยุด · C = เพิ่มโน้ตประจุด */
  const PC = [
    { d: ['q'], b: 1, lv: 'A', th: 'crotchet = 1', en: 'crotchet = 1' },
    { d: ['8', '8'], b: 1, lv: 'A', th: 'quaver 2 ตัว = 1', en: 'two quavers = 1' },
    { d: ['h'], b: 2, lv: 'A', th: 'minim = 2', en: 'minim = 2' },
    { d: ['16', '16', '16', '16'], b: 1, lv: 'B', th: 'semiquaver 4 ตัว = 1', en: 'four semiquavers = 1' },
    { d: ['8', '16', '16'], b: 1, lv: 'B', th: 'quaver กับ semiquaver 2 ตัว = 1', en: 'a quaver and two semiquavers = 1' },
    { d: ['16', '16', '8'], b: 1, lv: 'B', th: 'semiquaver 2 ตัวกับ quaver = 1', en: 'two semiquavers and a quaver = 1' },
    { d: ['qr'], b: 1, lv: 'B', rest: true, th: 'crotchet rest = 1', en: 'crotchet rest = 1' },
    { d: ['8', '8r'], b: 1, lv: 'B', rest: true, th: 'quaver กับ quaver rest = 1', en: 'a quaver and a quaver rest = 1' },
    { d: ['hr'], b: 2, lv: 'B', rest: true, only4: true, th: 'minim rest = 2', en: 'minim rest = 2' },
    { d: ['8.', '16'], b: 1, lv: 'C', th: 'dotted quaver กับ semiquaver = 1', en: 'a dotted quaver and a semiquaver = 1' },
    { d: ['q.', '8'], b: 2, lv: 'C', th: 'dotted crotchet กับ quaver = 2', en: 'a dotted crotchet and a quaver = 2' },
    { d: ['h.'], b: 3, lv: 'C', th: 'dotted minim = 3', en: 'dotted minim = 3' },
  ];
  const LV = { A: ['A'], B: ['A', 'B'], C: ['A', 'B', 'C'] };
  const short = (p) => p.th.split(' = ')[0], shortEn = (p) => p.en.split(' = ')[0];
  function okAt(p, b0, N) {
    if (b0 + p.b > N) return false;
    if (p.b === 1) return true;
    if (N === 2) return b0 === 0 && p.b === 2 && !p.only4;              // 2/4: ของยาว 2 จังหวะ = เต็มห้อง (ตัวหยุดเต็มห้องต้องเป็น semibreve rest จึงไม่ใช้ minim rest)
    if (N === 3) return !p.only4 && (p.b === 3 ? b0 === 0 : b0 <= 1);
    return p.b === 3 ? b0 === 0 : (b0 === 0 || b0 === 2);                 // 4/4: ของยาว 2 จังหวะเริ่มที่จังหวะ 1 หรือ 3 ไม่คร่อมกลางห้อง
  }
  function bar(N, lv, opt) {
    for (let t = 0; t < 80; t++) {
      const out = []; let b = 0, rests = 0;
      while (b < N) {
        const ok = PC.filter((p) => LV[lv].includes(p.lv) && okAt(p, b, N) && !(p.rest && (rests >= 1 || (opt && opt.noRest))));
        if (!ok.length) break;
        const p = pick(ok); out.push(p); b += p.b; if (p.rest) rests++;
      }
      if (b === N && out.length > 1) return out;
    }
    return Array.from({ length: N }, () => PC[0]);
  }
  const mk = (code, key) => {
    const r = code.endsWith('r'), c = r ? code.slice(0, -1) : code, dots = c.endsWith('.') ? 1 : 0, dur = c.replace('.', '');
    return r ? { rest: true, dur, ...(dots ? { dots } : {}) } : { keys: [key], dur, ...(dots ? { dots } : {}) };
  };
  function walker(pool) {
    let i = Math.max(0, Math.min(pool.length - 1, Math.floor(pool.length / 2) + pick([-3, -2, -1, 0, 1, 2])));
    return () => { i = Math.max(0, Math.min(pool.length - 1, i + pick([-2, -1, -1, 0, 1, 1, 2]))); return pool[i]; };
  }
  const notesOf = (pcs, next, key) => { const out = []; pcs.forEach((p) => p.d.forEach((d) => { const x = mk(d, next()); if (!x.rest && key !== 'C') x.accs = ['']; out.push(x); })); return out; };
  const keyOpt = (key) => (key !== 'C' ? { key } : {});
  const strip = (x) => { const y = { ...x }; delete y.txtAbove; return y; };

  /* =========================================================
     1 RHYTHM
     ========================================================= */
  // 1.1 อัตราจังหวะของห้อง
  function timeSigGen(lv) {
    return () => {
      const N = pick([2, 3, 4]), ts = `${N}/4`, clef = pick(['treble', 'bass']), key = pick(['C', 'C', 'G', 'D', 'F']);
      const pcs = bar(N, lv);
      const notes = notesOf(pcs, walker(pool1(clef, key)), key);
      const common = N === 4 && Math.random() < 0.35;
      const lab = (o) => (o === 'C' ? 'C (common time)' : o);
      const opts = common ? ['C', '2/4', '3/4'] : ['2/4', '3/4', '4/4'];
      const ans = common ? 'C' : ts, wrong = opts.filter((o) => o !== ans);
      const base = { clef, ...keyOpt(key), beam: true, groups: ['1/4'], end: 'final', notes };
      const why = wrong.map((w) => [`${w} มีห้องละ ${w[0]} จังหวะ crotchet แต่ห้องนี้รวมได้ ${N} จังหวะ`, `${w} has ${w[0]} crotchet beats in a bar, but this bar adds up to ${N}`]);
      return {
        tag: tag(1, 'Rhythm'), q: 'Choose the correct time signature for this bar.', c: [lab(ans), ...wrong.map(lab)], notation: base,
        ex: {
          qAlt: 'เลือกอัตราจังหวะที่ถูกต้องของห้องนี้',
          th: `ขั้นที่ 1: นับทีละจังหวะ โดยให้ crotchet เป็น 1 จังหวะ: ${pcs.map((p) => p.th).join(' · ')}\nขั้นที่ 2: รวมได้ ${N} จังหวะ crotchet จึงเป็นตัวเลขบน ${N} ตัวเลขล่าง 4 = ${ts}${common ? '\nตัวเลือกไม่มี 4/4 แต่มี C (common time) ซึ่งก็คือ 4/4' : ''}\nคำตอบ: ${lab(ans)}`,
          en: `Step 1: count in crotchet beats: ${pcs.map((p) => p.en).join(' · ')}.\nStep 2: the total is ${N} crotchet beats, so the time signature is ${ts}.${common ? '\nC (common time) means 4/4.' : ''}\nAnswer: ${lab(ans)}`,
          why: why.map((x) => x[0]), whyEn: why.map((x) => x[1]),
          tip: 'ตัวเลขล่าง 4 = นับ crotchet เป็นจังหวะ · ตัวเลขบน = ห้องละกี่จังหวะ · C = 4/4', tipEn: 'Bottom 4 = crotchet beats · top number = beats in a bar · C = 4/4',
          img: [{ cap: `ใส่อัตราจังหวะ ${lab(ans)} แล้ว`, capEn: `With ${lab(ans)} added`, n: { ...base, time: common ? 'C' : ts } }],
        },
      };
    };
  }
  // 1.2 เติมเส้นกั้นห้องที่หายไป 1 เส้น
  function barlineGen(lv) {
    return () => {
      const N = pick([2, 3, 4]), ts = `${N}/4`, clef = pick(['treble', 'bass']), key = pick(['C', 'G', 'D', 'F']);
      const nb = N === 4 ? 2 : pick([2, 3]);
      const bars = Array.from({ length: nb }, () => bar(N, lv));
      const miss = Math.floor(Math.random() * (nb - 1));
      const next = walker(pool1(clef, key));
      const notes = [], start = [];
      bars.forEach((pcs, bi) => {
        if (bi > 0 && bi - 1 !== miss) notes.push({ bar: true });
        start.push(notes.length);
        notesOf(pcs, next, key).forEach((x) => notes.push(x));
      });
      const ans = start[miss + 1];
      const lo = start[miss] + 1, hi = miss + 2 < nb ? start[miss + 2] - 2 : notes.length - 1;
      const cands = []; for (let i = lo; i <= hi; i++) if (i !== ans && !notes[i].bar) cands.push(i);
      const near = cands.slice().sort((a, b) => Math.abs(a - ans) - Math.abs(b - ans));
      const picks = [near.find((i) => i < ans), near.find((i) => i > ans)].filter((x) => x !== undefined);
      near.forEach((i) => { if (picks.length < 2 && !picks.includes(i)) picks.push(i); });
      if (picks.length < 2) throw new Error('few marks');
      const marks = [ans, ...picks.slice(0, 2)].sort((a, b) => a - b), L = ['A', 'B', 'C'];
      const plain = notes.slice();
      marks.forEach((i, k) => { notes[i] = { ...notes[i], txtAbove: L[k] }; });
      const ansL = L[marks.indexOf(ans)], wrongL = L.filter((x) => x !== ansL);
      const sumTo = (i) => { let s = 0; for (let j = start[miss]; j < i; j++) if (!notes[j].bar) s += dv(notes[j]); return s; };
      let s = 0; const run = bars[miss].map((p) => { s += p.b; return [`${short(p)} (${s})`, `${shortEn(p)} (${s})`]; });
      const why = wrongL.map((l) => { const v = sumTo(marks[L.indexOf(l)]); return [`ถ้าวางหน้าโน้ต ${l} ห้องที่ ${miss + 1} จะมี ${fr(v)} จังหวะ ${v < N ? 'ยังไม่ครบ' : 'เกิน'} ${N}`, `Before note ${l}, bar ${miss + 1} would have ${fr(v)} beats instead of ${N}`]; });
      const fixed = plain.slice(); fixed.splice(ans, 0, { bar: true });
      return {
        tag: tag(1, 'Rhythm'),
        q: 'One bar-line is missing from this melody. Where should it go?',
        c: [`just before note ${ansL}`, ...wrongL.map((l) => `just before note ${l}`)],
        notation: { clef, time: ts, ...keyOpt(key), beam: true, groups: ['1/4'], end: 'final', quiz: 'missing-barline', notes },
        ex: {
          qAlt: 'ทำนองนี้ขาดเส้นกั้นห้องไป 1 เส้น ต้องวางไว้หน้าโน้ตที่มีป้ายตัวใด',
          th: `ขั้นที่ 1: อัตราจังหวะ ${ts} แต่ละห้องมี ${N} จังหวะ crotchet\nขั้นที่ 2: เริ่มนับจาก${miss === 0 ? 'ต้นเพลง' : `ต้นห้องที่ ${miss + 1}`} แล้วรวมค่าสะสม: ${run.map((x) => x[0]).join(' → ')}\nขั้นที่ 3: ครบ ${N} จังหวะพอดีก่อนโน้ต ${ansL} เส้นกั้นห้องจึงอยู่หน้าโน้ต ${ansL}\nคำตอบ: just before note ${ansL}`,
          en: `Step 1: ${ts} means ${N} crotchet beats in every bar.\nStep 2: count from ${miss === 0 ? 'the beginning' : `the start of bar ${miss + 1}`}, keeping a running total: ${run.map((x) => x[1]).join(' → ')}.\nStep 3: the bar is full just before note ${ansL}, so the bar-line goes there.\nAnswer: just before note ${ansL}`,
          why: why.map((x) => x[0]), whyEn: why.map((x) => x[1]),
          tip: 'เขียนเลขจังหวะสะสมไว้ใต้โน้ตทีละตัว พอครบห้องก็ขีดเส้น', tipEn: 'Write the running total under the notes and draw the line when the bar is full',
          img: [{ cap: 'เติมเส้นกั้นห้องแล้ว', capEn: 'With the bar-line added', n: { clef, time: ts, ...keyOpt(key), beam: true, groups: ['1/4'], end: 'final', notes: fixed } }],
        },
      };
    };
  }
  // 1.3 นับค่าโน้ต
  const HM = {
    A: [['quaver', 'crotchet'], ['quaver', 'minim'], ['quaver', 'semibreve'], ['crotchet', 'minim'], ['crotchet', 'semibreve'], ['minim', 'semibreve']],
    B: [['semiquaver', 'quaver'], ['semiquaver', 'crotchet'], ['semiquaver', 'minim'], ['quaver', 'minim'], ['quaver', 'semibreve'], ['crotchet', 'semibreve']],
    C: [['quaver', 'dotted minim'], ['crotchet', 'dotted minim'], ['quaver', 'dotted crotchet'], ['semiquaver', 'dotted crotchet'], ['semiquaver', 'dotted quaver'], ['quaver', 'semibreve'], ['crotchet', 'semibreve'], ['semiquaver', 'minim'], ['quaver', 'minim']],
  };
  function howManyGen(lv) {
    return () => {
      const [u, t] = pick(HM[lv]), ans = VAL[t] / VAL[u], img = Math.random() < 0.5;
      const cand = shuffle([...new Set([ans - 1, ans + 1, ans + 2, ans - 2, ans * 2, ans / 2, ans + 3])].filter((x) => x > 0 && Number.isInteger(x) && x !== ans)).slice(0, 3);
      const per = 1 / VAL[u];
      const how = VAL[u] < 1
        ? [`${t} ยาว ${fr(VAL[t])} จังหวะ crotchet และ crotchet 1 จังหวะแบ่งเป็น ${u} ได้ ${per} ตัว จึงได้ ${fr(VAL[t])} × ${per} = ${ans}`, `A ${t} lasts ${fr(VAL[t])} crotchet beats, and each crotchet beat holds ${per} ${u}s: ${fr(VAL[t])} × ${per} = ${ans}`]
        : [`${t} ยาว ${VAL[t]} จังหวะ crotchet ส่วน ${u} ยาว ${VAL[u]} จังหวะ จึงได้ ${VAL[t]} ÷ ${VAL[u]} = ${ans}`, `A ${t} lasts ${VAL[t]} crotchet beats and a ${u} lasts ${VAL[u]}: ${VAL[t]} ÷ ${VAL[u]} = ${ans}`];
      const why = cand.map((w) => { const v = w * VAL[u], nm = nameOfVal(v); return [`${u} ${w} ตัวยาว ${fr(v)} จังหวะ${nm ? ` เท่ากับ ${nm}` : ''} ไม่ใช่ ${t}`, `${w} ${u}s last ${fr(v)} beats${nm ? ` (a ${nm})` : ''}, not a ${t}`]; });
      return {
        tag: tag(1, 'Rhythm'),
        q: img ? `How many ${u}s are there in this note?` : `How many ${u}s are there in a ${t}?`,
        c: [String(ans), ...cand.map(String)],
        ...(img ? { notation: { clef: 'treble', notes: [valNote(t)] } } : {}),
        ex: {
          qAlt: img ? `โน้ตตัวนี้เท่ากับ ${u} กี่ตัว` : `${t} 1 ตัวเท่ากับ ${u} กี่ตัว`,
          th: `${img ? `โน้ตในโจทย์คือ ${t}\n` : ''}${how[0]}\nคำตอบ: ${ans}`,
          en: `${img ? `The note is a ${t}.\n` : ''}${how[1]}.\nAnswer: ${ans}`,
          why: why.map((x) => x[0]), whyEn: why.map((x) => x[1]),
          tip: 'semibreve 4 · minim 2 · crotchet 1 · quaver ½ · semiquaver ¼ · จุดเพิ่มครึ่งหนึ่งของค่าเดิม', tipEn: 'semibreve 4 · minim 2 · crotchet 1 · quaver ½ · semiquaver ¼ · a dot adds half the value',
          img: [{ cap: `${t} หนึ่งตัว = ${u} ${ans} ตัว`, capEn: `One ${t} = ${ans} ${u}s`, n: { multi: [{ label: '1', n: { clef: 'treble', notes: [valNote(t)] } }, { label: String(ans), n: { clef: 'treble', beam: true, groups: ['1/4'], notes: Array.from({ length: ans }, () => valNote(u)) } }] } }],
        },
      };
    };
  }
  // ค่าของตัวหยุด
  const RV = [['semibreve', 'w', 4], ['minim', 'h', 2], ['crotchet', 'q', 1], ['quaver', '8', 0.5], ['semiquaver', '16', 0.25]];
  function restValueGen() {
    return () => {
      const [nm, d, b] = pick(RV), asBeats = Math.random() < 0.5;
      const others = shuffle(RV.filter((r) => r[0] !== nm)).slice(0, 3);
      const c = asBeats ? [fr(b), ...others.map((r) => fr(r[2]))] : [nm, ...others.map((r) => r[0])];
      const why = others.map((r) => (asBeats ? [`${fr(r[2])} จังหวะคือ ${r[0]} rest`, `${fr(r[2])} beats is a ${r[0]} rest`] : [`${r[0]} ยาว ${fr(r[2])} จังหวะ ไม่เท่ากับตัวหยุดตัวนี้`, `a ${r[0]} lasts ${fr(r[2])} beats`]));
      return {
        tag: tag(1, 'Rhythm'),
        q: asBeats ? 'How many crotchet beats is this rest worth?' : 'This rest has the same value as which note?',
        c, notation: { clef: 'treble', notes: [{ rest: true, dur: d }] },
        ex: {
          qAlt: asBeats ? 'ตัวหยุดนี้ยาวกี่จังหวะ crotchet' : 'ตัวหยุดนี้ยาวเท่ากับโน้ตอะไร',
          th: `ตัวหยุดนี้คือ ${nm} rest ยาวเท่ากับ ${nm} คือ ${fr(b)} จังหวะ crotchet${nm === 'semibreve' ? '\nสังเกต: semibreve rest ห้อยอยู่ใต้เส้นที่ 4 ส่วน minim rest วางอยู่บนเส้นที่ 3' : nm === 'minim' ? '\nสังเกต: minim rest วางอยู่บนเส้นที่ 3 ส่วน semibreve rest ห้อยใต้เส้นที่ 4' : ''}\nคำตอบ: ${asBeats ? fr(b) : nm}`,
          en: `This is a ${nm} rest, worth the same as a ${nm}: ${fr(b)} crotchet beats.\nAnswer: ${asBeats ? fr(b) : nm}`,
          why: why.map((x) => x[0]), whyEn: why.map((x) => x[1]),
          tip: 'semibreve rest ห้อย (หนักกว่า จึงห้อยลง) · minim rest วาง', tipEn: 'The semibreve rest hangs; the minim rest sits',
        },
      };
    };
  }
  // 1.6 เรียงค่าโน้ต
  function orderGen() {
    return () => {
      const names = shuffle(Object.keys(VAL)).slice(0, 4), asc = Math.random() < 0.7;
      const right = names.slice().sort((a, b) => (VAL[a] - VAL[b]) * (asc ? 1 : -1));
      const sw = shuffle([0, 1, 2]).slice(0, 2).map((i) => { const a = right.slice(); [a[i], a[i + 1]] = [a[i + 1], a[i]]; return { a, i }; });
      const opts = shuffle([{ a: right, i: -1 }, ...sw]), L = ['A', 'B', 'C'], ci = opts.findIndex((o) => o.i === -1);
      const why = opts.map((o, k) => ({ o, k })).filter((x) => x.k !== ci).map(({ o, k }) => { const x = o.a[o.i], y = o.a[o.i + 1]; return [`${L[k]}: ${x} (${fr(VAL[x])}) มาก่อน ${y} (${fr(VAL[y])}) ทั้งที่${asc ? 'ยาวกว่า' : 'สั้นกว่า'}`, `${L[k]}: the ${x} (${fr(VAL[x])}) comes before the ${y} (${fr(VAL[y])}) but is ${asc ? 'longer' : 'shorter'}`]; });
      return {
        tag: tag(1, 'Rhythm'),
        q: `Which line shows the four notes in order from the ${asc ? 'shortest' : 'longest'} value to the ${asc ? 'longest' : 'shortest'}?`,
        c: [L[ci], ...L.filter((_, k) => k !== ci)],
        notation: { multi: opts.map((o, k) => ({ label: L[k], n: { clef: 'treble', notes: o.a.map((nm) => valNote(nm)) } })) },
        ex: {
          qAlt: `บรรทัดใดเรียงโน้ต 4 ตัวจากค่า${asc ? 'สั้นไปยาว' : 'ยาวไปสั้น'}ถูกต้อง`,
          th: `ค่าของแต่ละตัว (นับเป็นจังหวะ crotchet): ${right.map((nm) => `${nm} ${fr(VAL[nm])}`).join(' · ')}\nเรียงจาก${asc ? 'สั้นไปยาว' : 'ยาวไปสั้น'}ได้ ${right.join(' → ')} ตรงกับบรรทัด ${L[ci]}`,
          en: `Values in crotchet beats: ${right.map((nm) => `${nm} ${fr(VAL[nm])}`).join(' · ')}.\n${asc ? 'Shortest to longest' : 'Longest to shortest'}: ${right.join(' → ')} = line ${L[ci]}.`,
          why: why.map((x) => x[0]), whyEn: why.map((x) => x[1]),
          tip: 'จุดหลังโน้ตเพิ่มค่าครึ่งหนึ่ง: dotted minim (3) ยาวกว่า minim (2) แต่สั้นกว่า semibreve (4)', tipEn: 'A dot adds half: a dotted minim (3) is longer than a minim (2) but shorter than a semibreve (4)',
        },
      };
    };
  }

  /* =========================================================
     2 PITCH
     ========================================================= */
  // 2.1 ชื่อโน้ต
  function noteGen1(withAccs) {
    return () => {
      const clef = pick(['treble', 'bass']), C = CL[clef];
      const nat = pick(nats(R1[clef][0], R1[clef][1]));
      let kind = withAccs ? pick(['nat', 'acc', 'acc', 'key', 'key']) : 'nat', key = null, note = nat, acc = '';
      if (kind === 'acc') { acc = pick(['#', 'b']); if (badAcc(nat[0], acc)) acc = acc === '#' ? 'b' : '#'; note = withAcc(nat, acc); }
      if (kind === 'key') { const ks = ['G', 'D', 'F'].filter((k) => sigOf(k)[nat[0]]); if (!ks.length) kind = 'nat'; else { key = pick(ks); acc = sigOf(key)[nat[0]]; note = withAcc(nat, acc); } }
      const name = pc(note), L = nat[0], li = LETTERS.indexOf(L), s = SYM[acc];
      const otherL = clef === 'treble' ? LETTERS[(li + 2) % 7] : LETTERS[(li + 5) % 7];
      const cands = [];
      if (kind === 'key') cands.push([L, [`${L}: ลืมดู key signature ซึ่งมี ${L}${s} อยู่แล้ว`, `${L}: the key signature already has ${L}${s}`]]);
      if (kind === 'acc') cands.push([L, [`${L}: ลืมเครื่องหมาย${ACCTH[acc]}หน้าโน้ต`, `${L}: the ${ACCEN[acc]} in front of the note was missed`]]);
      const rest = [
        [otherL + s, [`${otherL}${s}: เป็นชื่อของตำแหน่งนี้ใน${clef === 'treble' ? 'กุญแจฟา' : 'กุญแจซอล'} ไม่ใช่${C.th}`, `${otherL}${s} is this position in the ${clef === 'treble' ? 'bass' : 'treble'} clef`]],
        [LETTERS[(li + 1) % 7] + s, [`${LETTERS[(li + 1) % 7]}${s}: สูงกว่าตำแหน่งนี้ 1 ขั้น`, `${LETTERS[(li + 1) % 7]}${s} is one step higher`]],
        [LETTERS[(li + 6) % 7] + s, [`${LETTERS[(li + 6) % 7]}${s}: ต่ำกว่าตำแหน่งนี้ 1 ขั้น`, `${LETTERS[(li + 6) % 7]}${s} is one step lower`]],
      ];
      if (kind === 'acc') rest.push([L + SYM[acc === '#' ? 'b' : '#'], [`${L}${SYM[acc === '#' ? 'b' : '#']}: เครื่องหมายผิด หน้าโน้ตเป็น${ACCTH[acc]} (${s})`, `wrong accidental: the note has a ${ACCEN[acc]}`]]);
      const all = [...cands, ...shuffle(rest)], wrong = [];
      all.forEach((c) => { if (c[0] !== name && wrong.length < 3 && !wrong.some((w) => w[0] === c[0])) wrong.push(c); });
      const walk = letterWalk(C.ref, nat).map((x) => x[0]), [pTh, pEn] = posOf(nat, clef);
      return {
        tag: tag(1, 'Pitch'), q: 'Choose the correct name of this note.', c: [name, ...wrong.map((w) => w[0])],
        notation: { clef, ...(key ? { key } : {}), notes: [W(note, key ? { accs: [''] } : {})] },
        ex: {
          qAlt: 'เลือกชื่อที่ถูกต้องของโน้ตตัวนี้',
          th: `ขั้นที่ 1: ${C.th} ${C.refTh}\nขั้นที่ 2: โน้ตอยู่ที่${pTh} ไล่ชื่อจาก ${C.ref[0]}: ${walk.join(' → ')}${kind === 'acc' ? `\nขั้นที่ 3: หน้าโน้ตมี${ACCTH[acc]} (${s}) จึงเป็น ${name}` : ''}${kind === 'key' ? `\nขั้นที่ 3: key signature มี ${L}${s} โน้ต ${L} ทุกตัวในเพลงจึงเป็น ${name} แม้ไม่มีเครื่องหมายหน้าโน้ต` : ''}\nคำตอบ: ${name}`,
          en: `Step 1: ${C.en}: ${C.refEn}.\nStep 2: the note is on ${pEn}; count from ${C.ref[0]}: ${walk.join(' → ')}.${kind === 'acc' ? `\nStep 3: it has a ${ACCEN[acc]} (${s}), so it is ${name}.` : ''}${kind === 'key' ? `\nStep 3: the key signature has ${L}${s}, so every ${L} is ${name} even without an accidental.` : ''}\nAnswer: ${name}`,
          why: wrong.map((w) => w[1][0]), whyEn: wrong.map((w) => w[1][1]),
          tip: C.tip, tipEn: C.tipEn,
          ...(nat !== C.ref ? { img: [{ cap: `โน้ตอ้างอิง ${C.ref[0]} (ซ้าย) กับโน้ตในโจทย์ (ขวา)`, capEn: `Reference note ${C.ref[0]} (left) and the note (right)`, n: { clef, notes: [W(C.ref), W(note)] } }] } : {}),
        },
      };
    };
  }
  // 2.2 โน้ตตัวไหนต่ำกว่า (ตำแหน่งเดียวกัน ต่างกันที่เครื่องหมาย)
  function lowerGen() {
    return () => {
      const clef = pick(['treble', 'bass']), nat = pick(nats(R1[clef][0], R1[clef][1]).slice(1, -1)), L = nat[0];
      const opts = [['n', '#'], ['n', 'b'], ['#', 'n'], ['b', 'n']].filter(([a, b]) => !badAcc(L, a) && !badAcc(L, b));
      const [a1, a2] = pick(opts);
      const k1 = withAcc(nat, a1 === 'n' ? '' : a1), k2 = withAcc(nat, a2 === 'n' ? '' : a2);
      const n1 = L + SYM[a1], n2 = L + SYM[a2], firstLower = midi(k1) < midi(k2);
      const low = firstLower ? n1 : n2, high = firstLower ? n2 : n1;
      return {
        tag: tag(1, 'Pitch'), q: 'Which is the lower note?',
        c: firstLower ? ['the first note', 'the second note'] : ['the second note', 'the first note'],
        notation: { clef, courtesy: true, notes: [W(k1, { accs: [a1] }), W(k2, { accs: [a2] })] },
        ex: {
          qAlt: 'โน้ตตัวไหนต่ำกว่า',
          th: `ทั้งสองตัวอยู่ตำแหน่งเดียวกัน (${L}) ต่างกันที่เครื่องหมาย: ตัวแรกคือ ${n1} ตัวที่สองคือ ${n2}\n♯ ยกเสียงขึ้นครึ่งเสียง ♭ ลดเสียงลงครึ่งเสียง ♮ คือเสียงปกติ\n${low} จึงต่ำกว่า ${high} ครึ่งเสียง (semitone) คำตอบคือ${firstLower ? 'ตัวแรก' : 'ตัวที่สอง'}`,
          en: `Both notes are on the same line or space (${L}); the first is ${n1}, the second ${n2}.\nA sharp raises a note by a semitone, a flat lowers it, a natural cancels.\n${low} is a semitone lower than ${high}, so the answer is the ${firstLower ? 'first' : 'second'} note.`,
          why: [`${high} สูงกว่า ${low} ครึ่งเสียง`], whyEn: [`${high} is a semitone higher than ${low}`],
          tip: '♭ = ลง · ♯ = ขึ้น · ♮ = กลับเป็นปกติ', tipEn: 'Flat = down · sharp = up · natural = back to normal',
        },
      };
    };
  }
  // 2.3 เลือกกุญแจให้ได้โน้ตตามชื่อ (โน้ตบนบรรทัดที่ยังไม่มีกุญแจ)
  function clefForGen(withAccs) {
    return () => {
      const pos = pick(nats('D4', 'G5')), bassNat = fromDIndex(dIndex(pos) - 12), ans = pick(['treble', 'bass']), other = ans === 'treble' ? 'bass' : 'treble';
      const letter = ans === 'treble' ? pos[0] : bassNat[0];
      let acc = withAccs && Math.random() < 0.3 ? pick(['#', 'b']) : '';
      if (acc && badAcc(letter, acc)) acc = '';
      const s = SYM[acc], named = letter + s, tName = pos[0] + s, bName = bassNat[0] + s;
      const [pTh, pEn] = posOf(pos, 'treble');
      return {
        tag: tag(1, 'Pitch'), q: `Which clef is needed to make this note ${named}?`, c: [`${ans} clef`, `${other} clef`],
        notation: { clef: 'none', notes: [W(withAcc(pos, acc))] },
        ex: {
          qAlt: `ต้องใส่กุญแจอะไรโน้ตตัวนี้จึงจะเป็น ${named}`,
          th: `โน้ตอยู่ที่${pTh}\nถ้าใส่กุญแจซอล ตำแหน่งนี้คือ ${tName} · ถ้าใส่กุญแจฟา ตำแหน่งนี้คือ ${bName}\nโจทย์ต้องการ ${named} จึงต้องใช้${ans === 'treble' ? 'กุญแจซอล' : 'กุญแจฟา'}`,
          en: `The note is on ${pEn}.\nWith a treble clef this position is ${tName}; with a bass clef it is ${bName}.\nWe want ${named}, so we need the ${ans} clef.`,
          why: [`ถ้าใส่${other === 'treble' ? 'กุญแจซอล' : 'กุญแจฟา'} โน้ตจะเป็น ${other === 'treble' ? tName : bName}`], whyEn: [`With a ${other} clef the note would be ${other === 'treble' ? tName : bName}`],
          tip: 'ตำแหน่งเดียวกัน ชื่อในกุญแจฟาสูงกว่ากุญแจซอล 2 ตัวอักษร เช่น เส้นที่ 1: กุญแจซอล E · กุญแจฟา G', tipEn: 'On the same line or space the bass-clef name is two letters higher: line 1 is E (treble) and G (bass)',
          img: [{ cap: `กุญแจซอล = ${tName} · กุญแจฟา = ${bName}`, capEn: `Treble clef = ${tName} · bass clef = ${bName}`, n: { multi: [{ label: tName, n: { clef: 'treble', notes: [W(withAcc(pos, acc))] } }, { label: bName, n: { clef: 'bass', notes: [W(withAcc(bassNat, acc))] } }] } }],
        },
      };
    };
  }
  // tone หรือ semitone
  const TSP = [['E4', 'F4', 1], ['B4', 'C5', 1], ['F#4', 'G4', 1], ['C#5', 'D5', 1], ['A4', 'Bb4', 1], ['F4', 'F#4', 1], ['C5', 'C#5', 1], ['Bb4', 'B4', 1], ['E5', 'F5', 1], ['G4', 'G#4', 1], ['D4', 'Eb4', 1],
    ['C4', 'D4', 2], ['D4', 'E4', 2], ['F4', 'G4', 2], ['G4', 'A4', 2], ['A4', 'B4', 2], ['Bb4', 'C5', 2], ['E4', 'F#4', 2], ['C5', 'D5', 2], ['F#4', 'G#4', 2], ['Eb4', 'F4', 2], ['B4', 'C#5', 2], ['D5', 'E5', 2]];
  const CHR = ['C', 'C♯/D♭', 'D', 'D♯/E♭', 'E', 'F', 'F♯/G♭', 'G', 'G♯/A♭', 'A', 'A♯/B♭', 'B'];
  function toneSemiGen() {
    return () => {
      let [a, b, st] = pick(TSP);
      const down = (k) => k.slice(0, -1) + (oct(k) - 1);
      const clef = Math.random() < 0.45 && midi(down(a)) >= midi('F2') && midi(down(b)) <= midi('C4') ? 'bass' : 'treble';
      if (clef === 'bass') { a = down(a); b = down(b); }
      const rev = Math.random() < 0.3, first = rev ? b : a, second = rev ? a : b;
      const lo = midi(a) < midi(b) ? a : b, mid = CHR[(midi(lo) + 1) % 12];
      const semi = st === 1;
      // ตัวที่สองอยู่ตำแหน่งเดียวกับตัวแรก (เช่น F♯ แล้ว F) ต้องเขียนเนเชอรัลให้เห็น ไม่งั้นจะถูกอ่านเป็น F♯ ตามตัวแรก
      const sameSpot = natOf(first) === natOf(second), a2 = parse(second).acc;
      const n2 = sameSpot ? W(second, { accs: [a2 || 'n'] }) : W(second);
      return {
        tag: tag(1, 'Pitch'), q: 'Is the distance between these two notes a tone or a semitone?', c: semi ? ['semitone', 'tone'] : ['tone', 'semitone'],
        notation: { clef, notes: [W(first), n2] },
        ex: {
          qAlt: 'ระยะห่างของโน้ตสองตัวนี้เป็น tone หรือ semitone',
          th: semi ? `${pc(a)} กับ ${pc(b)} อยู่ติดกันบนคีย์บอร์ด ไม่มีคีย์อื่นคั่น = semitone (ครึ่งเสียง)` : `ระหว่าง ${pc(a)} กับ ${pc(b)} มีคีย์ ${mid} คั่นอยู่ 1 คีย์ จึงห่างกัน 2 semitones = tone (เต็มเสียง)`,
          en: semi ? `${pc(a)} and ${pc(b)} are next-door keys on the keyboard with nothing in between: a semitone.` : `There is one key (${mid}) between ${pc(a)} and ${pc(b)}, so they are 2 semitones apart: a tone.`,
          why: [semi ? 'tone ต้องห่าง 2 semitones คือมีคีย์คั่น 1 คีย์' : `semitone คือคีย์ที่ติดกันทันที แต่ตรงนี้มี ${mid} คั่นอยู่`], whyEn: [semi ? 'A tone needs one key in between (2 semitones)' : `A semitone has no key in between, but ${mid} lies between these notes`],
          tip: 'E–F และ B–C เป็น semitone ทั้งที่เป็นคีย์ขาวทั้งคู่ เพราะไม่มีคีย์ดำคั่น', tipEn: 'E–F and B–C are semitones even though both are white keys: there is no black key between them',
        },
      };
    };
  }

  /* =========================================================
     3 KEYS AND SCALES
     ========================================================= */
  // ขั้นของบันไดเสียง (จริง/เท็จ หรือ เลือกตัวเลข)
  function degreeGen() {
    return () => {
      const key = pick(K1), clef = pick(['treble', 'bass']), sc = scaleOf(TON1[clef][key]);
      const d = 1 + Math.floor(Math.random() * 7), real = sc[d - 1];
      if (Math.random() < 0.65) {
        let shown = real, stated = d, truth = true, reason = '';
        const r = Math.random();
        if (r < 0.42) truth = true;
        else if (r < 0.66 && parse(real).acc) { truth = false; shown = natOf(real); reason = 'acc'; }
        else { truth = false; reason = 'deg'; stated = pick([d - 2, d - 1, d + 1, d + 2].filter((x) => x >= 1 && x <= 8 && x !== d && !(d === 1 && x === 8))); }
        const a = parse(real).acc;
        const th = truth ? `บันไดเสียง ${KN(key)}: ${scaleTxt(sc)}\n${pc(real)} คือขั้นที่ ${d} จริง ข้อความนี้ถูก`
          : reason === 'acc' ? `บันไดเสียง ${KN(key)}: ${scaleTxt(sc)}\nขั้นที่ ${d} คือ ${pc(real)} แต่โน้ตในโจทย์คือ ${shown[0]} ไม่มี${ACCTH[a]} จึงไม่ใช่ขั้นที่ ${d} ข้อความนี้ผิด`
            : `บันไดเสียง ${KN(key)}: ${scaleTxt(sc)}\nโน้ตในโจทย์คือ ${pc(real)} ซึ่งเป็นขั้นที่ ${d} ไม่ใช่ขั้นที่ ${stated} ข้อความนี้ผิด`;
        const en = truth ? `${KN(key)}: ${scaleTxt(sc)}.\n${pc(real)} is degree ${d}, so the statement is true.`
          : reason === 'acc' ? `${KN(key)}: ${scaleTxt(sc)}.\nDegree ${d} is ${pc(real)}, but the note shown is ${shown[0]} without a ${ACCEN[a]}, so the statement is false.`
            : `${KN(key)}: ${scaleTxt(sc)}.\nThe note is ${pc(real)}, which is degree ${d}, not degree ${stated}. False.`;
        return {
          tag: tag(1, 'Keys & scales'), q: `This is the ${ORD[stated]} degree of the scale of ${KN(key)}. True or false?`, c: TF(truth),
          notation: { clef, notes: [W(shown)] },
          ex: {
            qAlt: `โน้ตตัวนี้คือขั้นที่ ${stated} ของบันไดเสียง ${KN(key)} จริงหรือเท็จ`, th, en,
            why: [truth ? 'ข้อความถูกต้อง โน้ตตรงกับขั้นนั้นพอดี' : reason === 'acc' ? `ขาดเครื่องหมาย${ACCTH[a]} โน้ตจึงไม่อยู่ในบันไดเสียงนี้` : `โน้ตตัวนี้เป็นขั้นที่ ${d}`],
            whyEn: [truth ? 'The statement is correct' : reason === 'acc' ? `Without the ${ACCEN[a]} the note is not in this scale` : `This note is degree ${d}`],
            tip: 'เขียนบันไดเสียงลงกระดาษทด ใส่เลข 1–8 ใต้โน้ตทุกตัว แล้วค่อยเทียบ', tipEn: 'Write the scale on rough paper and number it 1–8 before checking',
          },
        };
      }
      const pool = [d - 2, d - 1, d + 1, d + 2, d + 3, d - 3].filter((x) => x >= 1 && x <= 8 && x !== d && !(d === 1 && x === 8));
      const wrong = shuffle(pool).slice(0, 3);
      return {
        tag: tag(1, 'Keys & scales'), q: `Which degree of the scale of ${KN(key)} is this note?`, c: [ORD[d], ...wrong.map((x) => ORD[x])],
        notation: { clef, notes: [W(real)] },
        ex: {
          qAlt: `โน้ตตัวนี้คือขั้นที่เท่าไรของบันไดเสียง ${KN(key)}`,
          th: `บันไดเสียง ${KN(key)}: ${scaleTxt(sc)}\nโน้ตในโจทย์คือ ${pc(real)} = ขั้นที่ ${d}`,
          en: `${KN(key)}: ${scaleTxt(sc)}.\nThe note is ${pc(real)} = degree ${d}.`,
          why: wrong.map((x) => [`ขั้นที่ ${x} คือ ${pc(sc[x - 1])}`, `Degree ${x} is ${pc(sc[x - 1])}`][0]),
          whyEn: wrong.map((x) => `Degree ${x} is ${pc(sc[x - 1])}`),
          tip: 'โทนิกคือขั้นที่ 1 และขั้นที่ 8 (ชื่อเดียวกัน สูงขึ้น 1 octave)', tipEn: 'The tonic is degree 1 and degree 8 (the same letter an octave higher)',
        },
      };
    };
  }
  // 3.4 semitone ในบันไดเสียง
  function scaleSemiGen() {
    return () => {
      const key = pick(K1), clef = pick(['treble', 'bass']), sc = scaleOf(TON1[clef][key]);
      const ci = pick([2, 6]), tones = shuffle([0, 1, 3, 4, 5]).slice(0, 3);
      const pn = (i) => `${pc(sc[i])} – ${pc(sc[i + 1])}`;
      return {
        tag: tag(1, 'Keys & scales'), q: `Which pair of notes in this scale of ${KN(key)} is a semitone apart?`, c: [pn(ci), ...tones.map(pn)],
        notation: { clef, notes: sc.map((k) => W(k)) },
        ex: {
          qAlt: `โน้ตคู่ใดในบันไดเสียง ${KN(key)} นี้ห่างกัน semitone`,
          th: `บันไดเสียงเมเจอร์ทุกบันไดเรียงเป็น tone tone semitone tone tone tone semitone\nsemitone อยู่ระหว่างขั้นที่ 3–4 และ 7–8 เสมอ ใน ${KN(key)} คือ ${pn(2)} และ ${pn(6)}\nคำตอบ: ${pn(ci)}`,
          en: `Every major scale goes tone tone semitone tone tone tone semitone.\nThe semitones are always between degrees 3–4 and 7–8: in ${KN(key)} they are ${pn(2)} and ${pn(6)}.\nAnswer: ${pn(ci)}`,
          why: tones.map((i) => `${pn(i)} คือขั้นที่ ${i + 1}–${i + 2} ห่างกัน tone`), whyEn: tones.map((i) => `${pn(i)} (degrees ${i + 1}–${i + 2}) is a tone`),
          tip: 'จำสูตร T T S T T T S · semitone อยู่ที่ 3–4 และ 7–8', tipEn: 'T T S T T T S · semitones at 3–4 and 7–8',
        },
      };
    };
  }
  // 3.6–3.8 บันไดเสียงเขียนถูกไหม
  const EXTRA = [['F', '#'], ['C', '#'], ['B', 'b'], ['G', '#'], ['E', 'b']];
  function scaleErrors(key, sc) {
    const sig = sigOf(key), out = [];
    sc.forEach((x, i) => {
      const a = parse(x).acc;
      if (a) out.push({ i, a: natOf(x), th: `${pc(x)} ขาดเครื่องหมาย${ACCTH[a]} (เขียนเป็น ${x[0]})`, en: `${pc(x)} has lost its ${ACCEN[a]} (written as ${x[0]})` });
      else if (i > 0 && i < 7) EXTRA.forEach(([l, ac]) => { if (x[0] === l && sig[l] !== ac) out.push({ i, a: withAcc(x, ac), th: `${pc(withAcc(x, ac))} มี${ACCTH[ac]}เกินมา (ใน ${KN(key)} ต้องเป็น ${x[0]} ธรรมดา)`, en: `${pc(withAcc(x, ac))} has an extra ${ACCEN[ac]} (${KN(key)} has plain ${x[0]})` }); });
    });
    return out;
  }
  function scaleCheckGen() {
    return () => {
      const key = pick(K1), clef = pick(['treble', 'bass']), sc = scaleOf(TON1[clef][key]), mode = pick(['pick', 'tf', 'tf', 'two']);
      const errs = scaleErrors(key, sc), asc = Math.random() < 0.5, dir = asc ? 'ascending' : 'descending', dirTh = asc ? 'ขาขึ้น' : 'ขาลง';
      const show = (arr) => (asc ? arr : arr.slice().reverse());
      const apply = (list) => { const a = sc.slice(); list.forEach((e) => { a[e.i] = e.a; }); return a; };
      const correctTxt = show(sc).map(pc).join(' ');
      if (mode === 'pick') {
        const e1 = pick(errs), e2 = pick(errs.filter((e) => e.i !== e1.i)) || null;
        const vers = [{ a: show(sc), ok: true }, { a: show(apply([e1])), th: e1.th, en: e1.en }];
        if (e2 && Math.random() < 0.6) vers.push({ a: show(apply([e2])), th: e2.th, en: e2.en });
        else vers.push({ a: asc ? sc.slice().reverse() : sc.slice(), th: `เรียง${asc ? 'ลง' : 'ขึ้น'} แต่โจทย์ถามบันไดเสียง${dirTh}`, en: `it runs ${asc ? 'down' : 'up'}, but the question asks for ${dir}` });
        const order = shuffle(vers), L = ['A', 'B', 'C'], ci = order.findIndex((v) => v.ok);
        const wrongIdx = [0, 1, 2].filter((k) => k !== ci);
        return {
          tag: tag(1, 'Keys & scales'), q: `Which is the correctly written scale of ${KN(key)}, ${dir}?`, c: [L[ci], ...wrongIdx.map((k) => L[k])],
          notation: { multi: order.map((v, k) => ({ label: L[k], n: { clef, notes: v.a.map((x) => W(x)) } })) },
          ex: {
            qAlt: `บรรทัดใดเขียนบันไดเสียง ${KN(key)} ${dirTh} ได้ถูกต้อง`,
            th: `${KN(key)} มี ${sigTh(key)}\nบันไดเสียง${dirTh}ที่ถูกคือ ${correctTxt} = บรรทัด ${L[ci]}`,
            en: `${KN(key)} has ${sigEn(key)}.\nThe correct ${dir} scale is ${correctTxt} = line ${L[ci]}.`,
            why: wrongIdx.map((k) => `${L[k]}: ${order[k].th}`), whyEn: wrongIdx.map((k) => `${L[k]}: ${order[k].en}`),
            tip: 'ตรวจ 3 อย่าง: เริ่มและจบที่โทนิก · เรียงตามทิศที่ถาม · เครื่องหมายตรงกับคีย์', tipEn: 'Check three things: starts and ends on the tonic, goes the right way, accidentals match the key',
          },
        };
      }
      if (mode === 'tf') {
        const truth = Math.random() < 0.5;
        let arr = show(sc), why = 'ข้อความถูกต้อง', whyEn = 'The statement is correct', th, en;
        if (truth) { th = `${KN(key)} มี ${sigTh(key)}\nบันไดเสียง${dirTh}: ${correctTxt} ตรงกับในโจทย์ทุกตัว ข้อความนี้ถูก`; en = `${KN(key)} has ${sigEn(key)}.\n${dir}: ${correctTxt}, exactly as shown. True.`; }
        else if (Math.random() < 0.75) { const e = pick(errs); arr = show(apply([e])); why = e.th; whyEn = e.en; th = `${KN(key)} มี ${sigTh(key)} บันไดเสียง${dirTh}ที่ถูกคือ ${correctTxt}\nแต่ในโจทย์ ${e.th} ข้อความนี้ผิด`; en = `${KN(key)} has ${sigEn(key)}; the ${dir} scale is ${correctTxt}.\nHere ${e.en}. False.`; }
        else { arr = asc ? sc.slice().reverse() : sc.slice(); why = `โน้ตถูกแต่เรียง${asc ? 'ลง' : 'ขึ้น'}`; whyEn = `the notes are right but run ${asc ? 'down' : 'up'}`; th = `โน้ตทุกตัวถูกต้อง แต่เรียง${asc ? 'ลง' : 'ขึ้น'} ขณะที่ข้อความบอกว่าเป็นบันไดเสียง${dirTh} ข้อความนี้ผิด`; en = `The notes are correct but they run ${asc ? 'down' : 'up'}, not ${dir}. False.`; }
        return {
          tag: tag(1, 'Keys & scales'), q: `This is the scale of ${KN(key)}, ${dir}. True or false?`, c: TF(truth),
          notation: { clef, notes: arr.map((x) => W(x)) },
          ex: { qAlt: `นี่คือบันไดเสียง ${KN(key)} ${dirTh} จริงหรือเท็จ`, th, en, why: [truth ? 'ข้อความถูกต้อง' : why], whyEn: [truth ? 'The statement is correct' : whyEn], tip: 'ไล่ดูทีละตัวจากซ้ายไปขวา เทียบกับบันไดเสียงที่เขียนเองในกระดาษทด', tipEn: 'Check note by note against the scale you write on rough paper' },
        };
      }
      // two: หาโน้ตที่ผิด 2 ตัว
      const pos = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 2).sort((a, b) => a - b);
      const es = pos.map((i) => pick(errs.filter((e) => e.i === i)) || null);
      if (es.some((e) => !e)) throw new Error('no error at pos');
      const arr = show(apply(es));
      const numOf = (i) => (asc ? i + 1 : 8 - i);                 // ลำดับโน้ตจากซ้ายตามที่แสดง
      const ansPair = es.map((e) => numOf(e.i)).sort((a, b) => a - b), pairTxt = (p) => `notes ${p[0]} and ${p[1]}`;
      const allPairs = []; for (let a = 2; a <= 7; a++) for (let b = a + 1; b <= 7; b++) allPairs.push([a, b]);
      const wrongPairs = shuffle(allPairs.filter((p) => !(p[0] === ansPair[0] && p[1] === ansPair[1]))).slice(0, 3);
      const fix = es.map((e) => `โน้ตที่ ${numOf(e.i)} ควรเป็น ${pc(sc[e.i])}`).join(' และ '), fixEn = es.map((e) => `note ${numOf(e.i)} should be ${pc(sc[e.i])}`).join(' and ');
      return {
        tag: tag(1, 'Keys & scales'), q: `Two notes in this scale of ${KN(key)}, ${dir}, are wrong. Which two?`,
        c: [pairTxt(ansPair), ...wrongPairs.map(pairTxt)],
        notation: { clef, notes: arr.map((x, k) => W(x, { txtAbove: String(k + 1) })) },
        ex: {
          qAlt: `บันไดเสียง ${KN(key)} ${dirTh} นี้มีโน้ตผิด 2 ตัว ตัวไหนบ้าง`,
          th: `${KN(key)} มี ${sigTh(key)} บันไดเสียง${dirTh}ที่ถูกคือ ${correctTxt}\n${fix}`,
          en: `${KN(key)} has ${sigEn(key)}; the ${dir} scale is ${correctTxt}.\n${fixEn[0].toUpperCase()}${fixEn.slice(1)}.`,
          why: wrongPairs.map((p) => `โน้ตที่ ${p.filter((x) => !ansPair.includes(x)).join(' และ ')} ถูกต้องอยู่แล้ว`), whyEn: wrongPairs.map((p) => `note${p.filter((x) => !ansPair.includes(x)).length > 1 ? 's' : ''} ${p.filter((x) => !ansPair.includes(x)).join(' and ')} ${p.filter((x) => !ansPair.includes(x)).length > 1 ? 'are' : 'is'} correct`),
          tip: 'โน้ตที่ไม่ตรงกับ key signature ของคีย์นั้นคือตัวที่ผิด', tipEn: 'Any note that does not match the key signature is wrong',
          img: [{ cap: `บันไดเสียงที่ถูกต้อง`, capEn: 'The correct scale', n: { clef, notes: show(sc).map((x) => W(x)) } }],
        },
      };
    };
  }
  // 3.1–3.2 key signature ที่เขียนถูก (วาดด้วย ghost notes ทุกตัวเลือก ให้หน้าตาเหมือนกัน)
  const KPOS = { treble: { F: 'F5', C: 'C5', B: 'B4', E: 'E5', G: 'G5' }, bass: { F: 'F3', C: 'C3', B: 'B2', E: 'E3', G: 'G3' } };
  const KLOW = { treble: { F: 'F4' }, bass: { F: 'F2', B: 'B3' } };
  function keySigVariants(key, clef) {
    const P = KPOS[clef], g = (list) => list.map(([k, a]) => ({ keys: [k], dur: 'w', accs: [a], ghost: true }));
    const where = (k) => posOf(k, clef)[0], whereEn = (k) => posOf(k, clef)[1];
    const right = key === 'G' ? [[P.F, '#']] : key === 'D' ? [[P.F, '#'], [P.C, '#']] : [[P.B, 'b']];
    const wr = [];
    if (key === 'G') {
      if (KLOW[clef].F) wr.push({ v: [[KLOW[clef].F, '#']], th: `F♯ อยู่ผิดตำแหน่ง (${where(KLOW[clef].F)}) ต้องอยู่ที่${where(P.F)}`, en: `the F♯ is in the wrong place (${whereEn(KLOW[clef].F)}); it belongs on ${whereEn(P.F)}` });
      wr.push({ v: [[P.G, '#']], th: 'เป็น G♯ ไม่ใช่ F♯', en: 'that is G♯, not F♯' });
      wr.push({ v: [[P.C, '#']], th: 'เป็น C♯ ไม่ใช่ F♯', en: 'that is C♯, not F♯' });
      wr.push({ v: [[P.F, 'b']], th: 'ใช้แฟลตแทนชาร์ป', en: 'it uses a flat instead of a sharp' });
    } else if (key === 'D') {
      wr.push({ v: [[P.C, '#'], [P.F, '#']], th: 'เรียงผิด ต้องเขียน F♯ ก่อนแล้วจึง C♯', en: 'wrong order: F♯ must come before C♯' });
      wr.push({ v: [[P.F, '#']], th: 'ขาด C♯ (D major มีชาร์ป 2 ตัว)', en: 'the C♯ is missing (D major has two sharps)' });
      if (KLOW[clef].F) wr.push({ v: [[KLOW[clef].F, '#'], [P.C, '#']], th: `F♯ อยู่ผิดตำแหน่ง (${where(KLOW[clef].F)})`, en: `the F♯ is in the wrong place (${whereEn(KLOW[clef].F)})` });
      wr.push({ v: [[P.B, 'b'], [P.E, 'b']], th: 'เป็นแฟลต 2 ตัว (B♭ E♭) ไม่ใช่ชาร์ป 2 ตัว', en: 'these are two flats (B♭ E♭), not two sharps' });
    } else {
      if (KLOW[clef].B) wr.push({ v: [[KLOW[clef].B, 'b']], th: `B♭ อยู่ผิดตำแหน่ง (${where(KLOW[clef].B)}) ต้องอยู่ที่${where(P.B)}`, en: `the B♭ is in the wrong place (${whereEn(KLOW[clef].B)}); it belongs on ${whereEn(P.B)}` });
      wr.push({ v: [[P.E, 'b']], th: 'เป็น E♭ ไม่ใช่ B♭', en: 'that is E♭, not B♭' });
      wr.push({ v: [[P.B, '#']], th: 'ใช้ชาร์ปแทนแฟลต', en: 'it uses a sharp instead of a flat' });
      wr.push({ v: [[P.B, 'b'], [P.E, 'b']], th: 'มีแฟลต 2 ตัว (เป็นของ B♭ major)', en: 'it has two flats (B♭ major)' });
      wr.push({ v: [[P.F, '#']], th: 'เป็น F♯ (ของ G major)', en: 'that is F♯ (G major)' });
    }
    const descr = right.map(([k, a]) => `${k[0]}${SYM[a]} อยู่ที่${where(k)}`).join(' แล้วตามด้วย '), descrEn = right.map(([k, a]) => `${k[0]}${SYM[a]} on ${whereEn(k)}`).join(', then ');
    return { right: g(right), wrong: shuffle(wr).slice(0, 3).map((w) => ({ ...w, v: g(w.v) })), descr, descrEn };
  }
  function keySigPicGen() {
    return () => {
      const key = pick(['G', 'D', 'F']), clef = pick(['treble', 'bass']), kv = keySigVariants(key, clef);
      const opts = shuffle([{ v: kv.right, ok: true }, ...kv.wrong]), L = ['A', 'B', 'C', 'D'].slice(0, opts.length), ci = opts.findIndex((o) => o.ok);
      const wi = L.map((_, k) => k).filter((k) => k !== ci);
      return {
        tag: tag(1, 'Keys & scales'), q: `Which is the correctly written key signature of ${KN(key)}?`, c: [L[ci], ...wi.map((k) => L[k])],
        notation: { multi: opts.map((o, k) => ({ label: L[k], n: { clef, notes: o.v } })) },
        ex: {
          qAlt: `ข้อใดเขียน key signature ของ ${KN(key)} ได้ถูกต้อง`,
          th: `${KN(key)} มี ${sigTh(key)}\nใน${CL[clef].th}: ${kv.descr} = ข้อ ${L[ci]}`,
          en: `${KN(key)} has ${sigEn(key)}.\nIn the ${CL[clef].en}: ${kv.descrEn} = ${L[ci]}.`,
          why: wi.map((k) => `${L[k]}: ${opts[k].th}`), whyEn: wi.map((k) => `${L[k]}: ${opts[k].en}`),
          tip: 'ชาร์ปเรียง F C G … แฟลตเรียง B E A … และต้องวางบนเส้นหรือช่องของโน้ตตัวนั้นพอดี', tipEn: 'Sharps go F C G…, flats B E A…, each on the exact line or space of its note',
          img: [{ cap: `${KN(key)} ใน${CL[clef].th}`, capEn: `${KN(key)} in the ${CL[clef].en}`, n: { clef, key } }],
        },
      };
    };
  }
  // 3.3 โน้ตตัวไหนต้องเติมเครื่องหมาย (ทำนองที่ไม่มี key signature)
  function needAccGen() {
    return () => {
      const key = pick(['G', 'D', 'F']), clef = pick(['treble', 'bass']), sig = sigOf(key), sp = Object.keys(sig);
      const N = pick([3, 4]), ts = `${N}/4`;
      const ok = nats(R1[clef][0], R1[clef][1]).filter((n) => !sp.includes(n[0])), next = walker(ok);
      const notes = [];
      [bar(N, 'A', { noRest: true }), bar(N, 'A', { noRest: true })].forEach((pcs, bi) => { if (bi) notes.push({ bar: true }); pcs.forEach((p) => p.d.forEach((d) => notes.push(mk(d, next())))); });
      const idxs = notes.map((x, i) => (x.bar ? -1 : i)).filter((i) => i > 0);
      if (idxs.length < 5) throw new Error('short');
      const j = pick(idxs.slice(0, -1));
      const near = nats(R1[clef][0], R1[clef][1]).filter((n) => sp.includes(n[0])).sort((a, b) => Math.abs(dIndex(a) - dIndex(notes[j].keys[0])) - Math.abs(dIndex(b) - dIndex(notes[j].keys[0])));
      notes[j] = { ...notes[j], keys: [near[0]] };
      const others = shuffle(idxs.filter((i) => i !== j)).slice(0, 3), marks = [j, ...others].sort((a, b) => a - b), L = ['A', 'B', 'C', 'D'];
      const plain = notes.slice();
      marks.forEach((i, k) => { notes[i] = { ...notes[i], txtAbove: L[k] }; });
      const ansL = L[marks.indexOf(j)], spL = near[0][0], need = spL + SYM[sig[spL]];
      const fixed = plain.map((x, i) => (i === j ? { ...x, keys: [withAcc(near[0], sig[spL])] } : x));
      const wl = L.filter((l) => l !== ansL);
      return {
        tag: tag(1, 'Keys & scales'), q: `This melody is in ${KN(key)}, but the key signature has been left out. Which marked note needs an accidental?`,
        c: [ansL, ...wl],
        notation: { clef, time: ts, end: 'final', beam: true, groups: ['1/4'], notes },
        ex: {
          qAlt: `ทำนองนี้อยู่ในคีย์ ${KN(key)} แต่ไม่ได้เขียน key signature ไว้ โน้ตที่มีป้ายตัวใดต้องเติมเครื่องหมาย`,
          th: `ขั้นที่ 1: ${KN(key)} มี ${sigTh(key)}\nขั้นที่ 2: โน้ตที่มีป้าย: ${marks.map((i, k) => `${L[k]} = ${plain[i].keys[0][0]}`).join(' · ')}\nขั้นที่ 3: โน้ต ${ansL} คือ ${spL} ต้องเติม${ACCTH[sig[spL]]}ให้เป็น ${need}\nคำตอบ: ${ansL}`,
          en: `Step 1: ${KN(key)} has ${sigEn(key)}.\nStep 2: the marked notes are ${marks.map((i, k) => `${L[k]} = ${plain[i].keys[0][0]}`).join(', ')}.\nStep 3: note ${ansL} is ${spL}, which needs a ${ACCEN[sig[spL]]} to become ${need}.\nAnswer: ${ansL}`,
          why: wl.map((l) => `${l} คือ ${plain[marks[L.indexOf(l)]].keys[0][0]} ซึ่งอยู่ในบันไดเสียง ${KN(key)} อยู่แล้ว`), whyEn: wl.map((l) => `${l} is ${plain[marks[L.indexOf(l)]].keys[0][0]}, already in ${KN(key)}`),
          tip: 'G major เติม ♯ ที่ F · D major เติม ♯ ที่ F และ C · F major เติม ♭ ที่ B', tipEn: 'G major: sharpen F · D major: sharpen F and C · F major: flatten B',
          img: [{ cap: `เติม${ACCTH[sig[spL]]}แล้ว`, capEn: `With the ${ACCEN[sig[spL]]} added`, n: { clef, time: ts, end: 'final', beam: true, groups: ['1/4'], notes: fixed } }],
        },
      };
    };
  }
  // 3.5 จริงหรือเท็จเรื่องคีย์
  const NUMW = { 0: 'no', 1: 'one', 2: 'two', 3: 'three' };
  function keyTFGen() {
    return () => {
      const key = pick(K1), list = sigList(key), n = list.length, type = KCOUNT[key] < 0 ? 'flat' : 'sharp';
      const kind = pick(['count', 'count', 'has', 'which']);
      let q, truth, th, en;
      const all = 'C major ไม่มีชาร์ปหรือแฟลต · G major มี F♯ · D major มี F♯ C♯ · F major มี B♭', allEn = 'C major: none · G major: F♯ · D major: F♯ C♯ · F major: B♭';
      if (kind === 'count') {
        const sn = Math.random() < 0.5 ? n : pick([0, 1, 2].filter((x) => x !== n)), st = key === 'C' ? pick(['sharp', 'flat']) : Math.random() < 0.75 ? type : (type === 'flat' ? 'sharp' : 'flat');
        truth = sn === n && (n === 0 || st === type);
        q = sn === 0 ? `There are no sharps or flats in the key signature of ${KN(key)}.` : `There ${sn === 1 ? 'is' : 'are'} ${NUMW[sn]} ${st}${sn > 1 ? 's' : ''} in the key signature of ${KN(key)}.`;
        th = `${KN(key)} มี ${sigTh(key)} ข้อความนี้${truth ? 'ถูก' : 'ผิด'}`; en = `${KN(key)} has ${sigEn(key)}. ${truth ? 'True' : 'False'}.`;
      } else if (kind === 'has') {
        const x = pick(['F♯', 'C♯', 'B♭', 'G♯', 'E♭']); truth = list.includes(x);
        q = `${x} is in the key signature of ${KN(key)}.`;
        th = `${KN(key)} มี ${sigTh(key)} ${truth ? `มี ${x} จริง` : `ไม่มี ${x}`}`; en = `${KN(key)} has ${sigEn(key)}${truth ? `, including ${x}` : `, not ${x}`}. ${truth ? 'True' : 'False'}.`;
      } else {
        const fact = pick([['one sharp', 'G'], ['two sharps', 'D'], ['one flat', 'F'], ['no sharps or flats', 'C']]), sk = Math.random() < 0.5 ? fact[1] : pick(K1.filter((k) => k !== fact[1]));
        truth = sk === fact[1];
        q = `The major key with ${fact[0]} in its key signature is ${KN(sk)}.`;
        th = `คีย์เมเจอร์ที่มี ${fact[0]} คือ ${KN(fact[1])} ข้อความนี้${truth ? 'ถูก' : 'ผิด'}`; en = `The major key with ${fact[0]} is ${KN(fact[1])}. ${truth ? 'True' : 'False'}.`;
      }
      return {
        tag: tag(1, 'Keys & scales'), q: `${q} True or false?`, c: TF(truth),
        ex: { qAlt: 'ข้อความนี้จริงหรือเท็จ', th: `${th}\nทบทวน: ${all}`, en: `${en}\nRemember: ${allEn}.`, why: [truth ? 'ข้อความถูกต้อง' : th], whyEn: [truth ? 'The statement is correct' : en], tip: 'G (1♯) · D (2♯) · F (1♭) · C (ไม่มี)', tipEn: 'G (1♯) · D (2♯) · F (1♭) · C (none)' },
      };
    };
  }

  /* =========================================================
     4 INTERVALS (เหนือโทนิก บอกเป็นตัวเลข · เขียนแบบ melodic)
     ========================================================= */
  function intervalNumGen() {
    return () => {
      const key = pick(K1), clef = pick(['treble', 'bass']), sc = scaleOf(TON1[clef][key]), n = 2 + Math.floor(Math.random() * 7), up = sc[n - 1];
      const st = Math.max(1, Math.min(5, n - pick([0, 1, 2, 3]))), nums = [st, st + 1, st + 2, st + 3];
      const walk = letterWalk(sc[0], up).map((x) => x[0]);
      const wrong = nums.filter((k) => k !== n);
      return {
        tag: tag(1, 'Intervals'), q: `What is the number of this interval? The key is ${KN(key)}.`, c: [IVL(n), ...wrong.map(IVL)],
        notation: { clef, notes: [W(sc[0]), W(up)] },
        ex: {
          qAlt: `ขั้นคู่นี้เป็นขั้นคู่ที่เท่าไร (คีย์ ${KN(key)})`,
          th: `นับชื่อโน้ตจากโน้ตล่าง (โทนิก) ขึ้นไปถึงโน้ตบน โดยนับตัวแรกด้วย: ${walk.join(' → ')} = ${n} ตัว\nคำตอบ: ${IVL(n)}`,
          en: `Count the letter names from the tonic up to the top note, including both: ${walk.join(' → ')} = ${n}.\nAnswer: ${IVL(n)}`,
          why: wrong.map((k) => (k === 1 ? '1st คือโน้ตตัวเดียวกันซ้ำ (ไม่ได้ขยับ)' : `${IVL(k)} ต้องนับได้ ${k} ตัว แต่นับได้ ${n}`)), whyEn: wrong.map((k) => (k === 1 ? 'A 1st is the same note repeated' : `A ${IVL(k)} needs ${k} letter names; this has ${n}`)),
          tip: 'อย่าลืมนับโน้ตตัวล่างเป็น 1 · 8th เรียกว่า octave (8ve)', tipEn: 'Count the bottom note as 1 · an 8th is called an octave (8ve)',
        },
      };
    };
  }
  function intervalBuildGen() {
    return () => {
      const key = pick(K1), clef = pick(['treble', 'bass']), sc = scaleOf(TON1[clef][key]), n = 2 + Math.floor(Math.random() * 7), ans = sc[n - 1];
      const cand = [];
      if (parse(ans).acc) cand.push([natOf(ans), [`${ans[0]}: ลืม${ACCTH[parse(ans).acc]}ของคีย์ ${KN(key)}`, `${ans[0]}: the key's ${ACCEN[parse(ans).acc]} is missing`]]);
      [n - 1, n + 1, n - 2, n + 2, n - 3, n + 3].forEach((m) => { if (m >= 2 && m <= 8 && m !== n) cand.push([sc[m - 1], [`${pc(sc[m - 1])} อยู่ห่าง ${IVL(m)}`, `${pc(sc[m - 1])} is a ${IVL(m)}`]]); });
      const wrong = []; cand.forEach((c) => { if (pc(c[0]) !== pc(ans) && pc(c[0]) !== pc(sc[0]) && wrong.length < 3 && !wrong.some((w) => pc(w[0]) === pc(c[0]))) wrong.push(c); });
      if (wrong.length < 3) throw new Error('few');
      const walk = sc.slice(0, n).map((x, i) => `${pc(x)}(${i + 1})`).join(' ');
      const nameN = n === 8 ? '8th (octave)' : ORD[n];
      return {
        tag: tag(1, 'Intervals'), q: `Which note is a ${nameN} above this tonic? The key is ${KN(key)}.`, c: [pc(ans), ...wrong.map((w) => pc(w[0]))],
        notation: { clef, notes: [W(sc[0])] },
        ex: {
          qAlt: `โน้ตใดอยู่สูงกว่าโทนิกนี้เป็นขั้นคู่ ${ORD[n]} (คีย์ ${KN(key)})`,
          th: `ขั้นที่ 1: โทนิกคือ ${pc(sc[0])} นับขึ้นไปตามบันไดเสียง ${KN(key)}: ${walk}\nขั้นที่ 2: ตัวที่ ${n} คือ ${pc(ans)}${parse(ans).acc ? ` (อย่าลืม${ACCTH[parse(ans).acc]}ของคีย์นี้)` : ''}\nคำตอบ: ${pc(ans)}`,
          en: `Step 1: the tonic is ${pc(sc[0])}; count up the ${KN(key)} scale: ${walk}.\nStep 2: number ${n} is ${pc(ans)}${parse(ans).acc ? ` (keep the key's ${ACCEN[parse(ans).acc]})` : ''}.\nAnswer: ${pc(ans)}`,
          why: wrong.map((w) => w[1][0]), whyEn: wrong.map((w) => w[1][1]),
          tip: 'นับโทนิกเป็น 1 เสมอ และใช้เครื่องหมายตามคีย์ที่โจทย์บอก', tipEn: 'The tonic is always 1, and use the accidentals of the given key',
          img: [{ cap: `${pc(sc[0])} ถึง ${pc(ans)} = ${IVL(n)}`, capEn: `${pc(sc[0])} to ${pc(ans)} = ${IVL(n)}`, n: { clef, notes: [W(sc[0]), W(ans)] } }],
        },
      };
    };
  }

  /* =========================================================
     5 TONIC TRIADS (โทนิกอยู่ล่างสุด)
     ========================================================= */
  const triTxt = (tr) => tr.map(pc).join(' – ');
  function triadKeyGen() {
    return () => {
      const key = pick(K1), clef = pick(['treble', 'bass']), tr = triadOf(TON1[clef][key]);
      const others = K1.filter((k) => k !== key);
      return {
        tag: tag(1, 'Tonic triads'), q: 'This is a tonic triad. Which key is it in?', c: [KN(key), ...others.map(KN)],
        notation: { clef, notes: [{ keys: tr, dur: 'w' }] },
        ex: {
          qAlt: 'นี่คือทรัยแอดโทนิก เป็นของคีย์อะไร',
          th: `ทรัยแอดโทนิกมีโทนิกอยู่ล่างสุด โน้ตล่างสุดคือ ${pc(tr[0])} จึงเป็นคีย์ ${KN(key)}\nทรัยแอดนี้คือ ${triTxt(tr)} (ขั้นที่ 1 3 5 ของบันไดเสียง)`,
          en: `In a tonic triad the tonic is the lowest note. The lowest note is ${pc(tr[0])}, so the key is ${KN(key)}.\nThe triad is ${triTxt(tr)} (degrees 1, 3 and 5).`,
          why: others.map((k) => `ทรัยแอดโทนิกของ ${KN(k)} คือ ${triTxt(triadOf(TON1[clef][k]))}`), whyEn: others.map((k) => `The tonic triad of ${KN(k)} is ${triTxt(triadOf(TON1[clef][k]))}`),
          tip: 'ดูโน้ตตัวล่างสุดก่อน นั่นคือชื่อคีย์', tipEn: 'Look at the lowest note first: that is the key',
        },
      };
    };
  }
  function triadTFGen() {
    return () => {
      const key = pick(K1), clef = pick(['treble', 'bass']), tr = triadOf(TON1[clef][key]), truth = Math.random() < 0.45;
      let shown = tr, th, en, why, whyEn;
      if (truth) { th = `ทรัยแอดโทนิกของ ${KN(key)} คือ ${triTxt(tr)} โดยมี ${pc(tr[0])} อยู่ล่างสุด ตรงกับในโจทย์ ข้อความนี้ถูก`; en = `The tonic triad of ${KN(key)} is ${triTxt(tr)}, with ${pc(tr[0])} at the bottom, exactly as shown. True.`; why = 'ข้อความถูกต้อง'; whyEn = 'The statement is correct'; }
      else {
        const opts = ['other', 'mid'];
        if (parse(tr[1]).acc) opts.push('acc', 'acc');
        const k = pick(opts);
        if (k === 'other') { const ok = pick(K1.filter((x) => x !== key)); shown = triadOf(TON1[clef][ok]); why = `นี่คือทรัยแอดโทนิกของ ${KN(ok)}`; whyEn = `This is the tonic triad of ${KN(ok)}`; }
        else if (k === 'acc') { shown = [tr[0], natOf(tr[1]), tr[2]]; why = `โน้ตกลางต้องเป็น ${pc(tr[1])} ไม่ใช่ ${tr[1][0]}`; whyEn = `The middle note must be ${pc(tr[1])}, not ${tr[1][0]}`; }
        else { const sc = scaleOf(TON1[clef][key]); shown = [tr[0], sc[3], tr[2]]; why = `โน้ตกลางเป็น ${pc(sc[3])} (ขั้นที่ 4) ต้องเป็น ${pc(tr[1])} (ขั้นที่ 3)`; whyEn = `The middle note is ${pc(sc[3])} (degree 4); it should be ${pc(tr[1])} (degree 3)`; }
        th = `ทรัยแอดโทนิกของ ${KN(key)} คือ ${triTxt(tr)}\nแต่ในโจทย์คือ ${triTxt(shown)}: ${why} ข้อความนี้ผิด`; en = `The tonic triad of ${KN(key)} is ${triTxt(tr)}.\nThe chord shown is ${triTxt(shown)}: ${whyEn.toLowerCase()}. False.`;
      }
      return {
        tag: tag(1, 'Tonic triads'), q: `This is the tonic triad of ${KN(key)}. True or false?`, c: TF(truth),
        notation: { clef, notes: [{ keys: shown, dur: 'w' }] },
        ex: { qAlt: `นี่คือทรัยแอดโทนิกของ ${KN(key)} จริงหรือเท็จ`, th, en, why: [why], whyEn: [whyEn], tip: 'ทรัยแอดโทนิก = ขั้น 1 3 5 · ตรวจเครื่องหมายของคีย์ด้วย', tipEn: 'Tonic triad = degrees 1, 3, 5 · check the key’s accidentals too' },
      };
    };
  }
  function triadMissingGen() {
    return () => {
      const key = pick(K1), clef = pick(['treble', 'bass']), tr = triadOf(TON1[clef][key]), sc = scaleOf(TON1[clef][key]), miss = pick([1, 2]);
      const shown = tr.filter((_, i) => i !== miss), ans = tr[miss];
      const cand = [];
      if (parse(ans).acc) cand.push([natOf(ans), [`${ans[0]}: ลืม${ACCTH[parse(ans).acc]} (${KN(key)} มี ${sigTh(key)})`, `${ans[0]}: the ${ACCEN[parse(ans).acc]} is missing`]]);
      else if (miss === 1) cand.push([withAcc(ans, 'b'), [`${pc(withAcc(ans, 'b'))}: ต่ำไปครึ่งเสียง ทำให้เป็นคอร์ดไมเนอร์ ไม่ใช่ทรัยแอดโทนิกของ ${KN(key)}`, `${pc(withAcc(ans, 'b'))} is a semitone too low (that makes a minor chord)`]]);
      (miss === 1 ? [3, 1, 5, 6] : [5, 3, 6, 1]).forEach((d) => cand.push([sc[d], [`${pc(sc[d])} เป็นขั้นที่ ${d + 1} ไม่ใช่ขั้นที่ ${miss === 1 ? 3 : 5}`, `${pc(sc[d])} is degree ${d + 1}, not degree ${miss === 1 ? 3 : 5}`]]));
      const wrong = []; cand.forEach((c) => { if (pc(c[0]) !== pc(ans) && !shown.some((s) => pc(s) === pc(c[0])) && wrong.length < 3 && !wrong.some((w) => pc(w[0]) === pc(c[0]))) wrong.push(c); });
      if (wrong.length < 3) throw new Error('few');
      return {
        tag: tag(1, 'Tonic triads'), q: `Which note completes the tonic triad of ${KN(key)}, with the tonic as the lowest note?`, c: [pc(ans), ...wrong.map((w) => pc(w[0]))],
        notation: { clef, notes: [{ keys: shown, dur: 'w' }] },
        ex: {
          qAlt: `โน้ตใดทำให้ทรัยแอดโทนิกของ ${KN(key)} ครบ (โทนิกอยู่ล่างสุด)`,
          th: `ทรัยแอดโทนิกคือขั้นที่ 1 3 5 ของบันไดเสียง ${KN(key)} = ${triTxt(tr)}\nในโจทย์มี ${shown.map(pc).join(' กับ ')} อยู่แล้ว ขาด${miss === 1 ? 'ขั้นที่ 3' : 'ขั้นที่ 5'} คือ ${pc(ans)}`,
          en: `The tonic triad is degrees 1, 3 and 5 of ${KN(key)}: ${triTxt(tr)}.\n${shown.map(pc).join(' and ')} are already there; the missing ${miss === 1 ? '3rd' : '5th'} is ${pc(ans)}.`,
          why: wrong.map((w) => w[1][0]), whyEn: wrong.map((w) => w[1][1]),
          tip: 'จากโทนิก ข้ามทีละตัวอักษร: C E G · G B D · D F♯ A · F A C', tipEn: 'From the tonic skip a letter each time: C E G · G B D · D F♯ A · F A C',
          img: [{ cap: `ทรัยแอดโทนิกของ ${KN(key)}`, capEn: `The tonic triad of ${KN(key)}`, n: { clef, notes: [{ keys: tr, dur: 'w' }] } }],
        },
      };
    };
  }

  /* =========================================================
     6 TERMS AND SIGNS — รายการ G1 ตาม Qualification Specification หน้า 18
     ========================================================= */
  const TERMS1 = [
    ['adagio', 'slow', 'tempo', 'ช้า', 'adagio เป็นคำบอกความเร็วที่ช้าที่สุดใน Grade 1'],
    ['andante', 'at a medium (walking) speed', 'tempo', 'ความเร็วปานกลาง ประมาณการเดิน', 'andare ในภาษาอิตาเลียนแปลว่าเดิน'],
    ['moderato', 'at a moderate speed', 'tempo', 'ความเร็วพอประมาณ', 'moderato คล้าย moderate ในภาษาอังกฤษ'],
    ['allegretto', 'fairly quick', 'tempo', 'ค่อนข้างเร็ว (ช้ากว่า allegro นิดหนึ่ง)', 'ท้ายคำ -etto แปลว่าเล็กลง allegretto จึงเร็วน้อยกว่า allegro'],
    ['allegro', 'quick', 'tempo', 'เร็ว มีชีวิตชีวา', 'allegro แปลตรงตัวว่าร่าเริง'],
    ['accelerando (accel.)', 'gradually getting quicker', 'tchange', 'ค่อย ๆ เร็วขึ้น', 'นึกถึงคันเร่ง (accelerator) ของรถ'],
    ['rallentando (rall.)', 'gradually getting slower', 'tchange', 'ค่อย ๆ ช้าลง', 'rall. กับ rit. แปลเหมือนกัน'],
    ['ritardando (ritard. or rit.)', 'gradually getting slower', 'tchange', 'ค่อย ๆ ช้าลง', 'rit. กับ rall. แปลเหมือนกัน'],
    ['a tempo', 'in time (back to the original speed)', 'tchange', 'กลับไปใช้ความเร็วเดิม', 'มักเขียนหลัง rit. หรือ accel. เพื่อบอกให้กลับมาความเร็วเดิม'],
    ['pp (pianissimo)', 'very quiet', 'dyn', 'เบามาก', 'p สองตัว = เบามาก'],
    ['p (piano)', 'quiet', 'dyn', 'เบา', 'piano ในภาษาอิตาเลียนแปลว่าเบา'],
    ['mp (mezzo piano)', 'moderately quiet', 'dyn', 'ค่อนข้างเบา', 'mezzo แปลว่าครึ่ง หรือค่อนข้าง'],
    ['mf (mezzo forte)', 'moderately loud', 'dyn', 'ค่อนข้างดัง', 'mezzo แปลว่าครึ่ง หรือค่อนข้าง'],
    ['f (forte)', 'loud', 'dyn', 'ดัง', 'forte แปลว่าแข็งแรง'],
    ['ff (fortissimo)', 'very loud', 'dyn', 'ดังมาก', 'f สองตัว = ดังมาก'],
    ['crescendo (cresc.)', 'gradually getting louder', 'dchange', 'ค่อย ๆ ดังขึ้น', 'เครื่องหมายรูปปากอ้า (<) ก็แปลว่า crescendo'],
    ['decrescendo (decresc.)', 'gradually getting quieter', 'dchange', 'ค่อย ๆ เบาลง', 'decresc. กับ dim. แปลเหมือนกัน'],
    ['diminuendo (dim.)', 'gradually getting quieter', 'dchange', 'ค่อย ๆ เบาลง', 'dim. กับ decresc. แปลเหมือนกัน'],
    ['cantabile', 'in a singing style', 'style', 'บรรเลงให้เหมือนการร้องเพลง', 'cantare แปลว่าร้องเพลง'],
    ['dolce', 'sweetly', 'style', 'หวาน นุ่มนวล', 'dolce แปลว่าหวาน'],
    ['legato', 'smoothly', 'style', 'ต่อเนื่องราบรื่น ไม่ให้เสียงขาด', 'legato ตรงข้ามกับ staccato'],
    ['staccato (stacc.)', 'detached', 'style', 'สั้น แยกเสียงออกจากกัน', 'staccato เขียนเป็นจุดเหนือหรือใต้หัวโน้ตก็ได้'],
    ['da capo (D.C.)', 'repeat from the beginning', 'form', 'กลับไปเล่นซ้ำตั้งแต่ต้นเพลง', 'capo แปลว่าหัว D.C. คือกลับไปหัวเพลง'],
    ['fine', 'the end', 'form', 'จบ (al fine = เล่นไปจนถึงคำว่า fine)', 'D.C. al fine = กลับไปต้นเพลงแล้วเล่นถึง fine'],
  ];
  const AVOID = { 'at a medium (walking) speed': 'at a moderate speed', 'at a moderate speed': 'at a medium (walking) speed' };
  const DISTRACT = { tempo: ['tempo'], tchange: ['tchange', 'tempo'], dyn: ['dyn'], dchange: ['dchange', 'tchange'], style: ['style', 'form', 'dyn'], form: ['form', 'style', 'tchange'] };
  function termGen(cats) {
    return () => {
      const [t, m, cat, th, tip] = pick(TERMS1.filter((x) => cats.includes(x[2])));
      const pool = [...new Set(TERMS1.filter((x) => DISTRACT[cat].includes(x[2]) && x[1] !== m && AVOID[m] !== x[1]).map((x) => x[1]))];
      const wrong = shuffle(pool).slice(0, 3);
      const owner = (mm) => TERMS1.filter((x) => x[1] === mm).map((x) => x[0]).join(' / ');
      return {
        tag: tag(1, 'Terms & signs'), q: `What does ${t} mean?`, c: [m, ...wrong],
        ex: {
          qAlt: `${t} แปลว่าอะไร`,
          th: `${t} = ${th}`, en: `${t} = ${m}.`,
          why: wrong.map((w) => `“${w}” คือความหมายของ ${owner(w)}`), whyEn: wrong.map((w) => `“${w}” is ${owner(w)}`),
          tip, tipEn: `${t}: ${m}`,
        },
      };
    };
  }
  const NOTE4 = (ks, x) => ks.map((k, i) => ({ keys: [k], dur: 'q', ...(x && x[i] ? x[i] : {}) }));
  const SIGNS1 = [
    { m: 'detached (staccato)', th: 'จุดเหนือหรือใต้หัวโน้ตคือ staccato ให้เล่นสั้นและแยกเสียงออกจากกัน', q: 'What do the dots above these notes mean?', n: { clef: 'treble', time: '2/4', notes: [...NOTE4(['G4', 'A4'], [{ art: 'a.' }, { art: 'a.' }]), { bar: true }, { keys: ['B4'], dur: 'h' }] } },
    { m: 'accented (play the note with extra force)', th: 'เครื่องหมาย > เหนือโน้ตคือ accent ให้เน้นโน้ตตัวนั้นให้หนักกว่าตัวอื่น', q: 'What does the sign above the first note mean?', n: { clef: 'treble', time: '2/4', notes: [...NOTE4(['C5', 'B4'], [{ art: 'a>' }]), { bar: true }, { keys: ['A4'], dur: 'h' }] } },
    { m: 'pause (hold the note longer than its written value)', th: 'เครื่องหมายครึ่งวงกลมมีจุด (pause หรือ fermata) ให้ค้างเสียงไว้นานกว่าค่าโน้ตตามความเหมาะสม', q: 'What does the sign above the last note mean?', n: { clef: 'treble', time: '2/4', notes: [...NOTE4(['E5', 'D5']), { bar: true }, { keys: ['C5'], dur: 'h', art: 'a@a' }] } },
    { m: 'play the notes smoothly (slur)', th: 'เส้นโค้งที่คร่อมโน้ตต่างระดับเสียงคือ slur ให้เล่นต่อเนื่องราบรื่น (legato)', q: 'What does the curved line over these notes mean?', n: { clef: 'treble', time: '3/4', notes: NOTE4(['E4', 'F4', 'G4']), slurs: [[0, 2]] } },
    { m: 'hold the note for the value of both notes (tie)', th: 'เส้นโค้งที่เชื่อมโน้ตระดับเสียงเดียวกันคือ tie ให้เล่นตัวแรกแล้วลากเสียงยาวรวมค่าทั้งสองตัว ไม่เล่นซ้ำ', q: 'What does the curved line joining these two notes mean?', n: { clef: 'treble', time: '2/4', notes: [{ keys: ['A4'], dur: 'q' }, { keys: ['G4'], dur: 'q' }, { bar: true }, { keys: ['G4'], dur: 'h' }], ties: [[1, 3]] } },
    { m: 'gradually getting louder (crescendo)', th: 'เครื่องหมายรูปปากอ้าที่ค่อย ๆ กว้างออก (<) คือ crescendo ค่อย ๆ ดังขึ้น', q: 'What does the sign under these notes mean?', n: { clef: 'treble', time: '4/4', notes: NOTE4(['C4', 'D4', 'E4', 'F4']), hairpins: [[0, 3, '<']] } },
    { m: 'gradually getting quieter (diminuendo)', th: 'เครื่องหมายรูปปากที่ค่อย ๆ หุบลง (>) คือ diminuendo หรือ decrescendo ค่อย ๆ เบาลง', q: 'What does the sign under these notes mean?', n: { clef: 'treble', time: '4/4', notes: NOTE4(['G4', 'F4', 'E4', 'D4']), hairpins: [[0, 3, '>']] } },
    { m: 'repeat the music between the repeat marks', th: 'เส้นกั้นห้องคู่ที่มีจุดสองจุดคือ repeat marks ให้เล่นดนตรีช่วงที่อยู่ระหว่างเครื่องหมายซ้ำอีกรอบ', q: 'What do the signs at the beginning and end of this music mean?', n: { clef: 'treble', time: '2/4', begin: 'repeat', end: 'repeat', notes: [...NOTE4(['C5', 'G4']), { bar: true }, { keys: ['C5'], dur: 'h' }] } },
    { m: 'four crotchet beats in a bar (the same as 4/4)', th: 'ตัว C ที่ตำแหน่งอัตราจังหวะคือ common time มีความหมายเดียวกับ 4/4 คือห้องละ 4 จังหวะ crotchet', q: 'What does the sign after the clef mean?', n: { clef: 'treble', time: 'C', notes: NOTE4(['E4', 'G4', 'C5', 'G4']) } },
  ];
  function signGen() {
    return () => {
      if (Math.random() < 0.15) {
        const bpm = pick([60, 72, 80, 96, 100, 108, 112, 120, 132]);
        const c = [`${bpm} crotchet beats in a minute`, `${bpm} crotchet beats in a bar`, `${bpm} crotchets in the whole melody`, `${bpm} quaver beats in a minute`];
        return {
          tag: tag(1, 'Terms & signs'), q: `What does ♩ = ${bpm} mean?`, c,
          ex: {
            qAlt: `♩ = ${bpm} หมายความว่าอะไร`, th: `♩ = ${bpm} คือ metronome mark บอกความเร็วว่า 1 นาทีมี ${bpm} จังหวะ crotchet`, en: `♩ = ${bpm} is a metronome mark: ${bpm} crotchet beats in a minute.`,
            why: ['metronome mark ไม่ได้บอกจำนวนจังหวะในห้อง (อัตราจังหวะเป็นตัวบอก)', 'ไม่ได้บอกจำนวนโน้ตในเพลง', 'สัญลักษณ์ ♩ คือ crotchet ไม่ใช่ quaver'],
            whyEn: ['It does not tell you the beats in a bar (the time signature does)', 'It does not count the notes in the piece', 'The symbol ♩ is a crotchet, not a quaver'],
            tip: '♩ = 60 คือจังหวะละ 1 วินาทีพอดี ตัวเลขยิ่งมากยิ่งเร็ว', tipEn: '♩ = 60 is one beat a second; bigger numbers are faster',
          },
        };
      }
      const s = pick(SIGNS1), wrong = shuffle(SIGNS1.filter((x) => x !== s)).slice(0, 3);
      return {
        tag: tag(1, 'Terms & signs'), q: s.q, c: [s.m, ...wrong.map((x) => x.m)], notation: s.n,
        ex: {
          qAlt: 'เครื่องหมายนี้หมายความว่าอะไร', th: s.th, en: `It means: ${s.m}.`,
          why: wrong.map((x) => `“${x.m}” เป็นความหมายของเครื่องหมายอื่น`), whyEn: wrong.map((x) => `“${x.m}” belongs to a different sign`),
          tip: 'tie เชื่อมโน้ตเสียงเดียวกัน · slur คร่อมโน้ตต่างเสียง', tipEn: 'A tie joins notes of the same pitch; a slur covers different pitches',
        },
      };
    };
  }

  /* =========================================================
     ลงทะเบียน
     ========================================================= */
  reg('a1TimeSigA', timeSigGen('A')); reg('a1TimeSig', timeSigGen('C'));
  reg('a1BarlineA', barlineGen('A')); reg('a1Barline', barlineGen('C'));
  reg('a1HowManyA', howManyGen('A')); reg('a1HowManyB', howManyGen('B')); reg('a1HowMany', howManyGen('C'));
  reg('a1RestValue', restValueGen()); reg('a1Order', orderGen());
  reg('a1NoteNat', noteGen1(false)); reg('a1NoteName', noteGen1(true));
  reg('a1Lower', lowerGen()); reg('a1ClefForNat', clefForGen(false)); reg('a1ClefFor', clefForGen(true)); reg('a1ToneSemi', toneSemiGen());
  reg('a1Degree', degreeGen()); reg('a1ScaleSemi', scaleSemiGen()); reg('a1ScaleCheck', scaleCheckGen());
  reg('a1KeySigPic', keySigPicGen()); reg('a1NeedAcc', needAccGen()); reg('a1KeyTF', keyTFGen());
  reg('a1IntervalNum', intervalNumGen()); reg('a1IntervalBuild', intervalBuildGen());
  reg('a1TriadKey', triadKeyGen()); reg('a1TriadTF', triadTFGen()); reg('a1TriadMissing', triadMissingGen());
  reg('a1TermSpeed', termGen(['tempo', 'tchange'])); reg('a1TermDyn', termGen(['dyn', 'dchange'])); reg('a1TermStyle', termGen(['style', 'form'])); reg('a1Sign', signGen());
  M.GEN.a1Note = M.GEN.a1NoteName;   // ชื่อเดิม (ช่วงโน้ตตามหลักสูตร G1)
  // ตัวช่วยที่ตัวสร้างโจทย์ของเกรดอื่นใช้ร่วมกัน (js/gen-g2.js …)
  M.G14H = { reg, tag, TF, ORD, IVL, SYM, ACCTH, ACCEN, fr, W, oct, natOf, withAcc, badAcc, SH, FL, KCOUNT, sigOf, sigList, sigTh, sigEn, inKey, KN, SC, scaleOf, triadOf, nats, CL, posOf, VAL, VD, valNote, nameOfVal, BEATS, dv, mk, walker, keyOpt, TERMS1, SIGNS1, NOTE4, CHR };
})();
