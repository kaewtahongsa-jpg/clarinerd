window.A14_WHY_EN = {"a1t01": ["Slow is adagio or lento", "At a walking pace is andante", "Getting slower is rallentando or ritardando"], "a1t02": ["Very fast is presto", "Smoothly is legato", "Held back is ritenuto"], "a1t03": ["Detached is staccato", "Loud is forte", "Gradually faster is accelerando"], "a1t04": ["Gradually getting faster is accelerando", "Gradually getting louder is crescendo", "In time is a tempo"], "a1t05": ["Repeat from the sign is dal segno (D.S.)", "The end is fine", "At the original speed is a tempo"], "a1t06": ["Very quiet is pianissimo (pp)", "Moderately loud is mezzo forte (mf)", "Loud is forte (f)"], "a2t01": ["Very slow is largo or grave", "Moderately is moderato", "Sweetly is dolce"], "a2t02": ["Little is poco", "Not is non", "More is più"], "a2t03": ["Less is meno", "Very is molto", "Always is sempre"], "a2t04": ["Very quiet is pianissimo (pp)", "Gradually louder is crescendo", "Smoothly is legato"], "a2t05": ["Very fast is presto", "Getting slower is rallentando", "At the original speed is a tempo"], "a2t06": ["Very much is molto", "Always is sempre", "Without is senza"], "a3t01": ["Loud and forceful is con forza", "Sad is triste or mesto", "Majestic is maestoso"], "a3t02": ["Playful is scherzando or giocoso", "Calm is tranquillo", "Lively is vivace"], "a3t03": ["Without is senza", "Suddenly is subito", "Less is meno"], "a3t04": ["With is con", "Always is sempre", "Very is molto"], "a3t05": ["Gradually is poco a poco", "Always is sempre", "A little is poco"], "a3t06": ["In a singing style is cantabile", "Held back is ritenuto", "Detached is staccato"], "a4t01": ["Detached is staccato", "Very quickly is presto", "Dying away is morendo"], "a4t02": ["Heavy is pesante", "Broadening is allargando", "With passion is appassionato"], "a4t03": ["In strict time is tempo giusto", "Very fast is presto", "Repeats are shown by repeat signs"], "a4t04": ["Very is molto", "Without is senza", "Always is sempre"], "a4t05": ["Semplice means plain, the opposite of ornamented", "Heavy is pesante", "Agitated is agitato"], "a4t06": ["Getting louder is crescendo", "Getting faster is accelerando", "With fire is con fuoco"]};
/* =========================================================
   คลังข้อสอบ ABRSM Theory Grade 1–4 (แต่งใหม่ตามหลักสูตร ไม่ได้คัดลอกข้อสอบจริง)
   โจทย์ภาษาอังกฤษแบบข้อสอบจริง · เฉลยสองภาษาในตัว (ex) · c[0] = คำตอบที่ถูก
   tag: 'G{เกรด} {หัวข้อ}'  หัวข้อ = Rhythm | Pitch | Keys & intervals | Terms & signs | Music in context
   ========================================================= */
window.BANKS = window.BANKS || {};
(() => {
  const N = (k, dur, dots) => ({ keys: [k], dur: dur || 'w', ...(dots ? { dots } : {}) });
  const BAR = { bar: true };
  const q = (id, tag, text, c, ex, notation) => ({ id, tag, q: text, c, ex, ...(notation ? { notation } : {}) });
  // ศัพท์: term(id, เกรด, คำ, ความหมายอังกฤษถูก, [ผิด x3], ไทย, เหตุผลไทย[3], เคล็ดลับ)
  const term = (id, g, word, right, wrongs, th, whyTh, tip, tipEn) => q(id, `G${g} Terms & signs`, `What does “${word}” mean?`, [right, ...wrongs], {
    qAlt: `“${word}” หมายความว่าอย่างไร`,
    th, en: `${word} = ${right}.`,
    why: whyTh, whyEn: (window.A14_WHY_EN || {})[id] || wrongs.map((w) => `“${w}” is a different term`),
    tip, tipEn: tipEn || tip,
  });

  window.BANKS.abrsm14 = [
    /* =================================== GRADE 1 =================================== */
    q('a1r01', 'G1 Rhythm', 'How many crotchet beats are there in a semibreve?', ['4', '2', '3', '1'], {
      qAlt: 'ตัวกลม (semibreve) มีกี่จังหวะตัวดำ', th: 'semibreve (ตัวกลม) = 2 minims (ตัวขาว) = 4 crotchets (ตัวดำ)', en: 'A semibreve = 2 minims = 4 crotchets.',
      why: ['2 คือค่าของ minim', '3 คือค่าของ dotted minim', '1 คือค่าของ crotchet'], whyEn: ['2 is a minim', '3 is a dotted minim', '1 is a crotchet'],
      tip: 'semibreve 4 · minim 2 · crotchet 1 · quaver ½', tipEn: 'semibreve 4 · minim 2 · crotchet 1 · quaver ½',
    }),
    q('a1r02', 'G1 Rhythm', 'Which time signature means three crotchet beats in a bar?', ['3/4', '3/8', '2/4', '4/3'], {
      qAlt: 'อัตราจังหวะใดหมายถึงห้องละ 3 จังหวะตัวดำ', th: 'ตัวเลขบน 3 = 3 จังหวะ · ตัวเลขล่าง 4 = นับตัวดำ (crotchet) → 3/4', en: 'Top 3 = three beats; bottom 4 = crotchet beats → 3/4.',
      why: ['ล่าง 8 = นับเขบ็ต (quaver)', '2/4 มีแค่ 2 จังหวะ', 'ตัวเลขล่างต้องเป็น 2, 4, 8 …ไม่มี 4/3'], whyEn: ['Bottom 8 = quaver beats', '2/4 has only two beats', 'There is no 4/3 time signature'],
      tip: 'ล่าง 4 = crotchet', tipEn: 'Bottom 4 = crotchet',
    }),
    q('a1r03', 'G1 Rhythm', 'A tie joins two notes of the same pitch. What does it tell the player to do?', ['Play the first note and hold it for the value of both notes', 'Play both notes separately', 'Play the notes short and detached', 'Play the second note louder'], {
      qAlt: 'เส้นโยง (tie) เชื่อมโน้ตเสียงเดียวกันสองตัว ผู้เล่นต้องทำอย่างไร', th: 'tie = เล่นตัวแรกแล้วลากยาวรวมค่าของทั้งสองตัว ไม่เล่นซ้ำ (ต่างจาก slur ที่คร่อมโน้ตต่างระดับเสียง)', en: 'Play the first note and sustain it for both values without replaying (unlike a slur, which covers different pitches).',
      why: ['tie ไม่ให้เล่นซ้ำ', 'สั้นขาดจากกันคือ staccato', 'tie ไม่เกี่ยวกับความดัง'], whyEn: ['A tie means no replay', 'Short and detached is staccato', 'A tie has nothing to do with volume'],
      tip: 'tie = เสียงเดียวกัน + ลากต่อ', tipEn: 'Tie = same pitch, hold on',
      img: [{ cap: 'minim โยงกับ crotchet = 3 จังหวะ', capEn: 'A minim tied to a crotchet = 3 beats', n: { clef: 'treble', time: '3/4', notes: [N('G4', 'h'), N('G4', 'q')], ties: [[0, 1]] } }],
    }),
    q('a1r04', 'G1 Rhythm', 'Which rest is used for a whole bar of silence in 3/4?', ['A semibreve rest', 'A dotted minim rest', 'A minim rest', 'Three crotchet rests'], {
      qAlt: 'ใน 3/4 การเงียบทั้งห้องใช้ตัวหยุดแบบใด', th: 'ABRSM: การเงียบ "ทั้งห้อง" ใช้ตัวหยุดตัวกลม (semibreve rest) ในทุกอัตราจังหวะของเกรดนี้ แม้ห้อง 3/4 จะยาวแค่ 3 จังหวะ', en: 'ABRSM: a whole bar’s silence takes a semibreve rest in every time signature at this grade, even in 3/4.',
      why: ['ไม่ใช้ตัวหยุดตัวขาวประจุดแทนทั้งห้อง', 'minim rest ยาวแค่ 2 จังหวะ', 'ค่ารวมถูก แต่ต้องเขียนเป็นตัวหยุดตัวกลมตัวเดียว'], whyEn: ['A dotted minim rest is not used for a whole bar', 'A minim rest is only 2 beats', 'The total is right but a whole bar takes one semibreve rest'],
      tip: 'เงียบทั้งห้อง = semibreve rest', tipEn: 'Whole bar silent = semibreve rest',
    }),
    q('a1p01', 'G1 Pitch', 'What is the distance between E and F called?', ['A semitone', 'A tone', 'An octave', 'A 3rd'], {
      qAlt: 'ระยะห่างระหว่าง E กับ F เรียกว่าอะไร', th: 'E–F (และ B–C) เป็นคีย์ขาวที่ไม่มีคีย์ดำคั่น จึงห่างกันแค่ครึ่งเสียง (semitone)', en: 'E–F (like B–C) has no black key between, so it is a semitone.',
      why: ['tone = 2 semitones เช่น C–D', 'octave = จาก E ถึง E ถัดไป', '3rd ต้องนับชื่อโน้ตได้ 3 ตัว'], whyEn: ['A tone is two semitones, e.g. C–D', 'An octave is E to the next E', 'A 3rd spans three letter names'],
      tip: 'E–F และ B–C = semitone', tipEn: 'E–F and B–C are semitones',
    }),
    q('a1p02', 'G1 Pitch', 'Which sign cancels a sharp or flat?', ['Natural (♮)', 'Double sharp (𝄪)', 'Sharp (♯)', 'Flat (♭)'], {
      qAlt: 'เครื่องหมายใดยกเลิกชาร์ปหรือแฟลต', th: 'เนเชอรัล (♮) ทำให้โน้ตกลับเป็นเสียงปกติ มีผลจนจบห้อง', en: 'A natural returns the note to its normal pitch until the end of the bar.',
      why: ['ดับเบิลชาร์ปยกขึ้น 2 ครึ่งเสียง', 'ชาร์ปยกขึ้นครึ่งเสียง', 'แฟลตลดลงครึ่งเสียง'], whyEn: ['A double sharp raises two semitones', 'A sharp raises a semitone', 'A flat lowers a semitone'],
      tip: '♮ = รีเซ็ต', tipEn: '♮ = reset',
    }),
    q('a1k01', 'G1 Keys & intervals', 'Which degree of the scale is the tonic?', ['1st', '3rd', '5th', '7th'], {
      qAlt: 'tonic คือขั้นที่เท่าไรของบันไดเสียง', th: 'tonic = ขั้นที่ 1 ของบันไดเสียง เป็นชื่อคีย์และ "บ้าน" ของเพลง', en: 'The tonic is the 1st degree — the note that names the key.',
      why: ['ขั้น 3 = mediant', 'ขั้น 5 = dominant', 'ขั้น 7 = leading note'], whyEn: ['3rd = mediant', '5th = dominant', '7th = leading note'],
      tip: 'Tonic = ขั้น 1', tipEn: 'Tonic = degree 1',
    }),
    q('a1k02', 'G1 Keys & intervals', 'Which major key has one sharp (F♯) in its key signature?', ['G major', 'D major', 'F major', 'C major'], {
      qAlt: 'คีย์เมเจอร์ใดมีชาร์ป 1 ตัว (F♯)', th: 'G major: G A B C D E F♯ G — ชาร์ปตัวเดียว F♯ ซึ่งเป็น leading note ของ G', en: 'G major: G A B C D E F♯ G — one sharp, F♯, the leading note of G.',
      why: ['D major มี 2 ชาร์ป (F♯ C♯)', 'F major มีแฟลต 1 ตัว (B♭)', 'C major ไม่มีเครื่องหมาย'], whyEn: ['D major has two sharps', 'F major has one flat', 'C major has none'],
      tip: '1♯ = G · 2♯ = D · 1♭ = F', tipEn: '1♯ = G · 2♯ = D · 1♭ = F',
      img: [{ cap: 'G major: F♯', capEn: 'G major: F♯', n: { clef: 'treble', key: 'G', notes: [] } }],
    }),
    q('a1k03', 'G1 Keys & intervals', 'Which notes make up the tonic triad of F major?', ['F A C', 'F A♭ C', 'F B♭ D', 'F G A'], {
      qAlt: 'ทรัยแอดโทนิกของ F major ประกอบด้วยโน้ตใด', th: 'ทรัยแอดโทนิก = ขั้นที่ 1–3–5 ของบันไดเสียง: F (1) A (3) C (5)', en: 'The tonic triad uses degrees 1–3–5: F, A, C.',
      why: ['A♭ ทำให้เป็น F minor', 'F B♭ D คือคอร์ด B♭ (พลิกกลับ)', 'F G A เป็นโน้ตเรียงขั้น ไม่ใช่ทรัยแอด'], whyEn: ['A♭ makes it F minor', 'F B♭ D is a B♭ chord', 'F G A are steps, not a triad'],
      tip: 'ทรัยแอด = 1–3–5', tipEn: 'Triad = 1–3–5',
      img: [{ cap: 'F major tonic triad', capEn: 'F major tonic triad', n: { clef: 'treble', key: 'F', notes: [{ keys: ['F4', 'A4', 'C5'], dur: 'w' }] } }],
    }),
    term('a1t01', 1, 'allegro', 'quick, lively', ['slow', 'at a walking pace', 'getting slower'], 'allegro = เร็ว มีชีวิตชีวา', ['ช้าคือ adagio / lento', 'ความเร็วเดินคือ andante', 'ช้าลงคือ rallentando / ritardando'], 'allegro = เร็ว ร่าเริง', 'allegro = fast and lively'),
    term('a1t02', 1, 'andante', 'at a walking pace', ['very fast', 'smoothly', 'held back'], 'andante = ความเร็วระดับเดิน (มาจาก andare = เดิน)', ['เร็วมากคือ presto', 'ราบเรียบคือ legato', 'หน่วงไว้คือ ritenuto'], 'andante = เดิน', 'andante = walking'),
    term('a1t03', 1, 'legato', 'smoothly', ['detached', 'loud', 'gradually faster'], 'legato = เล่นต่อเนื่อง เชื่อมกัน (ตรงข้ามกับ staccato)', ['แยกขาดคือ staccato', 'ดังคือ forte', 'เร็วขึ้นคือ accelerando'], 'legato ↔ staccato', 'legato ↔ staccato'),
    term('a1t04', 1, 'rallentando (rall.)', 'gradually getting slower', ['gradually getting faster', 'gradually getting louder', 'in time'], 'rallentando = ค่อย ๆ ช้าลง (เหมือน ritardando)', ['เร็วขึ้นคือ accelerando', 'ดังขึ้นคือ crescendo', 'กลับความเร็วเดิมคือ a tempo'], 'rall. = rit. = ช้าลง', 'rall. = rit. = slowing down'),
    term('a1t05', 1, 'da capo (D.C.)', 'repeat from the beginning', ['repeat from the sign', 'the end', 'at the same speed'], 'da capo = จากหัว → กลับไปเล่นตั้งแต่ต้น', ['จากเครื่องหมายคือ dal segno (D.S.)', 'จบคือ fine', 'ความเร็วเดิมคือ a tempo'], 'capo = หัว', 'capo = head'),
    term('a1t06', 1, 'mezzo piano (mp)', 'moderately quiet', ['very quiet', 'moderately loud', 'loud'], 'mezzo = ปานกลาง · piano = เบา → mp เบาปานกลาง', ['เบามากคือ pp', 'ดังปานกลางคือ mf', 'ดังคือ f'], 'm = mezzo = กลาง ๆ', 'm = mezzo = moderately'),
    q('a1t07', 'G1 Terms & signs', 'What does the pause sign (fermata, 𝄐) over a note mean?', ['Hold the note longer than its written value', 'Play the note very short', 'Repeat the note', 'Leave the note out'], {
      qAlt: 'เครื่องหมาย pause (ตาไก่) เหนือโน้ตหมายความว่าอย่างไร', th: 'pause / fermata = ลากเสียงนานกว่าค่าที่เขียน นานเท่าไรแล้วแต่ผู้เล่น', en: 'Hold the note longer than written, at the performer’s discretion.',
      why: ['สั้นคือ staccato', 'การซ้ำใช้เครื่องหมายซ้ำ', 'ไม่มีเครื่องหมายสั่งให้ข้ามโน้ต'], whyEn: ['Short is staccato', 'Repeats use repeat signs', 'No sign tells you to leave a note out'],
      tip: 'ตาไก่ = ค้างไว้', tipEn: 'Fermata = hold',
      img: [{ cap: 'pause (fermata)', capEn: 'pause (fermata)', n: { clef: 'treble', notes: [{ keys: ['C5'], dur: 'w', art: 'a@a' }] } }],
    }),

    /* =================================== GRADE 2 =================================== */
    q('a2r01', 'G2 Rhythm', 'A quaver triplet (three quavers marked “3”) lasts as long as…', ['one crotchet', 'one dotted crotchet', 'one minim', 'three crotchets'], {
      qAlt: 'triplet ของเขบ็ต (เขบ็ต 3 ตัวมีเลข 3) ยาวเท่ากับ…', th: 'triplet = เล่น 3 ตัวในเวลาของ 2 ตัว · เขบ็ตปกติ 2 ตัว = ตัวดำ 1 ตัว → triplet ก็ยาวเท่าตัวดำ 1 ตัว', en: 'A triplet is three in the time of two; two quavers = one crotchet, so the triplet lasts one crotchet.',
      why: ['dotted crotchet = เขบ็ตปกติ 3 ตัว (ไม่มีเลข 3)', 'minim = เขบ็ต 4 ตัว', 'ยาวเกินไปมาก'], whyEn: ['A dotted crotchet is three ordinary quavers', 'A minim is four quavers', 'Far too long'],
      tip: 'triplet = 3 ในที่ของ 2', tipEn: 'Triplet = 3 in the time of 2',
      img: [{ cap: 'triplet (จังหวะ 1) = crotchet (จังหวะ 2)', capEn: 'Triplet (beat 1) = crotchet (beat 2)', n: { clef: 'treble', time: '2/4', beam: true, tuplets: [{ start: 0, count: 3 }], notes: [N('B4', '8'), N('B4', '8'), N('B4', '8'), N('B4', 'q')] } }],
    }),
    q('a2r02', 'G2 Rhythm', 'How many semiquavers equal a dotted crotchet?', ['6', '4', '3', '8'], {
      qAlt: 'เขบ็ต 2 ชั้นกี่ตัว เท่ากับตัวดำประจุด', th: 'dotted crotchet = 1½ จังหวะ · semiquaver = ¼ จังหวะ → 1½ ÷ ¼ = 6', en: 'Dotted crotchet = 1½ beats; semiquaver = ¼ → 1½ ÷ ¼ = 6.',
      why: ['4 ตัว = crotchet ธรรมดา', '3 ตัว = เท่ากับ quaver 1 ตัวครึ่ง', '8 ตัว = minim'], whyEn: ['Four = a plain crotchet', 'Three = ¾ beat', 'Eight = a minim'],
      tip: 'แปลงเป็นจังหวะแล้วหาร', tipEn: 'Convert to beats, then divide',
    }),
    q('a2p01', 'G2 Pitch', 'In the treble clef, which note is written on the second ledger line above the stave?', ['C', 'A', 'B', 'D'], {
      qAlt: 'ในกุญแจซอล โน้ตบนเส้นน้อยเส้นที่ 2 เหนือบรรทัดคือโน้ตอะไร', th: 'เส้นที่ 5 = F → เหนือเส้น 5 = G → เส้นน้อยเส้นที่ 1 = A → ถัดไป B → เส้นน้อยเส้นที่ 2 = C (C6)', en: 'Line 5 = F → G → ledger 1 = A → B → ledger 2 = C.',
      why: ['A อยู่บนเส้นน้อยเส้นที่ 1', 'B อยู่ระหว่างเส้นน้อยเส้นที่ 1 กับ 2', 'D อยู่เหนือเส้นน้อยเส้นที่ 2'], whyEn: ['A is on ledger line 1', 'B is between ledger lines 1 and 2', 'D is above ledger line 2'],
      tip: 'ไล่ต่อจากเส้นที่ 5 (F) ทีละขั้น', tipEn: 'Step on from line 5 (F)',
    }, { clef: 'treble', notes: [N('C6')] }),
    q('a2k01', 'G2 Keys & intervals', 'What is the relative minor of C major?', ['A minor', 'C minor', 'E minor', 'D minor'], {
      qAlt: 'relative minor ของ C major คือคีย์อะไร', th: 'relative minor ใช้กุญแจเสียงเดียวกัน อยู่ต่ำกว่าโทนิกเมเจอร์ 3 ครึ่งเสียง (ขั้นที่ 6): C → A · ทั้งคู่ไม่มีเครื่องหมาย', en: 'The relative minor shares the key signature, 3 semitones below (degree 6): C → A; neither has sharps or flats.',
      why: ['C minor เป็น tonic minor (โทนิกเดียวกัน) มี 3 แฟลต', 'E minor มี 1 ชาร์ป', 'D minor มี 1 แฟลต'], whyEn: ['C minor shares the tonic and has 3 flats', 'E minor has 1 sharp', 'D minor has 1 flat'],
      tip: 'เมเจอร์ → ลง 3 ครึ่งเสียง = relative minor', tipEn: 'Major → down 3 semitones = relative minor',
    }),
    q('a2k02', 'G2 Keys & intervals', 'In the harmonic minor scale, which degree is raised by a semitone?', ['The 7th', 'The 6th', 'The 3rd', 'The 6th and 7th'], {
      qAlt: 'ในบันไดเสียงฮาร์โมนิกไมเนอร์ ขั้นใดถูกยกขึ้นครึ่งเสียง', th: 'harmonic minor ยกขั้นที่ 7 ขึ้นครึ่งเสียง เพื่อให้เป็น leading note เช่น A harmonic minor มี G♯', en: 'The harmonic minor raises the 7th to make a leading note — A harmonic minor has G♯.',
      why: ['ยกเฉพาะขั้น 6 ไม่ใช่รูปแบบมาตรฐาน', 'ขั้น 3 ที่ต่ำคือเอกลักษณ์ของไมเนอร์', 'ยกทั้ง 6 และ 7 คือ melodic minor ขาขึ้น'], whyEn: ['Raising only the 6th is not a standard form', 'The low 3rd defines minor', 'Raising 6 and 7 is the ascending melodic minor'],
      tip: 'harmonic = ยก 7 · melodic = ยก 6, 7 (ขาขึ้น)', tipEn: 'Harmonic = raise 7 · melodic = raise 6 and 7 going up',
      img: [{ cap: 'A harmonic minor: G♯', capEn: 'A harmonic minor: G♯', n: { clef: 'treble', notes: ['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G#5', 'A5'].map((k) => N(k, 'q')) } }],
    }),
    q('a2k03', 'G2 Keys & intervals', 'Which major key has two flats?', ['B♭ major', 'E♭ major', 'F major', 'D major'], {
      qAlt: 'คีย์เมเจอร์ใดมีแฟลต 2 ตัว', th: 'แฟลต 2 ตัว = B♭ E♭ · วิธีลัด: แฟลตตัวรองสุดท้าย (B♭) คือชื่อคีย์ → B♭ major', en: 'Two flats = B♭ E♭; the second-to-last flat (B♭) names the key → B♭ major.',
      why: ['E♭ major มี 3 แฟลต', 'F major มี 1 แฟลต', 'D major มี 2 ชาร์ป (ไม่ใช่แฟลต)'], whyEn: ['E♭ major has 3 flats', 'F major has 1 flat', 'D major has 2 sharps'],
      tip: 'แฟลตรองสุดท้าย = ชื่อคีย์', tipEn: 'Second-to-last flat = the key',
    }),
    term('a2t01', 2, 'presto', 'very fast', ['very slow', 'moderately', 'sweetly'], 'presto = เร็วมาก (เร็วกว่า allegro)', ['ช้ามากคือ largo / grave', 'ปานกลางคือ moderato', 'อ่อนหวานคือ dolce'], 'presto = เร็วที่สุด', 'presto = very fast'),
    term('a2t02', 2, 'molto', 'very, much', ['little', 'not', 'more'], 'molto = มาก เช่น molto rit. = ช้าลงมาก', ['น้อยคือ poco', 'ไม่คือ non', 'มากขึ้นคือ più'], 'molto ↔ poco', 'molto ↔ poco'),
    term('a2t03', 2, 'più', 'more', ['less', 'very', 'always'], 'più = มากขึ้น เช่น più mosso = เร็วขึ้น', ['น้อยลงคือ meno', 'มากคือ molto', 'เสมอคือ sempre'], 'più ↔ meno', 'più ↔ meno'),
    term('a2t04', 2, 'sforzando (sf, sfz)', 'forced, accented', ['very quiet', 'gradually louder', 'smoothly'], 'sforzando = เน้นแรงทันทีที่โน้ตนั้น', ['เบามากคือ pp', 'ดังขึ้นทีละน้อยคือ cresc.', 'ราบเรียบคือ legato'], 'sfz = กระแทกตัวเดียว', 'sfz = a sudden accent'),
    term('a2t05', 2, 'larghetto', 'rather slow (not as slow as largo)', ['very fast', 'getting slower', 'at the same speed'], 'larghetto = ค่อนข้างช้า (-etto = ย่อลง จึงช้าน้อยกว่า largo)', ['เร็วมากคือ presto', 'ช้าลงคือ rall.', 'ความเร็วเดิมคือ a tempo'], '-etto/-ino = ลดระดับลง', '-etto / -ino = "a little"'),
    term('a2t06', 2, 'non troppo', 'not too much', ['very much', 'always', 'without'], 'non = ไม่ · troppo = มากเกินไป → ไม่มากเกินไป', ['มากคือ molto', 'เสมอคือ sempre', 'ไม่มีคือ senza'], 'allegro non troppo = เร็วแต่ไม่มาก', 'allegro non troppo = fast but not too fast'),

    /* =================================== GRADE 3 =================================== */
    q('a3r01', 'G3 Rhythm', 'Describe the time signature 6/8.', ['Compound duple', 'Simple duple', 'Compound triple', 'Simple triple'], {
      qAlt: 'อัตราจังหวะ 6/8 จัดเป็นประเภทใด', th: '6/8: เขบ็ต 6 ตัวจับกลุ่มละ 3 = 2 จังหวะ (ตัวดำประจุด) → แบ่งย่อยเป็น 3 = compound · 2 จังหวะ = duple', en: '6/8: six quavers in two groups of three → 2 dotted-crotchet beats, each divided in three = compound duple.',
      why: ['simple duple เช่น 2/4 แต่ละจังหวะแบ่งเป็น 2', 'compound triple คือ 9/8', 'simple triple คือ 3/4 (เขบ็ต 6 ตัวเหมือนกันแต่จับกลุ่ม 2+2+2)'], whyEn: ['Simple duple (2/4) beats divide in two', 'Compound triple is 9/8', 'Simple triple is 3/4 (six quavers grouped 2+2+2)'],
      tip: 'บน 6/9/12 = compound · หาร 3 = จำนวนจังหวะ', tipEn: 'Top 6/9/12 = compound; divide by 3 for the beats',
      img: [{ cap: '6/8 = 3+3', capEn: '6/8 = 3+3', n: { clef: 'treble', time: '6/8', beam: true, groups: ['3/8'], notes: Array.from({ length: 6 }, () => N('B4', '8')) } }, { cap: 'เทียบ 3/4 = 2+2+2', capEn: 'Compare 3/4 = 2+2+2', n: { clef: 'treble', time: '3/4', beam: true, groups: ['2/8'], notes: Array.from({ length: 6 }, () => N('B4', '8')) } }],
    }),
    q('a3r02', 'G3 Rhythm', 'Which time signature has three minim beats in a bar?', ['3/2', '3/4', '6/4', '3/8'], {
      qAlt: 'อัตราจังหวะใดมีห้องละ 3 จังหวะตัวขาว', th: 'ตัวเลขล่าง 2 = ตัวขาว (minim) เป็นหน่วย · บน 3 = 3 จังหวะ → 3/2', en: 'Bottom 2 = minim beats; top 3 = three beats → 3/2.',
      why: ['3/4 นับตัวดำ', '6/4 เป็น compound duple (ตัวขาวประจุด 2 จังหวะ)', '3/8 นับเขบ็ต'], whyEn: ['3/4 counts crotchets', '6/4 is compound duple', '3/8 counts quavers'],
      tip: 'ล่าง 2 = minim', tipEn: 'Bottom 2 = minim',
    }),
    q('a3r03', 'G3 Rhythm', 'How many demisemiquavers equal one quaver?', ['4', '2', '8', '16'], {
      qAlt: 'เขบ็ต 3 ชั้นกี่ตัว เท่ากับเขบ็ต 1 ชั้น 1 ตัว', th: 'quaver → 2 semiquavers → 4 demisemiquavers (แต่ละขั้นแบ่งครึ่ง)', en: 'quaver → 2 semiquavers → 4 demisemiquavers.',
      why: ['2 ตัวคือจำนวน semiquaver', '8 ตัวเท่ากับ crotchet', '16 ตัวเท่ากับ minim'], whyEn: ['Two is the number of semiquavers', 'Eight make a crotchet', 'Sixteen make a minim'],
      tip: 'เพิ่มหาง 1 ชั้น = จำนวน ×2', tipEn: 'One more flag = twice as many',
    }),
    q('a3p01', 'G3 Pitch', 'A melody written in the treble clef is rewritten an octave lower in the bass clef. Which statement is true?', ['It sounds an octave lower, with the same note names', 'It sounds at the same pitch', 'Every note name changes', 'It sounds two octaves lower'], {
      qAlt: 'ทำนองในกุญแจซอลถูกเขียนใหม่ต่ำลง 1 ออกเทฟในกุญแจฟา ข้อใดถูก', th: 'ทรานสโพสลง 1 ออกเทฟ: ชื่อโน้ตทุกตัวเหมือนเดิม แต่เสียงต่ำลง 1 ออกเทฟ (ทักษะใหม่ของเกรด 3)', en: 'Transposing down an octave keeps every note name but sounds an octave lower (a Grade 3 skill).',
      why: ['ต่ำลง 1 ออกเทฟ เสียงจึงไม่เท่าเดิม', 'ชื่อโน้ตไม่เปลี่ยน', 'ลงแค่ 1 ออกเทฟ'], whyEn: ['An octave lower is not the same pitch', 'Note names stay the same', 'Only one octave lower'],
      tip: 'ย้ายออกเทฟ = ชื่อเดิม ตำแหน่งใหม่', tipEn: 'Octave transposition = same names, new positions',
      img: [{ cap: 'C D E ในกุญแจซอล', capEn: 'C D E in the treble clef', n: { clef: 'treble', notes: ['C5', 'D5', 'E5'].map((k) => N(k, 'q')) } }, { cap: 'ต่ำลง 1 ออกเทฟในกุญแจฟา: C D E เหมือนเดิม', capEn: 'An octave lower in the bass clef: still C D E', n: { clef: 'bass', notes: ['C4', 'D4', 'E4'].map((k) => N(k, 'q')) } }],
    }),
    q('a3k01', 'G3 Keys & intervals', 'Which minor key has four sharps?', ['C♯ minor', 'F♯ minor', 'G♯ minor', 'B minor'], {
      qAlt: 'คีย์ไมเนอร์ใดมีชาร์ป 4 ตัว', th: '4 ชาร์ป = E major (ชาร์ปตัวสุดท้าย D♯ + ครึ่งเสียง = E) → relative minor ต่ำลง 3 ครึ่งเสียง = C♯ minor', en: 'Four sharps = E major; its relative minor, 3 semitones lower, is C♯ minor.',
      why: ['F♯ minor มี 3 ชาร์ป', 'G♯ minor มี 5 ชาร์ป', 'B minor มี 2 ชาร์ป'], whyEn: ['F♯ minor has 3 sharps', 'G♯ minor has 5', 'B minor has 2'],
      tip: 'หาเมเจอร์ก่อน แล้วลง 3 ครึ่งเสียง', tipEn: 'Find the major first, then go down 3 semitones',
    }),
    q('a3k02', 'G3 Keys & intervals', 'In a major key, the interval from the tonic up to the 6th degree is a…', ['major 6th', 'minor 6th', 'perfect 6th', 'augmented 6th'], {
      qAlt: 'ในคีย์เมเจอร์ ขั้นคู่จากโทนิกขึ้นไปขั้นที่ 6 คือ…', th: 'ขั้นคู่เหนือโทนิกในบันไดเสียงเมเจอร์: 2, 3, 6, 7 = major · 4, 5, 8 = perfect → ขั้นที่ 6 = major 6th', en: 'Above the tonic of a major scale: 2nd, 3rd, 6th, 7th are major; 4th, 5th, octave perfect.',
      why: ['minor 6th พบในไมเนอร์คีย์', 'คู่ 6 ไม่มีชนิด perfect', 'augmented 6th ไม่อยู่ในบันไดเสียงเมเจอร์'], whyEn: ['A minor 6th occurs in minor keys', '6ths are never perfect', 'An augmented 6th is not in a major scale'],
      tip: 'เมเจอร์สเกล = major หรือ perfect ทุกขั้น', tipEn: 'Major scale = all major or perfect',
    }),
    term('a3t01', 3, 'dolce', 'sweet, soft', ['loud and forceful', 'sad', 'majestic'], 'dolce = อ่อนหวาน นุ่มนวล', ['ดังมีพลังคือ con forza', 'เศร้าคือ triste', 'สง่าคือ maestoso'], 'dolce = หวาน', 'dolce = sweet'),
    term('a3t02', 3, 'maestoso', 'majestic', ['playful', 'calm', 'lively'], 'maestoso = สง่างาม ยิ่งใหญ่', ['ขี้เล่นคือ scherzando / giocoso', 'สงบคือ tranquillo', 'มีชีวิตชีวาคือ vivace'], 'maestoso ↔ majesty', 'maestoso ↔ "majesty"'),
    term('a3t03', 3, 'sempre', 'always', ['without', 'suddenly', 'less'], 'sempre = เสมอ เช่น sempre legato = ต่อเนื่องตลอด', ['ไม่มีคือ senza', 'ทันทีคือ subito', 'น้อยลงคือ meno'], 'sempre = ตลอด', 'sempre = always'),
    term('a3t04', 3, 'senza', 'without', ['with', 'always', 'very'], 'senza = ไม่มี / ปราศจาก เช่น senza sordino = ไม่ใส่ mute', ['กับคือ con', 'เสมอคือ sempre', 'มากคือ molto'], 'senza ↔ con', 'senza ↔ con'),
    term('a3t05', 3, 'subito', 'suddenly', ['gradually', 'always', 'a little'], 'subito = ทันที เช่น subito p = เบาลงทันที', ['ค่อย ๆ คือ poco a poco', 'เสมอคือ sempre', 'นิดหน่อยคือ poco'], 'subito = ฉับพลัน', 'subito = at once'),
    term('a3t06', 3, 'simile', 'in the same way', ['in a singing style', 'held back', 'detached'], 'simile = เล่นต่อไปในแบบเดียวกัน (มักเขียนแทนการเขียนเครื่องหมายซ้ำ ๆ)', ['แบบร้องเพลงคือ cantabile', 'หน่วงไว้คือ ritenuto', 'แยกขาดคือ staccato'], 'simile ↔ similar', 'simile ↔ "similar"'),

    /* =================================== GRADE 4 =================================== */
    q('a4r01', 'G4 Rhythm', 'A duplet in 6/8 means…', ['two notes played in the time of three of the same kind', 'three notes in the time of two', 'two notes played together', 'a note held for two bars'], {
      qAlt: 'duplet ใน 6/8 หมายถึง…', th: 'duplet (เลข 2) ใช้ใน compound time: เล่น 2 ตัวในเวลาของโน้ตชนิดเดียวกัน 3 ตัว เช่น เขบ็ต 2 ตัวกินเวลาตัวดำประจุด 1 จังหวะ', en: 'A duplet (marked 2), used in compound time: two notes in the time of three of the same kind.',
      why: ['3 ในเวลา 2 คือ triplet', 'เล่นพร้อมกันคือคู่เสียง', 'ไม่เกี่ยวกับความยาวหลายห้อง'], whyEn: ['Three in two is a triplet', 'Together is an interval', 'Not about holding for bars'],
      tip: 'duplet (compound) ↔ triplet (simple)', tipEn: 'Duplet (compound) ↔ triplet (simple)',
      img: [{ cap: '6/8: duplet แล้วตามด้วยเขบ็ต 3 ตัว', capEn: '6/8: a duplet then three quavers', n: { clef: 'treble', time: '6/8', beam: true, groups: ['3/8'], tuplets: [{ start: 0, count: 2, occupied: 3 }], notes: Array.from({ length: 5 }, () => N('B4', '8')) } }],
    }),
    q('a4r02', 'G4 Rhythm', 'How many crotchet beats is a breve worth?', ['8', '4', '6', '2'], {
      qAlt: 'breve (โน้ตยาวสองเท่าของตัวกลม) มีกี่จังหวะตัวดำ', th: 'breve = 2 semibreves = 8 crotchets (เริ่มเรียนในเกรด 4)', en: 'A breve = 2 semibreves = 8 crotchets (introduced at Grade 4).',
      why: ['4 = semibreve', '6 = dotted semibreve', '2 = minim'], whyEn: ['4 = semibreve', '6 = dotted semibreve', '2 = minim'],
      tip: 'breve = semibreve × 2', tipEn: 'breve = semibreve × 2',
    }),
    q('a4p01', 'G4 Pitch', 'In the alto clef, middle C is on which line?', ['The middle (3rd) line', 'The 4th line', 'The 2nd line', 'The first ledger line below'], {
      qAlt: 'ในกุญแจอัลโต Middle C อยู่เส้นใด', th: 'กุญแจอัลโต (C clef) ชี้ตรงกลางที่เส้นที่ 3 = Middle C ใช้กับวิโอลา (เริ่มในเกรด 4)', en: 'The alto (C) clef centres on line 3 = middle C; it is the viola’s clef.',
      why: ['เส้นที่ 4 คือ tenor clef (เรียนเกรด 5)', 'เส้นที่ 2 ในอัลโตคือ A', 'เส้นน้อยใต้บรรทัดคือ Middle C ของกุญแจซอล'], whyEn: ['Line 4 is the tenor clef (Grade 5)', 'Line 2 in alto clef is A', 'The ledger line below is middle C in the treble clef'],
      tip: 'Alto = เส้นกลาง = C', tipEn: 'Alto = middle line = C',
      img: [{ cap: 'Middle C ในกุญแจอัลโต', capEn: 'Middle C in the alto clef', n: { clef: 'alto', notes: [N('C4')] } }],
    }),
    q('a4p02', 'G4 Pitch', 'Which note is enharmonically the same as F double sharp?', ['G', 'F♯', 'G♯', 'E'], {
      qAlt: 'โน้ตใดเป็นเสียงเดียวกับ F ดับเบิลชาร์ป', th: 'ดับเบิลชาร์ปยกขึ้น 2 ครึ่งเสียง: F → F♯ → G', en: 'A double sharp raises two semitones: F → F♯ → G.',
      why: ['F♯ ยกแค่ครึ่งเสียง', 'G♯ สูงเกินไป 1 ครึ่งเสียง', 'E ต่ำกว่า F'], whyEn: ['F♯ is one semitone up', 'G♯ is a semitone too high', 'E is below F'],
      tip: '𝄪 = +2 ครึ่งเสียง', tipEn: '𝄪 = +2 semitones',
    }),
    q('a4k01', 'G4 Keys & intervals', 'What is the technical name for the 7th degree of a major scale?', ['Leading note', 'Submediant', 'Subdominant', 'Supertonic'], {
      qAlt: 'ชื่อเรียกขั้นที่ 7 ของบันไดเสียงเมเจอร์คืออะไร', th: '1 tonic · 2 supertonic · 3 mediant · 4 subdominant · 5 dominant · 6 submediant · 7 leading note (ต่ำกว่าโทนิกครึ่งเสียง ดึงเข้าหาโทนิก)', en: '1 tonic · 2 supertonic · 3 mediant · 4 subdominant · 5 dominant · 6 submediant · 7 leading note.',
      why: ['submediant = ขั้น 6', 'subdominant = ขั้น 4', 'supertonic = ขั้น 2'], whyEn: ['Submediant = 6th', 'Subdominant = 4th', 'Supertonic = 2nd'],
      tip: 'leading note "นำ" เข้าโทนิก', tipEn: 'The leading note leads to the tonic',
    }),
    q('a4k02', 'G4 Keys & intervals', 'How many notes are there in a chromatic scale (within one octave)?', ['12', '7', '8', '5'], {
      qAlt: 'บันไดเสียงโครมาติกมีกี่เสียงใน 1 ออกเทฟ', th: 'chromatic scale เดินทีละครึ่งเสียงครบทุกคีย์ = 12 เสียง (นับโน้ตซ้ำตัวบนเป็น 13 ตัว)', en: 'A chromatic scale moves by semitones through all 12 notes (13 if the top note is counted).',
      why: ['7 = major / minor scale', '8 = เมเจอร์รวมโทนิกตัวบน', '5 = pentatonic'], whyEn: ['7 = major/minor scale', '8 = a major scale counting the top note', '5 = pentatonic'],
      tip: 'chromatic = ครบ 12 ครึ่งเสียง', tipEn: 'Chromatic = all 12 semitones',
    }),
    q('a4k03', 'G4 Keys & intervals', 'C up to G♯ is a…', ['augmented 5th', 'perfect 5th', 'minor 6th', 'diminished 5th'], {
      qAlt: 'จาก C ขึ้นไป G♯ เป็นขั้นคู่อะไร', th: 'C D E F G = 5 ตัว → คู่ 5 · C major มี G (perfect 5th) · G♯ สูงกว่า G ครึ่งเสียง → augmented 5th (เสียงเท่า minor 6th แต่ชื่อตามการนับตัวอักษร)', en: 'C to G = a 5th; C major has G (perfect); G♯ is a semitone higher → augmented 5th (sounds like a minor 6th, but the letter count decides).',
      why: ['perfect 5th คือ C–G', 'minor 6th ต้องเป็น C–A♭ (นับได้ 6 ตัว)', 'diminished 5th คือ C–G♭'], whyEn: ['A perfect 5th is C–G', 'A minor 6th would be C–A♭', 'A diminished 5th is C–G♭'],
      tip: 'perfect +1 = augmented', tipEn: 'Perfect +1 = augmented',
      img: [{ cap: 'C–G♯: augmented 5th', capEn: 'C–G♯: augmented 5th', n: { clef: 'treble', notes: [N('C4'), N('G#4')] } }],
    }),
    q('a4o01', 'G4 Terms & signs', 'A small note with a stroke through its stem (acciaccatura) should be played…', ['as quickly as possible, just before or on the main note', 'taking half the value of the main note', 'after the main note', 'twice'], {
      qAlt: 'โน้ตตัวเล็กมีขีดเฉียงผ่านก้าน (acciaccatura) ต้องเล่นอย่างไร', th: 'acciaccatura = "ขยี้" เร็วที่สุดเข้าโน้ตหลัก · ส่วน appoggiatura (ไม่มีขีด) กินเวลาครึ่งหนึ่งของโน้ตหลัก', en: 'An acciaccatura is "crushed" in as fast as possible; an appoggiatura (no stroke) takes about half the main note’s value.',
      why: ['กินครึ่งเวลาคือ appoggiatura', 'โน้ตประดับนี้มาก่อนโน้ตหลัก', 'เล่นครั้งเดียว'], whyEn: ['Taking half is the appoggiatura', 'It comes before the main note', 'It is played once'],
      tip: 'มีขีด = ขยี้เร็ว', tipEn: 'Stroke = crushed',
    }),
    q('a4o02', 'G4 Terms & signs', 'Which family does the bassoon belong to?', ['Woodwind (double reed)', 'Woodwind (single reed)', 'Brass', 'Strings'], {
      qAlt: 'บาสซูนอยู่ในตระกูลเครื่องดนตรีใด', th: 'บาสซูนเป็นเครื่องลมไม้ลิ้นคู่ เสียงต่ำ อ่านกุญแจฟา (บางครั้งเทเนอร์) · ลิ้นคู่อื่น: โอโบ คอร์อองเกลส์', en: 'The bassoon is a low double-reed woodwind (bass clef); other double reeds: oboe, cor anglais.',
      why: ['ลิ้นเดี่ยวคือคลาริเน็ต แซกโซโฟน', 'ไม่ใช่เครื่องทองเหลือง', 'ไม่มีสาย'], whyEn: ['Single reeds are clarinet and saxophone', 'It is not brass', 'It has no strings'],
      tip: 'ลิ้นคู่: โอโบ + บาสซูน', tipEn: 'Double reeds: oboe + bassoon',
    }),
    term('a4t01', 4, 'cantabile', 'in a singing style', ['detached', 'very quickly', 'dying away'], 'cantabile = แบบร้องเพลง ทำนองลื่นไหลไพเราะ', ['แยกขาดคือ staccato', 'เร็วมากคือ presto', 'จางหายคือ morendo'], 'cantabile ↔ cantare (ร้อง)', 'cantabile ↔ cantare, "to sing"'),
    term('a4t02', 4, 'leggiero', 'light', ['heavy', 'broadening', 'with passion'], 'leggiero = เบา ๆ คล่องแคล่ว', ['หนักคือ pesante', 'ขยายช้าลงคือ allargando', 'อย่างเร่าร้อนคือ appassionato'], 'leggiero ↔ pesante', 'leggiero ↔ pesante'),
    term('a4t03', 4, 'rubato', 'with some freedom of time', ['in strict time', 'very fast', 'repeat'], 'rubato = ยืด–หดจังหวะได้อิสระเพื่อการแสดงออก (แปลว่า "ขโมย" เวลา)', ['ตรงจังหวะเคร่งครัดคือ tempo giusto', 'เร็วมากคือ presto', 'ซ้ำใช้เครื่องหมายซ้ำ'], 'rubato = ขโมยเวลา', 'rubato = "robbed" time'),
    term('a4t04', 4, 'quasi', 'as if, almost', ['very', 'without', 'always'], 'quasi = เหมือน / เกือบ เช่น quasi recitativo = เหมือนร้องกึ่งพูด', ['มากคือ molto', 'ไม่มีคือ senza', 'เสมอคือ sempre'], 'quasi = เหมือนกับว่า', 'quasi = as if'),
    term('a4t05', 4, 'semplice', 'simple, plain', ['ornamented', 'heavy', 'agitated'], 'semplice = เรียบง่าย ไม่ปรุงแต่ง', ['ประดับประดาไม่ใช่ความหมายนี้', 'หนักคือ pesante', 'กระวนกระวายคือ agitato'], 'semplice ↔ simple', 'semplice ↔ "simple"'),
    term('a4t06', 4, 'smorzando', 'dying away', ['getting louder', 'getting faster', 'with fire'], 'smorzando = ค่อย ๆ จางหาย (ทั้งเบาและช้าลง)', ['ดังขึ้นคือ crescendo', 'เร็วขึ้นคือ accelerando', 'ร้อนแรงคือ con fuoco'], 'smorzando ≈ morendo', 'smorzando ≈ morendo'),
  ];
})();
