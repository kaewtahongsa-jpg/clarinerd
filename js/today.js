/* =========================================================
   today.js — "แผนวันนี้" แบบกดปุ่มเดียวแล้วทำไปทีละงาน (26 ธ.ค. 2569)
   ที่มา: ดรีมสั่ง "พยายามดูของ Arno เยอะๆ เพราะฉันชอบเว็บเค้ามากแล้วอยากเอามาพัฒนา" จึงไล่ดู goarno.io ซ้ำแบบละเอียด
          (โน้ต: docs/research_notes/arno-ดูละเอียด-2569-12-26/) จุดที่ Clarinerd ต่างจาก Arno มากที่สุดคือหน้าแผนของวัน
   ไฟล์นี้ต่อจาก js/plan.js (ใช้ window.CN_PLAN) เพิ่ม 5 อย่าง
     1) ตัวช่วยตั้งแผน 4 ขั้น: วันสอบ → เป้าหมาย → วันฝึกและนาทีต่อวัน → ของเสริมประจำวัน      HOOKS.planSetup · #/myplan/<คอร์ส>/edit
     2) งานของวันเป็นส่วนผสม: บทเรียน ชุดฝึก ทบทวนเรื่องที่เคยพลาด ศัพท์ เกม ทุกงานบอกนาที           HOOKS.planToday
     3) กดปุ่มเดียวแล้วระบบพาไปทีละงาน: แถบบอกว่าอยู่งานที่เท่าไร และปุ่ม "งานถัดไป" เมื่อทำเสร็จ     .td-strip · .td-float · HOOKS.resultActions
     4) ปฏิทินเดือน: วันฝึก วันพัก วันที่ทำแล้ว วันสอบ                                             HOOKS.planCalendar
     5) หน้าห้องเรียน: การ์ด "แผนวันนี้" ขึ้นบนสุดเมื่อมีแผน                                         HOOKS.todayHero
   แผนเก็บที่เดิม (localStorage cn_plan_<รหัส>) เพิ่มช่อง days (วันในสัปดาห์ที่ฝึก 0 = อาทิตย์) mins (นาทีต่อวัน) mix (ของเสริม) แผนเก่าที่ไม่มีช่องเหล่านี้ = ทุกวัน 30 นาที
   รายการงานของวันเก็บที่ localStorage cn_today_<รหัส> สร้างตอนเปิดแผนครั้งแรกของวัน แล้วคงไว้ทั้งวัน (แก้แผน = สร้างใหม่)
   เอาไฟล์นี้ออกจาก index.html เมื่อไร หน้าแผนกลับไปเป็นแบบเดิมของ js/plan.js ส่วนอื่นของเว็บไม่กระทบ
   ========================================================= */
(() => {
  if (!window.CN_PLAN) return;
  const PAGES = (window.CN_PAGES = window.CN_PAGES || {});
  const HOOKS = (window.CN_HOOKS = window.CN_HOOKS || {});
  const C = () => window.CN, S = () => window.Store, UX = () => window.CN_UX || {}, PL = window.CN_PLAN;
  const esc = (s) => C().esc(s);
  const $ = (id) => document.getElementById(id);
  const hashPage = () => location.hash.replace(/^#\/?/, '').split('/')[0];
  const DOW = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'], DOWL = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
  const MONTH = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  const KIND = { lesson: 'บทเรียน', set: 'ชุดฝึก', exam: 'สอบ', weak: 'ทบทวน', vocab: 'ศัพท์', game: 'เกม' };
  const MIX0 = { weak: 1, vocab: 1, game: 0 };
  const mixOf = (p) => Object.assign({}, MIX0, (p && p.mix) || {});
  const minsOf = (p) => (p && +p.mins) || 30;
  const daysOf = (p) => (p && Array.isArray(p.days) && p.days.length ? p.days : [0, 1, 2, 3, 4, 5, 6]);
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* เก็บไม่ได้ก็ใช้ได้เฉพาะรอบนี้ */ } };
  const TKEY = (code) => 'cn_today_' + code;
  const student = () => { const s = S().session(); if (!s || s.type !== 'student') return null; const chk = S().checkCode(s.code); return chk && chk.ok ? chk.rec : null; };
  // "กำลังเรียนตามแผนวันนี้" จำไว้เฉพาะแท็บนี้: ปิดแท็บหรือกด ✕ ที่แถบ = เลิกแสดงแถบ
  const onCid = () => { try { return sessionStorage.getItem('cn_today_on') || ''; } catch (e) { return ''; } };
  const setOn = (cid) => { try { if (cid) sessionStorage.setItem('cn_today_on', cid); else sessionStorage.removeItem('cn_today_on'); } catch (e) {} };

  /* ---------- งานหนึ่งงาน: { t: 'lesson', u } · { t: 'set', s } · { t: 'weak' } · { t: 'vocab' } · { t: 'game' } ---------- */
  const unitOf = (c, id) => c.units.find((u) => u.id === id) || null;
  const setOf = (c, id) => { for (const u of c.units) { const s = u.sets.find((x) => x.id === id); if (s) return { u, s }; } return null; };
  const asTask = (it) => (it.s ? { t: 'set', s: it.s.id } : { t: 'lesson', u: it.x.u.id });
  const tid = (t) => t.t + ':' + (t.u || t.s || '');
  /** เวลาโดยประมาณของงาน (นาที): บทเรียนใช้ตัวนับเดียวกับหน้าห้องเรียน · ชุดฝึกข้อละราว 40 วินาที · ชุดสอบใช้เวลาสอบของชุดนั้น */
  function estMin(c, t) {
    const X = C();
    if (t.t === 'lesson') { const u = unitOf(c, t.u); return u && u.lesson ? X.readMin(u.lesson) : 6; }
    if (t.t === 'set') { const f = setOf(c, t.s); if (!f) return 5; const n = X.countQuestions(f.s) || 10; return f.s.exam ? (f.s.timeLimitMin || Math.ceil(n * 1.2)) : Math.max(3, Math.round(n * 0.7)); }
    return t.t === 'weak' ? 8 : t.t === 'vocab' ? 4 : 1;
  }
  const kindOf = (c, t) => { if (t.t !== 'set') return t.t; const f = setOf(c, t.s); return f && f.s.exam ? 'exam' : 'set'; };
  function titleOf(c, t) {
    if (t.t === 'lesson') { const u = unitOf(c, t.u); return 'อ่านบทเรียน: ' + (u ? u.title : ''); }
    if (t.t === 'set') { const f = setOf(c, t.s); return f ? f.s.title : 'ชุดฝึก'; }
    return t.t === 'weak' ? 'ทบทวนเรื่องที่เคยพลาด' : t.t === 'vocab' ? 'ศัพท์ดนตรีวันนี้' : 'เกมอ่านโน้ต 60 วินาที';
  }
  function subOf(rec, c, t) {
    const X = C();
    if (t.t === 'lesson') return 'อ่านทีละขั้น ท้ายบทมีคำถามเช็กความเข้าใจ';
    if (t.t === 'set') { const f = setOf(c, t.s); return f ? `${esc(f.u.title)} · ${X.countQuestions(f.s)} ข้อ` : ''; }
    if (t.t === 'weak') { const w = X.weakTags(rec.code, c.id).map(([g]) => esc(g)); return 'โจทย์ 15 ข้อจากหัวข้อที่ตอบผิดบ่อย' + (w.length ? ': ' + w.join(' · ') : ''); }
    return t.t === 'vocab' ? 'บัตรคำ คำที่ยังจำไม่ได้จะกลับมาอีกรอบ' : 'ตอบชื่อโน้ตให้ได้มากที่สุด ปิดท้ายของวัน';
  }

  /* ---------- รายการงานของวัน ---------- */
  const sigOf = (p) => [p.exam, p.start, minsOf(p), daysOf(p).join(''), JSON.stringify(mixOf(p))].join('|');
  /** จัดงานของวันนี้
      1) งานตามลำดับของแผน เท่าที่ต้องทำวันนี้จึงจะทันแผนของสัปดาห์ (ตัวเลขเดียวกับ js/plan.js ทำครบรายการของวัน = ยังตามแผน)
         ถ้าช้ากว่าแผนอยู่แล้ว ไม่ยัดงานเกินนาทีที่ตั้งไว้ (หน้าแผนบอกให้ปรับแผนแทน)
      2) ของเสริมที่เลือกไว้ เท่าที่เวลาพอ
      3) เติมงานถัดไปของแผนจนเต็มนาทีที่ตั้งไว้ */
  function compose(rec, c, p, b) {
    const X = C(), mix = mixOf(p), mins = minsOf(p);
    if (b.state === 'over' || b.day.rest) return [];
    const pool = b.seq.filter(b.undone).map(asTask), core = [], extras = [];
    let used = 0, floor = b.day.ahead ? 1 : Math.min(5, Math.max(1, b.day.need));
    if (b.state === 'late') { let m = 0, k = 0; while (k < pool.length && k < floor && (!k || m + estMin(c, pool[k]) <= mins)) m += estMin(c, pool[k++]); floor = Math.max(1, k); }
    const take = () => { const t = pool.shift(); core.push(t); used += estMin(c, t); };
    while (core.length < floor && pool.length) take();
    if (core.length === 1 && core[0].t === 'lesson' && pool.length && pool[0].t === 'set' && setOf(c, pool[0].s).u.id === core[0].u && used + estMin(c, pool[0]) <= mins + 5) take(); // อ่านบทแล้วได้ฝึกชุดแรกของบทนั้นในวันเดียวกัน
    const cand = [];
    if (mix.weak && X.weakTags(rec.code, c.id).length) cand.push({ t: 'weak' });
    if (mix.vocab && PAGES.vocab && (window.GLOSSARY || []).length) cand.push({ t: 'vocab' });
    if (mix.game && PAGES.game) cand.push({ t: 'game' });
    cand.forEach((t) => { const m = estMin(c, t); if (!core.length || used + m <= mins + 3) { extras.push(t); used += m; } });
    while (pool.length && core.length < 6 && used + estMin(c, pool[0]) <= mins) take();
    return [...core, ...extras];
  }
  function dayOf(rec, c, p, b) {
    const all = read(TKEY(rec.code), {}), td = PL.today(), sg = sigOf(p);
    let d = all[c.id];
    if (!d || d.date !== td || d.sig !== sg || !Array.isArray(d.tasks)) { d = { date: td, sig: sg, tasks: compose(rec, c, p, b), done: {}, cur: -1 }; all[c.id] = d; write(TKEY(rec.code), all); }
    d.done = d.done || {};
    d.tasks = d.tasks.filter((t) => (t.t === 'lesson' ? unitOf(c, t.u) : t.t === 'set' ? setOf(c, t.s) : true));
    return d;
  }
  const saveDay = (rec, c, d) => { const all = read(TKEY(rec.code), {}); all[c.id] = d; write(TKEY(rec.code), all); };
  /** งานไหนเสร็จแล้ว: บทเรียน = อ่านถึงขั้นสุดท้าย · ชุดฝึก = มีคะแนนแล้ว · ทบทวน = ทำชุดฝึกจุดอ่อนวันนี้ · ศัพท์และเกม = จบรอบวันนี้ */
  function statusOf(rec, c, b, d) {
    const k = UX().key, td = d.date;
    const weakToday = S().attemptsFor(rec.code).some((a) => a.courseId === c.id && a.setId === 'weak' && a.date && PL.iso(new Date(a.date)) === td);
    return d.tasks.map((t) => {
      if (t.t === 'lesson') { const u = unitOf(c, t.u); return !!u && b.read.has(k(c, u)); }
      if (t.t === 'set') { const f = setOf(c, t.s); return !!f && b.isDone(f.s); }
      if (t.t === 'weak') return weakToday || !C().weakTags(rec.code, c.id).length; // ไม่มีหัวข้อที่อ่อนเหลือแล้ว = ไม่มีอะไรให้ทบทวน
      return !!d.done[t.t];
    });
  }
  function ctxOf(cid, rec0) {
    const rec = rec0 || student(); if (!rec || !cid) return null;
    const c = C().courseById(cid); if (!c || c.comingSoon || !rec.courses.includes(cid)) return null;
    const p = PL.planOf(rec.code, cid); if (!p) return null;
    const b = PL.build(c, p, rec.code), d = dayOf(rec, c, p, b), st = statusOf(rec, c, b, d);
    return { rec, c, p, b, d, st };
  }
  const leftMin = (x) => x.d.tasks.reduce((m, t, i) => m + (x.st[i] ? 0 : estMin(x.c, t)), 0);
  const totalMin = (x) => x.d.tasks.reduce((m, t) => m + estMin(x.c, t), 0);
  const segsHTML = (d, st) => { const nx = st.indexOf(false); return `<div class="td-segs" role="img" aria-label="เสร็จแล้ว ${st.filter(Boolean).length} จาก ${d.tasks.length} งาน">${d.tasks.map((t, i) => `<i class="${st[i] ? 'done' : i === nx ? 'cur' : ''}"></i>`).join('')}</div>`; };
  function headline(x) {
    const n = x.d.tasks.length, k = x.st.filter(Boolean).length;
    if (!n) return x.b.day.rest && x.b.state !== 'done' ? 'วันนี้วันพัก' : 'ทำครบทุกชุดในแผนแล้ว';
    return k === n ? 'ครบแล้ววันนี้' : k ? `เหลืออีก ${n - k} งาน` : `วันนี้มี ${n} งาน`;
  }
  /** งานแรกของวันฝึกถัดไป (ไว้บอกตอนทำครบหรือวันพัก) */
  function nextLine(x) {
    const have = new Set(x.d.tasks.map(tid)), it = x.b.seq.filter(x.b.undone).map(asTask).find((t) => !have.has(tid(t)));
    if (!it) return '';
    let nd = PL.plus(PL.today(), 1), k = 0; while (!PL.isP(x.p, nd) && k++ < 7) nd = PL.plus(nd, 1);
    return `งานถัดไป ${nd === PL.plus(PL.today(), 1) ? 'พรุ่งนี้' : 'วัน' + DOWL[PL.at(nd).getDay()]}: ${esc(titleOf(x.c, it))}`;
  }

  /* ---------- การ์ด "แผนวันนี้" ในหน้าแผน ---------- */
  function cardInner(x) {
    const { rec, c, p, b, d, st } = x, n = d.tasks.length, k = st.filter(Boolean).length, nx = st.indexOf(false);
    const top = `<div class="td-h"><div><p class="eyebrow">แผนวันนี้ · วันที่ ${Math.min(b.day.no, b.day.of)} จาก ${b.day.of}</p><h2>${headline(x)}</h2></div>${n && k < n ? `<span class="td-min">เหลือประมาณ <b>${leftMin(x)}</b> นาที</span>` : ''}</div>`;
    if (!n) {
      const nl = nextLine(x);
      if (b.day.rest && b.state !== 'done') return `${top}<p class="muted td-note">วันนี้เป็นวันพักตามตารางที่ตั้งไว้${nl ? ' ' + nl : ''}</p><div class="row"><button class="btn" data-td="force" data-c="${c.id}">อยากทำล่วงหน้าวันนี้</button></div>`;
      return `${top}<p class="muted td-note">เวลาที่เหลือให้ทำข้อสอบจำลองซ้ำ แล้วกดฝึกจุดอ่อนในเรื่องที่ยังพลาด</p><div class="row">${PAGES.exams ? '<a class="btn primary" href="#/exams">เปิดข้อสอบจำลอง</a>' : ''}<a class="btn" href="#/course/${c.id}">เปิดคอร์สเพื่อทบทวน</a></div>`;
    }
    const rows = d.tasks.map((t, i) => {
      const kd = kindOf(c, t), ok = st[i];
      return `<li><button class="td-i k-${kd}${ok ? ' ok' : i === nx ? ' cur' : ''}" data-td="go" data-c="${c.id}" data-i="${i}"><span class="td-k">${KIND[kd]}</span><span class="td-t"><b>${esc(titleOf(c, t))}</b><span class="small muted">${subOf(rec, c, t)} · ${estMin(c, t)} นาที</span></span>${ok ? '<span class="td-ck" aria-label="เสร็จแล้ว">✓</span>' : '<span class="td-go" aria-hidden="true">›</span>'}</button></li>`;
    }).join('');
    const over = totalMin(x) > minsOf(p) + 10 ? ` · งานของวันนี้ยาวกว่า ${minsOf(p)} นาทีที่ตั้งไว้ เพื่อให้ทันแผนของสัปดาห์นี้` : '';
    const sub = `<p class="small muted td-sub">เสร็จแล้ว ${k} จาก ${n} งาน${b.state === 'late' ? ` · ช้ากว่าแผน ${b.late} ชุด` : ''}${over}</p>`;
    let foot;
    if (k < n) foot = `<div class="row td-act"><button class="btn primary big" data-td="start" data-c="${c.id}">${k ? 'เรียนต่อ' : 'เริ่มเรียนวันนี้'} →</button></div>`;
    else {
      const sk = C().streakOf(S().attemptsFor(rec.code)), nl = nextLine(x);
      foot = `<div class="td-done"><b>เรียนครบ ${n} งานของวันนี้แล้ว</b><p class="small">${[sk && sk.n >= 2 ? `ฝึกต่อเนื่องมา ${sk.n} วัน` : '', nl].filter(Boolean).join(' · ') || 'อยากทำต่อ กดทำเพิ่มล่วงหน้าได้'}</p><div class="row"><button class="btn" data-td="more" data-c="${c.id}">ทำเพิ่มล่วงหน้า</button><a class="btn ghost" href="#/courses">กลับห้องเรียน</a></div></div>`;
    }
    return `${top}${segsHTML(d, st)}${sub}<ol class="td-list">${rows}</ol>${foot}`;
  }
  HOOKS.planToday = (c, b, p, rec) => {
    if (b.state === 'over') return '';
    const d = dayOf(rec, c, p, b), st = statusOf(rec, c, b, d);
    return `<section class="card td" id="tdCard" style="--c:${c.color}">${cardInner({ rec, c, p, b, d, st })}</section>`;
  };

  /* ---------- แถวแผนของคอร์สอื่นในหน้าห้องเรียน: จำนวนงานที่เหลือใช้รายการเดียวกับหน้าแผน ---------- */
  HOOKS.planRowNote = (c, b, p, rec) => {
    if (b.state === 'over' || b.state === 'done') return '';
    const d = dayOf(rec, c, p, b), st = statusOf(rec, c, b, d), n = d.tasks.length, k = st.filter(Boolean).length;
    return !n ? (b.day.rest ? ' · วันนี้วันพัก' : '') : k === n ? ' · งานวันนี้ครบแล้ว' : ` · วันนี้เหลือ ${n - k} งาน`;
  };

  /* ---------- การ์ดบนสุดของหน้าห้องเรียน ---------- */
  let HERO = null;
  HOOKS.todayHeroId = () => HERO;
  HOOKS.todayHero = (rec, order) => {
    HERO = null;
    const c = (order || []).find((k) => PL.planOf(rec.code, k.id)); if (!c) return '';
    const x = ctxOf(c.id, rec); if (!x || x.b.state === 'over') return '';
    HERO = c.id;
    const { b, d, st } = x, n = d.tasks.length, k = st.filter(Boolean).length, nx = st.indexOf(false);
    const left = b.left > 0 ? `<span class="td-left">สอบในอีก ${b.left} วัน</span>` : b.left === 0 ? '<span class="td-left">สอบวันนี้</span>' : '';
    let body;
    if (!n) body = `<p class="where">${b.day.rest && b.state !== 'done' ? 'วันนี้เป็นวันพักตามตารางที่ตั้งไว้' : 'เวลาที่เหลือให้ทำข้อสอบจำลองซ้ำ แล้วฝึกจุดอ่อน'}</p><a class="btn primary big" href="#/myplan/${c.id}">เปิดแผนเรียน</a>`;
    else if (k === n) body = `${segsHTML(d, st)}<p class="where">เรียนครบ ${n} งานแล้ว${nextLine(x) ? ' · ' + nextLine(x) : ''}</p><a class="btn primary big" href="#/myplan/${c.id}">ดูสรุปของวันนี้</a>`;
    else body = `${segsHTML(d, st)}<p class="where">${k ? `เสร็จแล้ว ${k} จาก ${n} งาน · ` : ''}ต่อไป: ${esc(titleOf(c, d.tasks[nx]))} · เหลือประมาณ ${leftMin(x)} นาที</p><button class="btn primary big" data-td="start" data-c="${c.id}">${k ? 'เรียนต่อ' : 'เริ่มเรียนวันนี้'} →</button>`;
    return `<section class="ux-cont td-hero" style="--c:${c.color}"><p class="eyebrow">แผนวันนี้ · ${esc(c.short || c.title)} ${left}</p><h2>${headline(x)}</h2>${body}<p class="small td-hero-more"><a href="#/myplan/${c.id}">ดูงานทั้งหมดและปฏิทิน →</a></p></section>`;
  };

  /* ---------- เริ่มงาน ---------- */
  let AUTO = null; // 'vocab' = เปิดหน้าฝึกศัพท์แล้วเริ่มรอบของวันให้เลย
  function launch(x, i) {
    const X = C(), { rec, c, d } = x, t = d.tasks[i]; if (!t) return;
    setOn(c.id); d.cur = i; saveDay(rec, c, d);
    if (t.t === 'lesson') return X.go(`#/lesson/${c.id}/${t.u}`);
    if (t.t === 'set') { const f = setOf(c, t.s); return X.startPlay(c.id, t.s, f && f.s.exam ? 'exam' : 'practice'); }
    if (t.t === 'weak') return X.startPlay(c.id, 'weak', 'practice');
    if (t.t === 'vocab') { AUTO = 'vocab'; return X.go('#/vocab'); }
    return X.go('#/game');
  }
  /** ศัพท์และเกมไม่มีผลบันทึกในระบบ จึงจดไว้กับรายการงานของวันเมื่อหน้าจบรอบขึ้น */
  function markDone(kind) {
    const rec = student(); if (!rec) return;
    const all = read(TKEY(rec.code), {}), td = PL.today(); let ch = false;
    Object.keys(all).forEach((cid) => { const d = all[cid]; if (d && d.date === td && Array.isArray(d.tasks) && d.tasks.some((t) => t.t === kind) && !(d.done || {})[kind]) { d.done = d.done || {}; d.done[kind] = 1; ch = true; } });
    if (ch) write(TKEY(rec.code), all);
  }

  /* ---------- หน้าผลคะแนน: ปุ่มงานถัดไปของวันนี้อยู่เหนือปุ่มเดิม ---------- */
  const prevActions = HOOKS.resultActions;
  HOOKS.resultActions = (a, rec) => {
    const base = prevActions ? prevActions(a, rec) : '';
    const x = ctxOf(onCid(), rec); if (!x || !x.d.tasks.length) return base;
    const n = x.d.tasks.length, k = x.st.filter(Boolean).length, nx = x.st.indexOf(false), pct = a.total ? Math.round((a.score / a.total) * 100) : 0;
    const weakRes = pct < 50 && a.setId !== 'weak'; // ได้ต่ำกว่าครึ่ง: ปุ่มเดิม (อ่านบทอีกรอบ ทำอีกครั้ง) ยังเป็นปุ่มหลัก
    const btn = nx < 0 ? `<a class="btn${weakRes ? '' : ' primary'}" href="#/myplan/${x.c.id}">ครบแล้ววันนี้ ดูสรุป →</a>` : `<button class="btn${weakRes ? '' : ' primary'}" data-td="go" data-c="${x.c.id}" data-i="${nx}">งานถัดไป: ${esc(titleOf(x.c, x.d.tasks[nx]))} →</button>`;
    return `<div class="td-inline" style="--c:${x.c.color}"><p class="td-inline-h">แผนวันนี้ · เสร็จแล้ว ${k} จาก ${n} งาน</p>${segsHTML(x.d, x.st)}<div class="row">${btn}</div></div>${weakRes ? base : base.replace(/btn primary/g, 'btn')}`;
  };

  /* ---------- แถบแผนวันนี้บนหน้าเรียน และปุ่มงานถัดไปที่ลอยอยู่ล่างจอ ---------- */
  const SHOW = ['lesson', 'learn', 'play', 'result', 'vocab', 'game'];
  let STRIP = null; // { cid, link, plain } แถบล่าสุดที่วาดไว้ ใช้ใส่กลับทันทีเมื่อหน้าถูกวาดใหม่
  // หน้าทำโจทย์: แถบไม่เป็นลิงก์ กันกดพลาดแล้วหลุดออกจากชุดที่ทำอยู่ (ออกได้ทางปุ่ม "ออกจากแบบฝึกหัด" ซึ่งถามยืนยันก่อน)
  const sync = () => { const cid = onCid(), page = hashPage(); if (!cid || !STRIP || STRIP.cid !== cid || !SHOW.includes(page) || $('tdStrip')) return; const main = document.querySelector('#app main'); if (main) main.insertAdjacentHTML('afterbegin', page === 'play' ? STRIP.plain : STRIP.link); };
  function cleanup() { const a = $('tdStrip'), f = $('tdFloat'); if (a) a.remove(); if (f) f.remove(); document.body.classList.remove('td-float-on'); }
  function tick() {
    const page = hashPage();
    if (page === 'vocab') {
      if (AUTO === 'vocab') { const home = document.querySelector('.vc-start'); if (home) { AUTO = null; const btn = home.querySelector('[data-vc="start"]'); if (btn) { btn.click(); return; } markDone('vocab'); } }
      if (document.querySelector('main.vc .try-end')) markDone('vocab');
    }
    if (page === 'game' && document.querySelector('main.gm .try-end')) markDone('game');
    const cid = onCid();
    if (!cid || !SHOW.includes(page)) { STRIP = null; return cleanup(); }
    const x = ctxOf(cid), main = document.querySelector('#app main');
    if (!x || !x.d.tasks.length || !main) { STRIP = null; return cleanup(); }
    const n = x.d.tasks.length, k = x.st.filter(Boolean).length, nx = x.st.indexOf(false), sig = `${cid}:${k}/${n}/${nx}`;
    const sig2 = sig + ':' + (x.d.cur === nx ? 1 : 0) + (page === 'play' ? 'p' : 'l');
    let strip = $('tdStrip');
    if (!strip || strip.dataset.sig !== sig2 || strip.parentNode !== main) {
      if (strip) strip.remove();
      const label = nx < 0 ? 'ครบแล้ววันนี้' : `${x.d.cur === nx ? '' : 'ต่อไป: '}งานที่ ${nx + 1} จาก ${n} · ${esc(titleOf(x.c, x.d.tasks[nx]))}`;
      const inner = `<b>แผนวันนี้</b>${segsHTML(x.d, x.st)}<span class="td-strip-t">${label}</span>`;
      const wrap = (mid) => `<div class="td-strip" id="tdStrip" data-sig="${sig2}" style="--c:${x.c.color}">${mid}<button class="link" data-td="off" aria-label="ซ่อนแถบแผนวันนี้" title="ซ่อนแถบแผนวันนี้">✕</button></div>`;
      STRIP = { cid, link: wrap(`<a class="td-strip-in" href="#/myplan/${cid}" title="เปิดแผนวันนี้">${inner}</a>`), plain: wrap(`<span class="td-strip-in">${inner}</span>`) };
      main.insertAdjacentHTML('afterbegin', page === 'play' ? STRIP.plain : STRIP.link);
    }
    // ปุ่มลอย: ขึ้นเมื่องานที่เปิดจากแผนเสร็จแล้ว (หน้าผลคะแนนมีปุ่มในการ์ดคะแนนอยู่แล้ว · หน้าทำโจทย์ไม่ขึ้น)
    const cur = x.d.cur, ct = cur >= 0 ? x.d.tasks[cur] : null, done = !!ct && !!x.st[cur] && page !== 'play' && page !== 'result';
    // บทเรียนที่ไม่ได้อ่านทีละขั้น (ดูทั้งบทในหน้าเดียว หรือบทสั้นที่ไม่มีแถบขั้น) ระบบไม่รู้ว่าอ่านจบเมื่อไร จึงให้กดบอกเอง
    const lm = document.querySelector('main.lesson-page'), manual = !done && !!ct && ct.t === 'lesson' && !x.st[cur] && page === 'lesson' && location.hash.split('/')[3] === ct.u && !!lm && (lm.classList.contains('ls-all') || !lm.querySelector('.lsteps-top'));
    const want = done || manual, fsig = want ? `${cid}:${nx}:${k}:${manual ? 'm' : 'd'}` : '';
    let fl = $('tdFloat');
    if (!want) { if (fl) fl.remove(); document.body.classList.remove('td-float-on'); return; }
    if (!fl || fl.dataset.sig !== fsig) {
      if (fl) fl.remove();
      const btn = manual ? `<button class="btn primary" data-td="read" data-c="${cid}" data-u="${ct.u}">อ่านจบแล้ว →</button>` : nx < 0 ? `<a class="btn primary" href="#/myplan/${cid}">ดูสรุปของวันนี้ →</a>` : `<button class="btn primary" data-td="go" data-c="${cid}" data-i="${nx}">งานถัดไป →</button>`;
      const line = manual ? 'อ่านจบแล้วกดปุ่มนี้เพื่อไปงานถัดไป' : nx < 0 ? 'เรียนครบทุกงานของวันนี้แล้ว' : `ต่อไป: ${esc(titleOf(x.c, x.d.tasks[nx]))} · ${estMin(x.c, x.d.tasks[nx])} นาที`;
      document.body.insertAdjacentHTML('beforeend', `<div class="td-float" id="tdFloat" data-sig="${fsig}" style="--c:${x.c.color}"><span class="td-float-t"><b>${manual ? `แผนวันนี้ · งานที่ ${cur + 1} จาก ${n}` : `✓ เสร็จแล้ว ${k} จาก ${n} งาน`}</b><i>${line}</i></span>${btn}</div>`);
      document.body.classList.add('td-float-on'); fl = $('tdFloat');
    }
    const tb = document.querySelector('.tabbar'), th = tb && getComputedStyle(tb).display !== 'none' ? tb.getBoundingClientRect().height : 0;
    fl.style.bottom = Math.round(th + 12) + 'px';
  }
  // คำนวณใหม่ไม่เกิน 4 ครั้งต่อวินาที (หน้าเรียนบางหน้าวาดซ้ำถี่ เช่น ตอนเล่นเสียงของภาพโน้ต) ส่วนแถบที่หายไปเพราะหน้าถูกวาดใหม่ sync() ใส่กลับให้ทันทีอยู่แล้ว
  let timer = 0, lastRun = 0;
  const kick = () => { if (timer) return; timer = setTimeout(() => { timer = 0; lastRun = Date.now(); try { tick(); } catch (e) { /* แถบแผนวันนี้มีปัญหาต้องไม่ทำให้หน้าเรียนใช้ไม่ได้ */ } }, Math.max(40, 250 - (Date.now() - lastRun))); };
  window.addEventListener('hashchange', () => { if (hashPage() !== 'vocab') AUTO = null; if (hashPage() !== 'myplan' || (WZ && WZ.edit && !/\/edit$/.test(location.hash))) WZ = null; kick(); }); // ออกจากตัวช่วยตั้งแผน = ทิ้งค่าที่ยังไม่ได้บันทึก
  (function boot() {
    const app = window.CN && window.CN.$app; if (!app) return setTimeout(boot, 60);
    // เกมอ่านโน้ตเปลี่ยนตัวเลขเวลาทุก 0.2 วินาที: ระหว่างเล่นไม่ต้องคำนวณแผนใหม่ทุกครั้ง
    new MutationObserver(() => { const had = !!$('tdStrip'); sync(); if (had && hashPage() === 'game' && !document.querySelector('main.gm .try-end')) return; kick(); }).observe(app, { childList: true, subtree: true });
    kick();
  })();

  /* ---------- ปฏิทินเดือน ---------- */
  let CAL = null; // { cid, ym: 'YYYY-MM' }
  const ymAdd = (ym, n) => { const [y, m] = ym.split('-').map(Number), d = new Date(y, m - 1 + n, 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; };
  function calInner(c, p, rec) {
    const td = PL.today(), [y, m] = CAL.ym.split('-').map(Number), dim = new Date(y, m, 0).getDate(), lead = PL.at(`${CAL.ym}-01`).getDay();
    const by = {}; // วันที่ → { n: จำนวนชุดที่ทำ, exam: คะแนนสอบจับเวลาที่ดีที่สุดของวันนั้น }
    S().attemptsFor(rec.code).filter((a) => a.courseId === c.id && a.date).forEach((a) => { const k = PL.iso(new Date(a.date)), o = (by[k] = by[k] || { n: 0, exam: null }); o.n++; if (a.mode === 'exam' && a.total) o.exam = Math.max(o.exam || 0, Math.round((a.score / a.total) * 100)); });
    const cells = Array.from({ length: lead }, () => '<div class="d out"></div>');
    let did = 0, due = 0;
    for (let n = 1; n <= dim; n++) {
      const s = `${CAL.ym}-${String(n).padStart(2, '0')}`, inPlan = s >= p.start && s <= p.exam, o = by[s], cls = ['d']; let tag = '';
      if (inPlan && s < td && PL.isP(p, s)) due++;
      if (o && inPlan && s < td && PL.isP(p, s)) did++;
      if (s === p.exam) { cls.push('exam'); tag = 'วันสอบ'; }
      else if (o) { cls.push('did'); tag = o.exam !== null ? `สอบ ${o.exam}%` : `✓ ${o.n} ชุด`; }
      else if (!inPlan) cls.push('off');
      else if (!PL.isP(p, s)) { cls.push('rest'); tag = 'พัก'; }
      else if (s < td) { cls.push('miss'); tag = 'ไม่ได้ฝึก'; }
      if (s === td) cls.push('today');
      cells.push(`<div class="${cls.join(' ')}"><b>${n}</b>${tag ? `<i>${tag}</i>` : ''}</div>`);
    }
    const lo = p.start.slice(0, 7), hi = p.exam.slice(0, 7);
    return `<div class="td-cal-h"><h2>ปฏิทินของแผน</h2><div class="td-cal-nav"><button data-td="cal" data-c="${c.id}" data-n="-1" aria-label="เดือนก่อนหน้า" ${CAL.ym <= lo ? 'disabled' : ''}>‹</button><b>${MONTH[m - 1]} ${y + 543}</b><button data-td="cal" data-c="${c.id}" data-n="1" aria-label="เดือนถัดไป" ${CAL.ym >= hi ? 'disabled' : ''}>›</button></div></div>
      <div class="td-cal-grid">${DOW.map((d) => `<span class="dw">${d}</span>`).join('')}${cells.join('')}</div>
      <p class="small muted td-leg"><span><i class="l-did"></i>วันที่ฝึกแล้ว</span><span><i class="l-rest"></i>วันพัก</span><span><i class="l-exam"></i>วันสอบ</span>${due ? `<span>เดือนนี้ฝึกแล้ว ${did} จาก ${due} วันฝึกที่ผ่านมา</span>` : ''}</p>`;
  }
  HOOKS.planCalendar = (c, b, p, rec) => {
    const td = PL.today();
    if (!CAL || CAL.cid !== c.id || CAL.ym < p.start.slice(0, 7) || CAL.ym > p.exam.slice(0, 7)) CAL = { cid: c.id, ym: (td < p.start ? p.start : td > p.exam ? p.exam : td).slice(0, 7) };
    return `<section class="card td-cal" id="tdCal" style="--c:${c.color}">${calInner(c, p, rec)}</section>`;
  };

  /* ---------- ตัวช่วยตั้งแผน 4 ขั้น ---------- */
  let WZ = null, WZHEAD = '';
  const STEPS = ['วันสอบ', 'เป้าหมาย', 'ตารางเวลา', 'ของเสริม'];
  const whenLine = (exam) => { const td = PL.today(); if (!PL.okDate(exam) || exam <= td) return ''; const n = PL.gap(td, exam); return `สอบ ${PL.dmy(exam)} · <b>อีก ${n} วัน</b> (ประมาณ ${Math.max(1, Math.round(n / 7))} สัปดาห์)`; };
  const hr = (m) => (m >= 90 ? `${Math.round(m / 6) / 10} ชั่วโมง` : `${m} นาที`);
  function fitLine(rec, c, w) {
    const td = PL.today();
    if (!PL.okDate(w.exam) || w.exam <= td || !w.days.size) return '';
    const p = { exam: w.exam, start: td, goal: w.goal, days: [...w.days], mins: w.mins }, b = PL.build(c, p, rec.code);
    const need = b.seq.filter(b.undone).reduce((m, it) => m + estMin(c, asTask(it)), 0), nd = Math.max(1, PL.pcount(p, td, PL.plus(w.exam, -1)));
    if (!need) return 'ทำครบทุกชุดของคอร์สนี้แล้ว แผนจะเหลือการทบทวนและข้อสอบจำลอง';
    const per = Math.ceil(need / nd / 5) * 5, head = `งานที่เหลือของคอร์สนี้ประมาณ <b>${hr(need)}</b> · ถึงวันสอบมีวันฝึก ${nd} วัน<br>`;
    if (per > 120) return `${head}เวลาไม่พอสำหรับทำครบทุกชุด ให้ทำข้อสอบจำลองก่อน แล้วฝึกเฉพาะเรื่องที่ยังพลาด`;
    return `${head}ต้องฝึกวันละประมาณ <b>${per} นาที</b>จึงจะจบทุกชุดก่อนสอบ · ${w.mins >= per ? 'เวลาที่เลือกพอ' : `${w.mins} นาทีที่เลือกน้อยกว่านี้ บางวันงานจะยาวกว่าที่ตั้งไว้ ลองเพิ่มวันฝึกหรือนาทีต่อวัน`}`;
  }
  HOOKS.planSetup = (rec, c, p, head) => {
    const id = c.id + '|' + (p ? p.exam + p.start : 'new');
    if (!WZ || WZ.id !== id) WZ = { id, cid: c.id, step: 1, exam: p ? p.exam : '', goal: p ? +p.goal || 80 : 80, days: new Set(daysOf(p)), mins: minsOf(p), mix: mixOf(p), edit: !!p };
    WZHEAD = head; wzDraw(rec, c);
  };
  function wzDraw(rec, c) {
    const X = C(), w = WZ, td = PL.today(), chip = (on, attr, label) => `<button type="button" class="wz-chip${on ? ' on' : ''}" ${attr}>${label}</button>`;
    const steps = `<ol class="wz-steps">${STEPS.map((t, i) => `<li class="${i + 1 < w.step ? 'done' : i + 1 === w.step ? 'cur' : ''}"><button type="button" data-td="wz-step" data-n="${i + 1}" ${i + 1 >= w.step ? 'disabled' : ''}><span>${i + 1 < w.step ? '✓' : i + 1}</span>${t}</button></li>`).join('')}</ol>`;
    let body;
    if (w.step === 1) {
      body = `<h2>สอบวันไหน</h2><p class="muted">ใส่วันสอบของคอร์สนี้ ระบบจะแบ่งบทเป็นรายสัปดาห์ให้ทันก่อนสอบ และนับถอยหลังให้</p>
        <label class="wz-f">วันสอบ<input type="date" id="wzExam" min="${PL.plus(td, 1)}" max="${PL.plus(td, 730)}" value="${w.exam}"></label>
        <p class="plan-quick small"><span class="muted">ยังไม่รู้วันสอบ ตั้งเป้าเรียนให้จบใน</span>${[4, 6, 8, 12].map((n) => `<button type="button" class="chip-btn" data-td="wz-weeks" data-n="${n}">${n} สัปดาห์</button>`).join('')}</p>
        <p class="wz-note" id="wzWhen">${whenLine(w.exam)}</p>`;
    } else if (w.step === 2) {
      const ex = S().attemptsFor(rec.code).filter((a) => a.courseId === c.id && a.mode === 'exam' && a.total).map((a) => Math.round((a.score / a.total) * 100)), last = ex.length ? ex[ex.length - 1] : null;
      const line = last === null ? 'ยังไม่เคยสอบจับเวลาในคอร์สนี้ ทำข้อสอบจำลองชุดแรกเมื่อไร จะเห็นว่าห่างจากเป้าเท่าไร' : last >= w.goal ? `สอบจับเวลาครั้งล่าสุดได้ <b>${last}%</b> ถึงเป้านี้แล้ว` : `สอบจับเวลาครั้งล่าสุดได้ <b>${last}%</b> ยังขาดอีก ${w.goal - last} จึงจะถึงเป้า`;
      body = `<h2>อยากได้คะแนนเท่าไร</h2><p class="muted">เป้าหมายใช้เทียบกับผลสอบจับเวลาของคอร์สนี้ เปลี่ยนทีหลังได้</p>
        <div class="wz-chips">${[60, 70, 80, 90].map((g) => chip(w.goal === g, `data-td="wz-goal" data-n="${g}"`, g + '%')).join('')}</div>
        ${/^abrsm/.test(c.id) ? '<p class="small muted" style="margin:10px 0 0">เกณฑ์ของ ABRSM จากคะแนนเต็ม 75: ผ่าน 50 (67%) · Merit 60 (80%) · Distinction 65 (87%)</p>' : ''}
        <p class="wz-note">${line}</p>`;
    } else if (w.step === 3) {
      body = `<h2>ฝึกวันไหน วันละกี่นาที</h2><p class="muted">แตะวันที่ไม่ว่างเพื่อเปลี่ยนเป็นวันพัก ส่วนนาทีต่อวันใช้จัดจำนวนงานของแต่ละวัน</p>
        <p class="wz-l">วันที่ฝึก</p><div class="wz-days">${DOW.map((d, i) => chip(w.days.has(i), `data-td="wz-day" data-n="${i}" aria-pressed="${w.days.has(i)}" aria-label="วัน${DOWL[i]}"`, d)).join('')}</div>
        <p class="wz-l">วันละกี่นาที</p><div class="wz-chips">${[15, 30, 45, 60].map((n) => chip(w.mins === n, `data-td="wz-min" data-n="${n}"`, n + ' นาที')).join('')}</div>
        <p class="wz-note">${fitLine(rec, c, w)}</p>`;
    } else {
      const row = (k, t, d) => `<label class="wz-t"><input type="checkbox" data-td="wz-mix" data-k="${k}" ${w.mix[k] ? 'checked' : ''}><span><b>${t}</b><i>${d}</i></span></label>`;
      body = `<h2>แต่ละวันอยากให้มีอะไรเพิ่ม</h2><p class="muted">งานหลักของทุกวันคืออ่านบทเรียนและทำชุดฝึกตามลำดับ ส่วนนี้เลือกเพิ่มได้</p>
        ${row('weak', 'ทบทวนเรื่องที่เคยพลาด', 'โจทย์ 15 ข้อจากหัวข้อที่ตัวเองตอบผิดบ่อย ขึ้นเมื่อมีหัวข้อที่ได้ต่ำกว่า 80% ประมาณ 8 นาที')}
        ${PAGES.vocab ? row('vocab', 'ศัพท์ดนตรี', 'บัตรคำวันละรอบ คำที่ยังจำไม่ได้กลับมาบ่อยกว่า ประมาณ 4 นาที') : ''}
        ${PAGES.game ? row('game', 'เกมอ่านโน้ต 60 วินาที', 'ปิดท้ายของวันด้วยเกมตอบชื่อโน้ตให้ได้มากที่สุด') : ''}
        <p class="wz-note">${whenLine(w.exam)} · เป้า ${w.goal}%<br>ฝึกวัน ${DOW.filter((d, i) => w.days.has(i)).join(' ')} วันละ ${w.mins} นาที</p>`;
    }
    const cancel = w.edit ? `<a class="btn ghost" href="#/myplan/${c.id}">ยกเลิก</a>` : `<a class="btn ghost" href="#/course/${c.id}">ยกเลิก</a>`;
    const nav = `<div class="row wz-nav">${w.step === 1 ? cancel : '<button type="button" class="btn" data-td="wz-back">← ย้อนกลับ</button>'}${w.step < 4 ? '<button type="button" class="btn primary" data-td="wz-next">ถัดไป →</button>' : `<button type="button" class="btn primary" data-td="wz-save">${w.edit ? 'บันทึกแผน' : 'สร้างแผนเรียน'}</button>`}</div>
      ${w.edit && w.step === 4 ? '<div class="row wz-more"><button type="button" class="btn ghost" data-td="wz-reset">บันทึกและเริ่มนับสัปดาห์ใหม่จากวันนี้</button><button type="button" class="btn danger" data-td="wz-del">ลบแผน</button></div>' : ''}`;
    X.$app.innerHTML = `${WZHEAD}<section class="card wz" style="--c:${c.color}"><p class="eyebrow">${w.edit ? 'ปรับแผนเรียน' : 'ตั้งแผนเรียน'} · ขั้นที่ ${w.step} จาก 4</p>${steps}<div class="wz-body">${body}</div><p class="error" id="wzErr"></p>${nav}</section></main>${X.watermark(rec)}`;
    const ex = $('wzExam'); if (ex) ex.onchange = () => { w.exam = ex.value; $('wzWhen').innerHTML = whenLine(w.exam); $('wzErr').textContent = ''; };
  }
  function wzClick(a, t) {
    const X = C(), rec = student(), w = WZ; if (!rec || !w) return;
    const c = X.courseById(w.cid); if (!c) return;
    const redraw = () => { const y = window.scrollY; wzDraw(rec, c); window.scrollTo(0, y); }, err = (m) => { const e = $('wzErr'); if (e) e.textContent = m; };
    const n = +t.dataset.n, td = PL.today();
    if (a === 'wz-mix') { w.mix[t.dataset.k] = t.checked ? 1 : 0; return; }
    if (a === 'wz-weeks') { w.exam = PL.plus(td, n * 7); return redraw(); }
    if (a === 'wz-goal') { w.goal = n; return redraw(); }
    if (a === 'wz-day') { if (w.days.has(n)) w.days.delete(n); else w.days.add(n); return redraw(); }
    if (a === 'wz-min') { w.mins = n; return redraw(); }
    if (a === 'wz-step') { if (n < w.step) { w.step = n; wzDraw(rec, c); window.scrollTo(0, 0); } return; }
    if (a === 'wz-back') { w.step = Math.max(1, w.step - 1); wzDraw(rec, c); return window.scrollTo(0, 0); }
    const okExam = PL.okDate(w.exam) && w.exam > td && PL.gap(td, w.exam) <= 730;
    if (a === 'wz-next') {
      if (w.step === 1 && !okExam) return err(PL.okDate(w.exam) && w.exam > td ? 'วันสอบไกลเกิน 2 ปี ลองเลือกวันที่ใกล้กว่านี้' : 'เลือกวันสอบที่ยังมาไม่ถึง หรือกดจำนวนสัปดาห์ด้านล่าง');
      if (w.step === 3 && !w.days.size) return err('เลือกวันฝึกอย่างน้อย 1 วัน');
      w.step++; wzDraw(rec, c); return window.scrollTo(0, 0);
    }
    const all = PL.load(rec.code), old = PL.planOf(rec.code, c.id);
    if (a === 'wz-del') { if (!confirm('ลบแผนเรียนของคอร์สนี้? คะแนนและชุดที่ทำแล้วยังอยู่ครบ')) return; delete all[c.id]; PL.save(rec.code, all); WZ = null; return X.go('#/course/' + c.id); }
    if (a === 'wz-save' || a === 'wz-reset') {
      if (!okExam) { w.step = 1; wzDraw(rec, c); return err('เลือกวันสอบที่ยังมาไม่ถึง'); }
      if (!w.days.size) { w.step = 3; wzDraw(rec, c); return err('เลือกวันฝึกอย่างน้อย 1 วัน'); }
      all[c.id] = { exam: w.exam, start: a === 'wz-save' && old && old.start < w.exam ? old.start : td, goal: w.goal, days: [...w.days].sort(), mins: w.mins, mix: { weak: w.mix.weak ? 1 : 0, vocab: w.mix.vocab ? 1 : 0, game: w.mix.game ? 1 : 0 } };
      PL.save(rec.code, all); WZ = null; X.go('#/myplan/' + c.id); return window.scrollTo(0, 0);
    }
  }

  /* ---------- การคลิก ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-td]'); if (!t) return;
    const a = t.dataset.td, X = C();
    if (a === 'off') { setOn(''); return cleanup(); }
    if (a.indexOf('wz-') === 0) return wzClick(a, t);
    if (a === 'cal') {
      const rec = student(), c = X.courseById(t.dataset.c), p = rec && c ? PL.planOf(rec.code, c.id) : null, box = $('tdCal'); if (!p || !CAL || !box) return;
      const ym = ymAdd(CAL.ym, +t.dataset.n); if (ym < p.start.slice(0, 7) || ym > p.exam.slice(0, 7)) return;
      CAL.ym = ym; box.innerHTML = calInner(c, p, rec); return;
    }
    const x = ctxOf(t.dataset.c || onCid()); if (!x) return;
    if (a === 'read') { X.markRead(x.rec.code, x.c.id + '/' + t.dataset.u); const y = ctxOf(x.c.id), nx = y ? y.st.indexOf(false) : -1; return nx >= 0 ? launch(y, nx) : X.go('#/myplan/' + x.c.id); }
    if (a === 'start') { const nx = x.st.indexOf(false); return nx >= 0 ? launch(x, nx) : X.go('#/myplan/' + x.c.id); }
    if (a === 'go') return launch(x, +t.dataset.i);
    if (a === 'more' || a === 'force') {
      const have = new Set(x.d.tasks.map(tid)), pool = x.b.seq.filter(x.b.undone).map(asTask).filter((k) => !have.has(tid(k)));
      if (!pool.length) return alert('ไม่มีงานเหลือในแผนแล้ว ลองทำข้อสอบจำลองซ้ำ หรือฝึกจุดอ่อนในหน้าคอร์ส');
      const add = pool.slice(0, pool[0].t === 'lesson' && pool[1] && pool[1].t === 'set' ? 2 : 1);
      x.d.tasks = a === 'force' ? add : [...x.d.tasks.filter((k) => k.t === 'lesson' || k.t === 'set'), ...add, ...x.d.tasks.filter((k) => k.t !== 'lesson' && k.t !== 'set')];
      saveDay(x.rec, x.c, x.d); return X.go(location.hash);
    }
  });
  document.addEventListener('change', (e) => { const t = e.target.closest && e.target.closest('[data-td="wz-mix"]'); if (t) wzClick('wz-mix', t); });
})();
