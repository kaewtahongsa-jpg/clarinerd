/* =========================================================
   gen-tap.js — โจทย์แบบลงมือทำ: กดคีย์เปียโนให้ตรงกับโน้ต และวางโน้ตบนบรรทัด (26 ธ.ค. 2569)
   สร้างต่อจากโจทย์อ่านชื่อโน้ตที่มีอยู่แล้ว (bTreble bBass bAccidental · kSolfege kLineSpace · a1NoteNat a1NoteName)
   จึงใช้ภาพโน้ต ตัวเลือก หัวข้อ และเฉลยชุดเดียวกัน แล้วเพิ่ม q.input ให้หน้าเว็บวาดคีย์เปียโนหรือบรรทัดที่แตะได้ (js/tap.js)
     กดคีย์   เห็นโน้ตบนบรรทัด → กดคีย์ที่ตรงกัน (คีย์ชุดที่แสดงคือช่วงเสียงของโน้ตตัวนั้น กดถูกจึงได้ยินเสียงของโน้ตในโจทย์จริง)
     วางโน้ต  เห็นชื่อโน้ต → แตะบรรทัดให้โน้ตอยู่ถูกตำแหน่ง (ชื่อเดียวกันมีได้หลายตำแหน่ง วางที่ไหนก็ถูก)
   หน้าที่ไม่รองรับ q.input (สอนหน้าห้อง ห้องสด ใบงาน ไฟล์ Word) แสดงเป็นโจทย์เลือกคำตอบตามเดิม
   โหลดหลังตัวสร้างโจทย์ของคอร์สพื้นฐาน คอร์สเด็กเล็ก และ ABRSM Grade 1–4
   ========================================================= */
(() => {
  const M = Music, G = M.GEN;
  const { parse, dIndex, fromDIndex, letterWalk, bare } = M;
  const LET = ['C', 'D', 'E', 'F', 'G', 'A', 'B'], WHITE_PC = [0, 2, 4, 5, 7, 9, 11];
  const SOL = { C: 'โด', D: 'เร', E: 'มี', F: 'ฟา', G: 'ซอล', A: 'ลา', B: 'ที' };
  const pcOf = (m) => ((m % 12) + 12) % 12;
  const isWhite = (m) => WHITE_PC.includes(pcOf(m));
  const letterOf = (m) => LET[WHITE_PC.indexOf(pcOf(m))];
  const W = (k) => ({ keys: [k], dur: 'w' });
  const REF = { treble: 'G4', bass: 'F3' };
  const CLEF_TH = { treble: 'กุญแจซอล', bass: 'กุญแจฟา' };
  const until = (make) => { for (let i = 0; i < 40; i++) { const q = make(); if (q) return q; } return null; };
  const accSym = (a) => (a === '#' ? '♯' : a === 'b' ? '♭' : '');

  /* ชื่อโน้ตแบบเดียวกับตัวเลือกของโจทย์ต้นทาง · ตัวหนังสือบนคีย์ · ป้ายข้างหัวโน้ตตอนเฉลย */
  const TH = { name: (L, a) => `${L}${accSym(a)} (${SOL[L]}${a === '#' ? 'ชาร์ป' : a === 'b' ? 'แฟลต' : ''})`, text: (L) => [L, SOL[L]], cap: (L) => L };
  const EN = { name: (L, a) => `${L}${accSym(a)}`, text: (L) => [L, ''], cap: (L) => L };
  const KID = { name: (L) => SOL[L], text: (L) => [SOL[L], ''], cap: (L) => SOL[L] };

  /* ตำแหน่งของคีย์ขาวเทียบกับกลุ่มคีย์ดำ [ไทย, อังกฤษ] */
  const KEYPOS = {
    C: ['คีย์ขาวที่อยู่ชิดซ้ายของคีย์ดำกลุ่ม 2 คีย์', 'the white key just to the left of the group of two black keys'],
    D: ['คีย์ขาวที่อยู่ระหว่างคีย์ดำกลุ่ม 2 คีย์', 'the white key between the two black keys'],
    E: ['คีย์ขาวที่อยู่ชิดขวาของคีย์ดำกลุ่ม 2 คีย์', 'the white key just to the right of the group of two black keys'],
    F: ['คีย์ขาวที่อยู่ชิดซ้ายของคีย์ดำกลุ่ม 3 คีย์', 'the white key just to the left of the group of three black keys'],
    G: ['คีย์ขาวที่อยู่ระหว่างคีย์ดำตัวที่ 1 กับตัวที่ 2 ของกลุ่ม 3 คีย์', 'the white key between the first and second of the three black keys'],
    A: ['คีย์ขาวที่อยู่ระหว่างคีย์ดำตัวที่ 2 กับตัวที่ 3 ของกลุ่ม 3 คีย์', 'the white key between the second and third of the three black keys'],
    B: ['คีย์ขาวที่อยู่ชิดขวาของคีย์ดำกลุ่ม 3 คีย์', 'the white key just to the right of the group of three black keys'],
  };
  const WHERE = {
    2: 'คีย์ชุดนี้อยู่ต่ำกว่าโดกลาง 2 ออกเทฟ', 3: 'คีย์ชุดนี้อยู่ต่ำกว่าโดกลาง 1 ออกเทฟ คีย์ B ทางขวาสุดอยู่ติดกับโดกลาง',
    4: 'คีย์ซ้ายสุดของชุดนี้คือโดกลาง (Middle C)', 5: 'คีย์ชุดนี้อยู่สูงกว่าโดกลาง 1 ออกเทฟ', 6: 'คีย์ชุดนี้อยู่สูงกว่าโดกลาง 2 ออกเทฟ',
  };
  const TOPD = { treble: 38, bass: 26 };
  /** คำบอกตำแหน่งบนบรรทัด [ไทย, อังกฤษ] */
  function posName(d, clef) {
    const p = d - (TOPD[clef] - 8);
    if (p >= 0 && p <= 8) return p % 2 === 0 ? [`เส้นที่ ${p / 2 + 1}`, `line ${p / 2 + 1}`] : [`ช่องที่ ${(p + 1) / 2}`, `space ${(p + 1) / 2}`];
    if (p === -1) return ['ใต้เส้นที่ 1 (เกาะใต้บรรทัด)', 'just below line 1'];
    if (p === -2) return ['เส้นน้อยใต้บรรทัด', 'the ledger line below the stave'];
    if (p === 9) return ['เหนือเส้นที่ 5 (เกาะบนบรรทัด)', 'just above line 5'];
    return ['เส้นน้อยเหนือบรรทัด', 'the ledger line above the stave'];
  }

  /* =========================================================
     กดคีย์: base = โจทย์อ่านชื่อโน้ต (ภาพโน้ตตัวเดียว · c[0] = ชื่อที่ถูก)
     o = { name, text, show, q, whites, black, kid, en }
     ========================================================= */
  function pianoQ(base, o) {
    if (!base || !base.notation || !base.notation.notes || base.notation.notes.length !== 1) return null;
    const key = base.notation.notes[0].keys[0], p = parse(key), L = p.letter, lo = 12 * (p.oct + 1), target = M.midi(key);
    const whites = o.whites || 7, keys = {}, text = {};
    let n = 0, last = lo;
    for (let m = lo; n < whites; m++) { if (isWhite(m)) { n++; last = m; keys[m] = o.name(letterOf(m), ''); text[m] = o.text(letterOf(m)); } }
    if (o.black) for (let m = lo; m < last; m++) if (!isWhite(m)) keys[m] = p.acc === 'b' ? o.name(letterOf(m + 1), 'b') : o.name(letterOf(m - 1), '#');
    if (!(target in keys)) return null;                                  // เสียงของโน้ตไม่อยู่ในคีย์ชุดนี้
    if ((p.acc === '#' || p.acc === 'b') && isWhite(target)) return null; // E♯ B♯ C♭ F♭ เสียงไปตกคีย์ขาว ยังไม่สอนในระดับนี้
    keys[target] = base.c[0];
    const ex = { ...base.ex };
    if (o.kid) {
      const order = Object.keys(keys).map(Number).sort((a, b) => a - b);
      ex.th = `${base.ex.th}\nบนคีย์เปียโน โด เร มี ฟา ซอล เรียงจากซ้ายไปขวา “${SOL[L]}” คือคีย์ที่ ${order.indexOf(target) + 1} นับจากซ้าย`;
      ex.en = `${base.ex.en}\nOn the keyboard do re mi fa sol run from left to right: this note is key number ${order.indexOf(target) + 1} from the left.`;
      ex.whyTitle = 'โน้ตตัวอื่นอยู่ตรงไหน'; ex.whyTitleEn = 'Where the other notes are';
    } else {
      const s = accSym(p.acc);
      const th = s ? `${L}${s} คือคีย์ดำที่อยู่ชิด${p.acc === '#' ? 'ขวา' : 'ซ้าย'}ของ ${L}` : `${L} คือ${KEYPOS[L][0]}`;
      const en = s ? `${L}${s} is the black key just to the ${p.acc === '#' ? 'right' : 'left'} of ${L}` : `${L} is ${KEYPOS[L][1]}`;
      ex.th = `${base.ex.th}\nบนคีย์เปียโน: ${th}`; ex.en = `${base.ex.en}\nOn the keyboard: ${en}.`;
      ex.whyTitle = 'ชื่อโน้ตที่มักสับสนกับข้อนี้'; ex.whyTitleEn = 'Names that are easy to mix up with this one';
    }
    return { ...base, ex, input: { kind: 'piano', lo, whites, keys, text, show: o.show, where: o.kid ? '' : (WHERE[p.oct] || ''), q: o.q, qAlt: o.qAlt } };
  }

  /* =========================================================
     วางโน้ต: ใช้ชื่อโน้ตของโจทย์ต้นทางเป็นโจทย์ ซ่อนภาพโน้ต แล้วให้แตะบรรทัด
     o = { name, cap, range: {treble: [ล่าง, บน], bass: […]}, q(ชื่อโน้ต, กุญแจ), kid, en }
     ========================================================= */
  function placeQ(base, o) {
    if (!base || !base.notation || !base.notation.notes || base.notation.notes.length !== 1) return null;
    const key = base.notation.notes[0].keys[0], clef = base.notation.clef, p = parse(key), L = p.letter;
    if (p.acc || !o.range[clef]) return null;
    const lo = dIndex(o.range[clef][0]), hi = dIndex(o.range[clef][1]), pos = {}, cap = {}, spots = [];
    for (let d = lo; d <= hi; d++) { const l = fromDIndex(d)[0]; pos[d] = l === L ? base.c[0] : o.name(l, ''); cap[d] = o.cap(l); if (l === L) spots.push(d); }
    if (!spots.length) return null;
    const ref = REF[clef], rd = dIndex(ref), near = spots.slice().sort((a, b) => Math.abs(a - rd) - Math.abs(b - rd))[0];
    const where = spots.map((d) => posName(d, clef)), ex = { ...base.ex };
    if (o.kid) {
      ex.th = base.ex.th.replace('โน้ตตัวนี้คือ ', '');
      ex.en = base.ex.en.replace(/^This note is (.)/, (m, c) => c.toUpperCase());
      ex.whyTitle = 'โน้ตตัวอื่นอยู่ตรงไหน'; ex.whyTitleEn = 'Where the other notes are';
    } else {
      const walk = letterWalk(ref, fromDIndex(near)).map(bare), same = walk.length === 1;
      ex.th = `${base.ex.th.split('\n')[0]}\nขั้นที่ 2: ${same ? `${L} คือโน้ตอ้างอิงของกุญแจนี้พอดี` : `ไล่ชื่อโน้ตทีละเส้นและช่องจาก ${bare(ref)} ไปหา ${L}: ${walk.join(' → ')}`}\nคำตอบ: ${base.c[0]} ${spots.length > 1 ? `อยู่ได้ ${spots.length} ที่ในช่วงนี้ คือ${where.map((w) => w[0]).join(' และ')}` : `อยู่ที่${where[0][0]}`}`;
      ex.en = `${base.ex.en.split('\n')[0]}\nStep 2: ${same ? `${L} is the reference note of this clef` : `count the letter names line by line and space by space from ${bare(ref)} to ${L}: ${walk.join(' → ')}`}.\nAnswer: ${spots.length > 1 ? `${L} can sit in ${spots.length} places here: ${where.map((w) => w[1]).join(' and ')}` : `${L} is on ${where[0][1]}`}.`;
      ex.img = [{ cap: `ตำแหน่งของ ${base.c[0]} บนบรรทัดนี้`, capEn: `Where ${L} sits on this stave`, n: { clef, notes: spots.map((d) => W(fromDIndex(d))) } }];
      ex.whyTitle = 'ชื่อโน้ตที่มักสับสนกับข้อนี้'; ex.whyTitleEn = 'Names that are easy to mix up with this one';
    }
    return { ...base, ex, input: { kind: 'staff', clef, lo: fromDIndex(lo), hi: fromDIndex(hi), pos, cap, q: o.q(base.c[0], clef, L), qAlt: o.qAlt(base.c[0], clef, L), noStaff: true } };
  }

  /* ---------- คอร์สพื้นฐานดนตรี ---------- */
  const TH_RANGE = { treble: ['C4', 'G5'], bass: ['F2', 'C4'] };
  const thKey = (gen, black) => () => until(() => pianoQ(G[gen](), { ...TH, show: 'c', black, q: black ? 'กดคีย์เปียโนให้ตรงกับโน้ตตัวนี้ (ดูเครื่องหมายหน้าโน้ตด้วย)' : 'กดคีย์เปียโนให้ตรงกับโน้ตตัวนี้', qAlt: black ? 'Press the piano key for this note (check the sign in front of it).' : 'Press the piano key for this note.' })) || G[gen]();
  const thPlace = (gen) => () => until(() => placeQ(G[gen](), { ...TH, range: TH_RANGE, q: (name, clef) => `วางโน้ต ${name} บนบรรทัด${CLEF_TH[clef]}`, qAlt: (name, clef, L) => `Place the note ${L} on the ${clef} clef stave.` })) || G[gen]();
  G.tKeyTreble = thKey('bTreble'); G.tKeyBass = thKey('bBass'); G.tKeyAcc = thKey('bAccidental', true);
  G.tPlaceTreble = thPlace('bTreble'); G.tPlaceBass = thPlace('bBass');

  /* ---------- ABRSM Grade 1 (โจทย์ภาษาอังกฤษ) ---------- */
  const enKey = (gen, black) => () => until(() => pianoQ(G[gen](), { ...EN, show: 'c', black, q: 'Press the piano key for this note.', qAlt: 'กดคีย์เปียโนให้ตรงกับโน้ตตัวนี้' })) || G[gen]();
  G.a1KeyNat = enKey('a1NoteNat'); G.a1KeyAcc = enKey('a1NoteName', true);
  G.a1PlaceNat = () => until(() => placeQ(G.a1NoteNat(), { ...EN, range: TH_RANGE, q: (name, clef) => `Place the note ${name} on the stave (${clef} clef).`, qAlt: (name, clef) => `วางโน้ต ${name} บนบรรทัด${CLEF_TH[clef]}` })) || G.a1NoteNat();

  /* ---------- คอร์สเด็กเล็ก ---------- */
  G.kKeySolfege = () => until(() => pianoQ(G.kSolfege(), { ...KID, kid: true, show: 'all', whites: 5, q: 'กดคีย์ให้ตรงกับโน้ตตัวนี้', qAlt: 'Press the key for this note.' })) || G.kSolfege();
  G.kPlaceSolfege = () => until(() => placeQ(G.kSolfege(), { ...KID, kid: true, range: { treble: ['C4', 'G4'] }, q: (name) => `วางโน้ต “${name}” บนบรรทัด`, qAlt: (name, clef, L) => `Put the note ${({ C: 'do', D: 're', E: 'mi', F: 'fa', G: 'sol' })[L]} (${L}) on the staff.` })) || G.kSolfege();
  G.kPlaceLineSpace = () => {
    const base = G.kLineSpace();
    if (!base || !base.notation || base.c.length !== 2) return base;
    const d0 = dIndex(base.notation.notes[0].keys[0]), lo = dIndex('E4'), hi = dIndex('F5'), onLine = (d0 - lo) % 2 === 0, pos = {};
    for (let d = lo; d <= hi; d++) pos[d] = ((d - lo) % 2 === 0) === onLine ? base.c[0] : base.c[1];
    return { ...base,
      ex: { ...base.ex,
        th: onLine ? 'โน้ตที่อยู่บนเส้น จะมีเส้นผ่ากลางหัวโน้ต เหมือนลูกชิ้นเสียบไม้\nบรรทัดมี 5 เส้น โน้ตอยู่ได้ทุกเส้น' : 'โน้ตที่อยู่ในช่อง หัวโน้ตจะอยู่ระหว่างเส้นสองเส้นพอดี ไม่มีเส้นผ่ากลาง\nบรรทัดมี 4 ช่อง โน้ตอยู่ได้ทุกช่อง',
        en: onLine ? 'A note on a line has the line going through the middle of its head, like a meatball on a stick.\nThe stave has 5 lines, and a note can sit on any of them.' : 'A note in a space sits exactly between two lines, with no line through it.\nThe stave has 4 spaces, and a note can sit in any of them.',
        whyTitle: 'อีกแบบหนึ่งเป็นอย่างไร', whyTitleEn: 'What the other kind looks like' },
      input: { kind: 'staff', clef: 'treble', lo: 'E4', hi: 'F5', pos, cap: {}, q: onLine ? 'วางโน้ตไว้บนเส้น เส้นไหนก็ได้' : 'วางโน้ตไว้ในช่อง ช่องไหนก็ได้', qAlt: onLine ? 'Put the note on a line. Any line will do.' : 'Put the note in a space. Any space will do.', noStaff: true } };
  };
})();
