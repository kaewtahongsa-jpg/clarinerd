/* =========================================================
   คอร์ส ABRSM Music Theory Grade 1–4 — โครงสร้างคอร์ส
   7 ธ.ค. 2569: Grade 1 แยกเป็น 11 บทตามหลักสูตร ABRSM 2020 และลำดับบทของหนังสือ Discovering Music Theory Grade 1
   (บทเรียนอยู่ใน data/lessons-g1.js · คลังข้อสอบรูปแบบข้อสอบออนไลน์อยู่ใน data/abrsm1-exam.js · ตัวสร้างโจทย์อยู่ใน js/gen-g14more.js)
   ปิดท้ายด้วยข้อสอบจำลอง 75 คะแนน 7 ส่วนตาม Qualification Specification ของ ABRSM (G1–3: 15 15 15 10 10 5 5 · 1½ ชั่วโมง)
   Grade 2–4 ยังเป็นบทเดียวต่อเกรด (รอขยายแบบเดียวกัน)
   u.part = ชื่อเกรด ใช้แบ่งหัวข้อในหน้าคอร์ส
   ========================================================= */
(() => {
  const S = (cap, n) => `<figure class="ex-fig"><div class="staff lesson-staff" data-n='${JSON.stringify(n)}'></div><figcaption>${cap}</figcaption></figure>`;
  const N = (k, dur, dots) => ({ keys: [k], dur: dur || 'w', ...(dots ? { dots } : {}) });
  const BAR = { bar: true };
  const qs = (ks) => ks.map((k) => N(k, 'q'));
  const t = (g, x) => `G${g} ${x}`;
  const gradeSets = (g, extra) => [
    { id: `a${g}-notes`, title: 'Name the notes', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: [`a${g}Note`], n: 15 }] },
    { id: `a${g}-rhythm`, title: 'Note values & time signatures', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: [`a${g}Value`, `a${g}Time`], n: 12 }, { bank: 'abrsm14', tags: [t(g, 'Rhythm')] }] },
    { id: `a${g}-keys`, title: g === 4 ? 'Keys, intervals & triads I IV V' : 'Keys, intervals & tonic triads', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: [`a${g}Key`, `a${g}Interval`, `a${g}Triad`], n: 15 }, { bank: 'abrsm14', tags: [t(g, 'Keys & intervals'), t(g, 'Pitch')] }] },
    { id: `a${g}-terms`, title: g === 4 ? 'Terms, ornaments & instruments' : 'Italian terms & signs', source: [{ bank: 'abrsm14', tags: [t(g, 'Terms & signs')] }] },
    ...(extra || []),
    {
      id: `a${g}-test`, title: `Grade ${g} mini test (25 ข้อ · 30 นาที)`, exam: true, timeLimitMin: 30,
      source: [
        { gen: [`a${g}Note`], n: 5 }, { gen: [`a${g}Value`, `a${g}Time`], n: 5 }, { gen: [`a${g}Key`, `a${g}Interval`, `a${g}Triad`], n: 6 },
        { bank: 'abrsm14', tags: [t(g, 'Rhythm'), t(g, 'Pitch'), t(g, 'Keys & intervals')], n: 4 }, { bank: 'abrsm14', tags: [t(g, 'Terms & signs')], n: 5 },
      ],
    },
  ];

  /* ================================ GRADE 1 ================================ */
  const B1 = (tags, subs, n) => ({ bank: 'abrsm14', tags: tags.map((x) => t(1, x)), ...(subs ? { subs } : {}), ...(n ? { n } : {}) });
  const P1 = (part, src) => ({ part, ...src });
  const G1 = [
    {
      id: 'g1-rhythm1', part: 'Grade 1',
      title: 'Grade 1 · Rhythm 1 — ค่าโน้ต ห้อง และอัตราจังหวะ',
      desc: 'semibreve minim crotchet quaver · ห้องและเส้นกั้นห้อง · 2/4 3/4 4/4 และ C · หาอัตราจังหวะและเติมเส้นกั้นห้อง (ข้อสอบส่วนที่ 1 Rhythm · 15 คะแนน)',
      sets: [
        { id: 'a1-rhythm', title: 'Exercise 1 · ค่าโน้ตและการบวกค่าโน้ต', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.3', source: [{ gen: ['a1HowManyA'], n: 8 }, B1(['Rhythm'], ['values'])] },
        { id: 'a1-timesig', title: 'Exercise 2 · หาอัตราจังหวะของห้อง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.1', source: [{ gen: ['a1TimeSigA'], n: 12 }, B1(['Rhythm'], ['timesig'])] },
        { id: 'a1-barline', title: 'Exercise 3 · เติมเส้นกั้นห้องที่หายไป', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.2', source: [{ gen: ['a1BarlineA'], n: 10 }] },
      ],
    },
    {
      id: 'g1-pitch1', part: 'Grade 1',
      title: 'Grade 1 · Pitch 1 — โน้ตในกุญแจซอลและกุญแจฟา',
      desc: 'บรรทัดห้าเส้น · กุญแจซอลตั้งแต่ middle C ถึง G เหนือบรรทัด · กุญแจฟาตั้งแต่ F ใต้บรรทัดถึง middle C · ก้านโน้ตและเส้นคานบนบรรทัด (ข้อสอบส่วนที่ 2 Pitch · 15 คะแนน)',
      sets: [
        { id: 'a1-notes-do', title: 'ลงมือทำ · กดคีย์และวางโน้ต', desc: 'กดคีย์เปียโนบนจอและแตะบรรทัดเอง มีเสียง โจทย์สุ่มใหม่ทุกครั้ง', extra: true, source: [{ gen: ['a1KeyNat'], n: 6 }, { gen: ['a1PlaceNat'], n: 6 }] },
        { id: 'a1-notes', title: 'Exercise 1 · อ่านชื่อโน้ต', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.1 (ยังไม่มีชาร์ปและแฟลต)', source: [{ gen: ['a1NoteNat'], n: 15 }] },
        { id: 'a1-clef', title: 'Exercise 2 · เลือกกุญแจให้ได้โน้ตตามชื่อ', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.3', source: [{ gen: ['a1ClefForNat'], n: 8 }, B1(['Pitch'], ['stave'])] },
      ],
    },
    {
      id: 'g1-rhythm2', part: 'Grade 1',
      title: 'Grade 1 · Rhythm 2 — semiquaver การจับกลุ่ม และตัวหยุด',
      desc: 'semiquaver · จับกลุ่มโน้ตด้วยเส้นคานใน 2/4 3/4 4/4 · ตัวหยุดทุกค่าและตัวหยุดเต็มห้อง (แบบข้อ 1.4 และ 1.5)',
      sets: [
        { id: 'a1-values2', title: 'Exercise 1 · ค่าโน้ตและตัวหยุดถึง semiquaver', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['a1HowManyB', 'a1RestValue'], n: 10 }] },
        { id: 'a1-grouping', title: 'Exercise 2 · ห้องใดจับกลุ่มถูก', desc: 'แบบข้อ 1.4', source: [B1(['Rhythm'], ['grouping'])] },
        { id: 'a1-rests', title: 'Exercise 3 · ตัวหยุดเขียนถูกหรือผิด', desc: 'แบบข้อ 1.5', source: [B1(['Rhythm'], ['rests'])] },
      ],
    },
    {
      id: 'g1-pitch2', part: 'Grade 1',
      title: 'Grade 1 · Pitch 2 — ชาร์ป แฟลต เนเชอรัล tone และ semitone',
      desc: '♯ ♭ ♮ และการยกเลิกเครื่องหมาย · เครื่องหมายมีผลถึงท้ายห้อง · semitone และ tone บนคีย์บอร์ด · โน้ตตัวไหนต่ำกว่า (แบบข้อ 2.1 และ 2.2)',
      sets: [
        { id: 'a1-acc-do', title: 'ลงมือทำ · กดคีย์ของโน้ตที่มีชาร์ปและแฟลต', desc: 'กดคีย์เปียโนบนจอ ทั้งคีย์ขาวและคีย์ดำ มีเสียง โจทย์สุ่มใหม่ทุกครั้ง', extra: true, source: [{ gen: ['a1KeyAcc'], n: 10 }] },
        { id: 'a1-notes2', title: 'Exercise 1 · อ่านโน้ตที่มีชาร์ป แฟลต และ key signature', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.1', source: [{ gen: ['a1NoteName'], n: 12 }] },
        { id: 'a1-lower', title: 'Exercise 2 · โน้ตตัวไหนต่ำกว่า', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.2', source: [{ gen: ['a1Lower'], n: 8 }, B1(['Pitch'], ['acc'])] },
        { id: 'a1-tone', title: 'Exercise 3 · tone หรือ semitone', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['a1ToneSemi'], n: 10 }, B1(['Pitch'], ['tone'])] },
      ],
    },
    {
      id: 'g1-rhythm3', part: 'Grade 1',
      title: 'Grade 1 · Rhythm 3 — เส้นโยง โน้ตประจุด และการจับกลุ่ม',
      desc: 'tie · dotted minim, dotted crotchet และ dotted quaver · เรียงค่าโน้ตจากสั้นไปยาว · ทบทวนเรื่องจังหวะทั้งหมด (แบบข้อ 1.1–1.6)',
      sets: [
        { id: 'a1-dots', title: 'Exercise 1 · โน้ตประจุดและเส้นโยง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.3', source: [{ gen: ['a1HowMany'], n: 8 }, B1(['Rhythm'], ['ties'])] },
        { id: 'a1-order', title: 'Exercise 2 · เรียงค่าโน้ตจากสั้นไปยาว', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.6', source: [{ gen: ['a1Order'], n: 6 }] },
        { id: 'a1-rhythm-mix', title: 'Exercise 3 · อัตราจังหวะ เส้นกั้นห้อง การจับกลุ่ม และตัวหยุด', desc: 'รวมทุกแบบของข้อสอบส่วนที่ 1', source: [{ gen: ['a1TimeSig'], n: 4 }, { gen: ['a1Barline'], n: 5 }, B1(['Rhythm'], ['grouping', 'rests'], 5)] },
      ],
    },
    {
      id: 'g1-scales', part: 'Grade 1',
      title: 'Grade 1 · Scales — บันไดเสียง C G D และ F major',
      desc: 'บันไดเสียง C major · ขั้นของบันไดเสียง (degree) 1–8 · tone และ semitone ในบันไดเสียง · G D F major ทั้งขาขึ้นและขาลง (ข้อสอบส่วนที่ 3 Keys and Scales · 15 คะแนน)',
      sets: [
        { id: 'a1-degree', title: 'Exercise 1 · ขั้นของบันไดเสียง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.5', source: [{ gen: ['a1Degree'], n: 10 }] },
        { id: 'a1-semis', title: 'Exercise 2 · semitone อยู่ตรงไหนในบันไดเสียง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.4', source: [{ gen: ['a1ScaleSemi'], n: 6 }, B1(['Keys & scales'], ['scale'])] },
        { id: 'a1-scalecheck', title: 'Exercise 3 · บันไดเสียงเขียนถูกหรือไม่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.6–3.8', source: [{ gen: ['a1ScaleCheck'], n: 8 }] },
      ],
    },
    {
      id: 'g1-keys', part: 'Grade 1',
      title: 'Grade 1 · Keys — กุญแจเสียงและเครื่องหมายประจำกุญแจ',
      desc: 'คีย์ C G D F major · ตำแหน่งชาร์ปและแฟลตในกุญแจซอลและกุญแจฟา · key signature กับเครื่องหมายจร · โน้ตตัวไหนต้องเติมเครื่องหมาย (แบบข้อ 3.1–3.3 และ 3.5)',
      sets: [
        { id: 'a1-keys', title: 'Exercise 1 · key signature ที่เขียนถูก', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.1–3.2', source: [{ gen: ['a1KeySigPic'], n: 8 }, B1(['Keys & scales'], ['keysig'])] },
        { id: 'a1-needacc', title: 'Exercise 2 · โน้ตตัวไหนต้องเติมเครื่องหมาย', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.3', source: [{ gen: ['a1NeedAcc'], n: 8 }] },
        { id: 'a1-keys-tf', title: 'Exercise 3 · จริงหรือเท็จเรื่องคีย์', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.5', source: [{ gen: ['a1KeyTF'], n: 8 }] },
      ],
    },
    {
      id: 'g1-intervals', part: 'Grade 1',
      title: 'Grade 1 · Intervals — ขั้นคู่เหนือโทนิก',
      desc: 'ขั้นคู่บอกเป็นตัวเลข 2nd ถึง 8ve ในคีย์ C G D F · นับชื่อโน้ตโดยนับตัวแรกด้วย · หาโน้ตที่ทำให้ได้ขั้นคู่ที่กำหนด (ข้อสอบส่วนที่ 4 Intervals · 10 คะแนน)',
      sets: [
        { id: 'a1-ivl', title: 'Exercise 1 · บอกตัวเลขของขั้นคู่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 4.2', source: [{ gen: ['a1IntervalNum'], n: 10 }] },
        { id: 'a1-ivlbuild', title: 'Exercise 2 · หาโน้ตที่ทำให้เป็นขั้นคู่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 4.1', source: [{ gen: ['a1IntervalBuild'], n: 10 }] },
      ],
    },
    {
      id: 'g1-triads', part: 'Grade 1',
      title: 'Grade 1 · Tonic Triads — ทรัยแอดโทนิก',
      desc: 'ทรัยแอดโทนิก = ขั้นที่ 1 3 5 ของบันไดเสียง โดยมีโทนิกอยู่ล่างสุด · บอกคีย์ เติมโน้ตที่ขาด และตอบจริงหรือเท็จ (ข้อสอบส่วนที่ 5 Tonic Triads · 10 คะแนน)',
      sets: [
        { id: 'a1-triadkey', title: 'Exercise 1 · ทรัยแอดนี้เป็นของคีย์อะไร', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 5.3', source: [{ gen: ['a1TriadKey'], n: 8 }, B1(['Tonic triads'], ['triad'])] },
        { id: 'a1-triadtf', title: 'Exercise 2 · จริงหรือเท็จ และเติมโน้ตที่ขาด', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 5.1–5.2', source: [{ gen: ['a1TriadTF'], n: 5 }, { gen: ['a1TriadMissing'], n: 5 }] },
      ],
    },
    {
      id: 'g1-terms', part: 'Grade 1',
      title: 'Grade 1 · Terms & Signs — ศัพท์และเครื่องหมาย',
      desc: 'ศัพท์อิตาเลียน 24 คำของ Grade 1 เรื่องความเร็ว ความดัง และวิธีเล่น · เครื่องหมาย 10 อย่าง (ข้อสอบส่วนที่ 6 Terms and Signs · 5 คะแนน)',
      sets: [
        { id: 'a1-terms', title: 'Exercise 1 · ศัพท์ความเร็วและความดัง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['a1TermSpeed', 'a1TermDyn'], n: 12 }, B1(['Terms & signs'], ['term'])] },
        { id: 'a1-signs', title: 'Exercise 2 · ศัพท์วิธีเล่นและเครื่องหมาย', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['a1TermStyle', 'a1Sign'], n: 12 }, B1(['Terms & signs'], ['sign'])] },
      ],
    },
    {
      id: 'g1-context', part: 'Grade 1',
      title: 'Grade 1 · Music in Context — อ่านทำนองแล้วตอบ',
      desc: 'ทำนองสั้น 3 เพลง (แต่งขึ้นใหม่) ทั้งกุญแจซอลและกุญแจฟา พร้อมคำถามแบบข้อสอบ ใช้ความรู้ทุกบทรวมกัน (ข้อสอบส่วนที่ 7 Music in Context · 5 คะแนน)',
      sets: [
        { id: 'a1-context', title: 'Exercise 1–3 · ทำนอง 3 เพลงพร้อมคำถาม', source: [B1(['Music in context'])] },
      ],
    },
    {
      id: 'g1-mock', part: 'Grade 1',
      title: 'Grade 1 · Practice Exam Paper — ข้อสอบจำลอง 75 คะแนน',
      desc: '7 ส่วนเรียงเหมือนข้อสอบจริง: 1 Rhythm 15 · 2 Pitch 15 · 3 Keys and Scales 15 · 4 Intervals 10 · 5 Tonic Triads 10 · 6 Terms and Signs 5 · 7 Music in Context 5 (ข้อละ 1 คะแนน) เวลา 1½ ชั่วโมงเท่าสนามจริง ผ่านที่ 50 · Merit 60 · Distinction 65',
      sets: [
        {
          id: 'a1-mock', title: 'Practice Exam Paper · 75 ข้อ 75 คะแนน (90 นาที)', exam: true, ordered: true, timeLimitMin: 90,
          source: [
            P1('1 Rhythm', { gen: ['a1TimeSig'], n: 3 }), P1('1 Rhythm', { gen: ['a1Barline'], n: 5 }), P1('1 Rhythm', { gen: ['a1HowMany'], n: 2 }),
            P1('1 Rhythm', B1(['Rhythm'], ['grouping'], 1)), P1('1 Rhythm', B1(['Rhythm'], ['rests'], 3)), P1('1 Rhythm', { gen: ['a1Order'], n: 1 }),
            P1('2 Pitch', { gen: ['a1NoteName'], n: 7 }), P1('2 Pitch', { gen: ['a1Lower'], n: 4 }), P1('2 Pitch', { gen: ['a1ClefFor'], n: 4 }),
            P1('3 Keys and Scales', { gen: ['a1KeySigPic'], n: 2 }), P1('3 Keys and Scales', { gen: ['a1NeedAcc'], n: 3 }), P1('3 Keys and Scales', { gen: ['a1ScaleSemi'], n: 2 }),
            P1('3 Keys and Scales', { gen: ['a1KeyTF'], n: 2 }), P1('3 Keys and Scales', { gen: ['a1Degree'], n: 2 }), P1('3 Keys and Scales', { gen: ['a1ScaleCheck'], n: 4 }),
            P1('4 Intervals', { gen: ['a1IntervalBuild'], n: 5 }), P1('4 Intervals', { gen: ['a1IntervalNum'], n: 5 }),
            P1('5 Tonic Triads', { gen: ['a1TriadTF'], n: 3 }), P1('5 Tonic Triads', { gen: ['a1TriadMissing'], n: 3 }), P1('5 Tonic Triads', { gen: ['a1TriadKey'], n: 4 }),
            P1('6 Terms and Signs', { gen: ['a1TermSpeed', 'a1TermDyn', 'a1TermStyle'], n: 3 }), P1('6 Terms and Signs', { gen: ['a1Sign'], n: 2 }),
            P1('7 Music in Context', B1(['Music in context'], null, 5)),
          ],
        },
      ],
    },
  ];

  /* ================================ GRADE 2 ================================ */
  // 10 บทตามหัวข้อหลักสูตร ABRSM 2020 และลำดับบทของ Discovering Music Theory Grade 2 · ข้อสอบจำลองตามสัดส่วน G1–3 (15 15 15 10 10 5 5)
  const B2 = (tags, subs, n) => ({ bank: 'abrsm14', tags: tags.map((x) => t(2, x)), ...(subs ? { subs } : {}), ...(n ? { n } : {}) });
  const G2 = [
    {
      id: 'g2-pitch', part: 'Grade 2',
      title: 'Grade 2 · Pitch — เส้นน้อย 2 เส้น และโน้ตเสียงเดียวกันในสองกุญแจ',
      desc: 'อ่านโน้ตบนเส้นน้อยเหนือและใต้บรรทัดได้ถึง 2 เส้น · เขียนโน้ตเสียงเดิมในอีกกุญแจ · เทียบเสียงโน้ตในคนละกุญแจ (ข้อสอบส่วนที่ 2 Pitch · 15 คะแนน)',
      sets: [
        { id: 'a2-notes', title: 'Exercise 1 · อ่านโน้ตบนเส้นน้อย', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.1', source: [{ gen: ['a2NoteName'], n: 12 }] },
        { id: 'a2-clef', title: 'Exercise 2 · เลือกกุญแจ และเขียนโน้ตเสียงเดิมในอีกกุญแจ', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.2–2.3', source: [{ gen: ['a2ClefFor'], n: 5 }, { gen: ['a2SamePitch'], n: 6 }, B2(['Pitch'], ['stave'])] },
        { id: 'a2-compare', title: 'Exercise 3 · โน้ตตัวไหนเสียงต่ำกว่า', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.4', source: [{ gen: ['a2Compare'], n: 8 }] },
      ],
    },
    {
      id: 'g2-rhythm1', part: 'Grade 2',
      title: 'Grade 2 · Rhythm 1 — จังหวะ minim และ quaver: 2/2 3/2 4/2 ¢ และ 3/8',
      desc: 'อัตราจังหวะที่นับ minim และ quaver เป็นจังหวะ · เขียนจังหวะใหม่ด้วยค่าโน้ตครึ่งหนึ่งหรือสองเท่า · เติมเส้นกั้นห้อง (ข้อสอบส่วนที่ 1 Rhythm · 15 คะแนน)',
      sets: [
        { id: 'a2-rhythm', title: 'Exercise 1 · หาอัตราจังหวะของห้อง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.1', source: [{ gen: ['a2TimeSig'], n: 12 }, B2(['Rhythm'], ['timesig'])] },
        { id: 'a2-rewrite', title: 'Exercise 2 · เขียนใหม่ด้วยค่าโน้ตครึ่งหนึ่งหรือสองเท่า', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.6', source: [{ gen: ['a2Rewrite'], n: 8 }] },
        { id: 'a2-barline', title: 'Exercise 3 · เติมเส้นกั้นห้องที่หายไป', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.2', source: [{ gen: ['a2Barline'], n: 10 }] },
      ],
    },
    {
      id: 'g2-rhythm2', part: 'Grade 2',
      title: 'Grade 2 · Rhythm 2 — triplet ตัวหยุดประจุด และ dotted semibreve',
      desc: 'triplet ของ semiquaver quaver crotchet และ minim · triplet ที่มีตัวหยุด · dotted quaver rest และ dotted crotchet rest · dotted semibreve',
      sets: [
        { id: 'a2-triplets', title: 'Exercise 1 · triplet และค่าโน้ต', desc: 'แบบข้อ 1.3', source: [B2(['Rhythm'], ['triplet', 'values']), { gen: ['a2HowMany'], n: 6 }] },
        { id: 'a2-dotrests', title: 'Exercise 2 · ตัวหยุดประจุด', source: [B2(['Rhythm'], ['dotrest'])] },
      ],
    },
    {
      id: 'g2-rhythm3', part: 'Grade 2',
      title: 'Grade 2 · Rhythm 3 — การจับกลุ่มโน้ตและตัวหยุด',
      desc: 'จับกลุ่มโน้ตและตัวหยุดใน simple time ทุกแบบของ Grade 2 · จับกลุ่มข้ามหลายจังหวะ · ทบทวนส่วน Rhythm ทั้งหมด (แบบข้อ 1.4 และ 1.5)',
      sets: [
        { id: 'a2-grouping', title: 'Exercise 1 · ห้องใดจับกลุ่มถูก', desc: 'แบบข้อ 1.4', source: [B2(['Rhythm'], ['grouping'])] },
        { id: 'a2-rests', title: 'Exercise 2 · ตัวหยุดเขียนถูกหรือผิด', desc: 'แบบข้อ 1.5', source: [B2(['Rhythm'], ['rests'])] },
        { id: 'a2-rhythm-mix', title: 'Exercise 3 · รวมทุกแบบของส่วน Rhythm', desc: 'ใช้เป็นแบบทดสอบย่อยของส่วนที่ 1', source: [{ gen: ['a2TimeSig', 'a2Barline', 'a2HowMany', 'a2Rewrite'], n: 10 }, B2(['Rhythm'], ['grouping', 'rests'], 4)] },
      ],
    },
    {
      id: 'g2-keys1', part: 'Grade 2',
      title: 'Grade 2 · Keys & Scales 1 — A B♭ และ E♭ major',
      desc: 'บันไดเสียงและ key signature ของ A B♭ E♭ major ในสองกุญแจ · ลำดับชาร์ปและแฟลต · ขั้นของบันไดเสียง (ข้อสอบส่วนที่ 3 Keys and Scales · 15 คะแนน)',
      sets: [
        { id: 'a2-keys', title: 'Exercise 1 · key signature ที่เขียนถูก', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.1–3.2', source: [{ gen: ['a2KeySigPic'], n: 8 }, B2(['Keys & scales'], ['keysig'])] },
        { id: 'a2-scales', title: 'Exercise 2 · บันไดเสียงเขียนถูกหรือไม่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.6–3.8', source: [{ gen: ['a2ScaleCheck'], n: 8 }] },
        { id: 'a2-degree', title: 'Exercise 3 · ขั้นของบันไดเสียงและ semitone', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.5 และ 3.7', source: [{ gen: ['a2Degree'], n: 5 }, { gen: ['a2ScaleSemi'], n: 5 }] },
      ],
    },
    {
      id: 'g2-keys2', part: 'Grade 2',
      title: 'Grade 2 · Keys & Scales 2 — relative minor และ harmonic minor',
      desc: 'คีย์ไมเนอร์ที่เป็นคู่ของเมเจอร์ · บันไดเสียง harmonic minor ของ A E D minor · บอกคีย์ของทำนอง · เติมโน้ตให้ครบบันไดเสียง (แบบข้อ 3.3 3.4 และ 3.9)',
      sets: [
        { id: 'a2-minor', title: 'Exercise 1 · relative minor และ harmonic minor', source: [B2(['Keys & scales'], ['minor'])] },
        { id: 'a2-melodykey', title: 'Exercise 2 · ทำนองนี้อยู่ในคีย์อะไร', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.4', source: [{ gen: ['a2MelodyKey'], n: 8 }] },
        { id: 'a2-complete', title: 'Exercise 3 · เติมโน้ตให้ครบบันไดเสียง และโน้ตที่ต้องเติมเครื่องหมาย', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.3 และ 3.9', source: [{ gen: ['a2ScaleComplete'], n: 5 }, { gen: ['a2NeedAcc'], n: 5 }] },
      ],
    },
    {
      id: 'g2-intervals', part: 'Grade 2',
      title: 'Grade 2 · Intervals — ขั้นคู่ในคีย์ A B♭ E♭ major และ A E D minor',
      desc: 'ขั้นคู่เหนือโทนิกบอกเป็นตัวเลข ในคีย์เมเจอร์และไมเนอร์ของ Grade 2 · ไมเนอร์ใช้โน้ตจาก harmonic minor (ข้อสอบส่วนที่ 4 Intervals · 10 คะแนน)',
      sets: [
        { id: 'a2-ivl', title: 'Exercise 1 · บอกตัวเลขของขั้นคู่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบส่วนที่ 4', source: [{ gen: ['a2IntervalNum'], n: 10 }] },
        { id: 'a2-ivlbuild', title: 'Exercise 2 · หาโน้ตที่ทำให้เป็นขั้นคู่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['a2IntervalBuild'], n: 10 }] },
      ],
    },
    {
      id: 'g2-triads', part: 'Grade 2',
      title: 'Grade 2 · Tonic Triads — ทรัยแอดโทนิกเมเจอร์และไมเนอร์',
      desc: 'ทรัยแอดโทนิกของ A B♭ E♭ major และ A E D minor · คู่ 3 เมเจอร์กับคู่ 3 ไมเนอร์ (ข้อสอบส่วนที่ 5 Tonic Triads · 10 คะแนน)',
      sets: [
        { id: 'a2-triadkey', title: 'Exercise 1 · ทรัยแอดนี้เป็นของคีย์อะไร', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 5.3', source: [{ gen: ['a2TriadKey'], n: 10 }] },
        { id: 'a2-triadtf', title: 'Exercise 2 · จริงหรือเท็จ และเติมโน้ตที่ขาด', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 5.1–5.2', source: [{ gen: ['a2TriadTF'], n: 5 }, { gen: ['a2TriadMissing'], n: 5 }] },
      ],
    },
    {
      id: 'g2-terms', part: 'Grade 2',
      title: 'Grade 2 · Terms & Signs — ศัพท์และเครื่องหมายเพิ่มเติม',
      desc: 'ศัพท์อิตาเลียน 24 คำของ Grade 2 · เครื่องหมาย 8 อย่าง (strong accent semi-staccato staccatissimo tenuto 8va alla breve ตัวหยุดหลายห้อง volta) · ข้อสอบถามศัพท์ของ Grade 1 ด้วย (ข้อสอบส่วนที่ 6 · 5 คะแนน)',
      sets: [
        { id: 'a2-terms', title: 'Exercise 1 · ศัพท์ใหม่ของ Grade 2', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['a2TermNew'], n: 12 }, B2(['Terms & signs'], ['term'])] },
        { id: 'a2-signs', title: 'Exercise 2 · เครื่องหมาย และศัพท์ทบทวน', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['a2Sign'], n: 8 }, { gen: ['a2Term'], n: 6 }] },
      ],
    },
    {
      id: 'g2-context', part: 'Grade 2',
      title: 'Grade 2 · Music in Context — อ่านทำนองแล้วตอบ',
      desc: 'ทำนองสั้น 3 เพลง (แต่งขึ้นใหม่) ในคีย์ไมเนอร์และอัตราจังหวะใหม่ของ Grade 2 พร้อมคำถามแบบข้อสอบ (ข้อสอบส่วนที่ 7 · 5 คะแนน)',
      sets: [
        { id: 'a2-context', title: 'Exercise 1–3 · ทำนอง 3 เพลงพร้อมคำถาม', source: [B2(['Music in context'])] },
      ],
    },
    {
      id: 'g2-mock', part: 'Grade 2',
      title: 'Grade 2 · Practice Exam Paper — ข้อสอบจำลอง 75 คะแนน',
      desc: '7 ส่วนเรียงเหมือนข้อสอบจริง: 1 Rhythm 15 · 2 Pitch 15 · 3 Keys and Scales 15 · 4 Intervals 10 · 5 Tonic Triads 10 · 6 Terms and Signs 5 · 7 Music in Context 5 (ข้อละ 1 คะแนน) เวลา 1½ ชั่วโมงเท่าสนามจริง ผ่านที่ 50 · Merit 60 · Distinction 65',
      sets: [
        {
          id: 'a2-mock', title: 'Practice Exam Paper · 75 ข้อ 75 คะแนน (90 นาที)', exam: true, ordered: true, timeLimitMin: 90,
          source: [
            P1('1 Rhythm', { gen: ['a2TimeSig'], n: 3 }), P1('1 Rhythm', { gen: ['a2Barline'], n: 5 }), P1('1 Rhythm', { gen: ['a2HowMany'], n: 2 }),
            P1('1 Rhythm', B2(['Rhythm'], ['grouping'], 1)), P1('1 Rhythm', B2(['Rhythm'], ['rests'], 3)), P1('1 Rhythm', { gen: ['a2Rewrite'], n: 1 }),
            P1('2 Pitch', { gen: ['a2NoteName'], n: 6 }), P1('2 Pitch', { gen: ['a2ClefFor'], n: 2 }), P1('2 Pitch', { gen: ['a2SamePitch'], n: 4 }), P1('2 Pitch', { gen: ['a2Compare'], n: 3 }),
            P1('3 Keys and Scales', { gen: ['a2KeySigPic'], n: 2 }), P1('3 Keys and Scales', { gen: ['a2NeedAcc'], n: 3 }), P1('3 Keys and Scales', { gen: ['a2MelodyKey'], n: 2 }),
            P1('3 Keys and Scales', { gen: ['a2Degree'], n: 1 }), P1('3 Keys and Scales', { gen: ['a2ScaleCheck'], n: 3 }), P1('3 Keys and Scales', { gen: ['a2ScaleSemi'], n: 2 }), P1('3 Keys and Scales', { gen: ['a2ScaleComplete'], n: 2 }),
            P1('4 Intervals', { gen: ['a2IntervalNum'], n: 7 }), P1('4 Intervals', { gen: ['a2IntervalBuild'], n: 3 }),
            P1('5 Tonic Triads', { gen: ['a2TriadTF'], n: 2 }), P1('5 Tonic Triads', { gen: ['a2TriadMissing'], n: 3 }), P1('5 Tonic Triads', { gen: ['a2TriadKey'], n: 5 }),
            P1('6 Terms and Signs', { gen: ['a2Term'], n: 3 }), P1('6 Terms and Signs', { gen: ['a2Sign'], n: 2 }),
            P1('7 Music in Context', B2(['Music in context'], null, 5)),
          ],
        },
      ],
    },
  ];

  /* ================================ GRADE 3 ================================ */
  // 9 บทตามหัวข้อหลักสูตร ABRSM 2020 และลำดับบทของ Discovering Music Theory Grade 3 · ข้อสอบจำลองตามสัดส่วน G1–3 (15 15 15 10 10 5 5)
  const B3 = (tags, subs, n) => ({ bank: 'abrsm14', tags: tags.map((x) => t(3, x)), ...(subs ? { subs } : {}), ...(n ? { n } : {}) });
  const CTX3 = ['ctxA', 'ctxB', 'ctxC'][Math.floor(Math.random() * 3)];   // ข้อสอบจำลองใช้ทำนองเดียว 5 ข้อแบบสนามจริง (สุ่มทำนองทุกครั้งที่เปิดเว็บ)
  const G3 = [
    {
      id: 'g3-rhythm1', part: 'Grade 3',
      title: 'Grade 3 · Rhythm 1 — demisemiquaver จังหวะยก และ duple triple quadruple',
      desc: 'demisemiquaver และ dotted semiquaver · จังหวะยก (upbeat) · simple duple triple quadruple · เขียนใหม่ด้วยค่าโน้ตสองเท่าหรือครึ่งหนึ่ง (ข้อสอบส่วนที่ 1 Rhythm · 15 คะแนน)',
      sets: [
        { id: 'a3-rhythm', title: 'Exercise 1 · demisemiquaver และค่าโน้ต', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.3', source: [{ gen: ['a3HowMany'], n: 8 }, B3(['Rhythm'], ['values'])] },
        { id: 'a3-simple', title: 'Exercise 2 · simple duple triple quadruple และจังหวะยก', desc: 'แบบข้อ 1.4', source: [{ gen: ['a3DescribeS'], n: 6 }, B3(['Rhythm'], ['upbeat'])] },
        { id: 'a3-barline-s', title: 'Exercise 3 · เติมเส้นกั้นห้องใน simple time', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.2 บางข้อมีจังหวะยก', source: [{ gen: ['a3BarlineS'], n: 8 }] },
        { id: 'a3-rewrite', title: 'Exercise 4 · เขียนใหม่ด้วยค่าโน้ตสองเท่าหรือครึ่งหนึ่ง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.7', source: [{ gen: ['a3Rewrite'], n: 8 }] },
      ],
    },
    {
      id: 'g3-rhythm2', part: 'Grade 3',
      title: 'Grade 3 · Rhythm 2 — compound time: 6/8 9/8 12/8',
      desc: 'simple time กับ compound time · 6/8 9/8 12/8 · การจับกลุ่มโน้ตและตัวหยุดใน compound time · หาอัตราจังหวะ เติมเส้นกั้นห้อง (แบบข้อ 1.1 1.2 1.4 1.5 1.6)',
      sets: [
        { id: 'a3-compound', title: 'Exercise 1 · หาอัตราจังหวะของห้อง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.1', source: [{ gen: ['a3TimeSig'], n: 12 }] },
        { id: 'a3-describe', title: 'Exercise 2 · บอกชนิดของอัตราจังหวะ', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.4', source: [{ gen: ['a3Describe'], n: 8 }, B3(['Rhythm'], ['timesig'])] },
        { id: 'a3-barline', title: 'Exercise 3 · เติมเส้นกั้นห้องใน compound time', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.2', source: [{ gen: ['a3BarlineC'], n: 8 }] },
        { id: 'a3-grouping', title: 'Exercise 4 · การจับกลุ่มและตัวหยุด', desc: 'แบบข้อ 1.5 และ 1.6', source: [B3(['Rhythm'], ['grouping', 'rests'])] },
        { id: 'a3-rhythm-mix', title: 'Exercise 5 · รวมทุกแบบของส่วน Rhythm', desc: 'ใช้เป็นแบบทดสอบย่อยของส่วนที่ 1', source: [{ gen: ['a3TimeSig', 'a3Barline', 'a3HowMany', 'a3Describe', 'a3Rewrite'], n: 11 }, B3(['Rhythm'], ['grouping', 'rests'], 4)] },
      ],
    },
    {
      id: 'g3-pitch', part: 'Grade 3',
      title: 'Grade 3 · Pitch — เส้นน้อย 3 เส้น และย้ายทำนองหนึ่ง octave',
      desc: 'อ่านโน้ตบนเส้นน้อยถึง 3 เส้น · เลือกกุญแจ · เทียบห้องที่เขียนเสียงเดิมหรือต่างกันหนึ่ง octave · ย้ายทำนองระหว่างกุญแจซอลกับกุญแจฟาหนึ่ง octave (ข้อสอบส่วนที่ 2 Pitch · 15 คะแนน)',
      sets: [
        { id: 'a3-notes', title: 'Exercise 1 · อ่านโน้ตบนเส้นน้อย 3 เส้น', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.1', source: [{ gen: ['a3NoteName'], n: 12 }, B3(['Pitch'], ['ledger'])] },
        { id: 'a3-clef', title: 'Exercise 2 · เลือกกุญแจ และเทียบห้องสองห้อง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.2 และ 2.3', source: [{ gen: ['a3ClefFor'], n: 5 }, { gen: ['a3Compare'], n: 6 }] },
        { id: 'a3-octave', title: 'Exercise 3 · ย้ายทำนองหนึ่ง octave ไปอีกกุญแจ', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.4', source: [{ gen: ['a3Octave'], n: 8 }, B3(['Pitch'], ['octave'])] },
      ],
    },
    {
      id: 'g3-keys1', part: 'Grade 3',
      title: 'Grade 3 · Keys & Scales 1 — E major และ A♭ major',
      desc: 'คีย์เมเจอร์ถึง 4 ชาร์ปและ 4 แฟลต · key signature ในสองกุญแจ · บันไดเสียงขาขึ้นและขาลง · ขั้นของบันไดเสียงเหนือและใต้โทนิก (ข้อสอบส่วนที่ 3 Keys and Scales · 15 คะแนน)',
      sets: [
        { id: 'a3-keys', title: 'Exercise 1 · key signature ที่เขียนถูก', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.1–3.2', source: [{ gen: ['a3KeySigPic'], n: 8 }, B3(['Keys & scales'], ['keysig'])] },
        { id: 'a3-scales', title: 'Exercise 2 · บันไดเสียงเขียนถูกหรือไม่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.5 และ 3.7', source: [{ gen: ['a3ScaleCheck'], n: 8 }] },
        { id: 'a3-degree', title: 'Exercise 3 · ขั้นของบันไดเสียง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง โน้ตอาจอยู่สูงหรือต่ำกว่าโทนิก', source: [{ gen: ['a3Degree'], n: 8 }] },
      ],
    },
    {
      id: 'g3-keys2', part: 'Grade 3',
      title: 'Grade 3 · Keys & Scales 2 — melodic minor และคีย์ไมเนอร์ใหม่ 6 คีย์',
      desc: 'B F♯ C♯ G C F minor · harmonic minor และ melodic minor ขาขึ้นและขาลง · บอกคีย์ของทำนอง · โน้ตที่ต้องเติมเครื่องหมาย · เติมโน้ตให้ครบบันไดเสียง (แบบข้อ 3.3 3.4 3.6)',
      sets: [
        { id: 'a3-minor', title: 'Exercise 1 · melodic minor และ harmonic minor', source: [B3(['Keys & scales'], ['minor']), { gen: ['a3ScaleMinor'], n: 6 }] },
        { id: 'a3-melodykey', title: 'Exercise 2 · ทำนองนี้อยู่ในคีย์อะไร', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.4', source: [{ gen: ['a3MelodyKey'], n: 8 }] },
        { id: 'a3-complete', title: 'Exercise 3 · เติมโน้ตให้ครบบันไดเสียง และโน้ตที่ต้องเติมเครื่องหมาย', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.3 และ 3.6', source: [{ gen: ['a3ScaleComplete'], n: 5 }, { gen: ['a3NeedAcc'], n: 5 }] },
      ],
    },
    {
      id: 'g3-intervals', part: 'Grade 3',
      title: 'Grade 3 · Intervals — perfect major และ minor',
      desc: 'ขั้นคู่เหนือโทนิกบอกทั้งชนิดและตัวเลข ในคีย์เมเจอร์และไมเนอร์ถึง 4 ชาร์ปและ 4 แฟลต (ข้อสอบส่วนที่ 4 Intervals · 10 คะแนน)',
      sets: [
        { id: 'a3-ivl', title: 'Exercise 1 · บอกชนิดและตัวเลขของขั้นคู่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 4.2', source: [{ gen: ['a3IvlType'], n: 10 }, B3(['Intervals'], ['quality'])] },
        { id: 'a3-ivlbuild', title: 'Exercise 2 · หาโน้ตที่ทำให้เป็นขั้นคู่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 4.1', source: [{ gen: ['a3IvlBuild'], n: 10 }] },
      ],
    },
    {
      id: 'g3-triads', part: 'Grade 3',
      title: 'Grade 3 · Tonic Triads — ทรัยแอดโทนิกถึง 4 ชาร์ปและ 4 แฟลต',
      desc: 'ทรัยแอดโทนิกของคีย์เมเจอร์และไมเนอร์ทุกคีย์ของ Grade 3 ทั้งที่มีและไม่มี key signature (ข้อสอบส่วนที่ 5 Tonic Triads · 10 คะแนน)',
      sets: [
        { id: 'a3-triadkey', title: 'Exercise 1 · ทรัยแอดนี้เป็นของคีย์อะไร', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 5.3', source: [{ gen: ['a3TriadKey'], n: 10 }, B3(['Tonic triads'], ['triad'])] },
        { id: 'a3-triadtf', title: 'Exercise 2 · จริงหรือเท็จ และเติมโน้ตที่ขาด', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 5.1–5.2', source: [{ gen: ['a3TriadTF'], n: 5 }, { gen: ['a3TriadMissing'], n: 5 }] },
      ],
    },
    {
      id: 'g3-terms', part: 'Grade 3',
      title: 'Grade 3 · Terms & Signs — ศัพท์ใหม่ 23 คำ',
      desc: 'ศัพท์อิตาเลียน 23 คำของ Grade 3 · ข้อสอบถามศัพท์และเครื่องหมายของ Grade 1–2 ด้วย (ข้อสอบส่วนที่ 6 · 5 คะแนน)',
      sets: [
        { id: 'a3-terms', title: 'Exercise 1 · ศัพท์ใหม่ของ Grade 3', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['a3TermNew'], n: 12 }, B3(['Terms & signs'], ['term'])] },
        { id: 'a3-signs', title: 'Exercise 2 · เครื่องหมาย และศัพท์ทบทวน', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['a3Sign'], n: 6 }, { gen: ['a3Term'], n: 8 }] },
      ],
    },
    {
      id: 'g3-context', part: 'Grade 3',
      title: 'Grade 3 · Music in Context — อ่านทำนองแล้วตอบ',
      desc: 'ทำนองสั้น 3 เพลง (แต่งขึ้นใหม่) ใน 6/8 3/4 และ 12/8 คีย์ E♭ major C minor และ E major พร้อมคำถามแบบข้อสอบ (ข้อสอบส่วนที่ 7 · 5 คะแนน)',
      sets: [
        { id: 'a3-context', title: 'Exercise 1–3 · ทำนอง 3 เพลงพร้อมคำถาม', source: [B3(['Music in context'])] },
      ],
    },
    {
      id: 'g3-mock', part: 'Grade 3',
      title: 'Grade 3 · Practice Exam Paper — ข้อสอบจำลอง 75 คะแนน',
      desc: '7 ส่วนเรียงเหมือนข้อสอบจริง: 1 Rhythm 15 · 2 Pitch 15 · 3 Keys and Scales 15 · 4 Intervals 10 · 5 Tonic Triads 10 · 6 Terms and Signs 5 · 7 Music in Context 5 (ข้อละ 1 คะแนน) เวลา 1½ ชั่วโมงเท่าสนามจริง ผ่านที่ 50 · Merit 60 · Distinction 65',
      sets: [
        {
          id: 'a3-mock', title: 'Practice Exam Paper · 75 ข้อ 75 คะแนน (90 นาที)', exam: true, ordered: true, timeLimitMin: 90,
          source: [
            P1('1 Rhythm', { gen: ['a3TimeSig'], n: 3 }), P1('1 Rhythm', { gen: ['a3Barline'], n: 5 }), P1('1 Rhythm', { gen: ['a3HowMany'], n: 1 }), P1('1 Rhythm', { gen: ['a3Describe'], n: 1 }),
            P1('1 Rhythm', B3(['Rhythm'], ['grouping'], 1)), P1('1 Rhythm', B3(['Rhythm'], ['rests'], 3)), P1('1 Rhythm', { gen: ['a3Rewrite'], n: 1 }),
            P1('2 Pitch', { gen: ['a3NoteName'], n: 6 }), P1('2 Pitch', { gen: ['a3Compare'], n: 3 }), P1('2 Pitch', { gen: ['a3ClefFor'], n: 4 }), P1('2 Pitch', { gen: ['a3Octave'], n: 2 }),
            P1('3 Keys and Scales', { gen: ['a3KeySigPic'], n: 2 }), P1('3 Keys and Scales', { gen: ['a3NeedAcc'], n: 3 }), P1('3 Keys and Scales', { gen: ['a3MelodyKey'], n: 3 }),
            P1('3 Keys and Scales', { gen: ['a3ScaleCheck', 'a3ScaleMinor'], n: 5 }), P1('3 Keys and Scales', { gen: ['a3ScaleComplete'], n: 2 }),
            P1('4 Intervals', { gen: ['a3IvlBuild'], n: 6 }), P1('4 Intervals', { gen: ['a3IvlType'], n: 4 }),
            P1('5 Tonic Triads', { gen: ['a3TriadTF'], n: 2 }), P1('5 Tonic Triads', { gen: ['a3TriadMissing'], n: 3 }), P1('5 Tonic Triads', { gen: ['a3TriadKey'], n: 5 }),
            P1('6 Terms and Signs', { gen: ['a3Term'], n: 4 }), P1('6 Terms and Signs', { gen: ['a3Sign'], n: 1 }),
            P1('7 Music in Context', B3(['Music in context'], [CTX3], 5)),
          ],
        },
      ],
    },
  ];

  /* ================================ GRADE 4 ================================ */
  // 10 บทตามหัวข้อหลักสูตร ABRSM 2020 และลำดับบทของ Discovering Music Theory Grade 4 · ข้อสอบจำลองตามสัดส่วน G4 (10 10 15 10 10 10 10) เวลา 2 ชั่วโมง
  const B4 = (tags, subs, n) => ({ bank: 'abrsm14', tags: tags.map((x) => t(4, x)), ...(subs ? { subs } : {}), ...(n ? { n } : {}) });
  const CTX4 = ['ctxA', 'ctxB', 'ctxC'][Math.floor(Math.random() * 3)];   // ข้อสอบจำลองใช้ทำนองเดียว 10 ข้อแบบสนามจริง
  const G4 = [
    {
      id: 'g4-rhythm1', part: 'Grade 4',
      title: 'Grade 4 · Rhythm 1 — breve โน้ตประจุดสองจุด และ duplet',
      desc: 'breve และ breve rest · โน้ตและตัวหยุดประจุดสองจุด · duplet ใน compound time · เขียนห้องใหม่ระหว่าง simple กับ compound time (ข้อสอบส่วนที่ 1 Rhythm · 10 คะแนน)',
      sets: [
        { id: 'a4-rhythm', title: 'Exercise 1 · breve โน้ตประจุดสองจุด และ duplet', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.3', source: [{ gen: ['a4Sentence'], n: 8 }, B4(['Rhythm'], ['values', 'duplet'])] },
        { id: 'a4-convert', title: 'Exercise 2 · เขียนใหม่ระหว่าง simple กับ compound time', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.2', source: [{ gen: ['a4Convert'], n: 8 }] },
      ],
    },
    {
      id: 'g4-rhythm2', part: 'Grade 4',
      title: 'Grade 4 · Rhythm 2 — อัตราจังหวะทุกแบบ: 4/8 · 6/4 9/4 · 6/16 9/16 12/16',
      desc: 'อัตราจังหวะ simple และ compound ทุกแบบ · อัตราจังหวะที่ยาวเท่ากันแยกด้วยการจับกลุ่ม · จับกลุ่มโน้ตและตัวหยุด (แบบข้อ 1.1 1.4 1.5)',
      sets: [
        { id: 'a4-timesig', title: 'Exercise 1 · หาอัตราจังหวะของห้อง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.1', source: [{ gen: ['a4TimeSig'], n: 12 }] },
        { id: 'a4-describe', title: 'Exercise 2 · บอกชนิดของอัตราจังหวะ', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['a4Describe'], n: 8 }, B4(['Rhythm'], ['timesig'])] },
        { id: 'a4-grouping', title: 'Exercise 3 · การจับกลุ่มและตัวหยุด', desc: 'แบบข้อ 1.4 และ 1.5', source: [B4(['Rhythm'], ['grouping', 'rests'])] },
        { id: 'a4-rhythm-mix', title: 'Exercise 4 · รวมทุกแบบของส่วน Rhythm', desc: 'ใช้เป็นแบบทดสอบย่อยของส่วนที่ 1', source: [{ gen: ['a4TimeSig', 'a4Convert', 'a4Sentence'], n: 8 }, B4(['Rhythm'], ['grouping', 'rests'], 4)] },
      ],
    },
    {
      id: 'g4-pitch', part: 'Grade 4',
      title: 'Grade 4 · Pitch — กุญแจอัลโต double sharp/flat และ enharmonic',
      desc: 'อ่านโน้ตกุญแจอัลโต · double sharp และ double flat · enharmonic · เขียนโน้ตเสียงเดิมในกุญแจซอล อัลโต ฟา · เทียบห้อง (ข้อสอบส่วนที่ 2 Pitch · 10 คะแนน)',
      sets: [
        { id: 'a4-notes', title: 'Exercise 1 · อ่านโน้ตกุญแจอัลโตและดับเบิลชาร์ป/แฟลต', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.1', source: [{ gen: ['a4NoteName'], n: 12 }, B4(['Pitch'], ['alto'])] },
        { id: 'a4-clefs', title: 'Exercise 2 · เสียงเดิมในอีกกุญแจ และเทียบห้อง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.2 และ 2.3', source: [{ gen: ['a4SamePitch'], n: 6 }, { gen: ['a4Compare'], n: 6 }] },
        { id: 'a4-enh', title: 'Exercise 3 · enharmonic', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.4', source: [{ gen: ['a4Enharmonic'], n: 8 }, B4(['Pitch'], ['enh'])] },
      ],
    },
    {
      id: 'g4-keys1', part: 'Grade 4',
      title: 'Grade 4 · Keys & Scales 1 — ชื่อขั้น · B major และ D♭ major',
      desc: 'ชื่อขั้นของบันไดเสียง (tonic … leading note) · คีย์ 5 ชาร์ปและ 5 แฟลต · key signature ในกุญแจซอล อัลโต ฟา (ข้อสอบส่วนที่ 3 Keys and Scales · 15 คะแนน)',
      sets: [
        { id: 'a4-keys', title: 'Exercise 1 · key signature ที่เขียนถูก', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.1–3.2', source: [{ gen: ['a4KeySigPic'], n: 8 }, B4(['Keys & scales'], ['keysig'])] },
        { id: 'a4-tech', title: 'Exercise 2 · ชื่อขั้นของบันไดเสียง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['a4TechName'], n: 8 }, B4(['Keys & scales'], ['tech'])] },
        { id: 'a4-scales', title: 'Exercise 3 · บันไดเสียงเขียนถูกหรือไม่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.6', source: [{ gen: ['a4ScaleCheck'], n: 8 }] },
      ],
    },
    {
      id: 'g4-keys2', part: 'Grade 4',
      title: 'Grade 4 · Keys & Scales 2 — G♯ minor B♭ minor และ chromatic scale',
      desc: 'G♯ minor และ B♭ minor ทั้ง harmonic และ melodic · บอกคีย์ของทำนอง · ข้อความเกี่ยวกับบันไดเสียง · chromatic scale (แบบข้อ 3.3–3.5 และ 3.7)',
      sets: [
        { id: 'a4-minor', title: 'Exercise 1 · คีย์ไมเนอร์และทำนอง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.3', source: [{ gen: ['a4MelodyKey'], n: 8 }] },
        { id: 'a4-complete', title: 'Exercise 2 · เติมโน้ตให้ครบบันไดเสียง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.5 และ 3.7', source: [{ gen: ['a4ScaleComplete'], n: 6 }, { gen: ['a4ScaleFacts'], n: 6 }] },
        { id: 'a4-chrom', title: 'Exercise 3 · chromatic scale', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.4', source: [{ gen: ['a4Chromatic'], n: 8 }, B4(['Keys & scales'], ['chrom'])] },
      ],
    },
    {
      id: 'g4-intervals', part: 'Grade 4',
      title: 'Grade 4 · Intervals — ขั้นคู่ทุกชนิดรวม augmented และ diminished',
      desc: 'ขั้นคู่ไม่เกิน octave ระหว่างโน้ตสองตัวในบันไดเสียงของคีย์ใน Grade 4 · perfect major minor augmented diminished (ข้อสอบส่วนที่ 4 Intervals · 10 คะแนน)',
      sets: [
        { id: 'a4-ivl', title: 'Exercise 1 · บอกชนิดของขั้นคู่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 4.2', source: [{ gen: ['a4IvlType'], n: 10 }, B4(['Intervals'], ['ivl'])] },
        { id: 'a4-ivlbuild', title: 'Exercise 2 · หาโน้ตที่ทำให้เป็นขั้นคู่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 4.1', source: [{ gen: ['a4IvlBuild'], n: 10 }] },
      ],
    },
    {
      id: 'g4-chords', part: 'Grade 4',
      title: 'Grade 4 · Triads & Chords — คอร์ด I IV และ V',
      desc: 'ทรัยแอดและคอร์ดใน root position บนโทนิก ซับโดมิแนนต์ และโดมิแนนต์ · คีย์ไมเนอร์ใช้ harmonic minor (ข้อสอบส่วนที่ 5 · 10 คะแนน)',
      sets: [
        { id: 'a4-triads', title: 'Exercise 1 · ทรัยแอด I IV V', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 5.1 และ 5.2', source: [{ gen: ['a4TriadTF'], n: 6 }, { gen: ['a4TriadName'], n: 6 }, B4(['Triads & chords'], ['triad'])] },
        { id: 'a4-chords', title: 'Exercise 2 · บอกคอร์ดในท่อนเพลง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 5.3', source: [{ gen: ['a4ChordName'], n: 8 }] },
      ],
    },
    {
      id: 'g4-instruments', part: 'Grade 4',
      title: 'Grade 4 · Instruments — เครื่องดนตรีในวงออร์เคสตรา',
      desc: 'เครื่องดนตรี 16 ชิ้นตามหลักสูตร · กลุ่ม กุญแจ และระดับเสียง · เครื่องกระทบ definite/indefinite pitch · คำสั่งของเครื่องสาย (ข้อสอบส่วนที่ 6)',
      sets: [
        { id: 'a4-instr', title: 'Exercise 1 · เครื่องดนตรีในวงออร์เคสตรา', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 6.4', source: [{ gen: ['a4Instrument'], n: 12 }, B4(['Terms & signs'], ['instr'])] },
      ],
    },
    {
      id: 'g4-terms', part: 'Grade 4',
      title: 'Grade 4 · Terms & Ornaments — ornaments และศัพท์ใหม่',
      desc: 'trill · upper turn · upper/lower mordent · acciaccatura · appoggiatura · ศัพท์อิตาเลียน 15 คำ · ศัพท์ฝรั่งเศส 6 คำ · ศัพท์ที่ความหมายใกล้กัน (ข้อสอบส่วนที่ 6 · 10 คะแนน)',
      sets: [
        { id: 'a4-terms', title: 'Exercise 1 · ศัพท์ใหม่ของ Grade 4', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 6.1', source: [{ gen: ['a4TermNew'], n: 12 }, B4(['Terms & signs'], ['term'])] },
        { id: 'a4-orn', title: 'Exercise 2 · ornaments และศัพท์ที่ความหมายใกล้กัน', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 6.2 และ 6.3', source: [{ gen: ['a4Ornament'], n: 6 }, { gen: ['a4Similar'], n: 6 }, B4(['Terms & signs'], ['orn'])] },
        { id: 'a4-review', title: 'Exercise 3 · ศัพท์ทบทวน', desc: 'โจทย์สุ่มใหม่ทุกครั้ง ศัพท์ของ Grade 1–4', source: [{ gen: ['a4Term'], n: 10 }] },
      ],
    },
    {
      id: 'g4-context', part: 'Grade 4',
      title: 'Grade 4 · Music in Context — อ่านทำนองแล้วตอบ',
      desc: 'ทำนอง 3 เพลง (แต่งขึ้นใหม่): E major 4/4 · G minor 6/8 กุญแจอัลโตสำหรับวิโอลา · D♭ major 3/4 กุญแจฟา เพลงละ 10 คำถามแบบข้อสอบ (ข้อสอบส่วนที่ 7 · 10 คะแนน)',
      sets: [
        { id: 'a4-context', title: 'Exercise 1–3 · ทำนอง 3 เพลงพร้อมคำถาม', source: [B4(['Music in context'])] },
      ],
    },
    {
      id: 'g4-mock', part: 'Grade 4',
      title: 'Grade 4 · Practice Exam Paper — ข้อสอบจำลอง 75 คะแนน',
      desc: '7 ส่วนเรียงเหมือนข้อสอบจริง: 1 Rhythm 10 · 2 Pitch 10 · 3 Keys and Scales 15 · 4 Intervals 10 · 5 Triads and Chords 10 · 6 Terms, Signs and Instruments 10 · 7 Music in Context 10 (ข้อละ 1 คะแนน) เวลา 2 ชั่วโมงเท่าสนามจริง ผ่านที่ 50 · Merit 60 · Distinction 65',
      sets: [
        {
          id: 'a4-mock', title: 'Practice Exam Paper · 75 ข้อ 75 คะแนน (120 นาที)', exam: true, ordered: true, timeLimitMin: 120,
          source: [
            P1('1 Rhythm', { gen: ['a4TimeSig'], n: 3 }), P1('1 Rhythm', { gen: ['a4Convert'], n: 1 }), P1('1 Rhythm', { gen: ['a4Sentence'], n: 2 }),
            P1('1 Rhythm', B4(['Rhythm'], ['grouping'], 1)), P1('1 Rhythm', B4(['Rhythm'], ['rests'], 3)),
            P1('2 Pitch', { gen: ['a4NoteName'], n: 4 }), P1('2 Pitch', { gen: ['a4SamePitch'], n: 2 }), P1('2 Pitch', { gen: ['a4Compare'], n: 2 }), P1('2 Pitch', { gen: ['a4Enharmonic'], n: 2 }),
            P1('3 Keys and Scales', { gen: ['a4KeySigPic'], n: 2 }), P1('3 Keys and Scales', { gen: ['a4MelodyKey'], n: 3 }), P1('3 Keys and Scales', { gen: ['a4Chromatic'], n: 2 }),
            P1('3 Keys and Scales', { gen: ['a4ScaleComplete'], n: 2 }), P1('3 Keys and Scales', { gen: ['a4ScaleCheck'], n: 2 }), P1('3 Keys and Scales', { gen: ['a4ScaleFacts'], n: 4 }),
            P1('4 Intervals', { gen: ['a4IvlBuild'], n: 6 }), P1('4 Intervals', { gen: ['a4IvlType'], n: 4 }),
            P1('5 Triads and Chords', { gen: ['a4TriadTF'], n: 4 }), P1('5 Triads and Chords', { gen: ['a4TriadName'], n: 3 }), P1('5 Triads and Chords', { gen: ['a4ChordName'], n: 3 }),
            P1('6 Terms, Signs and Instruments', { gen: ['a4Term'], n: 3 }), P1('6 Terms, Signs and Instruments', { gen: ['a4Similar'], n: 1 }), P1('6 Terms, Signs and Instruments', { gen: ['a4Ornament'], n: 1 }), P1('6 Terms, Signs and Instruments', { gen: ['a4Instrument'], n: 5 }),
            P1('7 Music in Context', B4(['Music in context'], [CTX4], 10)),
          ],
        },
      ],
    },
  ];

  const course = {
    id: 'abrsm14',
    title: 'ทฤษฎีดนตรี ABRSM Grade 1–4',
    short: 'ABRSM G1–4',
    desc: 'เตรียมสอบ Music Theory ABRSM เกรด 1–4 ตามหลักสูตรจริง (ฉบับ 2020) Grade 1 (11 บท) Grade 2 (10 บท) Grade 3 (9 บท) และ Grade 4 (10 บท) เรียนทีละบท แต่ละบทมีคำอธิบาย ภาพโน้ต และแบบฝึกหัดรูปแบบเดียวกับข้อสอบออนไลน์ ปิดท้ายแต่ละเกรดด้วยข้อสอบจำลอง 75 คะแนน 7 ส่วน โจทย์ภาษาอังกฤษ เฉลยละเอียดสองภาษา ต่อยอดไปคอร์ส Grade 5 ได้ทันที',
    color: '#14b8a6',
    units: [
      ...G1,
      ...G2,
      ...G3,
      ...G4,
    ],
  };

  window.COURSES = window.COURSES || [];
  if (!window.COURSES.some((c) => c.id === course.id)) {
    const i = window.COURSES.findIndex((c) => c.id === 'abrsm');
    window.COURSES.splice(i >= 0 ? i : window.COURSES.length, 0, course);
  }
})();
