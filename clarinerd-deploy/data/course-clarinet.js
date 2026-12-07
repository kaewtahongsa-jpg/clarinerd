/* =========================================================
   คอร์สคลาริเน็ตและเครื่องลมไม้ — โครงสร้างคอร์ส + สรุปบทเรียน
   ========================================================= */
(() => {
  const S = (cap, n) => `<figure class="ex-fig"><div class="staff lesson-staff" data-n='${JSON.stringify(n)}'></div><figcaption>${cap}</figcaption></figure>`;
  const W = (k) => ({ keys: [k], dur: 'w' });
  const T = ['ส่วนประกอบและการดูแล', 'ลิ้นและการเป่า', 'ช่วงเสียงและนิ้ว', 'การทรานสโพส', 'ครอบครัวคลาริเน็ตและเครื่องลมไม้', 'ประวัติและบทเพลง'];

  const course = {
    id: 'clarinet',
    title: 'คลาริเน็ตและเครื่องลมไม้',
    short: 'คลาริเน็ต',
    desc: 'ความรู้ที่นักคลาริเน็ตต้องรู้: ส่วนประกอบ การดูแลเครื่อง ลิ้น รูปปาก การหายใจ ช่วงเสียง register key การทรานสโพส ครอบครัวคลาริเน็ต และบทเพลงสำคัญ — ใช้ประกอบการเรียนปฏิบัติกับครูดรีม',
    color: '#f59e0b',
    units: [
      {
        id: 'c-parts',
        title: 'รู้จักคลาริเน็ตและการดูแล',
        desc: 'ส่วนประกอบ 5 ท่อน การประกอบ การเก็บ และการป้องกันไม้แตก',
        lesson: `
<table><tr><th>ส่วน</th><th>หน้าที่</th></tr>
<tr><td>ปากเป่า (mouthpiece) + ลิ้น (reed) + รัดลิ้น (ligature)</td><td>แหล่งกำเนิดเสียง — ลิ้นสั่นกับปากเป่า</td></tr>
<tr><td>บาร์เรล (barrel)</td><td>ปรับระดับเสียง (ดึงออก = ต่ำลง · ดันเข้า = สูงขึ้น)</td></tr>
<tr><td>ท่อนบน (upper joint)</td><td>มือซ้าย · นิ้วโป้งซ้ายคุมรูหลังและ register key</td></tr>
<tr><td>ท่อนล่าง (lower joint)</td><td>มือขวา · นิ้วโป้งขวารองรับน้ำหนักที่ thumb rest</td></tr>
<tr><td>ลำโพง (bell)</td><td>ช่วยให้โน้ตต่ำสุดดังและกลมกลืน</td></tr></table>
<h3>ประกอบ–ถอด</h3>
<p>บิดเบา ๆ ตรง ๆ จับตัวไม้ ไม่กดกลไกนิ้ว · ข้อต่อฝืดใช้ <b>cork grease</b> บาง ๆ · ประกอบลิ้นโดยให้ปลายลิ้นตรงกับปลายปากเป่า</p>
<h3>หลังเล่นทุกครั้ง</h3>
<p>ดึงผ้า <b>swab</b> ผ่านท่อ · ถอดลิ้นเก็บในกล่องลิ้น · เช็ดปากเป่า · เก็บเข้ากล่อง</p>
<div class="callout">คลาริเน็ตไม้แตกเมื่ออุณหภูมิเปลี่ยนเร็ว — ถ้าเครื่องเย็นจัด ให้อุ่นด้วยมือก่อนเป่า อย่าวางใกล้แอร์ แดด หรือในรถที่ร้อน</div>`,
        sets: [{ id: 'c-parts-set', title: 'ส่วนประกอบและการดูแลเครื่อง', source: [{ bank: 'clarinet', tags: [T[0]] }] }],
      },
      {
        id: 'c-reed',
        title: 'ลิ้น รูปปาก และการหายใจ',
        desc: 'เลือกและดูแลลิ้น embouchure การตัดลิ้น และการหายใจด้วยกะบังลม',
        lesson: `
<h3>ลิ้น (reed)</h3>
<p>ทำจากต้นอ้อ <b>Arundo donax</b> · เบอร์ยิ่งสูงยิ่งแข็ง (ผู้เริ่มต้นมักใช้ 2–2½) · หมุนเวียนใช้ 3–4 อัน · เก็บในกล่องลิ้น ห้ามทิ้งไว้บนปากเป่า</p>
<h3>รูปปาก (embouchure)</h3>
<p>ริมฝีปากล่างคลุมฟันล่างเล็กน้อย · ฟันบนวางบนปากเป่า · มุมปากกระชับเข้าหาปากเป่า · คางแบนชี้ลง · ไม่พองแก้ม</p>
<h3>การหายใจและการตัดลิ้น</h3>
<p>หายใจลึกด้วยกะบังลม ท้องขยาย ไหล่นิ่ง · ปลายลิ้นแตะปลายลิ้นคลาริเน็ตเบา ๆ เหมือนพูด <b>"ทู"</b> หรือ <b>"ดู"</b> · ลมต้องไหลต่อเนื่อง ลิ้นแค่ตัดเสียง</p>
<div class="callout">ฝึกยาวเสียง (long tones) วันละ 5 นาที: เป่าโน้ตเดียวค้าง 8–12 จังหวะ ฟังให้เสียงนิ่ง ระดับเสียงไม่ส่าย — เป็นพื้นฐานของเสียงที่ดี</div>`,
        sets: [{ id: 'c-reed-set', title: 'ลิ้น รูปปาก การหายใจ การตัดลิ้น', source: [{ bank: 'clarinet', tags: [T[1]] }] }],
      },
      {
        id: 'c-range',
        title: 'ช่วงเสียงและ register key',
        desc: 'chalumeau · throat · clarion · altissimo · the break · ขึ้นเสียงที่ขั้นคู่ 12',
        lesson: `
<table><tr><th>ช่วงเสียง (โน้ตที่เขียน)</th><th>ลักษณะ</th></tr>
<tr><td><b>Chalumeau</b> E3–F♯4</td><td>ทุ้ม เข้ม อบอุ่น</td></tr>
<tr><td><b>Throat tones</b> G4–B♭4</td><td>เปิดรูเกือบหมด เสียงบางกว่า</td></tr>
<tr><td><b>Clarion</b> B4–C6</td><td>นิ้ว chalumeau + register key · สดใส</td></tr>
<tr><td><b>Altissimo</b> C♯6 ขึ้นไป</td><td>สูงมาก ใช้นิ้วพิเศษ</td></tr></table>
${S('จุดเริ่มแต่ละช่วง: E3 · G4 · B4 · C♯6', { clef: 'treble', notes: ['E3', 'G4', 'B4', 'C#6'].map(W) })}
<h3>register key = ขั้นคู่ 12</h3>
<p>คลาริเน็ตเป็นท่อทรงกระบอกปลายปิด จึงขึ้นเสียงที่ <b>ขั้นคู่ 12</b> (ออกเทฟ + คู่ 5) ไม่ใช่ออกเทฟ — นิ้วเดียวกัน + register key: E3 → B4 · F3 → C5 · G3 → D5 · C4 → G5</p>
${S('นิ้ว E3 + register key = B4 · นิ้ว G3 + register key = D5', { clef: 'treble', notes: [W('E3'), W('B4'), { bar: true }, W('G3'), W('D5')] })}
<p><b>The break</b> = รอยต่อ B♭4 → B4 ต้องปิดรูทุกรูพร้อมกันและกด register key — ฝึกช้า ๆ ให้นิ้วแม่น</p>`,
        sets: [
          { id: 'c-range-gen', title: 'ช่วงเสียงและนิ้ว 12th', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['cRegister', 'cTwelfth'], n: 12 }] },
          { id: 'c-range-set', title: 'ช่วงเสียง the break และระบบนิ้ว', source: [{ bank: 'clarinet', tags: [T[2]] }] },
        ],
      },
      {
        id: 'c-transpose',
        title: 'การทรานสโพส',
        desc: 'คลาริเน็ต B♭ · A · E♭ · อัลโตแซก — โน้ตและคีย์',
        lesson: `
<p><b>ชื่อเครื่อง = เสียงจริงเมื่อเป่าโน้ต C ที่เขียน</b></p>
<table><tr><th>เครื่อง</th><th>เสียงจริงเทียบกับที่เขียน</th><th>คีย์ที่เขียน</th></tr>
<tr><td>คลาริเน็ต B♭</td><td>ต่ำกว่า major 2nd</td><td>เสียงจริง + 2♯</td></tr>
<tr><td>คลาริเน็ต A</td><td>ต่ำกว่า minor 3rd</td><td>เสียงจริง + 3♭ (ชาร์ปน้อยลง 3 ตัว)</td></tr>
<tr><td>คลาริเน็ต E♭</td><td>สูงกว่า minor 3rd</td><td>เสียงจริง + 3♯</td></tr>
<tr><td>เบสคลาริเน็ต B♭</td><td>ต่ำกว่า major 9th (กุญแจซอล)</td><td>เสียงจริง + 2♯</td></tr>
<tr><td>อัลโตแซกโซโฟน E♭</td><td>ต่ำกว่า major 6th</td><td>เสียงจริง + 3♯</td></tr></table>
${S('คลาริเน็ต B♭: เขียน C → เสียงจริง B♭', { clef: 'treble', notes: [W('C5'), W('Bb4')] })}
<div class="callout">จำง่าย: เขียน → เสียงจริง ให้ย้าย "ตามทิศของเครื่อง" · เสียงจริง → เขียน ให้ย้าย "กลับทิศ" · วงจูน concert B♭ = คลาริเน็ต B♭ เป่า C</div>`,
        sets: [
          { id: 'c-tr-gen', title: 'ทรานสโพสโน้ตและคีย์', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['cTranspose', 'cKeyTranspose'], n: 12 }] },
          { id: 'c-tr-set', title: 'ความรู้เรื่องเครื่องทรานสโพส', source: [{ bank: 'clarinet', tags: [T[3]] }] },
        ],
      },
      {
        id: 'c-family',
        title: 'ครอบครัวคลาริเน็ตและเครื่องลมไม้',
        desc: 'E♭ B♭ A basset horn bass clarinet · ลิ้นเดี่ยว ลิ้นคู่ ไม่มีลิ้น',
        lesson: `
<h3>ครอบครัวคลาริเน็ต (สูง → ต่ำ)</h3>
<p><b>E♭</b> (ตัวเล็ก เสียงสูง) · <b>B♭</b> (มาตรฐาน) · <b>A</b> (ออร์เคสตรา เพลงคีย์ชาร์ป — โน้ตที่เขียนจะมีชาร์ปน้อยลง อ่านง่าย) · <b>Basset horn</b> ใน F (Mozart) · <b>Bass clarinet</b> ใน B♭ (ต่ำกว่า B♭ ปกติ 1 ออกเทฟ)</p>
<h3>เครื่องลมไม้แบ่งตามวิธีเกิดเสียง</h3>
<table><tr><th>กลุ่ม</th><th>เครื่อง</th></tr><tr><td>ไม่มีลิ้น (เป่าผ่านขอบรู)</td><td>ฟลูต ปิกโคโล</td></tr><tr><td>ลิ้นเดี่ยว</td><td>คลาริเน็ต แซกโซโฟน</td></tr><tr><td>ลิ้นคู่</td><td>โอโบ คอร์อองเกลส์ บาสซูน</td></tr></table>
<p>คลาริเน็ตขึ้นเสียงที่ <b>ขั้นคู่ 12</b> (ท่อทรงกระบอกปลายปิด) · ฟลูต แซก โอโบ ขึ้นที่ <b>ออกเทฟ</b></p>`,
        sets: [{ id: 'c-family-set', title: 'ครอบครัวคลาริเน็ตและเครื่องลมไม้', source: [{ bank: 'clarinet', tags: [T[4]] }] }],
      },
      {
        id: 'c-history',
        title: 'ประวัติและบทเพลงสำคัญ',
        desc: 'Denner · Mozart · Weber · Brahms · Gershwin · Goodman',
        lesson: `
<table><tr><th>ปี</th><th>เหตุการณ์ / บทเพลง</th></tr>
<tr><td>ราว 1700</td><td>J.C. Denner พัฒนาคลาริเน็ตจาก chalumeau</td></tr>
<tr><td>1789 · 1791</td><td>Mozart: Clarinet Quintet K.581 · Concerto K.622 (ให้ Anton Stadler)</td></tr>
<tr><td>1811</td><td>Weber: Concerto No.1 และ No.2 (ให้ Heinrich Baermann)</td></tr>
<tr><td>ราว 1840s</td><td>Klosé และ Buffet พัฒนาคลาริเน็ตระบบ Boehm</td></tr>
<tr><td>1891 · 1894</td><td>Brahms: Trio Op.114 · Quintet Op.115 · Sonatas Op.120 (ให้ Richard Mühlfeld)</td></tr>
<tr><td>1924</td><td>Gershwin: Rhapsody in Blue (glissando คลาริเน็ตตอนเปิด)</td></tr>
<tr><td>ราว 1949</td><td>Copland: Clarinet Concerto (ว่าจ้างโดย Benny Goodman "King of Swing")</td></tr></table>
<div class="callout">ลองฟังบน YouTube: Mozart K.622 ท่อน 2 (Adagio) · Weber Concerto No.1 · Brahms Sonata Op.120 No.1 · Rhapsody in Blue ตอนเปิด — ฟังเสียงแต่ละช่วงของคลาริเน็ตที่เรียนมา</div>`,
        sets: [{ id: 'c-history-set', title: 'ประวัติ นักคลาริเน็ต และบทเพลง', source: [{ bank: 'clarinet', tags: [T[5]] }] }],
      },
      {
        id: 'c-test',
        title: 'ทดสอบรวม',
        desc: 'วัดความรู้ทุกบท',
        sets: [{
          id: 'c-test-25', title: 'ทดสอบรวม 25 ข้อ (25 นาที)', exam: true, timeLimitMin: 25,
          source: [{ bank: 'clarinet', tags: [T[0]], n: 3 }, { bank: 'clarinet', tags: [T[1]], n: 4 }, { bank: 'clarinet', tags: [T[2]], n: 3 }, { gen: ['cRegister', 'cTwelfth'], n: 4 },
            { bank: 'clarinet', tags: [T[3]], n: 3 }, { gen: ['cTranspose', 'cKeyTranspose'], n: 3 }, { bank: 'clarinet', tags: [T[4]], n: 2 }, { bank: 'clarinet', tags: [T[5]], n: 3 }],
        }],
      },
    ],
  };

  window.COURSES = window.COURSES || [];
  if (!window.COURSES.some((c) => c.id === course.id)) window.COURSES.push(course);
})();
