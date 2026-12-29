/* =========================================================
   คอร์ส Harmony: เสียงประสาน 4 แนว (ระดับมหาวิทยาลัย) 13 หน่วย 37 ชุด · 28 ธ.ค. 2569
   โจทย์มาจากตัวสร้างโจทย์ใน js/gen-harmony1.js (บทที่ 1–6) และ js/gen-harmony2.js (บทที่ 7–12)
   บทเรียนของแต่ละหน่วยอยู่ใน data/lessons-harmony1.js และ data/lessons-harmony2.js
   ========================================================= */
(() => {
  const D = 'โจทย์สุ่มใหม่ทุกครั้ง', DX = 'กดคีย์เปียโนบนจอ มีเสียง โจทย์สุ่มใหม่ทุกครั้ง';
  const set = (id, title, gen, n) => ({ id, title, desc: D, source: [{ gen, n }] });
  const extra = (id, title, gen, n) => ({ id, title, desc: DX, extra: true, source: [{ gen, n }] });
  const G1 = ['hTriadQuality', 'hDiatonicSpell', 'hTriadInKey'], G2 = ['hRomanSATB', 'hInversion', 'hFigRealize', 'hFigFromChord'], G3 = ['hVoicingError', 'hDoubledTone', 'hDoublingRule'],
    G4 = ['hFindParallel', 'hVLError', 'hLTResolve'], G5 = ['hCadenceType', 'hPacIac', 'hCadenceChords'], G6 = ['hNextChord', 'hAnalyze6', 'hFunction6'],
    G7 = ['hNCTType', 'hSusType', 'hNCTSpot'], G8 = ['hSixFourType', 'hSixFourResolve'], G9 = ['hV7Inversion', 'hV7ResolveError', 'hDiatonic7', 'hSeventhResolveNote'],
    G10 = ['hSecSpell', 'hSecTarget', 'hAnalyze10'], G11 = ['hCloseKeys', 'hPivot', 'hModWhere'], G12 = ['hAnalyze12', 'hAug6Spell', 'hBorrowed'];
  const GROUPS = [G1, G2, G3, G4, G5, G6, G7, G8, G9, G10, G11, G12];
  const src = (groups, ns) => groups.map((g, i) => ({ gen: g, n: ns[i] }));

  const course = {
    id: 'harmony',
    title: 'Harmony: เสียงประสาน 4 แนว',
    short: 'Harmony',
    color: '#16a34a',
    desc: 'วิชาเสียงประสานระดับมหาวิทยาลัย เรียงตามเนื้อหาวิชาทฤษฎีดนตรีปีหนึ่งและปีสอง เริ่มจากเลขโรมันและตัวเลขกำกับเบส การวางคอร์ดลง 4 แนว กฎการเดินแนวเสียง เคเดนซ์ โน้ตนอกคอร์ด คอร์ดเซเวนท์ secondary dominant การเปลี่ยนกุญแจเสียง จนถึงคอร์ดโครมาติก ทุกบทมีภาพโน้ต 4 แนวที่กดฟังได้ มีช่องให้ลองเขียนเองพร้อมตัวตรวจ และโจทย์สุ่มใหม่ทุกครั้ง ควรผ่านเนื้อหาระดับ ABRSM Grade 5 มาก่อน',
    units: [
      { id: 'h-1', title: 'บทที่ 1 ทบทวนขั้นคู่ ทรัยแอด และคอร์ดในคีย์', desc: 'ขั้นคู่กลมกลืนและไม่กลมกลืน ทรัยแอด 4 ชนิด และทรัยแอดทั้งเจ็ดของคีย์เมเจอร์กับคีย์ไมเนอร์',
        sets: [set('h1-a', 'ชนิดของทรัยแอดและขั้นคู่', ['hTriadQuality', 'hConsonance'], 10), set('h1-b', 'ทรัยแอดในคีย์', ['hDiatonicQuality', 'hDiatonicSpell', 'hTriadInKey'], 10)] },
      { id: 'h-2', title: 'บทที่ 2 เลขโรมัน การพลิกกลับ และตัวเลขกำกับเบส', desc: 'อ่านเลขโรมันให้ออกว่าเป็นคอร์ดอะไร อยู่ในรูปไหน และแปลงตัวเลขกำกับเบสเป็นโน้ต',
        sets: [set('h2-a', 'เลขโรมันและการพลิกกลับ', ['hInversion', 'hRomanSATB', 'hBassNote'], 10), set('h2-b', 'ตัวเลขกำกับเบส', ['hFigMeaning', 'hFigRealize', 'hFigFromChord'], 10),
          extra('h2-do', 'ลงมือทำ: กดคีย์โน้ตเบสของคอร์ด', ['hKeyTone2'], 8)] },
      { id: 'h-3', title: 'บทที่ 3 วางคอร์ดลง 4 แนว', desc: 'ช่วงเสียงของโซปราโน อัลโต เทเนอร์ เบส ระยะห่าง การวางชิดและวางกว้าง และการซ้ำโน้ต',
        sets: [set('h3-a', 'ช่วงเสียง ระยะห่าง และแนวไขว้', ['hVoicingError', 'hSpacingWhich', 'hRange'], 10), set('h3-b', 'การซ้ำโน้ต', ['hDoubledTone', 'hDoublingRule', 'hCloseOpen'], 10)] },
      { id: 'h-4', title: 'บทที่ 4 การเดินแนวเสียง', desc: 'คู่ 5 ขนานและคู่ 8 ขนาน ลีดดิงโน้ต โน้ตร่วม และสูตรเชื่อมคอร์ดรูปพื้นต้นสามแบบ',
        sets: [set('h4-a', 'การเคลื่อนที่และคู่ขนาน', ['hMotion', 'hFindParallel', 'hCommonTone'], 10), set('h4-b', 'หาข้อผิดพลาดในการเดินแนวเสียง', ['hVLError', 'hLTResolve', 'hConnectRule'], 10)] },
      { id: 'h-5', title: 'บทที่ 5 คอร์ดหลัก I IV V และเคเดนซ์', desc: 'หน้าที่ของโทนิก พรีโดมิแนนต์ โดมิแนนต์ และเคเดนซ์ทั้งสี่ชนิด พร้อมชื่อเรียกสองระบบ',
        sets: [set('h5-a', 'เคเดนซ์จากโน้ต', ['hCadenceType', 'hPacIac'], 10), set('h5-b', 'คอร์ดหลักและหน้าที่ของคอร์ด', ['hCadenceChords', 'hCadenceNames', 'hFunction5'], 10)] },
      { id: 'h-6', title: 'บทที่ 6 คอร์ด ii vi iii vii° และทางเดินคอร์ด', desc: 'คอร์ดรองทำงานแทนคอร์ดหลักอย่างไร และคอร์ดไหนควรไปหาคอร์ดไหน',
        sets: [set('h6-a', 'หน้าที่ของคอร์ดและทางเดินคอร์ด', ['hSubstitute', 'hNextChord', 'hFunction6'], 10), set('h6-b', 'วิเคราะห์ทางเดินคอร์ด', ['hAnalyze6', 'hRootMotion'], 10)] },
      { id: 'h-7', title: 'บทที่ 7 โน้ตนอกคอร์ด', desc: 'โน้ตผ่าน โน้ตเคียง โน้ตค้าง อัปโปจจาตูรา และชนิดอื่น แยกจากวิธีเข้าและวิธีออก',
        sets: [set('h7-a', 'ชนิดของโน้ตนอกคอร์ด', ['hNCTType', 'hNCTSpot', 'hNCTDef'], 10), set('h7-b', 'โน้ตค้าง', ['hSusType', 'hSusParts'], 8)] },
      { id: 'h-8', title: 'บทที่ 8 คอร์ด 6/4 สี่แบบ', desc: 'เคเดนเชียล พาสซิง เพดัล และอาร์เพจโจ ใช้ตรงไหน และเขียนอย่างไรให้ถูก',
        sets: [set('h8-a', 'ชนิดของคอร์ด 6/4', ['hSixFourType', 'hSixFourResolve'], 10), set('h8-b', 'วิเคราะห์คอร์ดพลิกกลับ', ['hAnalyze8'], 8)] },
      { id: 'h-9', title: 'บทที่ 9 คอร์ดเซเวนท์', desc: 'V7 กับรูปพลิกกลับทั้งสาม การคลี่คลายโน้ตตัวที่ 7 และคอร์ดเซเวนท์บนขั้นอื่น',
        sets: [set('h9-a', 'V7 และรูปพลิกกลับ', ['hV7Spell', 'hV7Inversion', 'hV7Tendency', 'hV7ResolveError'], 10), set('h9-b', 'คอร์ดเซเวนท์ชนิดอื่น', ['hSeventhQuality', 'hDiatonic7', 'hSeventhResolveNote', 'hAnalyze9'], 10),
          extra('h9-do', 'ลงมือทำ: กดคีย์โน้ตของคอร์ดเซเวนท์', ['hKeyTone9'], 8)] },
      { id: 'h-10', title: 'บทที่ 10 Secondary dominant', desc: 'โดมิแนนต์ของคอร์ดอื่น เช่น V/V และ V7/IV สะกดอย่างไร และอ่านจากเครื่องหมายจรอย่างไร',
        sets: [set('h10-a', 'สะกด secondary dominant', ['hSecSpell', 'hSecTarget', 'hSecAccidental'], 10), set('h10-b', 'อ่าน secondary dominant จากโน้ต', ['hAnalyze10', 'hSecResolve'], 10),
          extra('h10-do', 'ลงมือทำ: กดคีย์โน้ตที่ถูกแปลง', ['hKeyTone10'], 8)] },
      { id: 'h-11', title: 'บทที่ 11 การเปลี่ยนกุญแจเสียงด้วยคอร์ดร่วม', desc: 'คีย์ใกล้ชิด คอร์ดร่วม และการวิเคราะห์ด้วยเลขโรมันสองแถว',
        sets: [set('h11-a', 'คีย์ใกล้ชิดและคอร์ดร่วม', ['hCloseKeys', 'hPivot', 'hPivotRoman'], 10), set('h11-b', 'วิเคราะห์การเปลี่ยนกุญแจเสียง', ['hModWhere', 'hModPivotSpot', 'hNewKeyAcc'], 10)] },
      { id: 'h-12', title: 'บทที่ 12 คอร์ดโครมาติกเบื้องต้น', desc: 'คอร์ดยืม เนโปลิตันซิกซ์ และออกเมนเต็ดซิกซ์สามชนิด',
        sets: [set('h12-a', 'คอร์ดโครมาติก', ['hAnalyze12', 'hAug6Spell', 'hChromFacts'], 10), set('h12-b', 'ออกเมนเต็ดซิกซ์และคอร์ดยืม', ['hAug6Resolve', 'hBorrowed', 'hAug6Spell'], 10)] },
      { id: 'h-test', title: 'ทดสอบรวม', desc: 'ข้อสอบจับเวลาสามชุด ครึ่งแรก ครึ่งหลัง และรวมทั้งวิชา ดูคะแนนแยกหัวข้อว่าบทไหนควรกลับไปทวน',
        sets: [
          { id: 'h-test-1', title: 'ทดสอบครึ่งแรก บทที่ 1 ถึง 6 (20 ข้อ 25 นาที)', exam: true, timeLimitMin: 25, source: src(GROUPS.slice(0, 6), [3, 4, 3, 4, 3, 3]) },
          { id: 'h-test-2', title: 'ทดสอบครึ่งหลัง บทที่ 7 ถึง 12 (20 ข้อ 25 นาที)', exam: true, timeLimitMin: 25, source: src(GROUPS.slice(6), [4, 3, 4, 3, 3, 3]) },
          { id: 'h-test-3', title: 'ทดสอบรวมทั้งวิชา (30 ข้อ 40 นาที)', exam: true, timeLimitMin: 40, source: src(GROUPS, [2, 3, 3, 3, 2, 2, 3, 2, 3, 3, 2, 2]) },
        ] },
    ],
  };

  window.COURSES = window.COURSES || [];
  if (!window.COURSES.some((c) => c.id === course.id)) window.COURSES.push(course);
})();
