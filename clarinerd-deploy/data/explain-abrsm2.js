/* =========================================================
   เฉลยละเอียดสองภาษา — ABRSM Grade 5: Chords & cadences, Terms & signs, Instruments
   คำอธิบายภาษาไทยใช้ของเดิมในคลัง (q.e) · why[] เรียงตามตัวเลือกผิด c[1], c[2], c[3]
   ========================================================= */
window.EXPLAIN = window.EXPLAIN || {};
(() => {
  const CH = (keys, accs) => ({ keys, dur: 'w', ...(accs ? { accs } : {}) });
  const BAR = { bar: true };

  Object.assign(window.EXPLAIN, {
    /* ===================== Chords & cadences ===================== */
    ac01: {
      qAlt: 'โน้ตใดอยู่ในแนวเบสของคอร์ด Ib',
      en: 'The letter after the chord number names the bass note:\n• a = root position (root in the bass)\n• b = first inversion (3rd in the bass)\n• c = second inversion (5th in the bass)\nSo Ib has the 3rd of chord I in the bass.',
      why: ['รากอยู่ล่างคือ Ia (root position)', 'ขั้น 5 อยู่ล่างคือ Ic', 'dominant คือขั้น 5 ของคอร์ด I ซึ่งเป็นเบสของ Ic'],
      whyEn: ['Root in the bass is Ia (root position)', '5th in the bass is Ic', 'The dominant is the 5th of chord I — the bass of Ic'],
      tip: 'a = ราก · b = ขั้น 3 · c = ขั้น 5 อยู่ล่างสุด', tipEn: 'a = root · b = 3rd · c = 5th in the bass',
      img: [{ cap: 'C major: Ia · Ib · Ic (ดูโน้ตตัวล่างสุด)', capEn: 'C major: Ia · Ib · Ic (look at the lowest note)', n: { notes: [CH(['C4', 'E4', 'G4']), CH(['E4', 'G4', 'C5']), CH(['G4', 'C5', 'E5'])] } }],
    },
    ac02: {
      qAlt: 'ในคีย์เมเจอร์ใด ๆ โน้ตเบสของคอร์ด Vc คือ…',
      en: 'Chord V uses scale degrees 5, 7 and 2 (in C major: G–B–D).\nVc has the 5th of the chord in the bass = D = the 2nd degree of the scale, the supertonic.',
      why: ['dominant เป็นเบสของ Va', 'leading note เป็นเบสของ Vb', 'tonic ไม่อยู่ในคอร์ด V'],
      whyEn: ['The dominant is the bass of Va', 'The leading note is the bass of Vb', 'The tonic is not in chord V'],
      tip: 'คอร์ด V = ขั้น 5–7–2 ของบันไดเสียง', tipEn: 'Chord V = scale degrees 5–7–2',
      img: [{ cap: 'C major: Va · Vb · Vc (เบสของ Vc คือ D)', capEn: 'C major: Va · Vb · Vc (the bass of Vc is D)', n: { notes: [CH(['G4', 'B4', 'D5']), CH(['B4', 'D5', 'G5']), CH(['D4', 'G4', 'B4'])] } }],
    },
    ac03: {
      qAlt: 'ในคีย์ C major คอร์ด IVb คือ…',
      en: 'Step 1: the 4th degree of C major is F → chord IV = F–A–C.\nStep 2: "b" = the 3rd of the chord (A) is in the bass.\nAnswer: F–A–C with A in the bass.',
      why: ['C อยู่ล่างคือ IVc', 'F อยู่ล่างคือ IVa', 'G–B–D คือคอร์ด V (และ B อยู่ล่างคือ Vb)'],
      whyEn: ['C in the bass is IVc', 'F in the bass is IVa', 'G–B–D is chord V (with B in the bass it is Vb)'],
      tip: 'หาคอร์ดก่อน (เลขโรมัน) แล้วค่อยดูเบส (ตัวอักษร)', tipEn: 'Find the chord first (numeral), then the bass (letter)',
      img: [{ cap: 'C major: IVa และ IVb (A อยู่ล่าง)', capEn: 'C major: IVa and IVb (A in the bass)', n: { notes: [CH(['F4', 'A4', 'C5']), CH(['A4', 'C5', 'F5'])] } }],
    },
    ac04: {
      qAlt: 'ในคีย์ D major คอร์ด V ประกอบด้วยโน้ตอะไร',
      en: 'D major: D E F♯ G A B C♯.\nThe 5th degree is A; stack 3rds using notes of the scale: A–C♯–E.\nC must be C♯ because of the key signature.',
      why: ['C ต้องเป็น C♯ ตามกุญแจเสียง D major', 'G–B–D คือคอร์ด IV', 'E–G♯–B ไม่ใช่คอร์ดในคีย์ D major (G ต้องเป็น G♮)'],
      whyEn: ['C must be C♯ in D major', 'G–B–D is chord IV', 'E–G♯–B is not in D major (G is natural)'],
      tip: 'สร้างคอร์ดจากโน้ตในบันไดเสียงเท่านั้น: ขั้น–เว้น–ขั้น–เว้น–ขั้น', tipEn: 'Build chords from scale notes only: every other note',
      img: [{ cap: 'D major: คอร์ด V = A–C♯–E', capEn: 'D major: chord V = A–C♯–E', n: { key: 'D', notes: [CH(['A4', 'C#5', 'E5'], ['', '', ''])] } }],
    },
    ac05: {
      qAlt: 'ในคีย์ A minor คอร์ด V (ใช้ harmonic minor) คือ…',
      en: 'In minor keys chord V uses the raised leading note (harmonic minor).\nA harmonic minor: A B C D E F G♯.\nChord V = E–G♯–B, a major chord, which leads strongly back to I.',
      why: ['E–G–B ไม่ได้ยก leading note (เป็น minor chord)', 'A–C–E คือคอร์ด I', 'D–F–A คือคอร์ด IV'],
      whyEn: ['E–G–B lacks the raised leading note (a minor chord)', 'A–C–E is chord I', 'D–F–A is chord IV'],
      tip: 'คีย์ไมเนอร์: คอร์ด V เป็น major เสมอ (ต้องมีเครื่องหมายจรที่ขั้น 3 ของคอร์ด)', tipEn: 'Minor keys: chord V is major — its 3rd needs an accidental',
      img: [{ cap: 'A minor: คอร์ด V = E–G♯–B', capEn: 'A minor: chord V = E–G♯–B', n: { notes: [CH(['E4', 'G#4', 'B4'])] } }],
    },
    ac06: {
      qAlt: 'การดำเนินคอร์ดใดเป็น perfect cadence',
      en: 'Grade 5 cadences:\n• Perfect: V–I (a full stop)\n• Plagal: IV–I ("Amen")\n• Imperfect: any chord to V, e.g. I–V, II–V, IV–V',
      why: ['IV–I คือ plagal cadence', 'I–V คือ imperfect cadence', 'II–V คือ imperfect cadence'],
      whyEn: ['IV–I is a plagal cadence', 'I–V is an imperfect cadence', 'II–V is an imperfect cadence'],
      tip: 'จบที่ I = จบจริง (perfect / plagal) · จบที่ V = ยังไม่จบ (imperfect)', tipEn: 'Ends on I = finished (perfect / plagal) · ends on V = unfinished (imperfect)',
      img: [{ cap: 'C major: V – I (perfect cadence)', capEn: 'C major: V – I (perfect cadence)', n: { notes: [CH(['G4', 'B4', 'D5']), BAR, CH(['C4', 'E4', 'G4', 'C5'])] } }],
    },
    ac07: {
      qAlt: 'การดำเนินคอร์ดใดเป็น imperfect cadence',
      en: 'An imperfect cadence ends on chord V and sounds unfinished, like a question.\nII–V ends on V, so it is imperfect.\n(V–VI is an interrupted cadence, beyond Grade 5.)',
      why: ['V–I คือ perfect cadence', 'IV–I คือ plagal cadence', 'V–VI คือ interrupted cadence'],
      whyEn: ['V–I is a perfect cadence', 'IV–I is a plagal cadence', 'V–VI is an interrupted cadence'],
      tip: 'Imperfect = คอร์ดสุดท้ายเป็น V', tipEn: 'Imperfect = the last chord is V',
      img: [{ cap: 'C major: II – V (imperfect cadence)', capEn: 'C major: II – V (imperfect cadence)', n: { notes: [CH(['D4', 'F4', 'A4']), BAR, CH(['D4', 'G4', 'B4'])] } }],
    },
    ac08: {
      qAlt: 'การดำเนินคอร์ดใดเป็น plagal cadence',
      en: 'Plagal = IV–I, the "Amen" heard at the end of hymns.',
      why: ['V–I คือ perfect cadence', 'I–IV กลับด้าน ไม่ใช่ cadence มาตรฐาน', 'IV–V จบที่ V คือ imperfect cadence'],
      whyEn: ['V–I is a perfect cadence', 'I–IV is the reverse — not a standard cadence', 'IV–V ends on V: an imperfect cadence'],
      tip: 'Plagal = "อา-เมน" = IV – I', tipEn: 'Plagal = "A-men" = IV – I',
      img: [{ cap: 'C major: IV – I (plagal cadence)', capEn: 'C major: IV – I (plagal cadence)', n: { notes: [CH(['F4', 'A4', 'C5']), BAR, CH(['E4', 'G4', 'C5'])] } }],
    },
    ac09: {
      qAlt: '"cadential 6-4" คือการดำเนินคอร์ดแบบใด',
      en: 'Ic is called a 6-4 chord because the upper notes lie a 6th and a 4th above the bass.\nThe cadential 6-4 is Ic followed by V, usually before a perfect cadence: Ic–V–I.\nIc and V share the same bass note (the dominant).',
      why: ['Ib เป็น 6-3 chord ไม่ใช่ 6-4', 'IVc–I เป็น 6-4 แบบ passing/pedal ไม่ใช่ cadential', 'Vc–I ไม่ใช่รูปแบบนี้'],
      whyEn: ['Ib is a 6-3 chord, not a 6-4', 'IVc–I is a different (pedal) 6-4, not the cadential one', 'Vc–I is not this pattern'],
      tip: 'Ic – V – I: เบสค้างที่ dominant แล้วลงโทนิก', tipEn: 'Ic – V – I: the bass stays on the dominant, then falls to the tonic',
      img: [{ cap: 'C major: Ic – V (เบส G ตัวเดิม)', capEn: 'C major: Ic – V (same bass note G)', n: { notes: [CH(['G4', 'C5', 'E5']), CH(['G4', 'B4', 'D5'])] } }],
    },
    ac10: {
      qAlt: 'ในคีย์ F major คอร์ด F–A–C ที่มี C เป็นเบส คือคอร์ดอะไร',
      en: 'Step 1: F–A–C has root F = 1st degree of F major → chord I.\nStep 2: the bass is C, the 5th of the chord → c.\nAnswer: Ic.',
      why: ['Ib ต้องมี A เป็นเบส', 'Ia ต้องมี F เป็นเบส', 'คอร์ด IV ของ F major คือ B♭–D–F'],
      whyEn: ['Ib has A in the bass', 'Ia has F in the bass', 'Chord IV in F major is B♭–D–F'],
      tip: 'เรียงโน้ตเป็นคู่ 3 ซ้อนกันก่อนเพื่อหาราก แล้วดูว่าเบสเป็นขั้นไหน', tipEn: 'Stack the notes in 3rds to find the root, then check the bass',
      img: [{ cap: 'F major: Ic (C อยู่ล่าง)', capEn: 'F major: Ic (C in the bass)', n: { key: 'F', notes: [CH(['C4', 'F4', 'A4'], ['', '', ''])] } }],
    },
    ac11: {
      qAlt: 'ในคีย์เมเจอร์ คอร์ด II เป็นคอร์ดชนิดใด',
      en: 'Chords in a major key: I major · II minor · III minor · IV major · V major · VI minor · VII diminished.\nIn C major, II = D–F–A = a minor chord.',
      why: ['คอร์ด major ในคีย์เมเจอร์คือ I, IV, V', 'diminished คือคอร์ด VII', 'ไม่มีคอร์ด augmented ในบันไดเสียงเมเจอร์'],
      whyEn: ['The major chords are I, IV and V', 'The diminished chord is VII', 'There is no augmented chord in a major scale'],
      tip: 'Major key: I IV V = major · II III VI = minor · VII = dim', tipEn: 'Major key: I IV V = major · II III VI = minor · VII = dim',
      img: [{ cap: 'C major: คอร์ด II = D–F–A (minor)', capEn: 'C major: chord II = D–F–A (minor)', n: { notes: [CH(['D4', 'F4', 'A4'])] } }],
    },
    ac12: {
      qAlt: 'ในคีย์ G major คอร์ดสองคอร์ดใดมีโน้ต D',
      en: 'G major: I = G–B–D · II = A–C–E · IV = C–E–G · V = D–F♯–A.\nD is in chord I (as its 5th) and chord V (as its root).\nThis is the skill used when choosing chords at a cadence.',
      why: ['II (A–C–E) และ IV (C–E–G) ไม่มี D', 'IV ไม่มี D', 'IV ไม่มี D'],
      whyEn: ['II (A–C–E) and IV (C–E–G) have no D', 'IV has no D', 'IV has no D'],
      tip: 'โน้ต dominant อยู่ทั้งในคอร์ด I และ V เสมอ', tipEn: 'The dominant note is always in both chord I and chord V',
      img: [{ cap: 'G major: คอร์ด I (G–B–D) และ V (D–F♯–A)', capEn: 'G major: chord I (G–B–D) and V (D–F♯–A)', n: { key: 'G', notes: [CH(['G4', 'B4', 'D5'], ['', '', '']), CH(['D4', 'F#4', 'A4'], ['', '', ''])] } }],
    },

    /* ===================== Terms & signs ===================== */
    aw01: { qAlt: '"morendo" หมายความว่าอย่างไร', en: 'morendo = dying away (getting quieter and usually slower), like smorzando.\nRelated: perdendosi (fading away), a niente (to nothing).', why: ['เร็วขึ้นคือ accelerando / stringendo', 'แบบร้องเพลงคือ cantabile', 'หน่วงไว้คือ ritenuto'], whyEn: ['Getting faster is accelerando / stringendo', 'In a singing style is cantabile', 'Held back is ritenuto'], tip: 'morendo ↔ mortal: "กำลังจะตาย" = เสียงค่อย ๆ หายไป', tipEn: 'morendo ↔ "mortal": the sound dies away' },
    aw02: { qAlt: '"tranquillo" หมายความว่าอย่างไร', en: 'tranquillo = calm (like English "tranquil").\nOthers: con forza = with force, mesto = sad, vivo = lively.', why: ['มีชีวิตชีวาคือ vivo / vivace', 'เศร้าคือ mesto / triste', 'อย่างมีพลังคือ con forza'], whyEn: ['Lively is vivo / vivace', 'Sad is mesto / triste', 'With force is con forza'], tip: 'tranquillo = tranquil = สงบ', tipEn: 'tranquillo = tranquil' },
    aw03: { qAlt: '"mesto" หมายความว่าอย่างไร', en: 'mesto = sad.\ngiocoso = playful, maestoso = majestic, grazioso = graceful.', why: ['สนุกสนานคือ giocoso', 'สง่างามคือ maestoso (สะกดคล้ายกัน ระวังสับสน)', 'อ่อนช้อยคือ grazioso'], whyEn: ['Joyful is giocoso', 'Majestic is maestoso — similar spelling, easy to confuse', 'Gracefully is grazioso'], tip: 'mesto (เศร้า) ≠ maestoso (สง่า)', tipEn: 'mesto (sad) ≠ maestoso (majestic)' },
    aw04: { qAlt: '"giocoso" หมายความว่าอย่างไร', en: 'giocoso = playful, merry (related to "joke").\ndolce = sweet, mesto = sad.', why: ['เศร้าคือ mesto', 'เคร่งขรึมคือ grave / solenne', 'อ่อนหวานคือ dolce'], whyEn: ['Sad is mesto', 'Solemn is grave / solenne', 'Sweet is dolce'], tip: 'giocoso ↔ joke = ขี้เล่น', tipEn: 'giocoso ↔ "joke" = playful' },
    aw05: { qAlt: '"stringendo" หมายความว่าอย่างไร', en: 'stringendo = pressing on, gradually faster (close to accelerando).\nThe opposite is ritenuto / ritardando.', why: ['จางหายคือ morendo', 'หน่วงไว้คือ ritenuto', 'ราบเรียบคือ legato'], whyEn: ['Dying away is morendo', 'Holding back is ritenuto', 'Smoothly is legato'], tip: 'stringendo = "บีบ" ให้กระชั้นขึ้น', tipEn: 'stringendo = "squeezing" the tempo tighter' },
    aw06: { qAlt: '"sotto voce" หมายความว่าอย่างไร', en: 'sotto voce = in an undertone, very quietly (sotto = under, voce = voice).', why: ['เต็มเสียงตรงข้ามความหมาย', 'ดังคือ forte', 'colla voce ต่างหากที่แปลว่าตามแนวร้อง'], whyEn: ['Full voice is the opposite', 'Loudly is forte', '"With the voice part" is colla voce'], tip: 'sotto = ใต้ → เสียง "ต่ำกว่าปกติ" = กระซิบ', tipEn: 'sotto = under → "under the voice", a whisper' },
    aw07: { qAlt: '"attacca" หมายความว่าอย่างไร', en: 'attacca, written at the end of a movement, means go straight on to the next without a break.\nIt does not mean "attack" or accent.', why: ['ไม่ได้แปลว่าโจมตีโน้ต', 'เน้นเสียงแรงคือ sforzando / marcato', 'เล่นซ้ำจากต้นคือ da capo'], whyEn: ['It does not mean attacking notes', 'Strong accent is sforzando / marcato', 'Repeat from the beginning is da capo'], tip: 'attacca = "ต่อ" ทันที ห้ามพัก', tipEn: 'attacca = "attach" the next section at once' },
    aw08: { qAlt: '"l’istesso tempo" หมายความว่าอย่างไร', en: 'l’istesso tempo = at the same speed. Used when the time signature changes to show the beat stays the same length (e.g. 2/4 to 6/8 with crotchet = dotted crotchet).', why: ['เร็วขึ้นคือ più mosso', 'ตรงจังหวะเคร่งครัดคือ tempo giusto', 'ช้าลงทีละน้อยคือ rallentando'], whyEn: ['Faster is più mosso', 'In strict time is tempo giusto', 'Gradually slower is rallentando'], tip: 'l’istesso = "the same" = เท่าเดิม', tipEn: 'l’istesso = "the same"' },
    aw09: { qAlt: 'ศัพท์ฝรั่งเศส "lent" หมายความว่าอย่างไร', en: 'French terms to know: lent = slow · vite = fast · modéré = moderate · très = very · doux = sweet/soft · cédez = hold back.', why: ['เร็วคือ vite', 'นุ่มนวลคือ doux', 'ดังคือ fort'], whyEn: ['Fast is vite', 'Gentle is doux', 'Loud is fort'], tip: 'lent ↔ lento (อิตาเลียน) = ช้า', tipEn: 'lent ↔ Italian lento = slow' },
    aw10: { qAlt: 'ศัพท์ฝรั่งเศส "cédez" หมายความว่าอย่างไร', en: 'cédez = yield, hold back the tempo (like rallentando). retenu also means held back.', why: ['เร็วขึ้นคือ animez / en pressant', 'อ่อนหวานคือ doux', 'มีความเคลื่อนไหวคือ mouvementé / animé'], whyEn: ['Go faster is animez / en pressant', 'Sweetly is doux', 'With movement is animé'], tip: 'cédez ↔ cede = "ยอม" ให้จังหวะช้าลง', tipEn: 'cédez ↔ "cede": give way, slow down' },
    aw11: { qAlt: '"très vite" หมายความว่าอย่างไร', en: 'très = very, vite = fast → very fast.\nassez vite = fairly fast, moins vite = less fast.', why: ['ช้ามากคือ très lent', 'ค่อนข้างเร็วคือ assez vite', 'เร็วน้อยลงคือ moins vite'], whyEn: ['Very slow is très lent', 'Fairly fast is assez vite', 'Less fast is moins vite'], tip: 'très = มาก · assez = ค่อนข้าง · moins = น้อยลง · plus = มากขึ้น', tipEn: 'très = very · assez = fairly · moins = less · plus = more' },
    aw12: { qAlt: 'ศัพท์ฝรั่งเศส "doux" หมายความว่าอย่างไร', en: 'doux = sweet, soft (the French equivalent of Italian dolce).', why: ['มีชีวิตชีวาคือ vif / animé', 'ดังคือ fort', 'หนักคือ lourd'], whyEn: ['Lively is vif / animé', 'Loud is fort', 'Heavy is lourd'], tip: 'doux = dolce = อ่อนหวาน', tipEn: 'doux = dolce = sweet' },
    aw13: { qAlt: '"en dehors" หมายความว่าอย่างไร', en: 'en dehors = literally "outside": bring this line out so it stands above the others.', why: ['เป็นพื้นหลังตรงข้ามความหมาย', 'ไม่เกี่ยวกับห้องเพลง', 'ใส่ mute คือ avec sourdine'], whyEn: ['In the background is the opposite', 'It has nothing to do with bars', 'With a mute is avec sourdine'], tip: 'dehors = ข้างนอก → ดันทำนอง "ออกมา" ให้เด่น', tipEn: 'dehors = outside → push the melody out front' },
    aw14: { qAlt: 'ศัพท์เยอรมัน "langsam" หมายความว่าอย่างไร', en: 'German terms to know: langsam = slow · schnell = fast · mässig = moderate · lebhaft = lively · ruhig = calm · sehr = very · etwas = somewhat.', why: ['เร็วคือ schnell', 'เบาคือ leise', 'มีชีวิตชีวาคือ lebhaft'], whyEn: ['Fast is schnell', 'Quiet is leise', 'Lively is lebhaft'], tip: 'langsam = "ลาก" ยาว = ช้า', tipEn: 'langsam — think "long" = slow' },
    aw15: { qAlt: 'ศัพท์เยอรมัน "lebhaft" หมายความว่าอย่างไร', en: 'lebhaft = lively (Leben = life).\nruhig = calm, langsam = slow.', why: ['ช้าคือ langsam', 'สงบคือ ruhig', 'เศร้าคือ traurig'], whyEn: ['Slow is langsam', 'Calm is ruhig', 'Sad is traurig'], tip: 'Leben = ชีวิต → lebhaft = มีชีวิตชีวา', tipEn: 'Leben = life → lebhaft = lively' },
    aw16: { qAlt: 'ศัพท์เยอรมัน "mässig" หมายความว่าอย่างไร', en: 'mässig = at a moderate speed (like moderato).\nmit Ausdruck = with expression, sehr = very.', why: ['มากคือ sehr', 'ช้าคือ langsam', 'อย่างมีอารมณ์คือ mit Ausdruck'], whyEn: ['Very is sehr', 'Slow is langsam', 'With expression is mit Ausdruck'], tip: 'mässig = moderato = ปานกลาง', tipEn: 'mässig = moderato' },
    aw17: { qAlt: '"nicht zu schnell" หมายความว่าอย่างไร', en: 'nicht = not, zu = too, schnell = fast → not too fast (like Italian ma non troppo).', why: ['เร็วมากคือ sehr schnell', 'ไม่ช้าคือ nicht langsam', 'ช้าลงคือ langsamer'], whyEn: ['Very fast is sehr schnell', 'Not slow is nicht langsam', 'Slower is langsamer'], tip: 'แปลทีละคำ: nicht (ไม่) + zu (เกินไป) + schnell (เร็ว)', tipEn: 'Translate word by word: nicht (not) + zu (too) + schnell (fast)' },
    aw18: { qAlt: 'โน้ตตัวเล็กที่มีขีดเฉียงผ่านก้านและหาง เรียกว่าอะไร', en: 'Acciaccatura (small note with a slash) = "crushed" in as quickly as possible before the main note.\nAppoggiatura (small note without a slash) = leans on the main note, taking about half its value.', why: ['appoggiatura ไม่มีขีดเฉียง', 'mordent เป็นเครื่องหมายเส้นหยักเหนือโน้ต', 'turn เป็นเครื่องหมายรูปตัว S นอน'], whyEn: ['An appoggiatura has no slash', 'A mordent is a short wavy sign above the note', 'A turn is a sideways S sign'], tip: 'มีขีด = ขยี้เร็ว (acciaccatura) · ไม่มีขีด = พิง (appoggiatura)', tipEn: 'Slash = crushed (acciaccatura) · no slash = leaning (appoggiatura)' },
    aw19: { qAlt: 'appoggiatura…', en: 'Appoggiatura comes from appoggiare, "to lean". It is played on the beat and takes time from the main note (usually half), creating tension that resolves onto the main note.\nAn acciaccatura, by contrast, is as short as possible.', why: ['เล่นเร็วที่สุดคือ acciaccatura', 'สลับสองโน้ตเร็ว ๆ คือ trill', 'appoggiatura มาก่อนโน้ตหลัก ไม่ใช่หลัง'], whyEn: ['As quickly as possible is an acciaccatura', 'Rapid alternation is a trill', 'It comes before the main note, not after'], tip: 'appoggiatura = "พิง" โน้ตหลัก แบ่งเวลามาครึ่งหนึ่ง', tipEn: 'Appoggiatura "leans" on the main note and borrows half its time' },
    aw20: { qAlt: 'เส้นหยักที่มีขีดตั้งสั้น ๆ ผ่าน (อยู่เหนือโน้ต) หมายถึงอะไร', en: 'Two kinds of mordent:\n• upper mordent (short wavy line) = main note → note above → main note\n• lower mordent (wavy line with a vertical stroke) = main note → note below → main note', why: ['upper mordent ไม่มีขีดตั้ง', 'turn เป็นรูปตัว S นอน', 'trill ใช้ตัวย่อ tr และเส้นหยักยาว'], whyEn: ['An upper mordent has no stroke', 'A turn is a sideways S', 'A trill is marked tr with a long wavy line'], tip: 'มีขีด "ลง" ผ่าน = ไปโน้ต "ล่าง"', tipEn: 'The stroke goes down → go to the note below' },
    aw21: { qAlt: 'เส้นขีด (–) เหนือหรือใต้โน้ต หมายถึงอะไร', en: 'Tenuto (a short line over or under the notehead) = hold the note for its full value, sometimes with slight emphasis.\nStaccato = dot, accent = >, staccatissimo = wedge.', why: ['staccato ใช้จุด', 'accent ใช้เครื่องหมาย >', 'สูงขึ้น 1 ออกเทฟใช้ 8va'], whyEn: ['Staccato is a dot', 'An accent is >', 'An octave higher is 8va'], tip: 'tenuto ↔ tenere = "ถือ" ไว้ให้เต็มค่า', tipEn: 'tenuto ↔ tenere = "to hold"' },

    /* ===================== Instruments ===================== */
    an01: { qAlt: 'ข้อใดเป็นเครื่องดนตรีลิ้นคู่ (double reed)', en: 'Woodwind by sound production:\n• no reed: flute, piccolo\n• single reed: clarinet, saxophone\n• double reed: oboe, cor anglais, bassoon, contrabassoon', why: ['คลาริเน็ตเป็นลิ้นเดี่ยว', 'แซกโซโฟนเป็นลิ้นเดี่ยว', 'ฟลูตไม่มีลิ้น'], whyEn: ['Clarinet is single reed', 'Saxophone is single reed', 'Flute has no reed'], tip: 'ลิ้นคู่ = ตระกูลโอโบ + ตระกูลบาสซูน', tipEn: 'Double reeds = the oboe family + the bassoon family' },
    an02: { qAlt: 'เครื่องทองเหลืองใดใช้สไลด์ (ท่อเลื่อน) เปลี่ยนระดับเสียง', en: 'The trombone changes pitch by moving its slide. Trumpet, horn and tuba use valves.', why: ['ทูบาใช้วาล์ว', 'ฮอร์นใช้วาล์ว (rotary)', 'ทรัมเป็ตใช้ลูกสูบ'], whyEn: ['Tuba uses valves', 'Horn uses (rotary) valves', 'Trumpet uses piston valves'], tip: 'Trombone = slide · ที่เหลือ = valves', tipEn: 'Trombone = slide · the rest = valves' },
    an03: { qAlt: '"pizzicato" (pizz.) บอกให้ผู้เล่นเครื่องสายทำอะไร', en: 'pizzicato = pluck the strings with the finger.\narco = return to the bow. con sordino = with a mute.', why: ['ใช้คันชักคือ arco', 'ใส่ mute คือ con sordino', 'สีใกล้หย่องคือ sul ponticello'], whyEn: ['Using the bow is arco', 'Using a mute is con sordino', 'Near the bridge is sul ponticello'], tip: 'pizz. = ดีด · arco = สี', tipEn: 'pizz. = pluck · arco = bow' },
    an04: { qAlt: '"arco" ในโน้ตเครื่องสายหมายความว่าอย่างไร', en: 'arco ("bow") tells the player to return to bowing after pizzicato.', why: ['ดีดสายคือ pizzicato', 'ใส่ mute คือ con sordino', 'ฮาร์โมนิกใช้เครื่องหมายวงกลมเล็กเหนือโน้ต'], whyEn: ['Plucking is pizzicato', 'With a mute is con sordino', 'Harmonics are shown by a small circle'], tip: 'arco = คันชัก (ภาษาอิตาเลียนแปลว่า "คันธนู")', tipEn: 'arco = Italian for "bow"' },
    an05: { qAlt: '"con sordino" หมายความว่าอย่างไร', en: 'con = with, sordino = mute → play with a mute, making the tone softer and veiled.\nsenza sordino = without mute. Used for strings and brass.', why: ['ไม่ใส่ mute คือ senza sordino', 'ใช้คันชักคือ arco', 'อย่างมีพลังคือ con forza'], whyEn: ['Without a mute is senza sordino', 'With the bow is arco', 'With great force is con forza'], tip: 'con = มี · senza = ไม่มี', tipEn: 'con = with · senza = without' },
    an06: { qAlt: 'เครื่องกระทบใดเล่นโน้ตที่มีระดับเสียงแน่นอน', en: 'Tuned (definite pitch): timpani, xylophone, glockenspiel, marimba, tubular bells.\nUntuned (indefinite pitch): snare drum, bass drum, cymbals, triangle.', why: ['กลองสแนร์ไม่มีระดับเสียงแน่นอน', 'ฉาบไม่มีระดับเสียงแน่นอน', 'กลองใหญ่ไม่มีระดับเสียงแน่นอน'], whyEn: ['Snare drum is untuned', 'Cymbals are untuned', 'Bass drum is untuned'], tip: 'เล่นทำนองได้ = definite pitch', tipEn: 'If it can play a tune, it has definite pitch' },
    an07: { qAlt: 'คอร์อองเกลส์ (cor anglais) มีเสียงจริง…', en: 'The cor anglais (English horn) is in F, like the horn: written C sounds the F below — a perfect 5th lower than written.', why: ['ต่ำกว่า 1 ออกเทฟคือดับเบิลเบส / คอนทราบาสซูน', 'ต่ำกว่า major 2nd คือเครื่อง in B♭', 'โอโบต่างหากที่เสียงตรงตามเขียน'], whyEn: ['An octave lower is double bass / contrabassoon', 'A major 2nd lower is an instrument in B♭', 'It is the oboe that sounds as written'], tip: 'Cor anglais และ Horn in F: ลง perfect 5th เหมือนกัน', tipEn: 'Cor anglais and horn in F both sound a perfect 5th lower' },
    an08: { qAlt: 'กล็อกเคนชปีล (glockenspiel) มีเสียงจริง…', en: 'The glockenspiel is very high, so its part is written two octaves lower than it sounds to keep it readable.', why: ['ต่ำกว่า 1 ออกเทฟคือดับเบิลเบส', 'เสียงจริงสูงกว่าที่เขียนมาก', 'ไม่มีเครื่องมาตรฐานที่สูงกว่า perfect 5th แบบนี้'], whyEn: ['An octave lower is the double bass', 'It sounds much higher than written', 'No standard instrument transposes a 5th higher like this'], tip: 'Piccolo +1 ออกเทฟ · Glockenspiel +2 ออกเทฟ', tipEn: 'Piccolo +1 octave · glockenspiel +2 octaves' },
    an09: { qAlt: '"divisi" (div.) ในโน้ตเครื่องสายหมายความว่าอย่างไร', en: 'divisi = divided: when a part has more than one note at once, the players in the section split up to play different notes.\nunis. (unison) = all play the same line again.', why: ['เล่นพร้อมกันแนวเดียวคือ unis.', 'คนเดียวเล่นคือ solo', 'ดีดสายคือ pizzicato'], whyEn: ['All together on one line is unis.', 'One player is solo', 'Plucking is pizzicato'], tip: 'divisi ↔ divide = แบ่ง', tipEn: 'divisi ↔ "divide"' },
    an10: { qAlt: 'ในโน้ตเครื่องเป่า "a 2" หมายความว่าอย่างไร', en: 'In orchestral scores two players (e.g. flutes 1 and 2) often share one stave.\n"a 2" = both play the same line; "1." = first player alone.', why: ['เครื่องเป่าเล่นทีละโน้ต', 'ไม่เกี่ยวกับการนับจังหวะ', 'แบ่งเป็นกลุ่มคือ divisi (ใช้กับเครื่องสาย)'], whyEn: ['A wind instrument plays one note at a time', 'It has nothing to do with counting beats', 'Dividing into groups is divisi (strings)'], tip: 'a 2 = "ทั้งสองคน" เล่นด้วยกัน', tipEn: 'a 2 = "both of you" together' },
    an11: { qAlt: 'เครื่องลมไม้ใดมีเสียงต่ำที่สุดในวงออร์เคสตรา', en: 'The contrabassoon sounds an octave below the bassoon (and an octave lower than written). It is the lowest woodwind of the standard orchestra.', why: ['บาสซูนสูงกว่าคอนทราบาสซูน 1 ออกเทฟ', 'คลาริเน็ตอยู่ช่วงเสียงกลาง–สูง', 'คอร์อองเกลส์อยู่ช่วงเสียงกลาง'], whyEn: ['Bassoon is an octave higher', 'Clarinet is a middle-to-high instrument', 'Cor anglais is a middle-range instrument'], tip: 'contra- = ต่ำลงอีก 1 ออกเทฟ', tipEn: 'contra- = an octave lower still' },
  });

  Object.values(window.BANKS || {}).forEach((bank) => bank.forEach((q) => { if (window.EXPLAIN[q.id]) q.ex = window.EXPLAIN[q.id]; }));
})();
