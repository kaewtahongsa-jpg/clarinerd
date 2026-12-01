/* บทเรียนละเอียดแบบทีละขั้น — เตรียมสอบตรงคณะดนตรี (โหลดหลัง lessons-theory1.js)
   บท u-audition (สอบปฏิบัติและสัมภาษณ์) ใช้ของเดิมใน courses.js */
(() => {
  const { S, N, K, A, R, C, BAR, run, inKey, start, H, TIP, WARN, TRY, set } = window.LESSON_KIT;
  const PART = (t) => `<h3 class="part-h">${t}</h3>`;

  /* ============================ ทฤษฎีดนตรีเชิงลึก ============================ */
  set('uni', 'u-theory', `${start()}
<div class="callout">ข้อเขียนทฤษฎีของการสอบตรงคณะดนตรีส่วนใหญ่สูงกว่าระดับ ABRSM Grade 5 บทนี้เริ่มจากคอร์ดเซเวนท์ แล้วไล่ไปถึงการประสานเสียง โหมด และสังคีตลักษณ์ ถ้าเรื่องกุญแจเสียง ขั้นคู่ และคอร์ด I II IV V ยังไม่คล่อง ให้ทำชุด “ทบทวนพื้นฐาน” และอ่านบทเรียนของคอร์ส ABRSM Grade 5 ก่อน รายละเอียดข้อสอบของแต่ละสถาบันต่างกัน ให้ตรวจประกาศของคณะที่สมัครเสมอ</div>

${PART('หมวด ก · คอร์ดและการวิเคราะห์')}
${H('คอร์ดเซเวนท์ 5 ชนิด')}
<p>คอร์ดเซเวนท์คือทรัยแอดที่เพิ่มคู่ 3 อีกชั้น โน้ตบนสุดจึงห่างจากโน้ตรากเป็นคู่ 7 ชนิดของคอร์ดดูจาก 2 อย่าง คือ<b>ชนิดของทรัยแอด</b> และ<b>ชนิดของคู่ 7</b></p>
<table><tr><th>ชื่อ</th><th>สัญลักษณ์</th><th>ทรัยแอด + คู่ 7</th><th>จาก C</th></tr>
<tr><td>Major seventh</td><td>Cmaj7</td><td>major + M7</td><td>C E G B</td></tr><tr><td>Dominant seventh</td><td>C7</td><td>major + m7</td><td>C E G B♭</td></tr><tr><td>Minor seventh</td><td>Cm7</td><td>minor + m7</td><td>C E♭ G B♭</td></tr><tr><td>Half-diminished seventh</td><td>Cø7</td><td>diminished + m7</td><td>C E♭ G♭ B♭</td></tr><tr><td>Fully diminished seventh</td><td>C°7</td><td>diminished + d7</td><td>C E♭ G♭ B𝄫</td></tr></table>
${S('Cmaj7 · C7 · Cm7 · Cø7 · C°7', { clef: 'treble', notes: [C(['C4', 'E4', 'G4', 'B4']), C(['C4', 'E4', 'G4', 'Bb4']), C(['C4', 'Eb4', 'G4', 'Bb4']), C(['C4', 'Eb4', 'Gb4', 'Bb4']), C(['C4', 'Eb4', 'Gb4', 'Bbb4'])] })}
<p>คอร์ดเซเวนท์บนแต่ละขั้นของบันไดเสียงเมเจอร์: <b>I maj7 · ii m7 · iii m7 · IV maj7 · V 7 · vi m7 · vii ø7</b> ในคีย์ไมเนอร์ (harmonic) คอร์ด V เป็น dominant seventh และ vii เป็น fully diminished seventh</p>
${TIP('C°7 แบ่งช่วงทบเป็นคู่ 3 ไมเนอร์เท่ากันทุกชั้น จึงพลิกกลับแล้วยังได้คอร์ดชนิดเดิม')}
${TRY('G – B♭ – D – F เป็นคอร์ดเซเวนท์ชนิดใด', 'G – B♭ – D เป็นทรัยแอดไมเนอร์ และ G ถึง F เป็นคู่ 7 ไมเนอร์ จึงเป็น <b>Gm7 (minor seventh)</b>')}

${H('Figured bass และการพลิกกลับ')}
<p>Figured bass คือตัวเลขใต้โน้ตเบส บอกขั้นคู่ที่อยู่เหนือเบส ใช้บอกการพลิกกลับของคอร์ด</p>
<table><tr><th>ตำแหน่ง</th><th>ทรัยแอด</th><th>คอร์ดเซเวนท์</th></tr><tr><td>รูปพื้นต้น (root position)</td><td>5/3 (มักไม่เขียน)</td><td>7</td></tr><tr><td>พลิกกลับครั้งที่ 1 (ขั้นที่ 3 ในเบส)</td><td>6 หรือ 6/3</td><td>6/5</td></tr><tr><td>พลิกกลับครั้งที่ 2 (ขั้นที่ 5 ในเบส)</td><td>6/4</td><td>4/3</td></tr><tr><td>พลิกกลับครั้งที่ 3 (ขั้นที่ 7 ในเบส)</td><td>—</td><td>4/2 หรือ 2</td></tr></table>
${S('G7 ในสี่ตำแหน่ง: 7 · 6/5 · 4/3 · 4/2', { clef: 'treble', notes: [C(['G3', 'B3', 'D4', 'F4']), C(['B3', 'D4', 'F4', 'G4']), C(['D4', 'F4', 'G4', 'B4']), C(['F4', 'G4', 'B4', 'D5'])] })}
<p>เครื่องหมายแปลงเสียงที่เขียนเดี่ยว ๆ (ไม่มีตัวเลข) หมายถึงให้แปลงโน้ตที่อยู่เหนือเบสคู่ 3</p>
${TRY('ตัวเลข 6/5 ใต้โน้ตเบส หมายถึงคอร์ดใด', '<b>คอร์ดเซเวนท์ในการพลิกกลับครั้งที่ 1</b> ขั้นที่ 3 ของคอร์ดอยู่ในเบส')}

${H('วิเคราะห์ด้วยเลขโรมัน')}
<ol><li>หาคีย์จากกุญแจเสียง เครื่องหมายจร และคอร์ดสุดท้าย</li><li>ในแต่ละจังหวะ รวบรวมโน้ตทุกแนวแล้วเรียงเป็นคู่ 3 ซ้อนกัน หาโน้ตราก</li><li>โน้ตรากเป็นขั้นที่เท่าไรของคีย์ ได้เลขโรมัน (ตัวใหญ่ = major · ตัวเล็ก = minor · ° = diminished · ø = half-diminished)</li><li>ดูโน้ตเบสเพื่อบอกการพลิกกลับ และตัดโน้ตนอกคอร์ดออกก่อนตั้งชื่อ</li></ol>
${WARN('โน้ตที่ไม่ลงคู่ 3 กับโน้ตอื่นในจังหวะนั้น มักเป็นโน้ตนอกคอร์ด อย่าเอามารวมตอนหาโน้ตราก')}
${TRY('ใน G major คอร์ด C – E – G โดยมี E เป็นเบส คือคอร์ดอะไร', 'โน้ตรากคือ C = ขั้นที่ 4 จึงเป็นคอร์ด IV และ E (ขั้นที่ 3 ของคอร์ด) อยู่ในเบส จึงเป็น <b>IV6 หรือ IVb</b>')}

${H('การดำเนินคอร์ดและเคเดนซ์')}
<p>คอร์ดแบ่งตามหน้าที่ได้ 3 กลุ่ม: <b>tonic</b> (I, vi) · <b>pre-dominant</b> (ii, IV) · <b>dominant</b> (V, vii°) ทางเดินที่พบบ่อยคือ tonic → pre-dominant → dominant → tonic เช่น I – IV – V – I และ I – vi – ii – V – I</p>
<table><tr><th>เคเดนซ์</th><th>คอร์ด</th></tr><tr><td>Perfect (authentic)</td><td>V – I</td></tr><tr><td>Plagal</td><td>IV – I</td></tr><tr><td>Imperfect (half)</td><td>… – V</td></tr><tr><td>Interrupted (deceptive)</td><td>V – vi</td></tr><tr><td>Phrygian</td><td>iv6 – V ในคีย์ไมเนอร์ เบสลงครึ่งเสียง</td></tr></table>
<p><b>Cadential 6/4</b> คือ I6/4 ที่มาก่อน V (I6/4 – V – I) ทำหน้าที่ตกแต่งคอร์ด V จึงวิเคราะห์ได้ว่าเป็น V ที่มีโน้ต 6 และ 4 ค้างอยู่ เบสของสองคอร์ดเป็นโน้ตเดียวกัน</p>
${TRY('Phrygian half cadence ในคีย์ A minor ใช้คอร์ดใด', 'iv6 – V คือ <b>D minor (มี F ในเบส) ไป E major</b> เบสลงครึ่งเสียงจาก F ไป E')}

${H('Secondary dominant')}
<p>Secondary dominant คือคอร์ด V หรือ V7 ของคอร์ดอื่นที่ไม่ใช่ I เขียนว่า V/x หมายถึง “V ของ x” ใช้ทำให้คอร์ด x ฟังเหมือนโทนิกชั่วคราว</p>
<table><tr><th>ในคีย์ C major</th><th>โน้ต</th><th>ไปหา</th></tr><tr><td>V/V</td><td>D F♯ A</td><td>G (V)</td></tr><tr><td>V7/IV</td><td>C E G B♭</td><td>F (IV)</td></tr><tr><td>V/vi</td><td>E G♯ B</td><td>Am (vi)</td></tr><tr><td>V7/ii</td><td>A C♯ E G</td><td>Dm (ii)</td></tr></table>
${S('C major: V7/V (D F♯ A C) ไป V (G B D)', { clef: 'treble', notes: [C(['D4', 'F#4', 'A4', 'C5'], 'h'), C(['D4', 'G4', 'B4'], 'h')] })}
${TIP('เห็นเครื่องหมายจรที่ทำให้มีโน้ตต่ำกว่าคอร์ดถัดไปครึ่งเสียง ให้สงสัยว่าเป็น secondary dominant ของคอร์ดนั้น')}
${TRY('ใน G major คอร์ด V/V คือคอร์ดอะไร', 'V ของ G คือ D และ V ของ D คือ <b>A major (A C♯ E)</b>')}

${H('คอร์ดโครมาติก: Neapolitan และ augmented sixth')}
<p><b>Neapolitan sixth (N6)</b> คือคอร์ดเมเจอร์บนขั้นที่ 2 ที่ลดลงครึ่งเสียง (♭II) นิยมใช้ในการพลิกกลับครั้งที่ 1 แล้วไปต่อที่ V</p>
${S('C minor: N6 (D♭ – F – A♭ มี F ในเบส) ไป V (G – B – D)', { clef: 'treble', notes: [C(['F4', 'Ab4', 'Db5'], 'h'), C(['G4', 'B4', 'D5'], 'h')] })}
<p><b>Augmented sixth chord</b> มีโน้ต ♭6 ในเบสกับ ♯4 ด้านบน ห่างกันคู่ 6 ออกเมนเต็ด ทั้งสองโน้ตเคลื่อนออกไปหาขั้นที่ 5 แล้วไปคอร์ด V</p>
<table><tr><th>ชนิด</th><th>ใน C minor</th><th>โน้ตที่เพิ่ม</th></tr><tr><td>Italian (It+6)</td><td>A♭ C F♯</td><td>โทนิก</td></tr><tr><td>French (Fr+6)</td><td>A♭ C D F♯</td><td>โทนิก + ขั้นที่ 2</td></tr><tr><td>German (Ger+6)</td><td>A♭ C E♭ F♯</td><td>โทนิก + ขั้นที่ ♭3</td></tr></table>
${S('C minor: It+6 · Fr+6 · Ger+6 แล้วไป V', { clef: 'treble', notes: [C(['Ab3', 'C4', 'F#4'], 'q'), C(['Ab3', 'C4', 'D4', 'F#4'], 'q'), C(['Ab3', 'C4', 'Eb4', 'F#4'], 'q'), C(['G3', 'B3', 'D4', 'G4'], 'q')] })}
${WARN('German sixth ไป V ตรง ๆ จะเกิดคู่ 5 ขนาน จึงนิยมผ่าน I6/4 ก่อน (Ger+6 – I6/4 – V)')}
${TRY('ใน A minor คอร์ด Neapolitan sixth ประกอบด้วยโน้ตอะไร', 'ขั้นที่ 2 ของ A minor คือ B ลดเป็น B♭ คอร์ดคือ <b>B♭ – D – F</b> ใช้โดยมี D ในเบส')}
<div class="callout"><b>ทำชุดฝึก</b> “คอร์ดเซเวนท์และ figured bass” และ “การดำเนินคอร์ด คอร์ดโครมาติก และ cadence”</div>

${PART('หมวด ข · การประสานเสียง 4 แนว')}
${H('ช่วงเสียง ระยะห่าง และการซ้ำโน้ต')}
<table><tr><th>แนว</th><th>ช่วงเสียงโดยประมาณ</th></tr><tr><td>Soprano</td><td>C4 – G5</td></tr><tr><td>Alto</td><td>G3 – C5</td></tr><tr><td>Tenor</td><td>C3 – G4</td></tr><tr><td>Bass</td><td>E2 – C4</td></tr></table>
<ul><li><b>Spacing:</b> Soprano กับ Alto และ Alto กับ Tenor ห่างกันไม่เกิน 1 ช่วงทบ ส่วน Tenor กับ Bass ห่างได้มากกว่า</li><li><b>Voice crossing:</b> หลีกเลี่ยงการให้แนวบนลงไปต่ำกว่าแนวล่าง</li><li><b>การซ้ำโน้ต:</b> ทรัยแอดในรูปพื้นต้นนิยมซ้ำโน้ตราก <b>ห้ามซ้ำ leading note</b> ใน cadential 6/4 ให้ซ้ำโน้ตเบส</li></ul>
${TRY('ในคอร์ด V ของ C major (G B D) ห้ามซ้ำโน้ตใด', '<b>B</b> เพราะเป็น leading note ถ้าซ้ำจะต้องขึ้นไป C ทั้งสองแนว เกิดคู่ 8 ขนาน')}

${H('การเคลื่อนแนวและข้อห้ามสำคัญ')}
<ul><li><b>ห้ามคู่ 5 ขนานและคู่ 8 ขนาน</b> ระหว่างแนวใดก็ได้สองแนว เพราะทำให้แนวเสียงหลอมรวมกัน</li><li><b>Leading note</b> ในแนวนอกคลี่คลายขึ้นครึ่งเสียงไปที่โทนิก</li><li><b>ขั้นที่ 7 ของคอร์ดเซเวนท์</b>คลี่คลายลงทีละขั้น</li><li>เดินแนวในให้ใกล้ที่สุด ค้างโน้ตร่วม (common tone) ไว้เมื่อทำได้ และให้เบสเคลื่อนสวนทางกับแนวบนเมื่อทำได้</li></ul>
${S('V7 ไป I ใน C major: B ขึ้นไป C และ F ลงไป E', { clef: 'treble', notes: [C(['B4', 'F5'], 'h'), C(['C5', 'E5'], 'h')] })}
${TIP('จำคู่นี้ไว้: leading note ขึ้น · ขั้นที่ 7 ของคอร์ดลง')}
${TRY('ถ้า Soprano กับ Bass ห่างกันคู่ 5 แล้วเคลื่อนไปห่างกันคู่ 5 อีกครั้งในทิศเดียวกัน เรียกว่าอะไร', '<b>คู่ 5 ขนาน (parallel fifths)</b> เป็นข้อห้ามในการประสานเสียง 4 แนว')}

${H('โน้ตนอกคอร์ด')}
<p>แยกชนิดได้จาก<b>วิธีเข้า</b>และ<b>วิธีออก</b></p>
<table><tr><th>ชนิด</th><th>เข้า</th><th>ออก</th><th>จังหวะ</th></tr>
<tr><td>Passing note</td><td>ทีละขั้น</td><td>ทีละขั้น ทิศเดิม</td><td>มักเบา</td></tr><tr><td>Auxiliary (neighbour)</td><td>ทีละขั้น</td><td>กลับโน้ตเดิม</td><td>มักเบา</td></tr><tr><td>Suspension</td><td>ค้างจากคอร์ดก่อน (preparation)</td><td>ลงทีละขั้น</td><td>หนัก</td></tr><tr><td>Retardation</td><td>ค้างจากคอร์ดก่อน</td><td>ขึ้นทีละขั้น</td><td>หนัก</td></tr><tr><td>Appoggiatura</td><td>กระโดด</td><td>ทีละขั้น (มักทิศตรงข้าม)</td><td>หนัก</td></tr><tr><td>Échappée</td><td>ทีละขั้น</td><td>กระโดด ทิศตรงข้าม</td><td>เบา</td></tr><tr><td>Anticipation</td><td>โน้ตของคอร์ดถัดไปมาก่อน</td><td>ค้างเป็นโน้ตเดิม</td><td>เบา</td></tr><tr><td>Pedal point</td><td colspan="2">โน้ตเบสค้างยาว ขณะคอร์ดด้านบนเปลี่ยน</td><td></td></tr></table>
<p>Suspension เรียกตามขั้นคู่กับเบส เช่น 4–3, 7–6, 9–8 และ 2–3 (เมื่อเบสเป็นแนวที่ค้าง)</p>
${S('Passing note: D ระหว่าง C กับ E บนคอร์ด C', { clef: 'treble', notes: run(['C5', 'D5', 'E5']) })}
${TRY('ทำนอง C – D – C บนคอร์ด C major โน้ต D เป็นโน้ตนอกคอร์ดชนิดใด', '<b>Auxiliary (upper neighbour) note</b> ออกไปหนึ่งขั้นแล้วกลับมาโน้ตเดิม')}
<div class="callout"><b>ทำชุดฝึก</b> “การประสานเสียง 4 แนวและโน้ตนอกคอร์ด”</div>

${PART('หมวด ค · การเปลี่ยนกุญแจเสียงและโหมด')}
${H('คีย์ใกล้ชิดและการเปลี่ยนคีย์')}
<p><b>คีย์ใกล้ชิด (closely related keys)</b> คือคีย์ที่เครื่องหมายต่างกันไม่เกิน 1 ตัว ได้แก่ relative minor, คีย์ dominant, คีย์ subdominant และ relative ของสองคีย์นั้น</p>
<table><tr><th>คีย์หลัก</th><th>คีย์ใกล้ชิด</th></tr><tr><td>C major</td><td>A minor · G major · E minor · F major · D minor</td></tr><tr><td>A minor</td><td>C major · E minor · G major · D minor · F major</td></tr></table>
<p><b>Pivot chord modulation</b> ใช้คอร์ดที่อยู่ในทั้งสองคีย์เป็นตัวเชื่อม เช่น จาก C major ไป G major ใช้ A minor ซึ่งเป็น vi ใน C และ ii ใน G แล้วตามด้วย V – I ในคีย์ G</p>
<p><b>สัญญาณของการเปลี่ยนคีย์:</b> มีเครื่องหมายจรตัวใหม่ซ้ำ ๆ ซึ่งมักเป็น leading note ของคีย์ใหม่ และมีเคเดนซ์ในคีย์ใหม่ยืนยัน ถ้าไม่มีเคเดนซ์ อาจเป็นเพียง secondary dominant</p>
<p>การเปลี่ยนคีย์แบบอื่น: <b>direct (phrase) modulation</b> เปลี่ยนทันทีระหว่างประโยค · <b>enharmonic modulation</b> สะกดคอร์ดใหม่ เช่น diminished seventh หรือ German sixth</p>
${TRY('ทำนองใน F major เริ่มมี B♮ บ่อย และจบด้วย G – C เปลี่ยนไปคีย์ใด', 'B♮ เป็น leading note ของ C และ G – C คือ V – I ใน C จึงเปลี่ยนไป <b>C major</b> ซึ่งเป็นคีย์ dominant')}

${H('โหมดและบันไดเสียงอื่น')}
<p>โหมดทั้ง 7 เกิดจากการเริ่มบันไดเสียงที่โน้ตต่างกันบนคีย์ขาว จำง่ายที่สุดด้วยการเทียบกับเมเจอร์หรือเนเชอรัลไมเนอร์</p>
<table><tr><th>โหมด</th><th>คีย์ขาวเริ่มที่</th><th>เทียบกับ</th></tr><tr><td>Ionian</td><td>C</td><td>เท่ากับเมเจอร์</td></tr><tr><td>Dorian</td><td>D</td><td>ไมเนอร์ที่ขั้น 6 สูงขึ้น</td></tr><tr><td>Phrygian</td><td>E</td><td>ไมเนอร์ที่ขั้น 2 ต่ำลง</td></tr><tr><td>Lydian</td><td>F</td><td>เมเจอร์ที่ขั้น 4 สูงขึ้น</td></tr><tr><td>Mixolydian</td><td>G</td><td>เมเจอร์ที่ขั้น 7 ต่ำลง</td></tr><tr><td>Aeolian</td><td>A</td><td>เท่ากับเนเชอรัลไมเนอร์</td></tr><tr><td>Locrian</td><td>B</td><td>ไมเนอร์ที่ขั้น 2 และ 5 ต่ำลง</td></tr></table>
${S('D Dorian: D E F G A B C D (ขั้นที่ 6 เป็น B)', { clef: 'treble', notes: run(['D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5']) })}
<table><tr><th>บันไดเสียง</th><th>ลักษณะ</th></tr><tr><td>Pentatonic</td><td>5 เสียง เช่น C D E G A</td></tr><tr><td>Whole-tone</td><td>6 เสียง ห่างกันเต็มเสียงทั้งหมด (Debussy)</td></tr><tr><td>Octatonic</td><td>8 เสียง สลับเต็มเสียงกับครึ่งเสียง</td></tr><tr><td>Blues</td><td>minor pentatonic เพิ่ม ♭5 เช่น C E♭ F G♭ G B♭</td></tr><tr><td>Twelve-tone</td><td>เรียงโน้ตครบ 12 เสียงไม่ซ้ำเป็น tone row (Schoenberg)</td></tr></table>
${TIP('Dorian กับ Phrygian ต่างจากไมเนอร์ตัวเดียว · Lydian กับ Mixolydian ต่างจากเมเจอร์ตัวเดียว หาโน้ตตัวที่ต่างให้เจอ')}
${TRY('G Mixolydian ต่างจาก G major อย่างไร', 'ขั้นที่ 7 ต่ำลงครึ่งเสียง ใช้ <b>F</b> แทน F♯')}
<div class="callout"><b>ทำชุดฝึก</b> “การเปลี่ยนกุญแจเสียง” และ “บันไดเสียง โหมด และ 12 เสียง”</div>

${PART('หมวด ง · สังคีตลักษณ์และการอ่านสกอร์')}
${H('สังคีตลักษณ์')}
<table><tr><th>รูปแบบ</th><th>โครงสร้างและจุดสังเกต</th></tr>
<tr><td>Binary</td><td>A B (มักซ้ำแต่ละท่อน) · rounded binary คือส่วนท้ายของ B นำทำนอง A กลับมา</td></tr><tr><td>Ternary</td><td>A B A เช่น Minuet and Trio และ da capo aria</td></tr><tr><td>Rondo</td><td>A B A C A · sonata-rondo คือ A B A C A B A</td></tr><tr><td>Theme and variations</td><td>ทำนองหลักแล้วแปรหลายครั้ง · passacaglia และ chaconne แปรบนเบสหรือทางเดินคอร์ดที่ซ้ำ</td></tr><tr><td>Strophic · Through-composed</td><td>ทำนองเดิมทุกบท · ทำนองเปลี่ยนตามเนื้อร้อง</td></tr></table>
<p><b>Sonata form</b> มี 3 ส่วนหลัก</p>
<ol><li><b>Exposition:</b> ทำนองที่ 1 ในคีย์โทนิก → ช่วงเชื่อม (transition) เปลี่ยนคีย์ → ทำนองที่ 2 ในคีย์ dominant (เพลงเมเจอร์) หรือ relative major (เพลงไมเนอร์) → codetta</li><li><b>Development:</b> นำวัตถุดิบมาพัฒนา เปลี่ยนคีย์หลายครั้ง</li><li><b>Recapitulation:</b> ทั้งสองทำนองกลับมาในคีย์โทนิก</li></ol>
<p><b>Fugue:</b> subject เข้าแนวแรกในคีย์โทนิก → answer ในคีย์ dominant → countersubject เล่นคู่กับ answer → episode คือช่วงที่ไม่มี subject เต็ม → stretto คือ subject เข้าซ้อนเหลื่อมกันถี่ขึ้น · <b>Concerto ยุคบาโรก</b> ใช้ ritornello ที่วงกลับมาเล่นสลับกับผู้เดี่ยว · <b>Cadenza</b> คือช่วงผู้เดี่ยวบรรเลงอิสระ มักอยู่ระหว่าง I6/4 กับ V</p>
${TRY('ใน recapitulation ของ sonata form ทำนองที่ 2 กลับมาในคีย์ใด', '<b>คีย์โทนิก</b>')}

${H('การอ่านสกอร์และเครื่องทดเสียง')}
<p>สกอร์ออร์เคสตราเรียงกลุ่มจากบนลงล่าง: <b>เครื่องลมไม้ → เครื่องทองเหลือง → เครื่องกระทบ → (ฮาร์ป เปียโน นักร้องหรือผู้เดี่ยว) → เครื่องสาย</b> ในแต่ละกลุ่มเรียงจากเสียงสูงไปต่ำ ยกเว้นฮอร์นที่วางเหนือทรัมเป็ต</p>
<table><tr><th>เครื่อง</th><th>เสียงจริงเทียบกับที่เขียน</th></tr><tr><td>Clarinet in B♭ · Trumpet in B♭</td><td>ต่ำกว่า major 2nd</td></tr><tr><td>Clarinet in A</td><td>ต่ำกว่า minor 3rd</td></tr><tr><td>Horn in F · Cor anglais</td><td>ต่ำกว่า perfect 5th</td></tr><tr><td>Alto saxophone in E♭</td><td>ต่ำกว่า major 6th</td></tr><tr><td>Clarinet in E♭</td><td>สูงกว่า minor 3rd</td></tr><tr><td>Piccolo · Double bass</td><td>สูงกว่า · ต่ำกว่า 1 ช่วงทบ</td></tr></table>
<p>วิโอลาอ่านกุญแจอัลโต (เส้นที่ 3 = middle C) ส่วนเชลโล บาสซูน และทรอมโบนใช้กุญแจเทเนอร์ (เส้นที่ 4 = middle C) ในช่วงเสียงสูง</p>
${S('middle C ในกุญแจอัลโตและกุญแจเทเนอร์', { clef: 'alto', notes: [N('C4', 'w')] })}
${TRY('ต้องการให้คลาริเน็ต B♭ เล่นเสียงจริงในคีย์ F major ต้องเขียนในคีย์ใด', 'เขียนสูงกว่าเสียงจริง major 2nd: F ขึ้นไป <b>G major</b>')}
<div class="callout"><b>ทำชุดฝึก</b> “สังคีตลักษณ์ การวิเคราะห์ และการอ่านสกอร์” เมื่อทุกชุดได้ 70% ขึ้นไป ให้ทำข้อสอบรวม 40 ข้อ</div>`);

  /* ============================ โสตทักษะแบบสอบตรง ============================ */
  set('uni', 'u-ear', `${start()}
<div class="callout">โสตทักษะในการสอบตรงมักมีทั้งข้อเขียน (ฟังแล้วตอบ หรือบันทึกโน้ต) และปฏิบัติ (ร้องหรือตบจังหวะ) ชุดฝึกในเว็บเป็นแบบเลือกตอบ ใช้ฝึกหูและวิธีคิด ส่วนการเขียนโน้ตเองและการร้อง ควรซ้อมกับครูหรือกระดาษบรรทัด 5 เส้นควบคู่ ใส่หูฟังจะได้ยินชัดที่สุด</div>

${H('วิธีฟัง dictation 3 รอบ')}
<ol><li><b>รอบที่ 1 จับจังหวะ:</b> เคาะเท้าหาจังหวะหลัก นับว่ามีกี่จังหวะต่อห้อง และเพลงยาวกี่ห้อง</li><li><b>รอบที่ 2 ร่างจังหวะและทิศทาง:</b> จดจังหวะของโน้ตแต่ละห้อง และลากเส้นขึ้นลงตามทำนอง</li><li><b>รอบที่ 3 เติมระดับเสียง:</b> ตรวจตรงที่ทำนองกระโดด ว่ากระโดดคู่อะไร แล้วเติมชื่อโน้ต</li></ol>
${TIP('อย่าพยายามจับทุกอย่างในรอบแรก ทำทีละเรื่องจะแม่นกว่า')}
${TRY('ในรอบแรกของ dictation ควรจับอะไร', '<b>จังหวะหลัก อัตราจังหวะ และความยาวของเพลง</b>')}

${H('Melodic dictation: คิดเป็นขั้นของบันไดเสียง')}
<p>ฟังหาโทนิกก่อนเสมอ แล้วคิดโน้ตแต่ละตัวเป็นขั้นของบันไดเสียง (1 2 3 … หรือ do re mi แบบ movable do) จะง่ายกว่าคิดเป็นชื่อโน้ตทันที</p>
<ul><li>ทำนองส่วนใหญ่เริ่มที่ขั้น 1, 3 หรือ 5 และจบที่ขั้น 1</li><li>การกระโดดที่พบบ่อยอยู่บนโน้ตของคอร์ดโทนิก (1–3–5) และคอร์ด V (5–7–2)</li><li>ขั้นที่ 7 มักขึ้นไปหาขั้นที่ 1</li></ul>
${S('ทำนอง 2 ห้องใน C major: 1 – 3 – 5 – 3 | 2 – 7 – 1', { clef: 'treble', time: '4/4', notes: [...run(['C4', 'E4', 'G4', 'E4']), BAR, N('D4', 'q'), N('B3', 'q'), N('C4', 'h')] })}
${TRY('โน้ตสุดท้ายของทำนองส่วนใหญ่เป็นขั้นใด', '<b>ขั้นที่ 1 (โทนิก)</b>')}

${H('Rhythmic dictation')}
<p>นับจังหวะย่อยในใจตลอด เช่น “1 และ 2 และ” หรือ “1 อี และ อะ” แล้วจับว่าโน้ตแต่ละตัวเริ่มตรงคำไหน</p>
${S('รูปแบบที่พบบ่อยใน 1 จังหวะ: เขบ็ต 2 ตัว · เขบ็ต 1 + 2 ชั้น 2 ตัว · ประจุด + 2 ชั้น · สามพยางค์', { clef: 'treble', time: '4/4', beam: true, notes: [N('B4', '8'), N('B4', '8'), N('B4', '8'), N('B4', '16'), N('B4', '16'), N('B4', '8', 1), N('B4', '16'), N('B4', '8'), N('B4', '8'), N('B4', '8')], tuplets: [{ start: 7, count: 3 }] })}
<p>ใน 6/8 ให้นับ “1 ลา ลี 2 ลา ลี” และระวังรูปแบบ ตัวดำ + เขบ็ต ซึ่งยาว 1 จังหวะใหญ่</p>
${TRY('จังหวะ “ยาว–สั้น” ที่ตัวยาวกินเวลา 3 ใน 4 ของจังหวะ คือรูปแบบใด', '<b>เขบ็ต 1 ชั้นประจุด ตามด้วยเขบ็ต 2 ชั้น</b>')}

${H('Harmonic dictation: ร้องแนวเบส')}
<p>การฟังทางเดินคอร์ดให้ได้ผลที่สุดคือ<b>ร้องแนวเบสออกมา</b> แล้วระบุว่าเบสอยู่ขั้นใด เบสในรูปพื้นต้นบอกเลขโรมันของคอร์ดได้ทันที</p>
<ul><li>เบสจาก 5 ไป 1 พร้อมความรู้สึกจบ = perfect cadence (V – I)</li><li>เบสจาก 4 ไป 1 = plagal cadence (IV – I)</li><li>จบค้างที่เบสขั้น 5 = imperfect cadence</li><li>เบสจาก 5 ไป 6 แทนที่จะไป 1 = interrupted cadence (V – vi)</li></ul>
${TRY('เบสเคลื่อน 1 – 4 – 5 – 1 คือทางเดินคอร์ดอะไร', '<b>I – IV – V – I</b> (ถ้าทุกคอร์ดอยู่ในรูปพื้นต้น)')}

${H('คอร์ดเซเวนท์ด้วยหู')}
<p>แยกเป็น 2 ขั้น: ฟังทรัยแอดล่างก่อน แล้วฟังคู่ 7</p>
<table><tr><th>ทรัยแอดที่ได้ยิน</th><th>คู่ 7 ห่างจากช่วงทบ</th><th>คอร์ด</th></tr><tr><td>major</td><td>ครึ่งเสียง (M7)</td><td>major seventh ฟังนุ่ม คล้ายแจ๊ส</td></tr><tr><td>major</td><td>เต็มเสียง (m7)</td><td>dominant seventh ตึง อยากคลี่คลาย</td></tr><tr><td>minor</td><td>เต็มเสียง</td><td>minor seventh ฟังหม่นนุ่ม</td></tr><tr><td>diminished</td><td>เต็มเสียง</td><td>half-diminished</td></tr><tr><td>diminished</td><td>1 เต็มเสียงครึ่ง (d7)</td><td>fully diminished ตึงมาก สมมาตร</td></tr></table>
${S('Cmaj7 · C7 · Cm7 · Cø7 · C°7', { clef: 'treble', notes: [C(['C4', 'E4', 'G4', 'B4']), C(['C4', 'E4', 'G4', 'Bb4']), C(['C4', 'Eb4', 'G4', 'Bb4']), C(['C4', 'Eb4', 'Gb4', 'Bb4']), C(['C4', 'Eb4', 'Gb4', 'Bbb4'])] })}
${TIP('ร้องอาร์เปโจ 1–3–5–7 ของคอร์ดที่ได้ยิน แล้วเทียบว่าตัวที่ 7 ห่างจากโน้ตรากสูงขึ้นไปอีกครึ่งเสียงหรือเต็มเสียง')}
${TRY('ทรัยแอดล่างเป็นไมเนอร์ และคู่ 7 อยู่ต่ำกว่าช่วงทบเต็มเสียง คือคอร์ดอะไร', '<b>minor seventh</b>')}

${H('ขั้นคู่ขาลงและโหมด')}
<p><b>ขั้นคู่ขาลง:</b> ร้องโน้ตตัวที่สองย้อนขึ้นไปหาตัวแรก เพื่อเปลี่ยนเป็นขั้นคู่ขาขึ้นที่คุ้นกว่า แล้วตั้งชื่อด้วยขั้นคู่เดียวกัน หรือคิดจากตัวบนลงมาเป็นขั้นของบันไดเสียง เช่น โด สูงลงไป ซอล คือคู่ 4 ขาลง</p>
<p><b>โหมด:</b> ฟังก่อนว่าโทนเป็นเมเจอร์หรือไมเนอร์ แล้วหาโน้ตตัวที่ต่าง</p>
<ul><li>ฟังเป็นไมเนอร์แต่ขั้น 6 สว่าง = Dorian</li><li>ฟังเป็นไมเนอร์แต่ขั้น 2 ชิดโทนิก = Phrygian</li><li>ฟังเป็นเมเจอร์แต่ขั้น 4 สูง ลอย = Lydian</li><li>ฟังเป็นเมเจอร์แต่ขั้น 7 ต่ำ ไม่มี leading note = Mixolydian</li></ul>
${TRY('บันไดเสียงที่ฟังเป็นเมเจอร์ แต่ไม่มีเสียงนำเข้าโทนิกครึ่งเสียง น่าจะเป็นโหมดอะไร', '<b>Mixolydian</b> ขั้นที่ 7 ต่ำลง')}
<div class="callout"><b>ไปต่อ</b> ทำชุดฝึกของบทนี้ตามลำดับ ถ้าชุดคอร์ดหรือขั้นคู่ได้ต่ำกว่า 70% ให้กลับไปฝึกคอร์ส “ฝึกหู” ระดับ 2 ก่อน และฝึกวันละ 15 นาทีทุกวัน</div>`);

  /* ============================ ประวัติดนตรีตะวันตก ============================ */
  set('uni', 'u-history', `${start()}
<div class="callout">ข้อเขียนประวัติดนตรีของการสอบตรงถามลึกกว่า TPAT22 ทั้งคีตกวี ผลงาน ประเภทเพลง และลักษณะทางดนตรีของแต่ละยุค วิธีที่ได้ผลคืออ่านทีละยุค ฟังผลงานที่ยกมาอย่างน้อยยุคละ 3 ชิ้น แล้วทำชุดฝึกของยุคนั้น</div>

${H('ภาพรวม 6 ยุค และวิธีฟังให้รู้ยุค')}
<table><tr><th>ยุค</th><th>ช่วงเวลาโดยประมาณ</th><th>สิ่งที่ได้ยิน</th></tr>
<tr><td>ยุคกลาง</td><td>ถึง ค.ศ. 1450</td><td>เพลงสวดทำนองเดียว · organum ที่มีแนวขนาน</td></tr><tr><td>เรอเนซองส์</td><td>1450–1600</td><td>เสียงร้องหลายแนวไล่เลียนกัน เสียงกลมกลืน</td></tr><tr><td>บาโรก</td><td>1600–1750</td><td>ฮาร์ปซิคอร์ดหรือออร์แกนเล่นเบสต่อเนื่อง · จังหวะเดินสม่ำเสมอ · ความดังเปลี่ยนเป็นขั้น</td></tr><tr><td>คลาสสิก</td><td>1750–1820</td><td>ทำนองชัด ประโยคสมดุล · เสียงประสานเรียบ · crescendo ค่อยเป็นค่อยไป</td></tr><tr><td>โรแมนติก</td><td>1820–1900</td><td>วงใหญ่ อารมณ์เข้ม · ใช้โครมาติกมาก · ความเร็วยืดหยุ่น</td></tr><tr><td>ศตวรรษที่ 20–21</td><td>1900 เป็นต้นมา</td><td>สีสันใหม่ · ไม่มีศูนย์กลางเสียง หรือจังหวะซับซ้อน · หรือซ้ำวนแบบมินิมัล</td></tr></table>
${TRY('ได้ยินฮาร์ปซิคอร์ดเล่นคอร์ดประกอบตลอดเพลง และจังหวะเดินสม่ำเสมอ น่าจะเป็นยุคใด', '<b>ยุคบาโรก</b> เสียงฮาร์ปซิคอร์ดคือ basso continuo')}

${H('ยุคกลางและเรอเนซองส์')}
<ul><li><b>Gregorian chant:</b> เพลงสวดภาษาละติน ทำนองเดียว จังหวะอิสระ</li><li><b>Guido d’Arezzo</b> (ราว ค.ศ. 1000) พัฒนาบรรทัดเส้นและพยางค์ ut re mi fa sol la</li><li><b>Organum:</b> เพิ่มแนวเสียงเข้ากับเพลงสวด เป็นจุดเริ่มของ polyphony · <b>Léonin</b> และ <b>Pérotin</b> แห่งสำนัก Notre Dame ปารีส</li><li><b>Guillaume de Machaut</b> (ยุค Ars nova ศตวรรษที่ 14) · Messe de Nostre Dame เป็นมิสซาครบชุดที่ประพันธ์โดยคนเดียวที่เก่าที่สุดเท่าที่มีหลักฐาน</li><li><b>Josquin des Prez</b> · เทคนิคเลียนทำนองระหว่างแนว (imitation)</li><li><b>Palestrina</b> · Missa Papae Marcelli ต้นแบบ polyphony ที่ฟังเนื้อร้องชัด</li><li><b>Madrigal:</b> เพลงร้องหลายแนวทางโลก ใช้ word painting · <b>Motet</b> และ <b>Mass:</b> เพลงศาสนา</li></ul>
${TRY('คีตกวีสองคนที่พัฒนา organum ที่มหาวิหาร Notre Dame คือใคร', '<b>Léonin และ Pérotin</b>')}

${H('ยุคบาโรก')}
<ul><li><b>Basso continuo:</b> เครื่องเสียงต่ำเล่นเบส คู่กับเครื่องคอร์ด (ฮาร์ปซิคอร์ด ออร์แกน ลิวต์) เล่นคอร์ดตาม figured bass</li><li><b>กำเนิดอุปรากร:</b> Monteverdi · L’Orfeo (1607) · Purcell · Dido and Aeneas · Handel · อุปรากรอิตาเลียน</li><li><b>Concerto grosso:</b> กลุ่มผู้เดี่ยว (concertino) กับวงใหญ่ (ripieno) · Corelli · Brandenburg Concertos ของ Bach</li><li><b>Solo concerto:</b> Vivaldi · The Four Seasons ใช้ ritornello</li><li><b>J.S. Bach</b> (1685–1750) · fugue · The Well-Tempered Clavier (Prelude และ Fugue ครบ 24 คีย์ 2 เล่ม) · Passion · cantata</li><li><b>G.F. Handel</b> (1685–1759) · ออราทอริโอ Messiah · Water Music</li><li>ประเภทอื่น: suite (ชุดเพลงเต้นรำ) · trio sonata · oratorio · cantata</li></ul>
${TIP('ปีสำคัญสองปี: 1607 อุปรากรยุคแรกที่ยังแสดงอยู่ (L’Orfeo) · 1750 Bach เสียชีวิต จบยุคบาโรก')}
${TRY('Concerto grosso ต่างจาก solo concerto อย่างไร', 'Concerto grosso มี<b>กลุ่มผู้เดี่ยวเล็ก</b> (concertino) ประชันกับวงใหญ่ ส่วน solo concerto มี<b>ผู้เดี่ยวคนเดียว</b>')}

${H('ยุคคลาสสิก')}
<ul><li><b>วง Mannheim</b> ต้นแบบวงออร์เคสตราคลาสสิก มีชื่อเรื่อง crescendo ยาว</li><li><b>Sonata form</b> เป็นโครงสร้างหลักของท่อนแรกในซิมโฟนี โซนาตา และควอเต็ต</li><li><b>ซิมโฟนี 4 ท่อน:</b> เร็ว (sonata form) · ช้า · Minuet and Trio · เร็ว (rondo หรือ sonata form)</li><li><b>Haydn</b> (1732–1809) · บิดาแห่งซิมโฟนีและสตริงควอเต็ต · London Symphonies (หมายเลข 93–104)</li><li><b>Mozart</b> (1756–1791) · อุปรากรร่วมกับ Da Ponte: Le nozze di Figaro, Don Giovanni, Così fan tutte · The Magic Flute (Singspiel) · Clarinet Concerto K. 622 · K. คือบัญชีผลงานของ Köchel</li><li><b>Beethoven</b> (1770–1827) แบ่งผลงานเป็น 3 ช่วง: ต้น (อิทธิพล Haydn และ Mozart) · กลาง (Symphony No. 3 “Eroica”, No. 5) · ปลาย (Symphony No. 9, late quartets) และเปลี่ยน Minuet เป็น Scherzo</li><li><b>Gluck</b> ปฏิรูปอุปรากรให้ดนตรีรับใช้บทละคร</li></ul>
${TRY('ผลงานใดของ Beethoven อยู่ในช่วงปลาย', '<b>Symphony No. 9</b> และ string quartets ช่วงปลาย')}

${H('ยุคโรแมนติก')}
<ul><li><b>Schubert</b> (1797–1828) · Lied กว่า 600 เพลง เช่น Erlkönig · ชุดเพลงร้อง Winterreise</li><li><b>ดนตรีพรรณนา (program music):</b> Berlioz · Symphonie fantastique (1830) ใช้ idée fixe · Liszt ริเริ่ม symphonic poem</li><li><b>Wagner</b> · music drama · leitmotif · Gesamtkunstwerk · Der Ring des Nibelungen · Tristan und Isolde (Tristan chord)</li><li><b>Verdi</b> · Rigoletto, La traviata, Aida · <b>Puccini</b> (รุ่นต่อมา) · La bohème, Tosca, Madama Butterfly</li><li><b>Absolute music:</b> Brahms ยึดรูปแบบคลาสสิก · Ein deutsches Requiem · ผลงานคลาริเน็ตช่วงปลายเขียนให้ Richard Mühlfeld</li><li><b>ชาตินิยม:</b> The Five ของรัสเซีย (Balakirev, Cui, Mussorgsky, Rimsky-Korsakov, Borodin) · Smetana และ Dvořák (เช็ก) · Grieg (นอร์เวย์) · Sibelius (ฟินแลนด์)</li><li><b>ปลายยุค:</b> Mahler · ซิมโฟนีขนาดใหญ่มาก บางบทมีนักร้อง · Tchaikovsky · บัลเลต์ Swan Lake, The Nutcracker</li></ul>
${TIP('idée fixe = Berlioz · symphonic poem = Liszt · leitmotif = Wagner')}
${TRY('คีตกวีคนใดเป็นตัวแทนของ absolute music ในยุคโรแมนติก', '<b>Johannes Brahms</b>')}

${H('ศตวรรษที่ 20–21')}
<table><tr><th>แนวทาง</th><th>คีตกวีและผลงาน</th></tr>
<tr><td>Impressionism</td><td>Debussy · Prélude à l’après-midi d’un faune (1894) · Ravel · Boléro</td></tr>
<tr><td>Expressionism · atonality · 12 เสียง</td><td>Schoenberg · Pierrot lunaire (Sprechstimme) · ลูกศิษย์ Berg และ Webern รวมเรียกว่า Second Viennese School</td></tr>
<tr><td>Primitivism · Neoclassicism</td><td>Stravinsky · The Rite of Spring (1913) · Pulcinella · Prokofiev · Classical Symphony</td></tr>
<tr><td>ดนตรีพื้นบ้านในงานสมัยใหม่</td><td>Bartók · Mikrokosmos · Concerto for Orchestra · Kodály</td></tr>
<tr><td>Chance music</td><td>John Cage · 4′33″ (1952) · prepared piano</td></tr>
<tr><td>Musique concrète · อิเล็กทรอนิกส์</td><td>Pierre Schaeffer · Stockhausen</td></tr>
<tr><td>Minimalism</td><td>Steve Reich · Philip Glass · Terry Riley · John Adams</td></tr>
<tr><td>อื่น ๆ</td><td>Messiaen · Quatuor pour la fin du temps (1941) สำหรับคลาริเน็ต ไวโอลิน เชลโล เปียโน</td></tr></table>
${TRY('ผลงานที่ใช้ Sprechstimme (ครึ่งร้องครึ่งพูด) คือผลงานใด และของใคร', '<b>Pierrot lunaire ของ Arnold Schoenberg</b>')}

${H('เครื่องดนตรีและการเรียบเรียง')}
<ul><li><b>ขนาดวง:</b> วงคลาสสิกมีเครื่องลมไม้และฮอร์นอย่างละ 2 · ยุคโรแมนติกเพิ่มทรอมโบน ทูบา และเครื่องลมไม้เป็น 3–4 ชิ้น</li><li><b>Woodwind quintet:</b> ฟลูต โอโบ คลาริเน็ต บาสซูน และฮอร์น · <b>Brass quintet:</b> ทรัมเป็ต 2 ฮอร์น ทรอมโบน ทูบา</li><li><b>เทคนิคเครื่องสาย:</b> pizzicato ดีดสาย · arco ใช้คันชัก · col legno ใช้ไม้คันชัก · sul ponticello สีใกล้หย่อง · sul tasto สีเหนือฟิงเกอร์บอร์ด · con sordino ใส่ที่ลดเสียง</li><li><b>Boehm system:</b> ระบบกลไกฟลูตของ Theobald Boehm ต่อมา Klosé และ Buffet นำมาใช้กับคลาริเน็ต</li><li><b>ช่วงเสียงคลาริเน็ต (โน้ตที่เขียน):</b> chalumeau (ต่ำสุด ถึงราว F♯4) · throat tones (G4–B♭4) · clarion (B4–C6) · altissimo (สูงกว่า C6)</li></ul>
${TRY('Woodwind quintet มีเครื่องทองเหลืองชนิดใด', '<b>ฮอร์น</b>')}
<div class="callout"><b>ไปต่อ</b> ทำชุดฝึกทั้ง 4 ชุดของบทนี้ให้ได้ 75% และทำรายการฟังของตัวเองยุคละ 3 เพลง จดสิ่งที่ได้ยินเพลงละ 2 ข้อ</div>`);
})();
