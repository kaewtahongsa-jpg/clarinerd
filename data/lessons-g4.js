/* =========================================================
   บทเรียน ABRSM Grade 4 แบบหนังสือเรียน (9 ธ.ค. 2569)
   10 บทตามหัวข้อในหลักสูตร ABRSM Music Theory ฉบับ 2020 และลำดับบทของหนังสือ Discovering Music Theory Grade 4
   (ใช้หนังสือเป็นแนวการจัดลำดับเท่านั้น เนื้อหา ตัวอย่าง และทำนองเขียนขึ้นใหม่ทั้งหมด)
   เนื้อหาตามหัวข้อ Grade 4 ใน Qualification Specification และรูปแบบคำถามของข้อสอบตัวอย่าง Grade 4
   ========================================================= */
(() => {
  const { S, R, C, BAR, run, start, H, TIP, WARN, TRY, set } = window.LESSON_KIT;
  const O = (k, dur, x) => ({ keys: [k], dur: dur || 'q', ...(x || {}) });
  const D = (k, dur, x) => O(k, dur || 'q', { dots: 1, ...(x || {}) });
  const K = (k, dur, x) => ({ keys: [k], dur: dur || 'q', accs: [''], ...(x || {}) });
  const Lb = (k, dur, t, x) => ({ keys: [k], dur: dur || 'q', ...(t ? { txt: t } : {}), ...(x || {}) });
  const Ck = (ks, dur, accs) => ({ keys: ks, dur: dur || 'w', accs: accs || ks.map(() => '') });
  const KNOW = (t) => `<div class="callout know"><b>รู้ไหมว่า</b> ${t}</div>`;
  const REM = (t) => `<div class="callout rem"><b>อย่าลืม</b> ${t}</div>`;
  const PROG = (t) => `<div class="callout prog"><b>ความคืบหน้าของคุณ</b> ${t}</div>`;
  const EX = (n, t) => `<div class="callout exbox"><b class="exn">แบบฝึกหัด ${n}</b> ${t}</div>`;
  const INTRO = (items) => `<div class="book-intro">${items.map((i) => `<span>${i}</span>`).join('')}</div>`;
  const EXAM4 = '<div class="callout"><b>ข้อสอบจริง</b> ABRSM Music Theory Grade 4 สอบออนไลน์ 7 ส่วน คะแนนเต็ม 75 (Rhythm 10 · Pitch 10 · Keys and Scales 15 · Intervals 10 · Triads and Chords 10 · Terms, Signs and Instruments 10 · Music in Context 10) เวลาไม่เกิน 2 ชั่วโมง ผ่านที่ 50 · Merit 60 · Distinction 65 สัดส่วนคะแนนต่างจาก Grade 1–3 และเนื้อหาของ Grade 1–3 ยังออกสอบด้วย</div>';

  /* ================================ บทที่ 1 RHYTHM 1 ================================ */
  set('abrsm14', 'g4-rhythm1', `${start()}
${INTRO(['ในบทนี้จะได้เรียน', 'breve โน้ตยาวที่สุด', 'โน้ตและตัวหยุดประจุดสองจุด', 'duplet ใน compound time', 'เขียนห้องใหม่ระหว่าง simple กับ compound time'])}
${EXAM4}

${H('breve: ยาวเท่า semibreve 2 ตัว')}
<p><b>breve</b> คือค่าโน้ตที่ยาวที่สุดในหลักสูตร ยาวเท่า semibreve 2 ตัว หรือ crotchet 8 ตัว หัวโน้ตกลวงและมีเส้นตั้งสองข้าง ตัวหยุดของ breve เป็นแท่งดำเต็มช่องระหว่างเส้นที่ 3 กับเส้นที่ 4 ห้องที่เงียบทั้งห้องใน 4/2 ใช้ breve rest</p>
${S('4/2: breve 1 ตัวเต็มห้อง · breve rest เต็มห้อง', { clef: 'treble', time: '4/2', notes: [O('G4', '1/2'), BAR, R('1/2')] })}
<table><tr><th>ค่าโน้ต</th><th>เท่ากับ crotchet</th></tr><tr><td>breve</td><td>8</td></tr><tr><td>semibreve</td><td>4</td></tr><tr><td>minim</td><td>2</td></tr><tr><td>crotchet</td><td>1</td></tr></table>
${TRY('breve เท่ากับ minim กี่ตัว', 'breve = semibreve 2 ตัว = minim <b>4</b> ตัว')}

${H('โน้ตประจุดสองจุด')}
<p>จุดแรกเพิ่มค่าอีกครึ่งหนึ่งของโน้ต จุดที่สองเพิ่มอีกครึ่งหนึ่งของจุดแรก เช่น crotchet ประจุดสองจุด = crotchet + quaver + semiquaver = semiquaver 7 ตัว มักตามด้วยโน้ตสั้น ๆ ที่เติมให้ครบจังหวะ ตัวหยุดก็มีจุดสองจุดได้เช่นกัน</p>
${S('crotchet ประจุดสองจุด + semiquaver = 2 จังหวะ · minim ประจุดสองจุด + quaver = 4 จังหวะ', { clef: 'treble', time: '4/4', notes: [O('A4', 'q', { dots: 2 }), O('B4', '16'), O('C5', 'h'), BAR, O('C5', 'h', { dots: 2 }), O('D5', '8')] })}
<table><tr><th>โน้ตประจุดสองจุด</th><th>เท่ากับ</th></tr><tr><td>minim</td><td>minim + crotchet + quaver (quaver 7 ตัว)</td></tr><tr><td>crotchet</td><td>crotchet + quaver + semiquaver (semiquaver 7 ตัว)</td></tr><tr><td>quaver</td><td>quaver + semiquaver + demisemiquaver (demisemiquaver 7 ตัว)</td></tr></table>
${TIP('โน้ตประจุดสองจุดยาวเท่ากับหน่วยย่อยที่เล็กลงสองขั้น 7 ตัวเสมอ')}
${TRY('quaver ประจุดสองจุดเท่ากับ demisemiquaver กี่ตัว', 'quaver = 4 · จุดแรก 2 · จุดที่สอง 1 → <b>7</b> ตัว')}

${H('duplet: 2 ตัวในเวลาของ 3 ตัว')}
<p>ใน compound time จังหวะหนึ่งแบ่งได้ 3 ส่วน ถ้าอยากแบ่งเป็น 2 ส่วนเท่า ๆ กัน ใช้ <b>duplet</b> คือโน้ต 2 ตัวที่มีเลข 2 กำกับ เล่นในเวลาของโน้ตชนิดเดียวกัน 3 ตัว ตรงข้ามกับ triplet ใน simple time ที่เป็น 3 ตัวในเวลาของ 2 ตัว</p>
${S('6/8: duplet เป็นจังหวะที่ 1 · quaver 3 ตัวเป็นจังหวะที่ 2', { clef: 'treble', time: '6/8', beam: true, groups: ['3/8'], tuplets: [{ start: 0, count: 2, occupied: 3 }], notes: run(['C5', 'D5', 'E5', 'F5', 'G5'], '8') })}
${KNOW('ข้อสอบตัวอย่าง Grade 4 ข้อ 1.3 ให้เติมตัวเลข เช่น crotchet triplet ใน 3/2 เท่ากับ minim กี่ตัว (คำตอบคือ 1)')}
${TRY('ใน 6/8 quaver duplet ยาวเท่ากับ quaver กี่ตัว', '2 ตัวในเวลาของ 3 ตัว จึงยาวเท่า quaver <b>3</b> ตัว (1 จังหวะ dotted crotchet)')}

${H('เขียนใหม่ระหว่าง simple กับ compound time (แบบข้อ 1.2)')}
<p>จำนวนจังหวะในห้องเท่าเดิม แต่ชนิดของจังหวะเปลี่ยน: crotchet ใน simple time กลายเป็น dotted crotchet ใน compound time · triplet ใน simple time กลายเป็นโน้ตธรรมดา 3 ตัว · quaver ธรรมดา 2 ตัวใน simple time ต้องเขียนเป็น duplet ใน compound time</p>
${S('3/4 → 9/8 (ความยาวและจำนวนจังหวะเท่าเดิม)', { multi: [{ label: '3/4', n: { clef: 'treble', time: '3/4', beam: true, groups: ['1/4'], tuplets: [{ start: 1, count: 3 }], notes: [O('B4'), O('A4', '8'), O('B4', '8'), O('C5', '8'), O('D5', '8'), O('B4', '8')] } }, { label: '9/8', n: { clef: 'treble', time: '9/8', beam: true, groups: ['3/8'], tuplets: [{ start: 4, count: 2, occupied: 3 }], notes: [D('B4'), O('A4', '8'), O('B4', '8'), O('C5', '8'), O('D5', '8'), O('B4', '8')] } }] })}
${WARN('ตัวเลือกที่ผิดในข้อสอบมักยังมีเลข 3 กำกับใน compound time หรือลืมเขียน duplet')}
${TRY('ห้อง 2/4 ที่มี crotchet 2 ตัว เขียนใหม่ใน compound time จะได้อะไร', '<b>6/8</b> กับ dotted crotchet 2 ตัว')}

${EX(1, 'ชุด “breve โน้ตประจุดสองจุด และ duplet” — แบบข้อ 1.3')}
${EX(2, 'ชุด “เขียนใหม่ระหว่าง simple กับ compound time” — แบบข้อ 1.2')}
${PROG('ทำ 2 ชุดได้ 80% แล้วไปบทที่ 2 เรื่องอัตราจังหวะใหม่')}`);

  /* ================================ บทที่ 2 RHYTHM 2 ================================ */
  set('abrsm14', 'g4-rhythm2', `${start()}
${INTRO(['ในบทนี้จะได้เรียน', 'อัตราจังหวะครบทุกแบบ', '4/8 · 6/4 9/4 · 6/16 9/16 12/16', 'อัตราจังหวะที่ยาวเท่ากัน', 'จับกลุ่มโน้ตและตัวหยุด'])}

${H('อัตราจังหวะครบทุกแบบ')}
<p>Grade 4 ใช้อัตราจังหวะ simple และ compound ได้ทุกแบบ ทั้ง duple triple และ quadruple ตัวเลขล่างบอกโน้ตที่ใช้นับ ส่วนตัวเลขบนบอกจำนวน ถ้าตัวเลขบนเป็น 6 9 หรือ 12 คือ compound และจังหวะเป็นโน้ตประจุด</p>
<table><tr><th></th><th>duple</th><th>triple</th><th>quadruple</th></tr><tr><td>simple</td><td>2/2 2/4 2/8</td><td>3/2 3/4 3/8</td><td>4/2 4/4 4/8</td></tr><tr><td>compound</td><td>6/4 6/8 6/16</td><td>9/4 9/8 9/16</td><td>12/4 12/8 12/16</td></tr></table>
${S('6/4 = 2 จังหวะ dotted minim · 9/16 = 3 จังหวะ dotted quaver', { multi: [{ label: '6/4', n: { clef: 'treble', time: '6/4', notes: [Lb('C5', 'h', '1', { dots: 1 }), Lb('G4', 'h', '2', { dots: 1 })] } }, { label: '9/16', n: { clef: 'treble', time: '9/16', beam: true, groups: ['3/16'], notes: [Lb('E5', '16', '1'), O('D5', '16'), O('C5', '16'), Lb('D5', '8', '2', { dots: 1 }), Lb('G4', '8', '3', { dots: 1 })] } }] })}
${TIP('จังหวะของ compound: ตัวเลขล่าง 4 = dotted minim · 8 = dotted crotchet · 16 = dotted quaver')}
${TRY('9/4 มีกี่จังหวะ จังหวะละโน้ตอะไร', '9 ÷ 3 = <b>3 จังหวะ</b> จังหวะละ <b>dotted minim</b> (compound triple)')}

${H('อัตราจังหวะที่ยาวเท่ากัน (แบบข้อ 1.1)')}
<p>หลายอัตราจังหวะยาวเท่ากัน เช่น 3/2 6/4 และ 12/8 ยาว crotchet 6 ตัวเท่ากันหมด ข้อสอบตัวอย่างข้อ 1.1 ใช้สามตัวนี้เป็นตัวเลือกพร้อมกัน วิธีตัดสินคือดูการจับกลุ่มและโน้ตที่คร่อมจังหวะ ถ้าโน้ตตัวใดคร่อมจังหวะของอัตราจังหวะนั้น ตัวเลือกนั้นใช้ไม่ได้</p>
${S('3/2: dotted crotchet + quaver · minim · ตัวหยุด crotchet + quaver 2 ตัว (จังหวะละ minim)', { clef: 'bass', time: '3/2', beam: true, groups: ['1/2'], notes: [D('D3'), O('F3', '8'), O('A3', 'h'), R('q'), O('G3', '8'), O('F3', '8')] })}
<table><tr><th>ยาวเท่ากัน</th><th>ต่างกันที่จังหวะ</th></tr><tr><td>3/2 · 6/4 · 12/8</td><td>minim 3 · dotted minim 2 · dotted crotchet 4</td></tr><tr><td>3/4 · 6/8 · 12/16</td><td>crotchet 3 · dotted crotchet 2 · dotted quaver 4</td></tr><tr><td>3/8 · 6/16</td><td>quaver 3 · dotted quaver 2</td></tr></table>
${TRY('ในภาพข้างบน ถ้าเป็น 6/4 minim ตัวที่ 3 จะเป็นอย่างไร', 'จังหวะของ 6/4 แบ่งที่ crotchet ตัวที่ 3 minim ที่เริ่ม crotchet ตัวที่ 2 จะ<b>คร่อมจังหวะ</b> จึงเป็น 6/4 ไม่ได้')}

${H('จับกลุ่มโน้ตในอัตราจังหวะใหม่ (แบบข้อ 1.4)')}
<p>หลักเดิมคือต้องเห็นทุกจังหวะ: 6/16 9/16 12/16 จับ semiquaver ทีละ 3 ตัว · 3/2 จับ quaver ทีละ 4 ตัวตาม minim · ใน compound time ที่มี duplet ให้ duplet เป็นกลุ่มของตัวเอง</p>
${S('12/16: semiquaver ทีละ 3 ตัว 4 กลุ่ม', { clef: 'treble', time: '12/16', beam: true, groups: ['3/16'], notes: run(['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'E5', 'D5', 'C5', 'B4', 'A4'], '16') })}
${TRY('ใน 9/16 semiquaver 9 ตัวควรจับกลุ่มอย่างไร', '<b>3 + 3 + 3</b> ตามจังหวะ dotted quaver')}

${H('ตัวหยุดในอัตราจังหวะใหม่ (แบบข้อ 1.5)')}
<p>จังหวะที่เงียบทั้งจังหวะใช้ตัวหยุดที่ยาวเท่าจังหวะ: 6/4 และ 9/4 ใช้ dotted minim rest · 6/16 9/16 12/16 ใช้ dotted quaver rest · ห้องที่เงียบทั้งห้องใน 4/2 ใช้ breve rest ส่วนกติกาเดิมยังใช้ทุกข้อ คือตัวหยุดต้องไม่คร่อมจุดเริ่มของจังหวะ</p>
${S('6/4: จังหวะที่ 2 เงียบ ใช้ dotted minim rest', { clef: 'treble', time: '6/4', notes: [O('A4', 'h', { dots: 1 }), R('h', 1)] })}
${WARN('ใน 6/4 minim rest ที่เริ่ม crotchet ตัวที่ 3 จะคร่อมจังหวะที่ 2 ต้องแยกเป็น crotchet rest 2 ตัว')}
${TRY('ใน 9/16 ถ้าจังหวะที่ 2 เงียบทั้งจังหวะ ใช้ตัวหยุดอะไร', '<b>dotted quaver rest</b>')}

${EX(1, 'ชุด “หาอัตราจังหวะของห้อง” — แบบข้อ 1.1')}
${EX(2, 'ชุด “บอกชนิดของอัตราจังหวะ” — ทบทวนชนิดของอัตราจังหวะทุกแบบ')}
${EX(3, 'ชุด “การจับกลุ่มและตัวหยุด” — แบบข้อ 1.4 และ 1.5')}
${EX(4, 'ชุด “รวมทุกแบบของส่วน Rhythm” — ทบทวนส่วนที่ 1 ทั้งหมด')}
${PROG('ส่วน Rhythm ของ Grade 4 มี 10 คะแนน ทำ 4 ชุดได้ 80% แล้วไปบทที่ 3 เรื่องกุญแจอัลโต')}`);

  /* ================================ บทที่ 3 PITCH ================================ */
  set('abrsm14', 'g4-pitch', `${start()}
${INTRO(['ในบทนี้จะได้เรียน', 'กุญแจอัลโต', 'double sharp และ double flat', 'enharmonic: เสียงเดียวกันคนละชื่อ', 'เขียนโน้ตเสียงเดิมในกุญแจอื่น'])}

${H('กุญแจอัลโต')}
<p><b>กุญแจอัลโต</b> (alto clef หรือ C clef) จุดกึ่งกลางของกุญแจอยู่บนเส้นที่ 3 และบอกว่าเส้นนั้นคือ middle C เครื่องดนตรีหลักที่ใช้คือวิโอลา เส้นจากล่างขึ้นบนคือ F A C E G และช่องคือ G B D F</p>
${S('กุญแจอัลโต: middle C อยู่บนเส้นกลาง', { clef: 'alto', notes: [Lb('F3', 'w', 'F'), Lb('A3', 'w', 'A'), Lb('C4', 'w', 'C'), Lb('E4', 'w', 'E'), Lb('G4', 'w', 'G')] })}
${S('middle C ตัวเดียวกันในสามกุญแจ', { multi: [{ label: 'ซอล', n: { clef: 'treble', notes: [O('C4', 'w')] } }, { label: 'อัลโต', n: { clef: 'alto', notes: [O('C4', 'w')] } }, { label: 'ฟา', n: { clef: 'bass', notes: [O('C4', 'w')] } }] })}
${TIP('กุญแจอัลโต: เส้น F A C E G · ช่อง G B D F')}
${TRY('ในกุญแจอัลโต โน้ตบนเส้นที่ 4 คืออะไร', 'เส้นจากล่าง F A C E → เส้นที่ 4 คือ <b>E</b>')}

${H('double sharp และ double flat')}
<p><b>double sharp</b> (เขียนเป็นเครื่องหมาย ×) ยกโน้ตขึ้น 2 ครึ่งเสียง ส่วน <b>double flat</b> (♭♭) ลดลง 2 ครึ่งเสียง ใช้เมื่อต้องยกหรือลดโน้ตที่มีชาร์ปหรือแฟลตอยู่แล้ว เช่น ขั้นที่ 7 ของ G♯ minor คือ F♯ ยกขึ้นเป็น F double sharp</p>
${S('F double sharp · B double flat · กลับเป็นชาร์ปตัวเดียว', { clef: 'treble', notes: [O('F##4', 'w'), O('Bbb4', 'w'), BAR, O('F##4', 'w'), O('F#4', 'w', { accs: ['#'] })] })}
${REM('จะเปลี่ยนจาก double sharp กลับเป็นชาร์ปตัวเดียว ให้เขียนชาร์ปตัวเดียวหน้าโน้ต')}
${TRY('C double sharp เสียงเดียวกับโน้ตอะไร', 'C ยกขึ้น 2 ครึ่งเสียง = <b>D</b>')}

${H('enharmonic: เสียงเดียวกันคนละชื่อ (แบบข้อ 2.4)')}
<p>โน้ตสองตัวที่กดคีย์เปียโนตัวเดียวกันแต่ชื่อต่างกันเรียกว่า enharmonic equivalent เช่น F♯ กับ G♭ · E♯ กับ F · C double sharp กับ D ข้อสอบให้เลือกโน้ตที่เป็น enharmonic ของโน้ตที่กำหนด</p>
${S('F♯ = G♭ · E♯ = F · B double flat = A', { clef: 'treble', notes: [O('F#4', 'h'), O('Gb4', 'h'), BAR, O('E#4', 'h'), O('F4', 'h'), BAR, O('Bbb4', 'h'), O('A4', 'h')] })}
${TRY('enharmonic ของ G♯ คืออะไร', '<b>A♭</b>')}

${H('เขียนโน้ตเสียงเดิมในกุญแจอื่น (แบบข้อ 2.2–2.3)')}
<p>ข้อสอบให้เขียนโน้ตเสียงเดิมในกุญแจซอล อัลโต หรือฟา และเทียบห้องสองห้องว่าเป็นเสียงเดิมหรือต่างกันหนึ่ง octave ให้หาตำแหน่งเทียบกับ middle C ก่อนเสมอ: เส้นน้อยใต้กุญแจซอล · เส้นกลางของกุญแจอัลโต · เส้นน้อยเหนือกุญแจฟา</p>
${S('G♯ เหนือ middle C: กุญแจอัลโตเส้นบนสุด = กุญแจซอลช่องที่ 2', { multi: [{ label: 'อัลโต', n: { clef: 'alto', notes: [O('G#4', 'w')] } }, { label: 'ซอล', n: { clef: 'treble', notes: [O('G#4', 'w')] } }] })}
${WARN('อย่าลอกตำแหน่งเดิมบนบรรทัด เส้นที่ 2 ของกุญแจอัลโตคือ A แต่เส้นที่ 2 ของกุญแจซอลคือ G')}
${TRY('A บนเส้นที่ 2 ของกุญแจอัลโต ถ้าเขียนในกุญแจซอลเสียงเดิมจะอยู่ตรงไหน', 'A ใต้ middle C อยู่บน<b>เส้นน้อยเส้นที่ 2 ใต้บรรทัด</b>กุญแจซอล')}

${EX(1, 'ชุด “อ่านโน้ตกุญแจอัลโตและดับเบิลชาร์ป/แฟลต” — แบบข้อ 2.1')}
${EX(2, 'ชุด “เสียงเดิมในอีกกุญแจ และเทียบห้อง” — แบบข้อ 2.2 และ 2.3')}
${EX(3, 'ชุด “enharmonic” — แบบข้อ 2.4')}
${PROG('ส่วน Pitch ของ Grade 4 มี 10 คะแนน ทำ 3 ชุดได้ 80% แล้วไปบทที่ 4 เรื่องคีย์ 5 ชาร์ปและ 5 แฟลต')}`);

  /* ================================ บทที่ 4 KEYS 1 ================================ */
  set('abrsm14', 'g4-keys1', `${start()}
${INTRO(['ในบทนี้จะได้เรียน', 'ชื่อขั้นของบันไดเสียง', 'B major (5 ชาร์ป)', 'D♭ major (5 แฟลต)', 'key signature ในสามกุญแจ'])}

${H('ชื่อขั้นของบันไดเสียง')}
<p>แต่ละขั้นของบันไดเสียงมีชื่อเฉพาะ (technical names) ใช้ได้กับทุกคีย์ ข้อสอบตัวอย่างถามเช่น “The mediant is B” จริงหรือเท็จ</p>
<table><tr><th>ขั้น</th><th>ชื่อ</th><th>จำง่าย</th></tr><tr><td>1</td><td>tonic</td><td>โน้ตหลักของคีย์</td></tr><tr><td>2</td><td>supertonic</td><td>เหนือโทนิก</td></tr><tr><td>3</td><td>mediant</td><td>กึ่งกลางระหว่างโทนิกกับโดมิแนนต์</td></tr><tr><td>4</td><td>subdominant</td><td>ใต้โดมิแนนต์</td></tr><tr><td>5</td><td>dominant</td><td>สำคัญรองจากโทนิก</td></tr><tr><td>6</td><td>submediant</td><td>กึ่งกลางระหว่างโทนิกกับซับโดมิแนนต์ (นับลง)</td></tr><tr><td>7</td><td>leading note</td><td>นำกลับเข้าโทนิก (ในไมเนอร์คือขั้นที่ 7 ที่ยกขึ้น)</td></tr></table>
${TRY('submediant ของ G major คือโน้ตอะไร', 'ขั้นที่ 6 ของ G major = <b>E</b>')}

${H('B major: 5 ชาร์ป')}
<p>ต่อจาก E major ไปอีกคู่ 5 คือ B major มีชาร์ป 5 ตัว คือ F♯ C♯ G♯ D♯ A♯ ชาร์ปตัวใหม่ (A♯) เป็นขั้นที่ 7</p>
${S('B major ขาขึ้น', { clef: 'treble', key: 'B', notes: ['B3', 'C#4', 'D#4', 'E4', 'F#4', 'G#4', 'A#4', 'B4'].map((k) => K(k)) })}
${TRY('leading note ของ B major คืออะไร', 'ขั้นที่ 7 = <b>A♯</b>')}

${H('D♭ major: 5 แฟลต')}
<p>ต่อจาก A♭ major ไปอีกคู่ 4 คือ D♭ major มีแฟลต 5 ตัว คือ B♭ E♭ A♭ D♭ G♭ แฟลตตัวรองสุดท้าย (D♭) คือชื่อคีย์</p>
${S('D♭ major ขาขึ้น ในกุญแจฟา', { clef: 'bass', key: 'Db', notes: ['Db3', 'Eb3', 'F3', 'Gb3', 'Ab3', 'Bb3', 'C4', 'Db4'].map((k) => K(k)) })}
${KNOW('ใน D♭ major โน้ต C และ F ไม่มีแฟลต ข้อสอบชอบถามว่าโน้ตเหล่านี้ต้องเติมเครื่องหมายหรือไม่')}
${TRY('dominant ของ D♭ major คืออะไร', 'ขั้นที่ 5 = <b>A♭</b>')}

${H('key signature ในสามกุญแจ (แบบข้อ 3.1–3.2)')}
<p>key signature ต้องเรียงลำดับถูกและวางบนเส้นหรือช่องที่ถูกในแต่ละกุญแจ ข้อสอบตัวอย่างถาม key signature ของ C♯ minor และ D♭ major</p>
${S('5 ชาร์ป (B major) ในกุญแจซอล อัลโต และฟา', { multi: [{ label: 'ซอล', n: { clef: 'treble', key: 'B' } }, { label: 'อัลโต', n: { clef: 'alto', key: 'B' } }, { label: 'ฟา', n: { clef: 'bass', key: 'B' } }] })}
${S('5 แฟลต (D♭ major) ในกุญแจซอล อัลโต และฟา', { multi: [{ label: 'ซอล', n: { clef: 'treble', key: 'Db' } }, { label: 'อัลโต', n: { clef: 'alto', key: 'Db' } }, { label: 'ฟา', n: { clef: 'bass', key: 'Db' } }] })}
${WARN('ในกุญแจอัลโต ตำแหน่งของเครื่องหมายต่างจากกุญแจซอลและฟา ให้จำจากภาพ')}
${TRY('5 ชาร์ปเรียงอย่างไร', '<b>F♯ C♯ G♯ D♯ A♯</b>')}

${EX(1, 'ชุด “key signature ที่เขียนถูก” — แบบข้อ 3.1–3.2')}
${EX(2, 'ชุด “ชื่อขั้นของบันไดเสียง” — แบบข้อ 3.7 ข้อย่อย (d)')}
${EX(3, 'ชุด “บันไดเสียงเขียนถูกหรือไม่” — แบบข้อ 3.6')}
${PROG('ทำ 3 ชุดได้ 80% แล้วไปบทที่ 5 เรื่อง G♯ minor B♭ minor และ chromatic scale')}`);

  /* ================================ บทที่ 5 KEYS 2 ================================ */
  set('abrsm14', 'g4-keys2', `${start()}
${INTRO(['ในบทนี้จะได้เรียน', 'G♯ minor และ B♭ minor', 'F double sharp ใน G♯ minor', 'ข้อความเกี่ยวกับบันไดเสียง', 'chromatic scale'])}

${H('G♯ minor และ B♭ minor')}
<p>ไมเนอร์คู่สัมพันธ์ของ B major คือ G♯ minor (5 ชาร์ป) และของ D♭ major คือ B♭ minor (5 แฟลต) ทั้งสองคีย์มีทั้ง harmonic และ melodic เหมือนไมเนอร์อื่น ๆ</p>
${S('G♯ minor harmonic: ขั้นที่ 7 คือ F double sharp', { clef: 'treble', key: 'B', notes: [K('G#4'), K('A#4'), K('B4'), K('C#5'), K('D#5'), K('E5'), O('F##5', 'q', { accs: ['##'] }), K('G#5')] })}
${S('B♭ minor harmonic: ขั้นที่ 7 คือ A♮', { clef: 'bass', key: 'Db', notes: [K('Bb2'), K('C3'), K('Db3'), K('Eb3'), K('F3'), K('Gb3'), O('A3', 'q', { accs: ['n'] }), K('Bb3')] })}
${WARN('ขั้นที่ 7 ของ G♯ minor ต้องเขียนเป็น F double sharp ไม่ใช่ G เพราะต้องใช้ตัวอักษร F')}
${TRY('B♭ melodic minor ขาขึ้น ขั้นที่ 6 และ 7 คืออะไร', 'G♭ ยกเป็น <b>G♮</b> และ A♭ ยกเป็น <b>A♮</b>')}

${H('เติมโน้ตและตรวจบันไดเสียง (แบบข้อ 3.5–3.6)')}
<p>ข้อสอบให้เติมโน้ต X Y ให้ครบบันไดเสียง และเลือกบรรทัดที่เขียนบันไดเสียงที่กำหนดถูกต้อง เช่น F melodic minor ขาขึ้น หรือ B major ขาลง ตรวจทีละตัวว่าเครื่องหมายตรงกับคีย์และรูปของบันไดเสียง</p>
${S('F♯ harmonic minor: F♯ G♯ A B C♯ D E♯ F♯', { clef: 'treble', notes: run(['F#4', 'G#4', 'A4', 'B4', 'C#5', 'D5', 'E#5', 'F#5'], 'q') })}
${TRY('ในข้อสอบตัวอย่างข้อ 3.5 (F♯ harmonic minor) X คือขั้นที่ 3 ตัวเลือกคือ B♭ A♯ A C คำตอบคืออะไร', 'ขั้นที่ 3 ของ F♯ minor คือ <b>A</b> (A♯ คือของ F♯ major)')}

${H('ข้อความเกี่ยวกับบันไดเสียง (แบบข้อ 3.7)')}
<p>ข้อสอบให้ดูบันไดเสียงหนึ่งบรรทัด แล้วตัดสินข้อความ 4 ข้อ เช่น ชื่อบันไดเสียงถูกไหม ขั้นคู่ที่กว้างที่สุดระหว่างโน้ตติดกัน จำนวนคู่ semitone และชื่อขั้น</p>
<table><tr><th>บันไดเสียง</th><th>ขั้นคู่ที่กว้างที่สุด (โน้ตติดกัน)</th><th>คู่ semitone</th></tr><tr><td>major</td><td>major 2nd</td><td>2 คู่ (3–4 · 7–8)</td></tr><tr><td>harmonic minor</td><td>augmented 2nd (ขั้น 6–7)</td><td>3 คู่ (2–3 · 5–6 · 7–8)</td></tr><tr><td>melodic minor ขาขึ้น</td><td>major 2nd</td><td>2 คู่ (2–3 · 7–8)</td></tr></table>
${TRY('บันไดเสียง G♯ harmonic minor มีคู่ semitone กี่คู่', '<b>3 คู่</b>')}

${H('chromatic scale (แบบข้อ 3.4)')}
<p>chromatic scale ไล่ทีละครึ่งเสียงทุกตัว 12 ครั้งจนถึง octave กติกาการเขียน: ใช้ทุกตัวอักษร A ถึง G และไม่ใช้ตัวอักษรเดียวกันเกิน 2 ครั้งติดกัน วิธีที่ง่ายที่สุดคือขาขึ้นใช้ชาร์ป ขาลงใช้แฟลต</p>
${S('chromatic scale เริ่มที่ G ขาขึ้น', { clef: 'treble', notes: [O('G4'), O('G#4'), O('A4'), O('A#4'), O('B4'), O('C5'), O('C#5'), O('D5'), O('D#5'), O('E5'), O('F5'), O('F#5'), O('G5')] })}
${WARN('ถ้าตัวอักษรใดหายไปทั้งหมด หรือใช้ตัวอักษรเดียวกัน 3 ครั้งติดกัน (เช่น F F♯ F double sharp) ถือว่าเขียนผิด')}
${TRY('chromatic scale ขาลงจาก C ใช้เครื่องหมายแบบไหนง่ายที่สุด', '<b>แฟลต</b>: C B B♭ A A♭ G G♭ F E E♭ D D♭ C')}

${EX(1, 'ชุด “คีย์ไมเนอร์และทำนอง” — แบบข้อ 3.3')}
${EX(2, 'ชุด “เติมโน้ตให้ครบบันไดเสียง” — แบบข้อ 3.5 และ 3.7')}
${EX(3, 'ชุด “chromatic scale” — แบบข้อ 3.4')}
${PROG('ส่วน Keys and Scales มี 15 คะแนน ทำบทที่ 4 และ 5 ได้ 80% แล้วไปบทที่ 6 เรื่องขั้นคู่ทุกชนิด')}`);

  /* ================================ บทที่ 6 INTERVALS ================================ */
  set('abrsm14', 'g4-intervals', `${start()}
${INTRO(['ในบทนี้จะได้เรียน', 'ขั้นคู่ระหว่างโน้ตสองตัวใดก็ได้', 'augmented และ diminished', 'ขั้นคู่ในบันไดเสียง harmonic minor', 'เขียนโน้ตให้เป็นขั้นคู่'])}

${H('ขั้นคู่ระหว่างโน้ตสองตัวใดก็ได้')}
<p>Grade 3 นับขั้นคู่จากโทนิกเท่านั้น Grade 4 นับจากโน้ตตัวใดก็ได้ในบันไดเสียงของคีย์ใน Grade 4 วิธีเดิมยังใช้ได้: นับตัวอักษรเพื่อหาตัวเลข แล้วนับ semitone เพื่อหาชนิด</p>
${S('ใน C major: D ถึง F = minor 3rd · E ถึง C = minor 6th · F ถึง B = augmented 4th', { clef: 'treble', notes: [C(['D4', 'F4'], 'h'), C(['E4', 'C5'], 'h'), C(['F4', 'B4'], 'h')] })}
${TRY('ใน C major จาก B ขึ้นไป F เป็นขั้นคู่อะไร', 'คู่ 5 ห่าง 6 semitones = <b>diminished 5th</b>')}

${H('augmented และ diminished')}
<p>ขั้นคู่ที่กว้างกว่า major หรือ perfect ครึ่งเสียงเรียกว่า <b>augmented</b> ขั้นคู่ที่แคบกว่า minor หรือ perfect ครึ่งเสียงเรียกว่า <b>diminished</b> ตัวอักษรยังเหมือนเดิม เปลี่ยนแค่เครื่องหมาย</p>
<table><tr><th>คู่</th><th>diminished</th><th>minor</th><th>major / perfect</th><th>augmented</th></tr><tr><td>2nd</td><td>–</td><td>1</td><td>2</td><td>3</td></tr><tr><td>3rd</td><td>2</td><td>3</td><td>4</td><td>–</td></tr><tr><td>4th</td><td>4</td><td>–</td><td>5 (perfect)</td><td>6</td></tr><tr><td>5th</td><td>6</td><td>–</td><td>7 (perfect)</td><td>8</td></tr><tr><td>6th</td><td>7</td><td>8</td><td>9</td><td>–</td></tr><tr><td>7th</td><td>9</td><td>10</td><td>11</td><td>–</td></tr></table>
${TIP('perfect ±1 = augmented/diminished · major −1 = minor · minor −1 = diminished · major +1 = augmented')}
${TRY('C ขึ้นไป G♯ เป็นขั้นคู่อะไร', 'คู่ 5 ห่าง 8 semitones (perfect 5th = 7) → <b>augmented 5th</b>')}

${H('ขั้นคู่ในบันไดเสียง harmonic minor')}
<p>harmonic minor มีขั้นคู่ augmented และ diminished ที่เจอบ่อยในข้อสอบ เช่น ขั้นที่ 6 ถึง 7 เป็น augmented 2nd และขั้นที่ 7 ขึ้นไปขั้นที่ 3 (octave ถัดไป) เป็น diminished 4th</p>
${S('A harmonic minor: F ถึง G♯ = augmented 2nd · G♯ ถึง C = diminished 4th', { clef: 'treble', notes: [C(['F4', 'G#4'], 'h'), BAR, C(['G#4', 'C5'], 'h')] })}
${KNOW('ข้อสอบตัวอย่าง Grade 4 ข้อ 4.1 ให้เขียน major 3rd · perfect 5th · diminished 4th · minor 6th · major 7th · augmented 4th จากโน้ตที่กำหนด')}
${TRY('ใน A minor จาก G♯ ขึ้นไป F เป็นขั้นคู่อะไร', 'คู่ 7 ห่าง 9 semitones → <b>diminished 7th</b>')}

${H('เขียนโน้ตให้เป็นขั้นคู่ (แบบข้อ 4.1)')}
<p>นับตัวอักษรขึ้นไปตามตัวเลขก่อน แล้วเลือกเครื่องหมายให้จำนวน semitone ถูกต้อง ระวัง augmented 4th กับ diminished 5th เสียงเท่ากันแต่ตัวอักษรต่างกัน</p>
${S('จาก E♭: augmented 4th = A♮ · diminished 5th = B double flat', { clef: 'treble', notes: [C(['Eb4', 'A4'], 'h'), BAR, C(['Eb4', 'Bbb4'], 'h')] })}
${TRY('perfect 5th เหนือ B คือโน้ตอะไร', 'นับ B C D E F → ตัวอักษร F · B ถึง F ห่าง 6 จึงต้องเป็น <b>F♯</b> (7 semitones)')}

${EX(1, 'ชุด “บอกชนิดของขั้นคู่” — แบบข้อ 4.2')}
${EX(2, 'ชุด “หาโน้ตที่ทำให้เป็นขั้นคู่” — แบบข้อ 4.1')}
${PROG('ส่วน Intervals มี 10 คะแนน ทำ 2 ชุดได้ 80% แล้วไปบทที่ 7 เรื่องคอร์ด I IV V')}`);

  /* ================================ บทที่ 7 TRIADS & CHORDS ================================ */
  set('abrsm14', 'g4-chords', `${start()}
${INTRO(['ในบทนี้จะได้เรียน', 'ทรัยแอด I IV และ V', 'คอร์ดในคีย์ไมเนอร์', 'บอกคอร์ดในท่อนเพลง'])}

${H('ทรัยแอด I IV และ V')}
<p>Grade 4 ใช้ทรัยแอดใน root position (โน้ตล่างสุดเป็น root) บน 3 ขั้นสำคัญ: <b>I</b> บนโทนิก · <b>IV</b> บนซับโดมิแนนต์ · <b>V</b> บนโดมิแนนต์ ใช้เลขโรมันเรียกคอร์ด</p>
${S('C major: I (C E G) · IV (F A C) · V (G B D)', { clef: 'treble', notes: [C(['C4', 'E4', 'G4'], 'h'), C(['F4', 'A4', 'C5'], 'h'), C(['G4', 'B4', 'D5'], 'h')] })}
${TRY('IV ของ D major คือทรัยแอดอะไร', 'ขั้นที่ 4 ของ D major คือ G → <b>G B D</b>')}

${H('คอร์ดในคีย์ไมเนอร์')}
<p>หลักสูตรกำหนดให้ใช้ harmonic minor: <b>i</b> เป็นทรัยแอดไมเนอร์ · <b>iv</b> เป็นไมเนอร์ · <b>V</b> มีขั้นที่ 7 ที่ยกขึ้นเป็นคู่ 3 จึงเป็นทรัยแอดเมเจอร์ (ในข้อสอบเขียนเป็น I IV V ทั้งหมด)</p>
${S('A minor: I (A C E) · IV (D F A) · V (E G♯ B)', { clef: 'treble', notes: [C(['A3', 'C4', 'E4'], 'h'), C(['D4', 'F4', 'A4'], 'h'), C(['E4', 'G#4', 'B4'], 'h')] })}
${WARN('ข้อสอบตัวอย่างข้อ 5.1 มีข้อหลอก เช่น “This is the dominant triad in B♭ major” ต้องตรวจทั้งโน้ตล่างและเครื่องหมาย')}
${TRY('V ของ F♯ minor คืออะไร', 'ขั้นที่ 5 คือ C♯ · ขั้นที่ 7 ที่ยกขึ้นคือ E♯ → <b>C♯ E♯ G♯</b>')}

${H('บอกคอร์ดในท่อนเพลง (แบบข้อ 5.2–5.3)')}
<p>คอร์ดในเพลงจริงมักมีโน้ตซ้ำและเรียงสลับตำแหน่ง ให้รวบรวมชื่อโน้ตทั้งหมดก่อน ตัดตัวซ้ำออก แล้วดูว่าตรงกับ I IV หรือ V ของคีย์นั้น</p>
${S('G minor: คอร์ด 4 เสียง IV · I · V (โน้ตล่างสุดเป็น root)', { clef: 'bass', key: 'Bb', notes: [Ck(['C3', 'G3', 'C4', 'Eb4'], 'h'), Ck(['G2', 'D3', 'G3', 'Bb3'], 'h'), Ck(['D3', 'A3', 'D4', 'F#4'], 'h', ['', '', '', '#'])] })}
${TRY('ใน G minor คอร์ดที่มีโน้ต D F♯ A คือคอร์ดอะไร', 'D คือขั้นที่ 5 → <b>V</b> (F♯ คือขั้นที่ 7 ที่ยกขึ้น)')}

${EX(1, 'ชุด “ทรัยแอด I IV V” — แบบข้อ 5.1 และ 5.2')}
${EX(2, 'ชุด “บอกคอร์ดในท่อนเพลง” — แบบข้อ 5.3')}
${PROG('ส่วน Triads and Chords มี 10 คะแนน ทำ 2 ชุดได้ 80% แล้วไปบทที่ 8 เรื่องเครื่องดนตรี')}`);

  /* ================================ บทที่ 8 INSTRUMENTS ================================ */
  set('abrsm14', 'g4-instruments', `${start()}
${INTRO(['ในบทนี้จะได้เรียน', 'เครื่องดนตรี 16 ชิ้นในวงออร์เคสตรา', 'กุญแจที่แต่ละเครื่องใช้', 'เสียงสูงและต่ำในแต่ละกลุ่ม', 'คำสั่งของเครื่องสาย'])}

${H('เครื่องดนตรี 16 ชิ้นแบ่ง 4 กลุ่ม')}
<p>หลักสูตร Grade 4 กำหนดเครื่องดนตรีในวงออร์เคสตรา 16 ชิ้น ต้องรู้ว่าอยู่กลุ่มไหน ใช้กุญแจอะไร และเสียงสูงหรือต่ำอย่างคร่าว ๆ</p>
<table><tr><th>กลุ่ม</th><th>เครื่องดนตรี (เรียงจากเสียงสูงไปต่ำ)</th></tr><tr><td>เครื่องสาย (string)</td><td>violin · viola · cello · double bass</td></tr><tr><td>เครื่องลมไม้ (woodwind)</td><td>flute · oboe · clarinet · bassoon</td></tr><tr><td>เครื่องทองเหลือง (brass)</td><td>trumpet · horn · trombone · tuba</td></tr><tr><td>เครื่องกระทบ (percussion)</td><td>timpani · side drum · bass drum · cymbals</td></tr></table>
${TIP('เสียงต่ำที่สุดของแต่ละกลุ่ม: double bass · bassoon · tuba')}
${TRY('cello เป็นเครื่องสายที่เสียงต่ำที่สุดหรือไม่', '<b>ไม่ใช่</b> double bass ต่ำกว่า (ข้อสอบตัวอย่างข้อ 6.4)')}

${H('กุญแจที่แต่ละเครื่องใช้')}
<table><tr><th>กุญแจ</th><th>เครื่องดนตรี</th></tr><tr><td>กุญแจซอล</td><td>violin · flute · oboe · clarinet · trumpet · horn</td></tr><tr><td>กุญแจอัลโต</td><td>viola</td></tr><tr><td>กุญแจฟา</td><td>cello · double bass · bassoon · trombone · tuba · timpani</td></tr></table>
${KNOW('cello bassoon และ trombone ใช้กุญแจอื่นได้ด้วยเมื่อเล่นโน้ตสูง แต่กุญแจหลักคือกุญแจฟา')}
${TRY('เครื่องดนตรีใดใช้กุญแจอัลโตเป็นหลัก', '<b>viola</b>')}

${H('ระดับเสียงของเครื่องกระทบ')}
<p>เครื่องกระทบแบ่งเป็นแบบมีระดับเสียงแน่นอน (definite pitch) ซึ่งตั้งเสียงเป็นโน้ตได้ และแบบไม่มีระดับเสียงแน่นอน (indefinite pitch) ในรายการของ Grade 4 มีแค่ timpani ที่เป็น definite pitch</p>
<table><tr><th>definite pitch</th><th>indefinite pitch</th></tr><tr><td>timpani</td><td>side drum · bass drum · cymbals</td></tr></table>
${TRY('cymbals มีระดับเสียงแน่นอนหรือไม่', '<b>ไม่มี</b> (indefinite pitch)')}

${H('คำสั่งของเครื่องสายและ mute')}
<table><tr><th>คำสั่ง</th><th>ความหมาย</th></tr><tr><td>pizzicato (pizz.)</td><td>ดีดสายด้วยนิ้ว</td></tr><tr><td>arco</td><td>กลับมาสีด้วยคันชัก</td></tr><tr><td>up bow (V) · down bow (⊓)</td><td>สีคันชักขึ้น · ลง</td></tr><tr><td>con sord. · senza sord.</td><td>ใส่ mute · ไม่ใส่ mute</td></tr><tr><td>avec sourdine(s) · sans sourdine(s)</td><td>ใส่ mute · ไม่ใส่ mute (ภาษาฝรั่งเศส)</td></tr><tr><td>sul G</td><td>เล่นบนสาย G</td></tr></table>
${WARN('arco ไม่ได้แปลว่าเล่นใกล้หย่อง (ข้อหลอกในข้อสอบตัวอย่าง) และเครื่องทองเหลืองก็ใส่ mute เล่น con sord. ได้')}
${TRY('tuba เล่น con sord. ได้ไหม', '<b>ได้</b> เครื่องทองเหลืองใส่ mute ได้')}

${EX(1, 'ชุด “เครื่องดนตรีในวงออร์เคสตรา” — แบบข้อ 6.4')}
${PROG('ข้อเครื่องดนตรีอยู่ในส่วนที่ 6 (10 คะแนน) ทำชุดได้ 80% แล้วไปบทที่ 9 เรื่อง ornaments และศัพท์ใหม่')}`);

  /* ================================ บทที่ 9 TERMS & ORNAMENTS ================================ */
  set('abrsm14', 'g4-terms', `${start()}
${INTRO(['ในบทนี้จะได้เรียน', 'ornaments 6 แบบ', 'ศัพท์อิตาเลียนใหม่ 15 คำ', 'ศัพท์ฝรั่งเศส 6 คำ', 'ศัพท์ที่ความหมายใกล้กัน'])}

${H('ornaments: เครื่องหมายประดับโน้ต')}
<p>Grade 4 ต้องจำชื่อของเครื่องหมายประดับ 6 แบบได้จากสัญลักษณ์ (ยังไม่ต้องเขียนวิธีเล่นออกมา)</p>
${S('trill · upper turn · upper mordent · lower mordent', { clef: 'treble', notes: [O('D5', 'q', { orn: 'tr' }), O('D5', 'q', { orn: 'turn' }), O('D5', 'q', { orn: 'mordent' }), O('D5', 'q', { orn: 'mordent_inverted' })] })}
${S('acciaccatura (มีขีดเฉียง) · appoggiatura (ไม่มีขีด)', { clef: 'treble', notes: [O('D5', 'h', { grace: { keys: ['E5'], dur: '8', slash: true } }), O('D5', 'h', { grace: { keys: ['E5'], dur: '8', slash: false } })] })}
<table><tr><th>ornament</th><th>สังเกตจาก</th></tr><tr><td>trill</td><td>อักษร tr</td></tr><tr><td>upper turn</td><td>รูปตัว S นอน</td></tr><tr><td>upper mordent</td><td>เส้นหยักสั้น ไม่มีขีดตั้ง</td></tr><tr><td>lower mordent</td><td>เส้นหยักสั้น มีขีดตั้งผ่าน</td></tr><tr><td>acciaccatura</td><td>โน้ตเล็กมีขีดเฉียง เล่นเร็วมาก</td></tr><tr><td>appoggiatura</td><td>โน้ตเล็กไม่มีขีด กินเวลาจากโน้ตหลัก</td></tr></table>
${TRY('เส้นหยักสั้นที่มีขีดตั้งผ่านคือ ornament อะไร', '<b>lower mordent</b>')}

${H('ศัพท์อิตาเลียนใหม่')}
<table><tr><th>ศัพท์</th><th>ความหมาย</th></tr><tr><td>affettuoso</td><td>tenderly · อ่อนโยน</td></tr><tr><td>alla breve</td><td>นับ minim เป็นจังหวะ (2/2)</td></tr><tr><td>amabile</td><td>pleasant · น่าฟัง</td></tr><tr><td>appassionato</td><td>with passion · เร่าร้อน</td></tr><tr><td>assai</td><td>very · มาก</td></tr><tr><td>come prima</td><td>as before · เหมือนตอนแรก</td></tr><tr><td>comodo, tempo comodo</td><td>at a comfortable speed · ความเร็วสบาย ๆ</td></tr><tr><td>con brio</td><td>with vigour, lively · มีพลัง</td></tr><tr><td>deciso</td><td>with determination · เด็ดขาด</td></tr><tr><td>larghetto</td><td>rather slow · ค่อนข้างช้า (ไม่ช้าเท่า largo)</td></tr><tr><td>mesto</td><td>sad · เศร้า</td></tr><tr><td>misterioso</td><td>mysterious · ลึกลับ</td></tr><tr><td>ritmico</td><td>rhythmically · จังหวะชัด</td></tr><tr><td>rubato, tempo rubato</td><td>with some freedom of time · ยืดหดจังหวะได้</td></tr><tr><td>stringendo</td><td>gradually getting faster · ค่อย ๆ เร็วขึ้น</td></tr></table>
${TRY('tempo rubato แปลว่าอะไร', '<b>with some freedom of time</b> (ข้อสอบตัวอย่างข้อ 6.1)')}

${H('ศัพท์ฝรั่งเศส')}
<p>Grade 4 เริ่มมีศัพท์ภาษาฝรั่งเศส 6 คำ ส่วนใหญ่มีคู่ภาษาอิตาเลียนที่เรียนมาแล้ว</p>
<table><tr><th>ฝรั่งเศส</th><th>ความหมาย</th><th>คู่ภาษาอิตาเลียน</th></tr><tr><td>animé</td><td>animated, lively</td><td>animato</td></tr><tr><td>douce</td><td>sweet</td><td>dolce</td></tr><tr><td>lent</td><td>slow</td><td>lento</td></tr><tr><td>modéré</td><td>at a moderate speed</td><td>moderato</td></tr><tr><td>retenu</td><td>held back</td><td>ritenuto</td></tr><tr><td>vite</td><td>quick</td><td>–</td></tr></table>
${TRY('ศัพท์ใดความหมายใกล้กับ mesto', '<b>triste</b> (เศร้าทั้งคู่)')}

${H('ศัพท์ที่ความหมายใกล้กัน (แบบข้อ 6.2)')}
<p>ข้อสอบตัวอย่างข้อ 6.2 ให้เลือกศัพท์ที่ความหมายคล้ายกับคำที่กำหนด จับคู่ไว้ล่วงหน้าจะช่วยได้มาก เช่น mesto–triste · stringendo–accelerando · deciso–risoluto · rallentando–ritardando · lent–lento · douce–dolce</p>
${REM('ศัพท์ของ Grade 1–3 ยังออกสอบ ส่วนที่ 6 มี 10 คะแนน ทั้งศัพท์ ornament และเครื่องดนตรี')}
${TRY('ศัพท์ใดความหมายใกล้กับ stringendo', '<b>accelerando</b> (ค่อย ๆ เร็วขึ้น)')}

${EX(1, 'ชุด “ศัพท์ใหม่ของ Grade 4” — แบบข้อ 6.1')}
${EX(2, 'ชุด “ornaments และศัพท์ที่ความหมายใกล้กัน” — แบบข้อ 6.2 และ 6.3')}
${EX(3, 'ชุด “ศัพท์ทบทวน” — ศัพท์ของ Grade 1–4 รวมกัน')}
${PROG('ทำ 3 ชุดได้ 80% แล้วไปบทที่ 10 Music in Context')}`);

  /* ================================ บทที่ 10 MUSIC IN CONTEXT ================================ */
  set('abrsm14', 'g4-context', `${start()}
${INTRO(['ในบทนี้จะได้เรียน', 'ส่วนที่ 7 ของ Grade 4 มี 10 คะแนน', 'คำถามที่ตอบเป็นตัวเลข', 'ห้องที่ฟังเหมือนกัน และเขียนใหม่ด้วยค่าโน้ตสองเท่า'])}

${H('ส่วนที่ 7 ถามอะไรบ้าง')}
<p>Grade 4 ให้ทำนองที่ยาวและซับซ้อนขึ้น แล้วถาม 10 ข้อ ข้อสอบตัวอย่างมีคำถามตอบเป็นตัวเลข 5 ข้อ จริงหรือเท็จ 3 ข้อ หาห้องที่ฟังเหมือนห้องที่กำหนด 1 ข้อ และเขียนห้องใหม่ด้วยค่าโน้ตสองเท่า 1 ข้อ</p>
<table><tr><th>คำถาม</th><th>ต้องดูอะไร</th></tr><tr><td>โน้ตตัวนี้ยาวกี่ semiquaver</td><td>จุด 1 หรือ 2 จุด</td></tr><tr><td>เครื่องหมายอยู่ห้องไหน</td><td>sf · staccatissimo · ornament</td></tr><tr><td>ขั้นคู่ชนิดนี้มีกี่ครั้ง</td><td>ไล่ทีละคู่โน้ตที่อยู่ติดกัน</td></tr><tr><td>leading note มีกี่ตัว</td><td>ขั้นที่ 7 ที่ยกขึ้นของคีย์</td></tr><tr><td>ห้องที่ฟังเหมือนกัน</td><td>enharmonic หรือกุญแจอื่นที่เสียงเท่าเดิม</td></tr></table>
${TRY('ห้องหนึ่งเขียน F♭ แทน E จังหวะเหมือนเดิม ฟังเหมือนกันไหม', '<b>เหมือน</b> เพราะ F♭ เสียงเดียวกับ E (enharmonic)')}

${H('อ่านทำนองอย่างเป็นระบบ')}
<p>ก่อนตอบให้ดูอัตราจังหวะ กุญแจ (อาจเป็นกุญแจอัลโต) key signature และเครื่องหมายจร คำบอกความเร็ว ความดัง และเครื่องหมายประดับ ทำนองตัวอย่างข้างล่างมีโน้ตประจุดสองจุด trill และ sf</p>
${S('ตัวอย่าง: E major 4/4 (2 ห้อง)', { clef: 'treble', key: 'E', time: '4/4', beam: true, groups: ['1/4'], end: 'final', barNums: true, notes: [K('B4', 'q', { dots: 2, txt: 'mf' }), K('C#5', '16'), K('E5'), K('G#5', '8'), K('E5', '8'), BAR, K('F#5', 'h', { orn: 'tr' }), K('D#5', 'q', { txt: 'sf' }), K('B4')] })}
${TRY('ในตัวอย่างนี้ โน้ตแรกยาวกี่ semiquaver', 'crotchet ประจุดสองจุด = 4 + 2 + 1 = <b>7</b>')}

${EX(1, 'ชุด “ทำนอง 3 เพลงพร้อมคำถาม” — ทำนอง A (E major) · B (G minor กุญแจอัลโต) · C (D♭ major)')}
${PROG('ส่วน Music in Context มี 10 คะแนน ทำแล้วไปทำข้อสอบจำลองในบทถัดไป')}`);

  /* ================================ ข้อสอบจำลอง ================================ */
  set('abrsm14', 'g4-mock', `${start()}
${INTRO(['ก่อนทำข้อสอบจำลอง', 'สัดส่วนคะแนนใหม่ของ Grade 4', 'สิ่งที่ต่างจาก Grade 3'])}

${H('รูปแบบข้อสอบจริง')}
<p>ข้อสอบ ABRSM Music Theory Grade 4 สอบออนไลน์ เวลาไม่เกิน 2 ชั่วโมง คะแนนเต็ม 75 สัดส่วนต่างจาก Grade 1–3 ข้อสอบจำลองชุดนี้ใช้คำถามแบบเดียวกับข้อสอบตัวอย่าง Grade 4 ของ ABRSM และสุ่มโจทย์ใหม่ทุกครั้ง</p>
<table><tr><th>ส่วน</th><th>คะแนน</th><th>เรียนในบทที่</th></tr><tr><td>1 Rhythm</td><td>10</td><td>1 · 2</td></tr><tr><td>2 Pitch</td><td>10</td><td>3</td></tr><tr><td>3 Keys and Scales</td><td>15</td><td>4 · 5</td></tr><tr><td>4 Intervals</td><td>10</td><td>6</td></tr><tr><td>5 Triads and Chords</td><td>10</td><td>7</td></tr><tr><td>6 Terms, Signs and Instruments</td><td>10</td><td>8 · 9</td></tr><tr><td>7 Music in Context</td><td>10</td><td>10</td></tr></table>
<p>เกณฑ์ผล: Pass 50–59 · Merit 60–64 · Distinction 65–75</p>
${TRY('ส่วนไหนของ Grade 4 มีคะแนนมากที่สุด', '<b>ส่วนที่ 3 Keys and Scales</b> (15 คะแนน)')}

${H('สิ่งที่ต่างจาก Grade 3')}
<ul><li>ส่วนที่ 1: breve โน้ตประจุดสองจุด duplet และอัตราจังหวะทุกแบบ</li><li>ส่วนที่ 2: กุญแจอัลโต double sharp/flat และ enharmonic</li><li>ส่วนที่ 3: คีย์ถึง 5 ชาร์ป 5 แฟลต ชื่อขั้น และ chromatic scale</li><li>ส่วนที่ 4: ขั้นคู่ทุกชนิดรวม augmented และ diminished</li><li>ส่วนที่ 5: คอร์ด I IV V</li><li>ส่วนที่ 6: ornaments ศัพท์ฝรั่งเศส และเครื่องดนตรี</li><li>ส่วนที่ 7: 10 คะแนน มีข้อหาห้องที่ฟังเหมือนกันและข้อเขียนใหม่ด้วยค่าโน้ตสองเท่า</li></ul>
${REM('ข้อสอบจำลองสุ่มโจทย์ใหม่ทุกครั้ง ทำได้หลายรอบ ดูคะแนนแยกส่วนแล้วกลับไปทำแบบฝึกหัดของบทที่ได้ต่ำกว่า 60%')}
${TRY('ได้ 58 จาก 75 คะแนน ได้ผลระดับใด', '50–59 = <b>Pass</b>')}
${PROG('จบ Grade 4 แล้ว ไปต่อคอร์สทฤษฎีดนตรี ABRSM Grade 5 ได้เลย')}`);
})();
