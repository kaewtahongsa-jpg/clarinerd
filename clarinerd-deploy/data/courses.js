/* =========================================================
   โครงสร้างคอร์ส
   source ของแต่ละชุดแบบฝึกหัด:
     { bank: 'ชื่อคลัง', tags: ['หัวข้อ'], n: จำนวน }   ← ดึงจากคลังข้อสอบ (ไม่ใส่ n = เอาทั้งหมด)
     { gen: ['ชื่อตัวสร้าง'], n: จำนวน }                ← สร้างโจทย์อัตโนมัติ ได้โจทย์ใหม่ทุกครั้ง
   ========================================================= */
window.COURSES = [
  {
    id: 'tpat22',
    title: 'TPAT22 ความถนัดทางดนตรี',
    short: 'TPAT22',
    desc: 'จัดเนื้อหาตาม Test Blueprint ทางการ: ส่วนที่ 1 องค์ประกอบดนตรี และส่วนที่ 2 บริบทที่เกี่ยวข้องทางดนตรี ทั้งดนตรีสากลและดนตรีไทย',
    color: '#e8115b',
    units: [
      {
        id: 'part1',
        title: 'ส่วนที่ 1 องค์ประกอบดนตรี (25 ข้อในสนามจริง)',
        desc: 'จังหวะ · ทำนอง · เสียงประสาน · รูปพรรณ · สีสันของเสียง · ลักษณะของเสียง · รูปแบบ — ทั้งสากลและไทย',
        lesson: `
<h3>1. ค่าโน้ตและจังหวะ</h3>
<table><tr><th>โน้ต</th><th>ชื่อ</th><th>ค่า (นับตัวดำ = 1)</th></tr>
<tr><td>𝅝</td><td>ตัวกลม (Whole)</td><td>4</td></tr>
<tr><td>𝅗𝅥</td><td>ตัวขาว (Half)</td><td>2</td></tr>
<tr><td>♩</td><td>ตัวดำ (Quarter)</td><td>1</td></tr>
<tr><td>♪</td><td>เขบ็ต 1 ชั้น (Eighth)</td><td>½</td></tr>
<tr><td>𝅘𝅥𝅯</td><td>เขบ็ต 2 ชั้น (Sixteenth)</td><td>¼</td></tr></table>
<p><b>จุด (Dot)</b> เพิ่มค่าครึ่งหนึ่งของโน้ตเดิม เช่น ตัวขาวประจุด = 2 + 1 = 3</p>
<p><b>อัตราจังหวะ</b> ตัวเลขบน = จำนวนจังหวะในห้อง ตัวเลขล่าง = ชนิดโน้ตที่เป็นหน่วย</p>
<ul><li><b>Simple</b> (จังหวะแบ่ง 2): 2/4 (duple), 3/4 (triple), 4/4 (quadruple)</li>
<li><b>Compound</b> (จังหวะแบ่ง 3): 6/8 (duple), 9/8 (triple), 12/8 (quadruple)</li></ul>
<h3>2. ศัพท์ความเร็วและความดัง</h3>
<p><b>ช้า → เร็ว:</b> Largo · Adagio · Andante · Moderato · Allegro · Presto</p>
<p><b>เบา → ดัง:</b> pp · p · mp · mf · f · ff &nbsp;|&nbsp; cresc. = ดังขึ้น, dim. = เบาลง</p>
<p>rit./rall. = ช้าลง · accel. = เร็วขึ้น · a tempo = กลับความเร็วเดิม · staccato = สั้น · legato = ต่อเนื่อง</p>
<h3>3. บันไดเสียงและกุญแจเสียง</h3>
<p>เมเจอร์: <b>T T S T T T S</b> · ลำดับชาร์ป <b>F C G D A E B</b> · ลำดับแฟลต <b>B E A D G C F</b></p>
<table><tr><th>เครื่องหมาย</th><th>Major</th><th>Relative minor</th></tr>
<tr><td>ไม่มี</td><td>C</td><td>A</td></tr>
<tr><td>1♯</td><td>G</td><td>E</td></tr><tr><td>2♯</td><td>D</td><td>B</td></tr>
<tr><td>3♯</td><td>A</td><td>F♯</td></tr><tr><td>4♯</td><td>E</td><td>C♯</td></tr>
<tr><td>1♭</td><td>F</td><td>D</td></tr><tr><td>2♭</td><td>B♭</td><td>G</td></tr>
<tr><td>3♭</td><td>E♭</td><td>C</td></tr><tr><td>4♭</td><td>A♭</td><td>F</td></tr></table>
<p><b>ไมเนอร์ 3 แบบ:</b> Natural · Harmonic (ยกขั้น 7) · Melodic (ขาขึ้นยกขั้น 6 และ 7 ขาลงเป็น natural)</p>
<p><b>ชื่อขั้น:</b> 1 Tonic · 2 Supertonic · 3 Mediant · 4 Subdominant · 5 Dominant · 6 Submediant · 7 Leading note</p>
<h3>4. ขั้นคู่</h3>
<table><tr><th>ขั้นคู่</th><th>ครึ่งเสียง</th><th>ขั้นคู่</th><th>ครึ่งเสียง</th></tr>
<tr><td>m2</td><td>1</td><td>P5</td><td>7</td></tr><tr><td>M2</td><td>2</td><td>m6</td><td>8</td></tr>
<tr><td>m3</td><td>3</td><td>M6</td><td>9</td></tr><tr><td>M3</td><td>4</td><td>m7</td><td>10</td></tr>
<tr><td>P4</td><td>5</td><td>M7</td><td>11</td></tr><tr><td>A4 / d5</td><td>6</td><td>P8</td><td>12</td></tr></table>
<p><b>การพลิกกลับ:</b> ตัวเลขรวมกันได้ 9 · M ↔ m · P คงเดิม · A ↔ d</p>
<h3>5. คอร์ด</h3>
<p>Major = M3 + m3 · Minor = m3 + M3 · Diminished = m3 + m3 · Augmented = M3 + M3</p>
<p>คอร์ดในเมเจอร์: <b>I ii iii IV V vi vii°</b> · V7 = คอร์ด V + m7</p>
<p><b>เคเดนซ์:</b> Perfect V–I · Plagal IV–I · Imperfect …–V · Interrupted V–vi</p>
<h3>6. จังหวะในดนตรีไทย</h3>
<ul><li><b>ฉิ่ง</b> คุมจังหวะหลัก: “ฉิ่ง” = เสียงเปิด (เบา) · “ฉับ” = เสียงปิด (หนัก) — ดนตรีไทยเน้นจังหวะหนัก<b>ท้ายห้อง</b></li>
<li><b>อัตราจังหวะ:</b> สามชั้น (ช้า) → สองชั้น (ปานกลาง) → ชั้นเดียว (เร็ว)</li>
<li><b>หน้าทับ</b> = แบบแผนการตีเครื่องหนัง (ตะโพน กลอง) กำกับประโยคเพลง เช่น หน้าทับปรบไก่ หน้าทับสองไม้</li>
<li>Beat ในดนตรีสากล ≈ จังหวะฉิ่งในดนตรีไทย</li></ul>
<h3>7. ทำนองและเสียงประสาน (เทียบไทย–สากล)</h3>
<ul><li>ทำนองเดินตามขั้น (conjunct) / กระโดด (disjunct) · motif = ทำนองแกนสั้น ๆ · sequence = ซ้ำรูปทำนองที่ระดับเสียงใหม่</li>
<li>ระบบเสียงไทย 7 เสียง ระยะห่างใกล้เคียงกัน ไม่มีครึ่งเสียงแบบสากล ทำนองส่วนใหญ่ใช้ 5 เสียงหลัก</li>
<li>โน้ตไทยเขียน ด ร ม ฟ ซ ล ท บรรทัดละ 8 ห้อง ห้องละ 4 ตัว</li>
<li>ดนตรีไทยไม่ใช้คอร์ด แต่ทุกเครื่องแปรทำนองหลัก (ลูกฆ้อง) ตาม “ทาง” ของตน · Consonance = กลมกลืน · Dissonance = กระด้าง</li></ul>
<h3>8. รูปพรรณ (Texture)</h3>
<table><tr><th>ชนิด</th><th>ลักษณะ</th><th>ตัวอย่าง</th></tr>
<tr><td>Monophony</td><td>ทำนองเดียว ไม่มีแนวประกอบ</td><td>Gregorian chant, ร้องเดี่ยวไม่มีดนตรี</td></tr>
<tr><td>Homophony</td><td>ทำนองหลัก + คอร์ดประกอบ</td><td>ร้องเพลงพร้อมกีตาร์ เพลงป๊อป</td></tr>
<tr><td>Polyphony</td><td>หลายทำนองอิสระพร้อมกัน</td><td>Round, Canon, Fugue ของ Bach</td></tr>
<tr><td>Heterophony</td><td>ทำนองเดียวกัน แต่ละแนวแปรต่างกัน</td><td>วงปี่พาทย์ ดนตรีไทย</td></tr></table>
<h3>9. ลักษณะของเสียงและสีสันของเสียง</h3>
<p>คุณสมบัติของเสียง 4 ประการ: <b>ระดับเสียง</b> (ความถี่ Hz — สูงขึ้น 1 ช่วงทบ = ความถี่ ×2) · <b>ความยาว</b> · <b>ความดัง-เบา</b> (แอมพลิจูด) · <b>คุณภาพ/สีสันเสียง (Timbre)</b></p>
<p>สีสันเสียงทำให้แยกเครื่องดนตรีได้แม้เล่นโน้ตเดียวกัน ดังเท่ากัน · วัสดุมีผล เช่น ซออู้ (กะลา เสียงทุ้ม) ซอด้วง (กระบอกไม้ เสียงแหลม) · ไม้นวม = เสียงนุ่ม ไม้แข็ง = เสียงคม</p>
<p>เสียงร้อง: Soprano · Alto (หญิง สูง→ต่ำ) · Tenor · Bass (ชาย สูง→ต่ำ)</p>
<h3>10. รูปแบบเพลงไทย</h3>
<p><b>เพลงเถา</b> = เพลงเดียวสามอัตรา (สามชั้น→สองชั้น→ชั้นเดียว) · <b>เพลงตับ</b> = หลายเพลงร้อยต่อกัน · <b>เพลงเดี่ยว</b> = อวดฝีมือผู้บรรเลง · <b>เพลงโหมโรง</b> = เพลงเปิดงาน (≈ Overture)</p>`,
        sets: [
          { id: 'read', title: 'อ่านโน้ตกุญแจซอลและกุญแจฟา', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['noteReading'], n: 15 }] },
          { id: 'rhythm', title: 'จังหวะ (สากลและไทย)', source: [{ bank: 'tpat_theory', tags: ['จังหวะ'] }] },
          { id: 'melody', title: 'ทำนอง: ระดับเสียง บันไดเสียง ขั้นคู่', source: [{ bank: 'tpat_theory', tags: ['ทำนอง'] }, { gen: ['keySignature', 'intervalVisual'], n: 8 }] },
          { id: 'harmony', title: 'เสียงประสาน: คอร์ดและการจบประโยค', source: [{ bank: 'tpat_theory', tags: ['เสียงประสาน'] }, { gen: ['chordVisual'], n: 5 }] },
          { id: 'texture', title: 'รูปพรรณ สีสันของเสียง และลักษณะของเสียง', source: [{ bank: 'tpat_theory', tags: ['รูปพรรณ', 'สีสันของเสียง', 'ลักษณะของเสียง'] }, { bank: 'tpat_history', tags: ['ลักษณะของเสียง'] }] },
          { id: 'form', title: 'รูปแบบ (สังคีตลักษณ์สากลและเพลงไทย)', source: [{ bank: 'tpat_theory', tags: ['รูปแบบ'] }, { bank: 'tpat_history', tags: ['รูปแบบ'] }] },
        ],
      },
      {
        id: 'part2',
        title: 'ส่วนที่ 2 บริบทที่เกี่ยวข้องทางดนตรี (25 ข้อในสนามจริง)',
        desc: 'ประวัติและวรรณคดีดนตรี · เครื่องดนตรี · ระดับของการฟัง · หลักการปฏิบัติ · ดนตรีกับสังคม — ทั้งสากลและไทย',
        lesson: `
<h3>ยุคสมัยของดนตรีตะวันตก</h3>
<table><tr><th>ยุค</th><th>ช่วงเวลา (โดยประมาณ)</th><th>ลักษณะเด่น / คีตกวี</th></tr>
<tr><td>ยุคกลาง</td><td>~ถึง 1450</td><td>Gregorian chant (monophony), ดนตรีศาสนา</td></tr>
<tr><td>เรอเนซองส์</td><td>1450–1600</td><td>Polyphony เสียงร้องเป็นหลัก · Palestrina, Josquin</td></tr>
<tr><td>บาโรก</td><td>1600–1750</td><td>Basso continuo, fugue, concerto grosso, opera เกิดขึ้น · Bach, Handel, Vivaldi</td></tr>
<tr><td>คลาสสิก</td><td>1750–1820</td><td>สมดุล ชัดเจน sonata form, symphony, string quartet · Haydn, Mozart, (Beethoven ช่วงต้น)</td></tr>
<tr><td>โรแมนติก</td><td>1820–1900</td><td>อารมณ์ program music ชาตินิยม · Chopin, Schumann, Liszt, Wagner, Tchaikovsky, Brahms</td></tr>
<tr><td>ศตวรรษที่ 20</td><td>1900–</td><td>Impressionism (Debussy, Ravel) · 12 เสียง (Schoenberg) · Stravinsky · Minimalism (Reich, Glass) · Jazz</td></tr></table>
<h3>เครื่องดนตรีในวงออร์เคสตรา</h3>
<ul><li><b>เครื่องสาย:</b> Violin, Viola, Cello, Double bass (+ Harp)</li>
<li><b>เครื่องลมไม้:</b> Flute/Piccolo (ไม่มีลิ้น) · Clarinet, Saxophone (ลิ้นเดี่ยว) · Oboe, Bassoon (ลิ้นคู่)</li>
<li><b>เครื่องลมทองเหลือง:</b> Trumpet, Horn, Trombone, Tuba</li>
<li><b>เครื่องกระทบ:</b> มีระดับเสียง (Timpani, Xylophone, Glockenspiel) · ไม่มีระดับเสียง (Snare, Cymbals, Bass drum)</li></ul>
<p><b>เครื่องทรานสโพส:</b> Clarinet in B♭ เสียงจริงต่ำกว่าที่เขียน M2 · Horn in F ต่ำกว่า P5 · Alto sax in E♭ ต่ำกว่า M6</p>
<h3>สังคีตลักษณ์และประเภทเพลง</h3>
<ul><li>Binary AB · Ternary ABA · Rondo ABACA · Theme and variations</li>
<li>Sonata form: Exposition – Development – Recapitulation (– Coda)</li>
<li>Symphony (4 ท่อน) · Concerto (เดี่ยว + วง, 3 ท่อน, มี cadenza) · Fugue · Opera (aria, recitative) · Oratorio (ไม่มีการแสดง)</li></ul>
<h3>ประวัติดนตรีไทยที่ควรรู้</h3>
<ul><li><b>รัชกาลที่ 2</b> ทรงซอสามสาย พระราชนิพนธ์เพลงบุหลันลอยเลื่อน</li>
<li><b>หลวงประดิษฐไพเราะ (ศร ศิลปบรรเลง)</b> ปรมาจารย์ระนาดเอก นักประพันธ์เพลงไทย (ภาพยนตร์ “โหมโรง”)</li>
<li><b>พระเจนดุริยางค์ (ปิติ วาทยะกร)</b> ประพันธ์ทำนองเพลงชาติไทย วางรากฐานดนตรีสากลในไทย</li>
<li><b>รัชกาลที่ 9</b> เพลงพระราชนิพนธ์เพลงแรก “แสงเทียน” (พ.ศ. 2489)</li>
<li>เพลงสาธุการ = เพลงแรกที่เรียนปี่พาทย์ ใช้บูชาพระรัตนตรัย/ไหว้ครู</li></ul>
<h3>เครื่องดนตรีไทย: ดีด สี ตี เป่า</h3>
<table><tr><th>ประเภท</th><th>ภาคกลาง</th><th>พื้นบ้าน</th><th>เทียบสากล</th></tr>
<tr><td>ดีด</td><td>จะเข้ กระจับปี่</td><td>ซึง (เหนือ) พิณ (อีสาน)</td><td>กีตาร์ ฮาร์ป</td></tr>
<tr><td>สี</td><td>ซอด้วง ซออู้ ซอสามสาย</td><td>สะล้อ (เหนือ)</td><td>ไวโอลิน วิโอลา เชลโล</td></tr>
<tr><td>ตี</td><td>ระนาด ฆ้อง ฉิ่ง ตะโพน กลองทัด</td><td>โปงลาง (อีสาน) ทับ/โทน (ใต้)</td><td>ไซโลโฟน ทิมปานี</td></tr>
<tr><td>เป่า</td><td>ปี่ใน ขลุ่ย</td><td>แคน (อีสาน ลิ้นโลหะ)</td><td>ขลุ่ย≈รีคอร์ดเดอร์ · ปี่≈โอโบ</td></tr></table>
<p><b>หน้าที่ในวง:</b> ระนาดเอกนำวง · ฆ้องวงใหญ่ดำเนินทำนองหลัก (ลูกฆ้อง) · ฉิ่งคุมจังหวะ · ตะโพน/กลองบอกหน้าทับ</p>
<h3>วงดนตรีไทย</h3>
<ul><li><b>ปี่พาทย์เครื่องห้า:</b> ปี่ใน ระนาดเอก ฆ้องวงใหญ่ ตะโพน กลองทัด (+ฉิ่ง) → เครื่องคู่ → เครื่องใหญ่</li>
<li><b>ปี่พาทย์ไม้แข็ง</b> (เสียงคม กลางแจ้ง) · <b>ไม้นวม</b> (เสียงนุ่ม ใช้ขลุ่ยแทนปี่ เพิ่มซออู้)</li>
<li><b>วงเครื่องสาย:</b> ซอด้วง ซออู้ จะเข้ ขลุ่ย + โทน รำมะนา ฉิ่ง · <b>วงมโหรี</b> = ครบ ดีด สี ตี เป่า</li>
<li><b>ปี่พาทย์นางหงส์ / ปี่พาทย์มอญ</b> = ใช้ในงานศพ</li></ul>
<h3>ระดับของการฟัง (Aaron Copland)</h3>
<p>1) <b>Sensuous</b> ฟังเพลิน ๆ ทางผัสสะ · 2) <b>Expressive</b> รับรู้อารมณ์ · 3) <b>Sheerly musical</b> วิเคราะห์องค์ประกอบ · ฟังผ่านหู (passive) vs ตั้งใจฟัง (active)</p>
<h3>หลักการปฏิบัติทักษะดนตรี</h3>
<p>ฝึกช้ากับเมโทรนอมแล้วเพิ่มความเร็ว · หายใจด้วยกะบังลม · ตั้งเสียงก่อนรวมวง ฟังกันและดูวาทยกร · ดนตรีไทย: ไหว้ครูก่อนเรียน ไม่ก้าวข้ามเครื่องดนตรี</p>
<h3>ดนตรีกับสังคม</h3>
<table><tr><th>เพลง</th><th>ใช้เมื่อ</th></tr>
<tr><td>มหาชัย</td><td>ประธาน/บุคคลสำคัญมาถึง (ต้อนรับ)</td></tr>
<tr><td>มหาฤกษ์</td><td>ประธานกล่าวเปิดงาน / พิธีมงคล</td></tr>
<tr><td>สามัคคีชุมนุม</td><td>ปิดงาน</td></tr>
<tr><td>เพลงชาติ</td><td>08.00 และ 18.00 น.</td></tr></table>
<p>ลิขสิทธิ์เพลง: คุ้มครองตลอดอายุผู้สร้างสรรค์ + 50 ปี · ดนตรีบำบัด · ดนตรีพื้นบ้านสืบทอดวัฒนธรรม (โนรา–ใต้, หมอลำ/แคน–อีสาน, สะล้อ ซอ ซึง–เหนือ)</p>`,
        sets: [
          { id: 'history', title: 'ประวัติและวรรณคดีดนตรี (สากลและไทย)', source: [{ bank: 'tpat_history', tags: ['ประวัติและวรรณคดีดนตรี'] }] },
          { id: 'instruments', title: 'เครื่องดนตรี วงดนตรี และแหล่งกำเนิดเสียง', source: [{ bank: 'tpat_history', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'] }, { bank: 'tpat_theory', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'] }] },
          { id: 'listening', title: 'ระดับของการฟัง และหลักการปฏิบัติทักษะดนตรี', source: [{ bank: 'tpat_history', tags: ['ระดับของการฟัง', 'หลักการปฏิบัติทักษะดนตรี'] }, { bank: 'tpat_theory', tags: ['หลักการปฏิบัติทักษะดนตรี'] }] },
          { id: 'society', title: 'ดนตรีกับสังคมและการประยุกต์ใช้', source: [{ bank: 'tpat_history', tags: ['ดนตรีกับสังคม'] }] },
        ],
      },
      {
        id: 'ear',
        title: 'โสตทักษะ (เสริม)',
        desc: 'ข้อสอบจริงเป็นกระดาษ ไม่มีส่วนฟังเสียง — บทนี้ช่วยให้เข้าใจเสียงของขั้นคู่ คอร์ด จังหวะ ซึ่งทำให้ตอบข้อทฤษฎีได้แม่นขึ้น (ใส่หูฟังจะชัดที่สุด)',
        lesson: `
<h3>เทคนิคจำเสียงขั้นคู่ด้วยเพลงที่คุ้นหู</h3>
<table><tr><th>ขั้นคู่</th><th>ความรู้สึก / วิธีจำ</th></tr>
<tr><td>m2</td><td>ตึงเครียด เหมือนเพลงธีมหนัง Jaws</td></tr>
<tr><td>M2</td><td>โด–เร เหมือน “py–Birth” ใน Happy Birthday</td></tr>
<tr><td>m3</td><td>เศร้าเล็กน้อย ต้นเพลง Greensleeves</td></tr>
<tr><td>M3</td><td>สดใส โด–มี</td></tr>
<tr><td>P4</td><td>ประกาศ ฮึกเหิม ต้นเพลง Here Comes the Bride</td></tr>
<tr><td>ไทรโทน</td><td>ไม่มั่นคง ฟังแปร่ง ๆ (The Simpsons)</td></tr>
<tr><td>P5</td><td>โล่ง กว้าง เหมือนต้นเพลง Star Wars</td></tr>
<tr><td>M6</td><td>อบอุ่น “My Bonnie”</td></tr>
<tr><td>P8</td><td>เสียงเดียวกันแต่สูงขึ้น “Some-where (over the rainbow)”</td></tr></table>
<h3>ชนิดคอร์ด</h3>
<p><b>Major</b> สดใส มั่นคง · <b>Minor</b> เศร้า มืด · <b>Diminished</b> ตึง อึดอัด เล็ก · <b>Augmented</b> ลอย ๆ ค้าง ไม่จบ</p>
<h3>บันไดเสียงไมเนอร์</h3>
<p>Natural ฟังเรียบ ๆ · Harmonic มีช่วงกว้าง “แขก ๆ” ระหว่างขั้น 6–7 · Melodic ขาขึ้นช่วงบนฟังคล้ายเมเจอร์</p>
<h3>การฟังจังหวะ</h3>
<p>หาจังหวะหนัก (จังหวะที่ 1) แล้วนับ “1 2 / 1 2 3 / 1 2 3 4” จนกลับมาเจอเสียงหนักครั้งต่อไป</p>`,
        sets: [
          { id: 'ear-interval', title: 'ฟังขั้นคู่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['earInterval'], n: 12 }] },
          { id: 'ear-chord', title: 'ฟังชนิดคอร์ด', source: [{ gen: ['earChord'], n: 10 }] },
          { id: 'ear-scale', title: 'ฟังบันไดเสียงเมเจอร์/ไมเนอร์', source: [{ gen: ['earScale'], n: 8 }] },
          { id: 'ear-meter', title: 'ฟังอัตราจังหวะ', source: [{ gen: ['earMeter'], n: 8 }] },
          { id: 'ear-cadence', title: 'ฟังเคเดนซ์', source: [{ gen: ['earCadence'], n: 8 }] },
        ],
      },
      {
        id: 'mock',
        title: 'ข้อสอบเสมือนจริง',
        desc: 'รูปแบบเดียวกับสนามจริง: ส่วนที่ 1 ก่อน แล้วตามด้วยส่วนที่ 2 · ปรนัย 4 ตัวเลือก · จับเวลา',
        sets: [
          {
            id: 'mock-mini', title: 'ข้อสอบย่อย 20 ข้อ (25 นาที)', exam: true, ordered: true, timeLimitMin: 25,
            source: [
              { part: 1, bank: 'tpat_theory', tags: ['จังหวะ'], n: 2 }, { part: 1, bank: 'tpat_theory', tags: ['ทำนอง'], n: 1 }, { part: 1, gen: ['noteReading', 'intervalVisual', 'keySignature'], n: 1 },
              { part: 1, bank: 'tpat_theory', tags: ['เสียงประสาน'], n: 1 }, { part: 1, bank: 'tpat_theory', tags: ['รูปพรรณ'], n: 1 }, { part: 1, bank: 'tpat_theory', tags: ['สีสันของเสียง'], n: 1 },
              { part: 1, bank: 'tpat_theory', tags: ['ลักษณะของเสียง'], n: 1 }, { part: 1, bank: 'tpat_theory', tags: ['รูปแบบ'], n: 1 }, { part: 1, bank: 'tpat_history', tags: ['รูปแบบ'], n: 1 },
              { part: 2, bank: 'tpat_history', tags: ['ประวัติและวรรณคดีดนตรี'], n: 3 }, { part: 2, bank: 'tpat_history', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], n: 3 },
              { part: 2, bank: 'tpat_history', tags: ['ระดับของการฟัง'], n: 1 }, { part: 2, bank: 'tpat_history', tags: ['หลักการปฏิบัติทักษะดนตรี'], n: 1 }, { part: 2, bank: 'tpat_history', tags: ['ดนตรีกับสังคม'], n: 2 },
            ],
          },
          {
            id: 'mock-full', title: 'ข้อสอบเต็ม 50 ข้อ (60 นาที)', exam: true, ordered: true, timeLimitMin: 60,
            source: [
              { part: 1, bank: 'tpat_theory', tags: ['จังหวะ'], n: 4 }, { part: 1, bank: 'tpat_theory', tags: ['ทำนอง'], n: 3 }, { part: 1, gen: ['noteReading', 'intervalVisual', 'keySignature'], n: 2 },
              { part: 1, bank: 'tpat_theory', tags: ['เสียงประสาน'], n: 2 }, { part: 1, gen: ['chordVisual'], n: 1 }, { part: 1, bank: 'tpat_theory', tags: ['รูปพรรณ'], n: 3 },
              { part: 1, bank: 'tpat_theory', tags: ['สีสันของเสียง'], n: 3 }, { part: 1, bank: 'tpat_theory', tags: ['ลักษณะของเสียง'], n: 3 },
              { part: 1, bank: 'tpat_theory', tags: ['รูปแบบ'], n: 2 }, { part: 1, bank: 'tpat_history', tags: ['รูปแบบ'], n: 2 },
              { part: 2, bank: 'tpat_history', tags: ['ประวัติและวรรณคดีดนตรี'], n: 7 }, { part: 2, bank: 'tpat_history', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], n: 7 },
              { part: 2, bank: 'tpat_history', tags: ['ระดับของการฟัง'], n: 3 }, { part: 2, bank: 'tpat_history', tags: ['หลักการปฏิบัติทักษะดนตรี'], n: 2 }, { part: 2, bank: 'tpat_theory', tags: ['หลักการปฏิบัติทักษะดนตรี'], n: 2 },
              { part: 2, bank: 'tpat_history', tags: ['ดนตรีกับสังคม'], n: 4 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'abrsm',
    title: 'ทฤษฎีดนตรี ABRSM Grade 5',
    short: 'ABRSM G5',
    desc: 'เรียนทีละบทตามหลักสูตร ABRSM 2020 ครบ 9 บท แต่ละบทมีคำอธิบาย ภาพโน้ต เกร็ดช่วยจำ และแบบฝึกหัดรูปแบบเดียวกับข้อสอบจริง ปิดท้ายด้วยข้อสอบจำลอง 75 คะแนน 7 ส่วน (โจทย์ภาษาอังกฤษแบบสนามจริง เฉลยไทยทีละขั้น แต่งขึ้นใหม่ทั้งหมด)',
    color: '#2d6cf6',
    units: [
      {
        id: 'g5-rhythm',
        title: 'บทที่ 1 Rhythm — อัตราจังหวะไม่ปกติ การจับกลุ่ม quintuplet และ sextuplet',
        desc: '5/4 7/4 5/8 7/8 · จับกลุ่มโน้ตและตัวหยุด · เขียนใหม่ระหว่าง simple กับ compound · quintuplet และ sextuplet (ข้อสอบส่วนที่ 1 · 10 คะแนน)',
        sets: [
          { id: 'g5-timesig', title: 'Exercise 1 · อัตราจังหวะของห้อง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 1.1', source: [{ gen: ['g5TimeSigBar'], n: 12 }, { bank: 'abrsm5', tags: ['Rhythm & metre'], subs: ['timesig'] }] },
          { id: 'g5-grouping', title: 'Exercise 2 · ห้องใดจับกลุ่มถูก และตัวหยุดเขียนถูกไหม', desc: 'แบบข้อ 1.4 และ 1.5', source: [{ bank: 'abrsm5', tags: ['Rhythm & metre'], subs: ['grouping', 'rests'] }] },
          { id: 'g5-rewrite', title: 'Exercise 3 · เขียนใหม่ระหว่าง simple กับ compound และ tuplet', desc: 'แบบข้อ 1.2', source: [{ bank: 'abrsm5', tags: ['Rhythm & metre'], subs: ['rewrite', 'tuplet'] }] },
          { id: 'g5-rhythm-set', title: 'Exercise 4 · เติมตัวเลขและคำถามรวมเรื่องจังหวะ', desc: 'แบบข้อ 1.3', source: [{ bank: 'abrsm5', tags: ['Rhythm & metre'], subs: ['count', 'general'] }] },
        ],
      },
      {
        id: 'g5-pitch',
        title: 'บทที่ 2 Pitch (Part 1) — กุญแจเทเนอร์ และการย้าย octave ระหว่างกุญแจ',
        desc: 'อ่านโน้ต 4 กุญแจในทุกคีย์ของเกรด · เขียนทำนองเดิมต่ำลงหรือสูงขึ้น 1–2 octave ในกุญแจอื่น · enharmonic (ข้อสอบส่วนที่ 2)',
        sets: [
          { id: 'g5-clefs', title: 'Exercise 1 · อ่านโน้ต 4 กุญแจ', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['g5NoteClefs'], n: 12 }, { bank: 'abrsm5', tags: ['Clefs & pitch'], subs: ['tenor'] }] },
          { id: 'g5-octave', title: 'Exercise 2 · เทียบห้อง A B C ที่เขียนใหม่ในกุญแจอื่น', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.4 และ 7.1', source: [{ gen: ['g5OctaveCompare'], n: 8 }] },
          { id: 'g5-pitch-set', title: 'Exercise 3 · enharmonic และคำถามเรื่องกุญแจ', source: [{ gen: ['g5Enharmonic'], n: 5 }, { bank: 'abrsm5', tags: ['Clefs & pitch'], subs: ['general', 'enharmonic'] }] },
        ],
      },
      {
        id: 'g5-transp',
        title: 'บทที่ 3 Pitch (Part 2) — ทดเสียง major 2nd, minor 3rd, perfect 5th และเครื่องทดเสียง',
        desc: 'หา key signature ใหม่ · ทดเสียงทำนองที่มีเครื่องหมายจร · เครื่องใน B♭, A และ F (ข้อสอบส่วนที่ 2 ข้อ 2.3 มี 5 คะแนน)',
        sets: [
          { id: 'g5-keytrans', title: 'Exercise 1 · ย้ายกุญแจเสียง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['g5KeyTranspose'], n: 10 }] },
          { id: 'g5-transcheck', title: 'Exercise 2 · ตรวจฉบับทดเสียงของเครื่องทดเสียง', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 2.3', source: [{ gen: ['g5TransposeCheck'], n: 8 }] },
          { id: 'g5-transpose', title: 'Exercise 3 · เครื่องทดเสียงและการทดเสียง', source: [{ bank: 'abrsm5', tags: ['Transposition'] }] },
        ],
      },
      {
        id: 'g5-keys',
        title: 'บทที่ 4 Keys & Scales — คีย์ถึง 6 ชาร์ป 6 แฟลต บันไดเสียงทุกแบบ และวงจรคู่ 5',
        desc: 'F♯/G♭ major และ D♯/E♭ minor · harmonic, melodic และ chromatic scale · ชื่อขั้นของบันไดเสียง · หาคีย์ของทำนอง (ข้อสอบส่วนที่ 3 · 15 คะแนน)',
        sets: [
          { id: 'g5-keysig', title: 'Exercise 1 · key signatures', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.1–3.2', source: [{ gen: ['g5KeySig'], n: 8 }, { bank: 'abrsm5', tags: ['Keys & scales'], subs: ['keysigpic'] }] },
          { id: 'g5-melodykey', title: 'Exercise 2 · คีย์ของทำนอง และเติมโน้ตให้ครบบันไดเสียง', desc: 'แบบข้อ 3.3–3.4', source: [{ bank: 'abrsm5', tags: ['Keys & scales'], subs: ['melodykey', 'complete'] }] },
          { id: 'g5-clefscale', title: 'Exercise 3 · เลือกกุญแจให้เป็นบันไดเสียงไมเนอร์ และ chromatic scale', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.5–3.6', source: [{ gen: ['g5ClefForScale'], n: 6 }, { bank: 'abrsm5', tags: ['Keys & scales'], subs: ['chromatic'] }] },
          { id: 'g5-degree', title: 'Exercise 4 · ชื่อขั้นของบันไดเสียง จริงหรือเท็จ', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 3.7', source: [{ gen: ['g5DegreeTF'], n: 10 }] },
          { id: 'g5-keys-set', title: 'Exercise 5 · คำถามรวมเรื่องคีย์และบันไดเสียง', source: [{ bank: 'abrsm5', tags: ['Keys & scales'], subs: ['general'] }] },
        ],
      },
      {
        id: 'g5-ivl',
        title: 'บทที่ 5 Intervals — ขั้นคู่ทุกชนิด มีหรือไม่มี key signature และ compound intervals',
        desc: 'perfect major minor augmented diminished · ขั้นคู่โครมาติก · compound intervals ถึงคู่ 13 (ข้อสอบส่วนที่ 4 · 10 คะแนน)',
        sets: [
          { id: 'g5-intervals', title: 'Exercise 1 · ตั้งชื่อขั้นคู่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 4.1', source: [{ gen: ['g5Interval', 'g5IntervalKeyed'], n: 12 }] },
          { id: 'g5-ivltype', title: 'Exercise 2 · ชนิดของขั้นคู่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 4.2', source: [{ gen: ['g5IntervalType'], n: 8 }] },
          { id: 'g5-ivlbuild', title: 'Exercise 3 · หาโน้ตบนของขั้นคู่ที่กำหนด', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 4.3', source: [{ gen: ['g5IntervalBuild'], n: 8 }] },
          { id: 'g5-ivl-set', title: 'Exercise 4 · ขั้นคู่โครมาติกและ compound', source: [{ bank: 'abrsm5', tags: ['Intervals'] }] },
        ],
      },
      {
        id: 'g5-chords',
        title: 'บทที่ 6 Chords — คอร์ด I II IV V การพลิกกลับ เคเดนซ์ และการเลือกคอร์ดให้ทำนอง',
        desc: 'คอร์ด supertonic (II) · a b c · perfect plagal imperfect · เลือกคอร์ดที่จุดเคเดนซ์ในคีย์ C G D F (ข้อสอบส่วนที่ 5 · 10 คะแนน)',
        sets: [
          { id: 'g5-chordname', title: 'Exercise 1 · ตั้งชื่อคอร์ดในคีย์ (Ia Ib Ic IIa …)', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 5.3', source: [{ gen: ['g5ChordInKey'], n: 10 }, { bank: 'abrsm5', tags: ['Chords & cadences'], subs: ['passage'] }] },
          { id: 'g5-cadname', title: 'Exercise 2 · ตั้งชื่อเคเดนซ์', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 5.2', source: [{ gen: ['g5CadenceName'], n: 8 }] },
          { id: 'g5-cadchords', title: 'Exercise 3 · เลือกคอร์ดให้โน้ตที่จุดเคเดนซ์', desc: 'โจทย์สุ่มใหม่ทุกครั้ง คีย์ C G D F แบบข้อ 5.1', source: [{ gen: ['g5CadenceChords'], n: 8 }] },
          { id: 'g5-chords-set', title: 'Exercise 4 · คำถามรวมเรื่องคอร์ดและเคเดนซ์', source: [{ bank: 'abrsm5', tags: ['Chords & cadences'], subs: ['general', 'cadence'] }] },
        ],
      },
      {
        id: 'g5-instr',
        title: 'บทที่ 7 Terms, Signs & Instruments (Part 1) — เครื่องดนตรีใหม่ เครื่องทดเสียง และเสียงร้อง',
        desc: 'harp piccolo cor anglais และเครื่องกระทบใหม่ · ลิ้นเดี่ยว ลิ้นคู่ · definite / indefinite pitch · เสียงร้อง 6 ประเภท · open score และ short score (ข้อสอบส่วนที่ 6)',
        sets: [
          { id: 'g5-instrtf', title: 'Exercise 1 · เครื่องดนตรีและเสียงร้อง จริงหรือเท็จ', desc: 'โจทย์สุ่มใหม่ทุกครั้ง แบบข้อ 6.3', source: [{ gen: ['g5InstrTF'], n: 12 }] },
          { id: 'g5-instr-set', title: 'Exercise 2 · เครื่องดนตรีในวงออร์เคสตราและเสียงร้อง', source: [{ bank: 'abrsm5', tags: ['Instruments'] }] },
        ],
      },
      {
        id: 'g5-terms',
        title: 'บทที่ 8 Terms, Signs & Instruments (Part 2) — ornaments ที่เขียนออกมา ศัพท์อิตาเลียน เยอรมัน และเปียโน',
        desc: 'trill mordent turn acciaccatura appoggiatura ที่เขียนเป็นโน้ตเต็ม · ศัพท์ใหม่ของ Grade 5 · ศัพท์และเครื่องหมายของเปียโน (ข้อสอบส่วนที่ 6 · 10 คะแนน)',
        sets: [
          { id: 'g5-ornaments', title: 'Exercise 1 · ornaments ที่เขียนออกมาเป็นโน้ต', desc: 'แบบข้อ 6.2', source: [{ bank: 'abrsm5', tags: ['Terms & signs'], subs: ['ornament'] }] },
          { id: 'g5-terms-set', title: 'Exercise 2 · ศัพท์อิตาเลียน ฝรั่งเศส เยอรมัน และศัพท์เปียโน', desc: 'แบบข้อ 6.1', source: [{ bank: 'abrsm5', tags: ['Terms & signs'], subs: ['term'] }] },
        ],
      },
      {
        id: 'g5-context',
        title: 'บทที่ 9 Music in Context — อ่านเพลงแล้วตอบ',
        desc: 'เพลงสั้น 4 ชิ้น (แต่งขึ้นใหม่) พร้อมคำถามแบบข้อสอบ: เทียบห้องที่เขียนใหม่ จริงหรือเท็จ เครื่องดนตรีที่เหมาะ นับโน้ต และเติมตัวเลข (ข้อสอบส่วนที่ 7 · 10 คะแนน)',
        sets: [
          { id: 'g5-context-set', title: 'Exercise 1–4 · เพลงสั้น 4 ชิ้นพร้อมคำถาม', source: [{ bank: 'abrsm5', tags: ['Music in context'] }] },
        ],
      },
      {
        id: 'g5-mock',
        title: 'Practice Exam Paper — ข้อสอบจำลอง 75 คะแนน',
        desc: '7 ส่วนเรียงเหมือนข้อสอบจริง: 1 Rhythm 10 · 2 Pitch 10 · 3 Keys and Scales 15 · 4 Intervals 10 · 5 Chords 10 · 6 Terms, Signs and Instruments 10 · 7 Music in Context 10 (ข้อละ 1 คะแนน) เวลา 2 ชั่วโมงเท่าสนามจริง ผ่านที่ 50 · Merit 60 · Distinction 65',
        sets: [
          {
            id: 'g5-mock-full', title: 'Practice Exam Paper · 75 ข้อ 75 คะแนน (120 นาที)', exam: true, ordered: true, timeLimitMin: 120,
            source: [
              { part: '1 Rhythm', gen: ['g5TimeSigBar'], n: 3 }, { part: '1 Rhythm', bank: 'abrsm5', tags: ['Rhythm & metre'], subs: ['grouping', 'rests', 'rewrite'], n: 4 }, { part: '1 Rhythm', bank: 'abrsm5', tags: ['Rhythm & metre'], subs: ['count', 'tuplet', 'general', 'timesig'], n: 3 },
              { part: '2 Pitch', gen: ['g5NoteClefs'], n: 2 }, { part: '2 Pitch', gen: ['g5Enharmonic'], n: 1 }, { part: '2 Pitch', gen: ['g5TransposeCheck'], n: 2 }, { part: '2 Pitch', gen: ['g5OctaveCompare'], n: 2 }, { part: '2 Pitch', bank: 'abrsm5', tags: ['Transposition', 'Clefs & pitch'], n: 3 },
              { part: '3 Keys and Scales', gen: ['g5KeySig'], n: 3 }, { part: '3 Keys and Scales', gen: ['g5DegreeTF'], n: 3 }, { part: '3 Keys and Scales', gen: ['g5ClefForScale'], n: 2 }, { part: '3 Keys and Scales', bank: 'abrsm5', tags: ['Keys & scales'], subs: ['melodykey', 'chromatic', 'complete'], n: 5 }, { part: '3 Keys and Scales', bank: 'abrsm5', tags: ['Keys & scales'], n: 2 },
              { part: '4 Intervals', gen: ['g5Interval', 'g5IntervalKeyed'], n: 4 }, { part: '4 Intervals', gen: ['g5IntervalType'], n: 2 }, { part: '4 Intervals', gen: ['g5IntervalBuild'], n: 2 }, { part: '4 Intervals', bank: 'abrsm5', tags: ['Intervals'], n: 2 },
              { part: '5 Chords', gen: ['g5CadenceChords'], n: 3 }, { part: '5 Chords', gen: ['g5CadenceName'], n: 2 }, { part: '5 Chords', gen: ['g5ChordInKey'], n: 2 }, { part: '5 Chords', bank: 'abrsm5', tags: ['Chords & cadences'], subs: ['passage'], n: 2 }, { part: '5 Chords', bank: 'abrsm5', tags: ['Chords & cadences'], n: 1 },
              { part: '6 Terms, Signs and Instruments', bank: 'abrsm5', tags: ['Terms & signs'], subs: ['term'], n: 3 }, { part: '6 Terms, Signs and Instruments', bank: 'abrsm5', tags: ['Terms & signs'], subs: ['ornament'], n: 2 }, { part: '6 Terms, Signs and Instruments', gen: ['g5InstrTF'], n: 3 }, { part: '6 Terms, Signs and Instruments', bank: 'abrsm5', tags: ['Instruments'], n: 2 },
              { part: '7 Music in Context', bank: 'abrsm5', tags: ['Music in context'], n: 10 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'uni',
    title: 'เตรียมสอบตรงคณะดนตรี (ดนตรีตะวันตก)',
    short: 'สอบตรง',
    desc: 'ทฤษฎีเชิงลึก โสตทักษะแบบสอบตรง ประวัติดนตรีตะวันตก และการเตรียมสอบปฏิบัติ/สัมภาษณ์ — มหิดล เกษตรศาสตร์ จุฬาฯ ศิลปากร มศว',
    color: '#8b5cf6',
    units: [
      {
        id: 'u-theory',
        title: 'ทฤษฎีดนตรีเชิงลึก',
        desc: 'คอร์ด 7 · figured bass · การประสานเสียง 4 แนว · โน้ตนอกคอร์ด · secondary dominant · การเปลี่ยนคีย์ · โหมด · สังคีตลักษณ์',
        lesson: `
<h3>1. คอร์ดเซเวนท์ 5 ชนิด</h3>
<table><tr><th>ชนิด</th><th>สูตร</th><th>ตัวอย่างจาก C</th><th>พบที่</th></tr>
<tr><td>Major 7th (Δ7)</td><td>M triad + M7</td><td>C E G B</td><td>I7, IV7 ในเมเจอร์</td></tr>
<tr><td>Dominant 7th (7)</td><td>M triad + m7</td><td>C E G B♭</td><td>V7</td></tr>
<tr><td>Minor 7th (m7)</td><td>m triad + m7</td><td>C E♭ G B♭</td><td>ii7, iii7, vi7</td></tr>
<tr><td>Half-dim (ø7)</td><td>dim triad + m7</td><td>C E♭ G♭ B♭</td><td>viiø7 ในเมเจอร์, iiø7 ในไมเนอร์</td></tr>
<tr><td>Diminished (°7)</td><td>dim triad + d7</td><td>C E♭ G♭ B𝄫</td><td>vii°7 ในไมเนอร์</td></tr></table>
<h3>2. Figured bass</h3>
<p>ทรัยแอด: <b>5/3</b> (root) · <b>6</b> (1st inv.) · <b>6/4</b> (2nd inv.) · คอร์ด 7: <b>7</b> · <b>6/5</b> · <b>4/3</b> · <b>4/2</b> (เบส = ราก / ขั้น 3 / ขั้น 5 / ขั้น 7)</p>
<h3>3. กฎการประสานเสียง 4 แนว (SATB)</h3>
<ul><li>ห้ามคู่ 5 ขนาน คู่ 8 ขนาน (และคู่ 5/8 ซ่อน ในแนวนอก)</li>
<li>S–A และ A–T ห่างไม่เกิน 1 ช่วงทบ · T–B ห่างได้มากกว่า · ห้ามแนวไขว้กัน</li>
<li>Leading note ขึ้นไป tonic · 7th ของคอร์ดลงทีละขั้น · ห้ามซ้ำ leading note</li>
<li>ซ้ำรากใน root position · ค้างโน้ตร่วม · แนวในเดินใกล้ที่สุด · เบสสวนทางกับโซปราโนดีที่สุด</li></ul>
<h3>4. โน้ตนอกคอร์ด</h3>
<p><b>Passing</b> เดินผ่านทิศเดียว · <b>Auxiliary</b> ไปแล้วกลับ · <b>Suspension</b> เตรียม–ค้าง–คลี่คลายลง (4–3, 7–6, 9–8) · <b>Appoggiatura</b> กระโดดเข้าบนจังหวะหนัก · <b>Anticipation</b> มาก่อนเวลา · <b>Pedal</b> เบสค้าง</p>
<h3>5. คอร์ดโครมาติก</h3>
<p><b>Secondary dominant</b> V/V, V7/IV… = คอร์ด V ของคอร์ดปลายทาง (มีโน้ตนอกคีย์เป็น leading note ชั่วคราว) · <b>Neapolitan 6th</b> = ♭II ใน 1st inversion → V · <b>Augmented 6th</b> (It/Fr/Ger) = ♭6 ในเบส + ♯4 ด้านบน → V</p>
<h3>6. Cadence ครบชุด</h3>
<p>Perfect V–I · Plagal IV–I · Imperfect …–V · Interrupted V–vi · Phrygian ivb–V (ไมเนอร์) · Cadential 6-4: Ic–V–I</p>
<h3>7. การเปลี่ยนคีย์</h3>
<p>คีย์ใกล้ชิด = ต่างกันไม่เกิน 1 เครื่องหมาย (relative, dominant, subdominant และ relative ของมัน) · <b>Pivot chord</b> = คอร์ดที่มีในทั้งสองคีย์ · สังเกตโน้ตนอกคีย์ใหม่ + cadence ในคีย์ใหม่</p>
<h3>8. โหมดและบันไดเสียงอื่น</h3>
<p>Ionian (=major) · Dorian (minor + M6) · Phrygian (minor + m2) · Lydian (major + A4) · Mixolydian (major + m7) · Aeolian (=natural minor) · Locrian (m2 + d5) · Whole-tone (6 เสียง) · Pentatonic · Blues · Chromatic · 12-tone row</p>`,
        sets: [
          { id: 'u-review', title: 'ทบทวนพื้นฐาน (ระดับ ABRSM Grade 5)', desc: 'โจทย์ภาษาอังกฤษ', source: [{ bank: 'abrsm5', tags: ['Keys & scales', 'Intervals', 'Chords & cadences', 'Rhythm & metre'], n: 12 }, { gen: ['g5ChordInKey', 'g5Interval', 'g5KeySig', 'g5NoteClefs'], n: 8 }] },
          { id: 'u-seventh', title: 'คอร์ดเซเวนท์และ figured bass', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['uSeventh', 'uFiguredV7'], n: 12 }, { bank: 'uni_theory', tags: ['คอร์ดและการดำเนินคอร์ด'], n: 4 }] },
          { id: 'u-chromatic', title: 'การดำเนินคอร์ด คอร์ดโครมาติก และ cadence', source: [{ bank: 'uni_theory', tags: ['คอร์ดและการดำเนินคอร์ด'] }] },
          { id: 'u-voice', title: 'การประสานเสียง 4 แนวและโน้ตนอกคอร์ด', source: [{ bank: 'uni_theory', tags: ['การประสานเสียง 4 แนว', 'โน้ตนอกคอร์ด'] }] },
          { id: 'u-modulation', title: 'การเปลี่ยนกุญแจเสียง', source: [{ bank: 'uni_theory', tags: ['การเปลี่ยนกุญแจเสียง'] }] },
          { id: 'u-modes', title: 'บันไดเสียง โหมด และ 12 เสียง', source: [{ gen: ['uMode'], n: 8 }, { bank: 'uni_theory', tags: ['บันไดเสียงและโหมด'] }] },
          { id: 'u-form', title: 'สังคีตลักษณ์ การวิเคราะห์ และการอ่านสกอร์', source: [{ bank: 'uni_theory', tags: ['สังคีตลักษณ์และการวิเคราะห์', 'การอ่านสกอร์และทรานสโพส'] }] },
        ],
      },
      {
        id: 'u-ear',
        title: 'โสตทักษะแบบสอบตรง',
        desc: 'Dictation ทำนองและจังหวะ (เลือกตอบ) · ทางเดินคอร์ด · คอร์ด 7 · โหมด · ขั้นคู่ขาลง — ใส่หูฟังจะชัดที่สุด',
        lesson: `
<h3>รูปแบบโสตทักษะที่มักพบในการสอบตรง</h3>
<ul><li><b>Interval / Chord identification</b> — ฟังแล้วบอกชื่อขั้นคู่ (ขาขึ้น ขาลง พร้อมกัน) และชนิดคอร์ด (รวมคอร์ด 7)</li>
<li><b>Melodic dictation</b> — ฟังทำนองแล้วเขียนโน้ต (ในคอร์สนี้ฝึกแบบเลือกคำตอบ)</li>
<li><b>Rhythmic dictation</b> — ฟังแล้วเขียนจังหวะ</li>
<li><b>Harmonic dictation</b> — ฟังทางเดินคอร์ด/เบส แล้วบอกเลขโรมัน</li>
<li><b>Sight-singing</b> — ร้องโน้ตที่ไม่เคยเห็น (ฝึกเองด้วยการร้องโน้ตในแบบฝึกทำนองออกเสียง)</li></ul>
<h3>วิธีฝึก Melodic dictation</h3>
<ol><li>ฟังคอร์ดโทนิกแล้วร้อง “โด” ในใจให้ได้ก่อน</li>
<li>ฟังรอบแรกเพื่อจับ <b>รูปร่างทำนอง</b> (ขึ้น ลง ซ้ำ กระโดด)</li>
<li>รอบต่อไปหา <b>เสียงแรกและเสียงสุดท้าย</b> (มักเป็น โด มี ซอล)</li>
<li>เติมเสียงกลาง โดยร้องตามแล้วเทียบกับบันไดเสียง</li></ol>
<h3>วิธีฝึก Harmonic dictation</h3>
<p>ฟัง <b>เบส</b> ก่อน (โด = I, ฟา = IV, ซอล = V, ลา = vi, เร = ii) แล้วฟังคุณภาพคอร์ด (เมเจอร์สว่าง / ไมเนอร์มืด) · จำทางเดินยอดนิยม: I–IV–V–I · I–vi–IV–V · ii–V–I · I–V–vi–IV</p>
<h3>คอร์ดเซเวนท์ฟังแล้วรู้สึกอย่างไร</h3>
<p>maj7 สว่างนุ่ม ฝัน ๆ · dom7 อยากไปต่อ · m7 เศร้านุ่ม · ø7 มืด ลึกลับ · °7 ตึงมาก น่ากลัว</p>`,
        sets: [
          { id: 'u-ear-melody', title: 'Melodic dictation (เลือกตอบ)', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['uEarMelody'], n: 10 }] },
          { id: 'u-ear-rhythm', title: 'Rhythmic dictation (เลือกตอบ)', source: [{ gen: ['uEarRhythm'], n: 10 }] },
          { id: 'u-ear-prog', title: 'Harmonic dictation: ทางเดินคอร์ดและเคเดนซ์', source: [{ gen: ['uEarProgression', 'earCadence'], n: 10 }] },
          { id: 'u-ear-chords', title: 'คอร์ด 3 เสียงและคอร์ด 7', source: [{ gen: ['uEarSeventh', 'earChord'], n: 12 }] },
          { id: 'u-ear-intervals', title: 'ขั้นคู่ขาขึ้นและขาลง', source: [{ gen: ['earInterval', 'uEarIntervalDesc'], n: 14 }] },
          { id: 'u-ear-modes', title: 'บันไดเสียงและโหมด', source: [{ gen: ['uEarMode', 'earScale'], n: 10 }] },
        ],
      },
      {
        id: 'u-history',
        title: 'ประวัติดนตรีตะวันตก (เชิงลึก)',
        desc: 'ยุคกลางถึงศตวรรษที่ 21 · ผลงานสำคัญ · ประเภทเพลง · เครื่องดนตรีและการเรียบเรียง',
        lesson: `
<h3>เส้นเวลาและผลงานที่ต้องรู้</h3>
<table><tr><th>ยุค</th><th>คีตกวี / ผลงานสำคัญ</th></tr>
<tr><td>ยุคกลาง</td><td>Gregorian chant · Hildegard von Bingen · Guido d’Arezzo (บรรทัดเส้น, ut-re-mi) · Machaut (Ars Nova)</td></tr>
<tr><td>เรอเนซองส์</td><td>Josquin des Prez · Palestrina (Missa Papae Marcelli) · Madrigal และ word painting</td></tr>
<tr><td>บาโรก</td><td>Monteverdi (L’Orfeo 1607) · Corelli (concerto grosso) · Vivaldi (The Four Seasons, ritornello) · Bach (Well-Tempered Clavier, Brandenburg, Mass in B minor) · Handel (Messiah) · Purcell</td></tr>
<tr><td>คลาสสิก</td><td>Mannheim School · Haydn (London Symphonies, string quartet) · Mozart (Da Ponte operas, Clarinet Concerto K.622) · Beethoven 3 ช่วง</td></tr>
<tr><td>โรแมนติก</td><td>Schubert (Lied, Erlkönig, Winterreise) · Schumann · Chopin · Berlioz (Symphonie fantastique) · Liszt (symphonic poem) · Wagner (music drama, leitmotif, Tristan chord) · Verdi · Brahms (absolute music, ผลงานคลาริเน็ตสำหรับ Mühlfeld) · Tchaikovsky · Dvořák · Mahler · Puccini · R. Strauss</td></tr>
<tr><td>ศตวรรษที่ 20–21</td><td>Debussy (Faune) · Ravel · Stravinsky (Rite of Spring → Neoclassicism) · Schoenberg (Pierrot lunaire, 12-tone) · Berg · Webern · Bartók · Prokofiev · Shostakovich · Messiaen · Cage (4′33″) · Schaeffer (musique concrète) · Reich, Glass (minimalism)</td></tr></table>
<h3>คลาริเน็ต (สำหรับนักเรียนคลาริเน็ต)</h3>
<p>Denner พัฒนายุคแรก (~1700) · Boehm system (Klosé & Buffet) ใช้ทั่วโลก · Oehler system (เยอรมัน) · ผลงานสำคัญ: Mozart K.622/K.581 (Stadler) · Weber Concertos (Baermann) · Brahms Op. 114, 115, 120 (Mühlfeld) · Debussy Première Rhapsodie · Copland Concerto (Benny Goodman)</p>`,
        sets: [
          { id: 'u-hist-early', title: 'ยุคกลาง เรอเนซองส์ และบาโรก', source: [{ bank: 'uni_history', tags: ['ยุคกลางและเรอเนซองส์', 'บาโรก'] }] },
          { id: 'u-hist-classical', title: 'ยุคคลาสสิกและโรแมนติก', source: [{ bank: 'uni_history', tags: ['คลาสสิก', 'โรแมนติก'] }] },
          { id: 'u-hist-modern', title: 'ศตวรรษที่ 20–21', source: [{ bank: 'uni_history', tags: ['ศตวรรษที่ 20–21'] }] },
          { id: 'u-hist-instr', title: 'เครื่องดนตรีและการเรียบเรียง', source: [{ bank: 'uni_history', tags: ['เครื่องดนตรีและการเรียบเรียง'] }, { bank: 'uni_theory', tags: ['การอ่านสกอร์และทรานสโพส'] }] },
        ],
      },
      {
        id: 'u-audition',
        title: 'เตรียมสอบปฏิบัติและสัมภาษณ์',
        desc: 'สิ่งที่กรรมการดู การเลือกเพลง สเกล sight-reading แฟ้มสะสมผลงาน คำถามสัมภาษณ์ที่พบบ่อย และเช็กลิสต์วันสอบ',
        lesson: `
<h3>1. สิ่งที่กรรมการให้คะแนนในการสอบปฏิบัติ</h3>
<ul><li><b>พื้นฐานเทคนิค:</b> คุณภาพเสียง (tone) ความแม่นยำของระดับเสียง (intonation) จังหวะคงที่ การหายใจ/ท่าทาง</li>
<li><b>ความเป็นดนตรี:</b> การตีความ ความดัง-เบา การแบ่งวลี (phrasing) ความเข้าใจสไตล์ของแต่ละยุค</li>
<li><b>ความพร้อม:</b> เล่นต่อเนื่องไม่หยุด ฟื้นตัวจากความผิดพลาดได้ ความมั่นใจบนเวที</li></ul>
<h3>2. การเลือกบทเพลง</h3>
<ul><li>ส่วนใหญ่ขอ <b>2 บทที่ต่างกัน</b> (ต่างยุค ต่างอารมณ์ เช่น ช้า + เร็ว / คลาสสิก + โรแมนติกหรือศตวรรษที่ 20)</li>
<li>เลือกเพลงที่ <b>เล่นได้สบาย 90%</b> ดีกว่าเพลงยากที่เล่นไม่เรียบร้อย — เพลงยากที่หลุดบ่อยเสียคะแนนมากกว่า</li>
<li>ตัวอย่างคลาริเน็ต (ระดับ Grade 5–8): Mozart Concerto K.622 (ท่อน 1 หรือ 2) · Weber Concertino Op. 26 · Saint-Saëns Sonata · Finzi Five Bagatelles · Baermann/Rose Études · Stravinsky Three Pieces (สำหรับผู้มีพื้นแข็ง)</li>
<li>เตรียมโน้ตเปียโนประกอบ (ถ้ามี) และสำเนาโน้ตให้กรรมการ</li>
<li>จับเวลาให้อยู่ในกำหนด เช่น มหิดลกำหนดรวมไม่เกิน 12 นาทีสำหรับเครื่องลมไม้</li></ul>
<h3>3. สเกลและอาร์เปโจ</h3>
<ul><li>เตรียมครบอย่างน้อยถึง 4♯/4♭ (เกษตรศาสตร์กำหนดขั้นต่ำนี้) และควรได้ทุกคีย์ major + harmonic/melodic minor + chromatic</li>
<li>เล่นช่วงเสียงเต็มของเครื่อง (คลาริเน็ต: 2–3 ช่วงทบ) ด้วยความเร็วสม่ำเสมอ ทั้ง legato และ staccato</li>
<li>ฝึกกับเมโทรนอม เริ่ม ♩=60 เขบ็ต 2 ชั้น แล้วค่อยเพิ่ม</li></ul>
<h3>4. Sight-reading (อ่านโน้ตฉับพลัน)</h3>
<ol><li>ใช้เวลาดูก่อนเล่น (ปกติ 30 วินาที–1 นาที): ดูคีย์ อัตราจังหวะ ความเร็ว จุดยาก (accidental จังหวะซับซ้อน)</li>
<li>เลือกความเร็วที่ช้าพอจะเล่นได้ต่อเนื่อง</li>
<li><b>ห้ามหยุด</b> แม้ผิด — รักษาจังหวะสำคัญกว่าโน้ตทุกตัว</li>
<li>ฝึกทุกวันด้วยโน้ตใหม่ 1–2 หน้า (เช่น หนังสือ sight-reading ระดับ Grade 4–6)</li></ol>
<h3>5. แฟ้มสะสมผลงาน (Portfolio)</h3>
<ul><li>ประวัติการเรียนดนตรี ครูที่เรียน เครื่องดนตรีหลัก</li>
<li>ใบประกาศผลสอบเกรด (ABRSM / Trinity / TIME) — เรียงจากสูงสุดก่อน</li>
<li>รางวัลประกวด การแสดงคอนเสิร์ต วงที่เคยร่วม (พร้อมรูปภาพ/สูจิบัตร)</li>
<li>กิจกรรมที่แสดงความรับผิดชอบ เช่น หัวหน้าวง ครูสอนน้อง จิตอาสาดนตรี</li>
<li>ลิงก์วิดีโอการแสดง (ถ้าคณะอนุญาต) · ยาวตามที่กำหนด อ่านง่าย มีสารบัญ</li></ul>
<h3>6. คำถามสัมภาษณ์ที่พบบ่อย (และแนวตอบ)</h3>
<table><tr><th>คำถาม</th><th>แนวตอบที่ดี</th></tr>
<tr><td>ทำไมเลือกเรียนดนตรี / ทำไมเลือกที่นี่</td><td>เล่าประสบการณ์จริงที่จุดประกาย + จุดเด่นของหลักสูตร/อาจารย์ที่คณะนี้ (ศึกษามาก่อน)</td></tr>
<tr><td>เรียนจบแล้วอยากทำอะไร</td><td>เป้าหมายชัด เช่น นักดนตรีวงออร์เคสตรา ครูดนตรี นักวิชาการ และอธิบายว่าจะใช้ 4 ปีนี้อย่างไร</td></tr>
<tr><td>เพลงที่เล่นวันนี้ แต่งโดยใคร ยุคไหน มีลักษณะอย่างไร</td><td>รู้ชื่อเต็ม คีตกวี ปี ยุค สังคีตลักษณ์ และสิ่งที่พยายามสื่อในการตีความ</td></tr>
<tr><td>ฝึกซ้อมวันละกี่ชั่วโมง ฝึกอย่างไร</td><td>ตอบตามจริง แสดงระบบการซ้อม (warm-up สเกล étude เพลง) และวิธีแก้จุดอ่อน</td></tr>
<tr><td>นักดนตรี/คีตกวีที่ชื่นชอบ</td><td>ระบุชื่อและเหตุผลเชิงดนตรี (ไม่ใช่แค่ “เพราะดัง”)</td></tr>
<tr><td>จุดแข็ง–จุดอ่อนของตัวเอง</td><td>ยอมรับจุดอ่อนพร้อมบอกวิธีที่กำลังพัฒนา</td></tr></table>
<h3>7. เช็กลิสต์วันสอบ</h3>
<ul><li>บัตรประชาชน ใบสมัคร เอกสารที่คณะกำหนด · โน้ตเพลงตัวจริง + สำเนาให้กรรมการ</li>
<li>เครื่องดนตรีที่ตรวจสภาพแล้ว · ลิ้น (reed) สำรองที่เป่าเข้าที่แล้ว 3–4 อัน · ผ้าเช็ด · น้ำดื่ม</li>
<li>ไปถึงก่อนเวลาอย่างน้อย 1 ชั่วโมง วอร์มอัปเบา ๆ · แต่งกายสุภาพ (ชุดนักเรียนหรือชุดสุภาพ)</li>
<li>เข้าห้อง: ทักทาย แจ้งชื่อเพลง ตั้งเสียง (tuning) ก่อนเล่น · จบแล้วขอบคุณกรรมการ</li></ul>`,
        sets: [],
      },
      {
        id: 'u-mock',
        title: 'ข้อสอบเสมือนจริง (ข้อเขียน + โสตทักษะ)',
        desc: 'ตอนที่ 1 ทฤษฎี · ตอนที่ 2 ประวัติดนตรี · ตอนที่ 3 โสตทักษะ (ฟังเสียง) · จับเวลา',
        sets: [
          {
            id: 'u-mock-full', title: 'ข้อสอบรวม 40 ข้อ (60 นาที)', exam: true, ordered: true, timeLimitMin: 60,
            source: [
              { part: 1, bank: 'uni_theory', n: 10 }, { part: 1, gen: ['uSeventh', 'uFiguredV7', 'uMode', 'g5ChordInKey'], n: 5 },
              { part: 2, bank: 'uni_history', n: 10 },
              { part: 3, gen: ['uEarMelody'], n: 4 }, { part: 3, gen: ['uEarRhythm'], n: 3 }, { part: 3, gen: ['uEarProgression', 'earCadence'], n: 3 },
              { part: 3, gen: ['uEarSeventh', 'earChord'], n: 2 }, { part: 3, gen: ['earInterval', 'uEarIntervalDesc'], n: 2 }, { part: 3, gen: ['uEarMode'], n: 1 },
            ],
          },
        ],
      },
    ],
  },
];
