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
    desc: 'เรียงบทจากพื้นฐานที่ต้องรู้ก่อน: เริ่มที่เสียง จังหวะ และทำนอง ต่อด้วยเสียงประสาน รูปพรรณ รูปแบบ สีสันของเสียง แล้วจึงเป็นเครื่องดนตรี วงดนตรี ประวัติ ดนตรีกับสังคม การฟัง และการปฏิบัติ ครบ 12 หัวข้อย่อยของ Test Blueprint ทปอ. ใน 14 บท ทั้งดนตรีสากลและดนตรีไทย บทที่ 1 มีแผนติว 6 สัปดาห์ก่อนสอบ ทุกบทมีบทเรียนแบบหนังสือ ชุดฝึกแบบข้อสอบจริงพร้อมเฉลยละเอียด และปิดท้ายด้วยข้อสอบเสมือนจริง 50 ข้อ (โจทย์แต่งขึ้นใหม่ทั้งหมด)',
    color: '#e8115b',
    // ลำดับบทเรียงจากพื้นฐาน (19 ธ.ค. 2569) ไม่ได้เรียงตามเลขหัวข้อใน blueprint · คลัง tpat_p1 (ส่วนที่ 1) และ tpat_p2 (ส่วนที่ 2) ประกอบขึ้นใน data/tpat22-book.js · แท็ก = ชื่อหัวข้อใน blueprint · sub = หัวข้อย่อยในบท
    units: [
      /* ==================== ส่วนที่ 1 องค์ประกอบดนตรี: เรียงจากพื้นฐานที่ต้องรู้ก่อน ==================== */
      {
        id: 'tp-sound', part: 'ส่วนที่ 1 องค์ประกอบดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 1 ลักษณะของเสียง',
        desc: 'คุณสมบัติ 4 ประการ: ระดับเสียง ความยาว ความดัง–เบา คุณภาพเสียง · ความถี่และแอมพลิจูด · เครื่องหมายความดัง–เบาและลักษณะการบรรเลง',
        sets: [
          { id: 'tp-s-props', title: 'คุณสมบัติของเสียงและฟิสิกส์ของเสียง', source: [{ gen: ['tpFreq'], n: 4 }, { bank: 'tpat_p1', tags: ['ลักษณะของเสียง'], subs: ['props'] }] },
          { id: 'tp-s-dyn', title: 'ความดัง–เบา และลักษณะการบรรเลง', source: [{ gen: ['tpDynOrder'], n: 3 }, { bank: 'tpat_p1', tags: ['ลักษณะของเสียง'], subs: ['dyn'] }] },
        ],
      },
      {
        id: 'tp-rhythm', part: 'ส่วนที่ 1 องค์ประกอบดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 2 จังหวะ (Rhythm)',
        desc: 'ค่าโน้ตและตัวหยุด · อัตราจังหวะ simple กับ compound · ศัพท์ความเร็ว จังหวะขัด จังหวะยก · จังหวะฉิ่ง อัตราชั้น และหน้าทับของดนตรีไทย',
        sets: [
          { id: 'tp-r-meter', title: 'ค่าโน้ต ห้องเพลง และอัตราจังหวะ', desc: 'โจทย์สุ่มใหม่ทุกครั้งและคลังข้อสอบ', source: [{ gen: ['tpBarFill', 'tpTimeSig', 'tpMeterType', 'tpNoteSum'], n: 10 }, { bank: 'tpat_p1', tags: ['จังหวะ'], subs: ['value', 'meter'] }] },
          { id: 'tp-r-tempo', title: 'ศัพท์ความเร็ว จังหวะขัด และจังหวะยก', source: [{ bank: 'tpat_p1', tags: ['จังหวะ'], subs: ['tempo'] }, { gen: ['tpTempoOrder'], n: 3 }] },
          { id: 'tp-r-thai', title: 'จังหวะในดนตรีไทย: ฉิ่ง ฉับ อัตราชั้น และหน้าทับ', source: [{ bank: 'tpat_p1', tags: ['จังหวะ'], subs: ['thai'] }] },
          { id: 'rhythm', title: 'ทบทวนรวมเรื่องจังหวะ (แบบข้อสอบจริง)', desc: 'สากลและไทยปนกัน', source: [{ bank: 'tpat_p1', tags: ['จังหวะ'], n: 16 }, { gen: ['tpBarFill', 'tpTimeSig'], n: 4 }] },
        ],
      },
      {
        id: 'tp-melody', part: 'ส่วนที่ 1 องค์ประกอบดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 3 ทำนอง (Melody)',
        desc: 'ระดับเสียงบนบรรทัดห้าเส้น · อ่านโน้ตสองกุญแจ · บันไดเสียงและกุญแจเสียง · ขั้นคู่ · รูปร่างทำนอง · เนื้อฆ้อง ทาง และระดับเสียงของดนตรีไทย',
        sets: [
          { id: 'read', title: 'อ่านโน้ตกุญแจซอลและกุญแจฟา', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['noteReading'], n: 15 }] },
          { id: 'tp-m-pitch', title: 'เสียงไหนสูงกว่า: ระดับเสียงบนบรรทัดห้าเส้น', desc: 'แบบตัวอย่างข้อสอบทางการ', source: [{ gen: ['tpPitchHigh'], n: 8 }, { bank: 'tpat_p1', tags: ['ทำนอง'], subs: ['pitch'] }] },
          { id: 'tp-m-scale', title: 'บันไดเสียงและกุญแจเสียง', source: [{ gen: ['keySignature', 'tpRelKey'], n: 6 }, { bank: 'tpat_p1', tags: ['ทำนอง'], subs: ['scale'] }] },
          { id: 'tp-m-interval', title: 'ขั้นคู่', source: [{ gen: ['intervalVisual'], n: 8 }, { bank: 'tpat_p1', tags: ['ทำนอง'], subs: ['interval'] }] },
          { id: 'tp-m-thai', title: 'รูปร่างทำนอง และทำนองในดนตรีไทย', source: [{ bank: 'tpat_p1', tags: ['ทำนอง'], subs: ['shape', 'thai'] }] },
          { id: 'melody', title: 'ทบทวนรวมเรื่องทำนอง (แบบข้อสอบจริง)', source: [{ bank: 'tpat_p1', tags: ['ทำนอง'], n: 14 }, { gen: ['keySignature', 'intervalVisual', 'tpPitchHigh'], n: 6 }] },
        ],
      },
      {
        id: 'tp-harmony', part: 'ส่วนที่ 1 องค์ประกอบดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 4 เสียงประสาน (Harmony)',
        desc: 'เสียงกลมกลืนกับเสียงกระด้าง · ทรัยแอด 4 ชนิด · คอร์ดในบันไดเสียงและการพลิกกลับ · การจบประโยค · เสียงประสานแบบดนตรีไทย',
        sets: [
          { id: 'tp-h-chord', title: 'ทรัยแอด 4 ชนิด คอร์ดในบันไดเสียง และการพลิกกลับ', desc: 'โจทย์สุ่มใหม่ทุกครั้งและคลังข้อสอบ', source: [{ gen: ['chordVisual', 'tpKeyChord'], n: 8 }, { bank: 'tpat_p1', tags: ['เสียงประสาน'], subs: ['chord'] }] },
          { id: 'tp-h-cadence', title: 'การจบประโยค (cadence) เสียงกลมกลืนและเสียงกระด้าง', source: [{ gen: ['tpCadence'], n: 5 }, { bank: 'tpat_p1', tags: ['เสียงประสาน'], subs: ['cadence'] }] },
          { id: 'tp-h-thai', title: 'เสียงประสานในดนตรีไทย', source: [{ bank: 'tpat_p1', tags: ['เสียงประสาน'], subs: ['thai'] }] },
          { id: 'harmony', title: 'ทบทวนรวมเรื่องเสียงประสาน (แบบข้อสอบจริง)', source: [{ bank: 'tpat_p1', tags: ['เสียงประสาน'], n: 14 }, { gen: ['chordVisual'], n: 5 }] },
        ],
      },
      {
        id: 'tp-texture', part: 'ส่วนที่ 1 องค์ประกอบดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 5 รูปพรรณ (Texture)',
        desc: 'monophony · homophony · polyphony · heterophony · ดูจากโน้ตและจากคำบรรยาย · รูปพรรณของวงดนตรีไทย',
        sets: [
          { id: 'tp-t-types', title: 'รูปพรรณ 4 แบบ ดูจากคำบรรยายและจากโน้ต', source: [{ bank: 'tpat_p1', tags: ['รูปพรรณ'], subs: ['types', 'score'] }] },
          { id: 'tp-t-thai', title: 'รูปพรรณในดนตรีไทยและบทเพลงที่ใช้จริง', source: [{ bank: 'tpat_p1', tags: ['รูปพรรณ'], subs: ['thai'] }] },
        ],
      },
      {
        id: 'tp-form', part: 'ส่วนที่ 1 องค์ประกอบดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 6 รูปแบบ (Form)',
        desc: 'วลีและประโยค · binary ternary rondo theme and variations sonata form · ประเภทบทเพลงสากล · เพลงเถา เพลงตับ เพลงเรื่อง เพลงเกร็ด เพลงเดี่ยว โหมโรง หน้าพาทย์',
        sets: [
          { id: 'tp-f-west', title: 'สังคีตลักษณ์และประเภทบทเพลงสากล', source: [{ bank: 'tpat_p1', tags: ['รูปแบบ'], subs: ['west', 'genre'] }] },
          { id: 'tp-f-thai', title: 'รูปแบบและประเภทเพลงไทย', source: [{ bank: 'tpat_p1', tags: ['รูปแบบ'], subs: ['thai'] }] },
          { id: 'form', title: 'ทบทวนรวมเรื่องรูปแบบ (แบบข้อสอบจริง)', source: [{ bank: 'tpat_p1', tags: ['รูปแบบ'], n: 16 }] },
        ],
      },
      {
        id: 'tp-timbre', part: 'ส่วนที่ 1 องค์ประกอบดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 7 สีสันของเสียง (Tone Color)',
        desc: 'ทำไมเครื่องดนตรีเล่นโน้ตเดียวกันแต่เสียงต่างกัน · วิธีเล่นที่เปลี่ยนสีเสียง · ประเภทเสียงร้อง · วัสดุและไม้ตีของเครื่องดนตรีไทย',
        sets: [
          { id: 'tp-c-west', title: 'สีสันของเครื่องดนตรีสากล วิธีเล่น และเสียงร้อง', source: [{ bank: 'tpat_p1', tags: ['สีสันของเสียง'], subs: ['west'] }] },
          { id: 'tp-c-thai', title: 'สีสันของเสียงในดนตรีไทย', source: [{ bank: 'tpat_p1', tags: ['สีสันของเสียง'], subs: ['thai'] }] },
          { id: 'texture', title: 'ทบทวนรวมบทที่ 1, 5 และ 7: ลักษณะของเสียง รูปพรรณ และสีสันของเสียง', desc: 'แบบข้อสอบจริง', source: [{ bank: 'tpat_p1', tags: ['รูปพรรณ', 'สีสันของเสียง', 'ลักษณะของเสียง'], n: 20 }] },
        ],
      },
      /* ==================== ส่วนที่ 2 บริบทที่เกี่ยวข้องทางดนตรี ==================== */
      {
        id: 'tp-instruments', part: 'ส่วนที่ 2 บริบทที่เกี่ยวข้องทางดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 8 เครื่องดนตรีและแหล่งกำเนิดของเสียง',
        desc: 'เสียงเกิดจากอะไร · เครื่องดนตรี 5 กลุ่มตามแหล่งกำเนิดเสียง · ดีด สี ตี เป่า · เทียบเครื่องดนตรีไทยกับสากล · เครื่องดนตรีพื้นบ้าน 4 ภาค',
        sets: [
          { id: 'tp-i-source', title: 'แหล่งกำเนิดเสียง: เทียบเครื่องดนตรีไทยกับสากล', desc: 'แบบตัวอย่างข้อสอบทางการ', source: [{ bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['source'] }] },
          { id: 'tp-i-west', title: 'เครื่องดนตรีสากล', source: [{ bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['west'] }] },
          { id: 'tp-i-thai', title: 'เครื่องดนตรีไทยและเครื่องดนตรีพื้นบ้าน', source: [{ bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['thai', 'folk'] }] },
        ],
      },
      {
        id: 'tp-ensembles', part: 'ส่วนที่ 2 บริบทที่เกี่ยวข้องทางดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 9 วงดนตรีไทยและวงดนตรีสากล',
        desc: 'วงปี่พาทย์ 8 แบบ · วงมโหรี · วงเครื่องสาย · หน้าที่ของเครื่องในวง · วงออร์เคสตราและวงเล็ก · วงพื้นบ้าน',
        sets: [
          { id: 'tp-e-thai', title: 'วงปี่พาทย์ วงมโหรี และวงเครื่องสาย', source: [{ bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['ens-thai'] }] },
          { id: 'tp-e-west', title: 'วงดนตรีสากลและวงดนตรีพื้นบ้าน', source: [{ bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['ens-west', 'ens-folk'] }] },
          { id: 'instruments', title: 'ทบทวนรวมเครื่องดนตรีและวงดนตรี (แบบข้อสอบจริง)', source: [{ bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], n: 20 }] },
        ],
      },
      {
        id: 'tp-hist-west', part: 'ส่วนที่ 2 บริบทที่เกี่ยวข้องทางดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 10 ประวัติดนตรีตะวันตก',
        desc: 'ยุคกลางถึงศตวรรษที่ 20 · ลักษณะเด่นของแต่ละยุค · คีตกวีและบทเพลงสำคัญ · แจ๊สและบลูส์',
        sets: [
          { id: 'tp-hw-era', title: 'ยุคสมัยของดนตรีตะวันตกและลักษณะเด่น', source: [{ bank: 'tpat_p2', tags: ['ประวัติและวรรณคดีดนตรี'], subs: ['era', 'genre'] }] },
          { id: 'tp-hw-composer', title: 'คีตกวีและบทเพลงสำคัญ', source: [{ bank: 'tpat_p2', tags: ['ประวัติและวรรณคดีดนตรี'], subs: ['composer', 'modern'] }] },
        ],
      },
      {
        id: 'tp-hist-thai', part: 'ส่วนที่ 2 บริบทที่เกี่ยวข้องทางดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 11 ประวัติและวรรณคดีดนตรีไทย',
        desc: 'สุโขทัย อยุธยา รัตนโกสินทร์ · วงดนตรีที่เกิดขึ้นในแต่ละรัชกาล · บุคคลสำคัญ · บทเพลงสำคัญและผู้ประพันธ์',
        sets: [
          { id: 'tp-ht-thai', title: 'ดนตรีไทยแต่ละสมัย บุคคล และบทเพลงสำคัญ', source: [{ bank: 'tpat_p2', tags: ['ประวัติและวรรณคดีดนตรี'], subs: ['thai'] }] },
          { id: 'history', title: 'ทบทวนรวมประวัติและวรรณคดีดนตรี (สากลและไทย)', desc: 'แบบข้อสอบจริง', source: [{ bank: 'tpat_p2', tags: ['ประวัติและวรรณคดีดนตรี'], n: 20 }] },
        ],
      },
      {
        id: 'tp-society', part: 'ส่วนที่ 2 บริบทที่เกี่ยวข้องทางดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 12 ดนตรีกับสังคมและการประยุกต์ใช้ในชีวิต',
        desc: 'เพลงในพิธีการ: มหาฤกษ์ มหาชัย สามัคคีชุมนุม เพลงชาติ · ดนตรีในงานมงคลและงานศพ · เพลงพื้นบ้าน 4 ภาค · ลิขสิทธิ์ ดนตรีบำบัด และดนตรีในชีวิตประจำวัน',
        sets: [
          { id: 'tp-so-ceremony', title: 'เพลงในพิธีการ งานมงคล และงานอวมงคล', desc: 'แบบตัวอย่างข้อสอบทางการ', source: [{ bank: 'tpat_p2', tags: ['ดนตรีกับสังคม'], subs: ['ceremony'] }] },
          { id: 'tp-so-life', title: 'เพลงพื้นบ้าน ลิขสิทธิ์ ดนตรีบำบัด และดนตรีในชีวิต', source: [{ bank: 'tpat_p2', tags: ['ดนตรีกับสังคม'], subs: ['folk', 'apply'] }] },
          { id: 'society', title: 'ทบทวนรวมเรื่องดนตรีกับสังคม (แบบข้อสอบจริง)', source: [{ bank: 'tpat_p2', tags: ['ดนตรีกับสังคม'], n: 16 }] },
        ],
      },
      {
        id: 'tp-listening', part: 'ส่วนที่ 2 บริบทที่เกี่ยวข้องทางดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 13 ระดับของการฟัง',
        desc: 'การฟังแบบผ่านหูกับการฟังอย่างตั้งใจ · ระดับการฟัง 3 ระดับของ Aaron Copland · ฟังเพื่อวิเคราะห์และวิจารณ์ · มารยาทการฟัง',
        sets: [
          { id: 'tp-l-levels', title: 'ระดับการฟัง 3 ระดับ และการฟังอย่างตั้งใจ', source: [{ bank: 'tpat_p2', tags: ['ระดับของการฟัง'], subs: ['levels'] }] },
          { id: 'tp-l-apply', title: 'ฟังแล้ววิเคราะห์ วิจารณ์ และมารยาทการฟัง', source: [{ bank: 'tpat_p2', tags: ['ระดับของการฟัง'], subs: ['apply'] }] },
        ],
      },
      {
        id: 'tp-practice', part: 'ส่วนที่ 2 บริบทที่เกี่ยวข้องทางดนตรี (25 ข้อในสนามจริง)',
        title: 'บทที่ 14 หลักในการปฏิบัติทักษะดนตรี',
        desc: 'วิธีซ้อมให้ได้ผล ท่าทางและลมหายใจ · อ่านเครื่องหมายในโน้ต · การบรรเลงรวมวง · ขนบการเรียนดนตรีไทย: ไหว้ครู ครอบ เพลงสาธุการ',
        sets: [
          { id: 'tp-p-skills', title: 'การฝึกซ้อม ท่าทาง ลมหายใจ และเครื่องหมายในโน้ต', source: [{ bank: 'tpat_p2', tags: ['หลักการปฏิบัติทักษะดนตรี'], subs: ['practice', 'score'] }] },
          { id: 'tp-p-ensemble', title: 'การบรรเลงรวมวง และขนบการเรียนดนตรีไทย', source: [{ bank: 'tpat_p2', tags: ['หลักการปฏิบัติทักษะดนตรี'], subs: ['ensemble', 'thai'] }] },
          { id: 'listening', title: 'ทบทวนรวมบทที่ 13–14: การฟังและการปฏิบัติ', desc: 'แบบข้อสอบจริง', source: [{ bank: 'tpat_p2', tags: ['ระดับของการฟัง', 'หลักการปฏิบัติทักษะดนตรี'], n: 16 }] },
        ],
      },
      /* ==================== ซ้อมสอบ และบทเสริม ==================== */
      {
        id: 'mock', part: 'ซ้อมสอบและบทเสริม',
        title: 'ข้อสอบเสมือนจริง',
        desc: 'รูปแบบเดียวกับสนามจริง: ส่วนที่ 1 องค์ประกอบดนตรีก่อน แล้วตามด้วยส่วนที่ 2 บริบทที่เกี่ยวข้องทางดนตรี · ปรนัย 4 ตัวเลือก · ครบทุกหัวข้อย่อยใน blueprint · จับเวลา',
        sets: [
          {
            id: 'mock-mini', title: 'ข้อสอบย่อย 20 ข้อ (25 นาที)', exam: true, ordered: true, timeLimitMin: 25,
            source: [
              { part: 1, bank: 'tpat_p1', tags: ['จังหวะ'], subs: ['value', 'meter', 'tempo'], n: 1 }, { part: 1, bank: 'tpat_p1', tags: ['จังหวะ'], subs: ['thai'], n: 1 },
              { part: 1, gen: ['noteReading', 'intervalVisual', 'keySignature', 'tpPitchHigh'], n: 1 }, { part: 1, bank: 'tpat_p1', tags: ['ทำนอง'], n: 1 },
              { part: 1, bank: 'tpat_p1', tags: ['เสียงประสาน'], n: 1 }, { part: 1, bank: 'tpat_p1', tags: ['รูปพรรณ'], n: 1 },
              { part: 1, bank: 'tpat_p1', tags: ['สีสันของเสียง'], n: 1 }, { part: 1, bank: 'tpat_p1', tags: ['ลักษณะของเสียง'], n: 1 },
              { part: 1, bank: 'tpat_p1', tags: ['รูปแบบ'], subs: ['west', 'genre'], n: 1 }, { part: 1, bank: 'tpat_p1', tags: ['รูปแบบ'], subs: ['thai'], n: 1 },
              { part: 2, bank: 'tpat_p2', tags: ['ประวัติและวรรณคดีดนตรี'], subs: ['era', 'genre', 'composer', 'modern'], n: 1 }, { part: 2, bank: 'tpat_p2', tags: ['ประวัติและวรรณคดีดนตรี'], subs: ['thai'], n: 2 },
              { part: 2, bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['source'], n: 1 }, { part: 2, bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['west', 'thai', 'folk'], n: 1 },
              { part: 2, bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['ens-thai', 'ens-west', 'ens-folk'], n: 1 },
              { part: 2, bank: 'tpat_p2', tags: ['ระดับของการฟัง'], n: 1 }, { part: 2, bank: 'tpat_p2', tags: ['หลักการปฏิบัติทักษะดนตรี'], n: 1 },
              { part: 2, bank: 'tpat_p2', tags: ['ดนตรีกับสังคม'], subs: ['ceremony'], n: 1 }, { part: 2, bank: 'tpat_p2', tags: ['ดนตรีกับสังคม'], subs: ['folk', 'apply'], n: 1 },
            ],
          },
          {
            id: 'mock-full', title: 'ข้อสอบเต็ม 50 ข้อ (60 นาที)', exam: true, ordered: true, timeLimitMin: 60,
            source: [
              // ส่วนที่ 1 องค์ประกอบดนตรี 25 ข้อ: จังหวะ 4 · ทำนอง 5 · เสียงประสาน 4 · รูปพรรณ 3 · สีสันของเสียง 3 · ลักษณะของเสียง 3 · รูปแบบ 3
              { part: 1, bank: 'tpat_p1', tags: ['จังหวะ'], subs: ['value', 'meter', 'tempo'], n: 2 }, { part: 1, bank: 'tpat_p1', tags: ['จังหวะ'], subs: ['thai'], n: 1 }, { part: 1, gen: ['tpBarFill', 'tpTimeSig'], n: 1 },
              { part: 1, gen: ['noteReading', 'intervalVisual', 'keySignature', 'tpPitchHigh'], n: 2 }, { part: 1, bank: 'tpat_p1', tags: ['ทำนอง'], subs: ['pitch', 'scale', 'interval'], n: 2 }, { part: 1, bank: 'tpat_p1', tags: ['ทำนอง'], subs: ['shape', 'thai'], n: 1 },
              { part: 1, gen: ['chordVisual'], n: 1 }, { part: 1, bank: 'tpat_p1', tags: ['เสียงประสาน'], subs: ['chord', 'cadence'], n: 2 }, { part: 1, bank: 'tpat_p1', tags: ['เสียงประสาน'], subs: ['thai'], n: 1 },
              { part: 1, bank: 'tpat_p1', tags: ['รูปพรรณ'], subs: ['types', 'score'], n: 2 }, { part: 1, bank: 'tpat_p1', tags: ['รูปพรรณ'], subs: ['thai'], n: 1 },
              { part: 1, bank: 'tpat_p1', tags: ['สีสันของเสียง'], subs: ['west'], n: 2 }, { part: 1, bank: 'tpat_p1', tags: ['สีสันของเสียง'], subs: ['thai'], n: 1 },
              { part: 1, bank: 'tpat_p1', tags: ['ลักษณะของเสียง'], subs: ['props'], n: 2 }, { part: 1, bank: 'tpat_p1', tags: ['ลักษณะของเสียง'], subs: ['dyn'], n: 1 },
              { part: 1, bank: 'tpat_p1', tags: ['รูปแบบ'], subs: ['west', 'genre'], n: 2 }, { part: 1, bank: 'tpat_p1', tags: ['รูปแบบ'], subs: ['thai'], n: 1 },
              // ส่วนที่ 2 บริบท 25 ข้อ: ประวัติ 7 · เครื่องดนตรีและวง 7 · ระดับการฟัง 3 · หลักการปฏิบัติ 3 · ดนตรีกับสังคม 5
              { part: 2, bank: 'tpat_p2', tags: ['ประวัติและวรรณคดีดนตรี'], subs: ['era', 'genre', 'composer', 'modern'], n: 4 }, { part: 2, bank: 'tpat_p2', tags: ['ประวัติและวรรณคดีดนตรี'], subs: ['thai'], n: 3 },
              { part: 2, bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['source'], n: 2 }, { part: 2, bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['west'], n: 1 },
              { part: 2, bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['thai', 'folk'], n: 2 }, { part: 2, bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['ens-thai'], n: 1 },
              { part: 2, bank: 'tpat_p2', tags: ['เครื่องดนตรีและแหล่งกำเนิดเสียง'], subs: ['ens-west', 'ens-folk'], n: 1 },
              { part: 2, bank: 'tpat_p2', tags: ['ระดับของการฟัง'], subs: ['levels'], n: 2 }, { part: 2, bank: 'tpat_p2', tags: ['ระดับของการฟัง'], subs: ['apply'], n: 1 },
              { part: 2, bank: 'tpat_p2', tags: ['หลักการปฏิบัติทักษะดนตรี'], subs: ['practice', 'score'], n: 1 }, { part: 2, bank: 'tpat_p2', tags: ['หลักการปฏิบัติทักษะดนตรี'], subs: ['ensemble'], n: 1 }, { part: 2, bank: 'tpat_p2', tags: ['หลักการปฏิบัติทักษะดนตรี'], subs: ['thai'], n: 1 },
              { part: 2, bank: 'tpat_p2', tags: ['ดนตรีกับสังคม'], subs: ['ceremony'], n: 2 }, { part: 2, bank: 'tpat_p2', tags: ['ดนตรีกับสังคม'], subs: ['folk'], n: 2 }, { part: 2, bank: 'tpat_p2', tags: ['ดนตรีกับสังคม'], subs: ['apply'], n: 1 },
            ],
          },
        ],
      },
      {
        id: 'ear', part: 'ซ้อมสอบและบทเสริม',
        title: 'โสตทักษะ (เสริม)',
        desc: 'ข้อสอบจริงเป็นกระดาษ ไม่มีส่วนฟังเสียง บทนี้ช่วยให้ได้ยินเสียงจริงของขั้นคู่ คอร์ด บันไดเสียง จังหวะ และเคเดนซ์ ซึ่งทำให้จำทฤษฎีได้แม่นขึ้น (ใส่หูฟังจะชัดที่สุด)',
        sets: [
          { id: 'ear-interval', title: 'ฟังขั้นคู่', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: ['earInterval'], n: 12 }] },
          { id: 'ear-chord', title: 'ฟังชนิดคอร์ด', source: [{ gen: ['earChord'], n: 10 }] },
          { id: 'ear-scale', title: 'ฟังบันไดเสียงเมเจอร์/ไมเนอร์', source: [{ gen: ['earScale'], n: 8 }] },
          { id: 'ear-meter', title: 'ฟังอัตราจังหวะ', source: [{ gen: ['earMeter'], n: 8 }] },
          { id: 'ear-cadence', title: 'ฟังเคเดนซ์', source: [{ gen: ['earCadence'], n: 8 }] },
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
