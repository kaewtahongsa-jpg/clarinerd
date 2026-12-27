/* =========================================================
   store-remote.js — เวอร์ชันออนไลน์ของ Store (Supabase)
   ทำงานเมื่อใส่ค่าใน config.js แล้วเท่านั้น
   หลักการ: โหลดข้อมูลที่หน้าใช้มาเก็บใน cache ก่อน render (Store.prepare) แล้วให้ app อ่านจาก cache แบบ sync
   ========================================================= */
(() => {
  const cfg = window.CLARINERD_CONFIG || {};
  if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) return; // ยังไม่ได้ตั้งค่า → ใช้ store.js (ออฟไลน์)
  // ดูตัวอย่างแบบออฟไลน์ (ใช้เนื้อหาในเครื่อง) ได้เฉพาะเครื่องต้นฉบับ · เว็บจริงใส่ ?offline=1 แล้วยังเป็นโหมดออนไลน์ (กันการเข้าหน้าครูออฟไลน์แล้วออกรหัสเรียนฟรีเอง)
  if (/[?&]offline=1/.test(location.search) && (location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname))) return;
  if (!window.supabase) { document.getElementById('app').innerHTML = '<p style="padding:24px">โหลดระบบไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่</p>'; return; }

  const sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
  const SKEY = 'cn_session';
  const today = () => new Date().toISOString().slice(0, 10);
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

  // เนื้อหาที่ติดมากับเว็บ (โฟลเดอร์ data ถูกอัปขึ้นพร้อมเว็บตั้งแต่ 1 ธ.ค. 2569 จึงมีเสมอ)
  // บทเรียน คลังข้อสอบ และข้อมูลการสอบจึงอัปเดตพร้อมเว็บทุกครั้งที่ publish ไม่ต้องกดอัปโหลดขึ้นฐานข้อมูลอีก
  // ฐานข้อมูลยังเก็บเฉพาะบัญชี รหัสเข้าเรียน คะแนน และคำถามถึงครู
  const LOCAL = window.COURSES && window.BANKS && Object.keys(window.BANKS).length
    ? { courses: JSON.parse(JSON.stringify(window.COURSES)), banks: window.BANKS } : null;
  window.BANKS = window.BANKS || {};

  const C = { adminCourses: new Set(), booted: false, rec: null, reason: '', attempts: [], codes: [], allAttempts: [], loadedCourses: new Set(), isAdmin: false, myQ: [], adminQ: [], qReady: true, bankIndex: {}, role: 'owner', staff: null, invites: [], usage: [], orders: null };

  // จ่ายเงินออนไลน์: เปิดด้วย payments: true ใน config.js (ในเครื่องต้นฉบับลองได้ด้วย ?pay=1)
  const PAY_ON = cfg.payments === true || (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]pay=1/.test(location.search));
  // รหัสที่ซื้อผ่านเว็บมี '*' ใน courses = เข้าได้ทุกคอร์ส รวมคอร์สที่เพิ่มทีหลัง → แตกเป็นรายชื่อคอร์สทั้งหมดตอนอ่าน
  const openAll = (list) => { const l = list || []; return l.includes('*') ? [...new Set([...l.filter((x) => x !== '*'), ...(window.COURSES || []).map((c) => c.id)])] : l; };

  const session = () => { try { return JSON.parse(localStorage.getItem(SKEY)); } catch (e) { return null; } };
  const setSession = (s) => { try { s ? localStorage.setItem(SKEY, JSON.stringify(s)) : localStorage.removeItem(SKEY); } catch (e) {} };

  const rowToAttempt = (r) => ({ id: r.id, code: r.code, name: r.name, courseId: r.course_id, setId: r.set_id, setTitle: r.set_title, mode: r.mode, score: r.score, total: r.total, durSec: r.dur_sec, items: r.items || [], date: r.created_at });
  const rowToQ = (r) => ({ id: r.id, code: r.code, name: r.name, courseId: r.course_id, setId: r.set_id, qId: r.q_id, snapshot: r.snapshot || {}, message: r.message, answer: r.answer, answeredAt: r.answered_at, seen: r.seen, date: r.created_at });
  const rowToCode = (r) => ({ nick: r.nick || '', teacherId: r.teacher_id || null, code: r.code, name: r.name, courses: openAll(r.courses), expires: r.expires, active: r.active, note: r.note || '', created: (r.created_at || '').slice(0, 10) });
  const fail = (error, what) => { if (error) { console.error(what, error); throw new Error(what + ': ' + (error.message || error)); } };

  async function rpc(fn, args) { const { data, error } = await sb.rpc(fn, args); fail(error, fn); return data; }

  /* ---------- เริ่มต้น ---------- */
  async function boot() {
    if (C.booted) return;
    if (LOCAL) { window.COURSES = JSON.parse(JSON.stringify(LOCAL.courses)); C.booted = true; return; } // เนื้อหาติดมากับเว็บ (ล่าสุดเสมอ)
    const cat = await rpc('get_catalog', {}); // สำรอง: เว็บที่ไม่มีโฟลเดอร์ data ใช้เนื้อหาที่เคยอัปโหลดไว้ในฐานข้อมูล
    window.COURSES = cat && cat.courses ? cat.courses : [];
    C.booted = true;
  }

  async function loadStudent(force) {
    const s = session();
    if (!s || s.type !== 'student') return;
    if (!C.rec || C.rec.code !== s.code || force) {
      const r = await rpc('student_login', { p_code: s.code });
      if (!r.ok) { C.rec = null; C.reason = r.reason; return; }
      C.rec = { ...r.rec, courses: openAll(r.rec.courses) }; C.reason = '';
    }
    C.attempts = (await rpc('my_attempts', { p_code: C.rec.code })).map(rowToAttempt);
  }
  async function loadBoard() {
    if (!C.rec) return;
    const { data, error } = await sb.rpc('leaderboard', { p_code: C.rec.code });
    C.board = error ? null : data; // null = ยังไม่ได้รัน leaderboard.sql
  }
  async function setBoardProfile(nick, show) {
    await rpc('set_board_profile', { p_code: C.rec.code, p_nick: nick, p_show: show });
    await loadBoard();
  }
  async function loadMyQuestions() {
    if (!C.rec) return;
    const { data, error } = await sb.rpc('my_questions', { p_code: C.rec.code });
    if (error) { C.qReady = false; C.myQ = []; return; } // ยังไม่ได้รัน questions.sql
    C.qReady = true; C.myQ = (data || []).map(rowToQ);
  }

  async function loadCourse(id) {
    if (!id || C.loadedCourses.has(id) || !C.rec) return;
    const course = (window.COURSES || []).find((c) => c.id === id);
    if (!course || !C.rec.courses.includes(id)) return;
    if (LOCAL) { C.loadedCourses.add(id); return; } // บทเรียน/คลังข้อสอบอยู่ในเว็บแล้ว ไม่ต้องดึงจากฐานข้อมูล
    const d = await rpc('get_course_content', { p_code: C.rec.code, p_course: id });
    if (d.banks) Object.assign(window.BANKS, d.banks);              // v1: ได้ทั้งคลัง
    if (d.bankIndex) Object.assign(C.bankIndex, d.bankIndex);        // v2: ได้แค่สารบัญ ข้อสอบดึงทีละชุด
    (course.units || []).forEach((u) => { if (d.lessons && d.lessons[u.id]) u.lesson = d.lessons[u.id]; });
    if (d.examInfo) course.examInfo = d.examInfo;
    C.loadedCourses.add(id);
  }

  /** ครูเปิดเนื้อหาคอร์สเพื่อใช้สอนหน้าห้อง / ทำใบงาน (อ่านตรงจากตาราง ต้องเป็นครูที่มีสิทธิ์) */
  async function loadCourseAdmin(id) {
    if (!id || C.adminCourses.has(id)) return true;
    if (LOCAL) { C.adminCourses.add(id); return true; } // เปิดจากเครื่องต้นฉบับ มีคลังข้อสอบอยู่แล้ว
    const { data, error } = await sb.from('course_content').select('lessons,banks').eq('course_id', id).maybeSingle();
    if (error || !data) return false;
    Object.assign(window.BANKS, data.banks || {});
    const course = (window.COURSES || []).find((c) => c.id === id);
    if (course) (course.units || []).forEach((u) => { if (data.lessons && data.lessons[u.id]) u.lesson = data.lessons[u.id]; });
    C.adminCourses.add(id); return true;
  }

  // ผลการทำล่าสุดไม่เกิน max รายการ เรียงเก่า→ใหม่ตามที่หน้าครูใช้
  // (Supabase ส่งได้ครั้งละไม่เกิน 1,000 แถว จึงดึงทีละหน้าจากใหม่ไปเก่า เดิมดึงจากเก่าสุดทำให้ผลล่าสุดหายเมื่อข้อมูลเยอะ)
  async function newestAttempts(max = 5000) {
    const out = [], page = 1000;
    for (let from = 0; from < max; from += page) {
      const { data, error } = await sb.from('attempts').select('*').order('created_at', { ascending: false }).range(from, Math.min(from + page, max) - 1);
      if (error) return { data: null, error };
      out.push(...data);
      if (data.length < page) break;
    }
    return { data: out.reverse(), error: null };
  }

  async function loadAdmin() {
    const { data: { session: auth } } = await sb.auth.getSession();
    if (!auth) { C.isAdmin = false; return; }
    C.isAdmin = !!(await rpc('is_admin', {}));
    if (!C.isAdmin) return;
    { const { data, error } = await sb.rpc('my_role'); C.role = !error && data ? data : 'owner'; C.v2Admin = !error; }
    const [codes, att, qs] = await Promise.all([
      sb.from('access_codes').select('*').order('created_at', { ascending: false }),
      newestAttempts(5000),
      sb.from('questions').select('*').order('created_at', { ascending: false }).limit(1000),
    ]);
    fail(codes.error, 'access_codes'); fail(att.error, 'attempts');
    C.qReady = !qs.error; C.adminQ = qs.error ? [] : qs.data.map(rowToQ);
    C.staff = null; C.usage = [];
    if (C.v2Admin) {
      const since = new Date(Date.now() - 7 * 864e5).toISOString();
      const [st, inv, lg] = await Promise.all([
        sb.from('admins').select('*'),
        C.role === 'owner' ? sb.from('staff_invites').select('*') : Promise.resolve({ data: [] }),
        sb.from('access_log').select('code,kind,n,at').gte('at', since).order('at', { ascending: false }).limit(5000),
      ]);
      if (!st.error) C.staff = st.data;
      C.invites = inv.data || [];
      if (!lg.error) C.usage = lg.data;
    }
    C.codes = codes.data.map(rowToCode);
    C.allAttempts = att.data.map(rowToAttempt);
    // รายการรับเงินออนไลน์ (เจ้าของเท่านั้น · ตารางมีเมื่อรัน supabase/payments.sql ฉบับตรวจสลิปแล้ว)
    // โหลดแม้สวิตช์ payments ยังปิด เพื่อให้ดรีมตั้งค่าและทดสอบในหน้า "รับเงิน" ได้ก่อนเปิดให้คนทั่วไปเห็น
    C.orders = null;
    if (C.role === 'owner') {
      const od = await sb.from('pay_orders').select('id,kind,status,name,renew_code,teacher,amount,code,expires,created_at,paid_at,method,slip_ref,slip_amount,slip_at,slip_bank,slip_sender,slip_retry_at,tries').order('created_at', { ascending: false }).limit(500);
      if (!od.error) C.orders = od.data;
    }
  }

  /** เรียกก่อน render ทุกหน้า */
  async function prepare(page, arg) {
    await boot();
    const s = session();
    if (s && s.type === 'student' && ['', 'courses', 'course', 'lesson', 'learn', 'play', 'result', 'me', 'info', 'questions', 'report', 'cert'].includes(page)) {
      await loadStudent(page === 'courses' || page === 'me' || page === 'report');
      if (['courses', 'me', 'questions'].includes(page)) await loadMyQuestions();
      if (page === 'courses' || page === 'me') await loadBoard(); // หน้า "ผลของฉัน" แบบใหม่แสดงอันดับด้วย (js/ux.js)
      if (['course', 'info', 'lesson', 'learn'].includes(page)) await loadCourse(arg);
      if (page === 'result') { const a = C.attempts.find((x) => x.id === arg); if (a) await loadCourse(a.courseId); }
    }
    // หน้าของนักเรียนที่เพิ่มทีหลัง (แผนเรียน ข้อสอบจำลอง เมนู ฝึกศัพท์ เกม ห้องซ้อม): โหลดข้อมูลนักเรียนเมื่อเปิดหน้านั้นตรง ๆ หรือโหลดหน้าใหม่
    // ก่อน 27 ธ.ค. 2569 หน้ากลุ่มนี้ไม่ได้โหลด พอนักเรียนโหลดหน้าแผนเรียนใหม่ (มือถือทำเองเมื่อสลับแอปแล้วกลับมา) จึงหลุดออกจากระบบ
    else if (s && s.type === 'student' && !C.rec && ['myplan', 'exams', 'menu', 'vocab', 'game', 'practice', 'ps'].includes(page)) await loadStudent(false);
    if (s && s.type === 'admin' && (page === 'admin' || page === '')) {
      await loadAdmin();
      if (!C.isAdmin) setSession(null);
    }
  }

  /* ---------- นักเรียน ---------- */
  async function login(code) {
    const r = await rpc('student_login', { p_code: code });
    if (!r.ok) return r;
    C.rec = { ...r.rec, courses: openAll(r.rec.courses) }; C.reason = '';
    setSession({ type: 'student', code: r.rec.code });
    C.attempts = (await rpc('my_attempts', { p_code: r.rec.code })).map(rowToAttempt);
    return { ...r, rec: C.rec };
  }
  function checkCode(code) {
    if (C.rec && C.rec.code.toUpperCase() === String(code).trim().toUpperCase()) return { ok: true, rec: C.rec };
    return { ok: false, reason: C.reason || 'กรุณาเข้าสู่ระบบใหม่อีกครั้ง' };
  }
  async function addAttempt(a) {
    const row = await rpc('submit_attempt', { p_code: a.code, p_attempt: a });
    const rec = rowToAttempt(row);
    C.attempts.push(rec);
    return rec;
  }

  /* ---------- ครู ---------- */
  async function adminLogin(email, pw) {
    const { error } = await sb.auth.signInWithPassword({ email, password: pw });
    if (error) return { ok: false, reason: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' };
    const ok = await rpc('is_admin', {});
    if (!ok) { await sb.auth.signOut(); return { ok: false, reason: 'บัญชีนี้ยังไม่ได้เป็นสมาชิกครู หรือสมาชิกหมดอายุแล้ว ทัก LINE k.kaewta19 เพื่อต่ออายุ' }; }
    setSession({ type: 'admin' });
    return { ok: true };
  }
  async function logout() {
    const s = session();
    if (s && s.type === 'admin') await sb.auth.signOut();
    setSession(null); C.rec = null; C.attempts = []; C.codes = []; C.allAttempts = []; C.isAdmin = false;
  }
  function newCodeStr() {
    const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const part = () => Array.from({ length: 4 }, () => A[crypto.getRandomValues(new Uint32Array(1))[0] % A.length]).join('');
    return `CN-${part()}-${part()}`;
  }
  async function createCode({ name, courses, expires, note, teacherId }) {
    for (let i = 0; i < 5; i++) {
      const row = { code: newCodeStr(), name, courses, expires: expires || null, note: note || '' };
      if (teacherId) row.teacher_id = teacherId;
      const { data, error } = await sb.from('access_codes').insert(row).select().single();
      if (!error) { const c = rowToCode(data); C.codes.unshift(c); return c; }
      if (error.code !== '23505') fail(error, 'createCode'); // 23505 = รหัสซ้ำ → สุ่มใหม่
    }
    throw new Error('สร้างรหัสไม่สำเร็จ ลองอีกครั้ง');
  }
  async function updateCode(code, patch) {
    const { error } = await sb.from('access_codes').update(patch).eq('code', code);
    fail(error, 'updateCode');
    const c = C.codes.find((x) => x.code === code); if (c) { Object.assign(c, patch); if ('teacher_id' in patch) { c.teacherId = patch.teacher_id; delete c.teacher_id; } }
  }
  async function deleteCode(code) {
    const { error } = await sb.from('access_codes').delete().eq('code', code);
    fail(error, 'deleteCode');
    C.codes = C.codes.filter((x) => x.code !== code);
  }
  async function setAdminPw(pw) { const { error } = await sb.auth.updateUser({ password: pw }); fail(error, 'updatePassword'); }

  /** อัปโหลดเนื้อหาจากไฟล์ในเครื่อง (data/*.js) ขึ้นฐานข้อมูล */
  async function uploadContent() {
    if (!LOCAL) throw new Error('ไม่พบเนื้อหาในเครื่อง — ต้องเปิดเว็บจากโฟลเดอร์ต้นฉบับ (ที่มีโฟลเดอร์ data)');
    const examInfo = window.EXAM_INFO || {};
    const catalog = LOCAL.courses.map((c) => {
      const { examInfo: _x, units, ...rest } = c;
      return { ...rest, hasExamInfo: !!(examInfo[c.id] || c.examInfo), units: (units || []).map(({ lesson, ...u }) => ({ ...u, hasLesson: !!lesson })) };
    });
    const rows = LOCAL.courses.map((c) => {
      const banks = {};
      (c.units || []).forEach((u) => u.sets.forEach((s) => s.source.forEach((src) => { if (src.bank) banks[src.bank] = LOCAL.banks[src.bank] || []; })));
      const lessons = {};
      (c.units || []).forEach((u) => { if (u.lesson) lessons[u.id] = u.lesson; });
      return { course_id: c.id, lessons, exam_info: examInfo[c.id] || c.examInfo || null, banks, updated_at: new Date().toISOString() };
    });
    const r1 = await sb.from('catalog').upsert({ id: 'main', data: { courses: catalog, uploaded: new Date().toISOString() }, updated_at: new Date().toISOString() });
    fail(r1.error, 'catalog');
    const r2 = await sb.from('course_content').upsert(rows);
    fail(r2.error, 'course_content');
    const nQ = Object.values(LOCAL.banks).reduce((n, b) => n + b.length, 0);
    return { courses: rows.length, questions: nQ };
  }

  /* ---------- กล่องถามครู ---------- */
  async function askQuestion(code, payload) {
    const row = await rpc('ask_question', { p_code: code, p_payload: payload });
    const q = rowToQ(row); C.myQ.unshift(q); return q;
  }
  async function markAnswersSeen(code) {
    if (!C.myQ.some((q) => q.answer && !q.seen)) return;
    await rpc('mark_answers_seen', { p_code: code });
    C.myQ.forEach((q) => { if (q.answer) q.seen = true; });
  }
  async function answerQuestion(id, answer) {
    const patch = { answer: answer || null, answered_at: answer ? new Date().toISOString() : null, seen: false };
    const { error } = await sb.from('questions').update(patch).eq('id', id);
    fail(error, 'answerQuestion');
    const q = C.adminQ.find((x) => x.id === id); if (q) Object.assign(q, { answer: patch.answer, answeredAt: patch.answered_at, seen: false });
  }
  async function deleteQuestion(id) {
    const { error } = await sb.from('questions').delete().eq('id', id);
    fail(error, 'deleteQuestion');
    C.adminQ = C.adminQ.filter((x) => x.id !== id);
  }

  /* ---------- v2: ดึงข้อสอบทีละชุด (ไม่ส่งทั้งคลังให้เบราว์เซอร์) ---------- */
  const isV2 = () => Object.keys(C.bankIndex).length > 0;
  const bankCount = (bank, tags) => Object.entries(C.bankIndex[bank] || {}).filter(([t]) => !tags || tags.includes(t)).reduce((n, [, v]) => n + v, 0);
  const bankTags = (bank) => Object.keys(C.bankIndex[bank] || {});
  /** sources: [{bank, tags?, n?, part?}] → ใส่ข้อที่ได้ลง window.BANKS (สะสม ไม่ซ้ำ) */
  async function fetchQuestions(courseId, setId, sources) {
    const req = sources.filter((x) => x.bank).map((x) => ({ bank: x.bank, tags: x.tags || null, n: Math.min(60, x.n ?? bankCount(x.bank, x.tags)), part: x.part ?? null })).filter((x) => x.n > 0);
    if (!req.length || !C.rec) return;
    const out = await rpc('get_questions', { p_code: C.rec.code, p_course: courseId, p_set: setId, p_sources: req, p_exclude: [] });
    out.forEach((grp, i) => {
      const b = req[i].bank, cur = window.BANKS[b] || (window.BANKS[b] = []), have = new Set(cur.map((q) => q.id));
      (grp.qs || []).forEach((q) => { if (!have.has(q.id)) { cur.push(q); have.add(q.id); } });
    });
  }
  async function addStaff(email, name) { return rpc('add_staff', { p_email: email, p_name: name }); }
  async function removeStaff(email) { return rpc('remove_staff', { p_email: email }); }
  async function setStaffUntil(userId, date) {
    const { error } = await sb.from('admins').update({ paid_until: date || null }).eq('user_id', userId);
    fail(error, 'setStaffUntil');
    const a = (C.staff || []).find((x) => x.user_id === userId); if (a) a.paid_until = date || null;
  }

  /* ---------- จ่ายเงินแล้วได้รหัสเอง: Edge Function "pay" (ดู docs/payments-setup.md) ----------
     ผู้ซื้อโอนเข้าพร้อมเพย์ของดรีมแล้วส่งสลิป เซิร์ฟเวอร์ตรวจสลิปกับธนาคารแล้วออกรหัส
     หน้าเว็บทำได้แค่ขอเปิดรายการ ส่งสลิป และถามสถานะ ราคาและการออกรหัสตัดสินที่เซิร์ฟเวอร์ทั้งหมด */
  async function payCall(body, token) {
    const r = await fetch(cfg.supabaseUrl.replace(/\/+$/, '') + '/functions/v1/pay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: cfg.supabaseAnonKey, Authorization: 'Bearer ' + (token || cfg.supabaseAnonKey) },
      body: JSON.stringify(body),
    });
    let d = null;
    try { d = await r.json(); } catch (e) { d = null; }
    if (!d || typeof d.ok !== 'boolean') throw new Error('pay ' + r.status);
    return d;
  }
  const payPing = () => payCall({ action: 'ping' });   // เปิดรับสมัครในเว็บอยู่ไหม และราคาที่เซิร์ฟเวอร์จะเก็บ
  const payStart = (o) => payCall({ action: 'create', kind: o.kind, name: o.name, code: o.code, teacher: o.teacher, courses: o.courses });
  const payCheck = (order) => payCall({ action: 'check', order });
  const payVerify = (order, slip) => payCall({ action: 'verify', order, payload: (slip && slip.payload) || '', image: (slip && slip.image) || '', mime: (slip && slip.mime) || '' });
  // เจ้าของเว็บ: ตั้งค่ารับเงิน ออกรหัสให้เอง และดูโควตาตรวจสลิป (ฐานข้อมูลตรวจเองว่าเป็นเจ้าของ)
  async function paySettings() { const { data, error } = await sb.rpc('pay_settings_get'); return error || !data ? { ok: false, reason: 'server' } : data; }
  async function paySettingsSave(o) {
    const { data, error } = await sb.rpc('pay_settings_save', { p_promptpay: String(o.promptpay || ''), p_receiver: String(o.receiver || ''), p_open: !!o.open });
    return error || !data ? { ok: false, reason: 'server' } : data;
  }
  const payApprove = (order) => rpc('pay_admin_approve', { p_order: order });
  async function payQuota() {
    const { data: { session: auth } } = await sb.auth.getSession();
    if (!auth) return { ok: false, reason: 'not_owner' };
    return payCall({ action: 'quota' }, auth.access_token);
  }

  function exportAll() { return JSON.stringify({ codes: C.codes, attempts: C.allAttempts, exported: new Date().toISOString() }, null, 1); }

  window.Store = {
    remote: true,
    _sb: sb, // ให้ js/teacher-tools.js ใช้การเชื่อมต่อเดียวกัน (กลุ่ม การบ้าน ใบงาน)
    canUpload: !!LOCAL,
    prepare, login, adminLogin, logout, uploadContent, setAdminPw, exportAll,
    today, addDays, session, setSession, checkCode,
    codes: () => C.codes,
    findCode: (code) => C.codes.find((c) => c.code.toUpperCase() === String(code).trim().toUpperCase()),
    createCode, updateCode, deleteCode,
    attempts: () => C.allAttempts,
    attemptsFor: (code) => (C.rec && C.rec.code === code ? C.attempts : C.allAttempts.filter((a) => a.code === code)),
    attemptById: (id) => C.attempts.find((a) => a.id === id) || C.allAttempts.find((a) => a.id === id),
    addAttempt,
    askQuestion, markAnswersSeen, answerQuestion, deleteQuestion,
    myQuestions: () => C.myQ,
    adminQuestions: () => C.adminQ,
    questionsReady: () => C.qReady,
    board: () => C.board || null, setBoardProfile, loadCourseAdmin,
    isV2, bankCount, bankTags, fetchQuestions, addStaff, removeStaff, setStaffUntil,
    role: () => C.role,
    staff: () => C.staff,
    invites: () => C.invites,
    usage: () => C.usage,
    payEnabled: PAY_ON, paySim: false, payPing, payStart, payCheck, payVerify, paySettings, paySettingsSave, payApprove, payQuota,
    orders: () => C.orders,
  };
})();
