/* =========================================================
   plan.js — แผนเรียนตามวันสอบของนักเรียน (19 ธ.ค. 2569)
   ที่มา: ดรีมขอฟีเจอร์แบบเว็บเตรียมสอบ goarno.io (แผนการเรียนเฉพาะบุคคล + นับถอยหลังวันสอบ)
   นักเรียนใส่วันสอบของคอร์ส → ระบบแบ่งบทเป็นรายสัปดาห์ตามจำนวนชุดฝึกของแต่ละบท
     • สัปดาห์สุดท้ายเก็บไว้ทำข้อสอบจำลองและทบทวนจุดอ่อน (เมื่อมีเวลาตั้งแต่ 4 สัปดาห์ขึ้นไป)
     • บอกว่า "ตามแผน" หรือ "ช้ากว่าแผนกี่ชุด" โดยเทียบชุดที่ทำแล้วกับชุดที่ควรทำเสร็จถึงวันนี้
     • เป้าหมายคะแนน: เทียบกับผลสอบจับเวลาครั้งล่าสุดของคอร์สนั้น
   หน้า: #/myplan/<คอร์ส> · การ์ดในหน้าคอร์ส (HOOKS.coursePlan) · แถวในหน้าห้องเรียน (HOOKS.studentHome)
   ข้อมูลแผนเก็บในเบราว์เซอร์เครื่องนี้ (localStorage cn_plan_<รหัส>) ไม่ได้ส่งขึ้นฐานข้อมูล ครูจึงยังไม่เห็นแผนของนักเรียน
   เอาไฟล์นี้ออกจาก index.html เมื่อไร การ์ดและหน้าแผนหายไปเอง ส่วนอื่นของเว็บไม่กระทบ
   26 ธ.ค. 2569: js/today.js ต่อจากไฟล์นี้ผ่าน window.CN_PLAN และ HOOKS.planSetup / planToday / planCalendar / todayHeroId (ไม่มีไฟล์นั้น หน้าแผนเป็นแบบเดิม)
   ========================================================= */
(() => {
  const PAGES = (window.CN_PAGES = window.CN_PAGES || {});
  const HOOKS = (window.CN_HOOKS = window.CN_HOOKS || {});
  const C = () => window.CN, S = () => window.Store, UX = () => window.CN_UX || {};
  const esc = (s) => C().esc(s);
  const $ = (id) => document.getElementById(id);
  const DAY = 86400000, MON = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = () => iso(new Date());
  const at = (s) => new Date(s + 'T12:00:00');
  const gap = (a, b) => Math.round((at(b) - at(a)) / DAY); // จำนวนวันจาก a ถึง b
  const plus = (s, n) => iso(new Date(at(s).getTime() + n * DAY));
  const dm = (s) => { const d = at(s); return `${d.getDate()} ${MON[d.getMonth()]}`; };
  const dmy = (s) => { const d = at(s); return `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear() + 543}`; };
  const span = (a, b) => (at(a).getMonth() === at(b).getMonth() ? `${at(a).getDate()}–${dm(b)}` : `${dm(a)} – ${dm(b)}`);
  const okDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(at(s));
  /* วันฝึกของแผน (26 ธ.ค. 2569 ตัวช่วยตั้งแผนใน js/today.js): p.days = วันในสัปดาห์ที่ฝึก 0–6 (0 = อาทิตย์) · ไม่มีค่า = ฝึกทุกวัน */
  const isP = (p, s) => !p || !Array.isArray(p.days) || !p.days.length || p.days.includes(at(s).getDay());
  const pcount = (p, a, b) => { let n = 0; for (let d = a, k = 0; d <= b && k < 800; d = plus(d, 1), k++) if (isP(p, d)) n++; return n; };

  const KEY = (code) => 'cn_plan_' + code;
  const load = (code) => { try { return JSON.parse(localStorage.getItem(KEY(code)) || '{}') || {}; } catch (e) { return {}; } };
  const save = (code, all) => { try { localStorage.setItem(KEY(code), JSON.stringify(all)); } catch (e) { /* เก็บไม่ได้ก็ใช้ได้เฉพาะรอบนี้ */ } };
  const planOf = (code, cid) => { const p = load(code)[cid]; return p && okDate(p.exam) && okDate(p.start) && p.exam > p.start ? p : null; };

  /* ลำดับขั้นของคอร์สที่มีแผนเขียนไว้ในบทเรียนแล้ว ต้องตรงกันเสมอ: TPAT22 = แผนติว 6 สัปดาห์ในขั้น "ก่อนเริ่ม" ของบทที่ 1 (data/lessons-tpat.js)
     หนึ่งขั้น = งานหนึ่งสัปดาห์เมื่อเวลาพอดีกับจำนวนขั้น (ไม่นับสัปดาห์ทบทวน) มีเวลามากหรือน้อยกว่านั้น ระบบยืดหรือบีบตามสัดส่วน */
  const STAGES = { tpat22: [['tp-sound', 'tp-rhythm'], ['tp-melody', 'tp-harmony'], ['tp-texture', 'tp-form', 'tp-timbre'], ['tp-instruments', 'tp-ensembles', 'tp-hist-west'], ['tp-hist-thai', 'tp-society', 'tp-listening', 'tp-practice']] };

  /** แบ่งงานเป็นรายสัปดาห์ + สถานะตอนนี้
      หน่วยที่แบ่งคือ "บทเรียน 1 บท" และ "ชุดฝึก 1 ชุด" บทที่ชุดเยอะจึงกินหลายสัปดาห์ได้ และไม่มีสัปดาห์ว่างเมื่อมีเวลานาน
      บทเสริมไม่อยู่ในแผน · บทท้ายคอร์สที่มีแต่ข้อสอบจำลองอยู่สัปดาห์สุดท้าย (ข้อสอบจำลองกลางคอร์ส เช่น ท้ายแต่ละเกรด อยู่ตามลำดับเดิม) */
  function build(c, p, code) {
    const X = C(), k = UX().key, best = X.bestScores(code), read = X.readSet(code);
    const isDone = (s) => k(c, s) in best;
    // ชุดที่มี extra: true (ชุดลงมือทำที่เพิ่ม 26 ธ.ค. 2569): คนที่ทำชุดหลังจากนั้นไปแล้วไม่ถูกนับว่าค้าง (กติกาเดียวกับ courseNext ใน js/ux.js)
    const flat = c.units.flatMap((u) => u.sets), lastDone = flat.reduce((m, s, j) => (isDone(s) ? j : m), -1);
    const inPlan = (s) => !(s.extra && !isDone(s) && flat.indexOf(s) < lastDone);
    const rows = c.units.map((u, i) => ({ u, i, extra: /\(เสริม\)/.test(u.title), exam: !!u.sets.length && u.sets.every((s) => s.exam), hasL: !!(u.lesson || u.hasLesson) }));
    rows.forEach((x, i) => { x.final = x.exam && !x.extra && rows.slice(i + 1).every((y) => y.exam || y.extra); });
    const main = rows.filter((x) => !x.final && !x.extra), fin = rows.filter((x) => x.final), extra = rows.filter((x) => x.extra);
    main.forEach((x) => { x.items = [...(x.hasL || !x.u.sets.length ? [{ x, w: 1 }] : []), ...x.u.sets.filter(inPlan).map((s) => ({ x, s, w: s.exam ? 2 : 1 }))]; });
    const st = STAGES[c.id]; // ทุกขั้นหนักเท่ากัน (1 ขั้น = 1 สัปดาห์เมื่อเวลาพอดี) แล้วแบ่งในขั้นตามจำนวนงาน
    if (st && main.every((x) => st.some((g) => g.includes(x.u.id)))) st.forEach((g) => { const its = main.filter((x) => g.includes(x.u.id)).flatMap((x) => x.items), tot = its.reduce((n, it) => n + it.w, 0) || 1; its.forEach((it) => { it.w /= tot; }); });
    const W = Math.max(1, Math.ceil(gap(p.start, p.exam) / 7)), R = W >= 4 ? 1 : 0, Wm = Math.max(1, W - R);
    const weeks = Array.from({ length: W }, (_, n) => ({ n: n + 1, from: plus(p.start, n * 7), to: n === W - 1 ? p.exam : plus(p.start, n * 7 + 6), items: [], review: !!R && n === W - 1 }));
    const items = main.flatMap((x) => x.items), sum = items.reduce((n, it) => n + it.w, 0) || 1; let acc = 0;
    items.forEach((it) => { const mid = acc + it.w / 2; acc += it.w; weeks[Math.min(Wm - 1, Math.floor((mid / sum) * Wm))].items.push(it); });
    fin.forEach((x) => { if (x.hasL) weeks[W - 1].items.push({ x }); x.u.sets.filter(inPlan).forEach((s) => weeks[W - 1].items.push({ x, s })); });
    weeks.forEach((w) => {
      w.sets = w.items.filter((it) => it.s).map((it) => it.s); w.done = w.sets.filter(isDone).length;
      w.units = []; // รวมงานของสัปดาห์เป็นรายบท: [{ x, sets, lesson }]
      w.items.forEach((it) => { let g = w.units.find((y) => y.x === it.x); if (!g) w.units.push(g = { x: it.x, sets: [], lesson: false }); if (it.s) g.sets.push(it.s); else g.lesson = true; });
    });
    const all = weeks.flatMap((w) => w.sets), done = all.filter(isDone).length, td = today();
    const cur = td < p.start ? 0 : td > p.exam ? W + 1 : Math.min(W, Math.floor(gap(p.start, td) / 7) + 1);
    let expect = 0; // ชุดที่ควรทำเสร็จถึงวันนี้: ครบทุกสัปดาห์ที่ผ่านไปแล้ว + ส่วนของสัปดาห์นี้ตามวันที่ผ่านไป (ไม่นับวันนี้)
    weeks.forEach((w) => {
      if (w.n < cur) expect += w.sets.length;
      else if (w.n === cur) { const len = gap(w.from, w.to) + 1, gone = Math.min(len, Math.max(0, gap(w.from, td))); expect += Math.floor((w.sets.length * gone) / len); }
    });
    const late = Math.max(0, expect - done), left = gap(td, p.exam), weeksLeft = Math.max(1, Math.ceil(Math.max(1, left) / 7));
    const mine = S().attemptsFor(code).filter((a) => a.courseId === c.id);
    const exams = mine.filter((a) => a.mode === 'exam' && a.total).map((a) => Math.round((a.score / a.total) * 100));
    /* งานวันนี้: งานที่ยังค้างจนถึงสิ้นสัปดาห์นี้ หารด้วยจำนวนวันที่เหลือของสัปดาห์ (อย่างน้อยวันละ 1 ไม่เกินวันละ 5) */
    const undone = (it) => (it.s ? !isDone(it.s) : it.x.hasL && !read.has(k(c, it.x.u)));
    const seq = weeks.flatMap((w) => w.items.map((it) => ({ x: it.x, s: it.s, wk: w.n })));
    const curW = weeks[Math.min(W, Math.max(1, cur)) - 1], due = seq.filter((it) => it.wk <= curW.n && undone(it));
    const quota = Math.min(5, Math.max(1, Math.ceil(due.length / Math.max(1, pcount(p, td, curW.to)))));
    const doneToday = new Set(mine.filter((a) => a.date && iso(new Date(a.date)) === td).map((a) => a.setId)).size;
    const need = Math.max(0, quota - doneToday), ahead = !due.length, pool = ahead ? seq.filter(undone) : due;
    const day = { list: pool.slice(0, ahead || !need ? 1 : need), quota, doneToday, need, ahead, no: Math.max(1, gap(p.start, td) + 1), of: Math.max(1, gap(p.start, p.exam)), rest: !isP(p, td) };
    return { weeks, extra, day, seq, undone, W, cur, total: all.length, done, expect, late, left, weeksLeft, isDone, best, read, last: exams.length ? exams[exams.length - 1] : null, prev: exams.length > 1 ? exams[exams.length - 2] : null,
      state: left < 0 ? 'over' : cur === 0 ? 'wait' : done >= all.length ? 'done' : late ? 'late' : 'ok' };
  }
  const weekLabel = (w) => {
    const main = w.units.filter((g) => !g.x.final), fin = w.units.filter((g) => g.x.final), parts = [];
    if (main.length) parts.push(main.length === 1 ? `บทที่ ${main[0].x.i + 1}` : `บทที่ ${main[0].x.i + 1}–${main[main.length - 1].x.i + 1}`);
    if (fin.length) parts.push(fin.length === 1 ? fin[0].x.u.title.replace(/\s*[—(].*$/, '') : `ข้อสอบจำลอง ${fin.length} ชุด`);
    if (w.review || !parts.length) parts.push('ทบทวนจุดอ่อน');
    return parts.join(' · ');
  };
  const stateChip = (b) => (b.state === 'late' ? `<span class="plan-st late">ช้ากว่าแผน ${b.late} ชุด</span>` : b.state === 'done' ? '<span class="plan-st ok">ทำครบทุกชุดแล้ว</span>' : b.state === 'over' ? '<span class="plan-st">เลยวันสอบแล้ว</span>' : b.state === 'wait' ? '<span class="plan-st">ยังไม่ถึงวันเริ่ม</span>' : '<span class="plan-st ok">ตามแผน</span>');
  const countHTML = (b) => (b.left < 0 ? '<div class="plan-count"><b>–</b><i>เลยวันสอบแล้ว</i></div>' : b.left === 0 ? '<div class="plan-count"><b>วันนี้</b><i>วันสอบ</i></div>' : `<div class="plan-count"><b>${b.left}</b><i>วันก่อนสอบ</i></div>`);

  /* ---------- งานวันนี้ ---------- */
  function todayHTML(c, b) {
    if (b.state === 'over') return '';
    const d = b.day, T = (it) => (it.x.final ? '' : `บทที่ ${it.x.i + 1} · `);
    if (!d.list.length) return `<section class="card plan-today"><div class="sec-h"><h2>งานวันนี้</h2></div><p class="muted">ทำครบทุกชุดในแผนแล้ว เวลาที่เหลือให้ทำข้อสอบจำลองซ้ำ แล้วกดฝึกจุดอ่อนในเรื่องที่ยังพลาด</p><div class="row"><a class="btn primary" href="#/course/${c.id}">เปิดคอร์สเพื่อทบทวน</a></div></section>`;
    const rows = d.list.map((it, j) => {
      const first = j === 0 ? ' primary' : '';
      return it.s ? `<li><div><b>${esc(it.s.title)}</b><span class="small muted">${T(it)}${esc(it.x.u.title.replace(/^บทที่ \d+\s*/, ''))}${it.s.exam ? ' · สอบจับเวลา' : ''}</span></div><div class="u-act"><button class="btn${first}" data-play="${c.id}|${it.s.id}|${it.s.exam ? 'exam' : 'practice'}">${it.s.exam ? 'เริ่มสอบ' : 'ฝึก'}</button></div></li>`
        : `<li><div><b>อ่านบทเรียน: ${esc(it.x.u.title)}</b><span class="small muted">อ่านจบแล้วค่อยทำชุดฝึกของบทนี้</span></div><div class="u-act"><a class="btn${first}" href="#/lesson/${c.id}/${it.x.u.id}">เริ่มอ่าน</a></div></li>`;
    }).join('');
    const head = d.ahead ? 'งานของสัปดาห์นี้ครบแล้ว ทำล่วงหน้าได้เลย' : !d.need ? `วันนี้ทำครบ ${d.quota} งานตามแผนแล้ว อยากทำต่อก็ทำได้เลย` : d.doneToday ? `วันนี้ทำไปแล้ว ${d.doneToday} ชุด เหลืออีก ${d.need} งาน` : `วันนี้ทำ ${d.need} งานนี้ก็ทันแผน`;
    return `<section class="card plan-today"><div class="sec-h"><h2>งานวันนี้</h2><span class="small muted">วันที่ ${Math.min(d.no, d.of)} จาก ${d.of}</span></div>
      <p class="small muted plan-today-note">${head}</p><ol class="usteps">${rows}</ol></section>`;
  }

  /* ---------- การ์ดในหน้าคอร์ส ---------- */
  HOOKS.coursePlan = (c, rec) => {
    const p = planOf(rec.code, c.id);
    if (!p) return `<section class="plan-card new" style="--c:${c.color}"><div><b>ตั้งแผนเรียนตามวันสอบ</b><span class="small muted">ใส่วันสอบ ระบบแบ่งบทเป็นรายสัปดาห์และนับถอยหลังให้</span></div><a class="btn" href="#/myplan/${c.id}">ตั้งแผนเรียน</a></section>`;
    const b = build(c, p, rec.code), w = b.weeks[Math.min(b.W, Math.max(1, b.cur)) - 1];
    return `<section class="plan-card" style="--c:${c.color}">${countHTML(b)}
      <div><b>${b.cur >= 1 && b.cur <= b.W ? `สัปดาห์ที่ ${b.cur} จาก ${b.W} · ${esc(weekLabel(w))}` : b.cur === 0 ? `เริ่มแผน ${dm(p.start)}` : 'แผนเรียนจบแล้ว'}</b>
        <span class="small muted">${stateChip(b)} ทำแล้ว ${b.done} จาก ${b.total} ชุด · สอบ ${dmy(p.exam)}</span></div>
      <a class="btn" href="#/myplan/${c.id}">ดูแผน</a></section>`;
  };

  /* ---------- แถวในหน้าห้องเรียน (ต่อจากของเดิมที่ไฟล์อื่นเสียบไว้) ---------- */
  const prevHome = HOOKS.studentHome;
  HOOKS.studentHome = (rec) => {
    const X = C(), all = load(rec.code);
    const rows = (window.COURSES || []).filter((c) => !c.comingSoon && rec.courses.includes(c.id) && planOf(rec.code, c.id) && !(HOOKS.todayHeroId && HOOKS.todayHeroId() === c.id)).map((c) => {
      const b = build(c, all[c.id], rec.code), w = b.weeks[Math.min(b.W, Math.max(1, b.cur)) - 1];
      const today = HOOKS.planRowNote ? HOOKS.planRowNote(c, b, all[c.id], rec) : b.state === 'over' || b.state === 'done' ? '' : b.day.need && !b.day.ahead ? ` · วันนี้เหลือ ${b.day.need} งาน` : ' · งานวันนี้ครบแล้ว';
      return `<a class="plan-row" style="--c:${c.color}" href="#/myplan/${c.id}">${countHTML(b)}<div><b>${esc(c.short || c.title)}</b><span class="small muted">${b.cur >= 1 && b.cur <= b.W ? `สัปดาห์ที่ ${b.cur} จาก ${b.W} · ${esc(weekLabel(w))}` : `สอบ ${dmy(all[c.id].exam)}`}${today}</span></div>${stateChip(b)}</a>`;
    });
    const mine = (window.COURSES || []).some((c) => !c.comingSoon && rec.courses.includes(c.id));
    const ask = !rows.length && mine && !(HOOKS.todayHeroId && HOOKS.todayHeroId()) ? '<section class="plan-card new"><div><b>ตั้งแผนเรียนตามวันสอบ</b><span class="small muted">ใส่วันสอบ ระบบแบ่งบทเป็นรายสัปดาห์ บอกงานของแต่ละวัน และนับถอยหลังให้</span></div><a class="btn" href="#/myplan">ตั้งแผนเรียน</a></section>' : '';
    return (rows.length ? `<div class="plan-rows">${rows.join('')}</div>` : ask) + (prevHome ? prevHome(rec) : '');
  };

  /* ---------- หน้าแผน #/myplan/<คอร์ส> ---------- */
  const formHTML = (c, p) => {
    const td = today(), min = plus(td, 1), max = plus(td, 730);
    return `<form class="plan-form" id="plForm" data-course="${c.id}">
      <label>วันสอบ<input type="date" id="plExam" required min="${min}" max="${max}" value="${p ? p.exam : ''}"></label>
      <p class="plan-quick small"><span class="muted">ยังไม่รู้วันสอบ ตั้งเป้าเรียนให้จบใน</span>${[4, 6, 8, 12].map((n) => `<button type="button" class="chip-btn" data-pl="weeks" data-n="${n}">${n} สัปดาห์</button>`).join('')}</p>
      <label>เป้าหมายคะแนน<select id="plGoal">${[60, 70, 80, 90].map((g) => `<option value="${g}" ${(p ? p.goal : 80) === g ? 'selected' : ''}>${g}%</option>`).join('')}</select></label>
      <p class="error" id="plErr"></p>
      <div class="row"><button class="btn primary${p ? '' : ' big'}">${p ? 'บันทึก' : 'สร้างแผนเรียน'}</button>${p ? '<button type="button" class="btn ghost" data-pl="reset">เริ่มนับสัปดาห์ใหม่จากวันนี้</button><button type="button" class="btn danger" data-pl="del">ลบแผน</button>' : ''}</div>
    </form>`;
  };
  function overview(rec) {
    const X = C(), all = load(rec.code), mine = (window.COURSES || []).filter((c) => !c.comingSoon && rec.courses.includes(c.id));
    const withPlan = mine.filter((c) => planOf(rec.code, c.id)), rest = mine.filter((c) => !planOf(rec.code, c.id));
    if (withPlan.length === 1 && !rest.length) return X.go('#/myplan/' + withPlan[0].id);
    const row = (c) => {
      const b = build(c, all[c.id], rec.code), w = b.weeks[Math.min(b.W, Math.max(1, b.cur)) - 1];
      return `<a class="plan-row" style="--c:${c.color}" href="#/myplan/${c.id}">${countHTML(b)}<div><b>${esc(c.title)}</b><span class="small muted">${b.cur >= 1 && b.cur <= b.W ? `สัปดาห์ที่ ${b.cur} จาก ${b.W} · ${esc(weekLabel(w))}` : `สอบ ${dmy(all[c.id].exam)}`} · ทำแล้ว ${b.done} จาก ${b.total} ชุด</span></div>${stateChip(b)}</a>`;
    };
    X.$app.innerHTML = `${X.studentNav(rec)}<main class="plan">
      <div class="page-head"><p class="eyebrow">แผนเรียนของฉัน</p><h1>สอบวันไหน เรียนถึงไหนแล้ว</h1><p class="muted">ใส่วันสอบของแต่ละคอร์ส ระบบจะแบ่งบทเป็นรายสัปดาห์ บอกงานของแต่ละวัน และนับถอยหลังให้</p></div>
      ${withPlan.length ? `<div class="plan-rows">${withPlan.map(row).join('')}</div>` : ''}
      ${rest.length ? `<div class="sec-h"><h2>${withPlan.length ? 'คอร์สที่ยังไม่ได้ตั้งแผน' : 'เลือกคอร์สที่จะตั้งแผน'}</h2></div>
        <div class="ux-courses">${rest.map((c) => `<a class="ux-course" style="--c:${c.color}" href="#/myplan/${c.id}"><b>${esc(c.title)}</b><span class="go">→</span><span class="meta">${c.units.length} บท ${X.allSets(c).length} ชุดฝึก · ตั้งวันสอบ</span></a>`).join('')}</div>` : ''}
      ${!mine.length ? `<section class="card empty">รหัสนี้ยังไม่ได้เปิดคอร์สไหนเลย <a href="${X.LINE}" target="_blank" rel="noopener">ทัก LINE ครูเพื่อเปิดคอร์ส →</a></section>` : ''}
    </main>${X.watermark(rec)}`;
  }
  PAGES.myplan = (id, rest) => {
    const X = C(), rec = X.requireStudent(); if (!rec) return;
    if (!id) return overview(rec);
    const c = X.courseById(id);
    if (!c || !rec.courses.includes(id) || c.comingSoon) return X.go('#/myplan');
    const p = planOf(rec.code, id), sets = X.allSets(c);
    const head = `${X.studentNav(rec)}<main class="plan"><a class="back" href="#/course/${c.id}">← กลับไปที่คอร์ส</a>
      <div class="page-head" style="--c:${c.color}"><p class="eyebrow">แผนเรียนของฉัน</p><h1 class="accent-title">${esc(c.title)}</h1></div>`;
    // ตัวช่วยตั้งแผนทีละขั้น (js/today.js): ใช้ทั้งตอนตั้งแผนครั้งแรกและตอนปรับแผน (#/myplan/<คอร์ส>/edit)
    if (HOOKS.planSetup && (!p || (rest && rest[0] === 'edit'))) return HOOKS.planSetup(rec, c, p, head);
    if (!p) {
      X.$app.innerHTML = `${head}
        <section class="card"><h2>สอบวันไหน</h2><p class="muted">คอร์สนี้มี ${c.units.length} บท ${sets.length} ชุดฝึก ใส่วันสอบ แล้วระบบจะแบ่งบทเป็นรายสัปดาห์ให้ทำทันก่อนสอบ สัปดาห์สุดท้ายเก็บไว้ทำข้อสอบจำลองและทบทวนจุดอ่อน</p>
          ${formHTML(c, null)}
          <p class="small muted">แก้วันสอบหรือลบแผนได้ทุกเมื่อ แผนนี้เก็บในเครื่องนี้ ถ้าเปลี่ยนเครื่องให้ใส่วันสอบอีกครั้ง ส่วนคะแนนและชุดที่ทำแล้วตามไปทุกเครื่อง</p></section></main>${X.watermark(rec)}`;
      return bind(rec, c);
    }
    const b = build(c, p, rec.code), goal = p.goal || 80;
    const leftSets = b.total - b.done, per = Math.ceil(leftSets / b.weeksLeft);
    const tip = b.state === 'over' ? 'เลยวันสอบที่ตั้งไว้แล้ว ถ้ายังจะฝึกต่อ ตั้งวันสอบใหม่ได้ที่ด้านล่าง'
      : b.state === 'done' ? 'ทำครบทุกชุดแล้ว เวลาที่เหลือใช้ทำข้อสอบจำลองซ้ำและฝึกจุดอ่อน'
      : b.state === 'wait' ? `แผนเริ่มวันที่ ${dmy(p.start)} จะเริ่มก่อนก็ได้`
      : b.state === 'late' ? (HOOKS.planSetup ? `ยังขาดอีก ${b.late} ชุดจึงจะทันแผน ถ้าตามไม่ทัน กด “ปรับแผน” ที่ด้านล่าง แล้วเพิ่มนาทีต่อวัน หรือเริ่มนับสัปดาห์ใหม่จากวันนี้ ระบบจะแบ่งบทที่เหลือให้ใหม่` : `ยังขาดอีก ${b.late} ชุดจึงจะทันแผน ถ้าตามไม่ทัน กดเริ่มนับสัปดาห์ใหม่ที่ด้านล่าง ระบบจะแบ่งบทที่เหลือให้ใหม่`)
      : per > 14 ? `เหลือ ${leftSets} ชุด ใน ${b.left} วัน ทำไม่ครบก็ไม่เป็นไร ให้ทำข้อสอบจำลองก่อน แล้วกดฝึกจุดอ่อนในเรื่องที่ยังพลาด`
      : `เหลือ ${leftSets} ชุด ใน ${b.weeksLeft} สัปดาห์ ทำสัปดาห์ละประมาณ ${per} ชุดก็ทัน`;
    const goalLine = b.last === null ? `ยังไม่ได้ทำชุดสอบจับเวลาของคอร์สนี้ ทำแล้วจะเห็นว่าห่างจากเป้า ${goal}% เท่าไร`
      : `สอบจับเวลาครั้งล่าสุดได้ <b>${b.last}%</b>${b.prev !== null && b.last !== b.prev ? ` (${b.last > b.prev ? 'เพิ่มขึ้น' : 'ลดลง'} ${Math.abs(b.last - b.prev)} จากครั้งก่อน)` : ''} · ${b.last >= goal ? `ถึงเป้า ${goal}% แล้ว` : `ยังขาดอีก ${goal - b.last} จึงจะถึงเป้า ${goal}%`}`;
    const weeks = b.weeks.map((w) => {
      const now = w.n === b.cur, past = w.n < b.cur, full = !!w.sets.length && w.done === w.sets.length;
      const items = w.units.map((g) => {
        const u = g.x.u, k = g.sets.length, n = g.sets.filter(b.isDone).length, T = u.sets.length, isRead = b.read.has(UX().key(c, u));
        const ok = k ? n === k && (!g.lesson || isRead || n > 0) : isRead;
        const a1 = k ? u.sets.indexOf(g.sets[0]) + 1 : 0, part = k && k < T ? `ชุดที่ ${k === 1 ? a1 : `${a1}–${a1 + k - 1}`} จาก ${T} · ` : '';
        return `<li class="${ok ? 'ok' : ''}"><span class="pw-n">${ok ? '✓' : g.x.i + 1}</span><span class="pw-t">${esc(u.title)}</span><span class="small muted">${k ? `${part}ทำแล้ว ${n}/${k}` : 'อ่านบทเรียน'}</span></li>`;
      }).join('');
      return `<section class="plan-week${now ? ' now' : ''}${past ? ' past' : ''}${full ? ' full' : ''}">
        <div class="pw-h"><b>สัปดาห์ที่ ${w.n}</b><span class="small muted">${span(w.from, w.to)}</span>${now ? '<span class="now-chip">สัปดาห์นี้</span>' : ''}${past && !full && w.sets.length ? `<span class="plan-st late">ค้าง ${w.sets.length - w.done} ชุด</span>` : ''}${full ? '<span class="plan-st ok">ครบ</span>' : ''}</div>
        ${items ? `<ol class="pw-list">${items}</ol>` : ''}
        ${w.review || !items ? `<p class="small muted pw-rev">${w.review ? 'สัปดาห์สุดท้ายก่อนสอบ ทำข้อสอบจำลองแบบจับเวลา แล้วกดฝึกจุดอ่อนในเรื่องที่ยังพลาด' : 'สัปดาห์นี้ไม่มีงานใหม่ ใช้ทำชุดที่ค้างและฝึกจุดอ่อน'}</p>` : ''}</section>`;
    }).join('');
    X.$app.innerHTML = `${head}
        <section class="plan-top" style="--c:${c.color}">${countHTML(b)}
          <div><p class="plan-when"><span>สอบ ${dmy(p.exam)} · ${b.cur >= 1 && b.cur <= b.W ? `สัปดาห์ที่ ${b.cur} จาก ${b.W}` : `แผน ${b.W} สัปดาห์`}</span> ${stateChip(b)}</p>
            <div class="cp-prog"><div class="progress"><i style="width:${X.pct(b.done, b.total)}%"></i></div><span>ทำแล้ว ${b.done} จาก ${b.total} ชุด</span></div>
            <p class="small muted">${tip}</p></div></section>
        ${HOOKS.planToday ? HOOKS.planToday(c, b, p, rec) : todayHTML(c, b)}
        <p class="plan-goal">${goalLine}</p>
        ${HOOKS.planCalendar ? HOOKS.planCalendar(c, b, p, rec) : ''}
        <div class="sec-h"><h2>แผนรายสัปดาห์</h2><span class="small muted">บทไหนทำชุดฝึกครบแล้วจะขึ้นเครื่องหมายถูก</span></div>
        <div class="plan-weeks">${weeks}</div>
        ${b.extra.length ? `<p class="small muted plan-extra">บทเสริมไม่อยู่ในแผนและไม่นับในจำนวนชุดข้างบน ทำเมื่อมีเวลา: ${b.extra.map((x) => esc(x.u.title)).join(' · ')}</p>` : ''}
        ${HOOKS.planSetup ? `<p class="plan-editlink"><a class="btn" href="#/myplan/${c.id}/edit">ปรับแผน: วันสอบ เป้าหมาย วันฝึก</a><span class="small muted">แผนนี้เก็บในเครื่องนี้ ถ้าเปลี่ยนเครื่องให้ตั้งแผนอีกครั้ง ส่วนคะแนนและชุดที่ทำแล้วตามไปทุกเครื่อง</span></p>` : `<details class="card plan-edit"><summary>แก้วันสอบ เป้าหมาย หรือลบแผน</summary>${formHTML(c, p)}
          <p class="small muted">แผนนี้เก็บในเครื่องนี้ ถ้าเปลี่ยนเครื่องให้ใส่วันสอบอีกครั้ง ส่วนคะแนนและชุดที่ทำแล้วตามไปทุกเครื่อง</p></details>`}
      </main>${X.watermark(rec)}`;
    bind(rec, c);
  };
  function bind(rec, c) {
    const f = $('plForm'); if (!f) return;
    const put = (p) => { const all = load(rec.code); if (p) all[c.id] = p; else delete all[c.id]; save(rec.code, all); PAGES.myplan(c.id); window.scrollTo(0, 0); };
    f.onsubmit = (e) => {
      e.preventDefault();
      const exam = $('plExam').value, td = today(), old = planOf(rec.code, c.id);
      if (!okDate(exam) || exam <= td) { $('plErr').textContent = 'เลือกวันสอบที่ยังมาไม่ถึง'; return; }
      if (gap(td, exam) > 730) { $('plErr').textContent = 'วันสอบไกลเกิน 2 ปี ลองเลือกวันที่ใกล้กว่านี้'; return; }
      put({ exam, start: old && old.start < exam ? old.start : td, goal: +$('plGoal').value || 80 });
    };
    f.onclick = (e) => {
      const t = e.target.closest('[data-pl]'); if (!t) return;
      const a = t.dataset.pl, old = planOf(rec.code, c.id);
      if (a === 'weeks') { $('plExam').value = plus(today(), +t.dataset.n * 7); $('plErr').textContent = ''; }
      if (a === 'reset' && old) { const exam = $('plExam').value; put({ exam: okDate(exam) && exam > today() ? exam : old.exam, start: today(), goal: +$('plGoal').value || old.goal || 80 }); }
      if (a === 'del' && confirm('ลบแผนเรียนของคอร์สนี้? คะแนนและชุดที่ทำแล้วยังอยู่ครบ')) put(null);
    };
  }
  // ให้ js/today.js (แผนวันนี้แบบทำทีละงาน ปฏิทิน ตัวช่วยตั้งแผน) ใช้ตัวคำนวณชุดเดียวกัน
  window.CN_PLAN = { load, save, planOf, build, today, iso, at, gap, plus, dm, dmy, okDate, isP, pcount, MON, stateChip, countHTML, weekLabel };
})();
