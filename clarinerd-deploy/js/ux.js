/* =========================================================
   ux.js — หน้าแรก หน้านักเรียน และตัวนำทางแบบใหม่ (8 ธ.ค. 2569)
   ดรีมขอสามอย่าง: น่าเข้าไปเรียน · เข้าแล้วไม่หลงทาง · คนดูแล้วอยากสมัคร
   กติกาที่ใช้ทุกหน้า
     1) หน้าละปุ่มหลักปุ่มเดียว ปุ่มเขียวคือสิ่งที่ควรทำถัดไป
     2) บอกเสมอว่าอยู่ตรงไหน และถัดไปคืออะไร
     3) ลำดับเหมือนกันทุกบท อ่านบทเรียน แล้วฝึกทีละชุด
   เสียบเข้ากับ app.js ผ่าน window.CN_OVERRIDE (ทับทั้งหน้า) และ window.CN_HOOKS
   เอาไฟล์นี้ออกจาก index.html เมื่อไร เว็บกลับไปใช้หน้าเดิมใน app.js ทันที
   ========================================================= */
(() => {
  const PAGES = (window.CN_PAGES = window.CN_PAGES || {});
  const HOOKS = (window.CN_HOOKS = window.CN_HOOKS || {});
  const OV = (window.CN_OVERRIDE = window.CN_OVERRIDE || {});
  const C = () => window.CN, S = () => window.Store;
  const esc = (s) => C().esc(s);
  const $ = (id) => document.getElementById(id);
  const hashPage = () => location.hash.replace(/^#\/?/, '').split('/')[0];
  const adminHome = () => (PAGES['admin/home'] ? '#/admin/home' : '#/admin/codes');
  const fmtN = (n) => Number(n || 0).toLocaleString('en-US');
  const key = (c, x) => c.id + '/' + x.id;
  const student = () => { const s = S().session(); if (!s || s.type !== 'student') return null; const chk = S().checkCode(s.code); return chk.ok ? chk.rec : null; };

  /* ---------- ส่วนหัว ---------- */
  const ICON = {
    learn: '<path d="M12 6.5c-2.6-1.5-5.4-1.9-8.5-1.4v13c3.1-.5 5.9-.1 8.5 1.4 2.6-1.5 5.4-1.9 8.5-1.4v-13c-3.1-.5-5.9-.1-8.5 1.4z"/><path d="M12 6.5v13"/>',
    practice: '<path d="M9.2 3h5.6l4 18H5.2z"/><path d="M12 15.5 17.5 5"/><path d="M8 15.5h8"/>',
    results: '<path d="M5 20v-7"/><path d="M12 20V5"/><path d="M19 20v-10"/>',
    ask: '<path d="M4.5 5.5h15v10.5H10l-4.5 3.5V16H4.5z"/>',
    plan: '<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    exam: '<circle cx="12" cy="13.5" r="7"/><path d="M12 10v3.8l2.4 1.6M9.5 3.5h5"/>',
    vocab: '<rect x="3.5" y="7.5" width="13" height="12" rx="2"/><path d="M7.5 7.5V6A1.5 1.5 0 0 1 9 4.5h10A1.5 1.5 0 0 1 20.5 6v9a1.5 1.5 0 0 1-1.5 1.5h-2.5"/>',
    game: '<path d="M13 3 5.5 13.5H12l-1 7.5 7.5-10.5H12z"/>',
    menu: '<path d="M5 7h14M5 12h14M5 17h14"/>',
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
  const brand = (href = '#/') => `<a class="brand" href="${href}"><span class="dot"></span><b>Clarinerd</b><i>by Dream</i></a>`;
  const pubTop = (right) => `<header class="top ux pub">${brand()}<nav class="me">${right}</nav></header>`;

  /** เมนูนักเรียน (19 ธ.ค. 2569 ดรีมชอบที่ goarno.io มีเมนูแยกเป็นเรื่อง ๆ): จอกว้างเป็นแถบเมนูด้านซ้าย จอแคบเป็นเมนูล่าง 5 ปุ่ม
      [หน้า, ชื่อเมนู, ไอคอน, หน้าที่นับว่าอยู่ในเมนูนี้, ชื่อสั้นบนเมนูล่าง, คำอธิบายในหน้ารวมเมนู] */
  const TABS = [['courses', 'เรียน', 'learn', ['courses', 'course', 'lesson', 'learn', 'result', 'info'], 'เรียน', 'บทเรียนและชุดฝึกของคอร์สที่เปิดไว้'],
    ['myplan', 'แผนเรียน', 'plan', ['myplan'], 'แผน', 'วันสอบ งานของวันนี้ และแผนรายสัปดาห์'],
    ['exams', 'ข้อสอบจำลอง', 'exam', ['exams'], 'ข้อสอบ', 'สอบจับเวลา แล้วดูรายงานผลเทียบกับเป้าหมาย'],
    ['vocab', 'ฝึกศัพท์', 'vocab', ['vocab', 'glossary'], 'ศัพท์', 'บัตรคำศัพท์ดนตรี คำที่ยังจำไม่ได้กลับมาบ่อยกว่า'],
    ['game', 'เกมอ่านโน้ต', 'game', ['game'], 'เกม', '60 วินาที ตอบชื่อโน้ตให้ได้มากที่สุด'],
    ['practice', 'ห้องซ้อม', 'practice', ['practice', 'ps'], 'ห้องซ้อม', 'เมโทรนอม โดรนเป่าเสียงยาว และอัดเสียงฟังเทียบ'],
    ['me', 'ผลของฉัน', 'results', ['me', 'report', 'cert'], 'ผล', 'วันฝึกต่อเนื่อง แต้ม อันดับ และผลทุกครั้งที่ทำ'],
    ['questions', 'ถามครู', 'ask', ['questions'], 'ถามครู', 'ส่งคำถามถึงครู และอ่านคำตอบ']];
  const CORE = ['courses', 'me', 'questions'], BAR = ['courses', 'myplan', 'exams', 'me'];
  const tabsNow = () => TABS.filter((t) => CORE.includes(t[0]) || PAGES[t[0]]);
  /** ปุ่มทางลัดไปเครื่องมือ: แสดงในหน้าห้องเรียนบนจอแคบ */
  const quick = () => { const list = tabsNow().filter((t) => ['exams', 'vocab', 'game', 'practice'].includes(t[0])); return list.length ? `<nav class="qk" aria-label="เครื่องมือ">${list.map((t) => `<a href="#/${t[0]}">${svg(t[2])}<b>${t[1]}</b></a>`).join('')}</nav>` : ''; };
  const themeBtn = () => (window.CN_THEME ? `<button class="link theme-btn" data-theme-toggle>${window.CN_THEME.label()}</button>` : '');
  HOOKS.studentNav = (rec, unread) => {
    const p = hashPage(), tabs = tabsNow(), bar = tabs.filter((t) => BAR.includes(t[0]));
    const on = (t) => (t[3].includes(p) ? 'on' : '');
    const badge = (t) => (t[0] === 'questions' && unread ? `<span class="badge">${unread}</span>` : '');
    const inMenu = p === 'menu' || tabs.some((t) => !BAR.includes(t[0]) && t[3].includes(p));
    document.body.classList.add('has-tabbar', 'has-side');
    return `<aside class="side" aria-label="เมนูหลัก">${brand('#/courses')}
        <nav class="side-nav">${tabs.map((t) => `<a href="#/${t[0]}" class="${on(t)}">${svg(t[2])}<span>${t[1]}</span>${badge(t)}</a>`).join('')}</nav>
        <div class="side-foot"><span class="who">${esc(rec.name)}</span>${themeBtn()}<button class="link" data-act="logout">ออกจากระบบ</button></div></aside>
      <header class="top ux">${brand('#/courses')}<nav class="me"><span class="who">${esc(rec.name)}</span><button class="link" data-act="logout">ออก</button></nav></header>
      <nav class="tabbar" aria-label="เมนูหลัก" style="grid-template-columns:repeat(${bar.length + 1},1fr)">${bar.map((t) => `<a href="#/${t[0]}" class="${on(t)}">${svg(t[2])}<span>${t[4]}</span></a>`).join('')}<a href="#/menu" class="${inMenu ? 'on' : ''}">${svg('menu')}<span>เมนู</span>${unread ? `<span class="badge">${unread}</span>` : ''}</a></nav>`;
  };
  /** หน้ารวมเมนู (ปุ่ม "เมนู" บนจอแคบ): ทุกเมนูพร้อมคำอธิบายหนึ่งบรรทัด */
  PAGES.menu = () => {
    const X = C(), rec = X.requireStudent(); if (!rec) return;
    const unread = S().myQuestions ? S().myQuestions(rec.code).filter((q) => q.answer && !q.seen).length : 0;
    X.$app.innerHTML = `${X.studentNav(rec)}<main class="menu-page">
      <div class="page-head"><h1>เมนูทั้งหมด</h1><p class="muted">${esc(rec.name)}</p></div>
      <div class="goals menu-list">${tabsNow().map((t) => `<a class="goal" href="#/${t[0]}"><div><b>${t[1]}${t[0] === 'questions' && unread ? ` <span class="badge">${unread}</span>` : ''}</b><span>${t[5]}</span></div><i>→</i></a>`).join('')}
        <a class="goal" href="#/glossary"><div><b>คลังศัพท์</b><span>เปิดอ่านคำอธิบายศัพท์ดนตรีทั้งหมด</span></div><i>→</i></a></div>
      <p class="menu-foot">${themeBtn()}<button class="link" data-act="logout">ออกจากระบบ</button></p>
    </main>`;
  };
  HOOKS.beforeRoute = (page) => {
    const b = document.body, s = S().session();
    b.classList.remove('has-tabbar', 'has-side', 'ux-focus');
    // โทนฝั่งครู: ทุกหน้าหลังล็อกอินครู และหน้าสาธารณะที่ทำไว้สำหรับครู
    b.dataset.side = page === 'admin' || ['teachers', 'teacher', 'deck-demo', 'teach-demo', 'sheet-demo', 'paper-demo', 'class-summary', 'plans', 'plan', 'term'].includes(page) || (s && s.type === 'admin' && page === 'lesson') ? 'teacher' : 'student';
    LS = null;
  };

  /* ---------- ตัวช่วยแสดงโจทย์ ---------- */
  // โจทย์ลงมือทำ (q.input · js/tap.js): ช่องตอบเป็นคีย์เปียโนหรือบรรทัดที่แตะได้ · ไม่มี js/tap.js = ตัวเลือกปกติ
  const TAP = () => window.CN_TAP || null;
  const tapIn = (q, r, act) => (TAP() ? TAP().inputHTML(q, r, { reveal: r !== null, attr: (j) => ({ ux: act, j }) }) : '');
  const qText = (q) => (TAP() ? TAP().prompt(q) : q.q), qStaff = (q) => (TAP() ? TAP().showStaff(q) : !!q.notation);
  const choiceBtns = (q, r, act) => q.choices.map((ch, j) => {
    const cls = r === null ? '' : j === q.answer ? 'right' : j === r ? 'wrong' : 'dim';
    return `<button class="choice ${cls}" data-ux="${act}" data-j="${j}" ${r !== null ? 'disabled' : ''}><span class="letter">${'กขคงจฉ'[j] || j + 1}</span><span>${esc(ch)}</span></button>`;
  }).join('');
  const feedbackHTML = (q, r, tapped) => `<div class="feedback ${r === q.answer ? 'ok' : 'no'}"><b>${r === q.answer ? '✓ ถูกต้อง!' : '✗ ยังไม่ถูก คำตอบคือ “' + esc(q.choices[q.answer]) + '”'}</b>${C().explainHTML(q, true, tapped)}</div>`;
  const drawExImgs = (root, q) => { if (q.ex && q.ex.img) root.querySelectorAll('.ex-img').forEach((el) => { const im = q.ex.img[+el.dataset.img]; if (im) Music.renderStaff(el, im.n); }); };
  const lineMsg = (title) => `สวัสดีค่ะ อยากขอรหัสเข้าเรียนคอร์ส “${title}” ใน Clarinerd ค่ะ`;
  /** โดเนท (ไม่บังคับ): ลิงก์ตั้งที่ donateLink ใน js/config.js · ว่าง = ไม่แสดง (ดรีมตัดสินใจ 11 ธ.ค. 2569 ให้ใช้ฟรีทุกคอร์ส) */
  const donateURL = () => { const X = C(); return X.DONATE ? X.DONATE() : ''; };
  const donateCard = () => (donateURL() ? `<section class="card lp-teacher lp-pay"><div><p class="eyebrow">ใช้ฟรีทุกคอร์ส</p><h2>อยากให้กำลังใจครูดรีม?</h2><p class="muted">Clarinerd เปิดให้ใช้ฟรี ถ้าเว็บนี้ช่วยให้เรียนง่ายขึ้น โดเนทเป็นกำลังใจได้ตามสะดวก ไม่โดเนทก็ใช้ได้ทุกอย่างเหมือนกัน</p></div><a class="btn primary" href="${esc(donateURL())}" target="_blank" rel="noopener">โดเนทผ่าน ${esc(C().DONATE_NAME())}</a></section>` : '');
  const donateLine = () => (donateURL() ? ` · อยากให้กำลังใจครูดรีม <a href="${esc(donateURL())}" target="_blank" rel="noopener">โดเนทผ่าน ${esc(C().DONATE_NAME())}</a>` : '');

  /* =========================================================
     หน้าแรก: ลองทำได้ทันที แล้วค่อยขอรหัส
     ========================================================= */
  const GOALS = [
    ['เพิ่งเริ่ม', [['basics', 'พื้นฐานดนตรี เริ่มจากศูนย์', 'ยังอ่านโน้ตไม่ออกก็เริ่มได้ บรรทัด 5 เส้น ชื่อโน้ต จังหวะ'], ['kids', 'ดนตรีสำหรับเด็ก 4–9 ปี', 'ฟังเสียงแล้วเลือกรูป เริ่มอ่าน โด เร มี']]],
    ['สอบเกรด ABRSM', [['abrsm14', 'ABRSM Theory เกรด 1–4', 'ไล่ทีละเกรด โจทย์อังกฤษ เฉลยไทยและอังกฤษ'], ['abrsm', 'ABRSM Theory เกรด 5', 'ครบ 9 บท มีข้อสอบจำลอง 75 คะแนนแบบสอบจริง']]],
    ['สอบเข้า', [['tpat22', 'TPAT22 ดนตรี', 'ตามโครงสร้างข้อสอบ ทั้งดนตรีสากลและดนตรีไทย'], ['uni', 'สอบตรงคณะดนตรี', 'ทฤษฎี โสตทักษะ ประวัติดนตรี และเตรียมสอบปฏิบัติ'], ['band', 'ดุริยางค์ทหาร 3 เหล่าทัพ', 'ทฤษฎี บันไดเสียง โสตประสาท และข้อมูลรับสมัคร']]],
    ['ฝึกทักษะ', [['ear', 'ฝึกหู 3 ระดับ', 'กดฟังเสียงในเว็บ สุ่มเสียงใหม่ทุกครั้ง'], ['clarinet', 'คลาริเน็ตและเครื่องลมไม้', 'รู้จักเครื่อง ช่วงเสียง และการทดเสียง']]],
  ];
  const goalsHTML = (hrefOf, withTools) => GOALS.map(([g, items]) => {
    const rows = items.filter(([id]) => C().PREVIEW[id] && C().courseById(id)).map(([id, t, d]) => `<a class="goal" href="${hrefOf(id)}" style="--c:${C().PREVIEW[id].color}"><div><b>${t}</b><span>${d}</span></div><i>→</i></a>`);
    if (withTools && g === 'ฝึกทักษะ' && PAGES.practice) rows.push('<a class="goal" href="#/practice" style="--c:#f59e0b"><div><b>ห้องซ้อมเครื่องดนตรี ใช้ฟรี</b><span>เมโทรนอม โดรนเป่าเสียงยาว อัดเสียงแล้วฟังเทียบ</span></div><i>→</i></a>');
    return rows.length ? `<div class="goal-group"><h3>${g}</h3><div class="goals">${rows.join('')}</div></div>` : '';
  }).join('');

  /* หน้าคอร์สแบบ URL จริง (tools/build_pages.js สร้างไว้ที่ <ชื่อโฟลเดอร์>/index.html ตาม data/site.js) เครื่องมือค้นหาเก็บหน้าเหล่านี้ได้ */
  const SITE = () => window.SITE || { pages: {}, faq: [] };
  const pageURL = (id) => (SITE().pages[id] ? SITE().pages[id] + '/' : '#/preview/' + id);
  const WHY = () => [
    ['ใช้ฟรี', 'ฝึกได้ทุกคอร์ส ทุกชุดฝึก', 'ขอรหัสเข้าเรียนฟรีทาง LINE k.kaewta19 รหัสใช้ได้ 14 วัน โจทย์สุ่มสร้างใหม่ทุกครั้ง ฝึกซ้ำได้ไม่จำกัด'],
    ['เฉลยทันที', 'เฉลยบอกเหตุผลทุกข้อ', 'ตอบแล้วเห็นวิธีคิดทีละขั้นพร้อมภาพโน้ต และรู้ว่าทำไมตัวเลือกอื่นจึงผิด'],
    ['จำลองสอบ', 'ข้อสอบจับเวลาพร้อมรายงานผล', 'TPAT22 มี 50 ข้อ แบ่งส่วนละ 25 ข้อ ABRSM Theory มีข้อสอบจำลอง 75 คะแนน สอบจบแล้วเห็นคะแนนเทียบกับเป้าหมาย คะแนนรายตอน และเรื่องที่ควรฝึกก่อน'],
    PAGES.myplan && ['แผนเรียน', 'แผนเรียนตามวันสอบของคุณ', 'ใส่วันสอบในหน้าคอร์ส ระบบแบ่งบทเป็นรายสัปดาห์ นับถอยหลังให้ และบอกว่าตอนนี้ตามแผนหรือช้ากว่าแผน'],
    ['จุดอ่อน', 'ผิดเรื่องไหน ได้ฝึกเรื่องนั้น', 'ระบบจำหัวข้อที่ยังตอบผิด แล้วรวมโจทย์เฉพาะเรื่องนั้นให้ฝึกซ้ำจนแม่น'],
    PAGES.vocab && ['ศัพท์และเกม', 'ฝึกจำศัพท์ และเกมอ่านโน้ต', `บัตรคำศัพท์ดนตรี ${(window.GLOSSARY || []).length} คำ คำที่ยังจำไม่ได้จะกลับมาบ่อยกว่า และเกมอ่านโน้ต 60 วินาที ใช้ได้ทันทีไม่ต้องมีรหัส`, '#/vocab'],
    PAGES.practice && ['ห้องซ้อม', 'เครื่องมือซ้อมเครื่องดนตรี', 'เมโทรนอมที่ไต่ความเร็วให้ โดรนสำหรับเป่าเสียงยาว และอัดเสียงแล้วฟังเทียบ ใช้ได้ทันทีไม่ต้องมีรหัส', '#/practice'],
  ].filter(Boolean).slice(0, 6);
  const faqHTML = (list) => `<div class="faq">${list.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;

  let LQ = null;        // โจทย์สดบนหน้าแรก { q, resp }
  let OPEN_CODE = false; // กด "เข้าเรียน" จากหน้าอื่น → เปิดช่องใส่รหัสบนหน้าแรก
  function lqDraw() {
    const el = $('lpTry'); if (!el) return;
    if (!LQ) { try { LQ = { q: C().prepare((Music.GEN.tKeyTreble || Music.GEN.bTreble || Music.GEN.bNoteValue)()), resp: null }; } catch (e) { el.remove(); return; } }
    const q = LQ.q, r = LQ.resp, tin = tapIn(q, r, 'lq-pick');
    el.innerHTML = `<div class="try-label"><p class="eyebrow">ลองตอบข้อนี้ดู</p><span class="tag">${esc(q.tag)}</span></div>
      <h2>${esc(qText(q))}</h2>
      ${qStaff(q) ? '<div class="staff" id="lpStaff"></div>' : ''}
      ${tin || `<div class="choices">${choiceBtns(q, r, 'lq-pick')}</div>`}
      ${r === null ? `<p class="small muted lp-try-hint">${tin ? 'กดคีย์ได้เลย มีเสียง ไม่ต้องสมัคร เฉลยขึ้นทันที' : 'กดตอบได้เลย ไม่ต้องสมัคร เฉลยขึ้นทันที'}</p>`
        : `${feedbackHTML(q, r, !!tin)}<a class="btn primary block" href="#/try/basics">ลองทำต่ออีก 5 ข้อ</a>`}`;
    if (qStaff(q)) Music.renderStaff($('lpStaff'), q.notation);
    if (r !== null) drawExImgs(el, q);
  }
  function newsLine(kinds) {
    const w = (window.NEWS || [])[0]; if (!w) return '';
    const it = w.items.find(([k]) => kinds.includes(k)); if (!it) return '';
    const t = it[1].length > 96 ? it[1].slice(0, 94).trim() + '…' : it[1];
    return `<a class="news-line" href="#/news"><span class="tag">ใหม่สัปดาห์นี้</span><span>${esc(t)}</span></a>`;
  }
  OV.home = () => {
    const X = C(), s = S().session();
    if (s && s.type === 'student' && S().checkCode(s.code).ok) return X.go('#/courses');
    if (s && s.type === 'admin') return X.go(adminHome());
    const f = X.takeFlash(), open = OPEN_CODE || !!f.msg; OPEN_CODE = false;
    const pay = X.PAY();
    const live = COURSES.filter((c) => !c.comingSoon);
    const chipName = { tpat22: 'TPAT22 ดนตรี', abrsm: 'ABRSM Theory Grade 5', abrsm14: 'ABRSM Theory Grade 1–4', uni: 'สอบตรงคณะดนตรี', band: 'ดุริยางค์ทหาร', basics: 'พื้นฐานดนตรี', ear: 'ฝึกหู', clarinet: 'คลาริเน็ต', kids: 'ดนตรีเด็กเล็ก' };
    const chips = ['tpat22', 'abrsm', 'abrsm14', 'uni', 'band', 'basics', 'ear', 'clarinet', 'kids'].filter((id) => X.courseById(id) && X.PREVIEW[id]).map((id) => `<a href="${pageURL(id)}" style="--c:${X.PREVIEW[id].color}"><i></i>${chipName[id]}</a>`).join('');
    const nums = { c: live.length, l: fmtN(live.reduce((n, c) => n + c.units.filter((u) => u.lesson || u.hasLesson).length, 0)), s: fmtN(live.reduce((n, c) => n + X.allSets(c).length, 0)) };
    X.$app.innerHTML = `${pubTop('<button class="link desk-only" data-ux="to-courses">คอร์ส</button><a href="#/teachers">สำหรับครู</a><button class="btn sm" data-ux="code-open">เข้าเรียน</button>')}
      <div class="landing lp">
        <form class="card login-card lp-code" id="loginForm" autocomplete="off" ${open ? '' : 'hidden'}>
          <button type="button" class="link small x" data-ux="code-close">ปิด</button>
          <h2>เข้าห้องเรียน</h2>
          <p class="muted small">ใส่รหัสที่ได้รับจากครู</p>
          <input id="code" class="code-input" placeholder="CN-XXXX-XXXX" required autocapitalize="characters" spellcheck="false">
          <p class="error" id="uxErr">${f.msg ? esc(f.msg) + X.renewHint(f.msg, f.code) : ''}</p>
          <button class="btn primary block" type="submit">เข้าเรียน</button>
          <p class="small muted center" style="margin:12px 0 0">ยังไม่มีรหัส? ${pay ? '<a href="#/buy">สมัครสมาชิก</a> · รหัสหมดอายุ? <a href="#/buy/renew">ต่ออายุ</a>' : `<a href="${X.LINE}" target="_blank" rel="noopener">ทัก LINE ขอรหัสฟรี</a>`}</p>
          ${PAGES.live ? '<p class="small muted center" style="margin:4px 0 0">ครูให้รหัสห้องเรียนสด? <a href="#/live">เข้าห้องเรียนสด</a></p>' : ''}
        </form>
        <section class="lp-hero2">
          <p class="hero-pill"><i></i>ใช้ฟรีทุกคอร์ส ทุกชุดฝึก</p>
          <h1>เรียนทฤษฎีดนตรีทีละขั้น<br>จน<em>ทำข้อสอบได้เอง</em></h1>
          <p class="lead">เริ่มได้ตั้งแต่ยังอ่านโน้ตไม่ออก ไปจนถึง ABRSM Theory เกรด 5, TPAT22 และสอบตรงคณะดนตรี มีบทเรียนทีละขั้น ข้อสอบจำลองพร้อมรายงานผล แผนเรียนตามวันสอบ และเฉลยบอกเหตุผลทุกข้อ</p>
          <div class="hero-chips" aria-label="คอร์สทั้งหมด"><div class="hero-track">${chips}<span aria-hidden="true">${chips}</span></div></div>
          <div class="lp-cta"><button class="btn primary big" data-ux="to-courses">เลือกคอร์สของคุณ →</button><a class="btn big" href="#/try">ลองทำ 5 ข้อ ไม่ต้องมีรหัส</a></div>
          <p class="small muted lp-note">ใช้ฟรี ขอรหัสเข้าเรียนฟรีทาง <a href="${X.LINE}" target="_blank" rel="noopener">LINE k.kaewta19</a> รหัสใช้ได้ 14 วัน · มีรหัสแล้ว <button class="link" data-ux="code-open">เข้าเรียน</button></p>
        </section>
        <section class="lp-demo">
          <div><p class="eyebrow">ลองได้เลยตรงนี้</p><h2>ตอบข้อนี้ดู แล้วจะเห็นว่าเฉลยละเอียดแค่ไหน</h2>
            <p class="muted">ทุกข้อในเว็บเป็นแบบนี้ ตอบแล้วเห็นเฉลยทันที บอกวิธีคิดทีละขั้น และบอกว่าทำไมตัวเลือกอื่นจึงผิด</p>
            <div class="lp-by"><img src="img/dream.jpg" alt="ครูดรีม Kaewta Hongsa"><div><b>Kaewta Hongsa (Dream)</b><span>ครูคลาริเน็ต · ABRSM · Audition prep</span></div></div></div>
          <div class="lp-try" id="lpTry"></div>
        </section>
        <div class="lp-nums"><span><b>${nums.c}</b><i>คอร์ส</i></span><span><b>${nums.l}</b><i>บทเรียนทีละขั้น</i></span><span><b>${nums.s}</b><i>ชุดฝึก</i></span><span><b>ฟรี</b><i>ทุกคอร์ส ทุกชุดฝึก</i></span></div>
        <section class="lp-sec" id="lpCourses"><h2>อยากเรียนเรื่องไหน</h2><p class="sub">กดดูว่าแต่ละคอร์สเรียนอะไร แล้วลองทำโจทย์ตัวอย่างได้ทันที</p>
          ${goalsHTML(pageURL, true)}</section>
        <section class="lp-sec"><h2>เรียนในเว็บนี้ยังไง</h2>
          <ol class="how"><li><b>อ่านบทเรียนสั้น ๆ ทีละขั้น</b><span>${TAP() ? 'ภาพโน้ตในบทเรียนกดฟังเสียงได้ บทเรื่องการอ่านโน้ตมีคีย์เปียโนและบรรทัดห้าเส้นให้ลองกดเอง' : 'ทุกขั้นมีภาพโน้ตและตัวอย่าง อ่านจบขั้นหนึ่งแล้วค่อยไปขั้นถัดไป'}</span></li>
            <li><b>ทำโจทย์ แล้วเห็นเฉลยทันที</b><span>เฉลยบอกวิธีคิดทีละขั้น และบอกว่าทำไมตัวเลือกอื่นจึงผิด</span></li>
            <li><b>ผิดเรื่องไหน ได้ฝึกเรื่องนั้นซ้ำ</b><span>ครูดรีมเห็นคะแนนของทุกคน จึงช่วยดูได้ว่าควรฝึกอะไรต่อ</span></li></ol></section>
        <section class="lp-sec"><h2>มีอะไรให้ใช้บ้าง</h2><p class="sub">ทุกอย่างอยู่ในเว็บเดียว เปิดจากมือถือได้เลย</p>
          <div class="why">${WHY().map(([k, t, d, href]) => `<${href ? `a href="${href}"` : 'div'} class="why-card"><span class="tag">${k}</span><b>${t}</b><span>${d}</span></${href ? 'a' : 'div'}>`).join('')}</div></section>
        ${X.priceHTML(false)}
        <section class="card lp-teacher"><div><p class="eyebrow">สำหรับครูสอนดนตรี</p><h2>ครูมีห้องของครูแยกต่างหาก</h2><p class="muted">ชุดสอนแบบสไลด์ แผนการสอน ใบงาน ข้อสอบฉบับพิมพ์ โจทย์ฉายหน้าห้อง และการบ้านที่ระบบตรวจให้ ลองเปิดได้เลยโดยไม่ต้องสมัคร</p></div><a class="btn" href="#/teachers">ดูฝั่งครู</a></section>
        <section class="card lp-who"><img src="img/dream.jpg" alt="ครูดรีม Kaewta Hongsa"><div><p class="eyebrow">คนทำเว็บนี้</p><h2>ครูดรีม (Kaewta Hongsa) ครูคลาริเน็ต</h2>
          <p class="muted">บทเรียน โจทย์ และเฉลยทุกข้อ Clarinerd แต่งขึ้นเองตามหัวข้อในหลักสูตรและโครงสร้างข้อสอบที่หน่วยงานเผยแพร่ ไม่ใช่ข้อสอบจริง เจอข้อไหนไม่เข้าใจ กดปุ่มถามครูใต้เฉลยของข้อนั้นได้</p>
          <div class="row"><a class="btn" href="${X.YT}" target="_blank" rel="noopener">ช่อง YouTube Clarinerd</a><a class="btn ghost" href="#/about">เกี่ยวกับและข้อชี้แจง</a></div></div></section>
        ${SITE().faq.length ? `<section class="lp-sec" id="lpFaq"><h2>คำถามที่พบบ่อย</h2>${faqHTML(SITE().faq)}</section>` : ''}
        <section class="trial pv-cta lp-final"><div><b>เริ่มจากลองทำ 5 ข้อ</b> เลือกคอร์สที่สนใจ ทำได้ทันทีโดยไม่ต้องสมัคร ตอบแล้วเห็นเฉลยทุกข้อ</div><a class="btn primary" href="#/try">ลองทำ 5 ข้อ</a></section>
        ${donateCard()}
        ${newsLine(['นักเรียน', 'บทเรียน', 'ข้อสอบ'])}
        ${SITE().pages.tpat22 ? '<p class="small muted lp-links">อ่านเพิ่ม: <a href="glossary/">ศัพท์ดนตรีพร้อมคำอธิบาย</a> · <a href="teachers/">สื่อการสอนสำหรับครู</a></p>' : ''}
        <section class="yt">
          <div><h2>ดูคลิปสอนคลาริเน็ตบน YouTube</h2><p>เทคนิคการเป่า สเกล และเรื่องการเตรียมสอบ ที่ช่อง Clarinerd (@Clarinerdth)</p></div>
          <a class="btn" href="${X.YT}" target="_blank" rel="noopener">ไปที่ช่อง</a>
        </section>
      </div>
      ${X.footer()}`;
    lqDraw();
    $('loginForm').onsubmit = async (e) => {
      e.preventDefault();
      const btn = e.target.querySelector('button[type=submit]'), el = $('uxErr'), val = $('code').value;
      btn.disabled = true; btn.textContent = 'กำลังตรวจสอบ…';
      try {
        const chk = await S().login(val);
        if (!chk.ok) { el.innerHTML = esc(chk.reason) + X.renewHint(chk.reason, val); return; }
        X.go('#/courses');
      } catch (err) { el.textContent = 'เชื่อมต่อไม่สำเร็จ ลองใหม่อีกครั้ง'; }
      finally { btn.disabled = false; btn.textContent = 'เข้าเรียน'; }
    };
    if (open && !f.msg) setTimeout(() => { const i = $('code'); if (i) i.focus(); }, 60);
  };

  /* #/enter — ลิงก์ "เข้าเรียน" จากหน้านอกตัวแอป (หน้าคอร์สที่ tools/build_pages.js สร้าง): เปิดหน้าแรกพร้อมช่องใส่รหัส */
  PAGES.enter = () => { OPEN_CODE = true; C().go('#/'); };

  /* =========================================================
     ลองทำ 5 ข้อ (#/try) หน้าตาเดียวกับตอนเรียนจริง
     ========================================================= */
  let TRY = null; // { id, qs, resp, idx }
  const trySrc = (id) => {
    const m = C().PREVIEW[id]; if (!m) return null;
    try { const src = m.gen ? m.gen.map(([g, lv]) => ({ ...Music.GEN[g](), lv })) : (window.SAMPLES || {})[id]; return src && src.length ? src : null; } catch (e) { return null; }
  };
  const LV = { 'ง่าย': 'easy', 'กลาง': 'mid', 'ยาก': 'hard' };
  PAGES.try = (id) => {
    const X = C();
    if (!id) {
      if (TRY && TRY.idx >= TRY.qs.length) TRY = null; // ทำจบแล้ว เลือกใหม่ได้ทุกคอร์ส
      X.$app.innerHTML = `${pubTop('<a href="#/">← หน้าแรก</a>')}
        <main class="play"><div class="page-head"><h1>อยากลองเรื่องไหน</h1><p class="muted">เลือก 1 เรื่อง แล้วลองทำ 5 ข้อ ไม่ต้องสมัคร ตอบแล้วเห็นเฉลยทันที</p></div>
        ${goalsHTML((c) => '#/try/' + c, false)}</main>`;
      return;
    }
    if (!TRY || TRY.id !== id) { const src = trySrc(id); if (!src) return X.go('#/try'); TRY = { id, qs: src.map(X.prepare), resp: src.map(() => null), idx: 0 }; }
    const m = X.PREVIEW[id], T = TRY, n = T.qs.length;
    if (T.idx >= n) return tryDone();
    const q = T.qs[T.idx], r = T.resp[T.idx], last = T.idx === n - 1, tin = tapIn(q, r, 'try-pick');
    X.$app.innerHTML = `${pubTop(`<a href="#/preview/${id}">✕ ออก</a>`)}
      <main class="play${id === 'kids' ? ' kid' : ''}">
        <div class="play-top"><div><p class="small muted">โจทย์ตัวอย่าง · ${esc(m.title)}</p><p class="qcount">ข้อ ${T.idx + 1} / ${n}</p></div></div>
        <div class="progress"><i style="width:${Math.round(((T.idx + (r !== null ? 1 : 0)) / n) * 100)}%;background:${m.color}"></i></div>
        <article class="card question">
          ${q.lv ? `<span class="tag lv ${LV[q.lv] || ''}">ระดับ${esc(q.lv)}</span> ` : ''}<span class="tag">${esc(q.tag)}</span>
          <h2>${esc(qText(q))}</h2>
          ${id === 'kids' && window.speechSynthesis ? '<button class="btn say" data-act="say">🔊 ฟังคำถาม</button>' : ''}
          ${qStaff(q) ? '<div class="staff" id="tryStaff"></div>' : ''}
          ${q.audio ? '<div class="audio-box"><button class="btn audio" data-ux="try-listen">▶ ฟังเสียง</button><span class="small muted">กดฟังซ้ำได้</span></div>' : ''}
          ${tin || `<div class="choices">${choiceBtns(q, r, 'try-pick')}</div>`}
        </article>
        ${r === null ? '' : `${feedbackHTML(q, r, !!tin)}<div class="play-nav"><span></span><button class="btn primary" data-ux="try-next">${last ? 'ดูผล' : 'ข้อต่อไป →'}</button></div>`}
      </main>`;
    if (qStaff(q)) Music.renderStaff($('tryStaff'), q.notation);
    if (r !== null) drawExImgs(X.$app, q);
  };
  function tryDone() {
    const X = C(), T = TRY, m = X.PREVIEW[T.id], c = X.courseById(T.id), n = T.qs.length;
    const ok = T.resp.filter((r, i) => r === T.qs[i].answer).length, p = Math.round((ok / n) * 100);
    const units = (c && c.units) || [], sets = units.reduce((k, u) => k + (u.sets || []).length, 0);
    const rec = student(), mine = rec && rec.courses.includes(T.id);
    const msg = ok === n ? 'ตอบถูกหมดเลย ไปลองของจริงในคอร์สได้เลย' : ok >= n / 2 ? 'พื้นฐานดีแล้ว ในคอร์สมีโจทย์ไล่ระดับให้ฝึกต่อ' : 'ไม่เป็นไร ในคอร์สมีบทเรียนให้อ่านก่อนทำโจทย์ เริ่มจากพื้นฐานได้เลย';
    const cta = mine ? `<a class="btn primary big" href="#/course/${T.id}">เข้าเรียนคอร์สนี้</a>`
      : rec ? `<a class="btn primary big" href="${X.LINE}" target="_blank" rel="noopener">ทัก LINE ครูเพื่อเปิดคอร์สนี้</a>`
      : X.PAY() ? `<a class="btn primary big" href="#/buy">สมัครสมาชิก ${X.PRICE} บาท ได้รหัสทันที</a><p class="try-msg">อยากลองก่อน? <a href="${X.LINE}" target="_blank" rel="noopener">ทัก LINE ขอรหัสฟรี</a></p>`
      : `<a class="btn primary big" href="${X.LINE}" target="_blank" rel="noopener">ขอรหัสเข้าเรียนฟรีทาง LINE</a>
         <p class="try-msg">ทัก LINE k.kaewta19 แล้วบอกชื่อคอร์สที่อยากเรียน <button class="link" data-ux="copy" data-msg="${esc(lineMsg(m.title))}">คัดลอกข้อความไว้ส่ง</button><br>ตอนนี้ใช้ฟรีทุกคอร์ส ไม่มีค่าสมาชิก รหัสใช้ได้ 14 วัน${donateLine()}</p>`;
    X.$app.innerHTML = `${pubTop('<a href="#/">← หน้าแรก</a>')}
      <main class="play"><section class="card try-end">
        <div class="ring ${X.scoreClass(p)}" style="--p:${p}"><span>${ok}/${n}</span></div>
        <h1>ตอบถูก ${ok} จาก ${n} ข้อ</h1><p class="muted">${msg}</p>
        <div class="facts"><b>คอร์ส “${esc(m.title)}” ฉบับเต็มมี</b> ${units.length} บท ${sets} ชุดฝึก บทเรียนทีละขั้นพร้อมภาพโน้ต และตอบผิดเรื่องไหนได้ฝึกเรื่องนั้นซ้ำ</div>
        ${cta}
        <div class="row"><a class="btn" href="#/try">ลองคอร์สอื่น</a><a class="btn ghost" href="#/preview/${T.id}">ดูว่าคอร์สนี้เรียนอะไรบ้าง</a></div>
      </section></main>`;
  }

  /* ---------- หน้าแนะนำคอร์ส (#/preview/…): ปุ่มลองทำอยู่บนสุด สารบัญพับไว้ ---------- */
  OV.preview = (id) => {
    const X = C(), m = X.PREVIEW[id]; if (!m) return false;
    const c = X.courseById(id), units = (c && c.units) || [], sets = units.reduce((k, u) => k + (u.sets || []).length, 0);
    const rec = student(), mine = rec && rec.courses.includes(id), can = !!trySrc(id);
    const join = mine ? `<a class="btn big" href="#/course/${id}">เข้าเรียนคอร์สนี้</a>`
      : X.PAY() && !rec ? `<a class="btn big" href="#/buy">สมัครสมาชิก ${X.PRICE} บาท</a>`
      : `<a class="btn big" href="${X.LINE}" target="_blank" rel="noopener">${rec ? 'ทัก LINE ครูเพื่อเปิดคอร์สนี้' : 'ขอรหัสเข้าเรียนฟรี'}</a>`;
    X.$app.innerHTML = `${pubTop(rec ? '<a href="#/courses">← ห้องเรียน</a>' : '<a href="#/">← หน้าแรก</a><a class="btn sm" href="#/" data-ux="code-go">เข้าเรียน</a>')}
      <main class="preview" style="--c:${m.color}">
        <section class="pv-hero"><p class="eyebrow">${esc(m.kicker)} · แนะนำคอร์ส</p><h1>${esc(m.title)}</h1>
          <p class="lead"><b>เหมาะกับ</b> ${esc(m.who)}</p>
          <div class="pv-actions">${can ? `<a class="btn primary big" href="#/try/${id}">ลองทำ 5 ข้อ ไม่ต้องมีรหัส</a>` : ''}${join}</div>
          <p class="pv-facts">${units.length} บท · ${sets} ชุดฝึก · ใช้ฟรี 14 วัน ไม่มีค่าสมาชิก</p></section>
        <div class="pv-cols">
          <section class="card"><h2>เรียนอะไรบ้าง</h2><p class="chips">${m.topics.map((t) => `<span>${esc(t)}</span>`).join('')}</p></section>
          <section class="card"><h2>ในคอร์สมีอะไร</h2><ul class="pv-get">${m.get.map((t) => `<li>${esc(t)}</li>`).join('')}<li>ตอบผิดเรื่องไหน ระบบเพิ่มโจทย์เรื่องนั้นให้ฝึกซ้ำ และครูเห็นคะแนนเพื่อช่วยดูว่าควรฝึกอะไรต่อ</li></ul></section>
        </div>
        ${units.length ? `<details class="card ux-outline"><summary>สารบัญ ${units.length} บท</summary>
          <ol>${units.map((u) => `<li><b>${esc(u.title)}</b>${u.desc ? `<p>${esc(u.desc)}</p>` : ''}</li>`).join('')}</ol>
          <p class="small muted" style="margin:0 0 14px">บทเรียนเต็มและแบบฝึกหัดทุกชุดเปิดเมื่อมีรหัส</p></details>` : ''}
        ${mine ? '' : `<section class="trial pv-cta"><div><b>อยากเรียนทั้งคอร์ส?</b> ตอนนี้ใช้ฟรี ทัก LINE บอกว่าอยากเรียนคอร์ส “${esc(m.title)}” แล้วครูดรีมจะส่งรหัสเข้าเรียนให้ ใช้ได้ 14 วัน</div>
          <a class="btn primary" href="${X.LINE}" target="_blank" rel="noopener">ทัก LINE k.kaewta19</a></section>`}
      </main>${X.footer()}`;
  };

  /* =========================================================
     ขั้นถัดไปของนักเรียน (ใช้ทั้งหน้าแรก หน้าคอร์ส และหน้าผลคะแนน)
     ========================================================= */
  function courseNext(c, best, read) {
    // ชุดที่มี extra: true (ชุดลงมือทำที่เพิ่ม 26 ธ.ค. 2569) เป็นขั้นถัดไปของคนที่เรียนมาถึงบทนั้นตามปกติ
    // แต่คนที่ทำชุดหลังจากนั้นไปแล้ว ไม่ถูกพากลับมาทำ (ยังกดทำเองได้จากหน้าคอร์ส)
    const flat = c.units.flatMap((u) => u.sets), lastDone = flat.reduce((m, s, j) => (key(c, s) in best ? j : m), -1);
    const open = (s) => !(key(c, s) in best) && !(s.extra && flat.indexOf(s) < lastDone);
    for (let i = 0; i < c.units.length; i++) {
      const u = c.units[i], todo = u.sets.find(open), hasL = !!(u.lesson || u.hasLesson);
      if (!todo && !(hasL && !u.sets.length && !read.has(key(c, u)))) continue;
      if (hasL && !read.has(key(c, u))) return { kind: 'lesson', c, u, i, st: todo || null };
      return { kind: todo.exam ? 'exam' : 'set', c, u, i, st: todo };
    }
    return { kind: 'done', c };
  }
  const unitNo = (u, i) => (/^บทที่/.test(u.title) ? '' : `บทที่ ${i + 1} · `);
  window.CN_UX = { courseNext, contHTML: (...a) => contHTML(...a), key, faqHTML, pageURL, pubTop }; // ใช้โดย js/plan.js
  function contHTML(nx, rec, o = {}) {
    const X = C(), c = nx.c, where = o.inCourse ? '' : esc(c.short || c.title) + ' · ', w = X.weakTags(rec.code, c.id);
    let title, sub, btn;
    if (nx.kind === 'lesson') {
      title = nx.u.title;
      sub = `${where}${unitNo(nx.u, nx.i)}อ่านบทเรียนประมาณ ${X.readMin(nx.u.lesson)} นาที${nx.st ? ' แล้วค่อยทำชุดฝึก' : ''}`;
      btn = `<a class="btn primary big" href="#/lesson/${c.id}/${nx.u.id}">${o.fresh ? 'เริ่มเรียนบทแรก' : 'อ่านบทเรียนนี้'}</a>`;
    } else if (nx.kind === 'done') {
      title = 'ทำครบทุกชุดของคอร์สนี้แล้ว';
      sub = `${where}${w.length ? 'ยังมีเรื่องที่ควรทบทวน ฝึกเฉพาะเรื่องนั้นได้เลย' : 'กลับมาทบทวนชุดไหนก็ได้ทุกเมื่อ'}`;
      btn = w.length ? `<button class="btn primary big" data-play="${c.id}|weak|practice">ฝึกจุดอ่อน 15 ข้อ</button>` : o.inCourse ? '' : `<a class="btn primary big" href="#/course/${c.id}">เปิดคอร์สเพื่อทบทวน</a>`;
    } else {
      title = nx.st.title;
      sub = `${where}${/^บทที่/.test(nx.u.title) ? '' : `บทที่ ${nx.i + 1} `}${esc(nx.u.title)} · ${X.countQuestions(nx.st)} ข้อ${nx.st.timeLimitMin ? ' · ' + nx.st.timeLimitMin + ' นาที' : ''}`;
      btn = `<button class="btn primary big" data-play="${c.id}|${nx.st.id}|${nx.kind === 'exam' ? 'exam' : 'practice'}">${nx.kind === 'exam' ? 'เริ่มสอบ' : 'เริ่มฝึกชุดนี้'}</button>`;
    }
    const weak = w.length && nx.kind !== 'done' ? `<div class="cont-weak"><span class="small">เรื่องที่ควรทบทวน: ${w.map(([t]) => esc(t)).join(' · ')}</span><button class="btn sm" data-play="${c.id}|weak|practice">ฝึกจุดอ่อน</button></div>` : '';
    return `<section class="ux-cont" style="--c:${c.color}"><p class="eyebrow">${o.fresh ? 'เริ่มตรงนี้' : nx.kind === 'done' ? 'เยี่ยมมาก' : 'ทำต่อจากเดิม'}</p>
      <h2>${nx.kind === 'done' ? title : esc(title)}</h2><p class="where">${sub}</p>${btn}${weak}</section>`;
  }

  /* =========================================================
     หน้าแรกของนักเรียน: การ์ด "ทำต่อ" มาก่อน สถิติย่อเป็นแถวเดียว
     ========================================================= */
  OV.courses = () => {
    const X = C(), rec = X.requireStudent(); if (!rec) return;
    const list = S().attemptsFor(rec.code), best = X.bestScores(rec.code), read = X.readSet(rec.code);
    const open = COURSES.filter((c) => rec.courses.includes(c.id) && !c.comingSoon);
    const locked = COURSES.filter((c) => !rec.courses.includes(c.id) && !c.comingSoon);
    const last = list.slice(-1)[0];
    const order = last ? [...open.filter((c) => c.id === last.courseId), ...open.filter((c) => c.id !== last.courseId)] : open;
    const nexts = order.map((c) => courseNext(c, best, read));
    const nx = nexts.find((n) => n.kind !== 'done') || nexts[0] || null;
    const fresh = !list.length && !read.size;
    const pickFirst = fresh && open.length > 1; // ยังไม่เคยเรียนและมีหลายคอร์ส: ให้เลือกเองว่าจะเริ่มคอร์สไหน
    const soon = rec.expires && rec.expires <= S().addDays(7);
    const exp = rec.expires ? `รหัสใช้ได้ถึง ${X.fmtDate(rec.expires)}${soon ? (X.PAY() ? ` · <a href="#/buy/renew/${encodeURIComponent(rec.code)}">ต่ออายุอีก 30 วัน</a>` : ` · <a href="${X.LINE}" target="_blank" rel="noopener">ทัก LINE ครูดรีม</a>`) : ''}` : '';
    let stats = '';
    if (list.length) {
      const k = X.streakOf(list), b = S().board ? S().board() : null, t = b ? X.tierOf(b.total || 0) : null;
      const note = k.today ? (k.n >= 2 ? `วันนี้ฝึกแล้ว ต่อเนื่องมา ${k.n} วัน` : 'วันนี้ฝึกแล้ว พรุ่งนี้กลับมาต่ออีกนะ') : k.n ? `วันนี้ยังไม่ได้ฝึก ทำ 1 ชุดเพื่อรักษาสถิติ ${k.n} วันไว้` : 'ทำ 1 ชุดวันนี้เพื่อเริ่มนับวันฝึกต่อเนื่อง';
      stats = `<a class="ux-stats" href="#/me"><span><b>${k.n}</b><i>วันต่อเนื่อง</i></span>${b ? `<span><b>${fmtN(b.total)}</b><i>แต้มสะสม</i></span><span><b>${t.name}</b><i>ระดับ</i></span>` : `<span><b>${k.days}</b><i>วันที่ฝึกมาแล้ว</i></span><span><b>${list.length}</b><i>ชุดที่ทำ</i></span>`}</a>
        <p class="small muted ux-statnote"><span>${note}</span><a href="#/me">ดูอันดับและผลทั้งหมด →</a></p>`;
    }
    const courseRow = (c) => {
      const sets = X.allSets(c), done = sets.filter((s) => key(c, s) in best).length;
      return `<a class="ux-course" style="--c:${c.color}" href="#/course/${c.id}"><b>${esc(c.title)}</b><span class="go">→</span><span class="meta">ทำแล้ว ${done} จาก ${sets.length} ชุด</span><div class="progress"><i style="width:${X.pct(done, sets.length)}%"></i></div></a>`;
    };
    X.$app.innerHTML = `${X.studentNav(rec)}
      <main>
        <div class="ux-hello"><h1>สวัสดี ${esc(rec.name)}</h1>${exp ? `<p class="small muted">${exp}</p>` : ''}</div>
        ${pickFirst ? '' : nx ? contHTML(nx, rec, { fresh }) : `<section class="card empty">รหัสนี้ยังไม่ได้เปิดคอร์สไหนเลย <a href="${X.LINE}" target="_blank" rel="noopener">ทัก LINE ครูเพื่อเปิดคอร์ส →</a></section>`}
        ${fresh && nx && !pickFirst ? '<p class="small muted ux-first">ทำชุดแรกเสร็จเมื่อไร ระบบจะเริ่มนับวันฝึกต่อเนื่องและแต้มสะสมให้</p>' : ''}
        ${pickFirst ? `<div class="sec-h" style="margin-top:0"><h2>เริ่มจากคอร์สไหนดี</h2></div><p class="small muted" style="margin:-4px 0 12px">เลือก 1 คอร์ส แล้วระบบจะพาไปทีละขั้น เปลี่ยนคอร์สได้ทุกเมื่อ</p><div class="ux-courses">${open.map(courseRow).join('')}</div>` : ''}
        ${HOOKS.studentHome ? HOOKS.studentHome(rec) : ''}
        ${quick()}
        ${stats}
        ${open.length && !pickFirst ? `<div class="sec-h"><h2>คอร์สของฉัน</h2></div><div class="ux-courses">${open.map(courseRow).join('')}</div>` : ''}
        ${locked.length ? `<details class="ux-more"><summary>คอร์สอื่นที่ยังไม่ได้เปิด (${locked.length})</summary>
          <ul>${locked.map((c) => `<li><span>${esc(c.title)}</span>${X.PREVIEW[c.id] ? `<a href="#/preview/${c.id}">ดูตัวอย่าง</a>` : ''}</li>`).join('')}</ul>
          <p class="small muted">อยากเปิดคอร์สเพิ่ม <a href="${X.LINE}" target="_blank" rel="noopener">ทัก LINE ครูดรีม</a></p></details>` : ''}
        ${newsLine(['นักเรียน', 'บทเรียน', 'ข้อสอบ'])}
      </main>${X.footer()}`;
  };

  /* ---------- ผลของฉัน: สถิติ อันดับ และผลทุกครั้ง ---------- */
  OV.me = () => {
    const X = C(), rec = X.requireStudent(); if (!rec) return;
    const list = S().attemptsFor(rec.code).slice().reverse();
    X.$app.innerHTML = `${X.studentNav(rec)}
      <main><div class="page-head"><h1>ผลของฉัน</h1><p class="muted">ทำไปแล้ว ${list.length} ครั้ง${list.length ? ' · <a href="#/report">รายงานผล 30 วัน (พิมพ์ให้ผู้ปกครองได้) →</a>' : ''}</p></div>
      <div class="dash">${X.streakHTML(list)}${X.boardHTML(rec)}</div>
      ${list.length ? `<section class="card"><h2>ผลทุกครั้งที่ทำ</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>วันที่</th><th>ชุด</th><th>โหมด</th><th>คะแนน</th></tr></thead><tbody>
        ${list.map((a) => `<tr class="click" data-href="#/result/${a.id}"><td>${X.fmtDateTime(a.date)}</td><td>${esc((X.courseById(a.courseId) || {}).short || '')} · ${esc(a.setTitle)}</td><td>${a.mode === 'exam' ? 'สอบ' : 'ฝึก'}</td><td><span class="score-pill ${X.scoreClass(X.pct(a.score, a.total))}">${a.score}/${a.total}</span></td></tr>`).join('')}
      </tbody></table></div></section>` : '<section class="card empty">ยังไม่มีผล เริ่มทำแบบฝึกหัดชุดแรกได้เลย <a href="#/courses">ไปที่ห้องเรียน →</a></section>'}
      </main>${X.footer()}`;
  };

  /* =========================================================
     หน้าคอร์ส: บทพับได้ เปิดบทที่กำลังเรียนไว้ให้ ปุ่มเขียวมีปุ่มเดียว
     ========================================================= */
  OV.course = (id) => {
    const X = C(), rec = X.requireStudent(); if (!rec) return;
    const c = X.courseById(id);
    if (!c || !rec.courses.includes(id) || c.comingSoon) return X.go('#/courses');
    const best = X.bestScores(rec.code), read = X.readSet(rec.code), nx = courseNext(c, best, read);
    const sets = X.allSets(c), done = sets.filter((s) => key(c, s) in best).length;
    const fresh = !done && !c.units.some((u) => read.has(key(c, u)));
    const units = c.units.map((u, i) => {
      const hasL = !!(u.lesson || u.hasLesson), isRead = read.has(key(c, u)), cur = nx.u === u;
      const nDone = u.sets.filter((s) => key(c, s) in best).length;
      const state = u.sets.length && nDone === u.sets.length ? 'done' : nDone || isRead ? 'doing' : 'new';
      const status = state === 'done' ? 'ครบแล้ว' : state === 'doing' ? `ทำแล้ว ${nDone} จาก ${u.sets.length} ชุด` : `${hasL ? 'บทเรียน และ ' : ''}${u.sets.length} ชุดฝึก`;
      const lessonRow = hasL ? `<li class="${isRead ? 'ok' : ''}"><div><b>อ่านบทเรียน</b><span class="small muted">${isRead ? 'อ่านแล้ว เปิดทบทวนได้ทุกเมื่อ' : `ประมาณ ${X.readMin(u.lesson)} นาที มีภาพโน้ตประกอบ`}</span></div>
        <div class="u-act"><a class="btn${cur && nx.kind === 'lesson' ? ' hint' : ''}" href="#/lesson/${c.id}/${u.id}">${isRead ? 'ทบทวน' : 'เริ่มอ่าน'}</a></div></li>` : '';
      const setRows = u.sets.map((s) => {
        const b = best[key(c, s)], n = X.countQuestions(s), me = cur && nx.st === s && nx.kind !== 'lesson';
        return `<li class="${b !== undefined ? 'ok' : ''}"><div><b>${esc(s.title)}</b><span class="small muted">${n} ข้อ${s.timeLimitMin ? ` · ${s.timeLimitMin} นาที` : ''}${s.desc ? ' · ' + esc(s.desc) : ''}</span>${b !== undefined ? `<br><span class="score-pill ${X.scoreClass(b)}">ดีที่สุด ${b}%</span>` : ''}</div>
          <div class="u-act">${s.exam ? `<button class="btn${me ? ' hint' : ''}" data-play="${c.id}|${s.id}|exam">${b !== undefined ? 'สอบอีกครั้ง' : 'เริ่มสอบ'}</button>`
            : `<button class="btn${me ? ' hint' : ''}" data-play="${c.id}|${s.id}|practice">${b !== undefined ? 'ฝึกอีกครั้ง' : 'ฝึก'}</button>
               <span class="u-more"><a href="#/learn/${c.id}/${s.id}">ดูตัวอย่าง</a><button class="link" data-play="${c.id}|${s.id}|exam">โหมดสอบ</button></span>`}</div></li>`;
      }).join('');
      return `${u.part && (i === 0 || c.units[i - 1].part !== u.part) ? `<h2 class="unit-part" style="--c:${c.color}">${esc(u.part)}</h2>` : ''}
        <details class="unit2 ${state}" style="--c:${c.color}" ${cur ? 'open' : ''}>
          <summary><span class="num">${state === 'done' ? '✓' : i + 1}</span><span class="u-t"><b>${esc(u.title)}${cur ? '<span class="now-chip">ทำต่อที่นี่</span>' : ''}</b><small>${status}</small></span><span class="chev"></span></summary>
          <div class="u-body">${u.desc ? `<p class="small muted">${esc(u.desc)}</p>` : ''}<ol class="usteps">${lessonRow}${setRows}</ol></div>
        </details>`;
    }).join('');
    X.$app.innerHTML = `${X.studentNav(rec)}
      <main>
        <a class="back" href="#/courses">← ห้องเรียน</a>
        <div class="page-head" style="--c:${c.color};margin-bottom:0"><h1 class="accent-title">${esc(c.title)}</h1>
          <div class="cp-prog"><div class="progress"><i style="width:${X.pct(done, sets.length)}%"></i></div><span>ทำแล้ว ${done} จาก ${sets.length} ชุด</span></div></div>
        ${contHTML(nx, rec, { fresh, inCourse: true })}
        ${HOOKS.coursePlan ? HOOKS.coursePlan(c, rec) : ''}
        ${c.examInfo ? `<div class="cp-links"><a href="#/info/${c.id}">ข้อมูลการสอบ ${esc(c.short || '')}</a></div>` : ''}
        <div class="sec-h cp-rule"><h2>บททั้งหมด</h2><span class="small muted">แต่ละบท อ่านบทเรียนก่อน แล้วฝึกทีละชุด</span></div>
        ${units}
      </main>${X.watermark(rec)}`;
  };

  /* =========================================================
     บทเรียนทีละขั้น: ขั้นละจอ มีแถบบอกว่าอยู่ขั้นไหน และปุ่มถัดไป
     (บทที่มีไม่ถึง 3 ขั้นอ่านหน้าเดียวตามเดิม · ฝั่งครูไม่ใช้โหมดนี้)
     ========================================================= */
  let LS = null; // { id, pages, tail, i, main, card, rec }
  const lsAll = () => { try { return localStorage.getItem('cn_ls_all') === '1'; } catch (e) { return false; } };
  HOOKS.lessonRendered = (ctx) => {
    LS = null;
    if (ctx.teacher) return;
    const main = document.querySelector('main.lesson-page'), body = main && main.querySelector('.lesson-body'); if (!body) return;
    const kids = [...body.children];
    if (kids.filter((k) => k.matches('h3.step-h')).length < 3) return;
    const pages = []; let cur = { title: 'ภาพรวมของบท', nodes: [] };
    kids.forEach((k) => {
      if (k.matches('h3.step-h')) { if (cur.nodes.length) pages.push(cur); const t = k.cloneNode(true), no = t.querySelector('span'); t.querySelectorAll('span').forEach((x) => x.remove()); cur = { title: t.textContent.trim(), nodes: [k], num: no ? no.textContent.trim() : '' }; }
      else cur.nodes.push(k);
    });
    pages.push(cur);
    pages.forEach((p, i) => { const sec = document.createElement('section'); sec.className = 'lstep'; sec.dataset.i = i; p.nodes[0].before(sec); p.nodes.forEach((n) => sec.appendChild(n)); p.el = sec; });
    const card = body.closest('section.card'), tail = [];
    for (let n = card.nextElementSibling; n; n = n.nextElementSibling) tail.push(n);
    const end = document.createElement('section'); end.className = 'lstep lstep-end';
    end.innerHTML = `<b>อ่านครบทั้ง ${pages.filter((p) => p.num).length} ขั้นแล้ว</b><p class="muted">${tail.some((t) => /เช็กความเข้าใจ/.test(t.textContent)) ? 'ลองตอบคำถามเช็กความเข้าใจข้างล่าง แล้วไปทำชุดฝึกต่อได้เลย' : 'ไปทำชุดฝึกต่อได้เลย'}</p>`;
    body.appendChild(end); pages.push({ title: 'อ่านจบบทแล้ว', el: end, end: true });
    body.insertAdjacentHTML('beforebegin', `<div class="lsteps-top"><div class="lsteps-bar">${pages.map((p, i) => `<button data-ux="ls-go" data-i="${i}" title="${esc(p.title)}" aria-label="ไปขั้นที่ ${i + 1}"></button>`).join('')}</div><div class="lsteps-label"><b id="lsTitle"></b><span id="lsCount"></span></div></div>`);
    body.insertAdjacentHTML('afterend', '<div class="lstep-nav"><button class="btn" data-ux="ls-prev" aria-label="ขั้นก่อนหน้า" title="ขั้นก่อนหน้า">←</button><button class="btn primary" data-ux="ls-next"><span id="lsNext"></span></button></div>');
    const head = main.querySelector('.page-head');
    if (head) head.insertAdjacentHTML('beforeend', '<p class="small ls-mode"><button class="link" data-ux="ls-all" id="lsMode"></button></p>');
    let i = 0; try { const sv = JSON.parse(sessionStorage.getItem('cn_ls') || 'null'); if (sv && sv.id === ctx.cid + '/' + ctx.uid) i = Math.min(sv.i, pages.length - 1); } catch (e) {}
    LS = { id: ctx.cid + '/' + ctx.uid, pages, tail, i, main, card, rec: ctx.rec, color: ctx.course.color };
    card.style.setProperty('--c', ctx.course.color);
    document.body.classList.add('ux-focus');
    lsShow(i, false);
  };
  function lsShow(i, scroll) {
    const L = LS; if (!L) return;
    const all = lsAll(), n = L.pages.length; L.i = i = Math.max(0, Math.min(n - 1, i));
    L.main.classList.toggle('ls-all', all);
    L.pages.forEach((p, k) => { p.el.hidden = !all && k !== i; });
    const atEnd = all || i === n - 1;
    L.tail.forEach((t) => { t.hidden = !atEnd; });
    L.main.querySelectorAll('.lsteps-bar button').forEach((b, k) => { b.className = k === i ? 'cur' : k < i ? 'done' : ''; });
    $('lsTitle').textContent = L.pages[i].title;
    const total = L.pages.filter((p) => p.num).length; // เลขขั้นใช้เลขเดียวกับหัวข้อในบทเรียน
    $('lsCount').textContent = L.pages[i].end ? '' : L.pages[i].num ? `ขั้น ${L.pages[i].num} จาก ${total}` : `ก่อนเริ่มขั้นที่ 1`;
    const nextBtn = L.main.querySelector('[data-ux="ls-next"]'), prevBtn = L.main.querySelector('[data-ux="ls-prev"]');
    prevBtn.disabled = i === 0; nextBtn.hidden = i === n - 1;
    $('lsNext').textContent = i === n - 2 ? 'อ่านจบแล้ว ไปต่อ →' : i < n - 1 ? `ถัดไป: ${L.pages[i + 1].title} →` : '';
    const md = $('lsMode'); if (md) md.textContent = all ? 'อ่านทีละขั้น' : 'ดูทั้งบทในหน้าเดียว';
    try { sessionStorage.setItem('cn_ls', JSON.stringify({ id: L.id, i })); } catch (e) {}
    if (i === n - 1 && L.rec) C().markRead(L.rec.code, L.id);
    if (scroll) window.scrollTo(0, Math.max(0, L.card.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--top-h'), 10) || 58) - 6));
  }
  document.addEventListener('keydown', (e) => {
    if (!LS || lsAll() || !document.body.contains(LS.main) || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    if (e.key === 'ArrowRight') lsShow(LS.i + 1, true); else if (e.key === 'ArrowLeft') lsShow(LS.i - 1, true);
  });

  /* ---------- หน้าผลคะแนน: บอกว่าควรทำอะไรต่อ ---------- */
  HOOKS.resultActions = (a, rec) => {
    const X = C(), c = X.courseById(a.courseId), p = X.pct(a.score, a.total);
    const f = c ? X.findSet(a.courseId, a.setId) : null, canAgain = !!f || a.setId === 'weak';
    const again = (cls) => (canAgain ? `<button class="btn${cls}" data-play="${a.courseId}|${a.setId}|${a.mode}">ทำอีกครั้ง</button>` : '');
    const back = `<a class="btn ghost" href="#/course/${a.courseId}">กลับไปที่คอร์ส</a>`;
    if (!c) return `<div class="row">${back}</div>`;
    const nx = courseNext(c, X.bestScores(rec.code), X.readSet(rec.code)), weak = X.weakTags(rec.code, a.courseId).length > 0;
    const nextBtn = (cls) => (nx.kind === 'lesson' ? `<a class="btn${cls}" href="#/lesson/${c.id}/${nx.u.id}">ไปต่อ: อ่านบทเรียนถัดไป</a>`
      : nx.kind === 'done' ? '' : `<button class="btn${cls}" data-play="${c.id}|${nx.st.id}|${nx.kind === 'exam' ? 'exam' : 'practice'}">ไปต่อ: ${esc(nx.st.title)}</button>`);
    const weakBtn = (cls) => (weak ? `<button class="btn${cls}" data-play="${a.courseId}|weak|practice">ฝึกจุดอ่อน 15 ข้อ</button>` : '');
    let hint, btns;
    if (p >= 80) { hint = nx.kind === 'done' ? 'ทำครบทุกชุดของคอร์สนี้แล้ว' : 'ผ่านแล้ว ไปชุดถัดไปได้เลย'; btns = (nextBtn(' primary') || weakBtn(' primary') || back) + again(''); }
    else if (p >= 50) { hint = weak ? '' : 'ลองทำอีกรอบให้ได้ 80% ขึ้นไป แล้วค่อยไปชุดถัดไป'; btns = (weakBtn(' primary') || again(' primary')) + (weak ? again('') : '') + nextBtn(''); }
    else {
      const u = f && (f.unit.lesson || f.unit.hasLesson) ? f.unit : null;
      hint = u ? '' : 'ดูคำอธิบายของข้อที่ผิดข้างล่างก่อน แล้วค่อยทำอีกรอบ';
      btns = (u ? `<a class="btn primary" href="#/lesson/${c.id}/${u.id}">อ่านบทเรียนอีกรอบ</a>` : '') + again(u ? '' : ' primary') + weakBtn('');
    }
    return `${hint ? `<p class="next-hint">${hint}</p>` : ''}<div class="row">${btns}</div>`;
  };

  /* ---------- การคลิก ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-ux]'); if (!t) return;
    const a = t.dataset.ux, X = C();
    if (a === 'code-open') { const f = $('loginForm'); if (!f) return; f.hidden = false; f.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(() => { const i = $('code'); if (i) i.focus({ preventScroll: true }); }, 250); return; }
    if (a === 'code-close') { const f = $('loginForm'); if (f) f.hidden = true; return; }
    if (a === 'to-courses') { const el = $('lpCourses'); if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    if (a === 'code-go') { OPEN_CODE = true; return; }
    if (a === 'copy') return X.copyText(t, t.dataset.msg);
    if (a === 'lq-pick' && LQ && LQ.resp === null) { LQ.resp = +t.dataset.j; return lqDraw(); }
    if (a === 'try-pick' && TRY && TRY.resp[TRY.idx] === null) { TRY.resp[TRY.idx] = +t.dataset.j; const y = window.scrollY; PAGES.try(TRY.id); window.scrollTo(0, y); return; }
    if (a === 'try-next' && TRY) { TRY.idx++; PAGES.try(TRY.id); window.scrollTo(0, 0); return; }
    if (a === 'try-listen' && TRY) { Music.play(TRY.qs[TRY.idx].audio); t.textContent = '↻ ฟังอีกครั้ง'; return; }
    if (a === 'ls-next' && LS) return lsShow(LS.i + 1, true);
    if (a === 'ls-prev' && LS) return lsShow(LS.i - 1, true);
    if (a === 'ls-go' && LS) return lsShow(+t.dataset.i, true);
    if (a === 'ls-all' && LS) { try { localStorage.setItem('cn_ls_all', lsAll() ? '0' : '1'); } catch (x) {} return lsShow(LS.i, true); }
  });
  // เริ่มลองทำใหม่ทุกครั้งที่ออกจากหน้าลองทำไปหน้าอื่น
  window.addEventListener('hashchange', () => { if (TRY && hashPage() !== 'try') { if (TRY.idx >= TRY.qs.length) TRY = null; } });
})();
