/* =========================================================
   teach.js — หน้าสอน (27 ธ.ค. 2569)
   ดรีม: "หน้าเว็บของที่เป็นของครูยังใช้ไม่ได้จริง … ไปหาข้อมูลก่อนแล้วค่อยทำ ทำแล้วให้มันเสร็จทีเดียว"
   ที่มา: รายงาน docs/reports/ครูต้องการอะไรเวลาสอน.md (ลองสอนด้วยชุดสอนเดิม ดูคลิปครูไทย อ่านเอกสารสอนครูทฤษฎีและงานวิจัย)
   ชุดสอนเดิมคือบทเรียนของนักเรียนที่ตัดเป็นสไลด์ ไฟล์นี้เปลี่ยนเป็นหน้าสำหรับสอน หนึ่งขั้นของบทมีสามช่วงในหน้าเดียว
     ครูทำให้ดู     สไลด์สั้น (หนึ่งสไลด์หนึ่งเรื่อง) แล้วตัวอย่างที่กดดูวิธีคิดทีละขั้น ขอตัวอย่างใหม่ได้ไม่จำกัด
     ทำด้วยกัน      คำถามถามทั้งห้อง (มีภาพโน้ตบนจอ) แล้วโจทย์ที่ทุกคนตอบจากมือถือหรือยกมือ ตอบอีกครั้งหลังคุยกันได้
     นักเรียนทำเอง   โจทย์ของเรื่องนั้นหลายข้อติดกัน
   ของที่เปิดได้ทุกเมื่อ: กระดานโน้ต (บรรทัดห้าเส้นที่แตะวางโน้ตได้ กับคีย์เปียโน) · โน้ตครูของขั้นนั้น · นาฬิกาของคาบ
   แถบล่างบอกว่าคาบนี้ควรสอนถึงขั้นไหน เว็บจำว่าสอนถึงไหนเพื่อเปิดต่อคาบหน้า (เก็บในเครื่องที่ใช้สอน) และมีหน้าจบคาบ
   ที่อยู่เดิม: #/admin/deck/<คอร์ส>/<บท> และตัวอย่างสาธารณะ #/deck-demo/<คอร์ส>
   ใช้ js/teach-model.js (โครงของบท) js/tap.js (คีย์เปียโน ปุ่มฟัง) js/live.js (ห้องเรียนสด) · ต้องโหลดหลัง teachkit.js และ teachfiles.js
   ปรับหน้าจอ 31 ธ.ค. 2569 (ดรีม: "เปิดสไลด์ไปก็ยังงง ๆ ว่ามันใช้ยังไง")
     - สไลด์เต็มจอ ช่องให้นักเรียนตอบขึ้นเฉพาะตอนที่มีโจทย์ให้ตอบ (หรือเปิดห้องค้างไว้)
     - แถบสีเหลืองใต้สไลด์บอกครูว่าตอนนี้ต้องพูดหรือทำอะไร (coachText) ซ่อนได้ด้วยปุ่ม "คำแนะนำครู" หรือคีย์ N
     - ปุ่มไปต่ออยู่ที่เดิมทุกหน้า (ขวาล่าง) และบอกว่าหน้าถัดไปคืออะไร (ahead)
     - ในหน้านี้เรียกส่วนของบทว่า "เรื่อง" ส่วนคำว่า "ขั้น" ใช้กับวิธีคิดของโจทย์เท่านั้น (เดิมใช้คำเดียวกันสองความหมาย)
   เอาไฟล์นี้ออกจาก index.html เมื่อไร ชุดสอนกลับไปเป็นแบบสไลด์เดิมใน js/teachkit.js
   ========================================================= */
(() => {
  const PAGES = (window.CN_PAGES = window.CN_PAGES || {});
  const HOOKS = (window.CN_HOOKS = window.CN_HOOKS || {});
  const OV = (window.CN_OVERRIDE = window.CN_OVERRIDE || {});
  const C = () => window.CN, S = () => window.Store, TM = () => window.CN_TEACH_MODEL, TAP = () => window.CN_TAP;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (id) => document.getElementById(id);
  const get = (k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* เก็บไม่ได้ก็ยังสอนได้ */ } };
  const LETTERS = 'กขคงจฉ';
  const PH = [['show', 'ครูอธิบาย'], ['we', 'ถามทั้งห้อง'], ['you', 'นักเรียนฝึก']];
  const DEMO_STEPS = 2, RUN_N = 3, MINS = [30, 50, 60, 90, 120];
  const CREDIT = 'Clarinerd · ครูดรีม · ใช้สอนนักเรียนของตัวเองได้ ห้ามเผยแพร่ซ้ำหรือขาย';
  const GROW = [1.5, 1.4, 1.3, 1.2, 1.1]; // ขนาดที่ลองขยายสไลด์และโจทย์เมื่อมีที่เหลือ เรียงจากใหญ่ไปเล็ก
  const RESERVE = 100; // ที่ว่างใต้ตัวเลือก (พิกเซลบนจอ) ที่เผื่อไว้ตอนเลือกขนาดโจทย์ กดเฉลยแล้วหัวกล่องคำตอบจึงเห็นได้โดยไม่ต้องเลื่อน
  const HOLD_Q = 'เลือกคำตอบของตัวเองก่อน';
  const SAVE_V = 2; // รุ่นของตำแหน่งที่จำไว้ (2 = มีขั้นทบทวนนำหน้า ลำดับขั้นจึงเลื่อนจากรุ่นแรก)
  /* แก้การจับโจทย์กับขั้นเฉพาะบท (คีย์ = ชื่อตัวสร้างโจทย์ หรือ "คลัง:หัวข้อย่อย" · ค่า = ลำดับขั้นใน steps) และภาพโน้ตของคำถามถามทั้งห้องที่ระบบหาเองไม่ได้ */
  const POOL_FIX = window.CN_TEACH_POOL || {};
  const KEYSIG = (key) => ({ clef: 'treble', key, notes: [] }), RN = (dur) => ({ keys: ['B4'], dur });
  const ASK_FIG = Object.assign({
    'abrsm/g5-pitch/4/0': { multi: [{ label: 'ต้นฉบับ', n: { clef: 'treble', notes: [{ keys: ['E5'], dur: 'w' }] } }, { label: 'A', n: { clef: 'bass', notes: [{ keys: ['E3'], dur: 'w' }] } }] },
    'abrsm/g5-transp/2/0': KEYSIG('Eb'), 'abrsm/g5-keys/2/0': KEYSIG('A'), 'band/m-inst/5/0': KEYSIG('Eb'), 'abrsm14/g1-context/2/0': KEYSIG('G'),
    'abrsm14/g1-rhythm3/1/0': { clef: 'treble', notes: [RN('q'), RN('8')], ties: [[0, 1]] },
    'abrsm14/g2-rhythm1/2/0': { multi: [{ label: '', n: { clef: 'treble', time: 'C', notes: [] } }, { label: '', n: { clef: 'treble', time: 'C|', notes: [] } }] },
    'abrsm14/g2-rhythm2/1/0': { clef: 'treble', notes: [RN('8'), RN('8'), RN('8')], tuplets: [{ start: 0, count: 3, occupied: 2 }], beam: true },
    'abrsm14/g3-rhythm2/1/0': { clef: 'treble', time: '6/8', notes: [{ keys: ['B4'], dur: 'q', dots: 1 }] },
    'abrsm/g5-rhythm/5/0': { clef: 'treble', notes: [RN('8'), RN('8'), RN('8'), RN('8'), RN('8'), RN('8')], tuplets: [{ start: 0, count: 6, occupied: 4 }], beam: true },
    'band/m-sight/2/0': { clef: 'treble', time: '2/4', notes: [RN('16'), RN('16'), RN('16'), RN('16'), RN('16'), RN('16'), RN('16'), RN('16')], beam: true },
  }, window.CN_TEACH_ASKFIG || {});
  /* สามข้อที่ครูต้องรู้ก่อนเริ่ม ใช้ทั้งบนปกและในหน้าต่างวิธีใช้ */
  const HOW = [['ฉายหน้านี้ให้นักเรียนดู', 'ต่อจอหรือโปรเจกเตอร์ แล้วกด “เต็มจอ” ด้านบน ถ้าสอนตัวต่อตัวดูจอเดียวกันได้เลย'],
    ['ทำตามแถบสีเหลือง', 'แถบนี้บอกครูว่าตอนนี้ต้องพูดหรือทำอะไร'],
    ['กดปุ่มสีเขียวด้านล่างเพื่อไปต่อ', 'บนปุ่มบอกว่าหน้าถัดไปคืออะไร กด “ย้อน” ได้ทุกเมื่อ']];
  let T = null, clockId = 0;

  /* ---------- ตัวช่วย ---------- */
  const qKey = (q) => q.id || q.q + JSON.stringify(q.notation || q.audio || '') + (q.c ? q.c[0] : '');
  const thOf = (q) => String((q.ex && q.ex.th) || q.e || '');
  function linesOf(q) {
    if (q._lines) return q._lines;
    const out = [];
    thOf(q).split('\n').map((x) => x.trim()).filter(Boolean).forEach((t) => {
      const m = t.match(/^ขั้นที่\s*\d+\s*[:：]?\s*(.*)$/);
      if (/^คำตอบ\s*[:：]?/.test(t)) out.push({ k: 'ans', t: t.replace(/^คำตอบ\s*[:：]?\s*/, '') });
      else if (/^(กฎ|วิธีฟัง|จำง่าย|หมายเหตุ|สังเกต)\s*[:：]/.test(t)) out.push({ k: 'rule', t });
      else out.push({ k: 'step', t: m ? m[1] : t });
    });
    if (!out.some((x) => x.k === 'ans')) out.push({ k: 'ans', t: String(q.choices[q.answer]) });
    return (q._lines = out);
  }
  const missText = (a) => (/^(เด็ก|นักเรียน|ผู้เรียน)/.test(a) ? esc(a) : `เด็กมัก${esc(a)}`); // จุดที่มักเข้าใจผิดในแผนการสอน เขียนไว้ทั้งแบบมีและไม่มีประธาน
  const realSteps = () => T.steps.filter((s) => !s.intro);
  const stepNo = (i) => { const s = T.steps[i]; return s && !s.intro ? realSteps().indexOf(s) + 1 : 0; };
  const hasPool = (s) => !!(s.pool.gens.length || s.pool.bank.length);
  const setN = (x) => (x.pool.gens.length ? 4 : Math.min(4, x.pool.bank.length)); // จำนวนข้อต่อรอบของชุดฝึกรวมท้ายบท
  function framesOf(s) {
    if (s.frames) return s.frames;
    const f = [];
    const runOf = (holder, n, label, extra) => Object.assign({ ph: 'you', kind: 'run', list: null, i: 0, shown: false, sum: false, round: 0, n, label, holder }, extra);
    if (s.kind === 'review') { if (hasPool(s)) f.push(runOf(s, 3, s.label || 'ทบทวน', { ph: '', review: true })); return (s.frames = f); }
    if (s.kind === 'practice') {
      f.push({ ph: 'you', kind: 'card', card: { head: 'ฝึกรวมท้ายบท', html: practiceListHTML(s), note: '', figs: [] } });
      s.practice.forEach((x, k) => f.push(runOf(x, setN(x), s.practice.length > 1 ? `ชุดที่ ${k + 1} · ${x.title}` : 'ฝึกรวมท้ายบท', { set: x })));
      return (s.frames = f);
    }
    if (s.intro) s.cards.forEach((card) => f.push({ ph: '', kind: 'card', card }));
    else {
      s.cards.forEach((card) => f.push({ ph: 'show', kind: 'card', card }));
      // ขั้นที่มีแต่ข้อจากคลังไม่กี่ข้อ: ใช้เป็นตัวอย่างก่อน เหลือจึงให้ทุกคนตอบ และเหลืออีกจึงเป็นชุดทำเอง (ไม่ถามข้อเดิมซ้ำ)
      const size = s.pool.gens.length ? 99 : s.pool.bank.length;
      if (size >= 1) f.push({ ph: 'show', kind: 'ex', n: 0, q: null, shown: 0, klass: false, revealed: false });
      s.asks.forEach((ask) => f.push({ ph: 'we', kind: 'ask', ask, shown: false }));
      if (size >= 2) f.push({ ph: 'we', kind: 'q', q: null, shown: false, n: 0 });
      if (size >= 3) f.push({ ph: 'you', kind: 'run', list: null, i: 0, shown: false, sum: false, round: 0, n: Math.min(RUN_N, size - 2) });
    }
    if (!f.length) f.push({ ph: s.intro ? '' : 'show', kind: 'card', card: { head: '', html: '<p class="muted">เรื่องนี้ยังไม่มีเนื้อหาในบทเรียน ใช้กระดานโน้ตสอนได้</p>', note: '', figs: [] } });
    return (s.frames = f);
  }
  const cur = () => (T.pos.s >= 0 && T.pos.s < T.steps.length ? framesOf(T.steps[T.pos.s])[T.pos.f] : null);
  /** สุ่มโจทย์ของขั้น ไม่ซ้ำกับที่ใช้ไปแล้วในขั้นนั้น · only = 'gen' ใช้เฉพาะตัวสร้างโจทย์ · recycle = คลังหมดแล้วให้วนใช้ข้อเดิมได้ (ปุ่มขอข้อใหม่) */
  /** โจทย์ข้อนี้อยู่ในขอบเขตที่สอนไปแล้วในขั้นนี้ไหม (lim = { clef, keys, q } จากตารางใน teach-model.js: กุญแจ โน้ตที่ใช้ได้ และรูปของตัวโจทย์ เช่นชื่อคีย์) */
  function fits(q, lim) {
    if (!lim) return true;
    if (lim.q && !new RegExp(lim.q).test(String(q.q))) return false;
    if (!lim.clef && !lim.keys.length) return true;
    const n = q.notation; if (!n || n.multi || !Array.isArray(n.notes)) return false;
    if (lim.clef && n.clef !== lim.clef) return false;
    return !lim.keys.length || n.notes.every((x) => !x.keys || x.keys.every((k) => lim.keys.includes(k)));
  }
  function drawQ(s, only, recycle) {
    const X = C(), pool = s.pool, lims = pool.only || {}; s.used = s.used || new Set();
    const gens = pool.gens, bank = only === 'gen' && gens.length ? [] : pool.bank;
    const fresh = bank.filter((q) => !s.used.has(qKey(q)));
    const fromGen = () => { for (let t = 0; t < 60; t++) { let q = null; const g = Music.pick(gens); try { q = Music.GEN[g](); } catch (e) { q = null; } if (!q || !q.c || q.c.length < 2 || !fits(q, lims[g])) continue; const k = qKey(q); if (s.used.has(k) && t < 40) continue; s.used.add(k); return q; } return null; };
    let q = null;
    if (gens.length && (only === 'gen' || !fresh.length || Math.random() < 0.65)) q = fromGen();
    if (!q && fresh.length) { q = Music.pick(fresh); s.used.add(qKey(q)); }
    if (!q && gens.length) q = fromGen();
    if (!q && recycle && bank.length) q = Music.pick(bank);
    if (!q || !q.c || q.c.length < 2) return null;
    const out = X.prepare({ ...q }); out._step = Math.max(0, Math.min(T.steps.length - 1, T.pos.s));
    // ตัวเลือกที่เป็นชื่อบรรทัดในภาพ (A B C D): เรียงตามภาพ ไม่สลับ บนจอจึงเป็น ก A · ข B · ค C · ง D ไม่ใช่ "ตอบ ค คือ A"
    const labs = out.notation && out.notation.multi ? out.notation.multi.map((m) => String(m.label || '')) : null;
    if (labs && out.choices.every((ch) => labs.includes(String(ch)))) { const right = out.choices[out.answer]; out.choices = out.choices.slice().sort((x, y) => labs.indexOf(String(x)) - labs.indexOf(String(y))); out.answer = out.choices.indexOf(right); }
    else {
      // ตัวเลือกที่ต่างกันแค่ตัวเลข (1 2 3 4 · Bar 1 ถึง Bar 4 · 2 จังหวะ): เรียงจากน้อยไปมากแบบข้อสอบจริง อ่านบนจอง่ายกว่าสลับ
      const parts = out.choices.map((ch) => String(ch).match(/^(\D*)(\d+(?:\.\d+)?)(\D*)$/));
      if (parts.every((m) => m && m[1] === parts[0][1] && m[3] === parts[0][3]) && new Set(out.choices.map(String)).size === out.choices.length) { const right = out.choices[out.answer]; out.choices = out.choices.slice().sort((x, y) => parseFloat(String(x).replace(/^\D*/, '')) - parseFloat(String(y).replace(/^\D*/, ''))); out.answer = out.choices.indexOf(right); }
    }
    return out;
  }

  /* ---------- เปิดหน้า ---------- */
  const onRoute = (cid, uid, demo) => { const [a, b, c2, d] = location.hash.replace(/^#\/?/, '').split('/'); return demo ? a === 'deck-demo' && b === cid : a === 'admin' && b === 'deck' && c2 === cid && d === uid; };
  async function open(cid, uid, demo) {
    const X = C(), c = X.courseById(cid);
    const u = c && (uid ? c.units.find((x) => x.id === uid) : c.units.find((x) => x.lesson));
    if (!c || !u || !u.lesson || !TM()) return X.go(demo ? '#/teachers' : '#/admin/teach');
    const id = cid + '/' + u.id + (demo ? '/d' : '');
    if (T && T.id === id) { if (T.startAt && !clockId) startClock(); return draw(); }
    stopClock(); T = null;
    document.body.dataset.side = 'teacher';
    X.$app.innerHTML = '<main class="tc"><p class="tc-loading">กำลังเปิดชุดสอน…</p></main>';
    if (!demo) { try { await S().loadCourseAdmin(cid); } catch (e) { /* ไม่ได้คลังข้อสอบ ยังใช้ตัวสร้างโจทย์ได้ */ } }
    if (!onRoute(cid, uid || u.id, demo) && !(demo && onRoute(cid, null, true))) return;
    const p = X.planOf(cid, u.id);
    const M = TM().build(c, u, p, { gen: Music.GEN, banks: window.BANKS || {}, pool: POOL_FIX, askFig: ASK_FIG });
    const first = Math.max(0, M.steps.findIndex((s) => !s.intro));
    const kept = demo ? null : get('cn_tc_' + cid + '/' + u.id), saved = kept && kept.v === SAVE_V ? kept : {};
    const lastReal = M.steps.length - 1;
    T = { id, c, u, p, demo: !!demo, M, steps: M.steps, first, pos: { s: -1, f: 0 }, notes: get('cn_tc_notes') !== false, board: null, mins: +get('cn_tc_mins') || 50, startAt: 0, used: 0,
      from: saved.next > first && saved.next <= lastReal && !saved.all ? saved.next : first, saved, doneTo: -1, to: 0, passedStop: false, log: {}, endAt: 0,
      K: { title: c.short || c.title, sub: u.title, qs: [], idx: -1, shown: false, back: location.hash, demo: !!demo, coach: true } };
    T.to = M.stopAt(T.mins, T.from);
    if (!demo) put('cn_tk_last', { c: cid, u: u.id });
    draw();
  }
  function stopClock() { clearInterval(clockId); clockId = 0; }
  function startClock() {
    stopClock();
    clockId = setInterval(() => { const el = $('tcClock'); if (!T || !el) return stopClock(); el.innerHTML = clockHTML(); el.className = 'tc-clock' + clockCls(); }, 1000);
  }
  const elapsed = () => (T.startAt ? Math.floor(((T.endAt || Date.now()) - T.startAt) / 1000) : 0);
  const mmss = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  const clockHTML = () => (T.startAt ? `<span aria-hidden="true">⏱</span> ${mmss(elapsed())} / ${T.mins} นาที${T.demo ? '' : `<span class="tc-pace"> · คาบนี้ถึงเรื่องที่ ${stepNo(T.to)}</span>`}` : `คาบ ${T.mins} นาที`);
  const clockCls = () => { if (!T.startAt) return ''; const left = T.mins * 60 - elapsed(); return left < 0 ? ' over' : left <= 300 ? ' near' : ''; };

  /* ---------- เดินหน้า ถอยหลัง ---------- */
  function save() {
    if (!T || T.demo) return;
    const last = T.steps.length - 1, next = Math.min(last, Math.max(T.first, T.doneTo + 1));
    put('cn_tc_' + T.c.id + '/' + T.u.id, { v: SAVE_V, next, at: new Date().toISOString(), mins: T.mins, all: T.doneTo >= last });
  }
  function pushK(q, shown) {
    const K = T.K;
    if (!q || q._done) { K.idx = -1; K.shown = false; return; }
    if (q._k === undefined) { K.qs.push(q); q._k = K.qs.length - 1; }
    K.idx = q._k; K.shown = !!shown;
  }
  /** โจทย์ที่ทั้งห้องกำลังตอบในเฟรมนี้ (ไม่มี = null) */
  function classQ(fr) {
    if (!fr) return null;
    if (fr.kind === 'q') return fr.q;
    if (fr.kind === 'run') return fr.sum || !fr.list ? null : fr.list[fr.i];
    if (fr.kind === 'ex') return fr.klass ? fr.q : null;
    return null;
  }
  const shownOf = (fr) => (fr.kind === 'ex' ? fr.revealed : fr.shown);
  function prep(fr, s) {
    // ขั้นที่มีข้อจากคลังไม่กี่ข้อ: ถ้าครูกด "อีกตัวอย่าง" จนข้อหมด ช่วงถัดไปใช้ข้อเดิมซ้ำได้ ดีกว่าขึ้นจอว่าไม่มีโจทย์
    if (fr.kind === 'ex' && !fr.q) { const o = s.pool.gens.length ? 'gen' : ''; fr.q = drawQ(s, o) || drawQ(s, o, true); fr.n = 1; fr.shown = 0; fr.klass = false; fr.revealed = false; }
    if (fr.kind === 'q' && !fr.q) { fr.q = drawQ(s) || drawQ(s, '', true); fr.shown = false; fr.n = 1; }
    if (fr.kind === 'run' && !fr.list) { const h = fr.holder || s; fr.list = []; for (let i = 0; i < (fr.n || RUN_N); i++) { const q = drawQ(h, '', fr.round > 0); if (q) fr.list.push(q); } if (!fr.list.length) { const q = drawQ(h, '', true); if (q) fr.list.push(q); } fr.i = 0; fr.shown = false; fr.sum = false; fr.round++; }
  }
  function enter() {
    Music.stop();
    const fr = cur();
    if (fr) { prep(fr, T.steps[T.pos.s]); const q = classQ(fr); pushK(q, q ? shownOf(fr) : false); }
    else { T.K.idx = -1; T.K.shown = false; }
    draw();
    const st = document.querySelector('.tc-stage'); if (st) st.scrollTop = 0; window.scrollTo(0, 0);
  }
  /** กดปุ่มหลัก: เปิดขั้นถัดไปของเฟรม ถ้าเฟรมจบแล้วคืน false */
  function advance(fr) {
    if (fr.kind === 'ask') { if (!fr.shown) { fr.shown = true; return true; } return false; }
    if (fr.kind === 'ex') {
      if (!fr.q) return false;
      if (fr.klass) { if (!fr.revealed) { fr.revealed = true; T.K.shown = true; return true; } return false; }
      if (fr.shown < linesOf(fr.q).length) { fr.shown++; return true; }
      return false;
    }
    if (fr.kind === 'q') { if (fr.q && !fr.shown) { fr.shown = true; T.K.shown = true; return true; } return false; }
    if (fr.kind === 'run') {
      if (!fr.list || !fr.list.length || fr.sum) return false;
      if (!fr.shown) { fr.shown = true; T.K.shown = true; return true; }
      fr.list[fr.i]._done = true;
      if (fr.i < fr.list.length - 1) { fr.i++; fr.shown = false; pushK(fr.list[fr.i], false); return true; }
      fr.sum = true; pushK(null); return true;
    }
    return false;
  }
  function leaveFrame(fr) { const q = fr && classQ(fr); if (q && shownOf(fr)) q._done = true; }
  function next() {
    if (!T) return;
    const p = T.pos, n = T.steps.length;
    if (p.s === -1) return begin();
    if (p.s >= n) return;
    const s = T.steps[p.s], fs = framesOf(s), fr = fs[p.f];
    if (fr.kind === 'cut') return;
    if (advance(fr)) return draw();
    leaveFrame(fr);
    if (p.f < fs.length - 1) { p.f++; return enter(); }
    if (s.kind === 'review') { p.s = afterReview(); p.f = 0; return enter(); }
    T.doneTo = Math.max(T.doneTo, p.s); save();
    if (T.demo && stepNo(p.s) >= DEMO_STEPS && p.s < n - 1) { p.s = n; return enter(); }
    if (p.s === T.to && p.s < n - 1 && !T.passedStop && T.startAt) { T.passedStop = true; p.s = n; return enter(); }
    if (p.s < n - 1) { p.s++; p.f = 0; return enter(); }
    p.s = n; enter();
  }
  function prev() {
    if (!T) return;
    const p = T.pos;
    if (p.s === -1) return;
    if (p.s >= T.steps.length) { const i = Math.max(0, Math.min(T.steps.length - 1, T.doneTo >= 0 ? T.doneTo : T.from)); p.s = i; p.f = framesOf(T.steps[i]).length - 1; return enter(); }
    leaveFrame(cur());
    if (p.f > 0) { p.f--; return enter(); }
    let i = p.s - 1;
    if (T.steps[p.s] && p.s === afterReview() && T.steps[0].kind === 'review') i = 0; // ขั้นแรกของคาบ: ย้อนไปขั้นทบทวน ไม่ใช่ขั้นก่อนหน้าในบท
    while (i >= 0 && T.steps[i].kind === 'review' && !hasPool(T.steps[i])) i--;
    if (i >= 0) { p.s = i; p.f = framesOf(T.steps[i]).length - 1; return enter(); }
    p.s = -1; enter();
  }
  /** ขั้นที่สอนต่อจากการทบทวน: คาบแรกของบทคือขั้นถัดไป (ภาพรวมหรือขั้นที่ 1) คาบต่อ ๆ ไปคือขั้นที่ค้างไว้ */
  const afterReview = () => (T.from !== T.first ? T.from : Math.min(T.steps.length - 1, T.steps[0] && T.steps[0].kind === 'review' ? 1 : 0));
  /** โจทย์ของขั้นที่สอนไปแล้วในบทนี้ ใช้ทบทวนตอนเปิดคาบที่สองเป็นต้นไป */
  function poolBefore(to) {
    const gens = [], bank = [], only = {};
    for (let i = T.first; i < to; i++) { const pl = T.steps[i].pool; pl.gens.forEach((g) => { if (!gens.includes(g)) gens.push(g); if (pl.only && pl.only[g]) only[g] = pl.only[g]; else delete only[g]; }); pl.bank.forEach((q) => { if (!bank.includes(q)) bank.push(q); }); }
    return { gens, bank, sets: [], only };
  }
  function begin(restart) {
    if (restart) { T.from = T.first; T.to = T.M.stopAt(T.mins, T.from); }
    if (!T.startAt) { T.startAt = Date.now(); startClock(); }
    // เปิดคาบด้วยการทบทวน 3 ข้อ: คาบแรกของบทใช้ชุดฝึกของบทก่อน คาบต่อ ๆ ไปใช้โจทย์ของขั้นที่สอนไปแล้วในบทนี้ ถ้าไม่มีโจทย์ให้ทบทวนก็ข้ามไปเลย
    const rv = T.steps[0] && T.steps[0].kind === 'review' ? T.steps[0] : null, resume = T.from !== T.first;
    if (rv) { rv.pool = resume ? poolBefore(T.from) : Object.assign({ only: {} }, rv.review); rv.label = resume ? 'ทบทวนคาบก่อน' : `ทบทวนบทก่อน${rv.prev ? ' · ' + rv.prev : ''}`; rv.frames = null; rv.used = null; }
    T.pos = { s: rv && hasPool(rv) ? 0 : rv ? afterReview() : (T.steps[0] && T.steps[0].intro && !resume ? 0 : T.from), f: 0 };
    enter();
  }
  function goStep(i, ph) {
    if (!T || i < 0 || i >= T.steps.length) return;
    if (T.demo && stepNo(i) > DEMO_STEPS) return;
    leaveFrame(cur());
    if (!T.startAt) { T.startAt = Date.now(); startClock(); }
    const fs = framesOf(T.steps[i]); let f = 0;
    if (ph) { const k = fs.findIndex((x) => x.ph === ph); if (k < 0) return; f = k; }
    T.pos = { s: i, f }; enter();
  }

  /* ---------- ชิ้นส่วนของหน้าจอ ---------- */
  const figHTML = (cls, extra) => `<div class="staff ${cls}" data-tcfig="${extra || ''}"></div>`;
  function choicesHTML(q, shown, big) {
    return `<div class="tc-choices${big ? ' big' : ''}">${q.choices.map((ch, i) => `<div class="tc-ch ${shown ? (i === q.answer ? 'right' : 'dim') : ''}"><span>${LETTERS[i] || i + 1}</span><b>${esc(ch)}</b></div>`).join('')}</div>`;
  }
  /** คีย์เปียโนที่ไฮไลต์โน้ตของตัวอย่าง (เฉพาะภาพที่เป็นระดับเสียงไม่กี่ตัว) */
  function exPiano(q, done) {
    const n = q.notation, tap = TAP(); if (!n || !tap || n.multi || !Array.isArray(n.notes)) return '';
    let sc = null; try { sc = tap.score(n); } catch (e) { sc = null; }
    if (!sc || sc.kind === 'rhythm') return '';
    const mids = []; sc.ev.forEach((e) => (e.notes || []).forEach((m) => { if (!mids.includes(m)) mids.push(m); }));
    if (!mids.length || mids.length > 8) return '';
    const lo = Math.min(...mids), hi = Math.max(...mids), start = 12 * Math.floor(lo / 12); if (hi - start > 24) return '';
    const lab = {};
    if (!n.key) n.notes.forEach((x) => { if (x && x.keys && !x.rest && !x.ghost && !x.hideAcc) x.keys.forEach((k) => { try { lab[Music.midi(k)] = Music.pretty(k.replace(/-?\d+$/, '')); } catch (e) { /* ชื่อโน้ตแปลก ไม่ติดป้าย */ } }); });
    const whites = hi - start >= 12 ? 15 : 8;
    // โจทย์ที่ถามชื่อโน้ต: คีย์ที่ระบายสีคือคำตอบ จึงยังไม่ระบายจนกว่าจะเปิดคำตอบ
    const names = Object.values(lab).map((x) => String(x).split(/[\s(]/)[0]), ans = String(q.choices ? q.choices[q.answer] : q.answer || '');
    const on = done || (mids.length > 1 && !(names.length && names.every((x) => ans.includes(x))));
    return `<div class="tc-keys" style="max-width:${whites * 36}px">${tap.pianoHTML({ lo: start, whites, key: (m) => (on && mids.includes(m) ? { cls: 'tc-on', lab: lab[m] || '', aria: lab[m] || 'โน้ตของตัวอย่าง' } : {}) })}</div>`;
  }
  const twoNotes = (q) => { const n = q.notation; if (!n || n.multi || !Array.isArray(n.notes)) return null; const ks = n.notes.filter((x) => x && x.keys && !x.rest && !x.bar); return ks.length === 2 && ks.every((x) => x.keys.length === 1) && !n.key ? ks.map((x) => x.keys[0]) : null; };
  const BOTH = '<button class="tc-pill" data-tc="both">▶ ฟังพร้อมกัน</button>';
  /** ภาพโน้ตและปุ่มฟังของโจทย์ · away = ปุ่มฟังของภาพไปอยู่ในกล่องคำตอบ (โจทย์ที่ทั้งห้องตอบ: กดเฉลยแล้วตัวเลือกต้องไม่ถูกดันลง) */
  function qMedia(q, listen, away) {
    return `${q.notation ? figHTML(listen ? 'lesson-staff tc-qstaff' : 'tc-qstaff', 'q') : ''}
      ${q.audio ? '<div class="tc-audio"><button class="btn" data-tc="audio">▶ ฟังเสียง</button><span class="tc-mute">กดฟังซ้ำได้</span></div>' : ''}
      ${listen && !away && twoNotes(q) ? BOTH : ''}`;
  }
  function exHTML(fr, s) {
    const q = fr.q;
    if (!q) return '<h1>เรื่องนี้ไม่มีโจทย์ตัวอย่าง</h1><p class="tc-sub">ใช้กระดานโน้ตทำตัวอย่างให้ดูได้</p>';
    if (fr.klass) return classHTML(q, fr.revealed, `ตัวอย่างที่ ${fr.n} ให้ทุกคนตอบ`);
    const lines = linesOf(q);
    const no = (i) => (lines[i].k === 'ans' ? '✓' : lines[i].k === 'rule' ? '!' : i + 1 - lines.slice(0, i).filter((x) => x.k === 'rule').length);
    const wait = (i) => (lines[i].k === 'ans' ? 'คำตอบคืออะไร' : i === 0 ? 'เริ่มจากตรงไหนดี' : 'แล้วทำอะไรต่อ');
    const text = (l) => `${l.k === 'ans' ? '<b>คำตอบ</b> ' : ''}${esc(l.t)}`;
    return `<p class="tc-label">ตัวอย่างข้อที่ ${fr.n}</p><h1>${esc(q.q)}</h1>
      <div class="tc-ex${q.notation || q.audio ? (q.notation && q.notation.multi ? ' nofig' : '') : ' nofig'}">
        ${q.notation || q.audio ? `<div class="tc-exfig">${qMedia(q, true)}</div>` : ''}
        <ol class="tc-steps">${lines.map((l, i) => (i < fr.shown ? `<li class="${l.k}"><i>${no(i)}</i><span>${text(l)}</span></li>`
          : `<li class="${l.k} ${i === fr.shown ? 'next' : 'ghost'}"><i>${no(i)}</i><span>${i === fr.shown ? `<em>${wait(i)}</em>` : ''}<span class="tc-later" aria-hidden="true">${text(l)}</span></span></li>`)).join('')}</ol>
      </div>
      ${exPiano(q, fr.shown >= lines.length)}`;
  }
  function classHTML(q, shown, label) {
    const X = C();
    return `<p class="tc-label">${esc(label)}</p><h1>${esc(q.q)}</h1>
      ${qMedia(q, shown, true)}
      ${choicesHTML(q, shown, true)}
      ${shown ? `<div class="tc-answer"><div class="tc-alisten">${twoNotes(q) ? BOTH : ''}</div><b class="tc-ahead">คำตอบ: ${LETTERS[q.answer] || q.answer + 1} · ${esc(q.choices[q.answer])}</b>${X.explainHTML ? X.explainHTML(q, true) : ''}</div>` : `<p class="tc-hold">${HOLD_Q}</p>`}`;
  }
  /** คำเฉลยของคำถามถามทั้งห้องอยู่ในหน้าตั้งแต่ก่อนกดเฉลย แต่มองไม่เห็น (จองที่ไว้) กดเฉลยแล้วคำถามจึงไม่ขยับและไม่เปลี่ยนขนาด */
  function askHTML(fr) {
    const a = fr.ask;
    return `<p class="tc-label">ถามทั้งห้อง</p><div class="tc-askq">${a.q}</div>
      ${a.fig ? `<div class="tc-askfig">${figHTML('lesson-staff', 'ask')}</div>` : a.about ? '<p class="tc-hold"><button class="tc-pill" data-tc="board">เปิดกระดานโน้ต</button> เขียนโน้ตของคำถามนี้ให้ทุกคนเห็น</p>' : ''}
      <div class="tc-slot">${fr.shown ? '<div class="tc-answer">' : '<p class="tc-hold">คิดก่อน แล้วลองตอบ</p><div class="tc-answer tc-ghost" aria-hidden="true">'}<p class="tc-alabel">เฉลย</p>${a.a}</div></div>`;
  }
  function runHTML(fr, s) {
    if (!fr.list || !fr.list.length) return '<h1>เรื่องนี้ไม่มีโจทย์ให้ฝึก</h1>';
    if (fr.sum) {
      const rows = fr.list.map((q) => ({ q, r: T.log[q._k] }));
      const any = rows.some((x) => x.r);
      return `<p class="tc-label">${esc(fr.label || 'นักเรียนฝึก')} · จบชุด</p><h1>${any ? 'ผลของห้องในชุดนี้' : 'จบชุดนี้แล้ว'}</h1>
        ${any ? `<div class="tc-sum">${rows.map((x, i) => `<div class="tc-sumrow"><span>ข้อ ${i + 1}</span><div class="tc-track"><i style="width:${x.r ? Math.round((x.r.ok / x.r.n) * 100) : 0}%"></i></div><em>${x.r ? `ถูก ${x.r.ok}/${x.r.n}` : 'ไม่มีคนตอบ'}</em></div>`).join('')}</div>
          <p class="tc-sub">${rows.some((x) => x.r && x.r.ok / x.r.n < 0.6) ? 'มีข้อที่ถูกไม่ถึง 60% ทำตัวอย่างเรื่องนี้ให้ดูอีกข้อ แล้วให้ทำอีกชุด' : 'ห้องตอบได้ดี ไปเรื่องถัดไปได้'}</p>` : '<p class="tc-sub">ถ้าให้นักเรียนตอบจากมือถือหรือนับมือ ตรงนี้จะสรุปให้ว่าข้อไหนห้องตอบถูกกี่คน</p>'}
        <div class="tc-inline"><button class="btn" data-tc="again">ทำอีกชุด ${fr.n || RUN_N} ข้อ</button>${fr.holder ? '' : '<button class="btn" data-tc="phase" data-ph="show">กลับไปอธิบายอีกรอบ</button>'}</div>`;
    }
    return classHTML(fr.list[fr.i], fr.shown, `${fr.label || 'นักเรียนฝึก'} · ข้อ ${fr.i + 1} จาก ${fr.list.length}`);
  }
  /** สไลด์เปิดขั้นฝึกรวม: บอกว่าโจทย์มาจากชุดไหนของบท (ชุดที่ยังไม่ได้ใช้ในขั้นไหน และชุดทบทวนรวมของบท) ชื่อชุดบางชุดมีจำนวนข้อของฉบับเต็มอยู่ด้วย จึงบอกจำนวนข้อต่อรอบให้ชัด */
  function practiceListHTML(s) {
    const P = s.practice;
    return `<p>เรียนครบทุกเรื่องแล้ว มาทำโจทย์รวมของบทนี้กัน</p>
      ${P.length === 1 ? `<p>โจทย์สุ่มจากชุด <b>${esc(P[0].title)}</b> ครั้งละ ${setN(P[0])} ข้อ ทำอีกชุดได้ไม่จำกัด</p>`
        : `<p>โจทย์สุ่มจากชุดต่อไปนี้ ชุดละ 4 ข้อ ทำซ้ำได้ไม่จำกัด</p><ol class="tc-sets">${P.map((x) => `<li><b>${esc(x.title)}</b></li>`).join('')}</ol>`}`;
  }
  function cardHTML(fr, s) {
    const cd = fr.card, fs = framesOf(s).filter((x) => x.kind === 'card'), k = fs.indexOf(fr);
    return `${cd.head ? `<p class="tc-label">${esc(cd.head)}</p>` : ''}<div class="lesson-body tc-body${cd.dense ? ' dense' : ''}">${cd.html}</div>${fs.length > 1 ? `<p class="tc-count">สไลด์ ${k + 1} จาก ${fs.length}</p>` : ''}`;
  }
  function coverHTML() {
    const X = C(), c = T.c, u = T.u, p = T.p, rs = realSteps(), n = rs.length;
    const toNo = stepNo(T.to), fromNo = stepNo(T.from), resume = T.from !== T.first;
    let sessions = 0; for (let i = T.first; i < T.steps.length; ) { i = T.M.stopAt(T.mins, i) + 1; sessions++; if (sessions > 30) break; }
    const plan = `บทนี้มี ${n} เรื่อง${p ? ` แผนของทั้งบท ${p.t} นาที` : ''} คาบ ${T.mins} นาที${resume ? ` เริ่มที่เรื่องที่ ${fromNo} ` : ''}ควรสอนถึง <b>เรื่องที่ ${toNo} ${esc(T.steps[T.to].title)}</b>${T.to < T.steps.length - 1 ? ` คาบหน้าเริ่มเรื่องที่ ${toNo + 1}` : ' จบบทได้ในคาบนี้'}${resume ? '' : ` ทั้งบทใช้ราว ${sessions} คาบ`}`;
    return `<div class="tc-cover"><div class="tc-cv1"><p class="tc-kicker">${esc(c.short || c.title)}${/^บทที่/.test(u.title) ? '' : ` · บทที่ ${c.units.indexOf(u) + 1}`}${T.demo ? ' · ตัวอย่าง' : ''}</p><h1 class="tc-title">${esc(u.title)}</h1>
      ${p ? `<p class="tc-sub">เมื่อจบบทนี้ นักเรียนจะ</p><ol class="tc-goals">${p.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ol>` : u.desc ? `<p class="tc-sub">${esc(u.desc)}</p>` : ''}
      ${resume ? `<p class="tc-resume">คาบที่แล้ว${T.saved.at ? ` (${new Date(T.saved.at).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })})` : ''} สอนถึงเรื่องที่ ${fromNo - 1} เครื่องนี้จำไว้ให้</p>` : ''}
      <details class="tc-plan"${T.setOpen ? ' open' : ''}><summary><b>คาบนี้ ${T.mins} นาที</b> สอนถึงเรื่องที่ ${toNo} <u>เปลี่ยนเวลา</u></summary>
        <div class="tc-mins">${MINS.map((m) => `<button data-tc="mins" data-m="${m}" class="${m === T.mins ? 'on' : ''}">${m}</button>`).join('')}<label>อื่น ๆ <input id="tcMin" type="number" inputmode="numeric" min="15" max="240" value="${MINS.includes(T.mins) ? '' : T.mins}" placeholder="นาที"></label></div>
        <p class="tc-planline">${plan}</p></details>
      ${p && p.prep && p.prep.length ? `<p class="tc-prep"><b>เตรียมก่อนสอน</b> ${p.prep.map(esc).join(' · ')}</p>` : ''}${T.M.looseAsk.length ? `<p class="tc-prep"><b>คำถามชวนคิดของบทนี้</b> ${T.M.looseAsk.map(esc).join(' · ')}</p>` : ''}</div>
      <div class="tc-cv2"><section class="tc-how"><p class="tc-label">หน้านี้ใช้อย่างไร</p><ol>${HOW.map(([h, t]) => `<li><b>${h}</b><span>${t}</span></li>`).join('')}</ol></section>
        <section class="tc-toc"><p class="tc-label">เรื่องในบทนี้</p><ol>${rs.map((x, i) => `<li><span>${esc(x.title)}</span><em>${T.demo && i + 1 > DEMO_STEPS ? 'ในบัญชีครู' : `ราว ${x.mins} นาที`}</em></li>`).join('')}</ol></section></div></div>`;
  }
  function endHTML() {
    const X = C(), c = T.c, u = T.u, p = T.p, n = T.steps.length, last = n - 1;
    if (T.demo) return `<p class="tc-kicker">ตัวอย่างจบที่ตรงนี้</p><h1 class="tc-title">ชุดสอนฉบับเต็มของบทนี้มี ${realSteps().length} เรื่อง</h1>
      <p class="tc-sub">บัญชีครูเปิดชุดสอนได้ทุกบทในทุกคอร์ส ทุกเรื่องมีสไลด์ ตัวอย่างโจทย์ คำถามถามทั้งห้อง โจทย์ให้ฝึก และคำแนะนำครู พิมพ์เป็น PDF ได้</p>
      <div class="tc-acts"><a class="btn primary big" href="#/teachers/join">สมัครบัญชีครูฟรี</a><button class="btn" data-tc="back">กลับไปดูตัวอย่างต่อ</button></div>`;
    const done = T.doneTo, all = done >= last, doneNo = done >= 0 ? stepNo(done) : 0, nextI = Math.min(last, Math.max(T.first, done + 1));
    const rows = Object.keys(T.log).map((k) => T.log[k]).filter((r) => r.n > 0);
    const weak = rows.filter((r) => r.ok / r.n < 0.6);
    const first = u.sets.find((x) => !x.exam && X.printable(x)) || u.sets.find((x) => X.printable(x));
    const nextU = c.units.slice(c.units.indexOf(u) + 1).find((x) => x.lesson);
    return `<p class="tc-kicker">จบคาบ${T.startAt ? ` · ใช้เวลา ${Math.round(elapsed() / 60)} นาที` : ''}</p>
      <h1 class="tc-title">${all ? 'สอนจบบทนี้แล้ว' : doneNo ? `คาบนี้สอนถึงเรื่องที่ ${doneNo} ${esc(T.steps[done].title)}` : 'ยังไม่ได้สอนจบเรื่องไหน'}</h1>
      ${all ? '' : `<p class="tc-sub">คาบหน้าเริ่มที่ <b>เรื่องที่ ${stepNo(nextI)} ${esc(T.steps[nextI].title)}</b> เครื่องนี้จำไว้ให้แล้ว เปิดชุดสอนบทนี้ครั้งหน้าจะขึ้นปุ่มสอนต่อ</p>`}
      <div class="tc-endgrid">
        <section><p class="tc-label">ผลของห้องในคาบนี้</p>
          ${rows.length ? `<p class="tc-sub">ถามทั้งห้อง ${rows.length} ข้อ ถูกเฉลี่ย ${Math.round((rows.reduce((a, r) => a + r.ok / r.n, 0) / rows.length) * 100)}%</p>
            ${weak.length ? `<p class="tc-weakh">ข้อที่ห้องตอบถูกไม่ถึง 60% ควรทบทวนต้นคาบหน้า</p><ul class="tc-weak">${weak.map((r) => `<li><b>${stepNo(r.step) ? `เรื่องที่ ${stepNo(r.step)}` : 'ทบทวน'}</b> ${esc(String(r.q).slice(0, 110))} <em>ถูก ${r.ok}/${r.n}</em><br><span>คำตอบ: ${esc(r.at)}</span></li>`).join('')}</ul>` : '<p class="tc-sub">ไม่มีข้อไหนที่ห้องตอบถูกต่ำกว่า 60%</p>'}
            ${PAGES['admin/classlog'] ? '<p><a class="btn sm" href="#/admin/classlog">ดูสรุปผลทั้งห้อง พิมพ์เก็บได้</a></p>' : ''}`
            : '<p class="tc-sub">คาบนี้ยังไม่มีข้อที่ทั้งห้องตอบจากมือถือหรือนับมือ ครั้งหน้าเมื่อถึงโจทย์ ให้กด “ให้นักเรียนตอบจากมือถือ” หรือ “นับมือ” แล้วตรงนี้จะสรุปว่าข้อไหนห้องตอบผิดมาก</p>'}</section>
        <section><p class="tc-label">สั่งงานต่อ</p>
          ${p ? `<p class="tc-sub"><b>การบ้านที่แนะนำ</b> ${esc(p.hw)}<br><b>เกณฑ์ผ่าน</b> ${esc(p.pass)}</p>` : ''}
          <div class="tc-acts col">${!first ? '' : first.exam && PAGES['admin/exams'] ? `<a class="btn primary" href="#/admin/paper/${c.id}/${first.id}">เปิดข้อสอบฉบับพิมพ์</a>` : `<button class="btn primary" data-tc="sheet" data-set="${first.id}">พิมพ์ใบงานพร้อมเฉลย</button>`}
            ${PAGES['admin/groups'] ? '<a class="btn" href="#/admin/homework/new">สั่งการบ้านให้กลุ่ม</a>' : ''}${PAGES['admin/practice'] ? '<a class="btn" href="#/admin/practice">ทำใบซ้อมส่งทาง LINE</a>' : ''}</div></section>
      </div>
      <div class="tc-acts">${all ? '' : `<button class="btn" data-tc="resume">สอนต่อเรื่องที่ ${stepNo(nextI)} เลย</button>`}<button class="btn" data-tc="back">ย้อนกลับไปเรื่องล่าสุด</button>
        ${all && nextU ? `<a class="btn" href="#/admin/deck/${c.id}/${nextU.id}">ไปชุดสอนบทถัดไป</a>` : ''}<a class="btn ghost" href="#/admin/teach">กลับไปเลือกบท</a></div>`;
  }
  const liveOn = () => !!(HOOKS.liveOn && HOOKS.liveOn());
  /** ครูต้องทำอะไรกับหน้านี้ (ประโยคเดียว เริ่มด้วยคำกริยา) */
  function coachText(fr, s) {
    if (fr.kind === 'card') {
      if (s.kind === 'practice') return 'บอกนักเรียนว่าจะทำโจทย์รวมของบทนี้ แล้วกดปุ่มสีเขียวเพื่อเริ่ม';
      const h = fr.card.html;
      if (/tp-try|hm-write/.test(h)) return 'ให้นักเรียนออกมาลองกดเองบนจอ แล้วถามว่ารู้ได้อย่างไร';
      if (/lesson-staff/.test(h)) return 'อธิบายจากภาพโน้ต แล้วกด ▶ ใต้ภาพให้นักเรียนฟังเสียง';
      return 'อ่านสไลด์นี้ไปพร้อมกัน แล้วอธิบายด้วยคำของครูเอง';
    }
    if (fr.kind === 'ask') return fr.shown ? 'ชมคนที่ตอบถูก แล้วอธิบายเหตุผลสั้น ๆ' : 'อ่านคำถามให้ทั้งห้องฟัง รอให้นักเรียนตอบก่อน แล้วค่อยกด “ดูคำตอบ”';
    if (fr.kind === 'ex') {
      if (!fr.q) return 'ใช้กระดานโน้ตทำตัวอย่างให้ดู';
      if (!fr.klass) return fr.shown === 0 ? 'อ่านโจทย์ แล้วถามนักเรียนว่าควรเริ่มจากตรงไหน จากนั้นกดเปิดวิธีคิดทีละบรรทัด'
        : fr.shown < linesOf(fr.q).length ? 'อธิบายบรรทัดนี้ แล้วถามว่าต่อไปต้องทำอะไร ก่อนกดเปิดบรรทัดถัดไป' : 'ถามว่ามีใครยังงงไหม ถ้ายังมี กด “ขออีกข้อ” แล้วทำให้ดูใหม่';
    }
    if (fr.kind === 'run' && fr.sum) return 'ดูว่าห้องพร้อมไปต่อไหม ถ้ายังตอบผิดกันมาก กด “ทำอีกชุด”';
    return shownOf(fr) ? 'ให้คนที่ตอบถูกเล่าวิธีคิด แล้วเลื่อนดูคำอธิบายด้วยกัน' : `ให้ทุกคนเลือกคำตอบ ${liveOn() ? 'รอจนตอบครบ' : 'ยกมือหรือตอบปากเปล่าก็ได้'} แล้วค่อยกด “ดูคำตอบ”`;
  }
  function coachHTML(fr, s) {
    if (!T.notes) return '';
    const tips = [];
    if (fr.kind !== 'run' && !s.intro) {
      s.note.miss.slice(0, 2).forEach(([a, b]) => tips.push(`<li><b>ระวัง</b> ${missText(a)} ${esc(b)}</li>`));
      s.note.ask.slice(0, 1).forEach((t) => tips.push(`<li><b>ถามต่อ</b> ${esc(t)}</li>`));
    }
    const full = fr.kind === 'card' && fr.card.note ? `<details class="tc-full"><summary>อ่านเนื้อหาเต็มของสไลด์นี้</summary><div class="lesson-body">${fr.card.note}</div></details>` : '';
    return `<section class="tc-coach" aria-label="คำแนะนำสำหรับครู"><span class="tc-cl">ครูทำตอนนี้</span>
      <div class="tc-cb"><p class="tc-do">${coachText(fr, s)}</p>${tips.length ? `<ul>${tips.join('')}</ul>` : ''}${full}${s.code ? `<p class="tc-code">ตัวชี้วัด ${esc(s.code)}</p>` : ''}</div>
      <button class="tc-hide" data-tc="notes" title="ซ่อนคำแนะนำครู (คีย์ N)">ซ่อน</button></section>`;
  }
  /** ช่องให้นักเรียนตอบ: ขึ้นเฉพาะตอนมีโจทย์ หรือเปิดห้องสดค้างไว้ */
  function sideHTML() {
    return `<aside class="tc-side"><h2>${liveOn() ? 'คำตอบของนักเรียน' : 'อยากเห็นคำตอบทั้งห้องไหม'}</h2>${liveOn() ? '' : '<p class="tc-sub">เลือก 1 แบบ หรือไม่ใช้ก็ได้ ให้ตอบปากเปล่าแล้วไปต่อได้เลย</p>'}
      <div class="tc-live" data-lv-mount></div></aside>`;
  }
  /** หน้าถัดไปคืออะไร (ใช้บนปุ่มสีเขียว ครูจะได้รู้ก่อนกด) */
  function ahead() {
    const p = T.pos, s = T.steps[p.s], fs = framesOf(s), last = T.steps.length - 1, topic = (i) => (stepNo(i) ? `เรื่องที่ ${stepNo(i)}` : 'ภาพรวมของบท');
    if (p.f < fs.length - 1) { const f = fs[p.f + 1]; return { card: 'สไลด์ต่อไป', ex: 'ตัวอย่างโจทย์', ask: 'คำถามถามทั้งห้อง', q: 'โจทย์ให้ทุกคนตอบ', run: 'โจทย์ฝึก' }[f.kind] || 'หน้าต่อไป'; }
    if (s.kind === 'review') return topic(afterReview());
    if (T.demo && stepNo(p.s) >= DEMO_STEPS && p.s < last) return 'จบตัวอย่าง';
    if (p.s === T.to && p.s < last && !T.passedStop && T.startAt) return 'จบคาบ';
    return p.s < last ? topic(p.s + 1) : 'จบบท';
  }
  function mainLabel() {
    const p = T.pos, fr = cur();
    if (p.s === -1 || !fr) return '';
    const nx = ahead(), go = nx === 'สไลด์ต่อไป' ? 'สไลด์ต่อไป →' : `ต่อไป: ${nx} →`;
    if (fr.kind === 'ask') return fr.shown ? go : 'ดูคำตอบ';
    if (fr.kind === 'ex') { if (!fr.q) return go; if (fr.klass) return fr.revealed ? go : 'ดูคำตอบ'; const L = linesOf(fr.q); return fr.shown >= L.length ? go : L[fr.shown].k === 'ans' ? 'ดูคำตอบ' : fr.shown === 0 ? 'เปิดวิธีคิด' : 'เปิดบรรทัดต่อไป'; }
    if (fr.kind === 'q') return fr.shown || !fr.q ? go : 'ดูคำตอบ';
    if (fr.kind === 'run') return fr.sum || !fr.list || !fr.list.length ? go : !fr.shown ? 'ดูคำตอบ' : fr.i < fr.list.length - 1 ? `ข้อที่ ${fr.i + 2} →` : 'สรุปชุดนี้ →';
    return go;
  }
  function helpHTML() {
    const row = (k, t) => `<li><b>${k}</b><span>${t}</span></li>`;
    return `<div class="tc-veil" data-tc="help"><div class="tc-help" role="dialog" aria-modal="true" aria-label="วิธีใช้หน้าสอน">
      <h2>วิธีใช้หน้าสอน</h2><ol class="tc-howl">${HOW.map(([h, t]) => row(h, t)).join('')}</ol>
      <h3>ปุ่มอื่น ๆ</h3><ul>${row('เลข 1 2 3 ด้านล่าง', 'เรื่องต่าง ๆ ในบท กดเพื่อข้ามไปเรื่องนั้น')}${row('ขออีกข้อ', 'เปลี่ยนเป็นโจทย์ใหม่เรื่องเดียวกัน')}${row('กระดานโน้ต', 'แตะบรรทัดหรือคีย์เปียโนเพื่อเขียนโน้ตให้ดูสด ๆ มีเสียง')}${row('คำแนะนำครู', 'เปิดหรือซ่อนแถบสีเหลือง นักเรียนจะได้ไม่เห็น')}${row('จบคาบ', 'สรุปผลของห้อง พิมพ์ใบงาน และจำว่าสอนถึงไหน')}</ul>
      <h3>ใช้คีย์บอร์ดหรือรีโมตพรีเซนต์</h3><ul>${row('→ หรือ Space', 'ไปต่อ')}${row('←', 'ย้อน')}${row('N', 'เปิดหรือซ่อนคำแนะนำครู')}${row('B', 'กระดานโน้ต')}</ul>
      <button class="btn primary big" data-tc="help">เข้าใจแล้ว</button></div></div>`;
  }
  function draw() {
    if (!T) return;
    const X = C(), p = T.pos, n = T.steps.length, s = p.s >= 0 && p.s < n ? T.steps[p.s] : null, fr = cur(), cover = p.s === -1;
    const exit = T.demo ? '#/teachers' : '#/admin/teach';
    let left;
    if (cover) left = coverHTML();
    else if (!s) left = endHTML();
    else if (fr.kind === 'card') left = cardHTML(fr, s);
    else if (fr.kind === 'ex') left = exHTML(fr, s);
    else if (fr.kind === 'ask') left = askHTML(fr);
    else if (fr.kind === 'q') left = fr.q ? classHTML(fr.q, fr.shown, 'โจทย์ให้ทุกคนตอบ') : '<h1>เรื่องนี้ไม่มีโจทย์</h1>';
    else left = runHTML(fr, s);
    const fs = s ? framesOf(s) : [], total = realSteps().length;
    // บอกว่าอยู่เรื่องไหน และช่วงไหนของเรื่อง (แสดงเฉพาะช่วงที่เรื่องนี้มีจริง ไม่ต้องมีปุ่มสีจางที่กดไม่ได้)
    const have = s && !s.intro && s.kind !== 'practice' ? PH.filter(([id]) => fs.some((x) => x.ph === id)) : [];
    const mode = s ? `<div class="tc-mode"><span class="tc-topic">${s.intro ? esc(s.title) : `เรื่องที่ ${stepNo(p.s)} จาก ${total} <b>${esc(s.title)}</b>`}</span>${have.length > 1 ? `<span class="tc-phs">${have.map(([id, label]) => `<button data-tc="phase" data-ph="${id}" class="${fr.ph === id ? 'on' : ''}">${label}</button>`).join('')}</span>` : ''}</div>` : '';
    const extra = [];
    if (cover && T.from !== T.first) extra.push('<button class="btn" data-tc="restart">เริ่มใหม่ตั้งแต่เรื่องแรก</button>');
    if (s) {
      if (fr.kind === 'ex' && fr.q && !fr.klass) { extra.push('<button class="btn" data-tc="more">ขออีกข้อ</button>'); if (fr.shown === 0) extra.push('<button class="btn" data-tc="askall">ให้นักเรียนตอบเอง</button>'); }
      if ((fr.kind === 'q' && fr.q) || (fr.kind === 'ex' && fr.klass)) extra.push('<button class="btn" data-tc="same">ขออีกข้อ</button>');
      if (fr.review && !fr.sum) extra.push('<button class="btn" data-tc="skiprev">ข้ามการทบทวน</button>');
    }
    const main = cover ? `<button class="btn go" data-tc="begin">${T.from !== T.first ? `สอนต่อจากเรื่องที่ ${stepNo(T.from)}` : 'เริ่มสอน'} →</button>` : s ? `<button class="btn go" data-tc="next">${mainLabel()}</button>` : '';
    const prog = T.steps.map((st, i) => { if (st.intro) return ''; const no = stepNo(i), lock = T.demo && no > DEMO_STEPS, now = i === p.s;
      return `<button data-tc="go" data-i="${i}" class="${now ? 'now' : i <= T.doneTo || (p.s < n && i < p.s) ? 'done' : ''}${i === T.to ? ' stop' : ''}" title="เรื่องที่ ${no} ${esc(st.title)}${lock ? ' (ดูได้ในบัญชีครู)' : ''}" aria-label="ไปเรื่องที่ ${no} ${esc(st.title)}" ${now ? 'aria-current="step"' : ''} ${lock ? 'disabled' : ''}><i>${no}</i>${now ? `<span>${esc(st.title)}</span>` : ''}</button>`; }).join('');
    const side = !!s && (!!classQ(fr) || !!(HOOKS.liveOn && HOOKS.liveOn(true)));
    X.$app.innerHTML = `<main class="tc${T.board ? ' tc-boarding' : ''}" style="--c:${T.c.color}">
      <header class="tc-top"><a class="tc-x" href="${exit}">✕ ออก</a>
        <b class="tc-unit">${esc(T.c.short || T.c.title)} · ${esc(T.u.title)}${T.demo ? ' · ตัวอย่าง' : ''}</b>
        <span class="tc-sp"></span>
        ${cover ? '' : `<span class="tc-clock${clockCls()}" id="tcClock">${clockHTML()}</span>`}
        ${s ? `<button class="tc-tool${T.board ? ' on' : ''}" data-tc="board">กระดานโน้ต</button><button class="tc-tool${T.notes ? ' on' : ''}" data-tc="notes" aria-pressed="${T.notes}">คำแนะนำครู</button>` : ''}
        ${s ? '<button class="tc-tool" data-tc="end">จบคาบ</button>' : ''}
        ${T.demo || s ? '' : '<button class="tc-tool" data-tc="print">พิมพ์ชุดสอน</button>'}
        ${canFull() ? '<button class="tc-tool tc-fullbtn" data-tc="full">เต็มจอ</button>' : ''}
        <button class="tc-tool" data-tc="help">วิธีใช้</button></header>
      <div class="tc-wrap${side ? '' : ' solo'}">
        <section class="tc-card tc-stage k-${cover ? 'cover' : !s ? 'end' : fr.kind}">${mode}<div class="tc-main">${left}</div></section>
        ${side ? sideHTML() : ''}
      </div>
      ${s ? coachHTML(fr, s) : ''}
      <footer class="tc-bar">${cover ? '' : '<button class="btn tc-back" data-tc="prev">← ย้อน</button>'}
        <nav class="tc-dots" aria-label="เรื่องในบทนี้">${prog}</nav>
        <div class="tc-go">${extra.join('')}${main}</div></footer>
      ${T.board ? boardHTML() : ''}${T.help ? helpHTML() : ''}
    </main>`;
    after(fr);
  }
  /** หลังวาด: ภาพโน้ต ปุ่มฟัง แผงห้องสด */
  function after(fr) {
    const X = C(), root = X.$app;
    root.querySelectorAll('.lesson-staff[data-n]:not([data-done])').forEach((el) => { try { Music.renderStaff(el, JSON.parse(el.dataset.n)); el.dataset.done = '1'; } catch (e) { el.remove(); } });
    const fig = root.querySelector('[data-tcfig]');
    if (fr) {
      const q = fr.kind === 'ask' ? null : fr.kind === 'run' ? (fr.list && fr.list[fr.i]) : fr.q;
      const n = fr.kind === 'ask' ? fr.ask.fig : q && q.notation;
      if (fig) { try { if (n) Music.renderStaff(fig, n); } catch (e) { fig.remove(); } }
      // ปุ่มฟังของภาพโจทย์ (js/tap.js วางไว้ใต้ภาพ) ย้ายไปอยู่ในกล่องคำตอบ ตัวเลือกจึงอยู่ที่เดิมตอนกดเฉลย
      const al = root.querySelector('.tc-answer .tc-alisten');
      if (al && fig && fig.isConnected) { let row = fig.nextElementSibling; if (row && row.classList.contains('staff-hint')) row = row.nextElementSibling; if (row && row.classList.contains('tp-listen')) al.insertBefore(row, al.firstChild); }
      // ภาพในคำอธิบายมีอยู่ในหน้าเฉพาะตอนเฉลยแล้ว ต้องวาดทุกครั้ง แม้โจทย์ข้อนั้นไม่มีภาพโน้ตของตัวเอง (ไม่งั้นเป็นกรอบเปล่า)
      const drop = (el) => (el.closest('.ex-fig') || el).remove();
      root.querySelectorAll('.ex-img').forEach((el) => { const im = q && q.ex && q.ex.img ? q.ex.img[+el.dataset.img] : null; try { if (im) Music.renderStaff(el, im.n); else drop(el); } catch (e) { drop(el); } });
    }
    root.querySelectorAll('.tc-answer .lesson-staff[data-n]:not([data-done]), .tc-full .lesson-staff[data-n]:not([data-done])').forEach((el) => { try { Music.renderStaff(el, JSON.parse(el.dataset.n)); el.dataset.done = '1'; } catch (e) { el.remove(); } });
    if (T.board) boardPaint();
    if (HOOKS.classRendered) HOOKS.classRendered(T.K);
    if (root.querySelector('.tp-try[data-tp]:not([data-tp-on])') && TAP() && TAP().mountAll) TAP().mountAll(); // ช่วงลองกดเองต้องวาดเสร็จก่อนวัดขนาด
    if (root.querySelector('.hm-write[data-hm]:not([data-on])') && window.CN_HW && window.CN_HW.mountAll) window.CN_HW.mountAll(); // ช่องลองเขียนเองของคอร์ส Harmony (js/harmony-write.js) ก็ต้องวาดเสร็จก่อนวัดขนาด (เพิ่ม 28 ธ.ค. 2569 โดยแชต c99af7cf)
    tidyFigs(root);
    refit();
  }
  /** ภาพโน้ตบนจอที่ฉายต้องเห็นครบโดยไม่ต้องเลื่อนด้านข้าง (ตัววาดโน้ตออกแบบมาให้มือถือเลื่อนดูท่อนยาว และเติมคำว่า "เลื่อนดูโน้ตต่อ" ไว้ใต้ภาพ)
      - ภาพหลายบรรทัด: คำบอกนั้นไปกินช่องของตาราง ทำให้ตัวเลือก A B C D เรียงลงมาแถวเดียวจนล้นจอ จึงเอาออก ภาพย่อให้พอดีช่องเสมอ (css/teach.css) ถ้าบรรทัดยาวจนต้องย่อเกินราวหนึ่งในสาม เปลี่ยนเป็นแถวละบรรทัดเต็มความกว้าง
      - บรรทัดเดี่ยวที่กว้างกว่ากรอบ: ขยายกรอบเต็มความกว้างของการ์ดแล้วย่อภาพให้พอดี (ตัวอย่างทีละขั้นย้ายภาพขึ้นไปอยู่เหนือขั้นตอน) ไม่แตะช่วงลองกดเอง ซึ่งตำแหน่งแตะต้องตรงกับภาพ */
  function tidyFigs(root) {
    root.querySelectorAll('.tc-card .staff-multi').forEach((box) => {
      [...box.children].forEach((x) => { if (x.classList.contains('staff-hint')) x.remove(); });
      const long = [...box.querySelectorAll('.sm-staff')].some((st) => { const svg = st.querySelector('svg'), w = svg ? parseFloat(svg.getAttribute('width')) || 0 : 0; return st.clientWidth > 0 && w > st.clientWidth * 1.5; });
      if (long) box.classList.add('tc-onecol');
    });
    root.querySelectorAll('.tc-card .staff:not(.staff-multi):not(.sm-staff)').forEach((st) => {
      if (st.closest('.tp-try')) return;
      const svg = st.querySelector(':scope > svg'), w = svg ? parseFloat(svg.getAttribute('width')) || 0 : 0;
      if (!st.clientWidth || w <= st.clientWidth + 4) return;
      st.classList.add('tc-fitw');
      const fig = st.closest('.tc-exfig');
      if (fig && fig.parentNode && w > st.clientWidth * 1.25) fig.parentNode.classList.add('nofig');
    });
    root.querySelectorAll('.tc-card .staff-hint').forEach((h) => {
      const st = h.previousElementSibling;
      if (!st || !st.classList.contains('staff') || st.classList.contains('tc-fitw') || st.scrollWidth <= st.clientWidth + 4) h.remove();
    });
  }
  /** เลือกขนาดของสิ่งที่อยู่บนจอ (เรียกหลังวาดทุกครั้ง และเมื่อขนาดหน้าต่างเปลี่ยน เช่นกดเต็มจอ)
      กติกา: กดเฉลยแล้วโจทย์ต้องไม่เปลี่ยนขนาดและไม่ขยับ นักเรียนกำลังมองตัวเลือกอยู่
      - โจทย์ที่ทั้งห้องตอบ: วัดเฉพาะส่วนโจทย์เหมือนตอนยังไม่เฉลย คำอธิบายต่อท้ายด้านล่าง ยาวได้ เลื่อนอ่านได้
      - คำถามถามทั้งห้อง: คำเฉลยสั้น จองที่ไว้ตั้งแต่แรก (ดู askHTML) ถ้าจองแล้วไม่พอดีจอจึงเลิกจอง ให้คำถามใหญ่ไว้ก่อน */
  function refit() {
    const fr = cur(), card = document.querySelector('.tc-card'); if (!card) return;
    if (fr && fr.kind === 'ask') {
      const slot = card.querySelector('.tc-slot'); if (slot) slot.classList.remove('tc-noghost');
      fit(2, true);
      if (slot && slot.querySelector('.tc-ghost') && card.scrollHeight - card.clientHeight > 2) { slot.classList.add('tc-noghost'); fit(3, true); }
      return;
    }
    const kq = !!fr && (fr.kind === 'q' || (fr.kind === 'run' && !fr.sum) || (fr.kind === 'ex' && fr.klass));
    fit(3, !!fr, kq ? { reserve: RESERVE, reveal: !!shownOf(fr) } : null);
  }
  /** สไลด์ต้องพอดีจอที่ฉาย: ถ้าเนื้อหาสูงเกินการ์ด ย่อตัวหนังสือและภาพโน้ตลงทีละระดับ (จอแคบปล่อยให้เลื่อนทั้งหน้า)
      o.reveal = โจทย์ที่เฉลยแล้ว: วัดโดยซ่อนกล่องคำตอบและใส่บรรทัดเดิมของตอนยังไม่เฉลยแทน ผลจึงเท่ากับก่อนเฉลยทุกครั้ง
      o.reserve = ที่ว่างที่เผื่อไว้ให้หัวกล่องคำตอบตอนเลือกขนาดขยาย */
  function fit(max, grow, o) {
    const card = document.querySelector('.tc-card'); if (!card) return;
    const main = card.querySelector('.tc-main'); if (main) { main.style.zoom = ''; main.style.paddingBottom = ''; }
    card.classList.remove('tc-fit1', 'tc-fit2', 'tc-fit3');
    const ans = o && o.reveal && main ? main.querySelector('.tc-answer') : null;
    if (ans) ans.style.zoom = '';
    if (window.innerWidth <= 900) return;
    let hold = null;
    if (ans) { hold = document.createElement('p'); hold.className = 'tc-hold'; hold.textContent = HOLD_Q; ans.parentNode.insertBefore(hold, ans); ans.style.display = 'none'; }
    const over = () => card.scrollHeight - card.clientHeight > 2;
    let shrunk = false;
    for (let i = 1; i <= max && over(); i++) { card.classList.remove('tc-fit' + (i - 1)); card.classList.add('tc-fit' + i); shrunk = true; }
    // ยังสูงเกิน (เช่น โจทย์ที่มีบรรทัดโน้ต 4 ถึง 5 แถว): ย่อทั้งก้อนลงอีกไม่เกินราวหนึ่งในสี่
    if (main && max >= 3) for (const z of [0.92, 0.84, 0.76]) { if (!over()) break; main.style.zoom = z; shrunk = true; }
    // มีที่เหลือ: ขยายทั้งก้อน (ตัวหนังสือ ตาราง ภาพโน้ต) ให้อ่านได้จากหลังห้อง เลือกขนาดใหญ่สุดที่ยังไม่ล้นทั้งแนวตั้งและแนวนอน
    // ไม่ขยายช่วงลองกดเอง (ตำแหน่งแตะต้องตรงกับภาพ) · ตัวอย่างทีละขั้นขยายได้ เพราะจองที่ของทุกบรรทัดไว้แล้ว ขนาดจึงไม่กระโดด
    if (main && grow && !shrunk && !over() && !card.querySelector('.tp-try')) {
      let got = '';
      for (const z of GROW) { main.style.zoom = z; main.style.paddingBottom = o && o.reserve ? `${Math.round(o.reserve / z)}px` : ''; if (!over() && main.scrollWidth <= main.clientWidth + 2) { got = z; break; } }
      main.style.paddingBottom = ''; main.style.zoom = got;
    }
    // กล่องคำตอบและคำอธิบายใช้ขนาดปกติเสมอ ไม่ขยายหรือย่อตามโจทย์ (คำอธิบายยาว ขยายแล้วต้องเลื่อนไกล ย่อแล้วอ่านไม่ออก)
    if (ans) { hold.remove(); ans.style.display = ''; const z = +main.style.zoom; if (z && z !== 1) ans.style.zoom = String(Math.round(1000 / z) / 1000); }
  }

  /* ---------- กระดานโน้ต ---------- */
  const TOPD = { treble: 38, bass: 26 };
  const newBoard = () => ({ clef: 'treble', notes: [], mode: 'seq', acc: '' });
  function boardHTML() {
    const B = T.board, tap = TAP();
    const lo = B.clef === 'bass' ? 36 : 60;
    const ACCS = [['', '♮ ปกติ'], ['#', '♯ ชาร์ป'], ['b', '♭ แฟลต']];
    return `<div class="tc-board" role="dialog" aria-label="กระดานโน้ต">
      <div class="tc-bhead"><b>กระดานโน้ต</b><span class="tc-sp"></span>
        <span class="tc-seg">${[['treble', 'กุญแจซอล'], ['bass', 'กุญแจฟา']].map(([id, l]) => `<button data-tc="b-clef" data-v="${id}" class="${B.clef === id ? 'on' : ''}">${l}</button>`).join('')}</span>
        <span class="tc-seg">${[['seq', 'เรียงต่อกัน'], ['stack', 'ซ้อนเป็นคอร์ด']].map(([id, l]) => `<button data-tc="b-mode" data-v="${id}" class="${B.mode === id ? 'on' : ''}">${l}</button>`).join('')}</span>
        <span class="tc-seg">${ACCS.map(([id, l]) => `<button data-tc="b-acc" data-v="${id}" class="${B.acc === id ? 'on' : ''}">${l}</button>`).join('')}</span>
        <button class="btn sm" data-tc="b-play">▶ ฟัง</button><button class="btn sm" data-tc="b-undo">ลบตัวล่าสุด</button><button class="btn sm" data-tc="b-clear">ล้าง</button><button class="btn sm primary" data-tc="board">ปิด</button></div>
      <div class="tc-bstaff staff" id="tcBoard"></div>
      <p class="tc-bhint">แตะบรรทัดเพื่อวางโน้ต หรือกดคีย์เปียโนด้านล่าง ทุกตัวมีเสียง</p>
      <div class="tc-bkeys">${tap ? tap.pianoHTML({ lo, whites: 15, key: (m) => ({ attrs: { tcb: m }, lab: m % 12 === 0 ? 'C' : '', aria: 'คีย์เปียโน' }) }) : ''}</div>
    </div>`;
  }
  function boardPaint() {
    const B = T.board, el = $('tcBoard'); if (!B || !el) return;
    try { Music.renderStaff(el, { clef: B.clef, notes: B.notes.length ? B.notes.map((x) => ({ keys: x.keys.slice(), dur: 'w' })) : [], minW: 420 }); } catch (e) { el.textContent = ''; }
  }
  /** ตำแหน่งที่แตะบนบรรทัด → ลำดับโน้ต (วัดจากเส้นบรรทัดที่วาดจริง จึงไม่ขึ้นกับขนาดภาพ) */
  function boardTap(e) {
    const B = T.board, el = $('tcBoard'), svg = el && el.querySelector('svg'); if (!B || !svg) return;
    const box = svg.getBoundingClientRect(), ys = [];
    svg.querySelectorAll('path, line, rect').forEach((p) => { const r = p.getBoundingClientRect(); if (r.height <= 2.5 && r.width > box.width * 0.55) ys.push(r.top + r.height / 2); });
    const lines = [...new Set(ys.map((y) => Math.round(y * 2) / 2))].sort((a, b) => a - b).slice(0, 5);
    if (lines.length < 5) return;
    const gap = (lines[4] - lines[0]) / 4, d = TOPD[B.clef] - Math.round((e.clientY - lines[0]) / (gap / 2));
    const lim = B.clef === 'bass' ? [16, 34] : [28, 46];
    boardAdd(Music.fromDIndex(Math.max(lim[0], Math.min(lim[1], d))));
  }
  function boardAdd(name) { // name เช่น 'F5' (ยังไม่มีเครื่องหมาย)
    const B = T.board, key = name.replace(/^([A-G])/, `$1${B.acc}`);
    if (B.mode === 'stack' && B.notes.length) { const last = B.notes[B.notes.length - 1]; if (!last.keys.includes(key) && last.keys.length < 5) { last.keys.push(key); last.keys.sort((a, b) => Music.midi(a) - Music.midi(b)); } }
    else { B.notes.push({ keys: [key] }); if (B.notes.length > 10) B.notes.shift(); }
    try { Music.play([{ notes: [Music.midi(key)], dur: 0.8 }]); } catch (e) { /* ไม่มีเสียงก็ยังเขียนได้ */ }
    boardPaint();
  }
  const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'], FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  function boardKey(m) { // กดคีย์เปียโนของกระดาน: คีย์ดำสะกดตามปุ่มเครื่องหมายที่เลือก (ไม่เลือก = ชาร์ป)
    const B = T.board, name = (B.acc === 'b' ? FLAT : SHARP)[m % 12] + (Math.floor(m / 12) - 1);
    const keep = B.acc; B.acc = ''; boardAddRaw(name); B.acc = keep;
  }
  function boardAddRaw(key) {
    const B = T.board;
    if (B.mode === 'stack' && B.notes.length) { const last = B.notes[B.notes.length - 1]; if (!last.keys.includes(key) && last.keys.length < 5) { last.keys.push(key); last.keys.sort((a, b) => Music.midi(a) - Music.midi(b)); } }
    else { B.notes.push({ keys: [key] }); if (B.notes.length > 10) B.notes.shift(); }
    boardPaint(); // เสียงของคีย์มาจาก js/tap.js อยู่แล้ว
  }
  function boardPlay() {
    const B = T.board; if (!B || !B.notes.length) return;
    try { Music.play(B.notes.map((x) => ({ notes: x.keys.map((k) => Music.midi(k)), dur: x.keys.length > 1 ? 1.3 : 0.7 }))); } catch (e) { /* ไม่มีเสียง */ }
  }

  /* ---------- เต็มจอ (Safari รุ่นก่อน 16.4 ใช้ชื่อ webkit · iPhone ทำไม่ได้ จึงไม่แสดงปุ่ม) ---------- */
  const fullEl = () => document.fullscreenElement || document.webkitFullscreenElement || null;
  const canFull = () => { const d = document.documentElement; return !!(d.requestFullscreen || d.webkitRequestFullscreen); };
  function toggleFull() {
    const m = document.querySelector('main.tc');
    try {
      if (fullEl()) { const r = document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen(); if (r && r.catch) r.catch(() => {}); }
      else if (m) { const r = m.requestFullscreen ? m.requestFullscreen() : m.webkitRequestFullscreen && m.webkitRequestFullscreen(); if (r && r.catch) r.catch(() => {}); }
    } catch (e) { /* เบราว์เซอร์ไม่ยอมให้เต็มจอ ใช้หน้าต่างปกติต่อได้ */ }
  }

  /* ---------- พิมพ์ ---------- */
  function printAll() {
    if (!T || T.demo) return;
    document.querySelectorAll('.tc-print').forEach((x) => x.remove());
    const box = document.createElement('div'); box.className = 'tc-print'; box.style.setProperty('--c', T.c.color);
    const p = T.p;
    box.innerHTML = `<div class="tc-ppage"><p class="tc-kicker">${esc(T.c.title)}</p><h1>${esc(T.u.title)}</h1>
        ${p ? `<p><b>เมื่อจบบทนี้ นักเรียนจะ</b></p><ol>${p.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ol><p><b>แผนของทั้งบท</b> ${p.t} นาที · <b>การบ้านที่แนะนำ</b> ${esc(p.hw)} · <b>เกณฑ์ผ่าน</b> ${esc(p.pass)}</p>` : ''}</div>`
      + T.steps.map((s, i) => (s.kind === 'review' ? '' : `<div class="tc-ppage"><h2>${s.intro ? esc(s.title) : `เรื่องที่ ${stepNo(i)} ${esc(s.title)}`}<small>ราว ${s.mins} นาที</small></h2>
          ${s.kind === 'practice' ? `<div class="tc-pcard"><div class="lesson-body">${practiceListHTML(s)}</div></div>` : ''}
          ${s.cards.map((cd, k) => `<div class="tc-pcard">${cd.head && (k === 0 || s.cards[k - 1].head !== cd.head) ? `<p class="tc-label">${esc(cd.head)}</p>` : ''}<div class="lesson-body">${cd.full || cd.html}</div></div>`).join('')}
          ${s.asks.map((a) => `<div class="tc-pask"><p><b>ถามทั้งห้อง</b> ${a.q}</p><div class="tc-pans"><b>เฉลย</b> ${a.a}</div></div>`).join('')}
          ${s.note.ask.length || s.note.miss.length ? `<div class="tc-pnote"><b>คำแนะนำครู</b> ${s.note.miss.map(([a, b]) => `${missText(a)} ${esc(b)}`).concat(s.note.ask.map((t) => 'ถามต่อ: ' + esc(t))).join(' · ')}</div>` : ''}
          ${hasPool(s) ? `<p class="tc-ppool">โจทย์ของเรื่องนี้: เปิดชุดสอนบนเว็บแล้วกด “ขออีกข้อ” ได้ไม่จำกัด</p>` : ''}</div>`)).join('')
      // เบราว์เซอร์ที่พิมพ์เครดิตไว้ที่ขอบล่างของทุกหน้าได้ (กติกา @page ใน css/teach.css · Chrome และ Edge รุ่น 131 ขึ้นไป) ไม่ต้องมีบรรทัดเครดิตท้ายชุดอีก ไม่งั้นบางบทได้หน้าสุดท้ายที่มีแต่บรรทัดนี้
      + (window.CSSMarginRule ? '' : `<p class="tc-pfoot">${esc(T.c.title)} · ${esc(T.u.title)} · ${CREDIT}</p>`);
    document.body.appendChild(box); document.body.classList.add('tc-printing');
    box.querySelectorAll('.lesson-staff[data-n]').forEach((el) => { try { Music.renderStaff(el, JSON.parse(el.dataset.n)); } catch (e) { (el.closest('figure') || el).remove(); } });
    if (box.querySelector('.hm-write[data-hm]:not([data-on])') && window.CN_HW && window.CN_HW.mountAll) window.CN_HW.mountAll(box, { print: true }); // ช่องลองเขียนเองของคอร์ส Harmony: วาดบรรทัดคู่กับโน้ตที่ให้มา พิมพ์ออกมาเป็นแบบฝึกหัดให้เติมด้วยดินสอ (ปุ่มซ่อนด้วย css/harmony.css)
    box.querySelectorAll('.tp-listen, .tp-try, .play-row').forEach((x) => x.remove());
    const done = () => { box.remove(); document.body.classList.remove('tc-printing'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
  }
  async function openSheet(setId) {
    const X = C(), st = X.allSets(T.c).find((x) => x.id === setId); if (!st) return;
    let ok = false; try { ok = await S().loadCourseAdmin(T.c.id); } catch (e) { ok = false; }
    const qs = (ok ? X.buildQuestions(st) : []).filter((q) => !q.audio).slice(0, 10);
    if (!qs.length) return alert('ชุดนี้พิมพ์เป็นใบงานไม่ได้ ลองเปิดจากหน้าใบงาน');
    X.showSheet({ title: T.c.short || T.c.title, sub: st.title, qs, back: location.hash, reroll: [T.c.id, setId, 10] });
  }

  /* ---------- ผลของห้อง (จาก js/live.js) ---------- */
  const prevResult = HOOKS.liveResult;
  HOOKS.liveResult = (m) => {
    try { if (prevResult) prevResult(m); }
    finally {
      if (T && m && m.K === T.K) {
        const q = T.K.qs[T.K.idx], counts = m.counts || [], n = counts.reduce((a, b) => a + b, 0);
        if (q && n) T.log[T.K.idx] = { q: q.q, at: String(q.choices[q.answer]), step: q._step, n, ok: counts[q.answer] || 0 };
        else if (q) delete T.log[T.K.idx];
      }
    }
  };

  /* ---------- การกด ---------- */
  // เปิดหรือปิดห้องตอบสด: js/live.js จัดการแล้วหยุดการกดไว้ จึงต้องดักก่อน แล้ววาดหน้าใหม่ หัวข้อช่องคำตอบและคำแนะนำครูจะได้ตรง
  document.addEventListener('click', (e) => {
    const lv = T && e.target.closest && e.target.closest('main.tc [data-lv]');
    if (lv && ['start', 'hands', 'h-end', 'end'].includes(lv.dataset.lv)) setTimeout(() => { if (T && document.querySelector('main.tc')) draw(); }, 0);
  }, true);
  document.addEventListener('click', (e) => {
    if (!T || !document.querySelector('main.tc')) return;
    const bk = e.target.closest && e.target.closest('[data-tcb]');
    if (bk && T.board) return boardKey(+bk.dataset.tcb);
    const st = e.target.closest && e.target.closest('#tcBoard');
    if (st && T.board) return boardTap(e);
    const t = e.target.closest && e.target.closest('[data-tc]'); if (!t) return;
    const a = t.dataset.tc, fr = cur(), s = T.pos.s >= 0 && T.pos.s < T.steps.length ? T.steps[T.pos.s] : null;
    if (a === 'next') return next();
    if (a === 'prev') return prev();
    if (a === 'begin') return begin(false);
    if (a === 'restart') return begin(true);
    if (a === 'mins') { T.setOpen = true; T.mins = +t.dataset.m; put('cn_tc_mins', T.mins); T.to = T.M.stopAt(T.mins, T.from); return draw(); }
    if (a === 'go') return goStep(+t.dataset.i);
    if (a === 'phase') return goStep(T.pos.s, t.dataset.ph);
    if (a === 'notes') { T.notes = !T.notes; put('cn_tc_notes', T.notes); return draw(); }
    if (a === 'board') { if (T.board) { T.boardKeep = T.board; T.board = null; } else T.board = T.boardKeep || newBoard(); return draw(); }
    if (a === 'full') return toggleFull();
    if (a === 'help') { if (t.classList.contains('tc-veil') && e.target !== t) return; T.help = !T.help; return draw(); }
    if (a === 'print') return printAll();
    if (a === 'end') { leaveFrame(fr); save(); T.pos = { s: T.steps.length, f: 0 }; return enter(); }
    if (a === 'back') return prev();
    if (a === 'resume') { const i = Math.min(T.steps.length - 1, Math.max(T.first, T.doneTo + 1)); T.passedStop = true; T.pos = { s: i, f: 0 }; return enter(); }
    if (a === 'sheet') return openSheet(t.dataset.set);
    if (a === 'audio') { const q = classQ(fr) || (fr && fr.q); if (q && q.audio) { Music.play(q.audio); t.textContent = '↻ ฟังอีกครั้ง'; } return; }
    if (a === 'both') { const q = classQ(fr) || (fr && fr.q), two = q && twoNotes(q); if (two) { try { Music.play([{ notes: two.map((k) => Music.midi(k)), dur: 1.5 }]); } catch (err) { /* ไม่มีเสียง */ } } return; }
    if (a === 'more' && fr && fr.kind === 'ex' && s) { leaveFrame(fr); const q = drawQ(s, s.pool.gens.length ? 'gen' : '', true); if (q) { fr.q = q; fr.n++; fr.shown = 0; fr.klass = false; fr.revealed = false; } return enter(); }
    if (a === 'askall' && fr && fr.kind === 'ex' && fr.q) { fr.klass = true; fr.revealed = false; fr.q = { ...fr.q, _k: undefined, _done: false }; return enter(); }
    if (a === 'same' && fr && s) {
      leaveFrame(fr);
      if (fr.kind === 'q') { const q = drawQ(s, '', true); if (q) { fr.q = q; fr.shown = false; fr.n++; } }
      else if (fr.kind === 'ex') { const q = drawQ(s, s.pool.gens.length ? 'gen' : '', true); if (q) { fr.q = q; fr.n++; fr.klass = true; fr.revealed = false; } }
      return enter();
    }
    if (a === 'again' && fr && fr.kind === 'run') { fr.list = null; return enter(); }
    if (a === 'skiprev' && fr && fr.review) { leaveFrame(fr); T.pos = { s: afterReview(), f: 0 }; return enter(); }
    if (a === 'b-clef') { T.board.clef = t.dataset.v; T.board.notes = []; return draw(); }
    if (a === 'b-mode') { T.board.mode = t.dataset.v; return draw(); }
    if (a === 'b-acc') { T.board.acc = t.dataset.v; return draw(); }
    if (a === 'b-play') return boardPlay();
    if (a === 'b-undo') { const B = T.board, last = B.notes[B.notes.length - 1]; if (last) { if (B.mode === 'stack' && last.keys.length > 1) last.keys.pop(); else B.notes.pop(); } return boardPaint(); }
    if (a === 'b-clear') { T.board.notes = []; return boardPaint(); }
  });
  document.addEventListener('change', (e) => {
    if (!T || !e.target || e.target.id !== 'tcMin') return;
    const v = Math.round(+e.target.value); if (!(v >= 15 && v <= 240)) return;
    T.setOpen = true; T.mins = v; put('cn_tc_mins', v); T.to = T.M.stopAt(T.mins, T.from); draw();
  });
  document.addEventListener('keydown', (e) => {
    if (!T || !document.querySelector('main.tc') || document.getElementById('glVeil') || e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    if (e.target && e.target.closest && e.target.closest('.tp-key')) return;
    if (T.help) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); T.help = false; draw(); } return; }
    if (e.key === 'Escape' && T.board) { T.boardKeep = T.board; T.board = null; return draw(); }
    if (T.board) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown') { if ((e.key === ' ' || e.key === 'Enter') && e.target && e.target.closest && e.target.closest('button, a, summary')) return; e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); }
    else if (e.key === 'n' || e.key === 'N' || e.key === 'ื') { T.notes = !T.notes; put('cn_tc_notes', T.notes); draw(); }
    else if (e.key === 'b' || e.key === 'B' || e.key === 'ิ') { T.board = T.boardKeep || newBoard(); draw(); }
  });
  // ขนาดหน้าต่างเปลี่ยน (กดเต็มจอ หมุนจอ ต่อโปรเจกเตอร์): เลือกขนาดใหม่ทันที ไม่ต้องรอกดปุ่มถัดไป
  let rz = 0;
  window.addEventListener('resize', () => { if (!T || !document.querySelector('main.tc')) return; clearTimeout(rz); rz = setTimeout(() => { if (T && document.querySelector('main.tc')) refit(); }, 120); });
  window.addEventListener('hashchange', () => {
    if (/^#\/(admin\/deck|deck-demo)\//.test(location.hash)) return;
    if (T) { save(); if (T.board) T.boardKeep = T.board; }
    stopClock();
    if (!/^#\/(admin\/(class|sheet|paper)|live)/.test(location.hash)) T = null; // ไปฉายโจทย์ ใบงาน แล้วกลับมา ยังอยู่ที่เดิม
  });

  /* ---------- เส้นทาง ---------- */
  const prevAdmin = OV.admin;
  OV.admin = (arg, rest) => {
    if (arg === 'deck') { if (!C().requireAdmin()) return; return open(rest[0], rest[1], false); }
    return prevAdmin ? prevAdmin(arg, rest) : false;
  };
  PAGES['deck-demo'] = (cid) => open(cid, null, true);
  window.CN_TEACH = { state: () => T, open, framesOf: (s) => framesOf(s), linesOf, goto: (s, f) => { if (T) { T.pos = { s, f: f || 0 }; enter(); } }, next, prev };
})();
