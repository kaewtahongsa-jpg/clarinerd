/* =========================================================
   desk.js — ภาพรวมนักเรียนบนโต๊ะครู (19 ธ.ค. 2569)
   ที่มา: หน้าภาพรวมของศูนย์ครู goarno.io (ใช้งานใน 7 วัน · เวลาฝึก · คะแนนเฉลี่ย · ต้องให้ความสนใจ · กิจกรรมล่าสุด)
   เสียบเข้าหน้า #/admin/home ของ js/teachkit.js ต่อจากการ์ด "คาบนี้สอนอะไร" (ปุ่มหลักของหน้ายังเป็นปุ่มเปิดชุดสอนปุ่มเดียว)
   ใช้ข้อมูลที่ครูเห็นอยู่แล้ว (Store.codes · Store.attempts) ไม่ได้เก็บอะไรเพิ่ม
   กลุ่ม "ควรดูแลก่อน": ไม่ได้ฝึก 7 วันขึ้นไป · คะแนนเฉลี่ย 14 วันต่ำกว่า 60% · รหัสจะหมดอายุใน 3 วัน
   ========================================================= */
(() => {
  const PAGES = (window.CN_PAGES = window.CN_PAGES || {});
  const C = () => window.CN, S = () => window.Store;
  const esc = (s) => C().esc(s);
  const DAY = 86400000, DOW = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : null);
  const avg = (list) => pct(list.reduce((n, a) => n + a.score, 0), list.reduce((n, a) => n + a.total, 0));
  const delta = (now, prev, unit) => (now === null || prev === null || now === prev ? '' : `<i class="${now > prev ? 'up' : 'down'}">${now > prev ? '+' : ''}${now - prev}${unit || ''} จาก 7 วันก่อนหน้า</i>`);

  function overview() {
    const X = C(), td = iso(new Date()), now = Date.now();
    const codes = S().codes().filter((c) => c.active !== false && (!c.expires || c.expires >= td));
    const mineCodes = new Set(codes.map((c) => c.code)), att = S().attempts().filter((a) => mineCodes.has(a.code) && a.date);
    if (!codes.length) return `<section class="card dk-over"><div class="sec-h"><h2>นักเรียนของครู</h2></div>
      <p class="muted">ยังไม่มีนักเรียนที่มีรหัสเข้าเรียน เมื่อนักเรียนเข้ากลุ่มของครูหรือได้รหัสแล้ว ตรงนี้จะสรุปให้ว่าใครฝึกบ้างใน 7 วันที่ผ่านมา และใครควรได้รับการดูแลก่อน</p>
      <p class="tk-links">${PAGES['admin/groups'] ? '<a href="#/admin/groups">ตั้งกลุ่มและชวนนักเรียน</a>' : ''}<a href="#/admin/codes">ดูรายชื่อนักเรียน</a></p></section>`;
    const t = (a) => new Date(a.date).getTime(), in7 = att.filter((a) => now - t(a) < 7 * DAY), prev7 = att.filter((a) => now - t(a) >= 7 * DAY && now - t(a) < 14 * DAY), in14 = att.filter((a) => now - t(a) < 14 * DAY);
    const act = new Set(in7.map((a) => a.code)).size, actPrev = new Set(prev7.map((a) => a.code)).size;
    const mins = Math.round(in7.reduce((n, a) => n + (a.durSec || 0), 0) / 60), a7 = avg(in7), aPrev = avg(prev7), exams = in7.filter((a) => a.mode === 'exam').length;
    // ควรดูแลก่อน
    const last = {}; att.forEach((a) => { if (!last[a.code] || a.date > last[a.code]) last[a.code] = a.date; });
    const idle = codes.filter((c) => { const from = last[c.code] ? new Date(last[c.code]).getTime() : c.created ? new Date(c.created + 'T12:00:00').getTime() : null; return from !== null && now - from >= 7 * DAY; });
    const low = codes.filter((c) => { const m = in14.filter((a) => a.code === c.code); return m.length >= 2 && avg(m) < 60; });
    const soon = codes.filter((c) => c.expires && c.expires <= iso(new Date(now + 3 * DAY)));
    const who = (list) => (list.length ? `${list.slice(0, 4).map((c) => `<a class="dk-who" href="#/admin/student/${encodeURIComponent(c.code)}">${esc(c.name)}</a>`).join('')}${list.length > 4 ? `<span class="small muted">และอีก ${list.length - 4} คน</span>` : ''}` : '<span class="small muted">ไม่มี</span>');
    const bucket = (title, list, hint) => `<div class="dk-b${list.length ? ' has' : ''}"><p class="dk-bh">${title} <span class="badge${list.length ? '' : ' zero'}">${list.length}</span></p><div class="dk-names">${who(list)}</div><p class="small muted">${hint}</p></div>`;
    // ชุดที่ทำรายวัน 7 วันล่าสุด
    const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(now - (6 - i) * DAY), k = iso(d); return { k, label: DOW[d.getDay()], n: att.filter((a) => iso(new Date(a.date)) === k).length }; });
    const max = Math.max(1, ...days.map((d) => d.n));
    const feed = att.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
    const tile = (n, label, sub) => `<div class="dk-tile"><b>${n}</b><span>${label}</span>${sub || ''}</div>`;
    return `<section class="card dk-over">
      <div class="sec-h"><h2>นักเรียนของครู 7 วันที่ผ่านมา</h2><a class="small" href="#/admin/results">ดูผลคะแนนทั้งหมด →</a></div>
      <div class="dk-tiles">
        ${tile(`${act}<small> / ${codes.length}</small>`, 'คนที่เข้ามาฝึก', delta(act, actPrev, ' คน'))}
        ${tile(in7.length, 'ชุดที่ทำ', exams ? `<i>เป็นการสอบจับเวลา ${exams} ครั้ง</i>` : delta(in7.length, prev7.length, ' ชุด'))}
        ${tile(mins, 'นาทีที่ฝึกรวม', act ? `<i>เฉลี่ยคนละ ${Math.round(mins / act)} นาที</i>` : '')}
        ${tile(a7 === null ? '–' : a7 + '%', 'คะแนนเฉลี่ย', delta(a7, aPrev, ''))}
      </div>
      <h3>ควรดูแลก่อน</h3>
      <div class="dk-buckets">
        ${bucket('ไม่ได้ฝึก 7 วันขึ้นไป', idle, 'ทักตามได้จากหน้าผลคะแนน มีข้อความให้คัดลอก')}
        ${bucket('คะแนนเฉลี่ยต่ำกว่า 60%', low, 'นับ 14 วันล่าสุด กดชื่อเพื่อดูหัวข้อที่ยังอ่อน')}
        ${bucket('รหัสจะหมดอายุใน 3 วัน', soon, 'ต่ออายุได้ที่หน้ารายชื่อนักเรียน')}
      </div>
      <div class="dk-two">
        <div><h3>ชุดที่ทำรายวัน</h3><div class="dk-days" role="img" aria-label="จำนวนชุดที่นักเรียนทำในแต่ละวัน 7 วันล่าสุด">${days.map((d) => `<div><i style="height:${Math.max(4, Math.round((d.n / max) * 100))}%" class="${d.n ? '' : 'zero'}"></i><b>${d.n}</b><span>${d.label}</span></div>`).join('')}</div></div>
        <div><h3>ล่าสุด</h3>${feed.length ? `<ul class="dk-feed">${feed.map((a) => `<li><a href="#/admin/attempt/${a.id}"><b>${esc(a.name || '')}</b> ${a.mode === 'exam' ? 'สอบ' : 'ฝึก'} ${esc(a.setTitle || '')}</a><span class="score-pill ${X.scoreClass(pct(a.score, a.total))}">${a.score}/${a.total}</span><span class="small muted">${X.fmtDateTime(a.date)}</span></li>`).join('')}</ul>` : '<p class="small muted">ยังไม่มีใครทำแบบฝึกหัด</p>'}</div>
      </div>
    </section>`;
  }

  const base = PAGES['admin/home'];
  if (base) PAGES['admin/home'] = () => {
    base();
    const at = document.querySelector('main.tk-desk .sec-h');
    if (!at) return;
    try { at.insertAdjacentHTML('beforebegin', overview()); } catch (e) { /* ภาพรวมแสดงไม่ได้ก็ยังใช้โต๊ะครูได้ตามเดิม */ }
  };
})();
