/* =========================================================
   บทเรียนละเอียดแบบทีละขั้น — ทฤษฎีดนตรี ABRSM Grade 1–3
   แต่ละขั้น: อธิบาย → ภาพโน้ต → จำง่าย → ลองคิด (กดดูเฉลย)
   ไฟล์นี้แทนที่ "สรุปบทเรียน" เดิมของบท a-g1, a-g2, a-g3 (โหลดหลัง course-abrsm14.js)
   ========================================================= */
window.LESSON_KIT = (() => {
  let n = 0;
  const S = (cap, x) => `<figure class="ex-fig"><div class="staff lesson-staff" data-n='${JSON.stringify(x).replace(/'/g, '&#39;')}'></div><figcaption>${cap}</figcaption></figure>`;
  const N = (k, dur, dots) => ({ keys: [k], dur: dur || 'q', ...(dots ? { dots } : {}) });
  const K = (k, dur) => ({ keys: [k], dur: dur || 'q', accs: [''] });          // โน้ตในกุญแจเสียง ไม่ต้องเขียนเครื่องหมายซ้ำ
  const A = (k, acc, dur) => ({ keys: [k], dur: dur || 'q', accs: [acc] });    // บังคับเครื่องหมาย เช่น 'n' = เนเชอรัล
  const R = (dur, dots) => ({ rest: true, dur: dur || 'q', ...(dots ? { dots } : {}) });
  const C = (keys, dur) => ({ keys, dur: dur || 'w' });
  const BAR = { bar: true };
  const run = (ks, dur) => ks.map((k) => N(k, dur));
  const inKey = (ks, dur) => ks.map((k) => K(k, dur));
  const start = () => { n = 0; return ''; };
  const H = (title) => `<h3 class="step-h"><span>${++n}</span>${title}</h3>`;
  const TIP = (t) => `<div class="callout good"><b>จำง่าย</b> ${t}</div>`;
  const WARN = (t) => `<div class="callout bad"><b>ระวัง</b> ${t}</div>`;
  const TRY = (q, a) => `<details class="try"><summary><b>ลองคิด</b> ${q}</summary><p>${a}</p></details>`;
  const set = (courseId, unitId, html) => {
    const c = (window.COURSES || []).find((x) => x.id === courseId), u = c && c.units.find((x) => x.id === unitId);
    if (u) u.lesson = html;
  };
  return { S, N, K, A, R, C, BAR, run, inKey, start, H, TIP, WARN, TRY, set };
})();

(() => {
  const { S, N, K, A, R, C, BAR, run, inKey, start, H, TIP, WARN, TRY, set } = window.LESSON_KIT;
  const EXAM = `<div class="callout">ข้อสอบ ABRSM Music Theory เกรด 1–5 สอบออนไลน์ โจทย์เป็นภาษาอังกฤษ ตอบโดยคลิกเลือกหรือพิมพ์ คะแนนเต็ม 75 ผ่านที่ 50 · Merit 60 · Distinction 65 ตรวจรายละเอียดล่าสุดที่เว็บไซต์ ABRSM ก่อนสมัครสอบ</div>`;

  /* ================================ GRADE 1 ================================ */
  set('abrsm14', 'a-g1', `${start()}${EXAM}
<p>บทนี้สอนทุกเรื่องที่ Grade 1 ถาม เรียงจากง่ายไปยาก อ่านทีละขั้น ทำ “ลองคิด” ท้ายขั้นให้ได้ก่อนไปขั้นถัดไป แล้วค่อยทำชุดฝึก</p>

${H('ค่าโน้ต: ชื่อแบบอังกฤษที่ข้อสอบใช้')}
<p>รูปร่างของโน้ตบอกว่าเสียงยาวกี่จังหวะ ข้อสอบ ABRSM ใช้ชื่อแบบอังกฤษ (UK) ต้องจำชื่อเหล่านี้ให้ได้ก่อน</p>
<table><tr><th>ชื่อ UK</th><th>ชื่อไทย</th><th>ยาวกี่ crotchet</th></tr>
<tr><td>semibreve</td><td>ตัวกลม</td><td>4</td></tr><tr><td>minim</td><td>ตัวขาว</td><td>2</td></tr>
<tr><td>crotchet</td><td>ตัวดำ</td><td>1</td></tr><tr><td>quaver</td><td>เขบ็ต 1 ชั้น</td><td>½</td></tr><tr><td>semiquaver</td><td>เขบ็ต 2 ชั้น</td><td>¼</td></tr></table>
${S('semibreve · minim · crotchet · quaver · semiquaver', { clef: 'treble', notes: [N('B4', 'w'), N('B4', 'h'), N('B4', 'q'), N('B4', '8'), N('B4', '16')] })}
<p>แต่ละขั้นยาวเป็นครึ่งหนึ่งของขั้นก่อนหน้า: semibreve 1 ตัว = minim 2 ตัว = crotchet 4 ตัว = quaver 8 ตัว = semiquaver 16 ตัว</p>
${S('รูปแบบในหนึ่งจังหวะ: quaver 2 ตัว · semiquaver 4 ตัว · quaver + semiquaver 2 ตัว · semiquaver 2 ตัว + quaver', { clef: 'treble', time: '4/4', beam: true, notes: [...run(['B4', 'B4'], '8'), ...run(['B4', 'B4', 'B4', 'B4'], '16'), N('B4', '8'), N('B4', '16'), N('B4', '16'), N('B4', '16'), N('B4', '16'), N('B4', '8')] })}
${S('ทั้งสี่ห้องนี้ยาวเท่ากัน คือ 4 crotchet', { clef: 'treble', time: '4/4', beam: true, notes: [N('B4', 'w'), BAR, N('B4', 'h'), N('B4', 'h'), BAR, ...run(['B4', 'B4', 'B4', 'B4']), BAR, ...run(['B4', 'B4', 'B4', 'B4', 'B4', 'B4', 'B4', 'B4'], '8')] })}
${TIP('หัวกลวงไม่มีก้าน = ยาวที่สุด · เพิ่มก้าน เพิ่มสีดำ เพิ่มหาง = สั้นลงทีละครึ่ง')}
${TRY('minim 1 ตัว ยาวเท่ากับ quaver กี่ตัว', 'minim = 2 crotchet และ crotchet 1 ตัว = quaver 2 ตัว ดังนั้น minim = 2 × 2 = <b>4 quavers</b>')}

${H('ตัวหยุด (rests)')}
<p>ตัวหยุดคือความเงียบที่มีความยาว ตัวหยุดแต่ละแบบยาวเท่ากับโน้ตชื่อเดียวกัน ระหว่างเงียบยังต้องนับจังหวะต่อไป</p>
${S('semibreve rest · minim rest · crotchet rest · quaver rest · semiquaver rest', { clef: 'treble', notes: [R('w'), R('h'), R('q'), R('8'), R('16')] })}
${TIP('semibreve rest <b>ห้อย</b>ใต้เส้นที่ 4 · minim rest <b>วาง</b>บนเส้นที่ 3 · สองตัวนี้หน้าตาเหมือนกัน ต่างกันที่ตำแหน่ง')}
${WARN('ถ้าเงียบทั้งห้อง ให้ใช้ semibreve rest เสมอ แม้ห้องนั้นจะยาวแค่ 2 หรือ 3 จังหวะ')}
${TRY('ห้อง 3/4 ที่เงียบทั้งห้อง ใช้ตัวหยุดอะไร', 'ใช้ <b>semibreve rest</b> ตัวเดียว ไม่ใช้ dotted minim rest เพราะกฎคือเงียบทั้งห้องใช้ semibreve rest')}

${H('จุด (dot) และเส้นโยงเสียง (tie)')}
<p><b>จุด</b>ที่อยู่ข้างหลังหัวโน้ต เพิ่มค่าอีกครึ่งหนึ่งของโน้ตตัวนั้น</p>
<ul><li>dotted minim = 2 + 1 = <b>3</b> crotchet</li><li>dotted crotchet = 1 + ½ = <b>1½</b> crotchet</li></ul>
${S('dotted minim (3 จังหวะ) · dotted crotchet ตามด้วย quaver (รวม 2 จังหวะ)', { clef: 'treble', notes: [N('B4', 'h', 1), BAR, N('B4', 'q', 1), N('B4', '8')] })}
<p><b>Tie</b> คือเส้นโค้งเชื่อมโน้ต<b>ระดับเสียงเดียวกัน</b>สองตัว ให้เล่นตัวแรกแล้วลากเสียงต่อจนครบค่าของตัวที่สอง ไม่เล่นซ้ำ</p>
${S('minim โยงกับ crotchet = เสียงเดียวยาว 3 จังหวะ', { clef: 'treble', notes: [N('A4', 'h'), N('A4', 'q')], ties: [[0, 1]] })}
${WARN('เส้นโค้งที่เชื่อมโน้ต<b>ต่างระดับเสียง</b>คือ slur แปลว่าเล่นต่อเนื่อง ไม่ได้รวมค่าโน้ต')}
${TRY('dotted crotchet ต้องตามด้วยโน้ตอะไร จึงจะครบ 2 crotchet พอดี', 'dotted crotchet ยาว 1½ ขาดอีก ½ จึงต้องตามด้วย <b>quaver</b> 1 ตัว')}

${H('อัตราจังหวะ (time signature) และห้องเพลง')}
<p>ตัวเลขสองตัวที่ต้นเพลงคืออัตราจังหวะ <b>ตัวบน</b>บอกว่าห้องหนึ่งมีกี่จังหวะ <b>ตัวล่าง</b>บอกว่านับโน้ตชนิดใดเป็น 1 จังหวะ (4 = crotchet)</p>
<table><tr><th>อัตราจังหวะ</th><th>ความหมาย</th><th>นับ</th></tr>
<tr><td>2/4</td><td>ห้องละ 2 crotchet</td><td>1 2 | 1 2</td></tr><tr><td>3/4</td><td>ห้องละ 3 crotchet</td><td>1 2 3 | 1 2 3</td></tr><tr><td>4/4</td><td>ห้องละ 4 crotchet</td><td>1 2 3 4 | 1 2 3 4</td></tr></table>
<p>เส้นตั้งที่แบ่งห้องเรียกว่า bar-line ท้ายเพลงใช้ double bar-line (เส้นบางคู่เส้นหนา)</p>
${S('3/4: ทุกห้องรวมได้ 3 crotchet', { clef: 'treble', time: '3/4', beam: true, notes: [N('G4', 'h'), N('A4', 'q'), BAR, N('B4', 'q'), N('A4', '8'), N('G4', '8'), N('A4', 'q'), BAR, N('G4', 'h', 1)] })}
<p><b>วิธีหาอัตราจังหวะของห้องที่ไม่ได้บอก:</b> บวกค่าโน้ตทั้งห้องเป็น crotchet ได้เท่าไร ตัวบนคือเลขนั้น</p>
${TRY('ห้องหนึ่งมี minim 1 ตัว และ quaver 2 ตัว เป็นอัตราจังหวะอะไร', 'minim = 2 และ quaver 2 ตัว = 1 รวมได้ 3 crotchet จึงเป็น <b>3/4</b>')}

${H('การรวมกลุ่ม quaver ด้วยคาน (beam)')}
<p>quaver ที่อยู่ติดกันจะโยงคานเข้าด้วยกันเพื่อให้เห็นจังหวะชัด ใน Grade 1 ใช้หลักนี้</p>
<ul><li>2/4 และ 3/4: โยงคานทีละ 1 จังหวะ (2 ตัว) หรือทั้งห้องก็ได้</li><li>4/4: โยงได้ครั้งละ 2 จังหวะ (4 ตัว) แต่<b>ห้ามโยงข้ามกลางห้อง</b>ระหว่างจังหวะที่ 2 กับ 3</li></ul>
${S('4/4: quaver 8 ตัว โยงคานเป็น 4 + 4', { clef: 'treble', time: '4/4', beam: true, notes: run(['G4', 'A4', 'B4', 'C5', 'D5', 'C5', 'B4', 'A4'], '8') })}
${TRY('ใน 4/4 มี quaver 8 ตัวเต็มห้อง โยงคานรวมเป็นกลุ่มเดียว 8 ตัวได้ไหม', 'ไม่ได้ ต้องแบ่งเป็น <b>4 + 4</b> เพื่อให้เห็นกลางห้อง')}

${H('อ่านโน้ตกุญแจซอล (treble clef)')}
<p>กุญแจซอลม้วนรอบ<b>เส้นที่ 2</b> เส้นนั้นคือโน้ต G จากนั้นนับขึ้นลงทีละขั้น เส้น ช่อง เส้น ช่อง ตามลำดับตัวอักษร A B C D E F G</p>
${S('โน้ตบนเส้น: E G B D F', { clef: 'treble', notes: run(['E4', 'G4', 'B4', 'D5', 'F5'], 'w') })}
${S('โน้ตในช่อง: F A C E', { clef: 'treble', notes: run(['F4', 'A4', 'C5', 'E5'], 'w') })}
<p>โน้ตที่ต่ำหรือสูงเกินบรรทัดเขียนบน<b>เส้นน้อย (ledger line)</b> Grade 1 ใช้ไม่เกิน 1 เส้น ตัวที่ต้องรู้คือ <b>middle C</b> บนเส้นน้อยใต้บรรทัด</p>
${S('middle C · D · E  และ  G · A บนเส้นน้อยเหนือบรรทัด', { clef: 'treble', notes: run(['C4', 'D4', 'E4', 'G5', 'A5'], 'w') })}
${TIP('ช่องสะกดเป็นคำว่า FACE · จำหลักยึดไว้ 2 จุด คือ G เส้นที่ 2 และ C ช่องที่ 3 แล้วนับจากจุดที่ใกล้ที่สุด')}
${TRY('โน้ตบนเส้นที่ 4 ของกุญแจซอลคือโน้ตอะไร', 'ไล่เส้น E G B <b>D</b> F เส้นที่ 4 คือ <b>D</b>')}

${H('อ่านโน้ตกุญแจฟา (bass clef)')}
<p>จุดสองจุดของกุญแจฟาคร่อม<b>เส้นที่ 4</b> เส้นนั้นคือโน้ต F ที่อยู่ใต้ middle C</p>
${S('โน้ตบนเส้น: G B D F A', { clef: 'bass', notes: run(['G2', 'B2', 'D3', 'F3', 'A3'], 'w') })}
${S('โน้ตในช่อง: A C E G  และ middle C บนเส้นน้อยเหนือบรรทัด', { clef: 'bass', notes: run(['A2', 'C3', 'E3', 'G3', 'C4'], 'w') })}
${WARN('ตำแหน่งเดียวกันในสองกุญแจชื่อไม่เหมือนกัน เช่น เส้นที่ 2 ของกุญแจซอลคือ G แต่ของกุญแจฟาคือ B ดูกุญแจก่อนอ่านทุกครั้ง')}
${TRY('middle C ในกุญแจฟาเขียนไว้ที่ไหน', 'บน<b>เส้นน้อยเส้นแรกเหนือบรรทัด</b> เป็นโน้ตตัวเดียวกับ middle C ใต้บรรทัดกุญแจซอล')}

${H('ชาร์ป แฟลต เนเชอรัล และ tone กับ semitone')}
<p><b>Semitone</b> (ครึ่งเสียง) คือระยะที่ใกล้ที่สุดระหว่างสองคีย์ที่ติดกันบนเปียโน <b>Tone</b> (เต็มเสียง) คือสอง semitone</p>
<ul><li><b>♯ sharp</b> ยกขึ้น 1 semitone</li><li><b>♭ flat</b> ลดลง 1 semitone</li><li><b>♮ natural</b> ยกเลิกชาร์ปหรือแฟลต</li></ul>
${S('F · F♯ · B · B♭ · B♮', { clef: 'treble', notes: [N('F4', 'h'), N('F#4', 'h'), BAR, N('B4', 'h'), N('Bb4', 'q'), A('B4', 'n', 'q')] })}
<p>บนคีย์ขาว มีสองคู่ที่ห่างกันแค่ semitone เพราะไม่มีคีย์ดำคั่น คือ <b>E–F</b> และ <b>B–C</b> คู่อื่นห่างกัน tone</p>
${WARN('เครื่องหมายที่เขียนหน้าโน้ตมีผลกับโน้ตตำแหน่งเดียวกันไปจนจบห้อง พอขึ้นห้องใหม่ก็หมดผล')}
${TRY('จาก A ขึ้นไป B ห่างกันเท่าไร แล้วจาก B ขึ้นไป C ล่ะ', 'A–B มีคีย์ดำคั่น จึงเป็น <b>tone</b> ส่วน B–C ไม่มีคีย์ดำคั่น จึงเป็น <b>semitone</b>')}

${H('บันไดเสียงเมเจอร์ และกุญแจเสียง C, G, D, F major')}
<p>บันไดเสียงเมเจอร์ทุกคีย์ใช้สูตรระยะห่างเดียวกัน คือ <b>T T S T T T S</b> (T = tone, S = semitone) semitone จึงอยู่ระหว่างขั้นที่ 3–4 และ 7–8 เสมอ</p>
${S('C major: ไม่มีชาร์ปหรือแฟลต semitone อยู่ที่ E–F และ B–C', { clef: 'treble', notes: run(['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5']) })}
<p>เมื่อเริ่มจากโน้ตอื่น ต้องเติมชาร์ปหรือแฟลตเพื่อให้ระยะตรงสูตร เครื่องหมายเหล่านี้เขียนรวมไว้ต้นบรรทัด เรียกว่า <b>key signature</b></p>
${S('G major: 1 ชาร์ป (F♯)', { clef: 'treble', key: 'G', notes: inKey(['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F#5', 'G5']) })}
${S('D major: 2 ชาร์ป (F♯ C♯)', { clef: 'treble', key: 'D', notes: inKey(['D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'C#5', 'D5']) })}
${S('F major: 1 แฟลต (B♭)', { clef: 'treble', key: 'F', notes: inKey(['F4', 'G4', 'A4', 'Bb4', 'C5', 'D5', 'E5', 'F5']) })}
<table><tr><th>Key</th><th>Key signature</th></tr><tr><td>C major</td><td>ไม่มี</td></tr><tr><td>G major</td><td>F♯</td></tr><tr><td>D major</td><td>F♯ C♯</td></tr><tr><td>F major</td><td>B♭</td></tr></table>
${TIP('ชาร์ปตัวแรกคือ F♯ เสมอ ตัวที่สองคือ C♯ · แฟลตตัวแรกคือ B♭ เสมอ')}
${TRY('ทำไม G major ต้องใช้ F♯ ไม่ใช้ F ธรรมดา', 'สูตรกำหนดให้ขั้นที่ 6–7 ห่าง tone และ 7–8 ห่าง semitone ถ้าใช้ F ธรรมดา E–F จะเป็น semitone และ F–G เป็น tone ซึ่งสลับกับสูตร จึงต้องยก F เป็น <b>F♯</b>')}

${H('ขั้นของบันไดเสียง (degrees) และขั้นคู่ (intervals)')}
<p>โน้ตแต่ละตัวในบันไดเสียงมีเลขขั้น 1 ถึง 8 ขั้นที่ 1 เรียกว่า <b>tonic</b> เป็นชื่อของคีย์</p>
<p><b>Interval</b> คือระยะระหว่างโน้ตสองตัว Grade 1 ถามเฉพาะ “ตัวเลข” วิธีนับคือ<b>นับโน้ตตัวล่างเป็น 1</b> แล้วนับทุกเส้นและช่องขึ้นไปถึงโน้ตตัวบน</p>
${S('จาก C: 2nd · 3rd · 4th · 5th · 6th · 7th · 8ve (octave)', { clef: 'treble', notes: [C(['C4', 'D4']), C(['C4', 'E4']), C(['C4', 'F4']), C(['C4', 'G4']), C(['C4', 'A4']), C(['C4', 'B4']), C(['C4', 'C5'])] })}
${TIP('เส้นถึงเส้นที่ติดกัน หรือช่องถึงช่องที่ติดกัน = 3rd เสมอ')}
${TRY('ใน G major โน้ต D เป็นขั้นที่เท่าไร และ G ขึ้นไป D เป็น interval อะไร', 'นับ G(1) A(2) B(3) C(4) D(5) จึงเป็น<b>ขั้นที่ 5</b> และ interval คือ <b>5th</b>')}

${H('ทรัยแอดโทนิก (tonic triad)')}
<p>Tonic triad คือคอร์ดสามเสียงที่สร้างจากขั้นที่ <b>1, 3 และ 5</b> ของบันไดเสียง บนบรรทัดจะเรียงเป็นเส้น–เส้น–เส้น หรือช่อง–ช่อง–ช่อง</p>
${S('Tonic triad ของ C · G · D · F major', { clef: 'treble', notes: [C(['C4', 'E4', 'G4'], 'h'), C(['G4', 'B4', 'D5'], 'h'), C(['D4', 'F#4', 'A4'], 'h'), C(['F4', 'A4', 'C5'], 'h')] })}
${WARN('tonic triad ของ D major ต้องมี F♯ ถ้าโจทย์ไม่มี key signature ต้องเขียนชาร์ปหน้าโน้ตเอง')}
${TRY('tonic triad ของ F major ประกอบด้วยโน้ตอะไร', 'ขั้นที่ 1, 3, 5 ของ F major คือ <b>F A C</b>')}

${H('ศัพท์และเครื่องหมายของ Grade 1')}
<p>ข้อสอบถามความหมายของศัพท์อิตาเลียนเป็นภาษาอังกฤษ ท่องเป็นกลุ่มตามความหมายจะจำได้นานกว่า</p>
<table><tr><th>กลุ่ม</th><th>ศัพท์</th><th>ความหมาย</th></tr>
<tr><td rowspan="5">ความเร็ว</td><td>adagio · lento</td><td>slow ช้า</td></tr><tr><td>andante</td><td>at a walking pace ความเร็วเดิน</td></tr><tr><td>moderato</td><td>moderately ปานกลาง</td></tr><tr><td>allegretto</td><td>fairly quick ค่อนข้างเร็ว</td></tr><tr><td>allegro</td><td>quick เร็ว</td></tr>
<tr><td rowspan="3">เปลี่ยนความเร็ว</td><td>accelerando (accel.)</td><td>gradually getting quicker</td></tr><tr><td>rallentando (rall.) · ritardando (rit.)</td><td>gradually getting slower</td></tr><tr><td>a tempo</td><td>in time กลับความเร็วเดิม</td></tr>
<tr><td rowspan="3">ความดัง</td><td>pp · p · mp</td><td>very quiet · quiet · moderately quiet</td></tr><tr><td>mf · f · ff</td><td>moderately loud · loud · very loud</td></tr><tr><td>crescendo · diminuendo</td><td>gradually louder · gradually quieter</td></tr>
<tr><td rowspan="2">การบรรเลง</td><td>legato</td><td>smoothly ต่อเนื่อง</td></tr><tr><td>staccato</td><td>detached สั้น ขาดจากกัน</td></tr>
<tr><td rowspan="2">การย้อน</td><td>da capo (D.C.) · dal segno (D.S.)</td><td>repeat from the beginning · from the sign</td></tr><tr><td>fine</td><td>the end</td></tr></table>
<p>เครื่องหมายที่ต้องรู้: tie, slur, จุด staccato, accent ( &gt; ), pause หรือ fermata, เครื่องหมายซ้ำ, และเส้น cresc. กับ dim.</p>
${TRY('rall. กับ a tempo มักมาคู่กัน หมายความว่าอย่างไร', 'rall. ให้ค่อย ๆ ช้าลง แล้ว a tempo สั่งให้<b>กลับไปความเร็วเดิม</b>')}
<div class="callout"><b>ไปต่อ</b> ทำชุด Name the notes ก่อน ตามด้วย Note values, Keys และ Italian terms เมื่อได้ 80% ทุกชุดแล้วค่อยทำ Grade 1 mini test</div>`);

  /* ================================ GRADE 2 ================================ */
  set('abrsm14', 'a-g2', `${start()}
<p>Grade 2 ต่อยอดจาก Grade 1 ทุกเรื่อง สิ่งใหม่คือ triplet, อัตราจังหวะที่นับ minim และ quaver, เส้นน้อย 2 เส้น, คีย์เมเจอร์เพิ่ม 3 คีย์ และ<b>คีย์ไมเนอร์</b>เป็นครั้งแรก (เฉพาะแบบ harmonic)</p>

${H('ทบทวน semiquaver และ dotted quaver')}
<p>Semiquaver เรียนมาแล้วใน Grade 1 ขั้นนี้ทบทวนและเพิ่มรูปแบบ dotted quaver ตามด้วย semiquaver ซึ่งพบบ่อยใน Grade 2 · <b>Semiquaver</b> (เขบ็ต 2 ชั้น) ยาว ¼ ของ crotchet จึงต้องใช้ 4 ตัวจึงจะเท่ากับ 1 crotchet มักโยงคานสองชั้นเป็นกลุ่มละ 1 จังหวะ</p>
${S('crotchet 1 ตัว = quaver 2 ตัว = semiquaver 4 ตัว', { clef: 'treble', time: '3/4', beam: true, notes: [N('B4', 'q'), ...run(['B4', 'B4'], '8'), ...run(['B4', 'B4', 'B4', 'B4'], '16')] })}
<p>รูปแบบที่พบบ่อยในหนึ่งจังหวะ: quaver + semiquaver 2 ตัว และ semiquaver 2 ตัว + quaver</p>
${S('quaver + 2 semiquavers · 2 semiquavers + quaver · dotted quaver + semiquaver', { clef: 'treble', time: '3/4', beam: true, notes: [N('B4', '8'), N('B4', '16'), N('B4', '16'), N('B4', '16'), N('B4', '16'), N('B4', '8'), N('B4', '8', 1), N('B4', '16')] })}
${TRY('dotted quaver ยาวเท่ากับ semiquaver กี่ตัว', 'quaver = 2 semiquavers จุดเพิ่มอีกครึ่งหนึ่งคือ 1 รวมเป็น <b>3 semiquavers</b> จึงต้องตามด้วย semiquaver อีก 1 ตัวให้ครบ 1 จังหวะ')}

${H('อัตราจังหวะใหม่: 2/2, 3/2, 4/2 และ 3/8')}
<p>ตัวเลขล่างบอกชนิดโน้ตที่นับเป็น 1 จังหวะ: <b>2 = minim</b> · 4 = crotchet · <b>8 = quaver</b></p>
<table><tr><th>อัตราจังหวะ</th><th>ห้องหนึ่งมี</th></tr><tr><td>2/2</td><td>2 minim beats</td></tr><tr><td>3/2</td><td>3 minim beats</td></tr><tr><td>4/2</td><td>4 minim beats</td></tr><tr><td>3/8</td><td>3 quaver beats</td></tr></table>
${S('3/8: ห้องละ 3 quaver', { clef: 'treble', time: '3/8', beam: true, notes: [...run(['G4', 'A4', 'B4'], '8'), BAR, N('C5', 'q'), N('B4', '8'), BAR, N('A4', 'q', 1)] })}
${WARN('2/2 กับ 4/4 มีค่าโน้ตรวมเท่ากัน แต่ 2/2 นับ 2 จังหวะ (minim) ส่วน 4/4 นับ 4 จังหวะ (crotchet)')}
${TRY('ห้องหนึ่งมี minim 3 ตัว เป็นอัตราจังหวะอะไร', 'มี 3 จังหวะ จังหวะละ minim จึงเป็น <b>3/2</b>')}

${H('โน้ตสามพยางค์ (triplet)')}
<p><b>Triplet</b> คือการเล่นโน้ต 3 ตัวในเวลาของโน้ตชนิดเดียวกัน 2 ตัว เขียนเลข 3 กำกับ</p>
${S('quaver triplet 1 กลุ่ม ยาวเท่ากับ crotchet 1 ตัว', { clef: 'treble', time: '2/4', beam: true, notes: [...run(['G4', 'A4', 'B4'], '8'), N('C5', 'q')], tuplets: [{ start: 0, count: 3 }] })}
<table><tr><th>Triplet ของ</th><th>ยาวรวมเท่ากับ</th></tr><tr><td>quavers</td><td>crotchet 1 ตัว</td></tr><tr><td>crotchets</td><td>minim 1 ตัว</td></tr><tr><td>semiquavers</td><td>quaver 1 ตัว</td></tr></table>
${TIP('triplet ไม่ได้เพิ่มเวลา แค่แบ่งเวลาเดิมออกเป็น 3 ส่วนเท่ากัน')}
${TRY('crotchet triplet (crotchet 3 ตัวมีเลข 3) ยาวรวมเท่าไร', 'crotchet ปกติ 2 ตัว = minim ดังนั้น crotchet triplet ยาวเท่ากับ <b>minim 1 ตัว</b>')}

${H('เส้นน้อย 2 เส้น')}
<p>Grade 2 ใช้เส้นน้อยได้ถึง 2 เส้น ทั้งเหนือและใต้บรรทัด วิธีอ่านคือนับต่อจากเส้นหรือช่องสุดท้ายของบรรทัดทีละขั้น</p>
${S('กุญแจซอล: A B C เหนือบรรทัด และ B A ใต้บรรทัด', { clef: 'treble', notes: run(['A5', 'B5', 'C6', 'B3', 'A3'], 'w') })}
${S('กุญแจฟา: C D E เหนือบรรทัด และ D C ใต้บรรทัด', { clef: 'bass', notes: run(['C4', 'D4', 'E4', 'D2', 'C2'], 'w') })}
${TRY('ในกุญแจซอล โน้ตบนเส้นน้อยเส้นที่ 2 เหนือบรรทัดคือโน้ตอะไร', 'เส้นที่ 5 คือ F ถัดไป G (เหนือเส้น) A (เส้นน้อย 1) B แล้ว <b>C</b> (เส้นน้อย 2)')}

${H('คีย์เมเจอร์ใหม่: A, B♭ และ E♭ major')}
<table><tr><th>Key</th><th>Key signature</th></tr><tr><td>A major</td><td>F♯ C♯ G♯ (3 ชาร์ป)</td></tr><tr><td>B♭ major</td><td>B♭ E♭ (2 แฟลต)</td></tr><tr><td>E♭ major</td><td>B♭ E♭ A♭ (3 แฟลต)</td></tr></table>
${S('A major', { clef: 'treble', key: 'A', notes: inKey(['A4', 'B4', 'C#5', 'D5', 'E5', 'F#5', 'G#5', 'A5']) })}
${S('E♭ major', { clef: 'treble', key: 'Eb', notes: inKey(['Eb4', 'F4', 'G4', 'Ab4', 'Bb4', 'C5', 'D5', 'Eb5']) })}
${TIP('ลำดับชาร์ป: F C G · ลำดับแฟลต: B E A · คีย์แฟลตที่มี 2 ตัวขึ้นไป แฟลตตัว<b>รองสุดท้าย</b>คือชื่อคีย์')}
${TRY('key signature มีแฟลต 2 ตัว เป็นคีย์เมเจอร์อะไร', 'แฟลต 2 ตัวคือ B♭ E♭ ตัวรองสุดท้ายคือ B♭ จึงเป็น <b>B♭ major</b>')}

${H('คีย์ไมเนอร์: relative minor')}
<p>คีย์เมเจอร์ทุกคีย์มีคีย์ไมเนอร์ที่ใช้ key signature เดียวกัน เรียกว่า <b>relative minor</b> เริ่มที่<b>ขั้นที่ 6</b>ของบันไดเสียงเมเจอร์ หรือนับลงจากโทนิก 3 semitone</p>
<table><tr><th>Major</th><th>Relative minor</th><th>Key signature</th></tr><tr><td>C major</td><td>A minor</td><td>ไม่มี</td></tr><tr><td>G major</td><td>E minor</td><td>F♯</td></tr><tr><td>F major</td><td>D minor</td><td>B♭</td></tr></table>
${S('A natural minor: ใช้โน้ตชุดเดียวกับ C major แต่เริ่มที่ A', { clef: 'treble', notes: run(['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5', 'A5']) })}
${TRY('relative minor ของ F major คือคีย์อะไร', 'ขั้นที่ 6 ของ F major (F G A B♭ C <b>D</b>) คือ D จึงเป็น <b>D minor</b> ใช้ B♭ เหมือนกัน')}

${H('ไมเนอร์แบบ harmonic')}
<p>ในเพลงจริง บันไดเสียงไมเนอร์มักถูกปรับขั้นที่ 7 ให้สูงขึ้น เพื่อให้มีแรงดึงเข้าหาโทนิก ข้อสอบ Grade 2 ให้เลือกใช้แบบใดแบบหนึ่ง</p>
<p><b>Harmonic minor:</b> ยก<b>ขั้นที่ 7</b> ขึ้น 1 semitone ทั้งขาขึ้นและขาลง เครื่องหมายนี้เขียนหน้าโน้ต ไม่อยู่ใน key signature</p>
${S('A harmonic minor: ยก G เป็น G♯', { clef: 'treble', notes: [...run(['A4', 'B4', 'C5', 'D5', 'E5', 'F5']), N('G#5'), N('A5')] })}
<p class="small muted">Melodic minor เริ่มเรียนใน Grade 3 ตามหลักสูตร ABRSM ตั้งแต่ปี 2020</p>
<table><tr><th>Key</th><th>Key signature</th><th>ขั้นที่ 7 ที่ยก (harmonic)</th></tr><tr><td>A minor</td><td>ไม่มี</td><td>G♯</td></tr><tr><td>E minor</td><td>F♯</td><td>D♯</td></tr><tr><td>D minor</td><td>B♭</td><td>C♯</td></tr></table>
${TIP('Harmonic minor = ยกขั้นที่ 7 ขึ้น 1 semitone ทั้งขาขึ้นและขาลง')}
${TRY('E harmonic minor มีโน้ตอะไรบ้าง', 'key signature มี F♯ และยกขั้นที่ 7 (D) เป็น D♯: <b>E F♯ G A B C D♯ E</b>')}

${H('ขั้นคู่และทรัยแอดโทนิกในคีย์ใหม่')}
<p>วิธีนับ interval เหมือน Grade 1 คือนับโน้ตตัวล่างเป็น 1 ใช้ได้ทั้งคีย์เมเจอร์และไมเนอร์</p>
<p>Tonic triad ของคีย์ไมเนอร์ก็ใช้ขั้นที่ 1, 3, 5 ของบันไดเสียงไมเนอร์นั้น</p>
${S('Tonic triad: A major · A minor · E minor · D minor', { clef: 'treble', notes: [C(['A4', 'C#5', 'E5'], 'h'), C(['A4', 'C5', 'E5'], 'h'), C(['E4', 'G4', 'B4'], 'h'), C(['D4', 'F4', 'A4'], 'h')] })}
${WARN('A major กับ A minor ต่างกันที่โน้ตตัวกลาง: C♯ กับ C ดูโน้ตตัวกลางให้ดีก่อนตอบว่าเป็น major หรือ minor')}
${TRY('ทรัยแอด D – F – A เป็น tonic triad ของคีย์อะไร', 'โทนิกคือ D และตัวกลางเป็น F ธรรมดา ซึ่งตรงกับบันไดเสียง D minor จึงเป็น <b>D minor</b> (ถ้าเป็น D major ตัวกลางต้องเป็น F♯)')}

${H('ศัพท์ที่ควรรู้เพิ่มใน Grade 2')}
<table><tr><th>ศัพท์</th><th>ความหมาย</th></tr>
<tr><td>largo · grave</td><td>slow, stately · very slow, solemn</td></tr><tr><td>larghetto</td><td>rather slow</td></tr><tr><td>vivace · vivo</td><td>lively, quick</td></tr><tr><td>presto</td><td>fast (faster than allegro)</td></tr>
<tr><td>molto · poco</td><td>very, much · a little</td></tr><tr><td>più · meno</td><td>more · less</td></tr><tr><td>non troppo</td><td>not too much</td></tr><tr><td>con · senza</td><td>with · without</td></tr>
<tr><td>dolce</td><td>sweet, soft</td></tr><tr><td>espressivo</td><td>expressive</td></tr><tr><td>grazioso</td><td>graceful</td></tr><tr><td>fp (fortepiano)</td><td>loud, then immediately soft</td></tr><tr><td>sf, sfz (sforzando)</td><td>forced, accented</td></tr></table>
${TIP('คำขยายใช้ประกอบคำอื่น เช่น molto allegro = เร็วมาก · poco rit. = ช้าลงเล็กน้อย · allegro non troppo = เร็วแต่ไม่มากเกินไป')}
${TRY('più mosso กับ meno mosso ต่างกันอย่างไร (mosso = movement)', 'più = more จึงแปลว่า<b>เร็วขึ้น</b> ส่วน meno = less จึงแปลว่า<b>ช้าลง</b>')}
<div class="callout"><b>ไปต่อ</b> ทำชุดฝึกของ Grade 2 ทั้ง 4 ชุดให้ได้ 80% แล้วทำ Grade 2 mini test</div>`);

  /* ================================ GRADE 3 ================================ */
  set('abrsm14', 'a-g3', `${start()}
<p>Grade 3 มีเรื่องใหญ่ 3 เรื่อง คือ <b>compound time</b>, คีย์ถึง 4 ชาร์ป 4 แฟลต และ<b>ชนิดของขั้นคู่</b> (major, minor, perfect)</p>

${H('demisemiquaver')}
<p><b>Demisemiquaver</b> (เขบ็ต 3 ชั้น) ยาวครึ่งหนึ่งของ semiquaver ต้องใช้ 8 ตัวจึงเท่ากับ 1 crotchet</p>
<table><tr><th>โน้ต</th><th>กี่ตัวต่อ 1 crotchet</th></tr><tr><td>quaver</td><td>2</td></tr><tr><td>semiquaver</td><td>4</td></tr><tr><td>demisemiquaver</td><td>8</td></tr></table>
${S('quaver 2 ตัว · semiquaver 4 ตัว · demisemiquaver 8 ตัว แต่ละกลุ่มยาว 1 crotchet', { clef: 'treble', beam: true, notes: [...run(['B4', 'B4'], '8'), ...run(['B4', 'B4', 'B4', 'B4'], '16'), ...run(['B4', 'B4', 'B4', 'B4', 'B4', 'B4', 'B4', 'B4'], '32')] })}
${TRY('quaver 1 ตัว เท่ากับ demisemiquaver กี่ตัว', 'quaver = 2 semiquavers และ semiquaver = 2 demisemiquavers ดังนั้น quaver = <b>4 demisemiquavers</b>')}

${H('Simple time กับ compound time')}
<p>อัตราจังหวะแบ่งเป็นสองแบบตามวิธีแบ่งย่อยของจังหวะหลัก</p>
<ul><li><b>Simple time:</b> จังหวะหลักเป็นโน้ตธรรมดา แบ่งย่อยเป็น <b>2</b> เช่น 2/4, 3/4, 4/4</li><li><b>Compound time:</b> จังหวะหลักเป็น<b>โน้ตประจุด</b> แบ่งย่อยเป็น <b>3</b> เช่น 6/8, 9/8, 12/8</li></ul>
<table><tr><th>อัตราจังหวะ</th><th>จังหวะหลัก</th><th>ชื่อเรียก</th></tr><tr><td>6/8</td><td>2 dotted crotchets</td><td>compound duple</td></tr><tr><td>9/8</td><td>3 dotted crotchets</td><td>compound triple</td></tr><tr><td>12/8</td><td>4 dotted crotchets</td><td>compound quadruple</td></tr></table>
${S('6/8: quaver 6 ตัว จับกลุ่ม 3 + 3 นับ 2 จังหวะ', { clef: 'treble', time: '6/8', beam: true, groups: ['3/8'], notes: [...run(['G4', 'A4', 'B4', 'C5', 'B4', 'A4'], '8'), BAR, N('G4', 'q', 1), N('B4', 'q', 1)] })}
${S('3/4: quaver 6 ตัวเท่ากัน แต่จับกลุ่ม 2 + 2 + 2 นับ 3 จังหวะ', { clef: 'treble', time: '3/4', beam: true, notes: [...run(['G4', 'A4', 'B4', 'C5', 'B4', 'A4'], '8'), BAR, N('G4', 'q'), N('B4', 'q'), N('D5', 'q')] })}
${TIP('ตัวบนเป็น 6, 9, 12 = compound · เอาตัวบนหาร 3 ได้จำนวนจังหวะหลัก (6÷3 = 2, 9÷3 = 3, 12÷3 = 4)')}
${WARN('6/8 ไม่ได้นับ 6 จังหวะ ให้นับ 2 จังหวะใหญ่ จังหวะละ 3 quaver')}
${TRY('ห้องหนึ่งมี dotted crotchet 3 ตัว เป็นอัตราจังหวะอะไร', 'dotted crotchet 1 ตัว = quaver 3 ตัว รวม 9 quaver แบ่งเป็น 3 จังหวะ จึงเป็น <b>9/8</b>')}

${H('การจัดกลุ่มโน้ตและตัวหยุดใน compound time')}
<p>ใน compound time ต้องโยงคานให้เห็นจังหวะหลักทีละ 3 quaver และตัวหยุดต้องไม่บังจังหวะหลัก</p>
<ul><li>เงียบ 1 จังหวะเต็ม ใช้ <b>dotted crotchet rest</b></li><li>เงียบทั้งห้อง ใช้ <b>semibreve rest</b> เหมือนทุกอัตราจังหวะ</li></ul>
${S('6/8: dotted crotchet rest แทนความเงียบ 1 จังหวะ', { clef: 'treble', time: '6/8', beam: true, groups: ['3/8'], notes: [...run(['G4', 'A4', 'B4'], '8'), R('q', 1)] })}
${TRY('ใน 6/8 มี quaver 6 ตัว ควรโยงคานอย่างไร', 'โยงเป็น <b>3 + 3</b> ให้เห็น 2 จังหวะหลัก ถ้าโยง 2 + 2 + 2 จะดูเหมือน 3/4')}

${H('เส้นน้อยมากกว่า 2 เส้น และการย้ายออกเทฟข้ามกุญแจ')}
<p>Grade 3 ใช้เส้นน้อยได้มากกว่า 2 เส้น และมีโจทย์ให้<b>เขียนทำนองเดิมให้สูงขึ้นหรือต่ำลง 1 octave</b> โดยเปลี่ยนกุญแจ ชื่อโน้ตทุกตัวต้องเหมือนเดิม เปลี่ยนเฉพาะระดับ</p>
${S('ทำนองในกุญแจซอล', { clef: 'treble', notes: run(['C5', 'E5', 'G5', 'E5'], 'h') })}
${S('ทำนองเดียวกันต่ำลง 1 octave ในกุญแจฟา', { clef: 'bass', notes: run(['C4', 'E4', 'G4', 'E4'], 'h') })}
${TIP('ใช้ middle C เป็นจุดอ้างอิง: C ช่องที่ 3 ของกุญแจซอล ต่ำลง 1 octave คือ middle C ซึ่งอยู่บนเส้นน้อยเหนือกุญแจฟา')}
${TRY('โน้ต G บนเส้นที่ 2 ของกุญแจซอล เมื่อเขียนต่ำลง 1 octave ในกุญแจฟา อยู่ตำแหน่งใด', 'G ที่ต่ำกว่า middle C คือ<b>ช่องที่ 4 ของกุญแจฟา</b> (ช่องบนสุด)')}

${H('คีย์เมเจอร์และไมเนอร์ถึง 4 ชาร์ป 4 แฟลต')}
<p>ลำดับชาร์ปคือ <b>F C G D</b> และลำดับแฟลตคือ <b>B E A D</b> เขียนเรียงตามลำดับนี้เสมอ</p>
<table><tr><th>Key signature</th><th>Major</th><th>Relative minor</th></tr>
<tr><td>ไม่มี</td><td>C</td><td>A</td></tr><tr><td>1♯</td><td>G</td><td>E</td></tr><tr><td>2♯</td><td>D</td><td>B</td></tr><tr><td>3♯</td><td>A</td><td>F♯</td></tr><tr><td>4♯</td><td>E</td><td>C♯</td></tr>
<tr><td>1♭</td><td>F</td><td>D</td></tr><tr><td>2♭</td><td>B♭</td><td>G</td></tr><tr><td>3♭</td><td>E♭</td><td>C</td></tr><tr><td>4♭</td><td>A♭</td><td>F</td></tr></table>
${S('E major: 4 ชาร์ป', { clef: 'treble', key: 'E', notes: inKey(['E4', 'F#4', 'G#4', 'A4', 'B4', 'C#5', 'D#5', 'E5']) })}
${S('C harmonic minor: 3 แฟลต และยก B♭ เป็น B♮', { clef: 'treble', key: 'Eb', notes: [...inKey(['C4', 'D4', 'Eb4', 'F4', 'G4', 'Ab4']), A('B4', 'n'), K('C5')] })}
<p><b>Melodic minor</b> (เริ่มใน Grade 3): ขาขึ้นยก<b>ขั้นที่ 6 และ 7</b> ขาลงคืนกลับตาม key signature ข้อสอบให้เลือกเขียนแบบ harmonic หรือ melodic ก็ได้ แต่ต้องถูกต้องตามแบบที่เลือก</p>
${S('A melodic minor ขาขึ้น: F♯ และ G♯', { clef: 'treble', notes: [...run(['A4', 'B4', 'C5', 'D5', 'E5']), N('F#5'), N('G#5'), N('A5')] })}
${S('A melodic minor ขาลง: G♮ และ F♮', { clef: 'treble', notes: [N('A5'), A('G5', 'n'), A('F5', 'n'), ...run(['E5', 'D5', 'C5', 'B4', 'A4'])] })}
<p><b>วิธีหาชื่อคีย์จาก key signature</b></p>
<ul><li>คีย์ชาร์ป: ชาร์ปตัวสุดท้ายขึ้นไป 1 semitone คือชื่อคีย์เมเจอร์</li><li>คีย์แฟลต: แฟลตตัวรองสุดท้ายคือชื่อคีย์เมเจอร์</li><li>คีย์ไมเนอร์: นับลงจากโทนิกของเมเจอร์ 3 semitone</li></ul>
${WARN('การยกขั้นที่ 7 ในคีย์แฟลตมักได้เนเชอรัล ไม่ใช่ชาร์ป เช่น C minor ยก B♭ เป็น B♮ และ F minor ยก E♭ เป็น E♮')}
${TRY('คีย์ไมเนอร์ที่มี 3 ชาร์ปคือคีย์อะไร และ harmonic minor ต้องยกโน้ตอะไร', '3 ชาร์ปคือ A major นับลง 3 semitone ได้ <b>F♯ minor</b> ขั้นที่ 7 คือ E ยกเป็น <b>E♯</b>')}

${H('ชนิดของขั้นคู่: major, minor และ perfect')}
<p>ตั้งแต่ Grade 3 interval ต้องบอกทั้งตัวเลขและชนิด ทำ 2 ขั้นตอนเสมอ</p>
<ol><li><b>นับตัวเลข</b>จากชื่อตัวอักษร โดยนับโน้ตตัวล่างเป็น 1</li><li><b>เทียบกับบันไดเสียงเมเจอร์ของโน้ตตัวล่าง</b> ถ้าโน้ตตัวบนอยู่ในบันไดเสียงนั้น จะเป็น major หรือ perfect</li></ol>
<table><tr><th>ตัวเลข</th><th>ชนิดเมื่ออยู่ในบันไดเสียงเมเจอร์</th><th>ถ้าแคบลง 1 semitone</th></tr><tr><td>2nd, 3rd, 6th, 7th</td><td>major</td><td>minor</td></tr><tr><td>4th, 5th, 8ve</td><td>perfect</td><td>(เรียนใน Grade 4)</td></tr></table>
${S('จาก C: major 2nd · major 3rd · perfect 4th · perfect 5th · major 6th · major 7th · perfect 8ve', { clef: 'treble', notes: [C(['C4', 'D4']), C(['C4', 'E4']), C(['C4', 'F4']), C(['C4', 'G4']), C(['C4', 'A4']), C(['C4', 'B4']), C(['C4', 'C5'])] })}
${S('major 3rd (C–E) กับ minor 3rd (C–E♭) · major 6th (C–A) กับ minor 6th (C–A♭)', { clef: 'treble', notes: [C(['C4', 'E4']), C(['C4', 'Eb4']), C(['C4', 'A4']), C(['C4', 'Ab4'])] })}
${TIP('4th, 5th และ 8ve ไม่มี major หรือ minor ใช้คำว่า perfect')}
${TRY('D ขึ้นไป F เป็น interval อะไร', 'ขั้นที่ 1: D E F = 3rd · ขั้นที่ 2: D major มี F♯ ดังนั้น D–F♯ คือ major 3rd แต่โจทย์เป็น F ธรรมดา ซึ่งแคบลง 1 semitone จึงเป็น <b>minor 3rd</b>')}

${H('ศัพท์ที่ควรรู้เพิ่มใน Grade 3')}
<table><tr><th>ศัพท์</th><th>ความหมาย</th></tr>
<tr><td>adagietto</td><td>rather slow (เร็วกว่า adagio)</td></tr><tr><td>agitato</td><td>agitated</td></tr><tr><td>animato</td><td>animated, lively</td></tr><tr><td>con moto</td><td>with movement</td></tr><tr><td>giocoso · scherzando</td><td>playful, merry · playful, joking</td></tr>
<tr><td>maestoso</td><td>majestic</td></tr><tr><td>marcato (marc.)</td><td>emphatic, accented</td></tr><tr><td>pesante · leggiero</td><td>heavy · light</td></tr><tr><td>semplice</td><td>simple, plain</td></tr><tr><td>sempre</td><td>always</td></tr>
<tr><td>simile (sim.)</td><td>in the same way</td></tr><tr><td>sostenuto</td><td>sustained</td></tr><tr><td>subito (sub.)</td><td>suddenly</td></tr><tr><td>tranquillo</td><td>calm</td></tr><tr><td>triste · tristamente</td><td>sad, sorrowful</td></tr><tr><td>ad libitum (ad lib.)</td><td>at choice, freely</td></tr><tr><td>prima, primo · seconda, secondo</td><td>first · second</td></tr></table>
${TRY('subito p หมายความว่าอย่างไร', 'subito = suddenly และ p = quiet จึงแปลว่า<b>เบาลงทันที</b> ไม่ใช่ค่อย ๆ เบา')}
<div class="callout"><b>ไปต่อ</b> ทำชุดฝึกของ Grade 3 ทั้ง 4 ชุดให้ได้ 80% แล้วทำ Grade 3 mini test</div>`);
})();
