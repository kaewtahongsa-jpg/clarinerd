/* =========================================================
   teacher-tools.js — เครื่องมือครู (4 ธ.ค. 2569)
   • กลุ่มนักเรียน: ครูตั้งกลุ่ม ได้รหัสกลุ่ม 6 ตัว นักเรียนใส่รหัสกลุ่มเองที่หน้าห้องเรียน ครูดูผลทีละกลุ่ม
   • การบ้านที่ระบบจำ: สั่งทั้งกลุ่ม มีวันกำหนดส่ง นับเฉพาะรอบที่ได้คะแนนถึงเกณฑ์ที่ครูตั้ง
   • ใบงานและแบบทดสอบ: เลือกหลายหัวข้อในคอร์สเดียว เลือกจำนวนข้อ บันทึกไว้พิมพ์ ฉายหน้าห้อง หรือสั่งเป็นการบ้านออนไลน์
   • สมัครบัญชีครูฟรี (ใช้ได้ครั้งละ 14 วัน) จากหน้า “สำหรับครู” (ฟอร์มขึ้นเองเมื่อเปิดการสมัครใน Supabase แล้วเท่านั้น)
   ใช้ตัวช่วยจาก app.js ผ่าน window.CN · ลงทะเบียนหน้าไว้ที่ window.CN_PAGES · จุดเสียบในหน้าเดิมอยู่ที่ window.CN_HOOKS
   ข้อมูล: โหมดออฟไลน์เก็บใน localStorage ของเครื่องนี้ · โหมดออนไลน์เก็บใน Supabase (ตารางจาก supabase/teacher-tools.sql)
   ========================================================= */
(() => {
  const PAGES = (window.CN_PAGES = window.CN_PAGES || {});
  const HOOKS = (window.CN_HOOKS = window.CN_HOOKS || {});
  const cfg = window.CLARINERD_CONFIG || {};
  const LOCALHOST = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const remote = () => !!(window.Store && window.Store.remote);
  const sb = () => window.Store && window.Store._sb;
  const X = () => window.CN; // ตัวช่วยจาก app.js (พร้อมใช้หลัง app.js โหลดแล้ว)
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pct = (s, t) => (t ? Math.round((s / t) * 100) : 0);
  const cls = (p) => (p >= 80 ? 'good' : p >= 50 ? 'mid' : 'low');
  const dayKey = (d) => { d = new Date(d); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const todayKey = () => dayKey(new Date());
  const addDaysKey = (n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return dayKey(d); };
  const thDate = (key) => (key ? new Date(key + 'T12:00:00').toLocaleDateString('th-TH', { weekday: 'short', day: 'numeric', month: 'short' }) : '—');
  const thDay = (iso) => (iso ? new Date(iso).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }) : '—');
  const daysLeft = (key) => Math.round((new Date(key + 'T12:00:00') - new Date(todayKey() + 'T12:00:00')) / 864e5);
  const endOfDay = (key) => new Date(key + 'T23:59:59').getTime();
  const ms = (iso) => Date.parse(iso) || 0;
  const courseOf = (id) => (window.COURSES || []).find((c) => c.id === id);
  const courseShort = (id) => { const c = courseOf(id); return c ? c.short || c.title : id; };
  const setsOf = (c) => (c ? c.units.flatMap((u) => u.sets) : []);
  const openCourses = () => (window.COURSES || []).filter((c) => !c.comingSoon && setsOf(c).length);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uuid = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID()
    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (ch) => { const r = crypto.getRandomValues(new Uint8Array(1))[0] & 15; return (ch === 'x' ? r : (r & 3) | 8).toString(16); }));
  const JOIN_CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // ไม่มี O 0 I 1 ที่อ่านสับสน
  const newJoin = () => Array.from({ length: 6 }, () => JOIN_CH[Math.floor(Math.random() * JOIN_CH.length)]).join('');
  const normJoin = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const isOwner = () => !window.Store.role || window.Store.role() === 'owner';

  /* =========================================================
     ข้อมูล: ออฟไลน์ (localStorage) และออนไลน์ (Supabase) ใช้ชื่อฟังก์ชันเดียวกัน
     ========================================================= */
  const K = { groups: 'cn_tt_groups', members: 'cn_tt_members', assign: 'cn_tt_assign', sheets: 'cn_tt_sheets' };
  const LS = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { throw new Error('เก็บข้อมูลในเครื่องนี้ไม่ได้ (พื้นที่เต็มหรือเปิดหน้าต่างส่วนตัว)'); } },
  };
  const NEED_SQL = 'need_sql';
  const missing = (error) => /PGRST20[25]|42P01|42883|schema cache|does not exist/.test((error.code || '') + ' ' + (error.message || ''));
  function chk(error) {
    if (!error) return;
    if (missing(error)) throw new Error(NEED_SQL);
    throw new Error(error.message || 'เชื่อมต่อไม่สำเร็จ');
  }
  async function uid() { const { data } = await sb().auth.getSession(); return data && data.session ? data.session.user.id : null; }

  const gRow = (r) => ({ id: r.id, name: r.name, join: r.join_code, archived: !!r.archived, created: r.created_at });
  const mRow = (r) => ({ group: r.group_id, code: r.code, joined: r.joined_at });
  const aRow = (r) => ({ id: r.id, group: r.group_id, course: r.course_id, set: r.set_id, title: r.set_title, sheet: r.sheet_id || null, mode: r.mode || 'practice', pass: r.pass_pct ?? 80, due: r.due || null, time: r.time_min || null, note: r.note || '', created: r.created_at, archived: !!r.archived, groupName: r.group_name || '', teacher: r.teacher_name || '' });
  const sRow = (r) => ({ id: r.id, title: r.title, course: r.course_id, sets: r.sets || [], items: r.items || null, n: r.n ?? (r.items || []).length, created: r.created_at });
  const SHEET_COLS = 'id,title,course_id,sets,n,created_at';

  const TT = {
    /* ---------- ครู: กลุ่ม ---------- */
    async groups() {
      if (!remote()) return LS.get(K.groups);
      const { data, error } = await sb().from('groups').select('*').eq('teacher_id', await uid()).order('created_at'); chk(error);
      return data.map(gRow);
    },
    async members(groupIds) {
      if (!remote()) return LS.get(K.members).filter((m) => groupIds.includes(m.group));
      if (!groupIds.length) return [];
      const { data, error } = await sb().from('group_members').select('*').in('group_id', groupIds); chk(error);
      return data.map(mRow);
    },
    async createGroup(name) {
      for (let i = 0; i < 6; i++) {
        const join = newJoin();
        if (!remote()) {
          const all = LS.get(K.groups); if (all.some((g) => g.join === join)) continue;
          const g = { id: uuid(), name, join, archived: false, created: new Date().toISOString() };
          all.push(g); LS.set(K.groups, all); return g;
        }
        const { data, error } = await sb().from('groups').insert({ name, join_code: join }).select().single();
        if (error && error.code === '23505') continue; // รหัสกลุ่มซ้ำกับกลุ่มอื่น สุ่มใหม่
        chk(error); return gRow(data);
      }
      throw new Error('สร้างรหัสกลุ่มไม่สำเร็จ ลองใหม่อีกครั้ง');
    },
    async updateGroup(id, patch) { // { name?, archived? }
      if (!remote()) { const all = LS.get(K.groups), g = all.find((x) => x.id === id); if (g) Object.assign(g, patch); LS.set(K.groups, all); return; }
      const { error } = await sb().from('groups').update(patch).eq('id', id); chk(error);
    },
    async deleteGroup(id) {
      if (!remote()) {
        LS.set(K.groups, LS.get(K.groups).filter((g) => g.id !== id));
        LS.set(K.members, LS.get(K.members).filter((m) => m.group !== id));
        LS.set(K.assign, LS.get(K.assign).filter((a) => a.group !== id));
        return;
      }
      const { error } = await sb().from('groups').delete().eq('id', id); chk(error); // สมาชิกและการบ้านของกลุ่มถูกลบตาม (on delete cascade)
    },
    async addMembers(groupId, codes) {
      if (!remote()) {
        const all = LS.get(K.members);
        codes.forEach((code) => { if (!all.some((m) => m.group === groupId && m.code === code)) all.push({ group: groupId, code, joined: new Date().toISOString() }); });
        LS.set(K.members, all); return;
      }
      const { error } = await sb().from('group_members').upsert(codes.map((code) => ({ group_id: groupId, code })), { onConflict: 'group_id,code', ignoreDuplicates: true }); chk(error);
    },
    async removeMember(groupId, code) {
      if (!remote()) { LS.set(K.members, LS.get(K.members).filter((m) => !(m.group === groupId && m.code === code))); return; }
      const { error } = await sb().from('group_members').delete().eq('group_id', groupId).eq('code', code); chk(error);
    },

    /* ---------- ครู: การบ้าน ---------- */
    async assignments() {
      if (!remote()) return LS.get(K.assign);
      const { data, error } = await sb().from('assignments').select('*').eq('teacher_id', await uid()).order('created_at', { ascending: false }); chk(error);
      return data.map(aRow);
    },
    async createAssignment(a) { // { id, group, course, set, title, sheet, mode, pass, due, note }
      if (!remote()) { const all = LS.get(K.assign), x = { ...a, archived: false, created: new Date().toISOString() }; all.unshift(x); LS.set(K.assign, all); return x; }
      const { data, error } = await sb().from('assignments').insert({ id: a.id, group_id: a.group, course_id: a.course, set_id: a.set, set_title: a.title, sheet_id: a.sheet || null, mode: a.mode, pass_pct: a.pass, due: a.due, note: a.note || '', time_min: a.time || null }).select().single(); chk(error);
      return aRow(data);
    },
    async updateAssignment(id, patch) { // { due?, pass?, note?, archived? }
      if (!remote()) { const all = LS.get(K.assign), a = all.find((x) => x.id === id); if (a) Object.assign(a, patch); LS.set(K.assign, all); return; }
      const row = {};
      if ('due' in patch) row.due = patch.due;
      if ('pass' in patch) row.pass_pct = patch.pass;
      if ('note' in patch) row.note = patch.note;
      if ('archived' in patch) row.archived = patch.archived;
      const { error } = await sb().from('assignments').update(row).eq('id', id); chk(error);
    },
    async deleteAssignment(id) {
      if (!remote()) { LS.set(K.assign, LS.get(K.assign).filter((a) => a.id !== id)); return; }
      const { error } = await sb().from('assignments').delete().eq('id', id); chk(error);
    },

    /* ---------- ครู: ใบงานที่บันทึกไว้ (เก็บโจทย์จริงทั้งชุด เพราะตัวสร้างโจทย์สุ่มใหม่ทุกครั้ง) ---------- */
    async sheets() {
      if (!remote()) return LS.get(K.sheets).map((s) => ({ ...s, n: s.items.length }));
      const { data, error } = await sb().from('worksheets').select(SHEET_COLS).eq('teacher_id', await uid()).order('created_at', { ascending: false }); chk(error);
      return data.map(sRow);
    },
    async sheet(id) {
      if (!remote()) return LS.get(K.sheets).find((s) => s.id === id) || null;
      const { data, error } = await sb().from('worksheets').select('*').eq('id', id).maybeSingle(); chk(error);
      return data ? sRow(data) : null;
    },
    async createSheet(s) { // { title, course, sets, items }
      if (!remote()) { const all = LS.get(K.sheets), x = { id: uuid(), ...s, created: new Date().toISOString() }; all.unshift(x); LS.set(K.sheets, all); return { ...x, n: x.items.length }; }
      const { data, error } = await sb().from('worksheets').insert({ title: s.title, course_id: s.course, sets: s.sets, items: s.items }).select(SHEET_COLS).single(); chk(error);
      return sRow(data);
    },
    async deleteSheet(id) {
      if (!remote()) { LS.set(K.sheets, LS.get(K.sheets).filter((s) => s.id !== id)); return; }
      const { error } = await sb().from('worksheets').delete().eq('id', id); chk(error);
    },

    /* ---------- ครู: คะแนนของนักเรียนในกลุ่ม (ออนไลน์ดึงตรง ไม่พึ่งรายการที่โหลดไว้ซึ่งจำกัดจำนวน) ---------- */
    async attemptsOf(codes, sinceISO, withItems) { // withItems = เอาคำตอบรายข้อมาด้วย (ใช้หาหัวข้อที่อ่อน)
      if (!codes.length) return [];
      const since = ms(sinceISO || '2000-01-01');
      if (!remote()) return window.Store.attempts().filter((a) => codes.includes(a.code) && ms(a.date) >= since);
      const { data, error } = await sb().from('attempts').select('id,code,course_id,set_id,set_title,mode,score,total,created_at' + (withItems ? ',items' : ''))
        .in('code', codes).gte('created_at', new Date(since).toISOString()).order('created_at').limit(10000); chk(error);
      return data.map((r) => ({ id: r.id, code: r.code, courseId: r.course_id, setId: r.set_id, setTitle: r.set_title, mode: r.mode, score: r.score, total: r.total, date: r.created_at, items: r.items || [] }));
    },
    async account() {
      if (!remote()) return { role: 'owner', name: '', paidUntil: null };
      const { data, error } = await sb().rpc('my_account');
      if (error || !data) return { role: window.Store.role ? window.Store.role() : 'owner', name: '', paidUntil: null };
      return { role: data.role, name: data.name || '', paidUntil: data.paid_until || null };
    },

    /* ---------- นักเรียน (ออนไลน์เรียกฟังก์ชันในฐานข้อมูลด้วยรหัสของตัวเอง) ---------- */
    async joinGroup(code, join) {
      const j = normJoin(join);
      if (j.length !== 6) return { ok: false, reason: 'รหัสกลุ่มมี 6 ตัว ตรวจกับครูอีกครั้ง' };
      if (!remote()) {
        const g = LS.get(K.groups).find((x) => x.join === j && !x.archived);
        if (!g) return { ok: false, reason: 'ไม่พบกลุ่มนี้ ตรวจรหัสกลุ่มกับครูอีกครั้ง' };
        await TT.addMembers(g.id, [code]); return { ok: true, group: { id: g.id, name: g.name } };
      }
      const { data, error } = await sb().rpc('join_group', { p_code: code, p_join: j });
      if (error) return { ok: false, reason: missing(error) ? 'ระบบกลุ่มยังไม่เปิดใช้ ลองใหม่ภายหลัง' : 'เชื่อมต่อไม่สำเร็จ ลองใหม่อีกครั้ง' };
      return data && data.ok ? { ok: true, group: data.group } : { ok: false, reason: 'ไม่พบกลุ่มนี้ ตรวจรหัสกลุ่มกับครูอีกครั้ง' };
    },
    async leaveGroup(code, groupId) {
      if (!remote()) return TT.removeMember(groupId, code);
      const { error } = await sb().rpc('leave_group', { p_code: code, p_group: groupId }); chk(error);
    },
    async myGroups(code) { // null = ระบบกลุ่มยังไม่เปิด (ซ่อนกล่อง)
      if (!remote()) {
        const mine = LS.get(K.members).filter((m) => m.code === code).map((m) => m.group);
        return LS.get(K.groups).filter((g) => mine.includes(g.id) && !g.archived).map((g) => ({ id: g.id, name: g.name, teacher: '' }));
      }
      const { data, error } = await sb().rpc('my_groups', { p_code: code });
      return error ? null : data || [];
    },
    async myAssignments(code, groups) {
      if (!remote()) {
        const ids = groups.map((g) => g.id);
        return LS.get(K.assign).filter((a) => ids.includes(a.group) && !a.archived).map((a) => ({ ...a, groupName: (groups.find((g) => g.id === a.group) || {}).name || '' }));
      }
      const { data, error } = await sb().rpc('my_assignments', { p_code: code });
      return error ? [] : (data || []).map(aRow);
    },
    async assignmentSheet(code, id) { // { title, course, mode, items } หรือ null
      if (!remote()) {
        const a = LS.get(K.assign).find((x) => x.id === id), s = a && a.sheet && LS.get(K.sheets).find((x) => x.id === a.sheet);
        const inGroup = a && LS.get(K.members).some((m) => m.group === a.group && m.code === code);
        return s && inGroup ? { title: a.title, course: a.course, mode: a.mode, time: a.time || null, items: s.items } : null;
      }
      const { data, error } = await sb().rpc('assignment_sheet', { p_code: code, p_id: id });
      return error || !data ? null : { title: data.title, course: data.course_id, mode: data.mode, time: data.time_min || null, items: data.items || [] };
    },

    /* ---------- สมัครครูทดลองใช้ ---------- */
    async signupEnabled() { // true = เปิดสมัครใน Supabase แล้ว · 'test' = ทดสอบหน้าฟอร์มในเครื่อง (?signup=1)
      if (!remote()) return LOCALHOST && /[?&]signup=1/.test(location.search) ? 'test' : false;
      try {
        const r = await fetch(cfg.supabaseUrl + '/auth/v1/settings', { headers: { apikey: cfg.supabaseAnonKey } });
        const s = await r.json();
        return !!(s && s.disable_signup === false && s.external && s.external.email);
      } catch (e) { return false; }
    },
    async signUp(name, email, pw) {
      if (!remote()) return { ok: true, test: true };
      const { data, error } = await sb().auth.signUp({ email, password: pw, options: { data: { name }, emailRedirectTo: X().siteURL() } });
      if (error) {
        const m = (error.code || '') + ' ' + (error.message || '');
        if (/already (been )?registered|already exists|user_already_exists/i.test(m)) return { ok: false, reason: 'อีเมลนี้มีบัญชีครูแล้ว กด “เข้าสู่ระบบครู” ได้เลย' };
        if (/signups? not allowed|signup_disabled|disabled/i.test(m)) return { ok: false, reason: 'ตอนนี้ยังเปิดสมัครเองไม่ได้ ทัก LINE k.kaewta19 เพื่อขอบัญชีทดลอง' };
        // ระบบอีเมลในตัวของ Supabase ส่งได้เฉพาะสมาชิกทีม ถ้ายังเปิด Confirm email ไว้ครูทั่วไปจะสมัครไม่ผ่าน
        if (/not.?authori[sz]ed|email_address_not_authorized|over_email_send_rate_limit|sending/i.test(m)) return { ok: false, reason: 'ระบบยังส่งอีเมลยืนยันไม่ได้ ทัก LINE k.kaewta19 เพื่อขอบัญชีทดลองแทน' };
        if (/password/i.test(m)) return { ok: false, reason: 'รหัสผ่านต้องยาวอย่างน้อย 8 ตัว และไม่ง่ายเกินไป' };
        if (/rate|too many|security purposes/i.test(m)) return { ok: false, reason: 'สมัครจากเครื่องนี้หลายครั้งเกินไป รอสักครู่แล้วลองใหม่' };
        if (/email/i.test(m)) return { ok: false, reason: 'อีเมลไม่ถูกต้อง ตรวจอีกครั้ง' };
        return { ok: false, reason: 'สมัครไม่สำเร็จ: ' + (error.message || m) };
      }
      // อีเมลซ้ำที่ยังไม่ยืนยัน Supabase จะไม่ส่ง error แต่ identities ว่าง
      if (data && data.user && Array.isArray(data.user.identities) && !data.user.identities.length) return { ok: false, reason: 'อีเมลนี้มีบัญชีครูแล้ว กด “เข้าสู่ระบบครู” ได้เลย' };
      if (data && data.session) {
        const r = await window.Store.adminLogin(email, pw);
        return r.ok ? { ok: true, in: true } : { ok: false, reason: r.reason };
      }
      return { ok: true, confirm: true };
    },
  };
  window.TT = TT; // ไว้ตรวจในหน้าต่างพัฒนา

  /* ---------- ฐานข้อมูลพร้อมหรือยัง ----------
     ออนไลน์และยังไม่ได้รัน supabase/teacher-tools.sql → ซ่อนแท็บกลุ่ม ปุ่มใบงาน ข่าว และฟอร์มสมัครครู
     ส่วนแท็บ “การบ้าน” กลับไปใช้หน้าการบ้านเดิมของ app.js (หน้าใหม่ลงทะเบียนแบบ getter: ยังไม่พร้อม = ไม่มีหน้า)
     จำผลไว้ในเครื่อง (cn_tt_ready) เพื่อให้แท็บขึ้นถูกตั้งแต่หน้าแรก ตรวจซ้ำทุกครั้งที่เปิดเว็บ */
  const READY_KEY = 'cn_tt_ready';
  let READY = !remote() ? true : (() => { try { return localStorage.getItem(READY_KEY) === '1' ? true : null; } catch (e) { return null; } })();
  const ttOn = () => !remote() || READY === true;
  const READY_P = !remote() ? Promise.resolve(true) : (async () => {
    let v = null;
    try { const { error } = await sb().from('groups').select('id').limit(1); v = !error ? true : missing(error) ? false : null; } catch (e) { v = null; }
    if (v !== null && v !== READY) {
      READY = v;
      try { localStorage.setItem(READY_KEY, v ? '1' : '0'); } catch (e) {}
      syncNews();
      if (window.CN && /^#\/(admin|teachers)/.test(location.hash)) X().go(location.hash); // วาดหน้าใหม่ให้แท็บและข้อความตรงกับฐานข้อมูล
    }
    return READY === true;
  })();
  const ttPage = (name, fn) => Object.defineProperty(PAGES, name, { get: () => (ttOn() ? fn : undefined), enumerable: true, configurable: true });

  /* ข่าวของเครื่องมือครู ขึ้นเมื่อใช้ได้จริงเท่านั้น */
  const TT_NEWS_WEEK = '30 พ.ย. – 6 ธ.ค. 2569';
  const TT_NEWS = [
    ['ครู', 'เครื่องมือครูชุดใหม่: ตั้งกลุ่มนักเรียนแล้วได้รหัสกลุ่ม 6 ตัว นักเรียนใส่รหัสกลุ่มเองที่หน้าห้องเรียน ครูดูผลทีละกลุ่ม · การบ้านที่ระบบจำได้ สั่งทั้งกลุ่ม มีวันกำหนดส่งและคะแนนที่ต้องได้ ระบบนับให้ว่าใครผ่าน ใครส่งช้า ใครยังไม่ทำ · ใบงานและแบบทดสอบเลือกหลายหัวข้อและจำนวนข้อได้ บันทึกไว้พิมพ์ ฉายหน้าห้อง หรือสั่งเป็นการบ้านออนไลน์'],
    ['ครู', 'บัญชีครูใช้ฟรี ใช้ได้ครั้งละ 14 วัน'],
  ];
  function syncNews() {
    const w = (window.NEWS || []).find((x) => x.w === TT_NEWS_WEEK); if (!w) return;
    w.items = w.items.filter((x) => !TT_NEWS.some((n) => n[1] === x[1]));
    if (ttOn()) w.items.unshift(...TT_NEWS);
  }
  syncNews();

  /** สถานะการบ้านของนักเรียน 1 คน: นับเฉพาะรอบที่ทำหลังสั่งงาน และได้คะแนนถึงเกณฑ์ */
  function hwStatus(a, list) {
    const from = ms(a.created), dueEnd = a.due ? endOfDay(a.due) : Infinity;
    const mine = list.filter((x) => x.courseId === a.course && x.setId === a.set && ms(x.date) >= from);
    const best = mine.length ? Math.max(...mine.map((x) => pct(x.score, x.total))) : null;
    const onTime = mine.some((x) => pct(x.score, x.total) >= a.pass && ms(x.date) <= dueEnd);
    const late = !onTime && mine.some((x) => pct(x.score, x.total) >= a.pass);
    return { n: mine.length, best, passed: onTime || late, onTime, late, last: mine.length ? mine[mine.length - 1].date : null };
  }
  const rankOf = (s) => (s.passed ? (s.late ? 2 : 3) : s.n ? 1 : 0); // คนที่ต้องตามมาก่อน
  const statusPill = (s, pass) => (s.passed ? (s.late ? '<span class="score-pill mid">ผ่าน (ส่งช้า)</span>' : '<span class="score-pill good">ผ่าน</span>')
    : s.n ? `<span class="score-pill low">ยังไม่ถึง ${pass}%</span>` : '<span class="tag warn">ยังไม่ทำ</span>');

  /* =========================================================
     โครงหน้าฝั่งครู
     ========================================================= */
  const SETUP = () => `<section class="card"><h2>ส่วนนี้ยังไม่เปิดใช้</h2><p class="muted">ฐานข้อมูลยังไม่มีตารางกลุ่ม การบ้าน และใบงาน${isOwner() ? ' ต้องรันไฟล์ <code>supabase/teacher-tools.sql</code> ใน Supabase ก่อน ขั้นตอนอยู่ใน <code>docs/teacher-system-setup.md</code>' : ' แจ้งครูดรีมทาง LINE k.kaewta19'}</p></section>`;
  const sqlMsg = (x, what) => (x.message === NEED_SQL ? `ฐานข้อมูลยังไม่มีตาราง${what} ต้องรัน supabase/teacher-tools.sql ก่อน` : x.message);
  function view(active, html) { X().$app.innerHTML = `${X().adminNav(active)}<main class="tt">${html}</main>`; }
  /** โหลดข้อมูลแล้ววาดหน้า · ถ้าผู้ใช้เปลี่ยนหน้าไประหว่างโหลด จะไม่วาดทับหน้าใหม่ */
  async function guard(active, fn) {
    const h = location.hash, alive = () => location.hash === h;
    const slow = setTimeout(() => { if (alive()) view(active, '<div class="loading"><span></span>กำลังโหลด…</div>'); }, 250);
    try { await fn(alive); }
    catch (e) {
      if (alive()) view(active, e.message === NEED_SQL ? SETUP() : `<section class="card"><h2>เปิดหน้านี้ไม่สำเร็จ</h2><p class="muted">${esc(e.message)}</p><button class="btn primary" onclick="location.reload()">ลองใหม่</button></section>`);
    } finally { clearTimeout(slow); }
  }
  let ACC = { at: 0, p: null };
  const account = () => { if (!ACC.p || Date.now() - ACC.at > 60000) ACC = { at: Date.now(), p: TT.account().catch(() => null) }; return ACC.p; };
  async function trialBanner() {
    if (!remote()) return '';
    const a = await account();
    if (!a || a.role !== 'teacher' || !a.paidUntil) return '';
    const left = Math.max(0, daysLeft(a.paidUntil));
    return `<section class="trial tt-trial"><div><b>บัญชีครูใช้ได้ถึง ${thDate(a.paidUntil)}</b> · เหลือ ${left} วัน${left <= 7 ? ` · ทัก LINE ครูดรีม <a href="${X().LINE}" target="_blank" rel="noopener">k.kaewta19</a>` : ''}</div></section>`;
  }
  const thDateLong = (key) => new Date(key + 'T12:00:00').toLocaleDateString('th-TH', { weekday: 'long', day: 'numeric', month: 'long' });
  async function inviteText(g) {
    const a = await account(), site = X().siteURL();
    const join = window.Store.payEnabled ? `สมัครได้ที่ ${site}#/buy ได้รหัสทันที` : `สมัครสมาชิกเดือนละ ${(window.SITE || {}).price || 39} บาท ทาง LINE k.kaewta19`;
    return `${a && a.name ? a.name : 'ครู'}ชวนเข้ากลุ่ม “${g.name}” ในเว็บ Clarinerd\n1) เข้า ${site} แล้วใส่รหัสเข้าเรียนของตัวเอง\n2) ที่หน้าห้องเรียนของฉัน กด “มีรหัสกลุ่มจากครู” แล้วใส่รหัสกลุ่ม ${g.join}\nยังไม่มีรหัสเข้าเรียน? ${join}`;
  }

  /* =========================================================
     หน้า “กลุ่ม”  #/admin/groups  และ  #/admin/groups/<id>
     ========================================================= */
  const STEPS = `<section class="card tt-steps"><h2>เริ่มใช้ใน 3 ขั้น</h2><ol>
    <li><b>ตั้งกลุ่ม</b> ตั้งชื่อตามห้องหรือรอบสอน ระบบให้รหัสกลุ่ม 6 ตัว</li>
    <li><b>ส่งรหัสกลุ่มให้นักเรียน</b> นักเรียนเข้าเว็บด้วยรหัสของตัวเอง แล้วใส่รหัสกลุ่มที่หน้าห้องเรียน</li>
    <li><b>สั่งการบ้าน</b> เลือกชุดฝึกหรือใบงาน ตั้งวันส่งและคะแนนที่ต้องได้ ระบบนับให้ว่าใครผ่านแล้ว</li></ol></section>`;
  const groupsRoute = () => { const id = location.hash.split('/')[3]; return id ? groupPage(decodeURIComponent(id)) : groupsPage(); };
  ttPage('admin/groups', groupsRoute);

  function groupsPage() {
    return guard('groups', async (alive) => {
      const [gs, as, banner] = await Promise.all([TT.groups(), TT.assignments(), trialBanner()]);
      const mem = await TT.members(gs.map((g) => g.id));
      if (!alive()) return;
      const card = (g) => `<a class="card tt-group${g.archived ? ' off' : ''}" href="#/admin/groups/${g.id}"><div><h3>${esc(g.name)}</h3>
        <p class="small muted">นักเรียน ${mem.filter((m) => m.group === g.id).length} คน · การบ้าน ${as.filter((a) => a.group === g.id && !a.archived).length} งาน</p></div>
        <div class="tt-code"><span>รหัสกลุ่ม</span><b>${esc(g.join)}</b></div></a>`;
      const live = gs.filter((g) => !g.archived), old = gs.filter((g) => g.archived);
      view('groups', `${banner}
        <div class="page-head"><h1>กลุ่มนักเรียน</h1><p class="muted">ตั้งกลุ่มตามห้องเรียนหรือรอบสอน ส่งรหัสกลุ่มให้นักเรียนใส่เอง แล้วสั่งการบ้านและดูผลทีละกลุ่ม</p></div>
        ${live.length ? '' : STEPS}
        <form class="card row tt-new" id="ttNewG"><input id="ttGName" maxlength="60" required placeholder="ชื่อกลุ่มใหม่ เช่น ม.1/2 หรือ เปียโนรอบเสาร์เช้า"><button class="btn primary">ตั้งกลุ่ม</button></form>
        <div class="tt-groups">${live.map(card).join('')}</div>
        ${old.length ? `<details class="tt-old"><summary>กลุ่มที่เก็บแล้ว (${old.length})</summary><div class="tt-groups">${old.map(card).join('')}</div></details>` : ''}`);
      $('ttNewG').onsubmit = async (e) => {
        e.preventDefault();
        const b = e.target.querySelector('button'), name = $('ttGName').value.trim(); if (!name) return;
        b.disabled = true;
        try { const g = await TT.createGroup(name); X().go('#/admin/groups/' + g.id); }
        catch (x) { b.disabled = false; alert(sqlMsg(x, 'กลุ่ม')); }
      };
    });
  }

  function groupPage(id) {
    return guard('groups', async (alive) => {
      const [gs, as] = await Promise.all([TT.groups(), TT.assignments()]);
      const g = gs.find((x) => x.id === id);
      if (!g) { if (alive()) X().go('#/admin/groups'); return; }
      const mem = await TT.members([id]);
      const hws = as.filter((a) => a.group === id && !a.archived);
      const since30 = Date.now() - 30 * 864e5, from = Math.min(since30, ...hws.map((a) => ms(a.created)));
      const [att, inv] = await Promise.all([TT.attemptsOf(mem.map((m) => m.code), new Date(from).toISOString(), true), inviteText(g)]);
      if (!alive()) return;
      const codes = window.Store.codes(), byCode = Object.fromEntries(codes.map((c) => [c.code, c]));
      const rows = mem.map((m) => {
        const mine = att.filter((a) => a.code === m.code), recent = mine.filter((a) => ms(a.date) >= since30);
        return { code: m.code, name: (byCode[m.code] || {}).name || m.code, mine, n: recent.length,
          avg: recent.length ? Math.round(recent.reduce((s, a) => s + pct(a.score, a.total), 0) / recent.length) : null,
          last: mine.length ? mine[mine.length - 1].date : null, ok: hws.filter((a) => hwStatus(a, mine).passed).length };
      }).sort((a, b) => a.name.localeCompare(b.name, 'th'));
      const inGroup = new Set(mem.map((m) => m.code)), today = todayKey();
      const addable = codes.filter((c) => !inGroup.has(c.code) && c.active !== false && (!c.expires || c.expires >= today)).sort((a, b) => a.name.localeCompare(b.name, 'th'));
      const dash = '<span class="muted">—</span>';
      // หัวข้อที่กลุ่มยังอ่อน: รวมคำตอบรายข้อ 30 วันล่าสุด เอาหัวข้อที่ตอบมาแล้วอย่างน้อย 5 ข้อ และถูกไม่ถึง 80%
      const tagStat = {};
      rows.forEach((r) => r.mine.filter((a) => ms(a.date) >= since30).forEach((a) => (a.items || []).forEach((x) => {
        if (!x || !x.tag) return;
        const k = a.courseId + '|' + x.tag;
        const t = (tagStat[k] = tagStat[k] || { course: a.courseId, tag: x.tag, n: 0, ok: 0, who: new Set(), wrong: new Set() });
        t.n++; t.who.add(r.code); if (x.ok) t.ok++; else t.wrong.add(r.code);
      })));
      const weak = Object.values(tagStat).filter((t) => t.n >= 5 && t.ok / t.n < 0.8).sort((a, b) => a.ok / a.n - b.ok / b.n).slice(0, 6);
      const hasItems = Object.keys(tagStat).length > 0;
      view('groups', `<a class="back" href="#/admin/groups">← กลุ่มทั้งหมด</a>
        <div class="page-head tt-head"><div><p class="eyebrow">กลุ่ม${g.archived ? ' · เก็บแล้ว' : ''}</p><h1>${esc(g.name)}</h1><p class="muted">นักเรียน ${rows.length} คน · การบ้านที่ยังเปิด ${hws.length} งาน</p></div>
          <div class="tt-code big"><span>รหัสกลุ่ม</span><b>${esc(g.join)}</b><button class="btn primary" id="ttInv">คัดลอกข้อความชวนนักเรียน</button></div></div>
        <section class="card"><div class="row between tt-bar"><h2>นักเรียนในกลุ่ม</h2>${g.archived ? '' : `<a class="btn primary" href="#/admin/homework/new/g/${g.id}">สั่งการบ้านกลุ่มนี้</a>`}</div>
          ${rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ชื่อ</th><th>ฝึก 30 วัน</th><th>คะแนนเฉลี่ย</th><th>การบ้านผ่าน</th><th>ล่าสุด</th><th></th></tr></thead><tbody>
            ${rows.map((r) => `<tr class="click" data-href="#/admin/student/${encodeURIComponent(r.code)}"><td><b>${esc(r.name)}</b></td><td>${r.n ? r.n + ' ครั้ง' : dash}</td>
              <td>${r.avg === null ? dash : `<span class="score-pill ${cls(r.avg)}">${r.avg}%</span>`}</td><td>${hws.length ? `${r.ok}/${hws.length}` : dash}</td>
              <td class="small">${r.last ? thDay(r.last) : 'ยังไม่เคยทำ'}</td><td class="actions"><button class="link danger" data-tt="rm" data-g="${g.id}" data-code="${esc(r.code)}" data-name="${esc(r.name)}">เอาออก</button></td></tr>`).join('')}
          </tbody></table></div>` : `<p class="muted">ยังไม่มีนักเรียน ส่งรหัสกลุ่ม <b>${esc(g.join)}</b> ให้นักเรียนใส่ที่หน้าห้องเรียนของตัวเอง${addable.length ? ' หรือเพิ่มจากรายชื่อด้านล่าง' : ''}</p>`}
        </section>
        ${hasItems ? `<section class="card"><h2>หัวข้อที่กลุ่มยังอ่อน</h2><p class="small muted">จากคำตอบของนักเรียนในกลุ่ม 30 วันล่าสุด นับเฉพาะหัวข้อที่ตอบมาแล้วอย่างน้อย 5 ข้อ</p>
          ${weak.length ? `<ul class="tt-list tt-weak">${weak.map((t) => `<li><div><b>${esc(t.tag)}</b><span class="small muted"> · ${esc(courseShort(t.course))} · ผิด ${t.wrong.size} จาก ${t.who.size} คน</span></div>
            <span class="score-pill ${cls(pct(t.ok, t.n))}">ถูก ${pct(t.ok, t.n)}%</span><button class="btn" data-tt="weak-sheet" data-course="${esc(t.course)}" data-tag="${esc(t.tag)}">ทำใบงานฝึกเรื่องนี้</button></li>`).join('')}</ul>`
          : '<p class="muted">ทุกหัวข้อที่ทำมาถูกเกิน 80% แล้ว</p>'}</section>` : ''}
        ${hws.length ? `<section class="card"><h2>การบ้านของกลุ่มนี้</h2><ul class="tt-list">${hws.map((a) => { const ok = rows.filter((r) => hwStatus(a, r.mine).passed).length;
          return `<li><a href="#/admin/homework/${a.id}"><b>${esc(a.title)}</b></a><span class="small muted">${esc(courseShort(a.course))} · ส่ง ${thDate(a.due)}</span><span class="score-pill ${cls(pct(ok, rows.length))}">ผ่าน ${ok}/${rows.length}</span></li>`; }).join('')}</ul></section>` : ''}
        ${addable.length && !g.archived ? `<details class="card tt-add"><summary>เพิ่มนักเรียนที่มีรหัสอยู่แล้ว (${addable.length} คน)</summary>
          ${addable.length > 8 ? '<input id="ttFind" placeholder="ค้นชื่อ">' : ''}
          <div class="tt-picks">${addable.map((c) => `<label class="toggle" data-name="${esc(c.name.toLowerCase())}"><input type="checkbox" value="${esc(c.code)}"> ${esc(c.name)}</label>`).join('')}</div>
          <button class="btn primary" id="ttAdd">เพิ่มเข้ากลุ่ม</button></details>` : ''}
        <details class="card tt-set"><summary>ตั้งค่ากลุ่ม</summary>
          <form class="row" id="ttRename"><input id="ttNewName" maxlength="60" value="${esc(g.name)}"><button class="btn">เปลี่ยนชื่อ</button></form>
          <p class="row"><button class="btn" id="ttArch">${g.archived ? 'นำกลับมาใช้' : 'เก็บกลุ่มนี้'}</button><button class="btn danger" id="ttDelG">ลบกลุ่ม</button></p>
          <p class="small muted">เก็บกลุ่ม = ซ่อนจากหน้ารวม นักเรียนใหม่ใส่รหัสกลุ่มนี้ไม่ได้ ผลเก่ายังดูได้ · ลบกลุ่ม = ลบรายชื่อในกลุ่มและการบ้านของกลุ่มนี้ทั้งหมด (คะแนนที่นักเรียนทำไว้ไม่หาย)</p></details>`);
      $('ttInv').onclick = (e) => X().copyText(e.target, inv);
      const find = $('ttFind');
      if (find) find.oninput = () => { const q = find.value.trim().toLowerCase(); X().$app.querySelectorAll('.tt-picks label').forEach((l) => { l.hidden = !!q && !l.dataset.name.includes(q); }); };
      const add = $('ttAdd');
      if (add) add.onclick = async () => {
        const picked = [...X().$app.querySelectorAll('.tt-picks input:checked')].map((i) => i.value);
        if (!picked.length) return alert('เลือกนักเรียนก่อน');
        add.disabled = true;
        try { await TT.addMembers(g.id, picked); groupPage(id); } catch (x) { add.disabled = false; alert(x.message); }
      };
      $('ttRename').onsubmit = async (e) => { e.preventDefault(); const n = $('ttNewName').value.trim(); if (!n || n === g.name) return; try { await TT.updateGroup(g.id, { name: n }); groupPage(id); } catch (x) { alert(x.message); } };
      $('ttArch').onclick = async () => { try { await TT.updateGroup(g.id, { archived: !g.archived }); groupPage(id); } catch (x) { alert(x.message); } };
      $('ttDelG').onclick = async () => {
        if (!confirm(`ลบกลุ่ม “${g.name}”? รายชื่อในกลุ่มและการบ้านของกลุ่มนี้จะหายทั้งหมด (คะแนนที่นักเรียนทำไว้ไม่หาย)`)) return;
        try { await TT.deleteGroup(g.id); X().go('#/admin/groups'); } catch (x) { alert(x.message); }
      };
    });
  }

  /* =========================================================
     หน้า “การบ้าน”  #/admin/homework · /new[/g/<กลุ่ม>][/s/<ใบงาน>] · /<id>
     ========================================================= */
  const hwRoute = () => {
    const p = location.hash.split('/').slice(3).map(decodeURIComponent);
    if (p[0] === 'new') { const o = {}; for (let i = 1; i + 1 < p.length; i += 2) o[p[i]] = p[i + 1]; return hwNew(o); }
    return p[0] ? hwPage(p[0]) : hwList();
  };
  ttPage('admin/homework', hwRoute);
  const dueCell = (due) => { if (!due) return '—'; const l = daysLeft(due); return `${thDate(due)}<br><span class="small ${l < 0 ? 'tt-late' : 'muted'}">${l < 0 ? `เลยกำหนด ${-l} วัน` : l === 0 ? 'ส่งวันนี้' : `อีก ${l} วัน`}</span>`; };
  const PASS = [50, 60, 70, 80, 90, 100];

  function hwList() {
    return guard('homework', async (alive) => {
      const [gs, as, banner] = await Promise.all([TT.groups(), TT.assignments(), trialBanner()]);
      const mem = await TT.members(gs.map((g) => g.id));
      const live = as.filter((a) => !a.archived), old = as.filter((a) => a.archived);
      const from = Math.min(Date.now(), ...live.map((a) => ms(a.created)));
      const att = await TT.attemptsOf([...new Set(mem.map((m) => m.code))], new Date(from).toISOString());
      if (!alive()) return;
      const liveG = gs.filter((g) => !g.archived), gName = (id) => (gs.find((g) => g.id === id) || {}).name || '—';
      const row = (a) => {
        const who = mem.filter((m) => m.group === a.group), ok = who.filter((m) => hwStatus(a, att.filter((x) => x.code === m.code)).passed).length;
        return `<tr class="click" data-href="#/admin/homework/${a.id}"><td><b>${esc(a.title)}</b><br><span class="small muted">${esc(courseShort(a.course))}${a.sheet ? ' · ใบงาน' : ''} · ต้องได้ ${a.pass}%</span></td>
          <td>${esc(gName(a.group))}</td><td>${dueCell(a.due)}</td><td>${a.archived ? '<span class="muted">—</span>' : `<span class="score-pill ${cls(pct(ok, who.length))}">${ok}/${who.length}</span>`}</td></tr>`;
      };
      const table = (list) => `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>งาน</th><th>กลุ่ม</th><th>กำหนดส่ง</th><th>ผ่านแล้ว</th></tr></thead><tbody>${list.map(row).join('')}</tbody></table></div>`;
      view('homework', `${banner}
        <div class="page-head tt-head"><div><h1>การบ้าน</h1><p class="muted">สั่งงานให้ทั้งกลุ่ม ตั้งวันส่งและคะแนนที่ต้องได้ ระบบนับเฉพาะรอบที่ถึงเกณฑ์ ครูเห็นทันทีว่าใครผ่านแล้ว ใครยังไม่ทำ</p></div>
          ${liveG.length ? '<a class="btn primary" href="#/admin/homework/new">สั่งการบ้านใหม่</a>' : ''}</div>
        ${liveG.length ? '' : '<section class="card"><h2>ตั้งกลุ่มก่อน</h2><p class="muted">การบ้านสั่งให้ทั้งกลุ่มพร้อมกัน ตั้งกลุ่มแล้วส่งรหัสกลุ่มให้นักเรียนก่อน</p><a class="btn primary" href="#/admin/groups">ไปตั้งกลุ่ม</a></section>'}
        ${live.length ? `<section class="card">${table(live)}</section>` : liveG.length ? '<section class="card empty">ยังไม่มีการบ้าน กด “สั่งการบ้านใหม่” เพื่อเริ่ม</section>' : ''}
        ${old.length ? `<details class="tt-old"><summary>การบ้านที่เก็บแล้ว (${old.length})</summary><section class="card">${table(old)}</section></details>` : ''}`);
    });
  }

  let HWF = null; // ค่าที่กรอกค้างในฟอร์มสั่งการบ้าน
  function hwNew(o) {
    return guard('homework', async (alive) => {
      const [gs, sheets] = await Promise.all([TT.groups(), TT.sheets()]);
      if (!alive()) return;
      const live = gs.filter((g) => !g.archived), cs = openCourses();
      if (!live.length) return X().go('#/admin/groups');
      const hasSheet = sheets.some((s) => s.id === o.s);
      const f = HWF && HWF.at === location.hash ? HWF : (HWF = { at: location.hash, kind: hasSheet ? 'sheet' : 'set', group: live.some((g) => g.id === o.g) ? o.g : live[0].id,
        course: cs[0].id, set: setsOf(cs[0])[0].id, sheet: hasSheet ? o.s : (sheets[0] || {}).id || '', mode: 'practice', due: addDaysKey(7), pass: 80, note: '' });
      const defTime = () => { const s = sheets.find((x) => x.id === f.sheet); return Math.max(5, Math.ceil(((s && s.n) || 10) * 1.2)); };
      const draw = () => {
        const c = courseOf(f.course) || cs[0];
        if (!setsOf(c).some((s) => s.id === f.set)) f.set = setsOf(c)[0].id;
        view('homework', `<a class="back" href="#/admin/homework">← การบ้านทั้งหมด</a>
          <div class="page-head"><h1>สั่งการบ้านใหม่</h1><p class="muted">นักเรียนในกลุ่มจะเห็นงานนี้ที่หน้าห้องเรียนของตัวเอง พร้อมวันส่งและคะแนนที่ต้องได้</p></div>
          <form class="card form-grid" id="hwF">
            <label>กลุ่ม<select id="fG">${live.map((g) => `<option value="${g.id}" ${g.id === f.group ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select></label>
            <fieldset><legend>สั่งอะไร</legend><div class="row">
              <label class="toggle"><input type="radio" name="fK" value="set" ${f.kind === 'set' ? 'checked' : ''}> ชุดฝึกในคอร์ส</label>
              <label class="toggle"><input type="radio" name="fK" value="sheet" ${f.kind === 'sheet' ? 'checked' : ''} ${sheets.length ? '' : 'disabled'}> ใบงานที่บันทึกไว้${sheets.length ? ` (${sheets.length})` : ''}</label></div>
              ${sheets.length ? '' : '<p class="small muted">ยังไม่มีใบงาน สร้างได้ที่ <a href="#/admin/sheets">สอน → ใบงานและแบบทดสอบ</a></p>'}</fieldset>
            ${f.kind === 'set' ? `<label>คอร์ส<select id="fC">${cs.map((x) => `<option value="${x.id}" ${x.id === c.id ? 'selected' : ''}>${esc(x.short || x.title)}</option>`).join('')}</select></label>
              <label>ชุดฝึก<select id="fS">${c.units.map((u) => (u.sets.length ? `<optgroup label="${esc(u.title)}">${u.sets.map((s) => `<option value="${s.id}" ${s.id === f.set ? 'selected' : ''}>${esc(s.title)}${s.exam ? ' (โหมดสอบ)' : ''}</option>`).join('')}</optgroup>` : '')).join('')}</select></label>`
            : `<label>ใบงาน<select id="fW">${sheets.map((s) => `<option value="${s.id}" ${s.id === f.sheet ? 'selected' : ''}>${esc(s.title)} · ${s.n} ข้อ</option>`).join('')}</select></label>
              <label>วิธีทำ<select id="fM"><option value="practice" ${f.mode === 'practice' ? 'selected' : ''}>ฝึก: เห็นเฉลยทีละข้อ ทำซ้ำได้</option><option value="exam" ${f.mode === 'exam' ? 'selected' : ''}>สอบ: จับเวลา เห็นเฉลยตอนส่ง</option></select></label>
              ${f.mode === 'exam' ? `<label>เวลาสอบ (นาที)<input type="number" id="fT" min="1" max="300" value="${f.time || defTime()}"></label>` : ''}`}
            <label>กำหนดส่ง<input type="date" id="fD" value="${f.due}" min="${todayKey()}" required></label>
            <label>ต้องได้อย่างน้อย<select id="fP">${PASS.map((p) => `<option value="${p}" ${p === +f.pass ? 'selected' : ''}>${p}%</option>`).join('')}</select></label>
            <label class="tt-span">ข้อความถึงนักเรียน (ไม่ใส่ก็ได้)<input id="fN" maxlength="200" value="${esc(f.note)}" placeholder="เช่น ทำก่อนเรียนคาบหน้า ทำซ้ำได้จนผ่าน"></label>
            <p class="error tt-span" id="fErr"></p>
            <button class="btn primary">สั่งการบ้าน</button>
          </form>`);
        const read = () => {
          f.group = $('fG').value; f.due = $('fD').value; f.pass = +$('fP').value; f.note = $('fN').value.trim();
          if ($('fC')) { f.course = $('fC').value; f.set = $('fS').value; }
          if ($('fW')) { f.sheet = $('fW').value; f.mode = $('fM').value; }
          if ($('fT')) f.time = Math.min(300, Math.max(1, +$('fT').value || defTime()));
        };
        X().$app.querySelectorAll('input[name=fK]').forEach((r) => { r.onchange = () => { read(); f.kind = r.value; draw(); }; });
        const fc = $('fC'); if (fc) fc.onchange = () => { read(); f.set = setsOf(courseOf(f.course))[0].id; draw(); };
        const fm = $('fM'); if (fm) fm.onchange = () => { read(); f.time = null; draw(); };
        const fw = $('fW'); if (fw) fw.onchange = () => { read(); f.time = null; draw(); };
        $('hwF').onsubmit = async (e) => {
          e.preventDefault(); read();
          const err = $('fErr'), b = e.target.querySelector('button');
          if (!f.due) { err.textContent = 'เลือกวันกำหนดส่ง'; return; }
          const id = uuid(), a = { id, group: f.group, pass: f.pass, due: f.due, note: f.note };
          if (f.kind === 'set') {
            const cc = courseOf(f.course), s = setsOf(cc).find((x) => x.id === f.set);
            Object.assign(a, { course: cc.id, set: s.id, title: s.title, sheet: null, mode: s.exam ? 'exam' : 'practice' });
          } else {
            const s = sheets.find((x) => x.id === f.sheet); if (!s) { err.textContent = 'เลือกใบงาน'; return; }
            Object.assign(a, { course: s.course, set: 'hw:' + id, title: s.title, sheet: s.id, mode: f.mode, time: f.mode === 'exam' ? (f.time || defTime()) : null });
          }
          b.disabled = true;
          try { await TT.createAssignment(a); HWF = null; X().go('#/admin/homework/' + id); }
          catch (x) { b.disabled = false; err.textContent = sqlMsg(x, 'การบ้าน'); }
        };
      };
      draw();
    });
  }

  function hwPage(id) {
    return guard('homework', async (alive) => {
      const [gs, as] = await Promise.all([TT.groups(), TT.assignments()]);
      const a = as.find((x) => x.id === id);
      if (!a) { if (alive()) X().go('#/admin/homework'); return; }
      const g = gs.find((x) => x.id === a.group) || { name: '—' };
      const mem = await TT.members([a.group]);
      const att = await TT.attemptsOf(mem.map((m) => m.code), a.created);
      if (!alive()) return;
      const byCode = Object.fromEntries(window.Store.codes().map((c) => [c.code, c]));
      const rows = mem.map((m) => ({ code: m.code, name: (byCode[m.code] || {}).name || m.code, s: hwStatus(a, att.filter((x) => x.code === m.code)) }))
        .sort((x, y) => rankOf(x.s) - rankOf(y.s) || x.name.localeCompare(y.name, 'th'));
      const nOk = rows.filter((r) => r.s.onTime).length, nLate = rows.filter((r) => r.s.late).length;
      const nTry = rows.filter((r) => !r.s.passed && r.s.n).length, nNone = rows.filter((r) => !r.s.n).length;
      const site = X().siteURL(), by = a.due ? `ภายใน${thDateLong(a.due)}` : '';
      const behind = rows.filter((r) => !r.s.passed).map((r) => r.name);
      const msgA = `การบ้าน Clarinerd · กลุ่ม ${g.name}\n${a.title} (${courseShort(a.course)})\nทำให้ได้ ${a.pass}% ขึ้นไป ${by}${a.note ? '\n' + a.note : ''}\nเข้า ${site} ใส่รหัสของตัวเอง แล้วกด “เริ่มทำ” ที่กล่องการบ้านจากครู`;
      const msgR = `ยังไม่ผ่านการบ้าน “${a.title}” (ต้องได้ ${a.pass}% ${by}): ${behind.join(', ')}\nทำได้ที่ ${site}`;
      const dash = '<span class="muted">—</span>';
      view('homework', `<a class="back" href="#/admin/homework">← การบ้านทั้งหมด</a>
        <div class="page-head"><p class="eyebrow">การบ้าน · ${esc(g.name)}${a.archived ? ' · เก็บแล้ว' : ''}</p><h1>${esc(a.title)}</h1>
          <p class="muted">${esc(courseShort(a.course))}${a.sheet ? ' · ใบงาน' : ''} · ${a.mode === 'exam' ? 'โหมดสอบ' + (a.time ? ` ${a.time} นาที` : '') : 'โหมดฝึก'} · ต้องได้ ${a.pass}% · ส่งภายใน ${thDate(a.due)} · สั่งเมื่อ ${thDay(a.created)}</p>${a.note ? `<p>${esc(a.note)}</p>` : ''}</div>
        <section class="card"><div class="row between tt-bar"><h2>ผ่านแล้ว ${nOk + nLate} / ${rows.length} คน</h2>
          <span class="row"><button class="btn primary" id="hwCopy">คัดลอกข้อความสั่งงาน</button>${behind.length ? '<button class="btn" id="hwRemind">คัดลอกข้อความตามคนที่ยังไม่ผ่าน</button>' : ''}</span></div>
          <p class="small muted tt-sum">ผ่านทันเวลา ${nOk} · ผ่านแต่ส่งช้า ${nLate} · ทำแล้วยังไม่ถึงเกณฑ์ ${nTry} · ยังไม่ทำ ${nNone}</p>
          ${rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ชื่อ</th><th>สถานะ</th><th>ดีที่สุด</th><th>ทำกี่รอบ</th><th>ล่าสุด</th></tr></thead><tbody>
            ${rows.map((r) => `<tr class="click" data-href="#/admin/student/${encodeURIComponent(r.code)}"><td><b>${esc(r.name)}</b></td><td>${statusPill(r.s, a.pass)}</td>
              <td>${r.s.best === null ? dash : `<span class="score-pill ${cls(r.s.best)}">${r.s.best}%</span>`}</td><td>${r.s.n || dash}</td><td class="small">${r.s.last ? X().fmtDateTime(r.s.last) : '—'}</td></tr>`).join('')}
          </tbody></table></div>` : `<p class="muted">กลุ่มนี้ยังไม่มีนักเรียน <a href="#/admin/groups/${a.group}">ไปที่กลุ่ม</a></p>`}
        </section>
        <details class="card tt-set"><summary>แก้ไขการบ้าน</summary>
          <form class="form-grid" id="hwE">
            <label>กำหนดส่ง<input type="date" id="eD" value="${a.due || ''}" required></label>
            <label>ต้องได้อย่างน้อย<select id="eP">${PASS.map((p) => `<option value="${p}" ${p === a.pass ? 'selected' : ''}>${p}%</option>`).join('')}</select></label>
            <label class="tt-span">ข้อความถึงนักเรียน<input id="eN" maxlength="200" value="${esc(a.note)}"></label>
            <button class="btn">บันทึก</button></form>
          <p class="row">${a.sheet ? `<button class="btn" data-tt="sh-print" data-id="${a.sheet}">พิมพ์ใบงานนี้</button>` : ''}<button class="btn" id="hwArch">${a.archived ? 'นำกลับมาใช้' : 'เก็บการบ้านนี้'}</button><button class="btn danger" id="hwDel">ลบ</button></p>
          <p class="small muted">เก็บ = นักเรียนไม่เห็นงานนี้แล้ว แต่ผลยังดูได้ที่นี่ · ลบ = ลบงานนี้ออกจากระบบ (คะแนนที่นักเรียนทำไว้ไม่หาย)</p></details>`);
      $('hwCopy').onclick = (e) => X().copyText(e.target, msgA);
      const rm = $('hwRemind'); if (rm) rm.onclick = (e) => X().copyText(e.target, msgR);
      $('hwE').onsubmit = async (e) => { e.preventDefault(); try { await TT.updateAssignment(a.id, { due: $('eD').value, pass: +$('eP').value, note: $('eN').value.trim() }); hwPage(id); } catch (x) { alert(x.message); } };
      $('hwArch').onclick = async () => { try { await TT.updateAssignment(a.id, { archived: !a.archived }); hwPage(id); } catch (x) { alert(x.message); } };
      $('hwDel').onclick = async () => {
        if (!confirm(`ลบการบ้าน “${a.title}”? นักเรียนจะไม่เห็นงานนี้อีก (คะแนนที่ทำไว้ไม่หาย)`)) return;
        try { await TT.deleteAssignment(a.id); X().go('#/admin/homework'); } catch (x) { alert(x.message); }
      };
    });
  }

  /* =========================================================
     หน้า “ใบงานและแบบทดสอบ”  #/admin/sheets
     ========================================================= */
  let B = null; // ฟอร์มสร้างชุดที่กรอกค้างไว้
  const raw = (q) => { const { choices, answer, part, retry, ...rest } = q; return rest; }; // เก็บโจทย์ดิบ (c[0] = ข้อถูก) แล้วสลับตัวเลือกใหม่ทุกครั้งที่ใช้
  const qk = (q) => q.id || q.q + JSON.stringify(q.notation || q.audio || '') + (q.c || [])[0];
  /** สุ่มโจทย์จากหลายชุด: หยิบวนทีละชุดให้หัวข้อปนกัน ไม่ซ้ำข้อ แล้วสลับลำดับ */
  async function generate() {
    const c = courseOf(B.course), chosen = setsOf(c).filter((s) => B.sets.includes(s.id));
    if (!chosen.length) throw new Error('เลือกหัวข้ออย่างน้อย 1 ชุด');
    let ok = false; try { ok = await window.Store.loadCourseAdmin(c.id); } catch (e) { ok = false; }
    if (!ok) throw new Error('บัญชีนี้ยังเปิดคลังข้อสอบของคอร์สนี้ไม่ได้');
    const pools = chosen.map((s) => X().buildQuestions(s).map(raw).filter((q) => !B.focus || q.tag === B.focus)), seen = new Set(), out = [];
    while (out.length < B.n && pools.some((p) => p.length)) {
      for (const p of pools) {
        while (p.length && out.length < B.n) { const q = p.shift(), k = qk(q); if (!seen.has(k)) { seen.add(k); out.push(q); break; } }
      }
    }
    if (!out.length) throw new Error(B.focus ? `ชุดที่เลือกไม่มีข้อเรื่อง “${B.focus}” ลองเลือกชุดอื่นเพิ่ม` : 'หัวข้อที่เลือกยังไม่มีโจทย์');
    B.genSets = chosen.map((s) => s.id);
    return shuffle(out);
  }
  const sheetsRoute = () => guard('teach', async (alive) => {
    const list = await TT.sheets();
    if (!alive()) return;
    const cs = openCourses();
    if (!B || !courseOf(B.course)) B = { course: cs[0].id, sets: [], n: 10, title: '', items: null };
    drawSheets(list, cs);
  });
  ttPage('admin/sheets', sheetsRoute);
  function drawSheets(list, cs) {
    const c = courseOf(B.course), audio = B.items ? B.items.filter((q) => q.audio).length : 0;
    view('teach', `<a class="back" href="#/admin/teach">← สอน</a>
      <div class="page-head"><h1>ใบงานและแบบทดสอบ</h1><p class="muted">เลือกหัวข้อได้หลายชุดในคอร์สเดียวกัน กำหนดจำนวนข้อ แล้วบันทึกไว้ใช้ซ้ำ จะพิมพ์แจก ฉายหน้าห้อง หรือสั่งเป็นการบ้านให้ทำออนไลน์ก็ได้</p></div>
      <section class="card"><h2>สร้างชุดใหม่</h2>
        ${B.focus ? `<p class="tt-focus">สุ่มเฉพาะข้อเรื่อง <b>${esc(B.focus)}</b> จากชุดที่เลือกไว้ให้ <button class="link" id="bNoFocus">เอาทุกเรื่องในชุดที่เลือก</button></p>` : ''}
        <div class="form-grid">
          <label>คอร์ส<select id="bC">${cs.map((x) => `<option value="${x.id}" ${x.id === c.id ? 'selected' : ''}>${esc(x.short || x.title)}</option>`).join('')}</select></label>
          <label>จำนวนข้อ<select id="bN">${[5, 10, 15, 20, 25, 30, 40, 50].map((n) => `<option value="${n}" ${n === B.n ? 'selected' : ''}>${n} ข้อ</option>`).join('')}</select></label>
          <fieldset class="tt-units"><legend>หัวข้อ (เลือกได้หลายชุด)</legend>
            ${c.units.map((u, i) => (u.sets.length ? `<div class="tt-unit"><label class="toggle tt-uh"><input type="checkbox" data-unit="${u.id}" ${u.sets.every((s) => B.sets.includes(s.id)) ? 'checked' : ''}> <b>บทที่ ${i + 1} ${esc(u.title)}</b></label>
              ${u.sets.map((s) => `<label class="toggle"><input type="checkbox" data-set="${s.id}" ${B.sets.includes(s.id) ? 'checked' : ''}> ${esc(s.title)}</label>`).join('')}</div>` : '')).join('')}
          </fieldset>
          <label class="tt-span">ชื่อชุด (ไม่ใส่ก็ได้ ระบบตั้งให้)<input id="bT" maxlength="80" value="${esc(B.title)}" placeholder="เช่น สอบย่อยบทที่ 1–3"></label>
        </div>
        <p class="error" id="bErr"></p>
        <div class="row"><button class="btn${B.items ? '' : ' primary'}" id="bGen">${B.items ? 'สุ่มโจทย์ใหม่' : 'สร้างโจทย์'}</button>${B.items ? '<button class="btn primary" id="bSave">บันทึกชุดนี้</button>' : ''}</div>
        ${B.items ? `<div class="tt-preview"><p><b>ได้ ${B.items.length} ข้อ</b>${B.items.length < B.n ? ` <span class="small muted">หัวข้อที่เลือกมีโจทย์ไม่ถึง ${B.n} ข้อ</span>` : ''}${audio ? ` <span class="small muted">· ข้อฟังเสียง ${audio} ข้อ พิมพ์ไม่ได้ ใช้ฉายหน้าห้องหรือการบ้านออนไลน์</span>` : ''}</p>
          <ol class="tt-qs">${B.items.map((q) => `<li><span class="tag">${esc(q.tag || '')}</span> ${esc(q.q)}${q.notation ? ' <span class="small muted">[ภาพโน้ต]</span>' : ''}${q.audio ? ' <span class="small muted">[ฟังเสียง]</span>' : ''}<br><span class="small muted">เฉลย: ${esc((q.c || [])[0])}</span></li>`).join('')}</ol></div>` : ''}
      </section>
      <section class="card"><h2>ชุดที่บันทึกไว้ (${list.length})</h2>
        ${list.length ? `<ul class="tt-sheets">${list.map((s) => `<li><div><b>${esc(s.title)}</b><p class="small muted">${esc(courseShort(s.course))} · ${s.n} ข้อ · บันทึก ${thDay(s.created)}</p></div>
          <div class="set-btns"><button class="btn" data-tt="sh-print" data-id="${s.id}">พิมพ์</button><button class="btn" data-tt="sh-class" data-id="${s.id}">สอนหน้าห้อง</button><a class="btn primary" href="#/admin/homework/new/s/${s.id}">สั่งเป็นการบ้าน</a><button class="link danger" data-tt="sh-del" data-id="${s.id}" data-name="${esc(s.title)}">ลบ</button></div></li>`).join('')}</ul>`
        : '<p class="muted">ยังไม่มีชุดที่บันทึกไว้ สร้างชุดแรกจากฟอร์มด้านบน</p>'}
      </section>`);
    const sync = () => { B.title = $('bT').value.trim(); B.n = +$('bN').value; B.sets = [...X().$app.querySelectorAll('input[data-set]:checked')].map((i) => i.dataset.set); };
    $('bC').onchange = () => { B = { course: $('bC').value, sets: [], n: +$('bN').value, title: '', items: null }; drawSheets(list, cs); };
    const nf = $('bNoFocus'); if (nf) nf.onclick = () => { sync(); B.focus = null; B.items = null; drawSheets(list, cs); };
    X().$app.querySelectorAll('input[data-unit]').forEach((u) => {
      u.onchange = () => { c.units.find((x) => x.id === u.dataset.unit).sets.forEach((s) => { const box = X().$app.querySelector(`input[data-set="${s.id}"]`); if (box) box.checked = u.checked; }); };
    });
    $('bGen').onclick = async () => {
      sync(); const err = $('bErr'), b = $('bGen'); err.textContent = ''; b.disabled = true;
      try { B.items = await generate(); drawSheets(list, cs); } catch (x) { b.disabled = false; err.textContent = x.message; }
    };
    const sv = $('bSave');
    if (sv) sv.onclick = async () => {
      sync();
      const used = setsOf(c).filter((s) => (B.genSets || B.sets).includes(s.id));
      const title = B.title || `${c.short || c.title} · ${used.length === 1 ? used[0].title : 'รวม ' + used.length + ' หัวข้อ'} · ${B.items.length} ข้อ`;
      sv.disabled = true;
      try {
        const s = await TT.createSheet({ title, course: c.id, sets: used.map((x) => x.id), items: B.items });
        list.unshift(s); B = { course: c.id, sets: [], n: B.n, title: '', items: null }; drawSheets(list, cs);
      } catch (x) { sv.disabled = false; $('bErr').textContent = sqlMsg(x, 'ใบงาน'); }
    };
  }
  /** จากหัวข้อที่กลุ่มยังอ่อน → เปิดหน้าสร้างใบงาน เลือกชุดที่มีหัวข้อนั้นไว้ให้ และสุ่มเฉพาะข้อของหัวข้อนั้น */
  const GTAG = {};
  const genTagOf = (g) => { if (!(g in GTAG)) { try { GTAG[g] = Music.GEN[g] ? Music.GEN[g]().tag : null; } catch (e) { GTAG[g] = null; } } return GTAG[g]; };
  const setTags = (st) => new Set((st.source || []).flatMap((src) => (src.bank
    ? (window.BANKS[src.bank] || []).filter((q) => (!src.tags || src.tags.includes(q.tag)) && (!src.subs || src.subs.includes(q.sub))).map((q) => q.tag)
    : (src.gen || []).map(genTagOf))));
  async function focusSheet(courseId, tag) {
    const c = courseOf(courseId); if (!c) return;
    try { await window.Store.loadCourseAdmin(c.id); } catch (e) {}
    B = { course: c.id, sets: setsOf(c).filter((s) => setTags(s).has(tag)).map((s) => s.id), n: 10, title: 'ฝึกเรื่อง ' + tag, items: null, focus: tag };
    X().go('#/admin/sheets');
  }
  /** เปิดใบงานที่บันทึกไว้ในโหมดพิมพ์หรือโหมดสอนหน้าห้องของ app.js */
  async function openSheet(id, kind) {
    const s = await TT.sheet(id).catch(() => null);
    if (!s || !s.items || !s.items.length) return alert('ไม่พบใบงานนี้ อาจถูกลบไปแล้ว');
    const c = courseOf(s.course), title = c ? c.short || c.title : '', qs = s.items.map((q) => X().prepare(q)), back = location.hash;
    if (kind === 'class') return X().showClass({ title, sub: s.title, qs, back });
    const p = qs.filter((q) => !q.audio);
    if (!p.length) return alert('ชุดนี้เป็นโจทย์ฟังเสียงทั้งหมด พิมพ์ไม่ได้ ใช้ “สอนหน้าห้อง” แทน');
    X().showSheet({ title, sub: s.title + (p.length < qs.length ? ` · ไม่รวมข้อฟังเสียง ${qs.length - p.length} ข้อ` : ''), qs: p, back });
  }

  /* =========================================================
     หน้าห้องเรียนของนักเรียน: การบ้านจากครู + ใส่รหัสกลุ่ม (เสียบใน pageCourses ของ app.js)
     ========================================================= */
  HOOKS.studentHome = (rec) => { setTimeout(() => fillHome(rec, ''), 0); return '<section class="tt-home" id="ttHome" hidden></section>'; };
  function hwItem({ a, s }) {
    const l = a.due ? daysLeft(a.due) : null;
    const when = l === null ? '' : l < 0 ? ` · <span class="tt-late">เลยกำหนด ${-l} วัน</span>` : l === 0 ? ' · <b>ส่งวันนี้</b>' : ` · ส่งภายใน ${thDate(a.due)}`;
    const st = s.passed ? `<span class="score-pill good">ผ่านแล้ว ${s.best}%</span>` : s.n ? `<span class="score-pill ${cls(s.best)}">ดีที่สุด ${s.best}% · ต้องได้ ${a.pass}%</span>` : `<span class="small muted">ต้องได้ ${a.pass}% ขึ้นไป</span>`;
    return `<li class="${s.passed ? 'done' : ''}"><div><b>${esc(a.title)}</b><p class="small muted">${esc(courseShort(a.course))}${a.mode === 'exam' ? ` · สอบจับเวลา${a.time ? ' ' + a.time + ' นาที' : ''}` : ''}${when}</p>${a.note ? `<p class="small tt-note">${esc(a.note)}</p>` : ''}${st}</div>
      <button class="btn${s.passed ? '' : ' primary'}" data-play="${esc(a.course)}|${esc(a.set)}|${a.mode === 'exam' ? 'exam' : 'practice'}">${s.passed ? 'ทำอีกครั้ง' : s.n ? 'ทำอีกรอบ' : 'เริ่มทำ'}</button></li>`;
  }
  async function fillHome(rec, note) {
    const box = $('ttHome'); if (!box) return;
    const h = location.hash;
    const gs = await TT.myGroups(rec.code).catch(() => null);
    if (gs === null) return; // ระบบกลุ่มยังไม่เปิดในฐานข้อมูล → ไม่แสดงอะไร
    const as = gs.length ? await TT.myAssignments(rec.code, gs).catch(() => []) : [];
    if (location.hash !== h || !document.body.contains(box)) return;
    const att = window.Store.attemptsFor(rec.code);
    const items = as.map((a) => ({ a, s: hwStatus(a, att) }))
      .filter(({ a, s }) => !s.passed || !a.due || daysLeft(a.due) >= -2) // งานที่ผ่านแล้วซ่อนเมื่อเลยกำหนดเกิน 2 วัน
      .sort((x, y) => (x.s.passed - y.s.passed) || String(x.a.due || '9').localeCompare(String(y.a.due || '9')));
    const joinBox = `<details class="tt-joinbox"><summary>${gs.length ? 'ใส่รหัสกลุ่มอื่น หรือออกจากกลุ่ม' : 'มีรหัสกลุ่มจากครู? กดที่นี่'}</summary>
      <form class="row" id="ttJoin"><input id="ttJoinCode" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="รหัสกลุ่ม 6 ตัว"><button class="btn primary">เข้ากลุ่ม</button></form>
      <p class="error" id="ttJoinErr"></p><p class="small muted">เมื่อเข้ากลุ่ม ครูของกลุ่มจะเห็นชื่อ คะแนน และการบ้านที่เราทำ</p>
      ${gs.map((g) => `<button class="link small" data-tt="leave" data-id="${g.id}" data-name="${esc(g.name)}">ออกจากกลุ่ม ${esc(g.name)}</button>`).join(' ')}</details>`;
    box.hidden = false;
    box.className = gs.length ? 'card tt-home' : 'tt-home slim';
    box.innerHTML = gs.length ? `<div class="row between tt-bar"><h2>การบ้านจากครู</h2><span class="small muted">${gs.map((g) => esc(g.name) + (g.teacher ? ' · ' + esc(g.teacher) : '')).join(' / ')}</span></div>
      ${note ? `<p class="tt-ok">${note}</p>` : ''}
      ${items.length ? `<ul class="tt-hw">${items.map(hwItem).join('')}</ul>` : '<p class="muted">ตอนนี้ยังไม่มีการบ้าน ครูสั่งเมื่อไรจะขึ้นที่นี่</p>'}
      ${joinBox}` : `${note ? `<p class="tt-ok">${note}</p>` : ''}${joinBox}`;
    const f = $('ttJoin');
    f.onsubmit = async (e) => {
      e.preventDefault();
      const err = $('ttJoinErr'), b = f.querySelector('button'); err.textContent = ''; b.disabled = true;
      const r = await TT.joinGroup(rec.code, $('ttJoinCode').value).catch(() => ({ ok: false, reason: 'เชื่อมต่อไม่สำเร็จ ลองใหม่อีกครั้ง' }));
      b.disabled = false;
      if (!r.ok) { err.textContent = r.reason; return; }
      fillHome(rec, `เข้ากลุ่ม “${esc(r.group.name)}” แล้ว การบ้านของกลุ่มจะขึ้นที่นี่`);
    };
  }
  /** นักเรียนเริ่มทำการบ้านที่เป็นใบงานของครู (ชุดโจทย์คงที่) */
  async function startSheetHw(courseId, aid, mode) {
    const s = window.Store.session(); if (!s || s.type !== 'student') return;
    const w = await TT.assignmentSheet(s.code, aid).catch(() => null);
    if (!w || !w.items.length) return alert('เปิดงานนี้ไม่ได้ ครูอาจลบใบงานไปแล้ว ลองถามครู');
    const ok = X().playCustom(w.course || courseId, { id: 'hw:' + aid, title: w.title, timeLimitMin: w.time || undefined }, w.items.map((q) => X().prepare(q)), (w.mode || mode) === 'exam' ? 'exam' : 'practice');
    if (!ok) alert('เปิดงานนี้ไม่ได้ ลองใหม่อีกครั้ง');
  }

  /* =========================================================
     หน้า “สำหรับครู”: สมัครบัญชีครูฟรี ใช้ได้ครั้งละ 14 วัน (เสียบใน pageTeachers ของ app.js)
     ฟอร์มขึ้นเองเมื่อเปิด “Allow new users to sign up” ใน Supabase แล้ว ถ้ายังไม่เปิดจะเห็นปุ่มทัก LINE แบบเดิม
     ========================================================= */
  HOOKS.teacherSignup = () => {
    setTimeout(fillSignup, 0);
    return `<section class="trial pv-cta" id="ttSignup"><div><b>อยากใช้กับนักเรียนของตัวเอง?</b> บัญชีครูใช้ฟรี ทัก LINE บอกว่าเป็นครูและสอนอะไร ดรีมจะเปิดบัญชีให้ ใช้ได้ครั้งละ 14 วัน นักเรียนของครูสมัครสมาชิกเป็นรายคน เดือนละ ${(window.SITE || {}).price || 39} บาท</div>
      <a class="btn primary" href="${X().LINE}" target="_blank" rel="noopener">ทัก LINE k.kaewta19</a></section>`;
  };
  async function fillSignup() {
    const [on, ok] = await Promise.all([TT.signupEnabled(), READY_P]); // ต้องรัน teacher-tools.sql แล้ว (บัญชีใหม่ใช้ได้ 14 วัน ตั้งในฐานข้อมูล supabase/teacher-14-days.sql)
    const box = $('ttSignup'); if (!on || !ok || !box) return;
    const L = X().LINE;
    box.className = 'card tt-signup';
    box.innerHTML = `<p class="eyebrow">บัญชีครู</p><h2>สมัครบัญชีครูฟรี เริ่มได้เลยตอนนี้</h2>
      <p class="muted">ไม่ต้องรอ บัญชีครูใช้ฟรี ตั้งกลุ่ม สั่งการบ้าน และทำใบงานได้ทันที บัญชีใช้ได้ครั้งละ 14 วัน ครบแล้วทัก LINE k.kaewta19</p>
      <form class="form-grid" id="suF">
        <label>ชื่อที่นักเรียนจะเห็น<input id="suName" required maxlength="60" placeholder="เช่น ครูแอน" autocomplete="name"></label>
        <label>อีเมล<input id="suEmail" type="email" required autocomplete="email"></label>
        <label>ตั้งรหัสผ่าน อย่างน้อย 8 ตัว<input id="suPw" type="password" required minlength="8" autocomplete="new-password"></label>
        <label class="toggle tt-span"><input type="checkbox" id="suOk" required> อ่านและยอมรับ <a href="#/terms" target="_blank" rel="noopener">ข้อตกลงและนโยบาย</a> แล้ว</label>
        <p class="error tt-span" id="suErr"></p>
        <button class="btn primary">สมัครบัญชีครูฟรี</button>
      </form>
      <p class="small muted">มีบัญชีแล้ว? <a href="#/teacher">เข้าสู่ระบบครู</a> · สงสัยอะไร ทัก LINE <a href="${L}" target="_blank" rel="noopener">k.kaewta19</a>${on === 'test' ? ' · <b>โหมดทดสอบในเครื่อง ไม่สร้างบัญชีจริง</b>' : ''}</p>`;
    $('suF').onsubmit = async (e) => {
      e.preventDefault();
      const err = $('suErr'), b = e.target.querySelector('button');
      const name = $('suName').value.trim(), email = $('suEmail').value.trim(), pw = $('suPw').value;
      err.textContent = '';
      if (pw.length < 8) { err.textContent = 'รหัสผ่านต้องยาวอย่างน้อย 8 ตัว'; return; }
      b.disabled = true; b.textContent = 'กำลังสร้างบัญชี…';
      let r; try { r = await TT.signUp(name, email, pw); } catch (x) { r = { ok: false, reason: 'เชื่อมต่อไม่สำเร็จ ลองใหม่อีกครั้ง' }; }
      if (!r.ok) { err.textContent = r.reason; b.disabled = false; b.textContent = 'สมัครบัญชีครูฟรี'; return; }
      if (r.in) { ACC = { at: 0, p: null }; return X().go('#/admin/groups'); }
      box.innerHTML = r.test ? '<h2>โหมดทดสอบ</h2><p class="muted">ฟอร์มทำงานถูกต้อง แต่ในเครื่องนี้ไม่ได้สร้างบัญชีจริง</p>'
        : `<p class="eyebrow">อีกขั้นเดียว</p><h2>เปิดอีเมลเพื่อยืนยันบัญชี</h2><p>ส่งลิงก์ยืนยันไปที่ <b>${esc(email)}</b> แล้ว กดลิงก์ในอีเมล จากนั้นกลับมาที่ <a href="#/teacher">เข้าสู่ระบบครู</a> ด้วยอีเมลและรหัสผ่านที่เพิ่งตั้ง</p>
          <p class="small muted">ไม่เห็นอีเมล ลองดูในโฟลเดอร์จดหมายขยะ หรือทัก LINE <a href="${L}" target="_blank" rel="noopener">k.kaewta19</a></p>`;
    };
  }

  /* ---------- ปุ่มของไฟล์นี้ (จับในจังหวะ capture ก่อนตัวจัดการคลิกของ app.js) ---------- */
  document.addEventListener('click', async (e) => {
    const t = e.target.closest('[data-tt],[data-play]'); if (!t) return;
    if (!t.dataset.tt) {
      const [c, s, m] = t.dataset.play.split('|');
      if (!/^hw:/.test(s || '')) return; // ชุดฝึกปกติ ให้ app.js จัดการ
      e.preventDefault(); e.stopImmediatePropagation();
      return startSheetHw(c, s.slice(3), m);
    }
    e.preventDefault(); e.stopImmediatePropagation();
    const act = t.dataset.tt, id = t.dataset.id;
    try {
      if (act === 'sh-print' || act === 'sh-class') return await openSheet(id, act === 'sh-class' ? 'class' : 'print');
      if (act === 'weak-sheet') return await focusSheet(t.dataset.course, t.dataset.tag);
      if (act === 'sh-del') {
        if (!confirm(`ลบใบงาน “${t.dataset.name}”? การบ้านที่ใช้ใบงานนี้จะเปิดไม่ได้อีก`)) return;
        await TT.deleteSheet(id); return sheetsRoute();
      }
      if (act === 'rm') {
        if (!confirm(`เอา ${t.dataset.name} ออกจากกลุ่ม? การบ้านของกลุ่มนี้จะไม่ขึ้นที่หน้าของนักเรียนคนนี้อีก`)) return;
        await TT.removeMember(t.dataset.g, t.dataset.code); return groupsRoute();
      }
      if (act === 'leave') {
        const s = window.Store.session(); if (!s || s.type !== 'student') return;
        if (!confirm(`ออกจากกลุ่ม “${t.dataset.name}”? ครูของกลุ่มจะไม่เห็นคะแนนของเราผ่านกลุ่มนี้อีก`)) return;
        await TT.leaveGroup(s.code, id);
        const chk = window.Store.checkCode(s.code); if (chk.ok) fillHome(chk.rec, `ออกจากกลุ่ม “${esc(t.dataset.name)}” แล้ว`);
      }
    } catch (x) { alert(x.message === NEED_SQL ? 'ฐานข้อมูลยังไม่พร้อม แจ้งครูดรีม' : x.message); }
  }, true);
})();
