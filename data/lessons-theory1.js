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
  // ช่วง "ลองกดเอง": คีย์เปียโนหรือบรรทัดที่แตะได้ในบทเรียน (js/tap.js วาดให้ · รูปแบบของ cfg ดูหัวข้อ "ลองกดเอง" ในไฟล์นั้น)
  const TRYIT = (cfg) => `<div class="tp-try" data-tp='${JSON.stringify(cfg).replace(/&/g, '&amp;').replace(/'/g, '&#39;')}'></div>`;
  const set = (courseId, unitId, html) => {
    const c = (window.COURSES || []).find((x) => x.id === courseId), u = c && c.units.find((x) => x.id === unitId);
    if (u) u.lesson = html;
  };
  return { S, N, K, A, R, C, BAR, run, inKey, start, H, TIP, WARN, TRY, TRYIT, set };
})();

(() => {
  const { S, N, K, A, R, C, BAR, run, inKey, start, H, TIP, WARN, TRY, set } = window.LESSON_KIT;
  const EXAM = `<div class="callout">ข้อสอบ ABRSM Music Theory เกรด 1–5 สอบออนไลน์ โจทย์เป็นภาษาอังกฤษ ตอบโดยคลิกเลือกหรือพิมพ์ คะแนนเต็ม 75 ผ่านที่ 50 · Merit 60 · Distinction 65 ตรวจรายละเอียดล่าสุดที่เว็บไซต์ ABRSM ก่อนสมัครสอบ</div>`;

  /* GRADE 1: ย้ายไปเป็น 11 บทใน data/lessons-g1.js (7 ธ.ค. 2569) */
  /* GRADE 2: ย้ายไปเป็น 10 บทใน data/lessons-g2.js (7 ธ.ค. 2569) */
  /* GRADE 3: ย้ายไปเป็น 9 บทใน data/lessons-g3.js (9 ธ.ค. 2569) */
})();
