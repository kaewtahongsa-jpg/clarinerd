/* =========================================================
   teachkit.js — ฝั่งครูแบบใหม่ (8 ธ.ค. 2569)
   ดรีม: "ครูกับของเด็กไม่ต่างกันเลย ของครูควรแตกต่าง และมีอะไรโดดเด่นพอจะขายครูได้"
   ของในไฟล์นี้
     1) เมนูครูจัดกลุ่มตามงาน: โต๊ะครู · เตรียมสอน · สอน · สั่งงาน · ดูผล · จัดการ
     2) โต๊ะครู (#/admin/home) หน้าแรกหลังเข้าสู่ระบบ
     3) หน้า "สอน" (#/admin/teach) เลือกบท แล้วเปิดชุดสอน
     4) ชุดสอนรายบท (#/admin/deck/<คอร์ส>/<บท>): บทเรียนเป็นสไลด์ + โน้ตครูจากแผนการสอน + ถามทั้งห้อง + ใบงาน
        ตั้งแต่ 27 ธ.ค. 2569 หน้านี้ถูกแทนด้วย "หน้าสอน" ใน js/teach.js (โค้ดชุดสอนแบบสไลด์ข้างล่างยังอยู่ ใช้เมื่อเอา teach.js ออก)
        ตัวอย่างสาธารณะ #/deck-demo/<คอร์ส> (บทแรก จำกัดจำนวนสไลด์)
     5) หน้าสำหรับครู (#/teachers): ชูชุดสอน และเทียบบัญชีครูกับบัญชีนักเรียน
     ไฟล์ Word ข้อสอบจำลองฉบับพิมพ์ และสรุปผลทั้งห้อง อยู่ใน js/teachfiles.js (เมนูและหน้าขายในไฟล์นี้แสดงเมื่อโหลดไฟล์นั้น)
   ต้องโหลดหลัง js/ux.js · เอาไฟล์นี้ออกเมื่อไร ฝั่งครูกลับไปใช้หน้าเดิมใน app.js
   ========================================================= */
(() => {
  const PAGES = (window.CN_PAGES = window.CN_PAGES || {});
  const HOOKS = (window.CN_HOOKS = window.CN_HOOKS || {});
  const OV = (window.CN_OVERRIDE = window.CN_OVERRIDE || {});
  const C = () => window.CN, S = () => window.Store;
  const esc = (s) => C().esc(s);
  const $ = (id) => document.getElementById(id);
  const hp = () => location.hash.replace(/^#\/?/, '').split('/');
  const get = (k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const courses = () => COURSES.filter((c) => !c.comingSoon);
  const hasLesson = (u) => !!(u.lesson || u.hasLesson);
  const unitNo = (c, u) => (/^บทที่/.test(u.title) ? '' : `บทที่ ${c.units.indexOf(u) + 1} · `);
  const canPrint = (st) => { try { return C().printable ? C().printable(st) : true; } catch (e) { return true; } }; // ชุดฟังเสียงล้วนพิมพ์เป็นใบงานไม่ได้

  /* =========================================================
     1) เมนูครู: จัดกลุ่มตามงานของครู
     ========================================================= */
  const ICON = {
    desk: '<path d="M4 10.5 12 4l8 6.5"/><path d="M6.5 9.5V20h11V9.5"/><path d="M10 20v-5h4v5"/>',
    prep: '<path d="M7 4.5h10a1 1 0 0 1 1 1V20H6V5.5a1 1 0 0 1 1-1z"/><path d="M9 9h6M9 12.5h6M9 16h3.5"/>',
    teach: '<path d="M3.5 5h17v10.5h-17z"/><path d="M12 15.5V19M8.5 19.5h7"/><path d="m10.5 8 3.5 2.2-3.5 2.3z"/>',
    assign: '<path d="M20 4 10.5 13.5"/><path d="M20 4 14 20l-3.5-6.5L4 10z"/>',
    track: '<path d="M5 20v-7"/><path d="M12 20V5"/><path d="M19 20v-10"/>',
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
  function groupOf(f) {
    const [page, arg] = hp();
    if (page === 'plans' || page === 'plan' || page === 'term') return 'prep';
    if (page === 'lesson') return 'teach';
    if (page !== 'admin') return '';
    if (arg === 'home') return 'home';
    if (['teach', 'deck', 'class', 'sheet'].includes(arg)) return 'teach';
    if (['homework', 'sheets', 'practice', 'exams', 'paper'].includes(arg)) return 'assign';
    if (['results', 'groups', 'questions', 'student', 'attempt', 'report', 'classlog'].includes(arg)) return 'track';
    if (!arg || arg === 'codes') return f.teacher ? 'track' : 'manage';
    return 'manage';
  }
  HOOKS.adminNav = (active, f) => {
    const g = groupOf(f), arg = hp()[0] === 'admin' ? hp()[1] || 'codes' : active;
    const sub = {
      assign: [['homework', 'การบ้าน'], PAGES['admin/sheets'] && ['sheets', 'ใบงาน'], PAGES['admin/exams'] && ['exams', 'ข้อสอบ'], PAGES['admin/practice'] && ['practice', 'ใบซ้อม']],
      track: [['results', 'ผลคะแนน'], PAGES['admin/classlog'] && ['classlog', 'สรุปคาบ'], PAGES['admin/groups'] && ['groups', 'กลุ่ม'], ['questions', 'คำถาม', f.open], f.teacher && ['codes', 'นักเรียนของฉัน']],
      manage: [!f.teacher && ['codes', 'รหัสนักเรียน'], f.pay && ['payments', 'รับเงิน'], f.owner && ['staff', 'ครู'], f.owner && ['usage', 'การใช้งาน'], ['settings', 'ตั้งค่า']],
    };
    const manage = sub.manage.filter(Boolean)[0][0];
    const top = [['home', 'โต๊ะครู', '#/admin/home', 'desk'], ['prep', 'เตรียมสอน', '#/plans', 'prep'], ['teach', 'สอน', '#/admin/teach', 'teach'], ['assign', 'สั่งงาน', '#/admin/homework', 'assign'], ['track', 'ดูผล', '#/admin/results', 'track', f.open]];
    const bd = (n) => (n ? `<span class="badge">${n}</span>` : '');
    const subs = (sub[g] || []).filter(Boolean);
    const cur = subs.some(([id]) => id === arg) ? arg : subs.some(([id]) => id === active) ? active : g === 'track' && arg !== 'codes' ? (['student', 'attempt', 'report'].includes(arg) ? 'results' : arg) : arg;
    document.body.classList.add('has-tabbar');
    return `<header class="top ux tk"><a class="brand" href="#/admin/home"><span class="dot"></span><b>Clarinerd</b><i class="tk-badge">ครู</i></a>
        <nav class="desk">${top.map(([id, label, href, , n]) => `<a href="${href}" class="${g === id ? 'on' : ''}">${label}${bd(n)}</a>`).join('')}<a href="#/admin/${manage}" class="${g === 'manage' ? 'on' : ''}">จัดการ</a></nav>
        <nav class="me"><a class="mob ${g === 'manage' ? 'on' : ''}" href="#/admin/${manage}">จัดการ</a><button class="link" data-act="logout">ออก</button></nav>
      </header>
      ${subs.length > 1 ? `<nav class="subtabs" aria-label="เมนูย่อย">${subs.map(([id, label, n]) => `<a href="#/admin/${id}" class="${cur === id ? 'on' : ''}">${label}${bd(n)}</a>`).join('')}</nav>` : ''}
      <nav class="tabbar tk" aria-label="เมนูครู" style="grid-template-columns:repeat(5,1fr)">${top.map(([id, label, href, ic, n]) => `<a href="${href}" class="${g === id ? 'on' : ''}">${svg(ic)}<span>${label}</span>${bd(n)}</a>`).join('')}</nav>`;
  };

  /* =========================================================
     2) โต๊ะครู
     ========================================================= */
  const lastDeck = () => { const l = get('cn_tk_last'); const c = l && C().courseById(l.c), u = c && c.units.find((x) => x.id === l.u); return u ? { c, u } : null; };
  PAGES['admin/home'] = () => {
    const X = C(); if (!X.requireAdmin()) return;
    const open = S().adminQuestions ? S().adminQuestions().filter((q) => !q.answer).length : 0;
    const role = S().role ? S().role() : 'owner', teacher = role === 'teacher';
    const l = lastDeck(), nextU = l ? l.c.units.slice(l.c.units.indexOf(l.u) + 1).find(hasLesson) : null;
    const nLessons = courses().reduce((n, c) => n + c.units.filter(hasLesson).length, 0);
    const tile = (n, t, d, links) => `<section class="card tk-tile"><p class="tk-n">${n}</p><h2>${t}</h2><p class="muted small">${d}</p><p class="tk-links">${links.filter(Boolean).map(([h, x, b]) => `<a href="${h}">${x}${b ? `<span class="badge">${b}</span>` : ''}</a>`).join('')}</p></section>`;
    X.$app.innerHTML = `${X.adminNav('home')}
      <main class="tk-desk">
        <div class="page-head"><p class="eyebrow">โต๊ะครู</p><h1>คาบนี้สอนอะไร</h1></div>
        ${l ? `<section class="ux-cont tk-cont" style="--c:${l.c.color}"><p class="eyebrow">สอนล่าสุด</p><h2>${esc(l.u.title)}</h2><p class="where">${esc(l.c.short || l.c.title)}</p>
            <div class="row"><a class="btn primary big" href="#/admin/deck/${l.c.id}/${l.u.id}">เปิดชุดสอนบทนี้ต่อ</a>${nextU ? `<a class="btn" href="#/admin/deck/${l.c.id}/${nextU.id}">บทถัดไป</a>` : ''}<a class="btn ghost" href="#/admin/teach">เลือกบทอื่น</a></div></section>`
          : `<section class="ux-cont tk-cont"><p class="eyebrow">เริ่มตรงนี้</p><h2>เลือกบท แล้วเปิดชุดสอน</h2><p class="where">มี ${nLessons} บท เปิดแล้วฉายได้เลย แต่ละหน้ามีแถบสีเหลืองบอกครูว่าต้องพูดหรือทำอะไร</p>
            <div class="row"><a class="btn primary big" href="#/admin/teach">เลือกบทที่จะสอน</a></div></section>`}
        ${open ? `<a class="news-line" href="#/admin/questions"><span class="tag">รอครูตอบ</span><span>นักเรียนส่งคำถามมา ${open} ข้อ</span></a>` : ''}
        <div class="sec-h"><h2>งานของครู เรียงตามลำดับ</h2></div>
        <div class="tk-tiles">
          ${tile(1, 'เตรียมสอน', 'แผนการสอนรายบทและแผนรายเทอม บอกเวลา ขั้นตอน คำถาม และจุดที่เด็กมักเข้าใจผิด', [['#/plans', 'แผนการสอน']])}
          ${tile(2, 'สอน', 'สไลด์พร้อมฉายทุกบท มีคำแนะนำครูทุกหน้า ตัวอย่างโจทย์ คำถามถามทั้งห้อง และกระดานโน้ต', [['#/admin/teach', 'ชุดสอนรายบท']])}
          ${tile(3, 'สั่งงาน', PAGES['admin/exams'] ? 'การบ้านที่ระบบตรวจให้ ใบงานและข้อสอบจำลองพิมพ์พร้อมเฉลย โหลดเป็น Word ไปแก้ได้ และใบซ้อมที่ส่งเป็นลิงก์' : 'การบ้านที่ระบบตรวจให้ ใบงานพิมพ์พร้อมเฉลย และใบซ้อมที่ส่งเป็นลิงก์', [['#/admin/homework', 'การบ้าน'], PAGES['admin/sheets'] && ['#/admin/sheets', 'ใบงาน'], PAGES['admin/exams'] && ['#/admin/exams', 'ข้อสอบ'], PAGES['admin/practice'] && ['#/admin/practice', 'ใบซ้อม']])}
          ${tile(4, 'ดูผล', PAGES['admin/classlog'] ? 'สรุปผลทั้งห้องหลังฉายโจทย์ คะแนนรายคน หัวข้อที่กลุ่มยังอ่อน และคำถามจากนักเรียน' : 'คะแนนรายคน หัวข้อที่กลุ่มยังอ่อน และคำถามจากนักเรียน', [['#/admin/results', 'ผลคะแนน'], PAGES['admin/classlog'] && ['#/admin/classlog', 'สรุปคาบ'], PAGES['admin/groups'] && ['#/admin/groups', 'กลุ่ม'], ['#/admin/questions', 'คำถาม', open]])}
        </div>
        <p class="small muted tk-manage">${teacher ? '<a href="#/admin/codes">นักเรียนของฉัน</a> · ' : '<a href="#/admin/codes">รหัสนักเรียน</a> · '}<a href="#/admin/settings">ตั้งค่า</a> · <a href="#/teachers">หน้าแนะนำสำหรับครู</a></p>
      </main>`;
  };

  /* =========================================================
     3) หน้า "สอน": เลือกคอร์ส เลือกบท แล้วเปิดชุดสอน
     ========================================================= */
  function teachPage() {
    const X = C(); if (!X.requireAdmin()) return;
    const cs = courses(), l = lastDeck();
    const c = cs.find((x) => x.id === get('cn_tk_course')) || (l && l.c) || cs.find((x) => x.id === 'abrsm') || cs[0];
    const rows = c.units.map((u, i) => {
      const p = X.planOf(c.id, u.id), first = u.sets[0], les = hasLesson(u), cur = l && l.c === c && l.u === u;
      const meta = [les ? 'ชุดสอนทีละขั้น' : '', p ? `แผนการสอน ${p.t} นาที` : '', u.sets.length ? `${u.sets.length} ชุดโจทย์` : '', first && first.exam && canPrint(first) && PAGES['admin/exams'] ? 'ข้อสอบพิมพ์ได้ทั้งฉบับพร้อมเฉลย' : ''].filter(Boolean).join(' · ');
      return `${u.part && (i === 0 || c.units[i - 1].part !== u.part) ? `<h2 class="unit-part" style="--c:${c.color}">${esc(u.part)}</h2>` : ''}
        <section class="card tk-unit" style="--c:${c.color}">
          <div class="tk-uhead"><span class="num" style="background:${c.color}">${i + 1}</span><div><b>${esc(u.title)}${cur ? '<span class="now-chip">สอนล่าสุด</span>' : ''}</b><span class="small muted">${meta}</span></div>
            ${les ? `<a class="btn${cur ? ' primary' : ' hint'}" href="#/admin/deck/${c.id}/${u.id}">เปิดชุดสอน</a>` : first && first.exam && canPrint(first) && PAGES['admin/exams'] ? `<a class="btn hint" href="#/admin/paper/${c.id}/${first.id}">ข้อสอบฉบับพิมพ์</a>` : first ? `<button class="btn hint" data-teach="class|${c.id}|${first.id}">ฉายโจทย์</button>` : ''}</div>
          <details class="tk-more"><summary>แผนการสอน โจทย์ฉายหน้าห้อง และใบงานของบทนี้</summary>
            <p class="tk-links">${p ? `<a href="#/plan/${c.id}/${u.id}">แผนการสอน</a>` : ''}${les ? `<a href="#/lesson/${c.id}/${u.id}">บทเรียนแบบที่นักเรียนอ่าน</a>` : ''}</p>
            <ul class="sets">${u.sets.map((st) => `<li><div><b>${esc(st.title)}</b></div><div class="set-btns"><button class="btn" data-teach="class|${c.id}|${st.id}">ฉายโจทย์</button>${!canPrint(st) ? '' : st.exam && PAGES['admin/exams'] ? `<a class="btn" href="#/admin/paper/${c.id}/${st.id}">ฉบับพิมพ์</a>` : `<button class="btn" data-teach="sheet|${c.id}|${st.id}">ใบงาน</button>`}</div></li>`).join('')}</ul></details>
        </section>`;
    }).join('');
    X.$app.innerHTML = `${X.adminNav('teach')}
      <main>
        <div class="page-head"><p class="eyebrow">สอน</p><h1>เลือกบทที่จะสอน</h1><p class="muted">เลือกคอร์ส แล้วกด “เปิดชุดสอน” ของบทที่จะสอน ฉายขึ้นจอได้เลย</p></div>
        <div class="tk-chips" role="tablist">${cs.map((x) => `<button class="${x === c ? 'on' : ''}" data-tk="course" data-id="${x.id}" style="--c:${x.color}">${esc(x.short || x.title)}</button>`).join('')}</div>
        <p class="small muted tk-cinfo">${esc(c.title)} · ${c.units.length} บท${X.planOf(c.id, (c.units[0] || {}).id) ? ` · <a href="#/term/${c.id}">แผนรายเทอม</a>` : ''}</p>
        ${rows}
      </main>`;
  }

  /* =========================================================
     4) ชุดสอนรายบท
     ========================================================= */
  let DK = null; // { c, u, p, slides, i, shown, notes, demo }
  const DEMO_MAX = 7;
  function buildSlides(c, u) {
    const box = document.createElement('div'); box.innerHTML = u.lesson || '';
    const slides = [{ kind: 'title' }], BUDGET = 760;
    let step = { title: 'ภาพรวมของบท', num: '' }, buf = [], w = 0;
    const weight = (n) => Math.min(700, n.textContent.trim().length) + ((n.matches('.lesson-staff') ? 1 : 0) + n.querySelectorAll('.lesson-staff, img, svg').length) * 330 + n.querySelectorAll('tr').length * 45;
    const flush = () => { if (!buf.length) return; slides.push({ kind: 'content', step: step.title, num: step.num, html: buf.map((n) => n.outerHTML).join('') }); buf = []; w = 0; };
    [...box.children].forEach((n) => {
      if (n.matches('h3.step-h')) { flush(); const t = n.cloneNode(true), no = t.querySelector('span'); if (no) no.remove(); step = { title: t.textContent.trim(), num: no ? no.textContent.trim() : '' }; return; }
      if (n.matches('details.try')) {
        flush();
        const q = n.querySelector('summary').cloneNode(true), lab = q.querySelector('b'); if (lab) lab.remove();
        slides.push({ kind: 'ask', step: step.title, num: step.num, q: q.innerHTML.trim(), a: [...n.children].filter((x) => x.tagName !== 'SUMMARY').map((x) => x.outerHTML).join('') });
        return;
      }
      const wn = weight(n);
      if (buf.length && w + wn > BUDGET) { const lastN = buf[buf.length - 1]; if (/^H[2-6]$/.test(lastN.tagName) && buf.length > 1) { buf.pop(); flush(); buf.push(lastN); w = weight(lastN); } else flush(); }
      buf.push(n); w += wn;
    });
    flush();
    if (u.sets.length) slides.push({ kind: 'check' });
    slides.push({ kind: 'end' });
    return slides;
  }
  function openDeck(cid, uid, demo) {
    const X = C(), c = X.courseById(cid);
    let u = c && (uid ? c.units.find((x) => x.id === uid) : c.units.find((x) => x.lesson));
    if (!c || !u || !u.lesson) return X.go(demo ? '#/teachers' : '#/admin/teach');
    if (!DK || DK.c !== c || DK.u !== u || !!DK.demo !== !!demo) {
      let slides = buildSlides(c, u); const full = slides.length;
      if (demo) { const body = slides.filter((x) => x.kind !== 'end'); slides = [...body.slice(0, DEMO_MAX), { kind: 'cut', more: body.length > DEMO_MAX }]; }
      const sv = (() => { try { return JSON.parse(sessionStorage.getItem('cn_dk') || 'null'); } catch (e) { return null; } })();
      DK = { c, u, p: X.planOf(cid, u.id), slides, full, i: sv && sv.id === cid + '/' + u.id + (demo ? '/d' : '') ? Math.min(sv.i, slides.length - 1) : 0, shown: false, notes: false, demo: !!demo };
      if (!demo) put('cn_tk_last', { c: cid, u: u.id });
    }
    drawDeck();
  }
  const dkHead = (s) => (s.step ? `<p class="dk-step">${s.num ? `<span>${esc(s.num)}</span>` : ''}${esc(s.step)}</p>` : '');
  function slideHTML(D, s) {
    const X = C(), c = D.c, u = D.u, p = D.p;
    if (s.kind === 'title') return `<div class="dk-title"><p class="dk-kicker">${esc(c.short || c.title)} · ${unitNo(c, u).replace(' · ', '')}</p><h1>${esc(u.title)}</h1>
      ${p ? `<p class="dk-sub">เมื่อจบคาบนี้ นักเรียนจะ</p><ol>${p.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ol>` : u.desc ? `<p class="dk-sub">${esc(u.desc)}</p>` : ''}</div>`;
    if (s.kind === 'content') return `${dkHead(s)}<div class="lesson-body">${s.html}</div>`;
    if (s.kind === 'ask') return `${dkHead(s)}<div class="dk-ask"><p class="dk-asklabel">ถามทั้งห้อง</p><div class="dk-q">${s.q}</div>
      ${D.shown ? `<div class="dk-a"><p class="dk-alabel">เฉลย</p>${s.a}</div>` : '<p class="dk-hold">ให้นักเรียนคิดและตอบก่อน แล้วค่อยกด “เฉลย”</p>'}</div>`;
    if (s.kind === 'check') {
      const sets = u.sets.filter((x) => !x.exam), list = sets.length ? sets : u.sets;
      return `<div class="dk-title"><p class="dk-kicker">เช็กความเข้าใจทั้งห้อง</p><h1>ฉายโจทย์ทีละข้อ ให้ทุกคนตอบก่อนเฉลย</h1>
        <p class="dk-sub">นักเรียนตอบจากมือถือด้วยการสแกน QR หรือยกมือให้ครูนับก็ได้ ไม่ต้องมีบัญชี</p>
        <div class="dk-acts">${D.demo ? `<a class="btn primary big" href="#/teach-demo/${c.id}">ลองฉายโจทย์ตัวอย่าง 5 ข้อ</a>`
          : list.slice(0, 4).map((st, k) => `<button class="btn${k === 0 ? ' primary big' : ''}" data-tk="class" data-set="${st.id}">${k === 0 ? 'ฉายโจทย์: ' : ''}${esc(st.title)}</button>`).join('')}</div></div>`;
    }
    if (s.kind === 'cut') return `<div class="dk-title"><p class="dk-kicker">ตัวอย่างจบที่ตรงนี้</p><h1>${s.more ? `ชุดสอนฉบับเต็มของบทนี้มี ${D.full} สไลด์` : 'นี่คือชุดสอนของบทแรก'}</h1>
      <p class="dk-sub">บัญชีครูเปิดชุดสอนได้ทุกบทในทุกคอร์ส พร้อมโน้ตของครู ใบงานพร้อมเฉลย และพิมพ์สไลด์เป็น PDF ได้ สมัครบัญชีครูได้ฟรี</p>
      <div class="dk-acts"><a class="btn primary big" href="#/teachers" data-tk="to-signup">สมัครบัญชีครูฟรี</a><a class="btn" href="#/teachers">กลับไปหน้าสำหรับครู</a></div></div>`;
    // จบบท
    const nextU = c.units.slice(c.units.indexOf(u) + 1).find((x) => x.lesson), first = u.sets.find((x) => !x.exam && canPrint(x)) || u.sets.find(canPrint);
    return `<div class="dk-title"><p class="dk-kicker">จบบท</p><h1>สั่งงานต่อจากคาบนี้</h1>
      ${p ? `<p class="dk-sub"><b>การบ้านที่แนะนำ</b> ${esc(p.hw)}<br><b>เกณฑ์ผ่าน</b> ${esc(p.pass)}</p>` : ''}
      <div class="dk-acts">${!first ? '' : first.exam && PAGES['admin/exams'] ? `<a class="btn primary big" href="#/admin/paper/${c.id}/${first.id}">เปิดข้อสอบฉบับพิมพ์</a>` : `<button class="btn primary big" data-tk="sheet" data-set="${first.id}">พิมพ์ใบงานพร้อมเฉลย</button>`}
        ${PAGES['admin/groups'] ? '<a class="btn" href="#/admin/homework/new">สั่งการบ้านให้กลุ่ม</a>' : ''}${PAGES['admin/practice'] ? '<a class="btn" href="#/admin/practice">ทำใบซ้อมส่งทาง LINE</a>' : ''}
        ${nextU ? `<a class="btn" href="#/admin/deck/${c.id}/${nextU.id}">ไปชุดสอนบทถัดไป</a>` : ''}<a class="btn ghost" href="#/admin/teach">กลับไปเลือกบท</a></div></div>`;
  }
  function notesHTML(D) {
    const p = D.p; if (!p) return '<p class="muted">บทนี้ยังไม่มีแผนการสอน</p>';
    return `<h3>ลำดับคาบ ${p.t} นาที</h3><table class="dk-plan">${p.steps.map(([m, k, t]) => `<tr><td>${esc(m)}</td><td><b>${esc(k)}</b><br>${esc(t)}</td></tr>`).join('')}</table>
      <h3>คำถามที่ใช้ถามในคาบ</h3><ul>${p.ask.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <h3>จุดที่นักเรียนมักเข้าใจผิด</h3><ul>${p.miss.map(([a, b]) => `<li><b>${esc(a)}</b><br>${esc(b)}</li>`).join('')}</ul>
      <h3>ปรับตามผู้เรียน</h3><ul><li><b>ยังไม่ทัน</b> ${esc(p.ext[0])}</li><li><b>ไปได้เร็ว</b> ${esc(p.ext[1])}</li></ul>
      <p><a class="btn sm" href="#/plan/${D.c.id}/${D.u.id}">เปิดแผนการสอนฉบับพิมพ์</a></p>`;
  }
  const drawStaffs = (root) => root.querySelectorAll('.lesson-staff:not([data-done])').forEach((el) => { try { Music.renderStaff(el, JSON.parse(el.dataset.n)); el.dataset.done = '1'; } catch (e) { el.remove(); } });
  function drawDeck() {
    const X = C(), D = DK, n = D.slides.length, s = D.slides[D.i], ask = s.kind === 'ask' && !D.shown;
    const steps = []; D.slides.forEach((x, k) => { const key = x.kind === 'content' || x.kind === 'ask' ? 's' + x.step : x.kind + k; if (!steps.length || steps[steps.length - 1].key !== key) steps.push({ key, from: k, to: k }); else steps[steps.length - 1].to = k; });
    document.body.dataset.side = 'teacher';
    X.$app.innerHTML = `<main class="deck${D.notes ? ' with-notes' : ''}" style="--c:${D.c.color}">
      <header class="deck-top"><a class="link" href="${D.demo ? '#/teachers' : '#/admin/teach'}">✕ ออก</a>
        <span class="deck-title">${esc(D.c.short || D.c.title)} · ${esc(D.u.title)}${D.demo ? ' · ตัวอย่าง' : ''}</span>
        <span class="deck-tools"><button class="btn sm${D.notes ? ' on' : ''}" data-tk="notes">โน้ตครู</button>${D.demo ? '' : '<button class="btn sm" data-tk="print">พิมพ์สไลด์</button>'}<button class="btn sm dk-full" data-tk="full">เต็มจอ</button></span></header>
      <div class="deck-body">
        <section class="deck-stage"><div class="deck-slide k-${s.kind}" id="dkSlide">${slideHTML(D, s)}</div></section>
        ${D.notes ? `<aside class="deck-notes"><p class="eyebrow">โน้ตของครู</p>${notesHTML(D)}</aside>` : ''}
      </div>
      <footer class="deck-nav"><button class="btn" data-tk="prev" ${D.i === 0 ? 'disabled' : ''} aria-label="สไลด์ก่อนหน้า">←</button>
        <div class="deck-prog">${steps.map((st) => `<button data-tk="go" data-i="${st.from}" class="${D.i >= st.from && D.i <= st.to ? 'cur' : D.i > st.to ? 'done' : ''}" aria-label="ไปสไลด์ที่ ${st.from + 1}"></button>`).join('')}</div>
        <span class="deck-count">${D.i + 1} / ${n}</span>
        ${D.i === n - 1 && !ask ? '' : `<button class="btn primary" data-tk="next">${ask ? 'เฉลย' : 'ถัดไป →'}</button>`}</footer>
    </main>`;
    drawStaffs(X.$app);
    try { sessionStorage.setItem('cn_dk', JSON.stringify({ id: D.c.id + '/' + D.u.id + (D.demo ? '/d' : ''), i: D.i })); } catch (e) {}
  }
  function deckStep(d) {
    const D = DK; if (!D || !document.querySelector('main.deck')) return;
    const s = D.slides[D.i];
    if (d > 0 && s.kind === 'ask' && !D.shown) D.shown = true;
    else { const k = Math.max(0, Math.min(D.slides.length - 1, D.i + d)); if (k === D.i) return; D.i = k; D.shown = false; }
    Music.stop(); drawDeck(); const st = document.querySelector('.deck-stage'); if (st) st.scrollTop = 0; window.scrollTo(0, 0);
  }
  async function deckOpenSet(setId, kind) {
    const D = DK, X = C(), st = X.allSets(D.c).find((x) => x.id === setId); if (!st) return;
    let ok = false; try { ok = await S().loadCourseAdmin(D.c.id); } catch (e) { ok = false; }
    let qs = ok ? X.buildQuestions(st) : [];
    if (!qs.length) return alert('เปิดชุดนี้ไม่ได้ ลองใหม่อีกครั้ง');
    const back = location.hash, title = D.c.short || D.c.title;
    if (kind === 'class') return X.showClass({ title, sub: st.title, qs: qs.slice(0, 8), back });
    qs = qs.filter((q) => !q.audio).slice(0, 10);
    if (!qs.length) return alert('ชุดนี้เป็นโจทย์ฟังเสียงทั้งหมด พิมพ์เป็นใบงานไม่ได้ ใช้การฉายโจทย์แทน');
    X.showSheet({ title, sub: st.title, qs, back, reroll: [D.c.id, setId, 10] });
  }
  function deckPrint() {
    const D = DK; if (!D) return;
    document.querySelectorAll('.deck-print').forEach((x) => x.remove());
    const box = document.createElement('div'); box.className = 'deck-print'; box.style.setProperty('--c', D.c.color);
    const keep = D.shown;
    box.innerHTML = D.slides.filter((s) => s.kind !== 'check' && s.kind !== 'end').map((s) => { D.shown = true; return `<div class="deck-slide k-${s.kind}">${slideHTML(D, s)}</div>`; }).join('')
      + `<p class="deck-printfoot">${esc(D.c.title)} · ${esc(D.u.title)} · Clarinerd · ครูดรีม · ใช้สอนนักเรียนของตัวเองได้ ห้ามเผยแพร่ซ้ำหรือขาย</p>`;
    D.shown = keep;
    document.body.appendChild(box); drawStaffs(box);
    const done = () => { box.remove(); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
  }
  PAGES['deck-demo'] = (cid) => openDeck(cid, null, true);
  OV.admin = (arg, rest) => {
    if (arg === 'teach') return teachPage();
    if (arg === 'deck') { if (!C().requireAdmin()) return; return openDeck(rest[0], rest[1], false); }
    return false;
  };

  /* =========================================================
     5) หน้าสำหรับครู (สาธารณะ)
     ========================================================= */
  OV.teachers = (arg) => { // #/teachers/join = เปิดมาที่ฟอร์มสมัครบัญชีครูเลย (ปุ่มท้ายตัวอย่างชุดสอน ใบงาน และข้อสอบ)
    const X = C(), s = S().session(), adm = !!(s && s.type === 'admin'), tt = !!PAGES['admin/groups'];
    const nLessons = courses().reduce((n, c) => n + c.units.filter(hasLesson).length, 0);
    const demos = courses().filter((c) => X.PREVIEW[c.id] && c.units.some((u) => u.lesson));
    const TF = !!PAGES['paper-demo'], pdemo = demos.some((c) => c.id === 'abrsm') ? 'abrsm' : (demos[0] || {}).id; // TF = มี js/teachfiles.js (ไฟล์ Word ข้อสอบฉบับพิมพ์ สรุปผลทั้งห้อง)
    const row = (href, c, t, d) => `<a class="goal" href="${href}" style="--c:${c}"><div><b>${t}</b><span>${d}</span></div><i>→</i></a>`;
    const yes = '<td class="y">มี</td>', no = '<td class="n">ไม่มี</td>';
    X.$app.innerHTML = `<header class="top ux pub tk"><a class="brand" href="#/teachers"><span class="dot"></span><b>Clarinerd</b><i class="tk-badge">ครู</i></a><nav class="me"><a href="#/">นักเรียน</a><a class="btn sm" href="${adm ? '#/admin/home' : '#/teacher'}">${adm ? 'โต๊ะครู' : 'เข้าสู่ระบบ'}</a></nav></header>
      <div class="landing lp tland">
        <section class="lp-hero tk-hero">
          <div>
            <p class="eyebrow">สำหรับครูสอนดนตรี</p>
            <h1>เปิดชุดสอนขึ้นจอ<br>แล้ว<em>สอนได้ทั้งคาบ</em></h1>
            <p class="lead">ทฤษฎีดนตรีตั้งแต่พื้นฐานถึง ABRSM Grade 5, TPAT22 และสอบตรง ${nLessons} บท เปิดแล้วฉายได้เลย ทุกหน้าบอกครูว่าต้องพูดหรือทำอะไร มีใบงานพร้อมเฉลย และการบ้านที่ระบบตรวจให้</p>
            <div class="lp-cta"><a class="btn primary big" href="#/deck-demo/${demos.some((c) => c.id === 'basics') ? 'basics' : (demos[0] || {}).id}">ลองเปิดชุดสอนตัวอย่าง</a><a class="btn big" href="#tkJoin" data-tk="to-join">สมัครบัญชีครูฟรี</a></div>
            <p class="small muted lp-note">ลองได้เลย ไม่ต้องสมัคร ไม่ต้องมีรหัส</p>
          </div>
          <div class="tk-pack card"><p class="eyebrow">ในชุดสอนหนึ่งบท</p>
            <ol><li><b>สไลด์สั้นสำหรับฉาย</b><span>จอละหนึ่งเรื่อง ภาพโน้ตใหญ่ กดฟังเสียงได้</span></li>
              <li><b>ตัวอย่างทำให้ดูทีละขั้น</b><span>กดเปิดวิธีคิดทีละบรรทัด ขอตัวอย่างใหม่ได้ไม่จำกัด</span></li>
              <li><b>ให้ทุกคนตอบ</b><span>นักเรียนตอบจากมือถือหรือยกมือ เห็นผลทั้งห้อง คุยกันแล้วตอบอีกครั้งได้</span></li>
              <li><b>กระดานโน้ตและคีย์เปียโน</b><span>แตะวางโน้ตให้ดูสด ๆ ทุกตัวมีเสียง</span></li>
              <li><b>คำแนะนำครูทุกหน้า</b><span>ตอนนี้ต้องพูดหรือทำอะไร เด็กมักผิดตรงไหน และคาบนี้ควรสอนถึงเรื่องไหน</span></li>
              <li><b>ใบงานพร้อมเฉลย</b><span>${TF ? 'พิมพ์ได้ทันที หรือโหลดเป็น Word ไปแก้เป็นของครูเอง สุ่มชุดใหม่ได้ไม่ซ้ำ' : 'พิมพ์หรือบันทึก PDF ได้ สุ่มชุดใหม่ได้ไม่ซ้ำ'}</span></li>
              <li><b>การบ้านและใบซ้อม</b><span>สั่งทั้งกลุ่ม ระบบตรวจและนับให้ว่าใครผ่าน</span></li></ol></div>
        </section>
        <section class="lp-sec"><h2>ลองเปิดชุดสอนของแต่ละคอร์ส</h2><p class="sub">ตัวอย่างบทแรก เปิดฉายได้จริง</p>
          <div class="goals" style="margin-top:14px">${demos.map((c) => row('#/deck-demo/' + c.id, c.color, esc(c.short || c.title), `${c.units.filter(hasLesson).length} บท`)).join('')}</div></section>
        ${TF ? `<section class="lp-sec"><h2>ของที่ครูเก็บไว้ใช้ต่อได้</h2><p class="sub">ไม่ได้มีแค่ให้เปิดดูบนเว็บ</p>
          <ol class="how"><li><b>ไฟล์ Word ที่แก้ได้</b><span>ใบงานพร้อมเฉลย แผนการสอน และข้อสอบจำลอง โหลดไปใส่ชื่อโรงเรียน ตัดข้อ หรือเพิ่มข้อของครูเองได้</span></li>
            <li><b>ข้อสอบจำลองฉบับพิมพ์</b><span>ทั้งฉบับพร้อมกระดาษคำตอบ เฉลย และตารางเทียบผล สุ่มฉบับใหม่ได้ทุกครั้ง</span></li>
            <li><b>สรุปผลทั้งห้อง</b><span>หลังฉายโจทย์ ระบบสรุปว่าข้อไหนและหัวข้อไหนที่ห้องยังตอบผิดมาก พิมพ์เก็บเป็นหลักฐานได้</span></li></ol>
          <p style="margin-top:14px"><a class="btn" href="#/paper-demo/${pdemo}">ดูตัวอย่างข้อสอบฉบับพิมพ์</a></p></section>` : ''}
        <section class="lp-sec"><h2>บัญชีครูต่างจากบัญชีนักเรียนตรงไหน</h2><p class="sub">นักเรียนใช้เรียนเอง ครูใช้สอนทั้งห้อง</p>
          <div class="tbl-wrap"><table class="tbl tk-vs"><thead><tr><th></th><th>บัญชีนักเรียน</th><th>บัญชีครู</th></tr></thead><tbody>
            <tr><td>บทเรียนและแบบฝึกหัดทุกคอร์ส</td>${yes}${yes}</tr>
            <tr><td>ชุดสอนทีละขั้นสำหรับฉาย มีตัวอย่าง กระดานโน้ต และพิมพ์เป็น PDF ได้</td>${no}${yes}</tr>
            <tr><td>คำแนะนำครูและแผนการสอนทุกบท</td>${no}${yes}</tr>
            <tr><td>ฉายโจทย์ทีละข้อ ให้ทั้งห้องตอบก่อนเฉลย</td>${no}${yes}</tr>
            <tr><td>ใบงานและแบบทดสอบพิมพ์ได้ พร้อมหน้าเฉลย</td>${no}${yes}</tr>
            ${TF ? `<tr><td>ข้อสอบจำลองฉบับพิมพ์ พร้อมกระดาษคำตอบและตารางเทียบผล</td>${no}${yes}</tr><tr><td>โหลดใบงาน แผนการสอน และข้อสอบเป็น Word ไปแก้เอง</td>${no}${yes}</tr><tr><td>สรุปผลทั้งห้องหลังฉายโจทย์ พิมพ์เก็บได้</td>${no}${yes}</tr>` : ''}
            ${tt ? `<tr><td>ตั้งกลุ่ม สั่งการบ้าน และดูผลรายกลุ่ม</td>${no}${yes}</tr>` : `<tr><td>ดูคะแนนและหัวข้อที่อ่อนของนักเรียนรายคน</td>${no}${yes}</tr>`}
            ${PAGES['admin/practice'] ? `<tr><td>ใบซ้อมเครื่องดนตรีส่งเป็นลิงก์ทาง LINE</td>${no}${yes}</tr>` : ''}
          </tbody></table></div></section>
        <section class="lp-sec"><h2>ครูมีบัญชีเดียว ใช้ได้ทั้งห้อง</h2><p class="sub">ของเหล่านี้นักเรียนไม่ต้องมีรหัส ไม่ต้องสมัคร</p>
          <ol class="how"><li><b>ดูสไลด์และตอบคำถามในห้อง</b><span>ครูฉายจากเครื่องเดียว นักเรียนสแกน QR แล้วตอบจากมือถือ หรือยกมือให้ครูนับ</span></li>
            <li><b>ทำใบงานที่ครูพิมพ์แจก</b><span>ใบงาน A4 พร้อมภาพโน้ต มีหน้าเฉลยแยกสำหรับครู</span></li>
            <li><b>${PAGES['admin/practice'] ? 'เปิดใบซ้อมจากลิงก์ใน LINE' : 'ทำแบบฝึกที่ครูฉายหน้าห้อง'}</b><span>${PAGES['admin/practice'] ? 'เป้าหมาย วิธีซ้อม และเครื่องมือที่ครูตั้งค่าไว้ เปิดได้ทันที' : 'โจทย์สุ่มใหม่ทุกครั้ง ใช้ซ้ำกับหลายห้องได้'}</span></li></ol>
          <p class="small muted" style="margin-top:12px">ถ้านักเรียนมีรหัสเข้าเรียนของตัวเองด้วย (สมัครสมาชิกเดือนละ ${X.PRICE} บาท) ครูจะเห็นคะแนนรายคนและสั่งการบ้านที่ระบบตรวจให้ได้</p></section>
        <section class="lp-sec"><h2>ลองของอื่นได้เลย</h2>
          <div class="goals" style="margin-top:14px">${row('#/plans', '#f3ead3', 'แผนการสอน', 'แผนบทแรกของทุกคอร์สและแผนรายเทอม อ่านและพิมพ์ได้ฟรี')}
            ${row('#/teach-demo/basics', '#ff7a1a', 'ฉายโจทย์หน้าห้อง', 'โจทย์ตัวใหญ่ทีละข้อ กดเฉลยเมื่อพร้อม')}
            ${row('#/sheet-demo/basics', '#14b8a6', 'ใบงานตัวอย่าง', TF ? 'ใบงาน A4 พร้อมหน้าเฉลย พิมพ์หรือโหลดเป็น Word ได้ทันที' : 'ใบงาน A4 พร้อมหน้าเฉลย พิมพ์ได้ทันที')}
            ${TF && pdemo ? row('#/paper-demo/' + pdemo, '#2d6cf6', 'ข้อสอบจำลองฉบับพิมพ์', 'ตัวอย่างพร้อมกระดาษคำตอบ เฉลย และตารางเทียบผล') : ''}
            ${PAGES.practice ? row('#/practice/build', '#f59e0b', 'ใบซ้อมเครื่องดนตรี', 'เขียนเป้าหมายและวิธีซ้อม ได้ลิงก์เดียวส่งใน LINE') : ''}</div></section>
        ${X.priceHTML(true)}
        <div id="tkJoin">${HOOKS.teacherSignup ? HOOKS.teacherSignup() : `<section class="trial pv-cta"><div><b>อยากใช้กับนักเรียนของตัวเอง?</b> ทัก LINE บอกว่าเป็นครูและสอนอะไร ครูดรีมจะเปิดบัญชีครูให้ใช้ฟรี ครั้งละ 14 วัน</div><a class="btn primary" href="${X.LINE}" target="_blank" rel="noopener">ทัก LINE k.kaewta19</a></section>`}</div>
      </div>${X.footer()}`;
    const pb = HOOKS.teacherSignup ? X.$app.querySelector('.tland .price .price-cta a.btn.primary') : null;
    if (pb) { pb.href = '#tkJoin'; pb.dataset.tk = 'to-join'; pb.removeAttribute('target'); pb.removeAttribute('rel'); pb.textContent = 'สมัครบัญชีครูฟรี'; }
    if (arg === 'join') setTimeout(() => { const j = $('tkJoin'); if (j) j.scrollIntoView({ block: 'start' }); }, 60);
  };

  /* ---------- การคลิกและคีย์ลัด ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tk]'); if (!t) return;
    const a = t.dataset.tk;
    if (a === 'course') { put('cn_tk_course', t.dataset.id); return teachPage(); }
    if (a === 'next') return deckStep(1);
    if (a === 'prev') return deckStep(-1);
    if (a === 'go' && DK) { DK.i = +t.dataset.i; DK.shown = false; return drawDeck(); }
    if (a === 'notes' && DK) { DK.notes = !DK.notes; return drawDeck(); }
    if (a === 'full') { const m = document.querySelector('main.deck'); if (document.fullscreenElement) document.exitFullscreen(); else if (m && m.requestFullscreen) m.requestFullscreen().catch(() => {}); return; }
    if (a === 'print') return deckPrint();
    if (a === 'class' && DK) return deckOpenSet(t.dataset.set, 'class');
    if (a === 'sheet' && DK) return deckOpenSet(t.dataset.set, 'sheet');
    if (a === 'to-join') { e.preventDefault(); const j = $('tkJoin'); if (j) j.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  });
  document.addEventListener('keydown', (e) => {
    if (!DK || !document.querySelector('main.deck') || document.getElementById('glVeil') || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown') { e.preventDefault(); deckStep(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); deckStep(-1); }
    else if (e.key === 'n' || e.key === 'N' || e.key === 'ื') { DK.notes = !DK.notes; drawDeck(); }
  });
})();
