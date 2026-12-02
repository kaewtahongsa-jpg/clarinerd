/* บทเรียนละเอียดแบบทีละขั้น — ทฤษฎีดนตรี ABRSM Grade 4 และ Grade 5 (โหลดหลัง lessons-theory1.js) */
(() => {
  const { S, N, K, A, R, C, BAR, run, inKey, start, H, TIP, WARN, TRY, set } = window.LESSON_KIT;

  /* ================================ GRADE 4 ================================ */
  set('abrsm14', 'a-g4', `${start()}
<p>Grade 4 เพิ่มเรื่องใหม่หลายเรื่อง ที่สำคัญที่สุดคือ<b>กุญแจอัลโต</b>, <b>ขั้นคู่ทุกชนิด</b> และ<b>คอร์ด I IV V</b> อ่านทีละขั้นและทำ “ลองคิด” ให้ได้ก่อนไปต่อ</p>

${H('ค่าโน้ตใหม่: breve และโน้ตประจุดสองจุด')}
<p><b>Breve</b> ยาวเท่ากับ semibreve 2 ตัว หรือ 8 crotchet ใช้ในอัตราจังหวะอย่าง 4/2</p>
<p><b>Double-dotted note:</b> จุดแรกเพิ่มครึ่งหนึ่งของโน้ต จุดที่สองเพิ่มอีกครึ่งหนึ่งของจุดแรก</p>
<table><tr><th>โน้ต</th><th>คิดอย่างไร</th><th>ยาวกี่ crotchet</th></tr><tr><td>double-dotted minim</td><td>2 + 1 + ½</td><td>3½</td></tr><tr><td>double-dotted crotchet</td><td>1 + ½ + ¼</td><td>1¾</td></tr></table>
${S('double-dotted minim ตามด้วย quaver = 4 crotchet พอดี', { clef: 'treble', time: '4/4', notes: [N('B4', 'h', 2), N('B4', '8')] })}
${TRY('double-dotted crotchet ต้องตามด้วยโน้ตอะไรจึงครบ 2 crotchet', 'double-dotted crotchet ยาว 1¾ ขาดอีก ¼ จึงตามด้วย <b>semiquaver</b>')}

${H('duplet และอัตราจังหวะทั้งหมด')}
<p><b>Duplet</b> ใช้ใน compound time คือโน้ต 2 ตัวในเวลาของโน้ตชนิดเดียวกัน 3 ตัว เป็นคู่ตรงข้ามของ triplet</p>
${S('6/8: quaver duplet 1 กลุ่ม ยาวเท่ากับ dotted crotchet 1 จังหวะ', { clef: 'treble', time: '6/8', beam: true, groups: ['3/8'], notes: [...run(['G4', 'A4', 'B4'], '8'), N('C5', '8'), N('B4', '8')], tuplets: [{ start: 3, count: 2, occupied: 3 }] })}
<p>Grade 4 ต้องจำแนกอัตราจังหวะได้ทุกแบบ ดูสองอย่างคือ จังหวะหลักแบ่งย่อยเป็น 2 หรือ 3 และมีกี่จังหวะ</p>
<table><tr><th></th><th>Duple (2)</th><th>Triple (3)</th><th>Quadruple (4)</th></tr><tr><td><b>Simple</b></td><td>2/2 · 2/4</td><td>3/2 · 3/4 · 3/8</td><td>4/2 · 4/4 · 4/8</td></tr><tr><td><b>Compound</b></td><td>6/4 · 6/8 · 6/16</td><td>9/4 · 9/8 · 9/16</td><td>12/4 · 12/8 · 12/16</td></tr></table>
${TIP('Triplet = 3 ในที่ของ 2 (ใช้ใน simple) · Duplet = 2 ในที่ของ 3 (ใช้ใน compound)')}
${TRY('6/4 เป็นอัตราจังหวะแบบใด', 'ตัวบนเป็น 6 จึงเป็น compound และ 6 ÷ 3 = 2 จังหวะ (จังหวะละ dotted minim) จึงเป็น <b>compound duple</b>')}

${H('กุญแจอัลโต (alto clef)')}
<p>กุญแจอัลโตเป็น C clef จุดกึ่งกลางของกุญแจชี้ที่<b>เส้นที่ 3</b> เส้นนั้นคือ <b>middle C</b> ใช้กับวิโอลา</p>
${S('กุญแจอัลโต: เส้นที่ 3 = middle C แล้วนับขึ้นลงทีละขั้น', { clef: 'alto', notes: run(['F3', 'A3', 'C4', 'E4', 'G4'], 'w') })}
${S('middle C ในกุญแจอัลโต อยู่บนเส้นที่ 3 พอดี', { clef: 'alto', notes: [N('C4', 'w')] })}
<p>เส้นของกุญแจอัลโตจากล่างขึ้นบนคือ F A C E G และช่องคือ G B D F</p>
${TIP('เริ่มที่เส้นกลาง = C เสมอ แล้วนับจากตรงนั้น อย่าใช้คำช่วยจำของกุญแจซอล')}
${TRY('ในกุญแจอัลโต โน้ตบนเส้นบนสุด (เส้นที่ 5) คือโน้ตอะไร', 'เส้นที่ 3 คือ C ขึ้นไป D (ช่อง) E (เส้นที่ 4) F (ช่อง) <b>G</b> (เส้นที่ 5) คือ G ที่อยู่เหนือ middle C')}

${H('ดับเบิลชาร์ป ดับเบิลแฟลต และ enharmonic')}
<ul><li><b>Double sharp (𝄪)</b> ยกขึ้น 2 semitone เช่น F𝄪 เสียงเดียวกับ G</li><li><b>Double flat (𝄫)</b> ลดลง 2 semitone เช่น B𝄫 เสียงเดียวกับ A</li></ul>
<p>โน้ตที่เสียงเดียวกันแต่เขียนต่างกันเรียกว่า <b>enharmonic equivalents</b> เช่น C♯ กับ D♭, E♯ กับ F, C♭ กับ B</p>
${S('enharmonic: C♯ กับ D♭ · E♯ กับ F', { clef: 'treble', notes: [N('C#5', 'h'), N('Db5', 'h'), BAR, N('E#5', 'h'), N('F5', 'h')] })}
${TRY('enharmonic equivalent ของ G♭ ที่เป็นชาร์ปคือโน้ตอะไร', 'G♭ ต่ำกว่า G 1 semitone ซึ่งเป็นเสียงเดียวกับ F ที่ยกขึ้น 1 semitone คือ <b>F♯</b>')}

${H('คีย์ถึง 5 ชาร์ป 5 แฟลต และชื่อขั้นของบันไดเสียง')}
<table><tr><th>Key signature</th><th>Major</th><th>Minor</th></tr><tr><td>5♯ (F C G D A)</td><td>B major</td><td>G♯ minor</td></tr><tr><td>5♭ (B E A D G)</td><td>D♭ major</td><td>B♭ minor</td></tr></table>
${S('B major: 5 ชาร์ป', { clef: 'treble', key: 'B', notes: inKey(['B3', 'C#4', 'D#4', 'E4', 'F#4', 'G#4', 'A#4', 'B4']) })}
<p>ขั้นของบันไดเสียงมีชื่อเรียก (technical names) ซึ่งข้อสอบใช้ถาม</p>
<table><tr><th>ขั้น</th><th>ชื่อ</th><th>ขั้น</th><th>ชื่อ</th></tr><tr><td>1</td><td>tonic</td><td>5</td><td>dominant</td></tr><tr><td>2</td><td>supertonic</td><td>6</td><td>submediant</td></tr><tr><td>3</td><td>mediant</td><td>7</td><td>leading note</td></tr><tr><td>4</td><td>subdominant</td><td></td><td></td></tr></table>
${WARN('G♯ harmonic minor ต้องยกขั้นที่ 7 จาก F♯ เป็น F𝄪 เขียนเป็น G ไม่ได้ เพราะบันไดเสียงต้องใช้ชื่อตัวอักษรครบทุกตัว ตัวละครั้ง')}
${TRY('subdominant ของ D♭ major คือโน้ตอะไร', 'D♭ major: D♭ E♭ F <b>G♭</b> A♭ B♭ C ขั้นที่ 4 คือ <b>G♭</b>')}

${H('บันไดเสียงโครมาติก (chromatic scale)')}
<p>Chromatic scale เดินทีละ semitone ครบ 12 เสียงใน 1 octave หลักการเขียนคือ<b>แต่ละเส้นหรือช่องมีโน้ตได้ไม่เกิน 2 ตัว</b> และอย่างน้อย 1 ตัว</p>
${S('chromatic scale ขาขึ้นจาก C (ใช้ชาร์ป)', { clef: 'treble', notes: run(['C4', 'C#4', 'D4', 'D#4', 'E4', 'F4', 'F#4', 'G4', 'G#4', 'A4', 'A#4', 'B4', 'C5'], '8') })}
${TIP('ขาขึ้นนิยมใช้ชาร์ป ขาลงนิยมใช้แฟลต')}
${TRY('ถ้าเขียนขาขึ้นว่า C – C♯ – C𝄪 – D♯ … ผิดหลักตรงไหน', 'ตำแหน่ง C มีโน้ตถึง <b>3 ตัว</b> (C, C♯, C𝄪) ซึ่งเกิน 2 ตัว ควรเขียน C – C♯ – D – D♯')}

${H('ขั้นคู่ทุกชนิด: augmented และ diminished')}
<p>Grade 4 ต้องบอก interval ได้ครบทุกชนิดภายใน 1 octave ใช้ 3 ขั้นตอน</p>
<ol><li>นับ<b>ตัวเลข</b>จากชื่อตัวอักษร (ไม่สนเครื่องหมาย)</li><li>หา interval ที่อยู่ใน<b>บันไดเสียงเมเจอร์ของโน้ตตัวล่าง</b> (major หรือ perfect)</li><li>เทียบว่าโน้ตตัวบนของโจทย์กว้างขึ้นหรือแคบลงกี่ semitone แล้วเลื่อนตามแผนผังนี้</li></ol>
<table><tr><th>กลุ่ม</th><th>แคบลง 2</th><th>แคบลง 1</th><th>ในบันไดเสียง</th><th>กว้างขึ้น 1</th></tr><tr><td>2nd 3rd 6th 7th</td><td>diminished</td><td>minor</td><td><b>major</b></td><td>augmented</td></tr><tr><td>4th 5th 8ve</td><td></td><td>diminished</td><td><b>perfect</b></td><td>augmented</td></tr></table>
${S('perfect 4th (F–B♭) · augmented 4th (F–B) · perfect 5th (B–F♯) · diminished 5th (B–F)', { clef: 'treble', notes: [C(['F4', 'Bb4']), C(['F4', 'B4']), C(['B4', 'F#5']), C(['B4', 'F5'])] })}
${WARN('ชื่อ interval ตัดสินจากชื่อตัวอักษร ไม่ใช่จากเสียง เช่น C–G♯ เป็น augmented 5th แต่ C–A♭ ซึ่งเสียงเดียวกันเป็น minor 6th')}
${TRY('E♭ ขึ้นไป A เป็น interval อะไร', 'ขั้นที่ 1: E F G A = 4th · ขั้นที่ 2: E♭ major มี A♭ ดังนั้น E♭–A♭ คือ perfect 4th · ขั้นที่ 3: A สูงกว่า A♭ 1 semitone จึงเป็น <b>augmented 4th</b>')}

${H('ทรัยแอดและคอร์ด I, IV, V')}
<p>ทรัยแอดสร้างได้บนทุกขั้นของบันไดเสียง Grade 4 ใช้ 3 คอร์ดหลัก เรียกด้วยเลขโรมันตามขั้นของโน้ตราก</p>
<table><tr><th>คอร์ด</th><th>สร้างบน</th><th>ใน C major</th></tr><tr><td>I</td><td>tonic</td><td>C E G</td></tr><tr><td>IV</td><td>subdominant</td><td>F A C</td></tr><tr><td>V</td><td>dominant</td><td>G B D</td></tr></table>
${S('คอร์ด I · IV · V ใน C major', { clef: 'treble', notes: [C(['C4', 'E4', 'G4']), C(['F4', 'A4', 'C5']), C(['G4', 'B4', 'D5'])] })}
${S('คอร์ด I · IV · V ใน A minor (V ใช้ G♯ จาก harmonic minor)', { clef: 'treble', notes: [C(['A3', 'C4', 'E4']), C(['D4', 'F4', 'A4']), C(['E4', 'G#4', 'B4'])] })}
<p><b>วิธีบอกชื่อคอร์ดจากโน้ต:</b> หาโน้ตรากของคอร์ด (โน้ตตัวล่างสุดเมื่อเรียงเป็นคู่ 3 ซ้อนกัน) แล้วดูว่าเป็นขั้นที่เท่าไรของคีย์</p>
${TIP('ในคีย์ไมเนอร์ คอร์ด V เป็นเมเจอร์ เพราะใช้ขั้นที่ 7 ที่ยกขึ้น')}
${TRY('ใน G major คอร์ด D – F♯ – A คือคอร์ดอะไร', 'โน้ตรากคือ D ซึ่งเป็นขั้นที่ 5 ของ G major จึงเป็นคอร์ด <b>V</b>')}

${H('เครื่องหมายประดับ (ornaments)')}
<p>Grade 4 ถามให้จำสัญลักษณ์และชื่อ ยังไม่ต้องเขียนออกมาเป็นโน้ต</p>
<table><tr><th>ชื่อ</th><th>สัญลักษณ์</th><th>เล่นอย่างไร</th></tr>
<tr><td>trill</td><td>tr</td><td>สลับโน้ตหลักกับโน้ตที่อยู่เหนือขึ้นไปอย่างรวดเร็ว</td></tr><tr><td>turn</td><td>ตัว S นอน</td><td>โน้ตบน – โน้ตหลัก – โน้ตล่าง – โน้ตหลัก</td></tr>
<tr><td>upper mordent</td><td>เส้นหยักสั้น</td><td>โน้ตหลัก – โน้ตบน – โน้ตหลัก</td></tr><tr><td>lower mordent</td><td>เส้นหยักสั้นมีขีดตั้งผ่าน</td><td>โน้ตหลัก – โน้ตล่าง – โน้ตหลัก</td></tr>
<tr><td>acciaccatura</td><td>โน้ตตัวเล็กมีขีดเฉียง</td><td>เล่นเร็วที่สุดชิดโน้ตหลัก</td></tr><tr><td>appoggiatura</td><td>โน้ตตัวเล็กไม่มีขีด</td><td>กินเวลาประมาณครึ่งหนึ่งของโน้ตหลัก</td></tr></table>
${TIP('มีขีด = ขยี้เร็ว (acciaccatura) · ไม่มีขีด = พิง กินเวลา (appoggiatura)')}
${TRY('เส้นหยักสั้นที่มีขีดตั้งผ่านกลางคือ ornament อะไร', '<b>lower mordent</b> ขีดที่ผ่านลงมาเตือนว่าให้ไปโน้ต “ล่าง”')}

${H('เครื่องดนตรีในวงออร์เคสตรา')}
<table><tr><th>กลุ่ม</th><th>เครื่อง (เรียงจากสูงไปต่ำ)</th><th>กุญแจที่ใช้</th></tr>
<tr><td>Strings</td><td>violin · viola · cello · double bass</td><td>treble · alto · bass · bass</td></tr>
<tr><td>Woodwind</td><td>flute · oboe · clarinet · bassoon</td><td>treble · treble · treble · bass</td></tr>
<tr><td>Brass</td><td>trumpet · horn · trombone · tuba</td><td>treble · treble · bass · bass</td></tr>
<tr><td>Percussion</td><td>timpani (ตั้งเสียงได้) · side drum, bass drum, cymbals (ตั้งเสียงไม่ได้)</td><td>timpani ใช้ bass</td></tr></table>
<p>วิธีเกิดเสียงของเครื่องลมไม้: flute ไม่มีลิ้น · clarinet ลิ้นเดี่ยว · oboe และ bassoon ลิ้นคู่</p>
<p>คำสั่งของเครื่องสายที่ต้องรู้: <b>arco</b> ใช้คันชัก · <b>pizzicato</b> ดีดสาย · <b>con sordino</b> ใส่ที่ลดเสียง</p>
${TRY('เครื่องสายชนิดใดอ่านกุญแจอัลโต', '<b>viola</b> ช่วงเสียงอยู่ระหว่าง violin กับ cello กุญแจอัลโตทำให้โน้ตส่วนใหญ่อยู่ในบรรทัด')}
<div class="callout"><b>ไปต่อ</b> ทำชุดฝึกของ Grade 4 ทั้ง 4 ชุดให้ได้ 80% แล้วทำ Grade 4 mini test จากนั้นขึ้นคอร์ส Grade 5 ได้</div>`);

  /* Grade 5 lessons moved to data/lessons-g5.js (1 Dec 2026) */
})();
