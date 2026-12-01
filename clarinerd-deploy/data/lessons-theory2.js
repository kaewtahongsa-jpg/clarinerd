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

  /* ================================ GRADE 5 ================================ */
  set('abrsm', 'g5-rhythm', `${start()}
<p>บทนี้ครอบคลุมเรื่องจังหวะทั้งหมดของ Grade 5: จำแนกอัตราจังหวะ, อัตราจังหวะไม่ปกติ, tuplet, กฎตัวหยุด และการแปลงระหว่าง simple กับ compound</p>

${H('จำแนกอัตราจังหวะ: simple กับ compound')}
<p>ดูตัวเลขบนเป็นหลัก ถ้าเป็น 2, 3, 4 เป็น simple (จังหวะแบ่งย่อยเป็น 2) ถ้าเป็น 6, 9, 12 เป็น compound (จังหวะแบ่งย่อยเป็น 3 และจังหวะหลักเป็นโน้ตประจุด)</p>
<table><tr><th></th><th>Duple</th><th>Triple</th><th>Quadruple</th></tr><tr><td><b>Simple</b></td><td>2/2 · 2/4 · 2/8</td><td>3/2 · 3/4 · 3/8</td><td>4/2 · 4/4 · 4/8</td></tr><tr><td><b>Compound</b></td><td>6/4 · 6/8 · 6/16</td><td>9/4 · 9/8 · 9/16</td><td>12/4 · 12/8 · 12/16</td></tr></table>
${S('6/8 (compound duple): จับกลุ่ม 3 + 3', { clef: 'treble', time: '6/8', beam: true, groups: ['3/8'], notes: run(['G4', 'A4', 'B4', 'C5', 'B4', 'A4'], '8') })}
${S('3/4 (simple triple): quaver 6 ตัวเท่ากัน แต่จับกลุ่ม 2 + 2 + 2', { clef: 'treble', time: '3/4', beam: true, notes: run(['G4', 'A4', 'B4', 'C5', 'B4', 'A4'], '8') })}
${TIP('Compound: ตัวบน ÷ 3 = จำนวนจังหวะ · จังหวะหลักคือโน้ตที่ยาวเท่ากับ 3 หน่วยของตัวล่าง (ใน /8 คือ dotted crotchet)')}
${TRY('9/4 มีกี่จังหวะ และจังหวะหลักเป็นโน้ตอะไร', '9 ÷ 3 = <b>3 จังหวะ</b> หน่วยล่างคือ crotchet สามตัวรวมเป็น <b>dotted minim</b> จึงเป็น compound triple')}

${H('อัตราจังหวะไม่ปกติ (irregular time)')}
<p>อัตราจังหวะที่ตัวบนเป็น 5 หรือ 7 แบ่งเป็นจังหวะเท่ากันไม่ได้ จึงจับกลุ่มผสมระหว่าง 2 กับ 3</p>
<table><tr><th>อัตราจังหวะ</th><th>การจับกลุ่มที่พบ</th></tr><tr><td>5/4 · 5/8</td><td>3 + 2 หรือ 2 + 3</td></tr><tr><td>7/4 · 7/8</td><td>แบ่งสองส่วน: 3 + 4 หรือ 4 + 3 · แบ่งสามส่วน: 2 + 2 + 3 · 3 + 2 + 2 · 2 + 3 + 2</td></tr></table>
${S('5/8 จับกลุ่ม 3 + 2', { clef: 'treble', time: '5/8', beam: true, groups: ['3/8', '2/8'], notes: run(['G4', 'A4', 'B4', 'C5', 'D5'], '8') })}
${S('7/8 จับกลุ่ม 2 + 2 + 3', { clef: 'treble', time: '7/8', beam: true, groups: ['2/8', '2/8', '3/8'], notes: run(['G4', 'A4', 'B4', 'C5', 'D5', 'C5', 'B4'], '8') })}
${TRY('ห้องหนึ่งมี crotchet 5 ตัว เป็นอัตราจังหวะอะไร', '5 จังหวะ จังหวะละ crotchet จึงเป็น <b>5/4</b> ซึ่งเป็น irregular time')}

${H('triplet, duplet และการแบ่งพิเศษอื่น')}
<ul><li><b>Triplet:</b> 3 ตัวในเวลาของ 2 ตัว ใช้ใน simple time</li><li><b>Duplet:</b> 2 ตัวในเวลาของ 3 ตัว ใช้ใน compound time</li><li>การแบ่งพิเศษอื่น เช่น quintuplet (5 ตัวในเวลาของ 4) และ sextuplet (6 ตัวในเวลาของ 4)</li></ul>
<p>คำว่า <b>tuplet</b> ใช้เรียกการแบ่งพิเศษทุกแบบรวมกัน ในกลุ่มเดียวกันอาจมีค่าโน้ตผสมกันได้ เช่น quintuplet ที่มีเขบ็ต 1 ชั้นปนกับเขบ็ต 2 ชั้น</p>
${S('quaver triplet = 1 crotchet · semiquaver quintuplet = 1 crotchet', { clef: 'treble', time: '2/4', beam: true, notes: [...run(['G4', 'A4', 'B4'], '8'), ...run(['C5', 'D5', 'E5', 'D5', 'C5'], '16')], tuplets: [{ start: 0, count: 3 }, { start: 3, count: 5, occupied: 4 }] })}
${TRY('ใน 6/8 quaver duplet 1 กลุ่มยาวเท่าไร', 'duplet คือ 2 ตัวในเวลาของ quaver 3 ตัว จึงยาวเท่ากับ <b>dotted crotchet 1 ตัว</b> คือ 1 จังหวะ')}

${H('กฎการเขียนตัวหยุด')}
<ol><li>เงียบ<b>ทั้งห้อง</b>ใช้ semibreve rest ในทุกอัตราจังหวะ ยกเว้น 4/2 ซึ่งใช้ breve rest</li><li>ตัวหยุดต้องแสดงจังหวะหลักให้เห็น ใน 4/4 ห้ามเขียนตัวหยุดคร่อมกลางห้อง (จังหวะที่ 2 กับ 3)</li><li>ใน compound time เงียบ 1 จังหวะใช้ <b>dotted crotchet rest</b> (สำหรับ /8)</li><li>เมื่อเติมตัวหยุดในจังหวะที่ไม่เต็ม ให้เติมให้ครบจังหวะย่อยก่อน แล้วจึงเติมจังหวะหลักที่เหลือ</li></ol>
${S('4/4: หลัง crotchet ใช้ crotchet rest แล้วตามด้วย minim rest ไม่ใช้ dotted minim rest', { clef: 'treble', time: '4/4', notes: [N('G4', 'q'), R('q'), R('h')] })}
${TRY('ใน 6/8 เงียบทั้งห้อง ใช้ตัวหยุดอะไร', '<b>semibreve rest</b> เงียบทั้งห้องใช้ตัวนี้เสมอ แม้ห้องจะยาวเท่ากับ dotted minim')}

${H('แปลงทำนองระหว่าง simple กับ compound')}
<p>โจทย์จะให้เขียนทำนองเดิมในอัตราจังหวะใหม่โดยให้เสียงเหมือนเดิม คู่ที่ออกบ่อยคือ 2/4 กับ 6/8, 3/4 กับ 9/8 และ 4/4 กับ 12/8 จำนวนจังหวะในห้องเท่าเดิม เปลี่ยนเฉพาะชนิดของจังหวะ</p>
<table><tr><th>ใน simple time</th><th>ใน compound time</th></tr><tr><td>crotchet (1 จังหวะ)</td><td>dotted crotchet</td></tr><tr><td>quaver 2 ตัว</td><td>quaver duplet</td></tr><tr><td>quaver triplet</td><td>quaver 3 ตัว (ไม่ต้องมีเลข 3)</td></tr><tr><td>minim (2 จังหวะ)</td><td>dotted minim</td></tr></table>
${S('ต้นฉบับใน 2/4: triplet และ crotchet', { clef: 'treble', time: '2/4', beam: true, notes: [...run(['G4', 'A4', 'B4'], '8'), N('C5', 'q')], tuplets: [{ start: 0, count: 3 }] })}
${S('เขียนใหม่ใน 6/8: quaver ธรรมดา 3 ตัว และ dotted crotchet', { clef: 'treble', time: '6/8', beam: true, groups: ['3/8'], notes: [...run(['G4', 'A4', 'B4'], '8'), N('C5', 'q', 1)] })}
${TIP('Simple → Compound: เติมจุดให้โน้ตที่ยาว 1 จังหวะ และเอาเลข 3 ออกจาก triplet · Compound → Simple: ทำกลับกัน')}
${TRY('dotted minim ใน 6/8 เมื่อเขียนใน 2/4 เป็นโน้ตอะไร', 'dotted minim ใน 6/8 ยาว 2 จังหวะ ใน 2/4 โน้ตที่ยาว 2 จังหวะคือ <b>minim</b>')}
<div class="callout"><b>ไปต่อ</b> ทำชุด Time signatures & note values แล้วดูคำอธิบายของข้อที่ผิดทุกข้อ</div>`);

  set('abrsm', 'g5-pitch', `${start()}
<p>บทนี้มี 3 เรื่อง: อ่านโน้ต 4 กุญแจ, enharmonic และ<b>การทดเสียง (transposition)</b> ซึ่งเป็นเรื่องที่พลาดกันบ่อยใน Grade 5</p>

${H('กุญแจเทเนอร์ (tenor clef)')}
<p>กุญแจเทเนอร์เป็น C clef เหมือนกุญแจอัลโต แต่ชี้ที่<b>เส้นที่ 4</b> เส้นนั้นคือ middle C ใช้กับ cello, bassoon และ trombone ในช่วงเสียงสูง</p>
${S('กุญแจเทเนอร์: เส้นที่ 4 = middle C', { clef: 'tenor', notes: run(['D3', 'F3', 'A3', 'C4', 'E4'], 'w') })}
${S('กุญแจอัลโต: เส้นที่ 3 = middle C', { clef: 'alto', notes: run(['F3', 'A3', 'C4', 'E4', 'G4'], 'w') })}
${TIP('Alto = เส้น 3 · Tenor = เส้น 4 · หา middle C ก่อนแล้วนับจากตรงนั้นเสมอ')}
${TRY('ในกุญแจเทเนอร์ โน้ตบนเส้นที่ 2 คือโน้ตอะไร', 'เส้นที่ 4 คือ C ลงมา B (ช่อง) A (เส้นที่ 3) G (ช่อง) <b>F</b> (เส้นที่ 2)')}

${H('เขียนโน้ตเดียวกันในกุญแจต่างกัน')}
<p>โจทย์มักให้ทำนองในกุญแจหนึ่ง แล้วให้เขียน<b>ระดับเสียงเดิม</b>ในอีกกุญแจ วิธีทำคือหาว่าโน้ตแต่ละตัวอยู่ห่างจาก middle C เท่าไร แล้ววางในกุญแจใหม่ให้ห่างเท่าเดิม</p>
${S('G เหนือ middle C ในกุญแจซอล', { clef: 'treble', notes: [N('G4', 'w')] })}
${S('โน้ตเดียวกันในกุญแจอัลโต (เส้นที่ 5)', { clef: 'alto', notes: [N('G4', 'w')] })}
${S('โน้ตเดียวกันในกุญแจเทเนอร์ (เส้นน้อยเส้นแรกเหนือบรรทัด)', { clef: 'tenor', notes: [N('G4', 'w')] })}
${WARN('“ระดับเสียงเดิม” ไม่ใช่ “ชื่อโน้ตเดิมที่ octave ไหนก็ได้” ต้องเป็น octave เดียวกันด้วย')}
${TRY('middle C ในกุญแจฟาอยู่ที่ไหน และในกุญแจเทเนอร์อยู่ที่ไหน', 'กุญแจฟา: <b>เส้นน้อยเส้นแรกเหนือบรรทัด</b> · กุญแจเทเนอร์: <b>เส้นที่ 4</b>')}

${H('enharmonic equivalents')}
<p>โน้ตที่เสียงเดียวกันแต่ชื่อต่างกัน ใช้ดับเบิลชาร์ปและดับเบิลแฟลตได้</p>
<table><tr><th>โน้ต</th><th>เสียงเดียวกับ</th></tr><tr><td>F𝄪</td><td>G</td></tr><tr><td>B𝄫</td><td>A</td></tr><tr><td>E♯</td><td>F</td></tr><tr><td>C♭</td><td>B</td></tr><tr><td>G♯</td><td>A♭</td></tr></table>
${TRY('enharmonic equivalent ของ D𝄫 คือโน้ตอะไร', 'D ลดลง 2 semitone: D → D♭ → <b>C</b>')}

${H('ทดเสียงด้วย interval ที่กำหนด')}
<p>ทำ 3 ขั้นตอนตามลำดับนี้ทุกครั้ง</p>
<ol><li><b>ย้าย key signature ก่อน:</b> หาคีย์เดิม แล้วย้ายโทนิกตาม interval ที่กำหนด ได้คีย์ใหม่</li><li><b>ย้ายโน้ตทีละตัว</b>ด้วยจำนวนเส้นและช่องเท่ากันทุกตัว (เช่น ขึ้น major 2nd = ขึ้น 1 ขั้น)</li><li><b>ตรวจเครื่องหมายจร:</b> โน้ตที่มีเครื่องหมายจรในต้นฉบับ ต้องมีเครื่องหมายจรในฉบับใหม่ด้วย แต่อาจเป็นเครื่องหมายคนละชนิด</li></ol>
${S('ต้นฉบับใน C major (มี F♯ เป็นเครื่องหมายจร)', { clef: 'treble', notes: [N('C5'), N('E5'), N('F#5'), N('G5', 'q')] })}
${S('ทดขึ้น major 2nd เป็น D major: F♯ ในต้นฉบับกลายเป็น G♯', { clef: 'treble', key: 'D', notes: [K('D5'), K('F#5'), A('G#5', '#'), K('A5')] })}
${TIP('เครื่องหมายจรที่ “ยกขึ้นจากคีย์เดิม” ต้อง “ยกขึ้นจากคีย์ใหม่” เท่ากัน: ♮ อาจกลายเป็น ♯ และ ♭ อาจกลายเป็น ♮')}
${TRY('ทำนองใน F major ทดลง minor 3rd ได้คีย์อะไร', 'F ลง minor 3rd: นับตัวอักษร F E D และ 3 semitone ได้ <b>D major</b> (2 ชาร์ป)')}

${H('เครื่องทดเสียง (transposing instruments)')}
<p>เครื่องบางชนิดเขียนโน้ตไม่ตรงกับเสียงจริง ชื่อเครื่องบอกว่า<b>เมื่อเล่นโน้ตที่เขียน C จะได้เสียงอะไร</b></p>
<table><tr><th>เครื่อง</th><th>เสียงจริงเทียบกับที่เขียน</th></tr><tr><td>Clarinet in B♭ · Trumpet in B♭</td><td>ต่ำกว่า major 2nd</td></tr><tr><td>Clarinet in A</td><td>ต่ำกว่า minor 3rd</td></tr><tr><td>Horn in F · Cor anglais</td><td>ต่ำกว่า perfect 5th</td></tr><tr><td>Double bass</td><td>ต่ำกว่า 1 octave</td></tr><tr><td>Piccolo</td><td>สูงกว่า 1 octave</td></tr></table>
<p>โจทย์มีสองทิศ ต้องอ่านให้ชัดว่าให้อะไรมาและถามอะไร</p>
<ul><li>ให้<b>โน้ตที่เขียน</b> ถามเสียงจริง (concert pitch): ย้าย<b>ลง</b></li><li>ให้<b>เสียงจริง</b> ถามโน้ตที่ต้องเขียนให้เครื่องเล่น: ย้าย<b>ขึ้น</b></li></ul>
${S('Clarinet in B♭ อ่านโน้ตนี้ (เขียนใน D major)', { clef: 'treble', key: 'D', notes: inKey(['D5', 'F#5', 'A5', 'F#5']) })}
${S('เสียงจริงที่ได้ยิน ต่ำลง major 2nd (C major)', { clef: 'treble', notes: run(['C5', 'E5', 'G5', 'E5']) })}
${WARN('ผิดทิศเป็นข้อผิดพลาดที่พบบ่อยที่สุด ก่อนเริ่มให้เขียนไว้ข้างกระดาษว่า “ขึ้น” หรือ “ลง”')}
${TRY('Horn in F ต้องการให้ได้เสียงจริง C ต้องเขียนโน้ตอะไร', 'โจทย์ให้เสียงจริง ถามโน้ตที่เขียน จึงย้ายขึ้น perfect 5th: C ขึ้นไป <b>G</b>')}
<div class="callout"><b>ไปต่อ</b> ทำชุด Name the note 4 กุญแจให้คล่องก่อน แล้วทำชุด Clefs & enharmonic notes และชุด Transposition</div>`);

  set('abrsm', 'g5-keys', `${start()}
<p>บทนี้รวมเรื่องคีย์ บันไดเสียง และขั้นคู่ของ Grade 5: คีย์ถึง 6 ชาร์ป 6 แฟลต, ไมเนอร์ 2 แบบ, chromatic scale และ interval ทุกชนิดรวมที่กว้างเกิน 1 octave</p>

${H('คีย์ทั้งหมดถึง 6 ชาร์ป 6 แฟลต')}
<p>ลำดับชาร์ป <b>F C G D A E</b> · ลำดับแฟลต <b>B E A D G C</b> เขียนตามลำดับนี้เสมอ</p>
<table><tr><th>จำนวน</th><th>Major (ชาร์ป)</th><th>Minor</th><th>Major (แฟลต)</th><th>Minor</th></tr>
<tr><td>0</td><td>C</td><td>A</td><td>C</td><td>A</td></tr><tr><td>1</td><td>G</td><td>E</td><td>F</td><td>D</td></tr><tr><td>2</td><td>D</td><td>B</td><td>B♭</td><td>G</td></tr><tr><td>3</td><td>A</td><td>F♯</td><td>E♭</td><td>C</td></tr>
<tr><td>4</td><td>E</td><td>C♯</td><td>A♭</td><td>F</td></tr><tr><td>5</td><td>B</td><td>G♯</td><td>D♭</td><td>B♭</td></tr><tr><td>6</td><td>F♯</td><td>D♯</td><td>G♭</td><td>E♭</td></tr></table>
${S('F♯ major: 6 ชาร์ป', { clef: 'treble', key: 'F#', notes: inKey(['F#4', 'G#4', 'A#4', 'B4', 'C#5', 'D#5', 'E#5', 'F#5']) })}
${S('G♭ major: 6 แฟลต (เสียงเดียวกับ F♯ major)', { clef: 'treble', key: 'Gb', notes: inKey(['Gb4', 'Ab4', 'Bb4', 'Cb5', 'Db5', 'Eb5', 'F5', 'Gb5']) })}
${TIP('คีย์ชาร์ป: ชาร์ปตัวสุดท้าย + 1 semitone = ชื่อคีย์เมเจอร์ · คีย์แฟลต: แฟลตตัวรองสุดท้าย = ชื่อคีย์เมเจอร์ · ไมเนอร์: ลงจากเมเจอร์ minor 3rd')}
${TRY('คีย์ไมเนอร์ที่มี 6 แฟลตคือคีย์อะไร', '6 แฟลตคือ G♭ major ลง minor 3rd (G♭ F E♭) ได้ <b>E♭ minor</b>')}

${H('harmonic minor และ melodic minor')}
<ul><li><b>Harmonic:</b> ยกขั้นที่ 7 ทั้งขาขึ้นและขาลง</li><li><b>Melodic:</b> ขาขึ้นยกขั้นที่ 6 และ 7 ขาลงคืนตาม key signature</li></ul>
${S('C harmonic minor: B♮', { clef: 'treble', key: 'Eb', notes: [...inKey(['C4', 'D4', 'Eb4', 'F4', 'G4', 'Ab4']), A('B4', 'n'), K('C5')] })}
${S('C melodic minor ขาขึ้น: A♮ และ B♮', { clef: 'treble', key: 'Eb', notes: [...inKey(['C4', 'D4', 'Eb4', 'F4', 'G4']), A('A4', 'n'), A('B4', 'n'), K('C5')] })}
${WARN('ในคีย์ที่ขั้นที่ 7 ติดชาร์ปอยู่แล้ว การยกจะได้ดับเบิลชาร์ป เช่น G♯ minor ยก F♯ เป็น F𝄪 และ D♯ minor ยก C♯ เป็น C𝄪')}
${TRY('B♭ melodic minor ขาขึ้น ต้องยกโน้ตอะไรบ้าง', 'B♭ minor มี 5 แฟลต ขั้นที่ 6 คือ G♭ และขั้นที่ 7 คือ A♭ ยกทั้งสองเป็น <b>G♮ และ A♮</b>')}

${H('ชื่อขั้นของบันไดเสียง')}
<table><tr><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr><tr><td>tonic</td><td>supertonic</td><td>mediant</td><td>subdominant</td><td>dominant</td><td>submediant</td><td>leading note</td></tr></table>
${TRY('submediant ของ E major คือโน้ตอะไร', 'E major: E F♯ G♯ A B <b>C♯</b> D♯ ขั้นที่ 6 คือ <b>C♯</b>')}

${H('ตั้งชื่อ interval ทุกชนิด')}
<p>ทำ 3 ขั้นตอนเดิม: นับตัวเลขจากตัวอักษร → หาค่าในบันไดเสียงเมเจอร์ของโน้ตตัวล่าง → เทียบว่ากว้างขึ้นหรือแคบลง</p>
<table><tr><th>กลุ่ม</th><th>−2</th><th>−1</th><th>ในบันไดเสียง</th><th>+1</th></tr><tr><td>2nd 3rd 6th 7th</td><td>diminished</td><td>minor</td><td><b>major</b></td><td>augmented</td></tr><tr><td>4th 5th 8ve</td><td></td><td>diminished</td><td><b>perfect</b></td><td>augmented</td></tr></table>
${S('E♭–C♯ = augmented 6th · G♯–F = diminished 7th', { clef: 'treble', notes: [C(['Eb4', 'C#5']), C(['G#4', 'F5'])] })}
<p><b>ถ้าโน้ตตัวล่างเป็นคีย์ที่ไม่คุ้น</b> (เช่น G♯) ให้ตัดเครื่องหมายของตัวล่างออกชั่วคราว หาค่าจาก G แล้วปรับกลับ: ยกโน้ตตัวล่างขึ้น 1 semitone ทำให้ interval แคบลง 1 ขั้น</p>
<p><b>Chromatic intervals</b> คือขั้นคู่ที่โน้ตตัวบนไม่อยู่ในบันไดเสียงเมเจอร์หรือไมเนอร์ของโน้ตตัวล่าง ตัวที่ออกบ่อยเมื่อโน้ตตัวล่างคือ C</p>
<table><tr><th>ขั้นคู่</th><th>จาก C</th><th>คิดจาก</th></tr><tr><td>diminished 3rd</td><td>C – E𝄫</td><td>minor 3rd แคบลง 1 semitone</td></tr><tr><td>augmented 3rd</td><td>C – E♯</td><td>major 3rd กว้างขึ้น 1 semitone</td></tr><tr><td>diminished 6th</td><td>C – A𝄫</td><td>minor 6th แคบลง</td></tr><tr><td>augmented 6th</td><td>C – A♯</td><td>major 6th กว้างขึ้น</td></tr><tr><td>diminished 7th</td><td>C – B𝄫</td><td>minor 7th แคบลง</td></tr><tr><td>augmented 7th</td><td>C – B♯</td><td>major 7th กว้างขึ้น</td></tr><tr><td>augmented 8ve</td><td>C – C♯ (สูงขึ้น 1 octave)</td><td>perfect 8ve กว้างขึ้น</td></tr></table>
${WARN('นับเลขของขั้นคู่<b>จากโน้ตตัวล่างเสมอ</b> แม้โน้ตตัวล่างจะมาทีหลังในทำนอง และถ้ามี key signature ต้องใช้เครื่องหมายนั้นกับโน้ตด้วย')}
${TRY('B ขึ้นไป F เป็น interval อะไร', 'B C D E F = 5th · B major มี F♯ ดังนั้น B–F♯ คือ perfect 5th · F ต่ำกว่า 1 semitone จึงเป็น <b>diminished 5th</b>')}

${H('compound intervals')}
<p>Interval ที่กว้างเกิน 1 octave เรียกว่า compound เรียกได้สองแบบ</p>
<ul><li>เรียกด้วยคำว่า compound เช่น compound major 3rd</li><li>เรียกด้วยตัวเลขจริง โดย<b>บวก 7</b> เช่น major 10th</li></ul>
<table><tr><th>Simple</th><th>Compound</th></tr><tr><td>2nd</td><td>9th</td></tr><tr><td>3rd</td><td>10th</td></tr><tr><td>4th</td><td>11th</td></tr><tr><td>5th</td><td>12th</td></tr></table>
${S('major 3rd (C–E) กับ compound major 3rd หรือ major 10th', { clef: 'treble', notes: [C(['C4', 'E4']), C(['C4', 'E5'])] })}
<p>ชนิดของ interval (major, minor, perfect ฯลฯ) ไม่เปลี่ยนเมื่อเพิ่ม octave</p>
<p>ข้อสอบ Grade 5 ใช้ compound interval ได้ถึงประมาณคู่ 13 (compound 6th) เช่น minor 13th และ augmented 11th</p>
${TRY('compound perfect 4th เรียกอีกชื่อว่าอะไร', '4 + 7 = 11 จึงเรียกว่า <b>perfect 11th</b>')}

${H('chromatic scale')}
<p>เขียนได้หลายแบบ แต่ต้องถูกหลักสองข้อ: เริ่มและจบด้วยโน้ตชื่อเดียวกัน และแต่ละเส้นหรือช่องมีโน้ตอย่างน้อย 1 ตัวแต่ไม่เกิน 2 ตัว</p>
${S('chromatic scale ขาลงจาก C (ใช้แฟลต)', { clef: 'treble', notes: run(['C5', 'B4', 'Bb4', 'A4', 'Ab4', 'G4', 'Gb4', 'F4', 'E4', 'Eb4', 'D4', 'Db4', 'C4'], '8') })}
${TRY('ใน chromatic scale เส้นหรือช่องหนึ่งมีโน้ตได้มากที่สุดกี่ตัว', '<b>2 ตัว</b> เช่น B♭ กับ B♮ ถ้ามี 3 ตัวถือว่าเขียนผิดหลัก')}
<div class="callout"><b>ไปต่อ</b> ทำชุด Key signatures ให้ได้ 90% ก่อน เพราะเป็นพื้นของชุด Keys & scales และชุด Intervals</div>`);

  set('abrsm', 'g5-chords', `${start()}
<p>บทนี้สอนคอร์ด 4 คอร์ดที่ Grade 5 ใช้ การพลิกกลับ และเคเดนซ์ 3 แบบ รวมถึงวิธีเลือกคอร์ดให้ทำนองที่จุดเคเดนซ์</p>

${H('คอร์ด I, II, IV และ V')}
<p>สร้างทรัยแอดบนขั้นที่ 1, 2, 4, 5 ของบันไดเสียง โดยใช้โน้ตในคีย์เท่านั้น</p>
${S('C major: I · II · IV · V', { clef: 'treble', notes: [C(['C4', 'E4', 'G4']), C(['D4', 'F4', 'A4']), C(['F4', 'A4', 'C5']), C(['G4', 'B4', 'D5'])] })}
<table><tr><th>คอร์ด</th><th>ในคีย์เมเจอร์</th><th>ในคีย์ไมเนอร์ (harmonic)</th></tr><tr><td>I</td><td>major</td><td>minor</td></tr><tr><td>II</td><td>minor</td><td>diminished</td></tr><tr><td>IV</td><td>major</td><td>minor</td></tr><tr><td>V</td><td>major</td><td>major (ใช้ขั้นที่ 7 ที่ยก)</td></tr></table>
${S('A minor: I · II · IV · V (V มี G♯)', { clef: 'treble', notes: [C(['A3', 'C4', 'E4']), C(['B3', 'D4', 'F4']), C(['D4', 'F4', 'A4']), C(['E4', 'G#4', 'B4'])] })}
${TRY('ใน D major คอร์ด II ประกอบด้วยโน้ตอะไร', 'ขั้นที่ 2 ของ D major คือ E ซ้อนคู่ 3 ด้วยโน้ตในคีย์: <b>E G B</b> (E minor)')}

${H('การพลิกกลับ: a, b, c')}
<p>ตัวอักษรหลังเลขโรมันบอกว่า<b>โน้ตตัวล่างสุด (bass)</b> เป็นโน้ตตัวใดของคอร์ด</p>
<table><tr><th>ตัวอักษร</th><th>โน้ตใน bass</th><th>ชื่อ</th><th>figured bass</th></tr><tr><td>a</td><td>โน้ตราก (root)</td><td>root position</td><td>5/3</td></tr><tr><td>b</td><td>ขั้นที่ 3 ของคอร์ด</td><td>first inversion</td><td>6/3</td></tr><tr><td>c</td><td>ขั้นที่ 5 ของคอร์ด</td><td>second inversion</td><td>6/4</td></tr></table>
${S('C major: Ia · Ib · Ic', { clef: 'treble', notes: [C(['C4', 'E4', 'G4']), C(['E4', 'G4', 'C5']), C(['G4', 'C5', 'E5'])] })}
<p><b>วิธีตั้งชื่อคอร์ดจากโน้ต</b></p>
<ol><li>เรียงโน้ตใหม่ให้เป็นคู่ 3 ซ้อนกัน โน้ตตัวล่างสุดหลังเรียงคือโน้ตราก</li><li>โน้ตรากเป็นขั้นที่เท่าไรของคีย์ ได้เลขโรมัน</li><li>ดูโน้ตตัวล่างสุดของโจทย์ ว่าเป็นโน้ตราก ขั้นที่ 3 หรือขั้นที่ 5 ของคอร์ด ได้ตัวอักษร a, b, c</li></ol>
${WARN('ดูเฉพาะโน้ตตัวล่างสุด โน้ตตัวบนสุดเป็นอะไรไม่เกี่ยวกับการพลิกกลับ')}
${TIP('ทรัยแอดที่เรียงชิดกัน 3 ตัว ให้หาคู่ 4 ในคอร์ด: ไม่มีคู่ 4 = รูปพื้นต้น (a) · คู่ 4 อยู่ด้านบน = พลิกกลับครั้งที่ 1 (b) · คู่ 4 อยู่ด้านล่าง = พลิกกลับครั้งที่ 2 (c)')}
<p>คอร์ดที่เขียน 4 เสียงจะมีโน้ตตัวหนึ่งซ้ำ ให้ตัดโน้ตซ้ำออกแล้วเรียงเป็นทรัยแอดก่อนตั้งชื่อ อีกวิธีที่ช่วยได้คือเขียนตารางของคีย์ไว้ข้างกระดาษ แต่ละแถวคือคอร์ด I II IV V และแต่ละคอลัมน์คือโน้ตเบสของ a b c</p>
<table><tr><th>D major</th><th>a</th><th>b</th><th>c</th></tr><tr><td>I</td><td>D</td><td>F♯</td><td>A</td></tr><tr><td>II</td><td>E</td><td>G</td><td>B</td></tr><tr><td>IV</td><td>G</td><td>B</td><td>D</td></tr><tr><td>V</td><td>A</td><td>C♯</td><td>E</td></tr></table>
${TRY('ใน G major คอร์ดที่มีโน้ต A – C – F♯ โดย A อยู่ล่างสุด คือคอร์ดอะไร', 'เรียงเป็นคู่ 3: D F♯ A โน้ตรากคือ D = ขั้นที่ 5 จึงเป็นคอร์ด V · ล่างสุดคือ A = ขั้นที่ 5 ของคอร์ด จึงเป็น <b>Vc</b>')}

${H('เคเดนซ์ (cadences)')}
<p>เคเดนซ์คือคอร์ดสองคอร์ดสุดท้ายของประโยคเพลง เหมือนเครื่องหมายวรรคตอน</p>
<table><tr><th>ชื่อ</th><th>คอร์ด</th><th>ความรู้สึก</th></tr><tr><td>Perfect</td><td>V – I</td><td>จบสมบูรณ์</td></tr><tr><td>Plagal</td><td>IV – I</td><td>จบนุ่มนวล (“Amen”)</td></tr><tr><td>Imperfect</td><td>คอร์ดใดก็ได้ – V (เช่น I–V, II–V, IV–V)</td><td>ยังไม่จบ เหมือนคำถาม</td></tr></table>
${S('C major: perfect cadence (V–I) และ imperfect cadence (I–V)', { clef: 'treble', notes: [C(['G4', 'B4', 'D5'], 'h'), C(['C4', 'E4', 'G4'], 'h'), BAR, C(['C4', 'E4', 'G4'], 'h'), C(['G4', 'B4', 'D5'], 'h')] })}
${TIP('จบที่ I = จบจริง (perfect หรือ plagal) · จบที่ V = ยังไม่จบ (imperfect)')}
${TRY('ประโยคเพลงจบด้วยคอร์ด II ตามด้วย V เป็นเคเดนซ์อะไร', 'คอร์ดสุดท้ายเป็น V จึงเป็น <b>imperfect cadence</b>')}

${H('cadential 6-4: Ic – V – I')}
<p>ก่อน perfect cadence มักมีคอร์ด <b>Ic</b> นำหน้า V เรียกว่า cadential 6-4 เพราะโน้ตด้านบนอยู่ห่างจาก bass เป็นคู่ 6 และคู่ 4 จุดสังเกตคือ bass ของ Ic กับ V เป็นโน้ตตัวเดียวกัน คือ dominant</p>
${S('C major: Ic – Va – Ia (bass: G – G – C)', { clef: 'treble', notes: [C(['G3', 'C4', 'E4'], 'h'), C(['G3', 'B3', 'D4'], 'h'), C(['C4', 'E4', 'G4'], 'w')] })}
${TRY('ใน F major bass ของคอร์ด Ic คือโน้ตอะไร', 'คอร์ด I คือ F A C ขั้นที่ 5 ของคอร์ดคือ <b>C</b> ซึ่งเป็น dominant ของคีย์')}

${H('เลือกคอร์ดให้ทำนองที่จุดเคเดนซ์')}
<p>โจทย์ให้ทำนองและทำเครื่องหมายจุดที่ต้องใส่คอร์ด วิธีทำ</p>
<ol><li>หาคีย์จาก key signature และโน้ตสุดท้าย</li><li>เขียนโน้ตของคอร์ด I, II, IV, V ของคีย์นั้นไว้ข้างกระดาษ</li><li>ดูโน้ตของทำนองในแต่ละจุด เลือกคอร์ดที่<b>มีโน้ตตัวนั้นอยู่</b></li><li>ตรวจว่าสองคอร์ดสุดท้ายเป็นเคเดนซ์ที่ถูกแบบ</li></ol>
<table><tr><th>โน้ตทำนองใน C major</th><th>คอร์ดที่มีโน้ตนี้</th></tr><tr><td>C</td><td>I · IV</td></tr><tr><td>D</td><td>II · V</td></tr><tr><td>E</td><td>I</td></tr><tr><td>F</td><td>II · IV</td></tr><tr><td>G</td><td>I · V</td></tr><tr><td>A</td><td>II · IV</td></tr><tr><td>B</td><td>V</td></tr></table>
${TRY('ใน C major ทำนองจบด้วยโน้ต D แล้ว C ควรใช้คอร์ดคู่ใดให้เป็น perfect cadence', 'D อยู่ในคอร์ด V (G B D) และ C อยู่ในคอร์ด I (C E G) จึงใช้ <b>V – I</b>')}
<div class="callout"><b>ไปต่อ</b> ทำชุด Name the chord in a key แล้วตามด้วยชุด Chords & cadences</div>`);

  set('abrsm', 'g5-terms', `${start()}
<p>บทนี้เป็นเรื่องที่ต้องจำ: ศัพท์สามภาษา, เครื่องหมายประดับ และเครื่องดนตรี วิธีที่ได้ผลคือท่องเป็นกลุ่มความหมาย วันละ 10 คำ แล้วทำชุดฝึกซ้ำทุกวัน</p>

${H('ศัพท์อิตาเลียนระดับ Grade 4–5')}
<table><tr><th>ศัพท์</th><th>ความหมาย</th></tr>
<tr><td>affettuoso</td><td>tenderly</td></tr><tr><td>alla breve</td><td>นับ 2 minim ต่อห้อง (2/2)</td></tr><tr><td>attacca</td><td>go straight on เล่นต่อทันทีไม่หยุด</td></tr><tr><td>cantabile</td><td>in a singing style</td></tr><tr><td>con brio · con fuoco</td><td>with vigour · with fire</td></tr>
<tr><td>dolente · doloroso</td><td>sad, mournful</td></tr><tr><td>l’istesso tempo</td><td>at the same speed</td></tr><tr><td>morendo · smorzando</td><td>dying away</td></tr><tr><td>perdendosi</td><td>dying away</td></tr><tr><td>quasi</td><td>as if, resembling</td></tr>
<tr><td>rubato</td><td>with some freedom of time</td></tr><tr><td>ritenuto (rit.)</td><td>held back</td></tr><tr><td>sotto voce</td><td>in an undertone</td></tr><tr><td>stringendo</td><td>gradually getting faster</td></tr><tr><td>tenuto</td><td>held</td></tr><tr><td>tempo giusto</td><td>in strict time</td></tr>
<tr><td>largamente</td><td>broadly</td></tr><tr><td>sonoro</td><td>resonant, with rich tone</td></tr><tr><td>con spirito</td><td>with spirit</td></tr><tr><td>cantando</td><td>singing</td></tr><tr><td>a niente</td><td>to nothing (จนเงียบ)</td></tr><tr><td>con dolore</td><td>with grief, sorrowfully</td></tr><tr><td>rinforzando (rf, rfz)</td><td>reinforcing เน้นเสียงทันที</td></tr></table>
${WARN('mesto (sad) กับ maestoso (majestic) สะกดคล้ายกัน · morendo (dying away) ไม่เกี่ยวกับ molto (very)')}
${TRY('stringendo กับ ritenuto ต่างกันอย่างไร', 'stringendo คือ<b>เร่งขึ้น</b> ส่วน ritenuto คือ<b>หน่วงให้ช้าลง</b>')}

${H('ศัพท์ฝรั่งเศส')}
<table><tr><th>ศัพท์</th><th>ความหมาย</th><th>เทียบอิตาเลียน</th></tr><tr><td>lent</td><td>slow</td><td>lento</td></tr><tr><td>vite</td><td>quick</td><td>presto</td></tr><tr><td>modéré</td><td>at a moderate speed</td><td>moderato</td></tr><tr><td>animé</td><td>animated, lively</td><td>animato</td></tr><tr><td>douce, doux</td><td>sweet</td><td>dolce</td></tr><tr><td>cédez</td><td>yield, relax the speed</td><td>rallentando</td></tr><tr><td>retenu</td><td>held back</td><td>ritenuto</td></tr><tr><td>en dehors</td><td>prominent ให้เด่นออกมา</td><td></td></tr><tr><td>très · assez</td><td>very · enough, sufficiently</td><td>molto · assai</td></tr><tr><td>plus · moins</td><td>more · less</td><td>più · meno</td></tr><tr><td>sans · avec</td><td>without · with</td><td>senza · con</td></tr></table>
${TRY('“très lent” แปลว่าอะไร', 'très = very และ lent = slow จึงแปลว่า <b>very slow</b>')}

${H('ศัพท์เยอรมัน')}
<p>หลักสูตรปี 2020 กำหนดศัพท์เยอรมันของ Grade 5 ไว้ 6 คำ ให้จำพร้อมคำอิตาเลียนและฝรั่งเศสที่ความหมายใกล้กัน</p>
<table><tr><th>เยอรมัน</th><th>ความหมาย</th><th>อิตาเลียนใกล้เคียง</th><th>ฝรั่งเศสใกล้เคียง</th></tr><tr><td>langsam</td><td>slow</td><td>adagio · lento</td><td>lent</td></tr><tr><td>lebhaft</td><td>lively</td><td>vivace</td><td></td></tr><tr><td>mässig</td><td>at a moderate speed</td><td>moderato</td><td>modéré</td></tr><tr><td>ruhig</td><td>peaceful</td><td>tranquillo</td><td></td></tr><tr><td>schnell</td><td>fast</td><td>allegro · presto</td><td>vite</td></tr><tr><td>traurig</td><td>sad</td><td>mesto</td><td></td></tr></table>
<p class="small muted">ตารางด้านล่างเป็นคำเยอรมันอื่นที่อาจพบในโน้ตเพลงจริง ไม่อยู่ในรายการบังคับของหลักสูตร</p>
<table><tr><th>ศัพท์</th><th>ความหมาย</th></tr><tr><td>langsam</td><td>slow</td></tr><tr><td>schnell</td><td>fast</td></tr><tr><td>mässig</td><td>at a moderate speed</td></tr><tr><td>lebhaft</td><td>lively</td></tr><tr><td>ruhig</td><td>peaceful</td></tr><tr><td>traurig</td><td>sad</td></tr><tr><td>fröhlich</td><td>cheerful, joyful</td></tr><tr><td>süss</td><td>sweet</td></tr><tr><td>sehr</td><td>very</td></tr><tr><td>etwas</td><td>somewhat, rather</td></tr><tr><td>nicht · nicht zu</td><td>not · not too</td></tr><tr><td>mit · ohne</td><td>with · without</td></tr><tr><td>wenig · weniger</td><td>little · less</td></tr><tr><td>wieder</td><td>again</td></tr><tr><td>Ausdruck</td><td>expression</td></tr><tr><td>bewegt</td><td>with movement, agitated</td></tr></table>
${TIP('แปลทีละคำ: “nicht zu schnell” = not + too + fast · “mit Ausdruck” = with expression')}
${TRY('“etwas langsam” แปลว่าอะไร', 'etwas = somewhat และ langsam = slow จึงแปลว่า <b>rather slow</b>')}

${H('เครื่องหมายประดับ (ornaments)')}
<p>Grade 5 ต้องจับคู่สัญลักษณ์กับวิธีเล่นที่เขียนออกมาเป็นโน้ตได้</p>
<table><tr><th>ชื่อ</th><th>สัญลักษณ์</th><th>โน้ตที่เล่นจริง (โน้ตหลักคือ C)</th></tr>
<tr><td>trill</td><td>tr</td><td>สลับโน้ตหลัก (C) กับโน้ตที่อยู่เหนือขึ้นไป (D) อย่างรวดเร็วตลอดค่าของโน้ต</td></tr><tr><td>turn</td><td>ตัว S นอน</td><td>D C B C</td></tr><tr><td>upper mordent</td><td>เส้นหยักสั้น</td><td>C D C</td></tr><tr><td>lower mordent</td><td>เส้นหยักสั้นมีขีดตั้ง</td><td>C B C</td></tr>
<tr><td>acciaccatura</td><td>โน้ตเล็กมีขีดเฉียง</td><td>โน้ตเล็กเล่นสั้นที่สุด แล้วเข้าโน้ตหลักทันที</td></tr><tr><td>appoggiatura</td><td>โน้ตเล็กไม่มีขีด</td><td>โน้ตเล็กกินเวลาครึ่งหนึ่งของโน้ตหลัก (สองในสามถ้าโน้ตหลักประจุด)</td></tr></table>
<p>ถ้าเครื่องหมาย turn อยู่<b>ระหว่าง</b>โน้ตสองตัวแทนที่จะอยู่เหนือโน้ต ให้เล่นโน้ตหลักก่อน แล้วจึงเล่น turn ก่อนไปโน้ตถัดไป · ข้อสอบ Grade 5 จะให้ดูโน้ตที่เขียนออกมาเต็มแล้วถามว่าคือ ornament ใด</p>
${S('turn บนโน้ต C เล่นเป็น D – C – B – C', { clef: 'treble', beam: true, notes: run(['D5', 'C5', 'B4', 'C5'], '16') })}
${TRY('upper mordent บนโน้ต G เล่นโน้ตอะไรบ้าง', 'โน้ตหลัก – โน้ตบน – โน้ตหลัก คือ <b>G A G</b>')}

${H('เครื่องดนตรี: กลุ่ม กุญแจ และการทดเสียง')}
<table><tr><th>กลุ่ม</th><th>เครื่อง</th><th>กุญแจ</th><th>ทดเสียง</th></tr>
<tr><td rowspan="4">Strings</td><td>violin</td><td>treble</td><td>ไม่ทด</td></tr><tr><td>viola</td><td>alto</td><td>ไม่ทด</td></tr><tr><td>cello</td><td>bass (tenor เมื่อสูง)</td><td>ไม่ทด</td></tr><tr><td>double bass</td><td>bass</td><td>เสียงจริงต่ำกว่า 1 octave</td></tr>
<tr><td rowspan="5">Woodwind</td><td>flute · oboe</td><td>treble</td><td>ไม่ทด</td></tr><tr><td>piccolo</td><td>treble</td><td>เสียงจริงสูงกว่า 1 octave</td></tr><tr><td>clarinet in B♭ / in A</td><td>treble</td><td>ต่ำกว่า major 2nd / minor 3rd</td></tr><tr><td>cor anglais</td><td>treble</td><td>ต่ำกว่า perfect 5th</td></tr><tr><td>bassoon</td><td>bass (tenor เมื่อสูง)</td><td>ไม่ทด</td></tr>
<tr><td rowspan="4">Brass</td><td>horn in F</td><td>treble</td><td>ต่ำกว่า perfect 5th</td></tr><tr><td>trumpet in B♭</td><td>treble</td><td>ต่ำกว่า major 2nd</td></tr><tr><td>trombone</td><td>bass (tenor เมื่อสูง)</td><td>ไม่ทด</td></tr><tr><td>tuba</td><td>bass</td><td>ไม่ทด</td></tr></table>
<p><b>ลิ้น:</b> flute และ piccolo ไม่มีลิ้น · clarinet ลิ้นเดี่ยว · oboe, cor anglais, bassoon ลิ้นคู่</p>
<p><b>Harp</b> อยู่ในกลุ่มเครื่องสาย ดีดสาย อ่านโน้ตสองบรรทัดเหมือนเปียโน (กุญแจซอลและกุญแจฟา) และเปลี่ยนระดับเสียงของสายด้วยแป้นเหยียบหรือคันโยก</p>
<table><tr><th>เครื่องกระทบที่มีระดับเสียงแน่นอน</th><th>ลักษณะ</th></tr><tr><td>timpani</td><td>กลองที่ตั้งเสียงได้</td></tr><tr><td>tubular bells</td><td>ท่อโลหะแขวนแนวตั้ง ตีด้วยค้อน</td></tr><tr><td>xylophone</td><td>แท่งไม้เรียงแบบคีย์เปียโน เสียงแข็ง</td></tr><tr><td>marimba</td><td>คล้าย xylophone แต่ใหญ่กว่า เสียงนุ่มกว่า</td></tr><tr><td>glockenspiel</td><td>แท่งโลหะเรียงแบบคีย์เปียโน เสียงสูงใส</td></tr><tr><td>vibraphone</td><td>แท่งโลหะ มีมอเตอร์ทำให้เสียงสั่น</td></tr><tr><td>celesta</td><td>หน้าตาเหมือนเปียโน แต่ค้อนตีแท่งโลหะ เสียงคล้ายระฆัง</td></tr></table>
<p><b>เครื่องกระทบที่ไม่มีระดับเสียงแน่นอน:</b> side drum · bass drum · cymbals · tambourine · castanets · tam-tam (ฆ้องใหญ่) · triangle</p>
${TRY('เครื่องทองเหลืองชนิดใดเปลี่ยนเสียงด้วยการเลื่อนท่อ (slide)', '<b>trombone</b> ส่วน trumpet, horn และ tuba ใช้วาล์ว')}

${H('คำสั่งเฉพาะเครื่องและเสียงร้อง')}
<table><tr><th>คำสั่ง</th><th>ความหมาย</th></tr><tr><td>arco · pizzicato</td><td>ใช้คันชัก · ดีดสาย</td></tr><tr><td>con sordino · senza sordino</td><td>ใส่ · ไม่ใส่ที่ลดเสียง</td></tr><tr><td>sul G</td><td>เล่นบนสาย G</td></tr><tr><td>sul ponticello</td><td>สีใกล้หย่อง</td></tr><tr><td>divisi · unisono</td><td>แบ่งกันเล่นคนละแนว · เล่นแนวเดียวกัน</td></tr><tr><td>a 2</td><td>ผู้เล่นสองคนเล่นแนวเดียวกัน</td></tr><tr><td>una corda · tre corde</td><td>เหยียบ · ปล่อยกระเดื่องซ้ายของเปียโน</td></tr></table>
<p><b>เสียงร้อง 6 ประเภท</b> เรียงจากสูงไปต่ำ: soprano · mezzo-soprano · alto · tenor · baritone · bass วงขับร้องประสานเสียงส่วนใหญ่ใช้ 4 แนว เขียนย่อว่า SATB</p>
<p><b>คำสั่งของเปียโน</b></p>
<table><tr><th>เครื่องหมาย</th><th>ความหมาย</th></tr><tr><td>Ped. และ ✻ หรือเส้นใต้</td><td>เหยียบแป้นขวา (sustaining pedal) แล้วปล่อยที่ ✻ หรือปลายเส้น</td></tr><tr><td>con pedale · senza pedale</td><td>ใช้ · ไม่ใช้แป้นขวา</td></tr><tr><td>una corda · tre corde</td><td>เหยียบ · ปล่อยแป้นซ้าย</td></tr><tr><td>mano sinistra (m.s.) · mano destra (m.d.)</td><td>มือซ้าย · มือขวา</td></tr><tr><td>เส้นหยักแนวตั้งหน้าคอร์ด</td><td>เล่นคอร์ดแบบไล่จากล่างขึ้นบน (spread chord) พบในโน้ตฮาร์ปด้วย</td></tr></table>
${TRY('หลังจากเล่น pizzicato แล้ว คำสั่งใดบอกให้กลับมาใช้คันชัก', '<b>arco</b>')}
<div class="callout"><b>ไปต่อ</b> ทำชุด Italian, French & German terms และชุด Instruments of the orchestra ให้ได้ 85% แล้วไปบท Music in context</div>`);

  set('abrsm', 'g5-context', `${start()}
<p>ส่วนสุดท้ายของข้อสอบ Grade 5 คือ <b>Music in context</b> โจทย์ให้เพลงสั้น ๆ หนึ่งชิ้น แล้วถามหลายข้อเกี่ยวกับสิ่งที่เห็นในโน้ต ทุกข้อใช้ความรู้จากทุกเกรดที่เรียนมา ไม่มีเนื้อหาใหม่ บทนี้สอนวิธีอ่านเพลงให้เร็วและเป็นระบบ</p>

${H('ก่อนตอบ: กวาดตาดู 6 อย่าง')}
<ol><li><b>กุญแจเสียงและคีย์:</b> key signature บอกได้สองคีย์ (เมเจอร์หรือไมเนอร์คู่สัมพันธ์) ดูโน้ตสุดท้ายและเครื่องหมายจรของขั้นที่ 7 เพื่อตัดสิน</li><li><b>อัตราจังหวะ:</b> simple, compound หรือ irregular และนับเป็นจังหวะอะไร</li><li><b>กุญแจประจำหลัก:</b> แต่ละบรรทัดใช้กุญแจอะไร</li><li><b>ศัพท์และเครื่องหมาย:</b> ความเร็ว ความดัง การบรรเลง ornament และคำสั่งของเปียโน</li><li><b>จังหวะพิเศษ:</b> triplet, duplet, quintuplet, sextuplet และโน้ตประจุด</li><li><b>เลขห้อง:</b> โจทย์อ้างถึงห้องด้วยตัวเลข นับห้องให้แม่นก่อน</li></ol>
${TRY('key signature มี 1 ชาร์ป ทำนองจบที่ E และมี D♯ หลายครั้ง น่าจะอยู่คีย์ใด', 'D♯ คือขั้นที่ 7 ที่ยกขึ้นของ E minor และจบที่ E จึงเป็น <b>E minor</b>')}

${H('รูปแบบคำถามที่พบบ่อย')}
<table><tr><th>คำถาม</th><th>วิธีคิด</th></tr>
<tr><td>ข้อความนี้ถูกหรือผิด (TRUE / FALSE)</td><td>อ่านทุกคำของข้อความ คำเดียวผิดก็ถือว่าผิด เช่น “ทุกโน้ตในห้องที่ 1” ต้องเป็นจริงกับทุกโน้ต</td></tr>
<tr><td>นับว่าโน้ตขั้นใดปรากฏกี่ครั้ง</td><td>หาโน้ตนั้นในคีย์ก่อน (เช่น leading note ของ B♭ major คือ A) แล้วนับเฉพาะแนวที่โจทย์ระบุ ระวังโน้ตที่เป็นเสียงเดียวกันแต่อยู่คนละ octave ก็นับด้วย</td></tr>
<tr><td>ห้องใดมีสิ่งนี้</td><td>ไล่ทีละห้อง อย่าตอบจากความจำ</td></tr>
<tr><td>เปรียบเทียบท่อนที่เขียนใหม่ในกุญแจอื่น</td><td>ตรวจโน้ตแรกของแต่ละตัวเลือกว่าระดับเสียงตรงกับต้นฉบับหรือต่ำลงเท่าที่โจทย์บอก แล้วค่อยตรวจตัวอื่น</td></tr>
<tr><td>เครื่องดนตรีใดเหมาะเล่นแนวนี้ที่ระดับเสียงเดิม</td><td>ดูช่วงเสียงและกุญแจ ตัดเครื่องทดเสียงและเครื่องที่ช่วงเสียงไม่ถึงออก</td></tr>
<tr><td>เติมตัวเลข</td><td>เช่น โน้ตตัวนี้ยาวเท่ากับ demisemiquaver กี่ตัว หรือคำสั่งให้เบาลงทันทีอยู่ห้องใด</td></tr></table>
${WARN('คำถามที่ถามถึง “แนวมือขวา” หรือ “แนวฟลูต” ให้ดูเฉพาะบรรทัดนั้น ไม่นับบรรทัดอื่น')}
${TRY('โจทย์ถามว่า leading note ของ F major ปรากฏกี่ครั้ง ต้องมองหาโน้ตอะไร', 'ขั้นที่ 7 ของ F major คือ <b>E</b>')}

${H('ตัวอย่าง: อ่านเพลงสั้นแล้วตอบ')}
${S('ตัวอย่างทำนองใน G major (แต่งขึ้นสำหรับบทเรียนนี้)', { clef: 'treble', key: 'G', time: '3/4', beam: true, notes: [K('D5', 'q'), K('B4', '8'), K('C5', '8'), K('D5', 'q'), BAR, K('E5', 'q'), K('D5', '8'), K('C5', '8'), K('B4', '8'), K('A4', 'q'), BAR, K('G4', '8'), K('A4', '8'), K('B4', '8'), K('C5', '8'), K('D5', 'q'), BAR, K('A4', 'q'), K('F#4', 'q'), K('G4', 'q')], tuplets: [{ start: 6, count: 3 }] })}
<ul><li>คีย์: มี F♯ และจบที่ G จึงเป็น G major</li><li>ห้องที่ 2 มี triplet</li><li>โน้ตสูงสุดคือ E ในห้องที่ 2</li><li>leading note ของ G major คือ F♯ ปรากฏ 1 ครั้งในห้องที่ 4</li></ul>
${TRY('สองโน้ตสุดท้ายของตัวอย่าง (F♯ ไป G) เป็นขั้นคู่อะไร', 'F♯ ขึ้นไป G ห่างกัน 1 semitone จึงเป็น <b>minor 2nd</b>')}
<div class="callout"><b>ไปต่อ</b> ทำชุด Music in context แล้วทำ Grade 5 mock test</div>`);
})();
