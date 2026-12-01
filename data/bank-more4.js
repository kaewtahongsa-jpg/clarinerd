/* =========================================================
   ABRSM Grade 5 เพิ่มเติม (17 พ.ย. 2569) — เติมหัวข้อตามหลักสูตร 2020 ที่คลังยังไม่มี
   เครื่องดนตรีใหม่ของ Grade 5 · ศัพท์อิตาเลียน/เยอรมัน/เปียโน · Music in context
   โจทย์และทำนองทั้งหมดแต่งขึ้นใหม่ · c[0] = คำตอบที่ถูก
   ========================================================= */
(() => {
  const add = (tag, rows) => rows.forEach(([id, q, c, e, en, w, wEn, notation]) => window.BANKS.abrsm5.push({ id, tag, q, c, e, ...(notation ? { notation } : {}), ex: { en, why: w, whyEn: wEn } }));
  const k = (key, dur, dots) => ({ keys: [key], dur, accs: [''], ...(dots ? { dots } : {}) });
  const BAR = { bar: true };
  // ทำนองตัวอย่าง A: G major 3/4 (แต่งใหม่)
  const PA = { clef: 'treble', key: 'G', time: '3/4', beam: true, tuplets: [{ start: 6, count: 3 }],
    notes: [k('D5', 'q'), k('B4', '8'), k('C5', '8'), k('D5', 'q'), BAR, k('E5', 'q'), k('D5', '8'), k('C5', '8'), k('B4', '8'), k('A4', 'q'), BAR, k('G4', '8'), k('A4', '8'), k('B4', '8'), k('C5', '8'), k('D5', 'q'), BAR, k('A4', 'q'), k('F#4', 'q'), k('G4', 'q')] };
  // ทำนองตัวอย่าง B: F major 6/8 (แต่งใหม่)
  const PB = { clef: 'treble', key: 'F', time: '6/8', beam: true, groups: ['3/8'],
    notes: [k('C5', 'q'), k('A4', '8'), k('F4', 'q'), k('A4', '8'), BAR, k('Bb4', '8'), k('C5', '8'), k('D5', '8'), k('C5', 'q', 1), BAR, k('G4', '8'), k('E4', '8'), k('G4', '8'), k('C5', 'q', 1), BAR, k('F4', 'q', 1), { rest: true, dur: 'q', dots: 1 }] };

  add('Music in context', [
    ['am01', 'Study this melody. In which bar is there a triplet?', ['Bar 2', 'Bar 1', 'Bar 3', 'Bar 4'],
      'ห้องที่ 2 มีโน้ตเขบ็ต 3 ตัวที่มีเลข 3 กำกับ คือ triplet ซึ่งยาวรวม 1 จังหวะตัวดำ', 'Bar 2 has three quavers marked “3” — a triplet lasting one crotchet beat.',
      ['ห้องที่ 1 มีเขบ็ตธรรมดา 2 ตัว', 'ห้องที่ 3 มีเขบ็ตธรรมดา 4 ตัว ไม่มีเลข 3', 'ห้องที่ 4 มีแต่ตัวดำ'], ['Bar 1 has two ordinary quavers', 'Bar 3 has four ordinary quavers, no “3”', 'Bar 4 has only crotchets'], PA],
    ['am02', 'Study this melody in G major. How many times does the leading note appear?', ['1', '2', '3', '0'],
      'leading note ของ G major คือขั้นที่ 7 คือ F♯ ซึ่งปรากฏครั้งเดียวในห้องที่ 4', 'The leading note of G major is F♯; it appears once, in bar 4.',
      ['มี F♯ เพียงตัวเดียว', 'มี F♯ เพียงตัวเดียว', 'มี F♯ ในห้องที่ 4'], ['There is only one F♯', 'There is only one F♯', 'There is an F♯ in bar 4'], PA],
    ['am03', 'Study this melody. What is the highest note?', ['E', 'D', 'F♯', 'C'],
      'โน้ตที่สูงที่สุดคือ E ในห้องที่ 2 อยู่บนช่องที่ 4 ของกุญแจซอล', 'The highest note is the E in bar 2 (top space of the treble stave).',
      ['D ต่ำกว่า E หนึ่งขั้น', 'F♯ ในเพลงนี้อยู่ต่ำ ในห้องที่ 4', 'C ไม่ใช่โน้ตสูงสุด'], ['D is a step below E', 'The F♯ in this melody is low, in bar 4', 'C is not the highest note'], PA],
    ['am04', 'Study this melody. Which statement is TRUE?', ['Bar 3 moves by step only', 'Every bar contains a quaver', 'The melody is in E minor', 'Bar 1 contains a triplet'],
      'ห้องที่ 3 คือ G A B C D เดินทีละขั้นทั้งหมด จึงเป็นข้อความที่ถูก', 'Bar 3 (G A B C D) moves entirely by step, so this statement is true.',
      ['ห้องที่ 4 มีแต่ตัวดำ ไม่มีเขบ็ต', 'ไม่มี D♯ และจบที่ G จึงเป็น G major', 'triplet อยู่ห้องที่ 2'], ['Bar 4 has only crotchets', 'There is no D♯ and it ends on G, so it is G major', 'The triplet is in bar 2'], PA],
    ['am05', 'Study this melody. How long is the rest in the last bar?', ['One dotted-crotchet beat', 'One crotchet beat', 'A whole bar', 'Three crotchet beats'],
      'ใน 6/8 หนึ่งจังหวะคือตัวดำประจุด ตัวหยุดในห้องสุดท้ายเป็นตัวหยุดตัวดำประจุด จึงเงียบ 1 จังหวะ (ครึ่งห้อง)', 'In 6/8 one beat is a dotted crotchet; the last bar ends with a dotted-crotchet rest — one beat, half the bar.',
      ['ตัวหยุดมีจุด จึงยาวกว่าตัวดำ', 'ห้องนั้นมีตัวดำประจุดก่อนตัวหยุด จึงไม่ได้เงียบทั้งห้อง', 'ห้อง 6/8 ทั้งห้องยาวเท่าตัวดำ 3 ตัว แต่ตัวหยุดยาวครึ่งเดียว'], ['The rest is dotted, so it is longer than a crotchet', 'There is a dotted crotchet before the rest', 'A whole 6/8 bar is three crotchets; the rest is half of it'], PB],
    ['am06', 'Study this melody in F major. In which bar does the subdominant appear?', ['Bar 2', 'Bar 1', 'Bar 3', 'Bar 4'],
      'subdominant ของ F major คือขั้นที่ 4 คือ B♭ ซึ่งปรากฏในห้องที่ 2 เท่านั้น', 'The subdominant of F major is B♭, found only in bar 2.',
      ['ห้องที่ 1 มี C A F', 'ห้องที่ 3 มี G E C', 'ห้องที่ 4 มี F และตัวหยุด'], ['Bar 1 has C, A and F', 'Bar 3 has G, E and C', 'Bar 4 has F and a rest'], PB],
    ['am07', 'Which instrument could play this melody at the same pitch, reading exactly these notes?', ['Violin', 'Clarinet in B♭', 'Horn in F', 'Double bass'],
      'ไวโอลินอ่านกุญแจซอลและเสียงตรงกับที่เขียน ช่วงเสียง E ถึง D ของทำนองนี้อยู่ในช่วงของไวโอลิน', 'The violin reads treble clef and sounds as written; this range (E to D) suits it.',
      ['คลาริเน็ต B♭ เสียงจริงต่ำกว่าที่เขียน major 2nd', 'ฮอร์น F เสียงจริงต่ำกว่าที่เขียน perfect 5th', 'ดับเบิลเบสเสียงจริงต่ำกว่าที่เขียน 1 octave และอ่านกุญแจฟา'], ['A B♭ clarinet sounds a major 2nd lower', 'A horn in F sounds a perfect 5th lower', 'The double bass sounds an octave lower and reads bass clef'], PB],
    ['am08', 'Study this melody. How would you describe its time signature?', ['Compound duple', 'Simple duple', 'Simple triple', 'Compound triple'],
      '6/8 มีเขบ็ต 6 ตัว จับกลุ่มละ 3 ได้ 2 จังหวะ จึงเป็น compound duple', '6/8 has six quavers grouped in two sets of three: compound duple.',
      ['simple duple แบ่งจังหวะเป็น 2 เช่น 2/4', 'simple triple คือ 3/4 จับกลุ่ม 2+2+2', 'compound triple คือ 9/8'], ['Simple duple divides beats in two, e.g. 2/4', 'Simple triple is 3/4, grouped 2+2+2', 'Compound triple is 9/8'], PB],
  ]);

  add('Instruments', [
    ['ax01', 'Which instrument looks like a small piano but has hammers that strike metal bars?', ['Celesta', 'Glockenspiel', 'Vibraphone', 'Harp'],
      'celesta มีคีย์แบบเปียโน แต่ค้อนตีแท่งโลหะ ได้เสียงคล้ายระฆัง', 'The celesta has a piano-style keyboard, but its hammers strike metal bars, giving a bell-like sound.',
      ['glockenspiel ตีแท่งโลหะด้วยไม้ตีโดยตรง ไม่มีคีย์บอร์ด', 'vibraphone ตีด้วยไม้ตีและมีมอเตอร์ทำให้เสียงสั่น', 'harp เป็นเครื่องสายที่ดีด'], ['The glockenspiel is struck directly with beaters', 'The vibraphone is struck with beaters and has a motor', 'The harp is a plucked string instrument'], null],
    ['ax02', 'Which percussion instrument has metal bars and a motor that adds vibration to the sound?', ['Vibraphone', 'Marimba', 'Xylophone', 'Tubular bells'],
      'vibraphone มีแท่งโลหะและมอเตอร์ที่ทำให้เสียงสั่น ให้เสียงนุ่มกว่า glockenspiel', 'The vibraphone has metal bars and a motor that adds vibration to the sound.',
      ['marimba มีแท่งไม้', 'xylophone มีแท่งไม้', 'tubular bells เป็นท่อโลหะแขวนแนวตั้ง ไม่มีมอเตอร์'], ['The marimba has wooden bars', 'The xylophone has wooden bars', 'Tubular bells are hanging metal tubes with no motor'], null],
    ['ax03', 'Which of these percussion instruments plays notes of definite pitch?', ['Marimba', 'Tambourine', 'Castanets', 'Tam-tam'],
      'marimba มีแท่งไม้เรียงเป็นโน้ตแบบคีย์เปียโน จึงเล่นโน้ตที่มีระดับเสียงแน่นอนได้', 'The marimba has tuned wooden bars laid out like a keyboard, so it plays definite pitches.',
      ['tambourine ไม่มีระดับเสียงแน่นอน', 'castanets ไม่มีระดับเสียงแน่นอน', 'tam-tam (ฆ้องใหญ่) ไม่มีระดับเสียงแน่นอน'], ['The tambourine is of indefinite pitch', 'Castanets are of indefinite pitch', 'The tam-tam is of indefinite pitch'], null],
    ['ax04', 'Which of these percussion instruments is of indefinite pitch?', ['Triangle', 'Tubular bells', 'Glockenspiel', 'Xylophone'],
      'triangle ให้เสียงที่ไม่มีระดับเสียงแน่นอน เช่นเดียวกับ side drum, bass drum, cymbals', 'The triangle is of indefinite pitch, like the side drum, bass drum and cymbals.',
      ['tubular bells เล่นเป็นโน้ตได้', 'glockenspiel เล่นเป็นโน้ตได้', 'xylophone เล่นเป็นโน้ตได้'], ['Tubular bells play definite pitches', 'The glockenspiel plays definite pitches', 'The xylophone plays definite pitches'], null],
    ['ax05', 'A large gong struck with a beater is called a…', ['tam-tam', 'cymbal', 'triangle', 'timpani'],
      'tam-tam คือฆ้องขนาดใหญ่ ตีด้วยไม้ตี ไม่มีระดับเสียงแน่นอน', 'A tam-tam is a large gong struck with a beater; it is of indefinite pitch.',
      ['cymbals เป็นจานโลหะคู่ตีกระทบกันหรือตีด้วยไม้', 'triangle เป็นโลหะรูปสามเหลี่ยม', 'timpani เป็นกลองที่ตั้งเสียงได้'], ['Cymbals are metal plates clashed or struck', 'The triangle is a bent metal bar', 'Timpani are tuned drums'], null],
    ['ax06', 'Which statement about the harp is correct?', ['It is a string instrument that uses pedals or levers to change the pitch of its strings', 'It is a percussion instrument with metal bars', 'It reads only the alto clef', 'It is a transposing instrument in F'],
      'harp อยู่ในกลุ่มเครื่องสาย ดีดสาย อ่านโน้ตสองบรรทัดแบบเปียโน และใช้แป้นเหยียบหรือคันโยกเปลี่ยนระดับเสียงของสาย', 'The harp is a plucked string instrument, reads two staves like piano music, and uses pedals or levers to change string pitch.',
      ['harp ไม่ได้มีแท่งโลหะ', 'harp อ่านกุญแจซอลและกุญแจฟาสองบรรทัด', 'harp เสียงตรงกับที่เขียน'], ['The harp has no metal bars', 'The harp reads treble and bass staves', 'The harp sounds as written'], null],
    ['ax07', 'Which voice type lies between soprano and alto?', ['Mezzo-soprano', 'Baritone', 'Tenor', 'Countertenor'],
      'mezzo-soprano เป็นเสียงหญิงระดับกลาง อยู่ระหว่าง soprano กับ alto', 'Mezzo-soprano is the middle female voice, between soprano and alto.',
      ['baritone เป็นเสียงชาย อยู่ระหว่าง tenor กับ bass', 'tenor เป็นเสียงชายสูง', 'countertenor ไม่อยู่ในรายการเสียงของหลักสูตร Grade 5'], ['Baritone is a male voice between tenor and bass', 'Tenor is the high male voice', 'Countertenor is not among the six voice types at Grade 5'], null],
    ['ax08', 'Which list orders the six voice types from highest to lowest?', ['soprano, mezzo-soprano, alto, tenor, baritone, bass', 'soprano, alto, mezzo-soprano, tenor, bass, baritone', 'mezzo-soprano, soprano, alto, baritone, tenor, bass', 'soprano, mezzo-soprano, tenor, alto, baritone, bass'],
      'จากสูงไปต่ำ: soprano · mezzo-soprano · alto (เสียงหญิง) · tenor · baritone · bass (เสียงชาย)', 'Highest to lowest: soprano, mezzo-soprano, alto, tenor, baritone, bass.',
      ['mezzo-soprano สูงกว่า alto และ baritone สูงกว่า bass', 'soprano สูงที่สุด และ tenor สูงกว่า baritone', 'alto สูงกว่า tenor'], ['Mezzo-soprano is above alto, baritone above bass', 'Soprano is highest; tenor is above baritone', 'Alto is above tenor'], null],
  ]);

  add('Terms & signs', [
    ['ay01', 'What does “largamente” mean?', ['broadly', 'loudly', 'gradually slower', 'sweetly'], 'largamente = กว้าง ๆ ขยายออก (broadly)', 'largamente = broadly.', ['ดังคือ forte', 'ช้าลงทีละน้อยคือ rallentando', 'อ่อนหวานคือ dolce'], ['Loudly is forte', 'Gradually slower is rallentando', 'Sweetly is dolce'], null],
    ['ay02', 'What does “sonoro” mean?', ['resonant, with rich tone', 'with passion', 'simple, plain', 'in an undertone'], 'sonoro = เสียงก้องกังวาน มีเนื้อเสียงเต็ม', 'sonoro = resonant, with rich tone.', ['อย่างเร่าร้อนคือ appassionato', 'เรียบง่ายคือ semplice', 'เสียงเบาเหมือนกระซิบคือ sotto voce'], ['With passion is appassionato', 'Simple is semplice', 'In an undertone is sotto voce'], null],
    ['ay03', 'What does “con spirito” mean?', ['with spirit', 'with grief', 'with the bow', 'with a mute'], 'con spirito = อย่างมีชีวิตชีวา มีพลัง', 'con spirito = with spirit.', ['ด้วยความโศกเศร้าคือ con dolore', 'ใช้คันชักคือ arco', 'ใส่ที่ลดเสียงคือ con sordino'], ['With grief is con dolore', 'With the bow is arco', 'With a mute is con sordino'], null],
    ['ay04', 'What does “rinforzando” (rf, rfz) mean?', ['reinforcing — a sudden accent on a note or chord', 'gradually quieter', 'repeat from the beginning', 'held back'], 'rinforzando = เสริมแรง เน้นเสียงโน้ตหรือคอร์ดนั้นทันที', 'rinforzando = reinforcing, a sudden accent.', ['ค่อย ๆ เบาลงคือ diminuendo', 'เล่นซ้ำจากต้นคือ da capo', 'หน่วงไว้คือ ritenuto'], ['Gradually quieter is diminuendo', 'From the beginning is da capo', 'Held back is ritenuto'], null],
    ['ay05', 'What does “a niente” mean?', ['to nothing (fading to silence)', 'at choice', 'at the same speed', 'without'], 'a niente = จนถึงความเงียบ มักใช้คู่กับ diminuendo หรือ morendo', 'a niente = to nothing, fading to silence.', ['ตามใจผู้เล่นคือ ad libitum', 'ความเร็วเท่าเดิมคือ l’istesso tempo', 'ไม่มีคือ senza'], ['At choice is ad libitum', 'Same speed is l’istesso tempo', 'Without is senza'], null],
    ['ay06', 'What does “cantando” mean?', ['singing', 'detached', 'getting faster', 'playful'], 'cantando = เหมือนร้องเพลง ใกล้เคียงกับ cantabile', 'cantando = singing (similar to cantabile).', ['แยกขาดคือ staccato', 'เร็วขึ้นคือ accelerando', 'ขี้เล่นคือ giocoso'], ['Detached is staccato', 'Getting faster is accelerando', 'Playful is giocoso'], null],
    ['ay07', 'What does “con dolore” mean?', ['with grief, sorrowfully', 'with fire', 'with movement', 'with spirit'], 'con dolore = ด้วยความเศร้าโศก (dolore = ความเจ็บปวด)', 'con dolore = with grief.', ['ร้อนแรงคือ con fuoco', 'มีการเคลื่อนไหวคือ con moto', 'มีชีวิตชีวาคือ con spirito'], ['With fire is con fuoco', 'With movement is con moto', 'With spirit is con spirito'], null],
    ['ay08', 'Which German word means “sad”?', ['traurig', 'ruhig', 'lebhaft', 'schnell'], 'traurig = เศร้า ใกล้เคียงกับคำอิตาเลียน mesto', 'traurig = sad (like Italian mesto).', ['ruhig แปลว่าสงบ', 'lebhaft แปลว่ามีชีวิตชีวา', 'schnell แปลว่าเร็ว'], ['ruhig means peaceful', 'lebhaft means lively', 'schnell means fast'], null],
    ['ay09', 'What does the German term “ruhig” mean?', ['peaceful', 'lively', 'sad', 'fast'], 'ruhig = สงบ ใกล้เคียงกับคำอิตาเลียน tranquillo', 'ruhig = peaceful (like tranquillo).', ['มีชีวิตชีวาคือ lebhaft', 'เศร้าคือ traurig', 'เร็วคือ schnell'], ['Lively is lebhaft', 'Sad is traurig', 'Fast is schnell'], null],
    ['ay10', 'What does the German term “schnell” mean?', ['fast', 'slow', 'peaceful', 'at a moderate speed'], 'schnell = เร็ว ใกล้เคียงกับ allegro หรือ presto และคำฝรั่งเศส vite', 'schnell = fast (like allegro/presto, French vite).', ['ช้าคือ langsam', 'สงบคือ ruhig', 'ปานกลางคือ mässig'], ['Slow is langsam', 'Peaceful is ruhig', 'Moderate is mässig'], null],
    ['ay11', 'Which Italian term is closest in meaning to the German “mässig”?', ['moderato', 'vivace', 'mesto', 'lento'], 'mässig = ความเร็วปานกลาง ตรงกับ moderato และคำฝรั่งเศส modéré', 'mässig = at a moderate speed, like moderato (French modéré).', ['vivace ใกล้กับ lebhaft', 'mesto ใกล้กับ traurig', 'lento ใกล้กับ langsam'], ['vivace is close to lebhaft', 'mesto is close to traurig', 'lento is close to langsam'], null],
    ['ay12', 'In piano music, what does “una corda” mean?', ['press the left pedal', 'release the left pedal', 'press the right pedal', 'with the left hand'], 'una corda = เหยียบแป้นซ้าย (soft pedal) ยกเลิกด้วย tre corde', 'una corda = press the left (soft) pedal; cancelled by tre corde.', ['ปล่อยแป้นซ้ายคือ tre corde', 'แป้นขวาใช้เครื่องหมาย Ped.', 'มือซ้ายคือ m.s.'], ['Releasing it is tre corde', 'The right pedal is shown by Ped.', 'Left hand is m.s.'], null],
    ['ay13', 'In piano music, what does “tre corde” mean?', ['release the left pedal', 'press the left pedal', 'play three notes together', 'with the right hand'], 'tre corde = ปล่อยแป้นซ้าย ใช้หลัง una corda', 'tre corde = release the left pedal (after una corda).', ['เหยียบแป้นซ้ายคือ una corda', 'ไม่ได้หมายถึงจำนวนโน้ต', 'มือขวาคือ m.d.'], ['Pressing it is una corda', 'It is not about the number of notes', 'Right hand is m.d.'], null],
    ['ay14', 'In piano music, what does “m.s.” (mano sinistra) mean?', ['with the left hand', 'with the right hand', 'with the pedal', 'half voice'], 'mano sinistra (m.s.) = มือซ้าย ส่วน mano destra (m.d.) = มือขวา', 'mano sinistra (m.s.) = with the left hand; mano destra (m.d.) = right hand.', ['มือขวาคือ m.d.', 'ใช้แป้นคือ con pedale', 'mezza voce แปลว่าครึ่งเสียง'], ['Right hand is m.d.', 'With pedal is con pedale', 'Half voice is mezza voce'], null],
    ['ay15', 'In piano music, what does “senza pedale” mean?', ['without the right (sustaining) pedal', 'with the right pedal', 'press the left pedal', 'spread the chord'], 'senza pedale = ไม่ใช้แป้นขวา ตรงข้ามกับ con pedale', 'senza pedale = without the sustaining pedal (opposite of con pedale).', ['ใช้แป้นขวาคือ con pedale', 'แป้นซ้ายคือ una corda', 'เล่นคอร์ดไล่จากล่างใช้เส้นหยักแนวตั้ง'], ['With pedal is con pedale', 'Left pedal is una corda', 'Spreading a chord uses a vertical wavy line'], null],
    ['ay16', 'What does a vertical wavy line in front of a chord tell the player to do?', ['spread the chord, starting from the bottom note', 'play the chord very short', 'trill on the top note', 'repeat the chord'], 'เส้นหยักแนวตั้งหน้าคอร์ด = เล่นโน้ตในคอร์ดไล่จากล่างขึ้นบนอย่างเร็ว (spread chord) พบในเพลงเปียโนและฮาร์ป', 'A vertical wavy line means spread (arpeggiate) the chord from the bottom upwards; common in piano and harp music.', ['เล่นสั้นใช้จุด staccato', 'trill ใช้ tr', 'การเล่นซ้ำใช้เครื่องหมายซ้ำ'], ['Short is staccato', 'A trill is marked tr', 'Repeats use repeat signs'], null],
  ]);
})();
