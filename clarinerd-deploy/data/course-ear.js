/* =========================================================
   คอร์สโสตทักษะ (Ear training) — 3 ระดับ · โจทย์ฟังเสียงสุ่มใหม่ทุกครั้ง
   ========================================================= */
(() => {
  const S = (cap, n) => `<figure class="ex-fig"><div class="staff lesson-staff" data-n='${JSON.stringify(n)}'></div><figcaption>${cap}</figcaption></figure>`;
  const W = (k) => ({ keys: [k], dur: 'w' });
  const Q = (k) => ({ keys: [k], dur: 'q' });
  const iv = (a, b) => ({ keys: [a, b], dur: 'h' });

  const course = {
    id: 'ear',
    title: 'โสตทักษะ (ฝึกฟัง) 3 ระดับ',
    short: 'โสตทักษะ',
    desc: 'ฝึกหูทีละขั้น ตั้งแต่สูง–ต่ำ ทิศทางทำนอง เมเจอร์–ไมเนอร์ ไปจนถึงขั้นคู่ คอร์ด เคเดนซ์ โหมด และ dictation ใช้เตรียมสอบตรง TPAT22 และ ABRSM ได้ ทุกข้อเป็นเสียงสุ่มใหม่ มีเทคนิคการฟังและเพลงช่วยจำในเฉลย (ใส่หูฟังจะชัดที่สุด)',
    color: '#ec4899',
    units: [
      {
        id: 'e-1',
        title: 'ระดับ 1 · หูเริ่มต้น',
        desc: 'สูง–ต่ำ นับเสียง ทิศทางทำนอง ทีละขั้น/กระโดด เมเจอร์–ไมเนอร์ นับจังหวะ',
        lesson: `
<div class="callout">ก่อนเริ่ม: ใส่หูฟัง · เปิดเสียงพอดี ๆ · กดฟังซ้ำได้ไม่จำกัด · <b>ร้องตาม</b> (ในใจหรือออกเสียง) ช่วยให้ฟังแม่นขึ้นมาก</div>
<h3>สูง–ต่ำ</h3>
<p>ร้อง "อา" ตามเสียงแรก แล้วเทียบเสียงที่สอง — ต้องเอื้อมขึ้น = สูงขึ้น · ต้องลดลง = ต่ำลง</p>
<h3>ทิศทางทำนอง</h3>
<p>ใช้มือวาดเส้นในอากาศตามเสียง แล้วดูรูปร่าง: ขึ้นตลอด · ลงตลอด · ขึ้นแล้วลง · ลงแล้วขึ้น</p>
${S('ขึ้นแล้วลง (โด มี ซอล เร)', { clef: 'treble', notes: ['C4', 'E4', 'G4', 'D4'].map(Q) })}
<h3>ทีละขั้น (step) กับ กระโดด (leap)</h3>
${S('step: โด–เร (ซ้าย) · leap: โด–ซอล (ขวา)', { clef: 'treble', notes: [W('C4'), W('D4'), { bar: true }, W('C4'), W('G4')] })}
<h3>เมเจอร์ กับ ไมเนอร์</h3>
<p>เมเจอร์ฟัง <b>สว่าง สดใส</b> · ไมเนอร์ฟัง <b>มืด เศร้า</b> — ต่างกันแค่เสียงกลางของคอร์ดครึ่งเสียง</p>
${S('C เมเจอร์ (C E G) · C ไมเนอร์ (C E♭ G)', { clef: 'treble', notes: [{ keys: ['C4', 'E4', 'G4'], dur: 'w' }, { keys: ['C4', 'Eb4', 'G4'], dur: 'w' }] })}
<h3>นับจังหวะ</h3>
<p>เคาะเท้าตามทุกเสียง แล้วนับ "1" ทุกครั้งที่ได้ยินเสียงหนัก: นับถึง 2 = 2/4 (มาร์ช) · 3 = 3/4 (วอลซ์) · 4 = 4/4</p>`,
        sets: [
          { id: 'e1-highlow', title: 'สูงขึ้น ต่ำลง หรือเท่าเดิม', desc: 'เสียงสุ่มใหม่ทุกครั้ง', source: [{ gen: ['eHighLow'], n: 12 }] },
          { id: 'e1-count', title: 'นับจำนวนเสียง', source: [{ gen: ['eCount'], n: 10 }] },
          { id: 'e1-contour', title: 'ทิศทางทำนอง · ทีละขั้นหรือกระโดด · เหมือนหรือต่าง', source: [{ gen: ['eContour', 'eStepLeap', 'eSameDiff'], n: 12 }] },
          { id: 'e1-majmin', title: 'เมเจอร์หรือไมเนอร์', source: [{ gen: ['eMajorMinor'], n: 12 }] },
          { id: 'e1-meter', title: 'นับจังหวะ 2 · 3 · 4', source: [{ gen: ['earMeter'], n: 8 }] },
        ],
      },
      {
        id: 'e-2',
        title: 'ระดับ 2 · ขั้นคู่และคอร์ด',
        desc: 'ขั้นคู่พื้นฐาน → ขั้นคู่ครบ 12 · คอร์ด 4 ชนิด · บันไดเสียงเมเจอร์/ไมเนอร์ · เคเดนซ์',
        lesson: `
<h3>ขั้นคู่ = ระยะห่างระหว่าง 2 เสียง</h3>
<p>วิธีที่ได้ผลที่สุดคือ <b>จำ 1 ขั้นคู่ = 1 เพลง</b> แล้วร้อง 2 เสียงแรกของเพลงเทียบกับที่ได้ยิน</p>
<table><tr><th>ขั้นคู่</th><th>ครึ่งเสียง</th><th>เพลงช่วยจำ (ขาขึ้น)</th></tr>
<tr><td>m2</td><td>1</td><td>ธีมหนัง Jaws</td></tr><tr><td>M2</td><td>2</td><td>Happy Birthday</td></tr>
<tr><td>m3</td><td>3</td><td>Greensleeves</td></tr><tr><td>M3</td><td>4</td><td>When the Saints</td></tr>
<tr><td>P4</td><td>5</td><td>Here Comes the Bride</td></tr><tr><td>ไทรโทน</td><td>6</td><td>The Simpsons</td></tr>
<tr><td>P5</td><td>7</td><td>Twinkle Twinkle</td></tr><tr><td>m6</td><td>8</td><td>Love Story (Where do I begin)</td></tr>
<tr><td>M6</td><td>9</td><td>My Bonnie</td></tr><tr><td>m7</td><td>10</td><td>Somewhere (West Side Story)</td></tr>
<tr><td>M7</td><td>11</td><td>Take On Me (ท่อนฮุก)</td></tr><tr><td>P8</td><td>12</td><td>Somewhere Over the Rainbow</td></tr></table>
${S('จาก C: M2 · M3 · P4 · P5 · P8', { clef: 'treble', notes: [iv('C4', 'D4'), iv('C4', 'E4'), iv('C4', 'F4'), iv('C4', 'G4'), iv('C4', 'C5')] })}
<h3>คอร์ด 4 ชนิด</h3>
<p>Major สว่าง · Minor เศร้า · Diminished ตึง แคบ · Augmented ลอย ๆ แปลก ๆ</p>
${S('C major · C minor · C dim · C aug', { clef: 'treble', notes: [{ keys: ['C4', 'E4', 'G4'], dur: 'w' }, { keys: ['C4', 'Eb4', 'G4'], dur: 'w' }, { keys: ['C4', 'Eb4', 'Gb4'], dur: 'w' }, { keys: ['C4', 'E4', 'G#4'], dur: 'w' }] })}
<h3>บันไดเสียงและเคเดนซ์</h3>
<p>ฟังขั้นที่ 3 ก่อน (สว่าง = เมเจอร์ · มืด = ไมเนอร์) แล้วฟังช่วงท้าย · เคเดนซ์: <b>จบ</b> (perfect / plagal) · <b>ค้าง</b> (imperfect) · <b>หลอก</b> (interrupted)</p>`,
        sets: [
          { id: 'e2-int-basic', title: 'ขั้นคู่พื้นฐาน 5 แบบ (M2 M3 P4 P5 P8)', desc: 'เสียงสุ่มใหม่ทุกครั้ง', source: [{ gen: ['eIntervalBasic'], n: 12 }] },
          { id: 'e2-int-all', title: 'ขั้นคู่ขาขึ้นครบ 12 แบบ', source: [{ gen: ['earInterval'], n: 12 }] },
          { id: 'e2-chord', title: 'คอร์ด 4 ชนิด', source: [{ gen: ['earChord'], n: 10 }] },
          { id: 'e2-scale', title: 'บันไดเสียงเมเจอร์และไมเนอร์ 3 แบบ', source: [{ gen: ['earScale'], n: 8 }] },
          { id: 'e2-cadence', title: 'เคเดนซ์ 4 แบบ', source: [{ gen: ['earCadence'], n: 8 }] },
        ],
      },
      {
        id: 'e-3',
        title: 'ระดับ 3 · เตรียมสอบตรง',
        desc: 'ขั้นคู่ขาลง · คอร์ดเซเวนท์ · โหมด · melodic / rhythmic dictation · ทางเดินคอร์ด',
        lesson: `
<h3>ขั้นคู่ขาลง</h3>
<p>ร้องขั้นคู่ขาขึ้นที่จำได้ แล้ว <b>กลับทิศ</b> ในใจ · เพลงช่วยจำขาลง: m3 = เสียงเรียก "ซอล–มี" · P5 = Flintstones · P8 = กระโดดลงไปเสียงเดิมที่ต่ำกว่า</p>
<h3>คอร์ดเซเวนท์ 5 ชนิด</h3>
<p>maj7 สว่างนุ่ม ฝัน ๆ · dom7 อยากไปต่อ · m7 เศร้านุ่มแบบแจ๊ส · ø7 มืดลึกลับ · °7 ตึงมาก (ดนตรีหนังผี)</p>
${S('Cmaj7 · C7 · Cm7 · Cø7 · C°7', { clef: 'treble', notes: [{ keys: ['C4', 'E4', 'G4', 'B4'], dur: 'h' }, { keys: ['C4', 'E4', 'G4', 'Bb4'], dur: 'h' }, { keys: ['C4', 'Eb4', 'G4', 'Bb4'], dur: 'h' }, { keys: ['C4', 'Eb4', 'Gb4', 'Bb4'], dur: 'h' }, { keys: ['C4', 'Eb4', 'Gb4', 'Bbb4'], dur: 'h' }] })}
<h3>โหมด</h3>
<p>ฟังขั้นที่ 3 ก่อน แล้วหาเสียงที่ต่างจากเมเจอร์/ไมเนอร์ปกติ: Lydian ♯4 · Mixolydian ♭7 · Dorian ♮6 · Phrygian ♭2 · Locrian ♭2 ♭5</p>
<h3>Dictation (ฟังแล้วเลือกโน้ต/จังหวะ)</h3>
<p><b>ทำนอง:</b> ฟังทิศทางก่อน → ทีละขั้นหรือกระโดด → ตัดตัวเลือกที่ทิศทางผิดออก · <b>จังหวะ:</b> เคาะเท้าตามจังหวะนับนำ นับ "1-และ-2-และ" ฟังว่าแต่ละจังหวะมีกี่เสียง · <b>ทางเดินคอร์ด:</b> ฟังเสียงเบส แปลงเป็น โด เร ฟา ซอล ลา</p>
${S('เสียงเบสของ I · ii · IV · V · vi = โด · เร · ฟา · ซอล · ลา', { clef: 'bass', notes: ['C3', 'D3', 'F3', 'G3', 'A3'].map(Q) })}`,
        sets: [
          { id: 'e3-int-desc', title: 'ขั้นคู่ขาขึ้นและขาลง', desc: 'เสียงสุ่มใหม่ทุกครั้ง', source: [{ gen: ['earInterval', 'uEarIntervalDesc'], n: 14 }] },
          { id: 'e3-seventh', title: 'คอร์ด 3 เสียงและคอร์ดเซเวนท์', source: [{ gen: ['uEarSeventh', 'earChord'], n: 12 }] },
          { id: 'e3-modes', title: 'บันไดเสียงและโหมด', source: [{ gen: ['uEarMode', 'earScale'], n: 10 }] },
          { id: 'e3-melody', title: 'Melodic dictation (เลือกตอบ)', source: [{ gen: ['uEarMelody'], n: 10 }] },
          { id: 'e3-rhythm', title: 'Rhythmic dictation (เลือกตอบ)', source: [{ gen: ['uEarRhythm'], n: 10 }] },
          { id: 'e3-prog', title: 'ทางเดินคอร์ดและเคเดนซ์', source: [{ gen: ['uEarProgression', 'earCadence'], n: 10 }] },
        ],
      },
      {
        id: 'e-test',
        title: 'ทดสอบโสตทักษะ',
        desc: 'ทดสอบรวมแต่ละระดับ จับเวลา — ดูคะแนนแยกหัวข้อว่าหูส่วนไหนต้องฝึกเพิ่ม',
        sets: [
          { id: 'e-test-1', title: 'ทดสอบระดับ 1 (15 ข้อ · 15 นาที)', exam: true, timeLimitMin: 15, source: [{ gen: ['eHighLow'], n: 3 }, { gen: ['eCount'], n: 2 }, { gen: ['eContour', 'eStepLeap', 'eSameDiff'], n: 4 }, { gen: ['eMajorMinor'], n: 4 }, { gen: ['earMeter'], n: 2 }] },
          { id: 'e-test-2', title: 'ทดสอบระดับ 2 (20 ข้อ · 20 นาที)', exam: true, timeLimitMin: 20, source: [{ gen: ['earInterval'], n: 8 }, { gen: ['earChord'], n: 5 }, { gen: ['earScale'], n: 4 }, { gen: ['earCadence'], n: 3 }] },
          { id: 'e-test-3', title: 'ทดสอบระดับ 3 (20 ข้อ · 25 นาที)', exam: true, timeLimitMin: 25, source: [{ gen: ['earInterval', 'uEarIntervalDesc'], n: 5 }, { gen: ['uEarSeventh'], n: 3 }, { gen: ['uEarMode'], n: 3 }, { gen: ['uEarMelody'], n: 3 }, { gen: ['uEarRhythm'], n: 3 }, { gen: ['uEarProgression'], n: 3 }] },
        ],
      },
    ],
  };

  window.COURSES = window.COURSES || [];
  if (!window.COURSES.some((c) => c.id === course.id)) {
    const i = window.COURSES.findIndex((c) => c.id === 'uni');
    window.COURSES.splice(i >= 0 ? i : window.COURSES.length, 0, course);
  }
})();
