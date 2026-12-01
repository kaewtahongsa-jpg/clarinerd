/* =========================================================
   คอร์ส ABRSM Music Theory Grade 1–4 — โครงสร้างคอร์ส + สรุปบทเรียน
   ========================================================= */
(() => {
  const S = (cap, n) => `<figure class="ex-fig"><div class="staff lesson-staff" data-n='${JSON.stringify(n)}'></div><figcaption>${cap}</figcaption></figure>`;
  const N = (k, dur, dots) => ({ keys: [k], dur: dur || 'w', ...(dots ? { dots } : {}) });
  const BAR = { bar: true };
  const qs = (ks) => ks.map((k) => N(k, 'q'));
  const t = (g, x) => `G${g} ${x}`;
  const gradeSets = (g, extra) => [
    { id: `a${g}-notes`, title: 'Name the notes', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: [`a${g}Note`], n: 15 }] },
    { id: `a${g}-rhythm`, title: 'Note values & time signatures', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: [`a${g}Value`, `a${g}Time`], n: 12 }, { bank: 'abrsm14', tags: [t(g, 'Rhythm')] }] },
    { id: `a${g}-keys`, title: g === 4 ? 'Keys, intervals & triads I IV V' : 'Keys, intervals & tonic triads', desc: 'โจทย์สุ่มใหม่ทุกครั้ง', source: [{ gen: [`a${g}Key`, `a${g}Interval`, `a${g}Triad`], n: 15 }, { bank: 'abrsm14', tags: [t(g, 'Keys & intervals'), t(g, 'Pitch')] }] },
    { id: `a${g}-terms`, title: g === 4 ? 'Terms, ornaments & instruments' : 'Italian terms & signs', source: [{ bank: 'abrsm14', tags: [t(g, 'Terms & signs')] }] },
    ...(extra || []),
    {
      id: `a${g}-test`, title: `Grade ${g} mini test (25 ข้อ · 30 นาที)`, exam: true, timeLimitMin: 30,
      source: [
        { gen: [`a${g}Note`], n: 5 }, { gen: [`a${g}Value`, `a${g}Time`], n: 5 }, { gen: [`a${g}Key`, `a${g}Interval`, `a${g}Triad`], n: 6 },
        { bank: 'abrsm14', tags: [t(g, 'Rhythm'), t(g, 'Pitch'), t(g, 'Keys & intervals')], n: 4 }, { bank: 'abrsm14', tags: [t(g, 'Terms & signs')], n: 5 },
      ],
    },
  ];

  const course = {
    id: 'abrsm14',
    title: 'ทฤษฎีดนตรี ABRSM Grade 1–4',
    short: 'ABRSM G1–4',
    desc: 'เตรียมสอบ Music Theory ABRSM เกรด 1–4 ตามหลักสูตรจริง โจทย์ภาษาอังกฤษแบบข้อสอบ เฉลยละเอียดสองภาษา ทุกเกรดมีโจทย์สุ่มไม่จำกัดและข้อสอบย่อยจับเวลา ต่อยอดไปคอร์ส Grade 5 ได้ทันที',
    color: '#14b8a6',
    units: [
      {
        id: 'a-g1',
        title: 'Grade 1',
        desc: 'ค่าโน้ตถึงเขบ็ต 2 ชั้น · 2/4 3/4 4/4 · กุญแจซอล/ฟา · C G D F major · ขั้นคู่ (ตัวเลข) · ทรัยแอดโทนิก',
        lesson: `
<div class="callout">ข้อสอบ ABRSM Theory เกรด 1–5 สอบแบบออนไลน์ ตอบโดยคลิกเลือกหรือลากวาง · คะแนนผ่าน 66 · Merit 80 · Distinction 90 (จาก 100) — ตรวจรายละเอียดล่าสุดที่เว็บไซต์ ABRSM ก่อนสมัครสอบ</div>
<h3>ค่าโน้ต (ชื่อแบบอังกฤษ)</h3>
<table><tr><th>UK</th><th>ไทย</th><th>จังหวะ</th></tr><tr><td>semibreve</td><td>ตัวกลม</td><td>4</td></tr><tr><td>minim</td><td>ตัวขาว</td><td>2</td></tr><tr><td>crotchet</td><td>ตัวดำ</td><td>1</td></tr><tr><td>quaver</td><td>เขบ็ต 1 ชั้น</td><td>½</td></tr><tr><td>dotted minim / dotted crotchet</td><td>ตัวขาว / ตัวดำประจุด</td><td>3 / 1½</td></tr></table>
${S('semibreve · minim · crotchet · quaver · dotted minim · dotted crotchet', { clef: 'treble', notes: [N('B4'), N('B4', 'h'), N('B4', 'q'), N('B4', '8'), N('B4', 'h', 1), N('B4', 'q', 1)] })}
<p><b>อัตราจังหวะ:</b> 2/4 · 3/4 · 4/4 (ตัวเลขบน = จำนวนจังหวะ · ล่าง 4 = นับ crotchet) · เงียบทั้งห้องใช้ <b>semibreve rest</b> เสมอ</p>
<h3>Pitch</h3>
<p>กุญแจซอลและกุญแจฟา ไม่เกินเส้นน้อย 1 เส้น · ชาร์ป แฟลต เนเชอรัล · tone (เต็มเสียง) / semitone (ครึ่งเสียง)</p>
<h3>Keys & intervals</h3>
<p>บันไดเสียงและกุญแจเสียง <b>C, G, D, F major</b> · ตัวเลขขั้นของบันไดเสียง (degree) · ขั้นคู่ "ตัวเลข" (2nd–8ve) เหนือโทนิก · ทรัยแอดโทนิก (1–3–5)</p>
${S('G major: F♯ (1 ชาร์ป)', { clef: 'treble', key: 'G', notes: qs(['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F#5', 'G5']).map((x) => ({ ...x, accs: [''] })) })}
${S('ทรัยแอดโทนิก: C · G · D · F major', { clef: 'treble', notes: [{ keys: ['C4', 'E4', 'G4'], dur: 'h' }, { keys: ['G4', 'B4', 'D5'], dur: 'h' }, { keys: ['D4', 'F#4', 'A4'], dur: 'h' }, { keys: ['F4', 'A4', 'C5'], dur: 'h' }] })}
<h3>Terms & signs</h3>
<p>allegro · allegretto · andante · adagio · lento · moderato · cresc. / dim. · rall. / rit. · a tempo · legato · staccato · D.C. · D.S. · Fine · p / mp / mf / f / pp / ff · pause (fermata) · tie · slur</p>`,
        sets: gradeSets(1),
      },
      {
        id: 'a-g2',
        title: 'Grade 2',
        desc: 'triplet · 2/2 3/2 4/2 3/8 · เส้นน้อย 2 เส้น · A B♭ E♭ major · A E D minor (harmonic) · relative minor',
        lesson: `
<h3>สิ่งที่เพิ่มจากเกรด 1</h3>
<p><b>Rhythm:</b> dotted quaver · <b>triplet</b> ของ quaver (3 ตัวในเวลาของ 2) · การจัดกลุ่มโน้ตให้ถูกจังหวะ</p>
${S('triplet = crotchet 1 ตัว · semiquaver 4 ตัว = crotchet 1 ตัว', { clef: 'treble', time: '2/4', beam: true, groups: ['1/4'], tuplets: [{ start: 0, count: 3 }], notes: [N('B4', '8'), N('B4', '8'), N('B4', '8'), N('B4', '16'), N('B4', '16'), N('B4', '16'), N('B4', '16')] })}
<p><b>Pitch:</b> เส้นน้อยได้ถึง 2 เส้น เหนือและใต้บรรทัด</p>
<h3>คีย์ใหม่</h3>
<table><tr><th>Major</th><th>เครื่องหมาย</th><th>Minor (relative)</th></tr><tr><td>A</td><td>3♯</td><td>F♯ (เกรด 3)</td></tr><tr><td>B♭</td><td>2♭</td><td>G (เกรด 3)</td></tr><tr><td>E♭</td><td>3♭</td><td>C (เกรด 3)</td></tr><tr><td>C</td><td>—</td><td><b>A minor</b></td></tr><tr><td>G</td><td>1♯</td><td><b>E minor</b></td></tr><tr><td>F</td><td>1♭</td><td><b>D minor</b></td></tr></table>
<p><b>Minor:</b> Grade 2 ใช้แบบ <b>harmonic</b> (ยกขั้น 7) · melodic minor เริ่มใน Grade 3</p>
${S('A harmonic minor (G♯)', { clef: 'treble', notes: qs(['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G#5', 'A5']) })}
<h3>Terms ใหม่</h3>
<p>presto · largo · larghetto · andantino · vivace · grave · molto · più · meno · poco · non troppo · con / col · e / ed · ma · sf / sfz · fp · espressivo</p>`,
        sets: gradeSets(2),
      },
      {
        id: 'a-g3',
        title: 'Grade 3',
        desc: 'demisemiquaver · simple & compound time · 4♯/4♭ · ขั้นคู่ major/minor/perfect · ย้ายออกเทฟ',
        lesson: `
<h3>Rhythm</h3>
<p>demisemiquaver (⅛) · <b>simple time</b> นับ minim ได้แล้ว: 2/2 3/2 4/2 · <b>compound time</b>: 6/8 9/8 12/8 (จังหวะละ dotted crotchet แบ่งย่อยเป็น 3)</p>
${S('6/8 compound duple (3+3)', { clef: 'treble', time: '6/8', beam: true, groups: ['3/8'], notes: Array.from({ length: 6 }, () => N('B4', '8')) })}
${S('3/4 simple triple (2+2+2) — เขบ็ต 6 ตัวเท่ากัน แต่จัดกลุ่มต่างกัน', { clef: 'treble', time: '3/4', beam: true, groups: ['2/8'], notes: Array.from({ length: 6 }, () => N('B4', '8')) })}
<table><tr><th></th><th>duple</th><th>triple</th><th>quadruple</th></tr><tr><td>simple (นับ crotchet)</td><td>2/4</td><td>3/4</td><td>4/4</td></tr><tr><td>simple (นับ minim)</td><td>2/2</td><td>3/2</td><td>4/2</td></tr><tr><td>compound (นับ dotted crotchet)</td><td>6/8</td><td>9/8</td><td>12/8</td></tr></table>
<h3>Keys & intervals</h3>
<p>คีย์ major และ minor ถึง <b>4 ชาร์ป / 4 แฟลต</b> (E, A♭ major · B, F♯, C♯, G, C, F minor)</p>
<p>ขั้นคู่เหนือโทนิกบอก <b>ชนิด</b> ด้วย: ในเมเจอร์ 2 3 6 7 = <b>major</b> · 4 5 8 = <b>perfect</b> · ในไมเนอร์ (ฮาร์โมนิก) 3 และ 6 = <b>minor</b></p>
${S('จาก C: major 2nd · major 3rd · perfect 4th · perfect 5th · major 6th', { clef: 'treble', notes: [{ keys: ['C4', 'D4'], dur: 'h' }, { keys: ['C4', 'E4'], dur: 'h' }, { keys: ['C4', 'F4'], dur: 'h' }, { keys: ['C4', 'G4'], dur: 'h' }, { keys: ['C4', 'A4'], dur: 'h' }] })}
<p><b>ย้ายออกเทฟ:</b> เขียนทำนองจากกุญแจซอลลงกุญแจฟา (หรือกลับกัน) ต่ำ/สูงขึ้น 1 ออกเทฟ ชื่อโน้ตเหมือนเดิม</p>
<h3>Terms ใหม่</h3>
<p>dolce · maestoso · grazioso · giocoso · cantabile · sostenuto · tranquillo · sempre · senza · subito · simile · ben · meno mosso · più mosso · ad libitum · allargando · marcato · pesante · sotto voce · con forza</p>`,
        sets: gradeSets(3),
      },
      {
        id: 'a-g4',
        title: 'Grade 4',
        desc: 'breve · duplet · กุญแจอัลโต · ดับเบิลชาร์ป/แฟลต · 5♯/5♭ · ขั้นคู่ทุกชนิด · คอร์ด I IV V · ornaments · เครื่องดนตรี',
        lesson: `
<h3>Rhythm</h3>
<p><b>breve</b> (8 crotchets) · <b>duplet</b> ใน compound time (2 ตัวในเวลาของ 3) · double-dotted notes</p>
${S('6/8: duplet + เขบ็ต 3 ตัว', { clef: 'treble', time: '6/8', beam: true, groups: ['3/8'], tuplets: [{ start: 0, count: 2, occupied: 3 }], notes: Array.from({ length: 5 }, () => N('B4', '8')) })}
<h3>Pitch</h3>
<p><b>กุญแจอัลโต</b>: เส้นกลาง = Middle C (วิโอลา) · <b>ดับเบิลชาร์ป 𝄪</b> (+2 ครึ่งเสียง) · <b>ดับเบิลแฟลต 𝄫</b> (−2) · enharmonic</p>
${S('กุญแจอัลโต: C D E F G จาก Middle C', { clef: 'alto', notes: qs(['C4', 'D4', 'E4', 'F4', 'G4']) })}
<h3>Keys, intervals & chords</h3>
<p>คีย์ถึง <b>5 ชาร์ป / 5 แฟลต</b> (B, D♭ major · G♯, B♭ minor) · <b>chromatic scale</b> · ชื่อขั้น: tonic · supertonic · mediant · subdominant · dominant · submediant · leading note</p>
<p>ขั้นคู่ทุกชนิดภายในออกเทฟ: perfect · major · minor · <b>augmented · diminished</b> (กฎ: perfect ±1 = aug/dim · major −1 = minor −1 = dim)</p>
${S('ทรัยแอด I · IV · V ใน C major', { clef: 'treble', notes: [{ keys: ['C4', 'E4', 'G4'], dur: 'h' }, { keys: ['F4', 'A4', 'C5'], dur: 'h' }, { keys: ['G4', 'B4', 'D5'], dur: 'h' }] })}
<h3>Ornaments & instruments</h3>
<p>trill (tr) · turn · upper / lower mordent · <b>acciaccatura</b> (มีขีด ขยี้เร็ว) · <b>appoggiatura</b> (ไม่มีขีด กินครึ่งค่า) · ตระกูลเครื่องดนตรีในวงออร์เคสตรา (สาย ลมไม้ ทองเหลือง เครื่องกระทบ)</p>
<h3>Terms ใหม่</h3>
<p>cantando · leggiero · rubato · quasi · semplice · smorzando · scherzando · sonoro · tenuto · deciso · delicato · brillante · affettuoso · appassionato · con moto · liberamente · nobilmente · pochettino</p>`,
        sets: gradeSets(4),
      },
    ],
  };

  window.COURSES = window.COURSES || [];
  if (!window.COURSES.some((c) => c.id === course.id)) {
    const i = window.COURSES.findIndex((c) => c.id === 'abrsm');
    window.COURSES.splice(i >= 0 ? i : window.COURSES.length, 0, course);
  }
})();
