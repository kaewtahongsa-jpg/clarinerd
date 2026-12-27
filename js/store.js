/* =========================================================
   store.js — เก็บข้อมูล (ต้นแบบ: เก็บในเบราว์เซอร์เครื่องนี้)
   เวอร์ชันจริงจะเปลี่ยนไปใช้ฐานข้อมูลออนไลน์ (Supabase) โดยแก้ไฟล์นี้ไฟล์เดียว
   ========================================================= */
window.Store = (() => {
  const K = { codes: 'cn_codes', attempts: 'cn_attempts', session: 'cn_session', pw: 'cn_admin_pw', questions: 'cn_questions' };
  const DEFAULT_PW = 'clarinerd';

  const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { alert('บันทึกข้อมูลไม่สำเร็จ'); } };

  const today = () => new Date().toISOString().slice(0, 10);
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function newCode() {
    const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const part = () => Array.from({ length: 4 }, () => A[Math.floor(Math.random() * A.length)]).join('');
    const existing = new Set(codes().map((c) => c.code));
    let c;
    do { c = `CN-${part()}-${part()}`; } while (existing.has(c));
    return c;
  }

  function rawCodes() {
    let list = read(K.codes, null);
    if (!list) {
      list = [{ code: 'DEMO-2026', name: 'นักเรียนทดลอง', courses: ['tpat22', 'abrsm', 'uni'], expires: addDays(365), active: true, note: 'รหัสตัวอย่าง', created: today() }];
      write(K.codes, list);
    }
    return list;
  }
  // รหัสที่ซื้อผ่านเว็บมี '*' ใน courses = เข้าได้ทุกคอร์ส รวมคอร์สที่เพิ่มทีหลัง → แตกเป็นรายชื่อคอร์สทั้งหมดตอนอ่าน
  const openAll = (c) => ((c.courses || []).includes('*') ? { ...c, courses: [...new Set([...c.courses.filter((x) => x !== '*'), ...(window.COURSES || []).map((x) => x.id)])] } : c);
  const codes = () => rawCodes().map(openAll);
  const saveCodes = (list) => write(K.codes, list);
  const findCode = (code) => codes().find((c) => c.code.toUpperCase() === String(code).trim().toUpperCase());

  /** ตรวจรหัส → {ok, rec, reason} */
  function checkCode(code) {
    const rec = findCode(code);
    if (!rec) return { ok: false, reason: 'ไม่พบรหัสนี้ กรุณาตรวจสอบอีกครั้ง' };
    if (!rec.active) return { ok: false, reason: 'รหัสนี้ถูกปิดการใช้งาน กรุณาติดต่อครู' };
    if (rec.expires && rec.expires < today()) return { ok: false, reason: `รหัสนี้หมดอายุแล้ว (${rec.expires}) กรุณาติดต่อครูเพื่อต่ออายุ` };
    return { ok: true, rec };
  }

  function createCode({ name, courses, expires, note }) {
    const list = rawCodes();
    const rec = { code: newCode(), name, courses, expires: expires || null, active: true, note: note || '', created: today() };
    list.unshift(rec);
    saveCodes(list);
    return rec;
  }
  function updateCode(code, patch) {
    const list = rawCodes();
    const i = list.findIndex((c) => c.code === code);
    if (i >= 0) { list[i] = { ...list[i], ...patch }; saveCodes(list); }
  }
  function deleteCode(code) { saveCodes(rawCodes().filter((c) => c.code !== code)); }

  const attempts = () => read(K.attempts, []);
  function addAttempt(a) {
    const list = attempts();
    const rec = { id: uid(), date: new Date().toISOString(), ...a };
    list.push(rec);
    write(K.attempts, list);
    return rec;
  }
  const attemptById = (id) => attempts().find((a) => a.id === id);
  const attemptsFor = (code) => attempts().filter((a) => a.code === code);

  /* ---- กระดานอันดับ (คำนวณในเครื่อง ใช้สูตรเดียวกับ supabase/leaderboard.sql) ---- */
  function xpOf(list) {
    const best = {}, days = new Set();
    list.forEach((a) => { const d = new Date(a.date), k = d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); days.add(k); const key = a.courseId + '|' + a.setId + '|' + k; best[key] = Math.max(best[key] || 0, a.score); });
    return Object.values(best).reduce((s, v) => s + v, 0) * 10 + days.size * 20;
  }
  function board() {
    const s = session(); if (!s || s.type !== 'student') return null;
    const wk = new Date(); wk.setHours(0, 0, 0, 0); wk.setDate(wk.getDate() - ((wk.getDay() + 6) % 7));
    const me = findCode(s.code); if (!me) return null;
    const pts = codes().filter((c) => c.active && (c.board !== false || c.code === me.code))
      .map((c) => ({ code: c.code, name: c.nick || c.name.trim().split(' ')[0], xp: xpOf(attemptsFor(c.code).filter((a) => new Date(a.date) >= wk)) }))
      .filter((p) => p.xp > 0).sort((a, b) => b.xp - a.xp);
    pts.forEach((p, i) => { p.rk = i && pts[i - 1].xp === p.xp ? pts[i - 1].rk : i + 1; p.me = p.code === me.code; });
    const m = pts.find((p) => p.me), above = m ? pts.filter((p) => p.xp > m.xp).map((p) => p.xp) : [];
    const resets = new Date(wk); resets.setDate(resets.getDate() + 7);
    return { top: pts.slice(0, 5).map(({ rk, name, xp, me: mine }) => ({ rk, name, xp, me: mine })), me: m ? { rk: m.rk, xp: m.xp, next: above.length ? Math.min(...above) : null } : null,
      players: pts.length, total: xpOf(attemptsFor(me.code)), nick: me.nick || null, board: me.board !== false, resets: resets.toISOString() };
  }
  async function setBoardProfile(nick, show) { const s = session(); updateCode(s.code, { nick: String(nick || '').trim().slice(0, 20), board: !!show }); }

  /* ---- กล่องถามครู ---- */
  const allQuestions = () => read(K.questions, []);
  async function askQuestion(code, payload) {
    const rec = findCode(code); if (!rec) throw new Error('no_access');
    const msg = String(payload.message || '').trim().slice(0, 1000); if (!msg) throw new Error('empty_message');
    const q = { id: uid(), code: rec.code, name: rec.name, courseId: payload.courseId, setId: payload.setId, qId: payload.qId || null, snapshot: payload.snapshot || {}, message: msg, answer: null, answeredAt: null, seen: false, date: new Date().toISOString() };
    const list = allQuestions(); list.push(q); write(K.questions, list); return q;
  }
  const myQuestions = (code) => allQuestions().filter((q) => q.code === code).reverse();
  async function markAnswersSeen(code) { write(K.questions, allQuestions().map((q) => (q.code === code && q.answer ? { ...q, seen: true } : q))); }
  const adminQuestions = () => allQuestions().slice().reverse();
  async function answerQuestion(id, answer) { write(K.questions, allQuestions().map((q) => (q.id === id ? { ...q, answer: answer || null, answeredAt: answer ? new Date().toISOString() : null, seen: false } : q))); }
  async function deleteQuestion(id) { write(K.questions, allQuestions().filter((q) => q.id !== id)); }

  const session = () => read(K.session, null);
  const setSession = (s) => (s ? write(K.session, s) : localStorage.removeItem(K.session));

  const adminPw = () => read(K.pw, DEFAULT_PW);
  const setAdminPw = (pw) => write(K.pw, pw);

  function exportAll() { return JSON.stringify({ codes: codes(), attempts: attempts(), exported: new Date().toISOString() }, null, 1); }
  function importAll(json) {
    const d = JSON.parse(json);
    if (!Array.isArray(d.codes) || !Array.isArray(d.attempts)) throw new Error('ไฟล์ไม่ถูกต้อง');
    write(K.codes, d.codes); write(K.attempts, d.attempts);
  }
  function resetAll() { [K.codes, K.attempts, K.session, K.questions, SIM, SIM_SET].forEach((k) => localStorage.removeItem(k)); }

  /* ---- จำลองการจ่ายเงินแล้วได้รหัสเอง: ใช้ดูหน้าจอและทดสอบขั้นตอนในเครื่องต้นฉบับ (localhost) เท่านั้น ไม่มีเงินจริง ----
     ทำงานแทน supabase/payments.sql และ supabase/functions/pay: เปิดรายการ → ส่งสลิป → ออกรหัส
     กติกาเดียวกัน: สมัครใหม่ = รหัสใหม่ 30 วัน · ต่ออายุ = ต่อจากวันหมดอายุเดิม (ถ้าหมดแล้วนับจากวันนี้) */
  const SIM = 'cn_sim_orders', SIM_SET = 'cn_sim_pay', SIM_DAYS = 30;
  const LOCALHOST = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const payEnabled = LOCALHOST && ((window.CLARINERD_CONFIG || {}).payments === true || /[?&]pay=1/.test(location.search));
  const simPrice = () => Math.round(((window.SITE || {}).price || 239) * 100);   // สตางค์ ตามราคาใน data/site.js
  const simOrders = () => read(SIM, []);
  const simSet = () => ({ promptpay: '0000000000', receiver: 'บัญชีทดสอบ (จำลอง)', open: true, ...read(SIM_SET, {}) });
  const simReady = () => { const s = simSet(); return LOCALHOST && !!(s.open && s.promptpay && s.receiver); };
  const cleanName = (t) => String(t || '').replace(/[<>&"'`\\\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
  async function payPing() { return { ok: true, ready: simReady(), price: simPrice(), days: SIM_DAYS }; }
  async function payStart({ kind, name, code, teacher, courses }) {
    if (!simReady()) return { ok: false, reason: 'not_configured' };
    let nm = cleanName(name), renew = null;
    if (kind === 'renew') {
      const c = rawCodes().find((x) => x.code.toUpperCase() === String(code || '').trim().toUpperCase());
      if (!c) return { ok: false, reason: 'no_code' };
      if (!c.active) return { ok: false, reason: 'inactive' };
      if (!c.expires) return { ok: false, reason: 'no_expiry' };
      nm = c.name; renew = c.code;
    } else if (!nm) return { ok: false, reason: 'name' };
    const s = simSet();
    const o = { id: crypto.randomUUID(), kind: kind === 'renew' ? 'renew' : 'new', status: 'pending', name: nm, renew_code: renew, teacher: cleanName(teacher),
      courses: (courses || []).filter((x) => /^[a-z0-9_-]{1,24}$/.test(x)), amount: simPrice(), days: SIM_DAYS, code: null, expires: null, method: 'slip', tries: 0,
      slip_ref: null, slip_amount: null, slip_at: null, slip_bank: null, slip_sender: null, slip_retry_at: null, created_at: new Date().toISOString(), paid_at: null };
    write(SIM, [o, ...simOrders()]);
    return { ok: true, order: o.id, kind: o.kind, name: o.name, amount: o.amount, days: o.days, promptpay: s.promptpay, receiver: s.receiver };
  }
  /** ออกรหัสใหม่หรือต่ออายุรหัสเดิม (แทนฟังก์ชัน _pay_grant ในฐานข้อมูล) */
  function simGrant(list, o, more) {
    const all = [...new Set(['*', ...o.courses])], cs = rawCodes(), td = today();
    const plus = (from) => { const d = new Date(from + 'T12:00:00'); d.setDate(d.getDate() + o.days); return d.toISOString().slice(0, 10); };
    let c = o.kind === 'renew' ? cs.find((x) => x.code === o.renew_code) : null;
    if (c) { c.expires = c.expires ? plus(c.expires > td ? c.expires : td) : null; c.courses = [...new Set([...c.courses, ...all])]; }
    else { c = { code: newCode(), name: o.name, courses: all, expires: plus(td), active: true, note: 'จ่ายผ่านเว็บ (จำลอง)' + (o.teacher ? ' · ครู: ' + o.teacher : ''), created: td }; cs.unshift(c); }
    saveCodes(cs);
    Object.assign(o, { status: 'paid', code: c.code, expires: c.expires, name: c.name, paid_at: new Date().toISOString(), slip_retry_at: null }, more || {});
    write(SIM, list);
    return { ok: true, status: 'paid', kind: o.kind, name: o.name, code: o.code, expires: o.expires };
  }
  const simSlip = (o) => ({ slip_ref: 'SIM' + Date.now().toString(36).toUpperCase(), slip_amount: o.amount / 100, slip_at: new Date().toISOString(), slip_bank: '004', slip_sender: 'นาย ทดสอบ จ' });
  async function payCheck(order) {
    const list = simOrders(), o = list.find((x) => x.id === order);
    if (!o) return { ok: true, status: 'none' };
    if (o.status === 'paid') return { ok: true, status: 'paid', kind: o.kind, name: o.name, code: o.code, expires: o.expires };
    if (o.slip_retry_at && Date.parse(o.slip_retry_at) <= Date.now()) return simGrant(list, o, simSlip(o));   // ธนาคารพร้อมแล้ว: ตรวจสลิปที่รออยู่ให้เอง
    const s = simSet();
    return { ok: true, status: 'pending', kind: o.kind, name: o.name, amount: o.amount, days: o.days, renew_code: o.renew_code || null, promptpay: s.promptpay, receiver: s.receiver, open: simReady(),
      wait: o.slip_retry_at ? Math.max(0, Math.ceil((Date.parse(o.slip_retry_at) - Date.now()) / 1000)) : null, last: null };
  }
  /** ส่งสลิป: หน้าจำลองเลือกผลที่อยากเห็นได้ (slip.sim) · อัปโหลดรูปจริงในโหมดจำลอง = ถือว่าสลิปถูกต้อง */
  async function payVerify(order, slip) {
    const list = simOrders(), o = list.find((x) => x.id === order);
    if (!o) return { ok: false, reason: 'no_order' };
    if (o.status === 'paid') return { ok: true, status: 'paid', kind: o.kind, name: o.name, code: o.code, expires: o.expires };
    if (o.tries >= 12) return { ok: false, reason: 'too_many' };
    o.tries++; write(SIM, list);
    const how = (slip && slip.sim) || 'ok';
    if (how === 'ok') return simGrant(list, o, simSlip(o));
    if (how === 'amount') return { ok: false, reason: 'amount', need: o.amount, got: Math.max(100, o.amount - 20000) };
    if (how === 'slip_old') return { ok: false, reason: 'slip_old', hours: 72 };
    if (how === 'slip_delay') { o.slip_retry_at = new Date(Date.now() + 15000).toISOString(); write(SIM, list); return { ok: false, reason: 'slip_delay', minutes: 0.25, bank: 'กสิกรไทย', auto: true }; }
    return { ok: false, reason: how };
  }
  async function paySettings() { return { ok: true, ...simSet() }; }
  async function paySettingsSave(v) {
    const pp = String(v.promptpay || '').replace(/[\s-]/g, ''), rc = cleanName(v.receiver);
    if (pp && !(/^0\d{9}$/.test(pp) || /^\d{13}$/.test(pp))) return { ok: false, reason: 'bad_promptpay' };
    if (v.open && (!pp || !rc)) return { ok: false, reason: 'need_promptpay' };
    write(SIM_SET, { promptpay: pp, receiver: rc, open: !!v.open });
    return { ok: true, promptpay: pp, receiver: rc, open: !!v.open };
  }
  async function payApprove(order) {
    const list = simOrders(), o = list.find((x) => x.id === order);
    if (!o) return { ok: false, reason: 'no_order' };
    if (o.status === 'paid') return { ok: true, already: true, kind: o.kind, code: o.code, name: o.name, expires: o.expires };
    return simGrant(list, o, { method: 'manual' });
  }
  async function payQuota() { return { ok: true, quota: Math.max(0, 100 - simOrders().filter((o) => o.slip_ref).length), over: 0 }; }

  /* ---- ส่วนที่ทำให้ใช้แทนกันได้กับ store-remote.js (เวอร์ชันออนไลน์) ---- */
  const remote = false, canUpload = false;
  async function prepare() {}
  async function login(code) { const r = checkCode(code); if (r.ok) setSession({ type: 'student', code: r.rec.code }); return r; }
  async function adminLogin(email, pw) { if (pw !== adminPw()) return { ok: false, reason: 'รหัสผ่านไม่ถูกต้อง' }; setSession({ type: 'admin' }); return { ok: true }; }
  async function logout() { setSession(null); }

  async function loadCourseAdmin() { return true; }
  return { loadCourseAdmin, board, setBoardProfile, remote, canUpload, prepare, login, adminLogin, logout, today, addDays, codes, findCode, checkCode, createCode, updateCode, deleteCode, attempts, addAttempt, attemptById, attemptsFor, session, setSession, adminPw, setAdminPw, exportAll, importAll, resetAll, askQuestion, myQuestions, markAnswersSeen, adminQuestions, answerQuestion, deleteQuestion,
    payEnabled, paySim: true, payPing, payStart, payCheck, payVerify, paySettings, paySettingsSave, payApprove, payQuota, orders: simOrders };
})();
