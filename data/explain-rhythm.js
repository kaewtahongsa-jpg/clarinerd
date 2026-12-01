/* =========================================================
   เฉลยละเอียดสองภาษา — หมวดจังหวะ (ABRSM ar01–ar15, TPAT th01–th15)
   รูปแบบ: { qAlt, th, en, why[], whyEn[], tip, tipEn, img:[{cap, capEn, n:{โน้ต}}] }
   why[] เรียงตามตัวเลือกผิด c[1], c[2], c[3] ในคลังข้อสอบ
   ========================================================= */
window.EXPLAIN = window.EXPLAIN || {};
(() => {
  const N = (dur, dots, k) => ({ keys: [k || 'B4'], dur, dots });
  const R = (dur, dots) => ({ rest: true, dur, dots });
  const BAR = { bar: true };
  const rep = (x, k) => Array.from({ length: k }, () => ({ ...x }));
  const q8 = (k) => rep(N('8'), k);

  Object.assign(window.EXPLAIN, {
    /* ===================== ABRSM Grade 5 ===================== */
    ar01: {
      qAlt: 'ข้อใดเป็นอัตราจังหวะแบบไม่สม่ำเสมอ (irregular)',
      th: 'อัตราจังหวะแบบไม่สม่ำเสมอ คือห้องที่แบ่งจังหวะหลักให้เท่ากันไม่ได้\n\n5/8 = ห้องละ 5 เขบ็ต 1 ชั้น ถ้าแบ่งกลุ่มละ 2 จะเหลือเศษ 1 ถ้าแบ่งกลุ่มละ 3 ก็เหลือเศษ 2 จึงต้องจับกลุ่มแบบ 3+2 หรือ 2+3 จังหวะหลักจึงยาวไม่เท่ากัน (ยาว–สั้น) นี่คือลักษณะของ irregular time',
      en: 'An irregular time signature cannot be divided into equal beats.\n\n5/8 has five quavers per bar. It cannot be split evenly into 2s or 3s, so it is grouped 3+2 or 2+3. The beats are unequal (long–short), which makes it irregular.',
      why: ['6/8 แบ่งได้ 3+3 เท่ากัน → compound duple', '9/8 แบ่งได้ 3+3+3 เท่ากัน → compound triple', '3/4 มี 3 จังหวะตัวดำเท่ากัน → simple triple'],
      whyEn: ['6/8 divides equally as 3+3 → compound duple', '9/8 divides equally as 3+3+3 → compound triple', '3/4 has three equal crotchet beats → simple triple'],
      tip: 'ตัวเลขบนเป็น 5, 7, 10, 11 … (แบ่ง 2 หรือ 3 ไม่ลงตัว) = irregular',
      tipEn: 'Top number 5, 7, 10, 11… (not divisible evenly into beats) = irregular',
      img: [
        { cap: '5/8 จับกลุ่ม 3+2 — จังหวะหลักยาวไม่เท่ากัน', capEn: '5/8 grouped 3+2 — unequal beats', n: { time: '5/8', beam: true, groups: ['3/8', '2/8'], notes: q8(5) } },
        { cap: 'เทียบกับ 6/8 จับกลุ่ม 3+3 — สองจังหวะเท่ากัน', capEn: 'Compare 6/8 grouped 3+3 — two equal beats', n: { time: '6/8', beam: true, groups: ['3/8'], notes: q8(6) } },
      ],
    },
    ar02: {
      qAlt: 'ในห้อง 7/8 ปกติจับกลุ่มเขบ็ต 1 ชั้นอย่างไร',
      th: '7/8 มีเขบ็ต 1 ชั้น 7 ตัวต่อห้อง เป็นอัตราจังหวะแบบไม่สม่ำเสมอ\n\n7 แบ่งเป็นกลุ่มละ 2 หรือ 3 ให้เท่ากันไม่ได้ จึงผสมกลุ่ม 2 กับ 3 เช่น 2+2+3, 3+2+2 หรือ 2+3+2 ผู้แต่งเลือกแบบที่ตรงกับสำเนียงของทำนอง ผู้เล่นจะรู้สึกได้ 3 จังหวะที่ยาวไม่เท่ากัน',
      en: '7/8 has seven quavers per bar and is irregular.\n\nSeven cannot be split into equal 2s or 3s, so the quavers are grouped in a mix of 2s and 3s, e.g. 2+2+3, 3+2+2 or 2+3+2. The composer chooses the grouping that matches the accents of the melody, giving three unequal beats.',
      why: ['รวบ 7 ตัวเป็นกลุ่มเดียวทำให้อ่านจังหวะหลักไม่ออก', 'กลุ่มละ 4 ไม่ใช่การจับกลุ่มมาตรฐานของ 7/8 (เขบ็ตจับกลุ่มเป็น 2 หรือ 3)', '7 แบ่งเป็น 3 กลุ่มเท่ากันไม่ได้'],
      whyEn: ['One group of seven hides where the beats fall', 'Groups of four are not the standard grouping for 7/8 (quavers group in 2s or 3s)', 'Seven cannot be split into three equal groups'],
      tip: 'ห้อง irregular ใช้ "ตัวต่อ" กลุ่ม 2 กับ 3 มาประกอบกันเสมอ',
      tipEn: 'Irregular bars are always built from blocks of 2 and 3',
      img: [
        { cap: '7/8 จับกลุ่ม 2+2+3', capEn: '7/8 grouped 2+2+3', n: { time: '7/8', beam: true, groups: ['2/8', '2/8', '3/8'], notes: q8(7) } },
        { cap: '7/8 จับกลุ่ม 3+2+2 ก็ได้', capEn: '7/8 can also be grouped 3+2+2', n: { time: '7/8', beam: true, groups: ['3/8', '2/8', '2/8'], notes: q8(7) } },
      ],
    },
    ar03: {
      qAlt: 'อัตราจังหวะ 12/8 จัดเป็นประเภทใด',
      th: 'วิธีอ่าน compound time: ตัวเลขบนหาร 3 = จำนวนจังหวะหลัก\n\n12/8 = เขบ็ต 1 ชั้น 12 ตัว จับกลุ่มละ 3 ได้ 4 กลุ่ม แต่ละกลุ่มยาวเท่าตัวดำประจุด 1 ตัว\n• จังหวะหลักแบ่งย่อยเป็น 3 → compound (ผสม)\n• มี 4 จังหวะหลัก → quadruple\nจึงเป็น compound quadruple',
      en: 'For compound time, divide the top number by 3 to get the number of beats.\n\n12/8 = twelve quavers in four groups of three; each beat is a dotted crotchet.\n• Each beat divides into 3 → compound\n• Four beats → quadruple\nSo 12/8 is compound quadruple.',
      why: ['simple quadruple แต่ละจังหวะแบ่งเป็น 2 เช่น 4/4', 'compound triple มี 3 จังหวะหลัก คือ 9/8', '12 แบ่งเป็นกลุ่มละ 3 ได้เท่ากัน จึงไม่ใช่ irregular'],
      whyEn: ['Simple quadruple beats divide into 2, e.g. 4/4', 'Compound triple has three beats, i.e. 9/8', '12 divides equally into 3s, so it is not irregular'],
      tip: 'ตัวบนเป็น 6, 9, 12 = compound → หาร 3 ได้ 2, 3, 4 = duple, triple, quadruple',
      tipEn: 'Top number 6, 9, 12 = compound → ÷3 gives 2, 3, 4 = duple, triple, quadruple',
      img: [
        { cap: '12/8 = 4 กลุ่ม กลุ่มละ 3 เขบ็ต', capEn: '12/8 = four groups of three quavers', n: { time: '12/8', beam: true, groups: ['3/8'], notes: q8(12) } },
        { cap: 'นับ 4 จังหวะ จังหวะละ 1 ตัวดำประจุด', capEn: 'Four beats, each a dotted crotchet', n: { time: '12/8', notes: rep(N('q', 1), 4) } },
      ],
    },
    ar04: {
      qAlt: 'อัตราจังหวะ 3/2 จัดเป็นประเภทใด',
      th: '3/2 = ห้องละ 3 จังหวะ ตัวเลขล่าง 2 หมายถึงตัวขาวเป็นหน่วยจังหวะ\n\n• แต่ละจังหวะ (ตัวขาว) แบ่งย่อยได้ตัวดำ 2 ตัว → simple (ธรรมดา)\n• มี 3 จังหวะ → triple\nจึงเป็น simple triple เหมือน 3/4 เพียงแต่ใช้ตัวขาวเป็นหน่วยแทนตัวดำ',
      en: '3/2 = three beats per bar, and the lower 2 means the beat is a minim.\n\n• Each minim beat divides into 2 crotchets → simple\n• Three beats → triple\nSo 3/2 is simple triple — like 3/4, but counted in minims.',
      why: ['compound duple คือ 6/4 หรือ 6/8 (2 จังหวะ แบ่งย่อยเป็น 3)', 'simple duple มี 2 จังหวะ เช่น 2/2', 'compound triple คือ 9/4 หรือ 9/8'],
      whyEn: ['Compound duple is 6/4 or 6/8 (two beats, each divided into 3)', 'Simple duple has two beats, e.g. 2/2', 'Compound triple is 9/4 or 9/8'],
      tip: 'ตัวบนเป็น 2, 3, 4 = simple ตัวบนบอกจำนวนจังหวะตรง ๆ',
      tipEn: 'Top number 2, 3, 4 = simple — it tells you the number of beats directly',
      img: [
        { cap: '3/2 = 3 จังหวะ จังหวะละตัวขาว', capEn: '3/2 = three minim beats', n: { time: '3/2', notes: rep(N('h'), 3) } },
        { cap: 'แต่ละจังหวะแบ่งเป็นตัวดำ 2 ตัว (2+2+2)', capEn: 'Each beat splits into two crotchets (2+2+2)', n: { time: '3/2', notes: rep(N('q'), 6) } },
      ],
    },
    ar05: {
      qAlt: 'อัตราจังหวะ 6/4 จัดเป็นประเภทใด',
      th: '6/4 มีตัวดำ 6 ตัวต่อห้อง แต่จับกลุ่มเป็น 3+3\n\n• 6 ÷ 3 = 2 จังหวะหลัก จังหวะละตัวขาวประจุด → duple\n• แต่ละจังหวะแบ่งย่อยเป็น 3 ตัวดำ → compound\nจึงเป็น compound duple\n\nระวังสับสนกับ 3/2 ที่มีตัวดำ 6 ตัวเท่ากัน แต่จับกลุ่ม 2+2+2 (simple triple)',
      en: '6/4 has six crotchets per bar, grouped 3+3.\n\n• 6 ÷ 3 = two beats, each a dotted minim → duple\n• Each beat divides into three crotchets → compound\nSo 6/4 is compound duple.\n\nDon’t confuse it with 3/2, which also has six crotchets but groups them 2+2+2 (simple triple).',
      why: ['simple triple คือ 3/2 หรือ 3/4 (จับกลุ่ม 2+2+2)', 'simple duple มี 2 จังหวะที่แบ่งย่อยเป็น 2 เช่น 2/2', 'compound triple ต้องมี 9 หน่วย เช่น 9/4'],
      whyEn: ['Simple triple is 3/2 or 3/4 (grouped 2+2+2)', 'Simple duple beats divide into 2, e.g. 2/2', 'Compound triple needs nine units, e.g. 9/4'],
      tip: '6/4 = 3+3 (2 จังหวะ) · 3/2 = 2+2+2 (3 จังหวะ)',
      tipEn: '6/4 = 3+3 (two beats) · 3/2 = 2+2+2 (three beats)',
      img: [
        { cap: '6/4 = 2 จังหวะ จังหวะละตัวขาวประจุด', capEn: '6/4 = two dotted-minim beats', n: { time: '6/4', notes: rep(N('h', 1), 2) } },
        { cap: 'เทียบ 3/2 = 3 จังหวะ จังหวะละตัวขาว', capEn: 'Compare 3/2 = three minim beats', n: { time: '3/2', notes: rep(N('h'), 3) } },
      ],
    },
    ar06: {
      qAlt: 'โน้ตสองพยางค์ (duplet) คืออะไร',
      th: 'Duplet ใช้ใน compound time เป็นการเล่นโน้ต 2 ตัวที่ยาวเท่ากันในเวลาของโน้ตชนิดเดียวกัน 3 ตัว\n\nเช่น ใน 6/8 จังหวะหนึ่งปกติมีเขบ็ต 3 ตัว ถ้าเขียนเลข 2 กำกับเขบ็ต 2 ตัว ทั้งสองตัวจะยาวตัวละครึ่งจังหวะพอดี (แบ่ง 2 แทนแบ่ง 3) Duplet จึงเป็น "คู่กลับ" ของ triplet',
      en: 'A duplet is used in compound time: two equal notes played in the time of three of the same kind.\n\nIn 6/8 a beat normally holds three quavers. Two quavers marked "2" share that beat equally, each taking half of it. A duplet is the opposite of a triplet.',
      why: ['3 ตัวในเวลาของ 2 คือ triplet', '2 เสียงพร้อมกันคือคู่เสียง (interval/chord) ไม่ใช่ duplet', 'โน้ตยาว 2 จังหวะคือตัวขาวใน 4/4 ไม่เกี่ยวกับ duplet'],
      whyEn: ['Three in the time of two is a triplet', 'Two notes at once is an interval/chord, not a duplet', 'A note lasting two beats is a minim in 4/4 — unrelated'],
      tip: 'Duplet (2 แทน 3) อยู่ใน compound · Triplet (3 แทน 2) อยู่ใน simple',
      tipEn: 'Duplet (2 for 3) belongs to compound time · Triplet (3 for 2) to simple time',
      img: [
        { cap: '6/8 จังหวะแรกเป็น duplet (เลข 2) จังหวะที่สองเป็นเขบ็ตปกติ 3 ตัว', capEn: '6/8: first beat is a duplet ("2"), second beat three normal quavers', n: { time: '6/8', beam: true, groups: ['3/8'], tuplets: [{ start: 0, count: 2, occupied: 3 }], notes: q8(5) } },
      ],
    },
    ar07: {
      qAlt: 'โน้ตสามพยางค์ของเขบ็ต 1 ชั้น (quaver triplet) ยาวเท่ากับ…',
      th: 'Triplet คือการเล่นโน้ต 3 ตัวในเวลาของโน้ตชนิดเดียวกัน 2 ตัว\n\nเขบ็ต 1 ชั้นปกติ 2 ตัว = ตัวดำ 1 ตัว ดังนั้นเขบ็ต 3 ตัวที่มีเลข 3 กำกับ ก็ยาวรวมเท่าตัวดำ 1 ตัวเช่นกัน เพียงแต่แบ่งจังหวะเป็น 3 ส่วนเท่า ๆ กัน',
      en: 'A triplet is three notes played in the time of two of the same kind.\n\nTwo ordinary quavers equal one crotchet, so a quaver triplet (three quavers marked "3") also lasts one crotchet — the beat is simply divided into three equal parts.',
      why: ['ตัวดำประจุดเท่ากับเขบ็ตปกติ 3 ตัว (ไม่ใช่ triplet)', 'ตัวขาวเท่ากับเขบ็ต 4 ตัว', 'ตัวดำ 3 ตัวยาวเกินไปมาก'],
      whyEn: ['A dotted crotchet equals three ordinary quavers (not a triplet)', 'A minim equals four quavers', 'Three crotchets is far too long'],
      tip: 'Triplet ไม่เพิ่มเวลา แค่ "อัด" 3 ตัวลงในที่ของ 2 ตัว',
      tipEn: 'A triplet adds no time — it squeezes three notes into the space of two',
      img: [
        { cap: '2/4: เขบ็ตสามพยางค์ (จังหวะ 1) ยาวเท่าตัวดำ (จังหวะ 2)', capEn: '2/4: a quaver triplet (beat 1) lasts as long as a crotchet (beat 2)', n: { time: '2/4', beam: true, tuplets: [{ start: 0, count: 3 }], notes: [...q8(3), N('q')] } },
      ],
    },
    ar08: {
      qAlt: 'ใน 6/8 ใช้ตัวหยุดแบบใดแทนการเงียบทั้งห้อง',
      th: 'กฎของ ABRSM: การเงียบทั้งห้องใช้ตัวหยุดตัวกลม (semibreve rest) ในเกือบทุกอัตราจังหวะ (ยกเว้น 4/2) ไม่ว่าห้องนั้นยาวเท่าไร\n\nดังนั้นใน 6/8 ถึงห้องจะยาวเท่าตัวขาวประจุด ก็ยังเขียนตัวหยุดตัวกลมตัวเดียววางกลางห้อง',
      en: 'ABRSM rule: a whole bar of silence is written with a semibreve rest in almost every time signature (except 4/2), whatever the bar’s length.\n\nSo in 6/8, even though the bar lasts a dotted minim, you write one semibreve rest in the middle of the bar.',
      why: ['ไม่มีการใช้ตัวหยุดตัวขาวประจุดแทนทั้งห้อง', 'ค่ารวมถูก แต่การเงียบทั้งห้องให้ใช้ตัวหยุดตัวกลมตัวเดียว', 'ตัวหยุดตัวขาวยาวแค่ 4 เขบ็ต ไม่เต็มห้อง 6/8'],
      whyEn: ['A dotted minim rest is never used for a whole bar', 'The value is right, but a whole bar’s silence takes a single semibreve rest', 'A minim rest is only four quavers — not a full 6/8 bar'],
      tip: 'เงียบทั้งห้อง = ตัวหยุดตัวกลม (whole-bar rest) แทบทุกกรณี',
      tipEn: 'Whole bar silent = semibreve (whole-bar) rest, almost always',
      img: [
        { cap: '6/8 เงียบทั้งห้อง: ตัวหยุดตัวกลม', capEn: '6/8 whole-bar silence: semibreve rest', n: { time: '6/8', notes: [R('w')] } },
      ],
    },
    ar09: {
      qAlt: 'ใน 6/8 ตัวหยุดแบบใดแทนการเงียบ 1 จังหวะเต็ม',
      th: 'ใน 6/8 จังหวะหลัก 1 จังหวะ = เขบ็ต 1 ชั้น 3 ตัว = ตัวดำประจุด\n\nตัวหยุดต้องยาวเท่ากับจังหวะนั้น จึงใช้ตัวหยุดตัวดำประจุด (dotted crotchet rest) 1 ตัว',
      en: 'In 6/8 one beat = three quavers = a dotted crotchet.\n\nThe rest must match that length, so a single dotted crotchet rest is used.',
      why: ['ตัวหยุดตัวดำยาวแค่ 2 เขบ็ต ไม่ครบจังหวะ', 'ตัวหยุดตัวขาวยาว 4 เขบ็ต เกิน 1 จังหวะ', 'ตัวหยุดเขบ็ต 1 ชั้นยาวแค่ 1 ใน 3 ของจังหวะ'],
      whyEn: ['A crotchet rest is only two quavers — not a full beat', 'A minim rest is four quavers — more than a beat', 'A quaver rest is only a third of the beat'],
      tip: 'Compound time: 1 จังหวะ = ของประจุด (ตัวดำประจุด / ตัวหยุดตัวดำประจุด)',
      tipEn: 'Compound time: one beat = a dotted value (dotted crotchet / dotted crotchet rest)',
      img: [
        { cap: '6/8: จังหวะ 1 = เขบ็ต 3 ตัว · จังหวะ 2 = ตัวหยุดตัวดำประจุด', capEn: '6/8: beat 1 = three quavers · beat 2 = dotted crotchet rest', n: { time: '6/8', beam: true, groups: ['3/8'], notes: [...q8(3), R('q', 1)] } },
      ],
    },
    ar10: {
      qAlt: 'อัตราจังหวะใดมีจำนวนเขบ็ต 1 ชั้นต่อห้องเท่ากับ 3/4 แต่เป็น compound',
      th: '3/4 มีตัวดำ 3 ตัว = เขบ็ต 1 ชั้น 6 ตัว จับกลุ่ม 2+2+2\n\nอัตราจังหวะที่มีเขบ็ต 6 ตัวเหมือนกันแต่จับกลุ่ม 3+3 คือ 6/8 (compound duple)\nเห็นได้ว่าจำนวนโน้ตเท่ากัน แต่การจัดกลุ่มเปลี่ยนความรู้สึกของจังหวะ',
      en: '3/4 holds three crotchets = six quavers, grouped 2+2+2.\n\nThe compound time with the same six quavers, grouped 3+3, is 6/8 (compound duple).\nSame number of notes — the grouping changes the feel.',
      why: ['9/8 มีเขบ็ต 9 ตัว', '3/8 มีเขบ็ตแค่ 3 ตัว และเป็น simple triple', '12/8 มีเขบ็ต 12 ตัว'],
      whyEn: ['9/8 has nine quavers', '3/8 has only three quavers and is simple triple', '12/8 has twelve quavers'],
      tip: '3/4 = 2+2+2 · 6/8 = 3+3 เขบ็ต 6 ตัวเท่ากัน',
      tipEn: '3/4 = 2+2+2 · 6/8 = 3+3 — six quavers either way',
      img: [
        { cap: '3/4: เขบ็ต 6 ตัว จับกลุ่ม 2+2+2', capEn: '3/4: six quavers grouped 2+2+2', n: { time: '3/4', beam: true, groups: ['2/8'], notes: q8(6) } },
        { cap: '6/8: เขบ็ต 6 ตัว จับกลุ่ม 3+3', capEn: '6/8: six quavers grouped 3+3', n: { time: '6/8', beam: true, groups: ['3/8'], notes: q8(6) } },
      ],
    },
    ar11: {
      qAlt: 'เขบ็ต 3 ชั้น (demisemiquaver) กี่ตัวเท่ากับตัวดำ 1 ตัว',
      th: 'ทุกครั้งที่เพิ่มเขบ็ตอีก 1 ชั้น ค่าโน้ตจะลดลงครึ่งหนึ่ง จำนวนตัวจึงเพิ่มเป็น 2 เท่า\n\nตัวดำ 1 = เขบ็ต 1 ชั้น 2 = เขบ็ต 2 ชั้น 4 = เขบ็ต 3 ชั้น 8',
      en: 'Each extra flag halves the value, so the number of notes doubles.\n\n1 crotchet = 2 quavers = 4 semiquavers = 8 demisemiquavers.',
      why: ['4 ตัวคือเขบ็ต 2 ชั้น (semiquaver)', '16 ตัวเท่ากับตัวขาว 1 ตัว', '6 ไม่ใช่ผลคูณ 2 ของการแบ่งครึ่ง'],
      whyEn: ['Four is the number of semiquavers', 'Sixteen demisemiquavers make a minim', 'Six does not come from halving'],
      tip: '1 → 2 → 4 → 8 (ตัวดำ → 1 ชั้น → 2 ชั้น → 3 ชั้น)',
      tipEn: '1 → 2 → 4 → 8 (crotchet → quaver → semiquaver → demisemiquaver)',
      img: [
        { cap: 'ตัวดำ 1 ตัว = เขบ็ต 3 ชั้น 8 ตัว', capEn: 'One crotchet = eight demisemiquavers', n: { time: '2/4', beam: true, groups: ['1/4'], notes: [N('q'), ...rep(N('32'), 8)] } },
      ],
    },
    ar12: {
      qAlt: 'ตัวขาวประจุดสองจุดมีค่าเท่ากับ…',
      th: 'จุดที่ 1 เพิ่มค่าครึ่งหนึ่งของโน้ตหลัก จุดที่ 2 เพิ่มค่าครึ่งหนึ่งของจุดแรก\n\nตัวขาว (2 จังหวะ) + จุดแรก = ตัวดำ (1) + จุดที่สอง = เขบ็ต 1 ชั้น (½)\nรวม 3½ จังหวะ = ตัวขาว + ตัวดำ + เขบ็ต 1 ชั้น',
      en: 'The first dot adds half the main note; the second dot adds half of the first dot.\n\nMinim (2 beats) + first dot = crotchet (1) + second dot = quaver (½)\nTotal 3½ beats = minim + crotchet + quaver.',
      why: ['ตัวขาว + ตัวดำ คือตัวขาวประจุดจุดเดียว', 'ตัวกลมยาว 4 จังหวะ เกินไปครึ่งจังหวะ', 'ขาดค่าของจุดแรก (ตัวดำ)'],
      whyEn: ['Minim + crotchet is a single-dotted minim', 'A semibreve is 4 beats — half a beat too long', 'It leaves out the first dot (the crotchet)'],
      tip: 'แต่ละจุดมีค่าครึ่งหนึ่งของสิ่งที่อยู่ข้างหน้ามัน',
      tipEn: 'Each dot is worth half of whatever comes just before it',
      img: [
        { cap: '4/4: ตัวขาวประจุดสองจุด (3½) + เขบ็ต 1 ชั้น (½)', capEn: '4/4: double-dotted minim (3½) + quaver (½)', n: { time: '4/4', notes: [N('h', 2), N('8')] } },
        { cap: 'เท่ากับ ตัวขาว + ตัวดำ + เขบ็ต 1 ชั้น ที่โยงกัน', capEn: 'Same as a tied minim + crotchet + quaver', n: { time: '4/4', beam: true, notes: [N('h'), N('q'), N('8'), N('8')], ties: [[0, 1], [1, 2]] } },
      ],
    },
    ar13: {
      qAlt: 'ทำนองใน 2/4 ถูกเขียนใหม่เป็น 6/8 โดยให้ความรู้สึกจังหวะเหมือนเดิม ตัวดำใน 2/4 จะกลายเป็น…',
      th: 'ทั้ง 2/4 และ 6/8 มี 2 จังหวะต่อห้อง ต่างกันที่หน่วยจังหวะ\n• 2/4: 1 จังหวะ = ตัวดำ\n• 6/8: 1 จังหวะ = ตัวดำประจุด\n\nเมื่อแปลงจาก simple เป็น compound โน้ตที่ยาว 1 จังหวะต้องเปลี่ยนเป็นตัวประจุด ตัวดำจึงกลายเป็นตัวดำประจุด (และเขบ็ตคู่ 2 ตัวกลายเป็นเขบ็ต 3 ตัวหรือ triplet กลายเป็นเขบ็ตปกติ)',
      en: 'Both 2/4 and 6/8 have two beats per bar; only the beat unit differs.\n• 2/4: one beat = crotchet\n• 6/8: one beat = dotted crotchet\n\nGoing from simple to compound, a one-beat note becomes dotted, so a crotchet becomes a dotted crotchet (and a triplet becomes ordinary quavers).',
      why: ['ตัวดำใน 6/8 ยาวแค่ 2 ใน 3 ของจังหวะ', 'ตัวขาวยาวเกิน 1 จังหวะ', 'เขบ็ต 1 ชั้นยาวแค่ 1 ใน 3 ของจังหวะ'],
      whyEn: ['A crotchet in 6/8 is only two-thirds of a beat', 'A minim is longer than one beat', 'A quaver is only a third of a beat'],
      tip: 'Simple → Compound: เติมจุด · Compound → Simple: ลบจุด',
      tipEn: 'Simple → compound: add a dot · Compound → simple: remove the dot',
      img: [
        { cap: '2/4: 2 จังหวะ จังหวะละตัวดำ', capEn: '2/4: two crotchet beats', n: { time: '2/4', notes: [N('q'), N('q')] } },
        { cap: '6/8: 2 จังหวะ จังหวะละตัวดำประจุด', capEn: '6/8: two dotted-crotchet beats', n: { time: '6/8', notes: [N('q', 1), N('q', 1)] } },
      ],
    },
    ar14: {
      qAlt: 'ห้องหนึ่งมีตัวดำประจุด 3 ตัว ควรใช้อัตราจังหวะใด',
      th: 'ตัวดำประจุด 1 ตัว = เขบ็ต 1 ชั้น 3 ตัว\nตัวดำประจุด 3 ตัว = เขบ็ต 3 × 3 = 9 ตัว\n\nห้องที่มีเขบ็ต 9 ตัว จับกลุ่ม 3+3+3 คือ 9/8 (compound triple)',
      en: 'One dotted crotchet = three quavers.\nThree dotted crotchets = 3 × 3 = nine quavers.\n\nA bar of nine quavers grouped 3+3+3 is 9/8 (compound triple).',
      why: ['3/4 มีตัวดำธรรมดา 3 ตัว = เขบ็ตแค่ 6 ตัว', '6/8 มีตัวดำประจุดแค่ 2 ตัว', '12/8 มีตัวดำประจุด 4 ตัว'],
      whyEn: ['3/4 holds three plain crotchets = only six quavers', '6/8 holds only two dotted crotchets', '12/8 holds four dotted crotchets'],
      tip: 'นับตัวดำประจุด = จำนวนจังหวะ แล้ว × 3 ได้ตัวเลขบนของ /8',
      tipEn: 'Count dotted crotchets = beats, then × 3 for the top number over 8',
      img: [
        { cap: '9/8: ตัวดำประจุด 3 ตัว = เขบ็ต 9 ตัว', capEn: '9/8: three dotted crotchets = nine quavers', n: { time: '9/8', notes: rep(N('q', 1), 3) } },
      ],
    },
    ar15: {
      qAlt: '5/4 หมายความว่าอย่างไร',
      th: 'ตัวเลขบน 5 = ห้องละ 5 จังหวะ\nตัวเลขล่าง 4 = ตัวดำเป็นหน่วยจังหวะ\n\n5/4 จึงมีตัวดำ 5 ตัวต่อห้อง มักรู้สึกเป็นกลุ่ม 3+2 หรือ 2+3 (เป็นอัตราจังหวะแบบไม่สม่ำเสมอ)',
      en: 'Top number 5 = five beats per bar.\nBottom number 4 = the beat is a crotchet.\n\nSo 5/4 has five crotchet beats per bar, usually felt as 3+2 or 2+3 (an irregular time signature).',
      why: ['หน่วยเขบ็ต 1 ชั้นต้องเป็น 5/8', 'ตัวเลขบอก 5 จังหวะเท่ากัน ไม่ใช่ 4 จังหวะบวกเศษ', 'หน่วยตัวขาวต้องเป็น 5/2'],
      whyEn: ['Quaver beats would be 5/8', 'It means five equal beats, not four plus a bit', 'Minim beats would be 5/2'],
      tip: 'ตัวล่าง: 2 = ตัวขาว · 4 = ตัวดำ · 8 = เขบ็ต 1 ชั้น',
      tipEn: 'Bottom number: 2 = minim · 4 = crotchet · 8 = quaver',
      img: [
        { cap: '5/4: ตัวดำ 5 ตัวต่อห้อง', capEn: '5/4: five crotchets per bar', n: { time: '5/4', notes: rep(N('q'), 5) } },
      ],
    },

    /* ===================== TPAT22 ===================== */
    th01: {
      qAlt: 'How many quarter notes equal one whole note?',
      th: 'ค่าโน้ตแบ่งครึ่งทีละขั้น\nตัวกลม (4 จังหวะ) = ตัวขาว 2 ตัว (ตัวละ 2) = ตัวดำ 4 ตัว (ตัวละ 1)\n\nตัวกลม 1 ตัวจึงเท่ากับตัวดำ 4 ตัว และยาวเต็มห้อง 4/4 พอดี',
      en: 'Note values halve step by step.\nWhole note (4 beats) = 2 half notes (2 each) = 4 quarter notes (1 each).\n\nSo one whole note equals four quarter notes — a full bar of 4/4.',
      why: ['2 ตัวคือจำนวนตัวขาว', '3 ตัวเท่ากับตัวขาวประจุด', '8 ตัวคือจำนวนเขบ็ต 1 ชั้น'],
      whyEn: ['Two is the number of half notes', 'Three equals a dotted half note', 'Eight is the number of eighth notes'],
      tip: 'กลม 1 = ขาว 2 = ดำ 4 = เขบ็ต 8 = 2 ชั้น 16',
      tipEn: 'Whole 1 = half 2 = quarter 4 = eighth 8 = sixteenth 16',
      img: [
        { cap: 'ตัวกลม 1 ตัว (4 จังหวะ)', capEn: 'One whole note (4 beats)', n: { time: '4/4', notes: [N('w')] } },
        { cap: '= ตัวดำ 4 ตัว', capEn: '= four quarter notes', n: { time: '4/4', notes: rep(N('q'), 4) } },
      ],
    },
    th02: {
      qAlt: 'A dotted half note is equal to how many quarter notes?',
      th: 'จุดหลังโน้ต = เพิ่มค่าอีกครึ่งหนึ่งของโน้ตตัวนั้น\n\nตัวขาว = 2 จังหวะ ครึ่งหนึ่งของ 2 = 1\nตัวขาวประจุด = 2 + 1 = 3 จังหวะ = ตัวดำ 3 ตัว (เต็มห้อง 3/4 พอดี)',
      en: 'A dot adds half the value of the note.\n\nHalf note = 2 beats; half of 2 = 1.\nDotted half = 2 + 1 = 3 beats = three quarter notes (a full bar of 3/4).',
      why: ['2 ตัวคือค่าตัวขาวธรรมดา ไม่รวมจุด', 'จุดเพิ่มครึ่งหนึ่งของ 2 คือ 1 ไม่ใช่ ½', '4 ตัวคือตัวกลม'],
      whyEn: ['Two is a plain half note without the dot', 'The dot adds half of 2, which is 1 — not ½', 'Four is a whole note'],
      tip: 'โน้ตประจุด = ค่าเดิม × 1½',
      tipEn: 'Dotted note = original value × 1½',
      img: [
        { cap: 'ตัวขาวประจุด = 3 จังหวะ', capEn: 'Dotted half note = 3 beats', n: { time: '3/4', notes: [N('h', 1)] } },
        { cap: '= ตัวขาวโยงกับตัวดำ (2 + 1)', capEn: '= a half note tied to a quarter (2 + 1)', n: { time: '3/4', notes: [N('h'), N('q')], ties: [[0, 1]] } },
      ],
    },
    th03: {
      qAlt: 'Four eighth notes are equal to which note?',
      th: 'เขบ็ต 1 ชั้น 1 ตัว = ½ จังหวะ\nเขบ็ต 4 ตัว = ½ × 4 = 2 จังหวะ\n\nโน้ตที่ยาว 2 จังหวะคือตัวขาว',
      en: 'One eighth note = ½ beat.\nFour eighth notes = ½ × 4 = 2 beats.\n\nThe note lasting 2 beats is a half note.',
      why: ['ตัวดำเท่ากับเขบ็ตแค่ 2 ตัว', 'ตัวกลมเท่ากับเขบ็ต 8 ตัว', 'เขบ็ต 2 ชั้น 4 ตัว = 1 จังหวะ (ตัวดำ)'],
      whyEn: ['A quarter note is only two eighths', 'A whole note is eight eighths', 'Four sixteenths = 1 beat (a quarter note)'],
      tip: 'เขบ็ต 1 ชั้น 2 ตัว = ตัวดำ → 4 ตัว = ตัวขาว',
      tipEn: '2 eighths = 1 quarter → 4 eighths = 1 half',
      img: [
        { cap: 'เขบ็ต 1 ชั้น 4 ตัว (2 จังหวะ)', capEn: 'Four eighth notes (2 beats)', n: { time: '2/4', beam: true, notes: q8(4) } },
        { cap: '= ตัวขาว 1 ตัว', capEn: '= one half note', n: { time: '2/4', notes: [N('h')] } },
      ],
    },
    th04: {
      qAlt: 'What does the time signature 3/4 mean?',
      th: 'อ่านอัตราจังหวะจากบนลงล่าง\n• ตัวเลขบน 3 = ห้องละ 3 จังหวะ\n• ตัวเลขล่าง 4 = โน้ตตัวดำ (quarter note) เป็นหน่วย 1 จังหวะ\n\n3/4 จึงหมายถึงห้องละ 3 จังหวะ จังหวะละตัวดำ นับ "1-2-3 | 1-2-3" เช่นจังหวะวอลซ์',
      en: 'Read the time signature top to bottom.\n• Top 3 = three beats per bar\n• Bottom 4 = the quarter note is one beat\n\nSo 3/4 = three quarter-note beats per bar, counted "1-2-3 | 1-2-3", like a waltz.',
      why: ['ห้องละ 4 จังหวะคือ 4/4', 'ตัวขาวเป็นหน่วยคือ 3/2', 'เขบ็ต 1 ชั้นเป็นหน่วยคือ 3/8'],
      whyEn: ['Four beats per bar is 4/4', 'Half-note beats is 3/2', 'Eighth-note beats is 3/8'],
      tip: 'บน = กี่จังหวะ · ล่าง = โน้ตอะไร (2 ขาว, 4 ดำ, 8 เขบ็ต)',
      tipEn: 'Top = how many beats · bottom = which note (2 half, 4 quarter, 8 eighth)',
      img: [
        { cap: '3/4: ห้องละตัวดำ 3 ตัว', capEn: '3/4: three quarter notes per bar', n: { time: '3/4', notes: [...rep(N('q'), 3), BAR, ...rep(N('q'), 3)] } },
      ],
    },
    th05: {
      qAlt: 'What type of time signature is 6/8?',
      th: '6/8 มีเขบ็ต 1 ชั้น 6 ตัว จับกลุ่มละ 3 ได้ 2 กลุ่ม\n• นับ 2 จังหวะหลัก (จังหวะละตัวดำประจุด) → duple\n• แต่ละจังหวะแบ่งย่อยเป็น 3 → compound\nจึงเป็น compound duple (ผสม 2 จังหวะ)',
      en: '6/8 has six eighth notes in two groups of three.\n• Two main beats (each a dotted quarter) → duple\n• Each beat divides into three → compound\nSo 6/8 is compound duple.',
      why: ['simple duple แต่ละจังหวะแบ่งเป็น 2 เช่น 2/4', 'simple triple คือ 3/4 (เขบ็ต 6 ตัวเหมือนกันแต่จับ 2+2+2)', 'compound triple มีเขบ็ต 9 ตัว คือ 9/8'],
      whyEn: ['Simple duple beats divide into 2, e.g. 2/4', 'Simple triple is 3/4 (six eighths grouped 2+2+2)', 'Compound triple has nine eighths, i.e. 9/8'],
      tip: 'ตัวบน 6, 9, 12 → compound · หาร 3 = จำนวนจังหวะ',
      tipEn: 'Top 6, 9, 12 → compound · divide by 3 for the number of beats',
      img: [
        { cap: '6/8 จับกลุ่ม 3+3', capEn: '6/8 grouped 3+3', n: { time: '6/8', beam: true, groups: ['3/8'], notes: q8(6) } },
        { cap: 'นับ 2 จังหวะ จังหวะละตัวดำประจุด', capEn: 'Two beats, each a dotted quarter', n: { time: '6/8', notes: [N('q', 1), N('q', 1)] } },
      ],
    },
    th06: {
      qAlt: 'What type of time signature is 9/8?',
      th: '9/8 มีเขบ็ต 1 ชั้น 9 ตัว จับกลุ่มละ 3 ได้ 3 กลุ่ม\n• 9 ÷ 3 = 3 จังหวะหลัก → triple\n• แต่ละจังหวะแบ่งเป็น 3 → compound\nจึงเป็น compound triple',
      en: '9/8 has nine eighth notes in three groups of three.\n• 9 ÷ 3 = three beats → triple\n• Each beat divides into three → compound\nSo 9/8 is compound triple.',
      why: ['compound duple คือ 6/8', 'simple triple คือ 3/4 หรือ 3/8', 'compound quadruple คือ 12/8'],
      whyEn: ['Compound duple is 6/8', 'Simple triple is 3/4 or 3/8', 'Compound quadruple is 12/8'],
      tip: '6/8 = 2 จังหวะ · 9/8 = 3 จังหวะ · 12/8 = 4 จังหวะ',
      tipEn: '6/8 = 2 beats · 9/8 = 3 beats · 12/8 = 4 beats',
      img: [
        { cap: '9/8 จับกลุ่ม 3+3+3', capEn: '9/8 grouped 3+3+3', n: { time: '9/8', beam: true, groups: ['3/8'], notes: q8(9) } },
      ],
    },
    th07: {
      qAlt: 'Which time signature is simple triple?',
      th: 'Simple triple = 3 จังหวะต่อห้อง และแต่ละจังหวะแบ่งย่อยเป็น 2\n\n3/4: ตัวดำ 3 ตัว แต่ละตัวแบ่งเป็นเขบ็ต 2 ตัว (จับกลุ่ม 2+2+2) ตรงตามนิยาม\nตัวอย่างอื่น: 3/8, 3/2',
      en: 'Simple triple = three beats per bar, each dividing into two.\n\n3/4: three quarter notes, each splitting into two eighths (grouped 2+2+2).\nOther examples: 3/8, 3/2.',
      why: ['6/8 เป็น compound duple', '9/8 เป็น compound triple (แบ่งย่อยเป็น 3)', '2/4 เป็น simple duple (2 จังหวะ)'],
      whyEn: ['6/8 is compound duple', '9/8 is compound triple (beats divide into 3)', '2/4 is simple duple (two beats)'],
      tip: 'Simple = ตัวบน 2, 3, 4 · Triple = 3 จังหวะ',
      tipEn: 'Simple = top 2, 3, 4 · triple = three beats',
      img: [
        { cap: '3/4: เขบ็ต 6 ตัว จับกลุ่ม 2+2+2 (3 จังหวะ แบ่งเป็น 2)', capEn: '3/4: six eighths grouped 2+2+2 (three beats, each split in two)', n: { time: '3/4', beam: true, groups: ['2/8'], notes: q8(6) } },
      ],
    },
    th08: {
      qAlt: 'What time signature does C with a vertical line (¢, alla breve) stand for?',
      th: '¢ (Cut time / Alla breve) = 2/2\nห้องละ 2 จังหวะ ใช้ตัวขาวเป็นหน่วย ความยาวห้องเท่ากับ 4/4 แต่นับ 2 จังหวะ ทำให้รู้สึกเร็วและเบากว่า\n\nส่วนตัว C เฉย ๆ (Common time) = 4/4',
      en: '¢ (cut time / alla breve) = 2/2.\nTwo half-note beats per bar — the same length as 4/4, but counted in two, so it feels lighter and quicker.\n\nPlain C (common time) = 4/4.',
      why: ['4/4 ใช้ตัว C ที่ไม่มีเส้นขีด', '2/4 ห้องสั้นกว่า (ตัวดำ 2 ตัว)', '3/2 มี 3 จังหวะ'],
      whyEn: ['4/4 is plain C without the line', '2/4 is a shorter bar (two quarters)', '3/2 has three beats'],
      tip: 'ขีดผ่าตัว C = ผ่าครึ่ง 4 จังหวะ เหลือ 2',
      tipEn: 'The line "cuts" four beats in half — two',
      img: [
        { cap: '¢ = 2/2: 2 จังหวะ จังหวะละตัวขาว', capEn: '¢ = 2/2: two half-note beats', n: { time: 'C|', notes: [N('h'), N('h')] } },
        { cap: 'C = 4/4: 4 จังหวะ จังหวะละตัวดำ', capEn: 'C = 4/4: four quarter-note beats', n: { time: 'C', notes: rep(N('q'), 4) } },
      ],
    },
    th09: {
      qAlt: 'In 4/4, a bar already has one quarter note and one half note. Which note completes the bar?',
      th: '4/4 ต้องมี 4 จังหวะต่อห้อง\nมีแล้ว: ตัวดำ (1) + ตัวขาว (2) = 3 จังหวะ\nขาด: 4 − 3 = 1 จังหวะ = ตัวดำ 1 ตัว',
      en: '4/4 needs four beats per bar.\nAlready there: quarter (1) + half (2) = 3 beats.\nMissing: 4 − 3 = 1 beat = one quarter note.',
      why: ['ตัวขาว (2) ทำให้เกินเป็น 5 จังหวะ', 'เขบ็ต (½) ยังขาดอีก ½ จังหวะ', 'ตัวกลม (4) ทำให้เกินเป็น 7 จังหวะ'],
      whyEn: ['A half note (2) makes 5 beats — too many', 'An eighth (½) still leaves ½ beat missing', 'A whole note (4) makes 7 beats — too many'],
      tip: 'นับจังหวะที่มีอยู่ แล้วเอาไปลบจากตัวเลขบน',
      tipEn: 'Add up what is there and subtract from the top number',
      img: [
        { cap: '1 + 2 + 1 = 4 จังหวะ (ตัวดำตัวสุดท้ายคือคำตอบ)', capEn: '1 + 2 + 1 = 4 beats (the last quarter is the answer)', n: { time: '4/4', notes: [N('q'), N('h'), N('q', 0, 'D5')] } },
      ],
    },
    th10: {
      qAlt: 'An eighth-note triplet (three eighth notes) has the same total value as which note?',
      th: 'Triplet = เล่น 3 ตัวในเวลาของโน้ตชนิดเดียวกัน 2 ตัว\n\nเขบ็ต 1 ชั้นปกติ 2 ตัว = ตัวดำ 1 ตัว\nเขบ็ตสามพยางค์ 3 ตัว (มีเลข 3) จึงยาวเท่าตัวดำ 1 ตัว เพียงแบ่งจังหวะเป็น 3 ส่วนเท่ากัน',
      en: 'A triplet = three notes in the time of two of the same kind.\n\nTwo ordinary eighths = one quarter note,\nso an eighth-note triplet (marked "3") also lasts one quarter — the beat is just divided into three.',
      why: ['ตัวดำประจุด = เขบ็ตปกติ 3 ตัว (ไม่มีเลข 3)', 'ตัวขาว = เขบ็ต 4 ตัว', 'ยาวเกินไป (2 จังหวะ)'],
      whyEn: ['A dotted quarter = three ordinary eighths (no "3")', 'A half note = four eighths', 'Far too long (2 beats)'],
      tip: 'เห็นเลข 3 บนเขบ็ต = รวมกันยาว 1 จังหวะ (ใน 2/4, 3/4, 4/4)',
      tipEn: 'A "3" over eighths = one beat in total (in 2/4, 3/4, 4/4)',
      img: [
        { cap: 'จังหวะ 1: เขบ็ตสามพยางค์ = จังหวะ 2: ตัวดำ', capEn: 'Beat 1: eighth triplet = beat 2: quarter note', n: { time: '2/4', beam: true, tuplets: [{ start: 0, count: 3 }], notes: [...q8(3), N('q')] } },
      ],
    },
    th11: {
      qAlt: 'What does a tie joining two notes of the same pitch do?',
      th: 'เส้นโยง (Tie) เชื่อมโน้ต "ระดับเสียงเดียวกัน" ให้รวมความยาวเป็นเสียงเดียว เล่นแค่ตัวแรกแล้วลากยาวต่อโดยไม่เป่าหรือดีดซ้ำ\n\nมักใช้เมื่อเสียงยาวข้ามเส้นกั้นห้อง หรือเมื่อไม่มีโน้ตตัวเดียวที่ยาวพอดี\n\nต่างจากเส้นเชื่อมเสียง (Slur) ที่ลากคร่อมโน้ต "ต่างระดับเสียง" ให้เล่นต่อเนื่อง (legato)',
      en: 'A tie joins two notes of the same pitch into one longer sound: play the first and hold through the second without re-attacking.\n\nTies are used across barlines or when no single note has the right length.\n\nA slur, by contrast, connects different pitches to be played smoothly (legato).',
      why: ['Tie ไม่ได้สั่งให้เล่นสั้น (นั่นคือ staccato)', 'การเล่นต่อเนื่องหลายเสียงคือหน้าที่ของ slur', 'Tie ไม่เกี่ยวกับความดัง'],
      whyEn: ['A tie does not mean short (that is staccato)', 'Smooth playing of different notes is a slur', 'A tie has nothing to do with loudness'],
      tip: 'เสียงเดียวกัน = Tie (รวมค่า) · ต่างเสียง = Slur (เล่นเชื่อม)',
      tipEn: 'Same pitch = tie (add values) · different pitches = slur (smooth)',
      img: [
        { cap: 'ตัวขาวโยงข้ามห้องไปตัวดำ = เสียงเดียวยาว 3 จังหวะ', capEn: 'Half note tied across the barline to a quarter = one 3-beat sound', n: { time: '4/4', notes: [N('q', 0, 'G4'), N('q', 0, 'A4'), N('h', 0, 'B4'), BAR, N('q', 0, 'B4'), N('h', 1, 'G4')], ties: [[2, 4]] } },
      ],
    },
    th12: {
      qAlt: 'Accenting a weak beat or an off-beat, making the rhythm feel "off", is called…',
      th: 'Syncopation (การเน้นเหลื่อมจังหวะ) คือการย้ายน้ำหนักไปอยู่ที่จังหวะอ่อนหรือระหว่างจังหวะ แทนที่จะอยู่บนจังหวะหนักตามปกติ\n\nตัวอย่างคลาสสิก: เขบ็ต–ตัวดำ–เขบ็ต ตัวดำตรงกลางเริ่ม "ระหว่าง" จังหวะ 1 กับ 2 แล้วลากข้ามจังหวะ 2 ไป จึงรู้สึกว่าเสียงมาก่อนจังหวะ พบมากในแจ๊ส ละติน และเพลงป๊อป',
      en: 'Syncopation moves the accent onto a weak beat or between beats instead of the normal strong beat.\n\nClassic pattern: eighth–quarter–eighth. The middle quarter starts between beats 1 and 2 and holds over beat 2, so it feels "ahead" of the beat. Common in jazz, Latin and pop.',
      why: ['Anacrusis คือโน้ตนำก่อนห้องแรก', 'Hemiola คือการเปลี่ยนความรู้สึกจาก 3 จังหวะเป็น 2 (หรือกลับกัน) ชั่วคราว', 'Rubato คือการยืด–หดความเร็วอย่างอิสระ'],
      whyEn: ['Anacrusis is a pick-up before the first full bar', 'Hemiola is a temporary shift between groupings of 3 and 2', 'Rubato is flexible stretching of tempo'],
      tip: 'เสียงเริ่ม "ระหว่าง" จังหวะแล้วลากข้ามจังหวะหนัก = syncopation',
      tipEn: 'A note starting between beats and held over a strong beat = syncopation',
      img: [
        { cap: '2/4: เขบ็ต–ตัวดำ–เขบ็ต ตัวดำเริ่มก่อนจังหวะ 2', capEn: '2/4: eighth–quarter–eighth — the quarter begins before beat 2', n: { time: '2/4', notes: [N('8', 0, 'G4'), N('q', 0, 'B4'), N('8', 0, 'G4'), BAR, N('h', 0, 'C5')] } },
      ],
    },
    th13: {
      qAlt: 'An incomplete opening bar (notes before the first strong beat) is called…',
      th: 'Anacrusis หรือ Upbeat / Pick-up คือโน้ตที่นำเข้ามาก่อนจังหวะหนักแรกของเพลง ห้องแรกจึงไม่เต็มห้อง\n\nค่าที่ขาดไปมักถูกหักออกจากห้องสุดท้าย เพื่อให้ห้องแรก + ห้องสุดท้ายรวมกันได้ 1 ห้องเต็ม เช่น เพลง Happy Birthday เริ่มด้วย anacrusis',
      en: 'An anacrusis (upbeat / pick-up) is one or more notes before the first strong beat, so the opening bar is incomplete.\n\nThe missing value is usually taken from the last bar, so first + last bar make one complete bar. "Happy Birthday" starts with an anacrusis.',
      why: ['Coda คือท่อนจบ', 'Fermata คือเครื่องหมายให้ลากเสียงยาวตามใจ', 'Downbeat คือจังหวะหนักแรกของห้อง (ตรงข้ามกับ upbeat)'],
      whyEn: ['A coda is the ending section', 'A fermata means hold the note longer', 'A downbeat is the strong first beat (the opposite of an upbeat)'],
      tip: 'Ana-crusis = "นำ" ก่อนจังหวะหนัก',
      tipEn: 'Anacrusis = notes that lead in before the downbeat',
      img: [
        { cap: '3/4: ตัวดำ 1 ตัวนำก่อนเส้นกั้นห้อง (anacrusis) แล้วเข้าห้องเต็ม', capEn: '3/4: one quarter-note pick-up before the barline, then a full bar', n: { time: '3/4', notes: [N('q', 0, 'D4'), BAR, N('q', 0, 'G4'), N('q', 0, 'A4'), N('q', 0, 'B4')] } },
      ],
    },
    th14: {
      qAlt: 'This bar is in 3/4. How many beats are missing?',
      th: '3/4 ต้องมี 3 จังหวะต่อห้อง\nในห้องมี: ตัวดำ (1) + เขบ็ต 2 ตัว (½ + ½ = 1) = 2 จังหวะ\nขาด: 3 − 2 = 1 จังหวะ',
      en: '3/4 needs three beats per bar.\nIn the bar: quarter (1) + two eighths (½ + ½ = 1) = 2 beats.\nMissing: 3 − 2 = 1 beat.',
      why: ['รวมได้แค่ 2 จังหวะ ยังไม่ครบ 3', 'ลืมนับว่าเขบ็ต 2 ตัวรวมกันได้ 1 จังหวะ', 'นับเขบ็ต 2 ตัวเป็นแค่ ½ จังหวะ'],
      whyEn: ['It only adds up to 2 beats, not 3', 'It forgets that two eighths make one beat', 'It counts the two eighths as only ½ beat'],
      tip: 'เขบ็ต 1 ชั้นที่โยงคานคู่กัน 2 ตัว = 1 จังหวะ',
      tipEn: 'A beamed pair of eighths = one beat',
      img: [
        { cap: 'เติมตัวดำอีก 1 ตัวจึงครบ 3 จังหวะ', capEn: 'Add one more quarter to make 3 beats', n: { time: '3/4', beam: true, notes: [N('q', 0, 'G4'), N('8', 0, 'A4'), N('8', 0, 'B4'), N('q', 0, 'C5')] } },
      ],
    },
    th15: {
      qAlt: 'Which time signature should this bar use?',
      th: 'รวมค่าโน้ตในห้อง:\nตัวขาว (2) + ตัวดำ (1) + เขบ็ต 2 ตัว (1) = 4 จังหวะ หน่วยเป็นตัวดำ\n\nห้องละ 4 จังหวะ จังหวะละตัวดำ = 4/4',
      en: 'Add up the bar:\nhalf (2) + quarter (1) + two eighths (1) = 4 quarter-note beats.\n\nFour quarter-note beats per bar = 4/4.',
      why: ['3/4 รับได้แค่ 3 จังหวะ', '2/4 รับได้แค่ 2 จังหวะ', '6/8 = เขบ็ต 6 ตัว (3 ตัวดำ) ไม่พอ'],
      whyEn: ['3/4 holds only 3 beats', '2/4 holds only 2 beats', '6/8 = six eighths (3 quarters) — not enough'],
      tip: 'รวมจังหวะทั้งห้อง = ตัวเลขบน (ถ้านับเป็นตัวดำ ตัวล่าง = 4)',
      tipEn: 'Total beats = top number (counting in quarters, bottom = 4)',
      img: [
        { cap: '2 + 1 + ½ + ½ = 4 จังหวะ → 4/4', capEn: '2 + 1 + ½ + ½ = 4 beats → 4/4', n: { time: '4/4', beam: true, notes: [N('h', 0, 'E4'), N('q', 0, 'F4'), N('8', 0, 'G4'), N('8', 0, 'A4')] } },
      ],
    },
  });

  // ผูกเฉลยละเอียดเข้ากับข้อในคลัง (ทำงานเมื่อมีคลังในเครื่อง — ใช้ตอนอัปโหลด/ดูแบบออฟไลน์)
  Object.values(window.BANKS || {}).forEach((bank) => bank.forEach((q) => { if (window.EXPLAIN[q.id]) q.ex = window.EXPLAIN[q.id]; }));
})();
