/* =========================================================
   live.js — ตอบสดในห้องเรียน (7 ธ.ค. 2569)
   ครูเปิดโหมดสอนหน้าห้องแล้วกด "ให้นักเรียนตอบจากมือถือ" → ได้รหัสห้อง 5 ตัว + QR
   นักเรียนเปิด #/live/<รหัส> (ไม่ต้องมีบัญชี) เลือก ก ข ค ง จากมือถือ ครูเห็นจำนวนคนตอบและผลทั้งห้อง
   ตามงานวิจัย: ไม่จับเวลา ไม่มีตารางอันดับ ซ่อนผลไว้จนครูกดดู และมีรอบ "คุยกับเพื่อนแล้วตอบใหม่"
   การส่งข้อมูล: Supabase Realtime (Broadcast) ไม่เก็บอะไรลงฐานข้อมูล
     ห้อง  cnl-<รหัส>    ครู → นักเรียน (สถานะข้อปัจจุบัน) นักเรียน subscribe
     คำตอบ cnl-<รหัส>-a  นักเรียน → ครู (ส่งผ่าน HTTP ไม่ต้อง subscribe) มีแต่ครูที่ฟัง
   ไม่มี Supabase (โหมดออฟไลน์ในเครื่อง) ใช้ BroadcastChannel ระหว่างแท็บในเบราว์เซอร์เดียวกันแทน
   จุดเสียบ: app.js เรียก window.CN_HOOKS.classRendered(K) ท้าย pageClass()
   หน้าสอน (js/teach.js · 27 ธ.ค. 2569) ใช้แผงเดียวกัน: วางใน [data-lv-mount] เปิดห้องไว้ได้ก่อนถึงโจทย์ (K.idx = -1) และ K.coach = true ให้ขึ้นคำแนะนำก่อนเฉลย
   เล่นเป็นทีม (26 ธ.ค. 2569 · ครูเลือกเปิดเอง ค่าเริ่มต้นคือไม่ใช้): นักเรียนเลือกทีมบนมือถือตามที่ครูแบ่ง
     แต้มของทีมในแต่ละข้อ = ร้อยละของคนในทีมที่ตอบถูก (นับจากคนที่ตอบ) รวมสะสมทุกข้อ ไม่มีอันดับรายคน
     ใช้คู่กับรอบ "คุยกับเพื่อน แล้วตอบใหม่" ได้: ทีมที่ช่วยกันจนถูกทุกคนได้แต้มเต็ม
   ========================================================= */
(() => {
  const PAGES = (window.CN_PAGES = window.CN_PAGES || {});
  const HOOKS = (window.CN_HOOKS = window.CN_HOOKS || {});
  const X = () => window.CN;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LETTERS = 'กขคงจฉ';
  const CODE_CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // ไม่มี O 0 I 1
  const newCode = () => Array.from({ length: 5 }, () => CODE_CH[Math.floor(Math.random() * CODE_CH.length)]).join('');
  const norm = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const site = () => (X() && X().siteURL ? X().siteURL() : location.origin + location.pathname);
  const TEAMS = [['แดง', '#e5484d'], ['น้ำเงิน', '#3b82f6'], ['เขียว', '#1fa35a'], ['เหลือง', '#d99a00']];
  const teamTag = (i) => `<i style="--tc:${TEAMS[i][1]}"></i>ทีม${TEAMS[i][0]}`;

  /* ---------- ช่องทางส่งข้อมูล ---------- */
  function transport(code, role, onMsg, onStatus) {
    const room = 'cnl-' + code, ans = room + '-a';
    const listenName = role === 'teacher' ? ans : room, sendName = role === 'teacher' ? room : ans;
    const sb = window.Store && window.Store._sb, cfg = window.CLARINERD_CONFIG || {};
    if (sb && sb.channel && cfg.supabaseUrl && cfg.supabaseAnonKey) {
      const listen = sb.channel(listenName, { config: { broadcast: { self: false, ack: false } } });
      listen.on('broadcast', { event: 'm' }, (e) => onMsg(e && e.payload));
      listen.subscribe((st) => onStatus(st === 'SUBSCRIBED' ? 'ok' : st === 'CHANNEL_ERROR' || st === 'TIMED_OUT' ? 'error' : st === 'CLOSED' ? 'closed' : String(st)));
      // ส่งผ่าน REST โดยไม่ต้องเข้าช่อง: ข้อความถึงเฉพาะคนที่ฟังช่องนั้น (คำตอบของนักเรียนไม่กระจายไปเครื่องเพื่อน)
      const url = cfg.supabaseUrl.replace(/\/$/, '') + '/realtime/v1/api/broadcast';
      const send = (m) => fetch(url, { method: 'POST', keepalive: true, headers: { apikey: cfg.supabaseAnonKey, Authorization: 'Bearer ' + cfg.supabaseAnonKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [{ topic: sendName, event: 'm', payload: m }] }) }).catch(() => {});
      return { kind: 'realtime', send, close: () => { try { sb.removeChannel(listen); } catch (e) {} } };
    }
    if (window.BroadcastChannel) {
      const lin = new BroadcastChannel(listenName), outc = new BroadcastChannel(sendName);
      lin.onmessage = (e) => onMsg(e.data); setTimeout(() => onStatus('ok'), 0);
      return { kind: 'local', send: (m) => { try { outc.postMessage(m); } catch (e) {} }, close: () => { lin.close(); outc.close(); } };
    }
    return null;
  }

  /* =========================================================
     ฝั่งครู (อยู่ในโหมดสอนหน้าห้อง)
     ========================================================= */
  const L = { on: false, code: '', tr: null, status: '', seq: 0, key: '', phase: 'open', round: 1, ans: new Map(), prev: null, joined: new Map(), show: false, K: null, hb: 0, helloAt: 0, helloTO: 0, log: {}, missing: false,
    teams: Math.min(4, Math.max(0, parseInt(LS.get('cn_lv_teams', '0'), 10) || 0)), team: new Map(), tlog: {} }; // teams = จำนวนทีม (0 = ไม่เล่นเป็นทีม) · team = นักเรียน → ทีม · tlog = ผลของทีมรายข้อ
  /** ผลของแต่ละทีมในข้อปัจจุบัน: [{ n: คนที่ตอบ, ok: คนที่ตอบถูก }] */
  function teamNow() {
    const q = curQ(), out = Array.from({ length: L.teams }, () => ({ n: 0, ok: 0 }));
    L.ans.forEach((a, who) => { const t = L.team.get(who); if (t === undefined || !out[t]) return; out[t].n++; if (q && a.c === q.answer) out[t].ok++; });
    return out;
  }
  const teamTotals = () => Array.from({ length: L.teams }, (_, i) => Object.values(L.tlog).reduce((n, row) => n + ((row[i] && row[i].pts) || 0), 0));
  const teamSizes = () => { const n = Array(L.teams).fill(0); L.team.forEach((t) => { if (n[t] !== undefined) n[t]++; }); return n; };
  function teamBoardHTML() {
    const tot = teamTotals(), size = teamSizes(), max = Math.max(1, ...tot), now = L.phase === 'reveal' && L.K ? L.tlog[L.K.idx] : null;
    return tot.map((pts, i) => `<div class="lv-team" style="--tc:${TEAMS[i][1]}"><span class="nm">${teamTag(i)}</span><div class="track"><i style="width:${pct(pts, max)}%"></i></div>
      <span class="n">${pts} แต้ม<small>${size[i]} คน${now && now[i] ? (now[i].n ? ` · ข้อนี้ถูก ${now[i].ok}/${now[i].n}` : ' · ข้อนี้ไม่มีคนตอบ') : ''}</small></span></div>`).join('');
  }
  const curQ = () => (L.K ? L.K.qs[L.K.idx] : null);
  function counts() { const q = curQ(), c = Array((q && q.choices.length) || 4).fill(0); L.ans.forEach((a) => { if (a.c >= 0 && a.c < c.length) c[a.c]++; }); return c; }
  function stateMsg() {
    const q = curQ(); if (!q) return null;
    return { t: 'state', seq: L.seq, idx: L.K.idx + 1, total: L.K.qs.length, title: String(L.K.title || '').slice(0, 60), n: q.choices.length,
      ch: q.choices.map((c) => (String(c).length <= 48 ? String(c) : '')), phase: L.phase, round: L.round, answer: L.phase === 'reveal' ? q.answer : null,
      teams: L.teams, tot: L.teams ? teamTotals() : null, ts: L.teams && L.phase === 'reveal' ? (L.tlog[L.K.idx] || null) : null };
  }
  function sendState() { if (L.on && L.tr && L.K) { const m = stateMsg(); if (m) L.tr.send(m); } }
  function startLive(K) {
    L.K = K; L.code = newCode(); L.seq = 0; L.key = ''; L.ans = new Map(); L.joined = new Map(); L.log = {}; L.status = 'connecting'; L.show = false; L.team = new Map(); L.tlog = {};
    L.tr = transport(L.code, 'teacher', onTeacherMsg, (st) => { L.status = st; paintPanel(); if (st === 'ok') sendState(); });
    if (!L.tr) return alert('เบราว์เซอร์นี้ใช้ห้องสดไม่ได้');
    L.on = true; clearInterval(L.hb); L.hb = setInterval(sendState, 8000);
    sync(); renderInto();
  }
  function endLive() {
    if (L.tr) { const tr = L.tr; tr.send({ t: 'end' }); setTimeout(() => tr.close(), 600); }
    clearInterval(L.hb); L.on = false; L.tr = null; L.status = '';
    renderInto();
  }
  function sync() {
    const q = curQ(); if (!q) return;
    const key = L.K.idx + '|' + q.q;
    if (key !== L.key) { L.key = key; L.seq++; L.round = 1; L.phase = 'open'; L.ans = new Map(); L.prev = null; L.show = false; L.missing = false; }
    if (L.K.shown && L.phase !== 'reveal') { L.phase = 'reveal'; L.show = true; logResult(); }
    sendState();
  }
  function logResult() {
    const q = curQ(), c = counts(), n = c.reduce((a, b) => a + b, 0);
    L.log[L.K.idx] = { no: L.K.idx + 1, q: String(q.q).slice(0, 80), n, ok: c[q.answer] || 0, first: L.prev ? { n: L.prev.reduce((a, b) => a + b, 0), ok: L.prev[q.answer] || 0 } : null };
    if (L.teams) { // เฉลยข้อเดิมซ้ำ = เขียนทับ ไม่นับแต้มซ้ำ · ย้อนกลับมาเปิดข้อเก่าโดยไม่มีใครตอบ = คงแต้มเดิมของข้อนั้นไว้
      const now = teamNow();
      if (now.some((t) => t.n) || !L.tlog[L.K.idx]) L.tlog[L.K.idx] = now.map((t) => ({ ...t, pts: t.n ? Math.round((t.ok / t.n) * 100) : 0 }));
    }
    if (HOOKS.liveResult) HOOKS.liveResult({ K: L.K, mode: 'phone', counts: c, first: L.prev, by: [...L.ans.entries()].map(([w, a]) => [w, a.name, a.c]), joined: [...L.joined.entries()] }); // สรุปผลทั้งห้อง (js/teachfiles.js)
  }
  function onTeacherMsg(m) {
    if (!m || typeof m !== 'object' || !L.on) return;
    const who = String(m.who || '').slice(0, 24), name = String(m.name || '').trim().slice(0, 30) || 'ไม่ระบุชื่อ';
    if (!who) return;
    const tm = parseInt(m.team, 10);
    if (L.teams && tm >= 0 && tm < L.teams) L.team.set(who, tm);
    if (m.t === 'hello') {
      L.joined.set(who, name);
      const now = Date.now();
      if (now - L.helloAt > 1000) { L.helloAt = now; sendState(); } else { clearTimeout(L.helloTO); L.helloTO = setTimeout(sendState, 1000); }
      return paintCounts();
    }
    if (m.t === 'ans' && m.seq === L.seq && L.phase === 'open') {
      const q = curQ(), c = parseInt(m.c, 10);
      if (!q || !(c >= 0 && c < q.choices.length)) return;
      L.ans.set(who, { c, name }); L.joined.set(who, name);
      paintCounts();
    }
  }
  /** คำแนะนำก่อนเฉลย ไม่บอกว่าข้อไหนถูก · c = จำนวนคนต่อตัวเลือก · round = รอบที่เท่าไร */
  function coachHTML(c, round) {
    const q = curQ(); if (!q || !L.K || !L.K.coach || L.K.shown) return '';
    const n = c.reduce((a, b) => a + b, 0); if (n < 2) return '';
    const p = pct(c[q.answer] || 0, n);
    const t = round === 2 ? (p >= 70 ? 'หลังคุยกัน ส่วนใหญ่ตอบตรงกันแล้ว กดเฉลย แล้วให้นักเรียนอธิบายเหตุผล' : 'หลังคุยกันแล้วยังตอบไม่ตรงกัน กดเฉลย แล้วทำตัวอย่างเรื่องนี้ให้ดูอีกข้อ')
      : p > 70 ? 'ส่วนใหญ่ตอบตรงกัน กดเฉลยได้เลย แล้วให้นักเรียนอธิบายเหตุผล'
        : p >= 35 ? 'คำตอบยังแตกกัน ให้คุยกับคนข้าง ๆ 1 นาทีว่าทำไมเลือกข้อนั้น แล้วตอบอีกครั้ง'
          : 'ส่วนใหญ่ยังไม่ได้ ทำตัวอย่างให้ดูอีกข้อก่อน แล้วค่อยถามใหม่';
    return `<p class="lv-coach" id="lvCoach">${t}</p>`;
  }
  function barsHTML() {
    const q = curQ(), c = counts(), n = c.reduce((a, b) => a + b, 0), reveal = L.phase === 'reveal';
    const pn = L.prev ? L.prev.reduce((a, b) => a + b, 0) : 0;
    return q.choices.map((ch, i) => `<div class="lv-bar ${reveal && i === q.answer ? 'right' : ''}"><span>${LETTERS[i] || i + 1}</span>
      <div class="track"><i style="width:${pct(c[i], n)}%"></i></div><span class="n">${c[i]}${L.prev ? `<br><small class="muted">รอบแรก ${pct(L.prev[i], pn)}%</small>` : ''}</span></div>`).join('')
      + (reveal && n ? `<p class="small">ตอบถูก <b>${c[q.answer] || 0}</b> จาก ${n} คน (${pct(c[q.answer] || 0, n)}%)${L.prev && pn ? ` · รอบแรกถูก ${pct(L.prev[q.answer] || 0, pn)}%` : ''}${pct(c[q.answer] || 0, n) < 60 ? ' · ถูกน้อยกว่าครึ่งค่อนห้อง ลองอธิบายอีกทางหรือยกตัวอย่างเพิ่ม' : ''}</p>` : '');
  }
  function summaryText() {
    const rows = Object.values(L.log).sort((a, b) => a.no - b.no);
    if (!rows.length) return '';
    const lines = [`สรุปห้องสด ${L.K ? L.K.title : ''} (${new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })})`];
    rows.forEach((r) => lines.push(`ข้อ ${r.no}: ถูก ${r.ok}/${r.n} (${pct(r.ok, r.n)}%)${r.first ? ` · รอบแรก ${pct(r.first.ok, r.first.n)}%` : ''} — ${r.q}`));
    const weak = rows.filter((r) => r.n && pct(r.ok, r.n) < 60).map((r) => r.no);
    if (weak.length) lines.push(`ควรทบทวนอีกครั้ง: ข้อ ${weak.join(', ')}`);
    if (L.teams && Object.keys(L.tlog).length) lines.push('แต้มทีม: ' + teamTotals().map((p, i) => `ทีม${TEAMS[i][0]} ${p}`).join(' · '));
    return lines.join('\n');
  }
  function panelHTML() {
    if (!L.on) {
      const rows = Object.values(L.log);
      return `<section class="lv-panel" id="lvPanel"><div class="lv-head"><button class="btn" data-lv="start">📱 ให้นักเรียนตอบจากมือถือ</button><button class="btn ghost" data-lv="hands">✋ นับมือ (ไม่ใช้มือถือ)</button>
        <span class="small muted">ให้ทุกคนได้ตอบ ครูเห็นว่าทั้งห้องตอบอะไร ไม่จับเวลา ไม่มีอันดับ นักเรียนสแกน QR ได้โดยไม่ต้องมีบัญชี หรือชูนิ้วแล้วครูกดนับ</span></div>
        ${rows.length ? `<details><summary class="small">สรุปห้องสดรอบที่แล้ว (${rows.length} ข้อ)</summary><pre class="small" style="white-space:pre-wrap">${esc(summaryText())}</pre><button class="btn pr-sm" data-lv="copysum">คัดลอกสรุป</button></details>` : ''}</section>`;
    }
    const join = `${site().replace(/^https?:\/\//, '')}#/live`;
    const q = curQ(), n = L.ans.size;
    if (!q) return `<section class="lv-panel lv-idle" id="lvPanel">
      <div class="lv-head">
        <div><span class="small muted">เปิด <b>${esc(join)}</b> แล้วใส่รหัส</span><div class="lv-code">${L.code}</div>
          ${L.status === 'ok' ? '' : L.status === 'error' ? '<span class="small" style="color:var(--low)">เชื่อมต่อห้องสดไม่ได้ เครือข่ายนี้อาจปิดกั้น ลองใช้อินเทอร์เน็ตมือถือ</span>' : '<span class="small muted">กำลังเชื่อมต่อ…</span>'}</div>
        <div class="lv-qr" id="lvQr" title="สแกนเพื่อเข้าห้อง"></div>
        <div class="lv-stats"><b id="lvJoin">${L.joined.size}</b> คนในห้อง<br><span class="lv-round">${H.on ? 'นับมือเมื่อถึงโจทย์' : 'รอโจทย์ข้อต่อไป'}</span></div>
      </div>
      <div class="lv-btns"><button class="btn ghost pr-sm" data-lv="end">ปิดห้องสด</button></div>
    </section>`;
    return `<section class="lv-panel" id="lvPanel">
      <div class="lv-head">
        <div><span class="small muted">เปิด <b>${esc(join)}</b> แล้วใส่รหัส</span><div class="lv-code">${L.code}</div>
          ${L.status === 'ok' ? '' : L.status === 'error' ? '<span class="small" style="color:var(--low)">เชื่อมต่อห้องสดไม่ได้ เครือข่ายนี้อาจปิดกั้น ลองใช้อินเทอร์เน็ตมือถือ</span>' : '<span class="small muted">กำลังเชื่อมต่อ…</span>'}</div>
        <div class="lv-qr" id="lvQr" title="สแกนเพื่อเข้าห้อง"></div>
        <div class="lv-stats"><b id="lvAns">${n}</b> / <span id="lvJoin">${L.joined.size}</span> คนตอบแล้ว<br>
          <span class="lv-round">${L.phase === 'reveal' ? 'เฉลยแล้ว' : L.phase === 'closed' ? 'ปิดรับคำตอบ' : L.round === 2 ? 'รอบที่ 2 หลังคุยกัน' : 'กำลังรับคำตอบ'}</span></div>
      </div>
      <div class="lv-bars" id="lvBars" ${L.show ? '' : 'hidden'}>${q ? barsHTML() : ''}</div>
      <div id="lvCoachBox">${L.phase === 'reveal' ? '' : coachHTML(counts(), L.round)}</div>
      ${L.teams ? `<div class="lv-teams" id="lvTeams">${teamBoardHTML()}</div>` : ''}
      <div class="lv-btns">
        ${L.phase === 'open' ? '<button class="btn pr-sm" data-lv="close">ปิดรับคำตอบ</button>' : L.phase === 'closed' ? '<button class="btn pr-sm" data-lv="open">เปิดรับคำตอบอีกครั้ง</button>' : ''}
        ${L.show ? '<button class="btn pr-sm" data-lv="hide">ซ่อนผล</button>' : '<button class="btn pr-sm" data-lv="show">ดูผลทั้งห้อง</button>'}
        ${L.phase !== 'reveal' && L.round === 1 && n ? `<button class="btn pr-sm" data-lv="revote">${L.K && L.K.coach ? 'ตอบอีกครั้ง หลังคุยกับเพื่อน' : 'ให้คุยกับเพื่อน แล้วตอบใหม่'}</button>` : ''}
        ${L.phase !== 'reveal' && n < L.joined.size ? `<button class="btn ghost pr-sm" data-lv="missing">${L.missing ? 'ซ่อนชื่อ' : 'ใครยังไม่ตอบ'}</button>` : ''}
        <button class="btn ghost pr-sm" data-lv="end">ปิดห้องสด</button>
      </div>
      ${L.missing ? `<p class="small muted" id="lvMissing">${missingNames()}</p>` : ''}
      <label class="lv-teamset">เล่นเป็นทีม <select data-lvc="teams">${[0, 2, 3, 4].map((n) => `<option value="${n}" ${n === L.teams ? 'selected' : ''}>${n ? n + ' ทีม' : 'ไม่ใช้'}</option>`).join('')}</select>
        <span class="small muted">${L.teams ? 'นักเรียนเลือกทีมบนมือถือตามที่ครูแบ่ง แต้มของทีมในแต่ละข้อคือร้อยละของคนในทีมที่ตอบถูก ไม่มีอันดับรายคน' : 'เปิดเมื่ออยากให้ช่วยกันเป็นทีม คะแนนเป็นของทีม ไม่มีอันดับรายคน'}</span></label>
    </section>`;
  }
  const missingNames = () => [...L.joined.entries()].filter(([w]) => !L.ans.has(w)).map(([, nm]) => esc(nm)).join(' · ') || 'ตอบครบแล้ว';

  /* ---------- นับมือ: ห้องที่ใช้มือถือไม่ได้ นักเรียนชูนิ้วหรือชูบัตร ครูกดนับ ---------- */
  const H = { on: false, key: '', counts: [], prev: null, round: 1 };
  function hSync() {
    const q = curQ(); if (!q) return;
    const key = L.K.idx + '|' + q.q;
    if (key !== H.key) { H.key = key; H.counts = Array(q.choices.length).fill(0); H.prev = null; H.round = 1; }
    if (L.K.shown) { const n = H.counts.reduce((a, b) => a + b, 0); if (n) L.log[L.K.idx] = { no: L.K.idx + 1, q: String(q.q).slice(0, 80), n, ok: H.counts[q.answer] || 0, first: H.prev ? { n: H.prev.reduce((a, b) => a + b, 0), ok: H.prev[q.answer] || 0 } : null }; }
    if (L.K.shown && HOOKS.liveResult) HOOKS.liveResult({ K: L.K, mode: 'hands', counts: H.counts.slice(), first: H.prev }); // สรุปผลทั้งห้อง (js/teachfiles.js)
  }
  function handsHTML() {
    const q = curQ(), n = H.counts.reduce((a, b) => a + b, 0), reveal = !!L.K.shown, pn = H.prev ? H.prev.reduce((a, b) => a + b, 0) : 0;
    return `<section class="lv-panel" id="lvPanel">
      <div class="lv-head"><div><b>✋ นับมือ</b><br><span class="small muted">ให้ทุกคนชูนิ้ว 1–${q.choices.length} หรือชูบัตร ${LETTERS.slice(0, q.choices.length).split('').join(' ')} พร้อมกัน แล้วกดนับ</span></div>
        <div class="lv-stats"><b>${n}</b> คน<br><span class="lv-round">${reveal ? 'เฉลยแล้ว' : H.round === 2 ? 'รอบที่ 2 หลังคุยกัน' : 'รอบแรก'}</span></div></div>
      <div class="lv-bars">${q.choices.map((ch, i) => `<div class="lv-bar lv-hand ${reveal && i === q.answer ? 'right' : ''}"><span>${LETTERS[i] || i + 1}</span><div class="track"><i style="width:${pct(H.counts[i], n)}%"></i></div>
        <span class="n"><button class="btn pr-sm" data-lv="h-" data-i="${i}" aria-label="ลด">−</button><b>${H.counts[i]}</b><button class="btn pr-sm" data-lv="h+" data-i="${i}" aria-label="เพิ่ม">+</button>${H.prev ? `<small class="muted">รอบแรก ${pct(H.prev[i], pn)}%</small>` : ''}</span></div>`).join('')}
        ${reveal && n ? `<p class="small">ตอบถูก <b>${H.counts[q.answer] || 0}</b> จาก ${n} คน (${pct(H.counts[q.answer] || 0, n)}%)${H.prev && pn ? ` · รอบแรกถูก ${pct(H.prev[q.answer] || 0, pn)}%` : ''}</p>`
          : L.K.coach ? coachHTML(H.counts, H.round) : n && H.round === 1 ? '<p class="small muted">ถ้าคำตอบแตกเป็นหลายข้อ ให้จับคู่คุยกันว่าทำไมเลือกข้อนั้น แล้วชูใหม่อีกรอบ</p>' : ''}</div>
      <div class="lv-btns">${!reveal && H.round === 1 && n ? '<button class="btn pr-sm" data-lv="h-revote">ให้คุยกับเพื่อน แล้วชูใหม่</button>' : ''}
        <button class="btn ghost pr-sm" data-lv="h-reset">ล้างการนับข้อนี้</button><button class="btn ghost pr-sm" data-lv="h-end">เลิกนับมือ</button></div>
    </section>`;
  }
  function renderInto() {
    const main = document.querySelector('[data-lv-mount]') || document.querySelector('main.klass'); if (!main) return;
    const old = $('lvPanel'); if (old) old.remove();
    main.insertAdjacentHTML('beforeend', H.on && L.K && curQ() ? handsHTML() : panelHTML());
    if (L.on) drawQR();
  }
  function paintPanel() { if ($('lvPanel')) renderInto(); }
  let countsT = 0;
  function paintCounts() { // อัปเดตตัวเลขแบบไม่วาดทั้งแผง (ไม่เกิน 4 ครั้งต่อวินาที)
    if (countsT) return;
    countsT = setTimeout(() => {
      countsT = 0;
      const a = $('lvAns'), j = $('lvJoin'), b = $('lvBars'), ms = $('lvMissing');
      if (a) a.textContent = L.ans.size; if (j) j.textContent = L.joined.size;
      if (b && L.show && curQ()) b.innerHTML = barsHTML();
      const cb = $('lvCoachBox'); if (cb) cb.innerHTML = L.phase === 'reveal' ? '' : coachHTML(counts(), L.round);
      const tb = $('lvTeams'); if (tb && L.teams) tb.innerHTML = teamBoardHTML();
      if (ms) ms.innerHTML = missingNames();
      if (L.round === 1 && L.ans.size && !document.querySelector('[data-lv="revote"]') && L.phase !== 'reveal') paintPanel();
    }, 250);
  }
  // QR: โหลดตัวสร้าง QR เมื่อจำเป็นเท่านั้น โหลดไม่ได้ก็ไม่แสดง
  let qrLib = null;
  function drawQR() {
    const box = $('lvQr'); if (!box) return;
    const url = `${site()}#/live/${L.code}`;
    const paint = () => { try { const qr = window.qrcode(0, 'M'); qr.addData(url); qr.make(); box.innerHTML = qr.createSvgTag({ cellSize: 3, margin: 0, scalable: true }); } catch (e) { box.hidden = true; } };
    if (window.qrcode) return paint();
    if (!qrLib) qrLib = new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    qrLib.then(paint, () => { box.hidden = true; });
  }
  HOOKS.liveOn = (room) => L.on || (!room && H.on); // หน้าสอนใช้ตั้งหัวข้อช่องคำตอบ · room = ถามเฉพาะห้องที่ตอบจากมือถือ (js/teach.js)
  HOOKS.classRendered = (K) => { L.K = K; if (L.on) sync(); if (H.on) hSync(); renderInto(); };

  /* =========================================================
     ฝั่งนักเรียน #/live/<รหัส>
     ========================================================= */
  const S = { code: '', tr: null, who: '', name: '', st: null, mine: null, mineSeq: -1, status: '', ended: false, hello: 0, lost: 0, team: null };
  const myTeam = (m) => (m && m.teams && S.team !== null && S.team < m.teams ? S.team : null); // ทีมของฉันในห้องนี้ (null = ยังไม่ได้เลือก หรือครูไม่ได้เล่นเป็นทีม)
  function myWho() {
    let w = LS.get('cn_lv_who', '');
    if (!/^[a-z0-9]{8,24}$/.test(w)) { w = Math.random().toString(36).slice(2, 10) + Date.now().toString(36); LS.set('cn_lv_who', w); }
    return w;
  }
  function studentName() {
    const s = window.Store && window.Store.session ? window.Store.session() : null;
    if (s && s.type === 'student') { const chk = window.Store.checkCode(s.code); if (chk.ok) return chk.rec.nick || chk.rec.name; }
    return LS.get('cn_lv_name', '');
  }
  function navLive() {
    const C = X(), s = window.Store && window.Store.session ? window.Store.session() : null;
    if (s && s.type === 'student') { const chk = window.Store.checkCode(s.code); if (chk.ok) return C.studentNav(chk.rec); }
    if (s && s.type === 'admin') return C.adminNav('');
    return C.header('<a href="#/">หน้าแรก</a><a href="#/practice">ห้องซ้อม</a>');
  }
  function leave() { if (S.tr) { S.tr.close(); S.tr = null; } clearInterval(S.hello); clearTimeout(S.lost); S.okAt = 0; }
  function pageLive(arg) {
    const C = X(), code = norm(arg);
    if (S.code !== code) { leave(); const t = parseInt(LS.get('cn_lv_team_' + code, ''), 10); Object.assign(S, { code, st: null, mine: null, mineSeq: -1, ended: false, status: '', team: t >= 0 && t < 4 ? t : null }); }
    S.name = S.name || studentName();
    if (!code || code.length < 5) {
      C.$app.innerHTML = `${navLive()}<main class="narrow lv-join"><section class="card"><p class="eyebrow">ห้องเรียนสด</p><h1>ใส่รหัสห้อง</h1>
        <p class="muted">รหัส 5 ตัวที่ครูแสดงบนจอหน้าห้อง</p>
        <form id="lvForm" class="row"><input id="lvCode" maxlength="5" autocomplete="off" autocapitalize="characters" placeholder="เช่น K7QMP" style="text-transform:uppercase;letter-spacing:.15em;font-weight:700"><button class="btn primary">เข้าห้อง</button></form></section></main>${C.footer()}`;
      const f = $('lvForm'); if (f) f.onsubmit = (e) => { e.preventDefault(); const v = norm($('lvCode').value); if (v.length === 5) location.hash = '#/live/' + v; };
      return;
    }
    if (!S.name) {
      C.$app.innerHTML = `${navLive()}<main class="narrow lv-join"><section class="card"><p class="eyebrow">ห้องเรียนสด · รหัส ${code}</p><h1>ชื่อที่จะให้ครูเห็น</h1>
        <p class="muted">ใช้ชื่อเล่นก็ได้ ครูจะเห็นชื่อนี้เมื่อดูว่าใครตอบแล้ว เพื่อน ๆ ไม่เห็นคำตอบของเรา</p>
        <form id="lvName" class="row"><input id="lvNm" maxlength="30" placeholder="เช่น มิว ม.2/3" value="${esc(LS.get('cn_lv_name', ''))}"><button class="btn primary">เข้าห้อง</button></form></section></main>${C.footer()}`;
      const f = $('lvName'); if (f) f.onsubmit = (e) => { e.preventDefault(); const v = $('lvNm').value.trim().slice(0, 30); if (!v) return; S.name = v; LS.set('cn_lv_name', v); pageLive(code); };
      return;
    }
    S.who = myWho();
    if (!S.tr && !S.ended) {
      S.status = 'connecting';
      S.tr = transport(code, 'student', onStudentMsg, (st) => {
        S.status = st;
        if (st === 'ok') { sayHello(); clearInterval(S.hello); S.hello = setInterval(sayHello, 15000); S.okAt = Date.now(); clearTimeout(S.lost); S.lost = setTimeout(() => { if (!S.st) paintLive(); }, 7000); }
        paintLive();
      });
      if (!S.tr) S.status = 'none';
    }
    paintLive();
  }
  function sayHello() { if (S.tr) S.tr.send({ t: 'hello', who: S.who, name: S.name, team: S.team }); }
  function onStudentMsg(m) {
    if (!m || typeof m !== 'object') return;
    if (m.t === 'end') { S.ended = true; leave(); return paintLive(); }
    if (m.t !== 'state' || !(m.n >= 2 && m.n <= 6)) return;
    if (!S.st || S.st.seq !== m.seq) { if (S.mineSeq !== m.seq) S.mine = null; }
    S.st = m; paintLive();
  }
  function paintLive() {
    if (!/^#\/live/.test(location.hash)) return;
    const C = X(), m = S.st;
    let body;
    if (S.ended) body = '<div class="lv-wait"><h2>ครูปิดห้องสดแล้ว</h2><p>ขอบคุณที่ร่วมตอบ</p><a class="btn" href="#/practice">ไปที่ห้องซ้อม</a></div>';
    else if (S.status === 'none') body = '<div class="lv-wait"><h2>เบราว์เซอร์นี้ใช้ห้องสดไม่ได้</h2><p>ลองเปิดด้วย Chrome หรือ Safari</p></div>';
    else if (S.status === 'error') body = '<div class="lv-wait"><h2>เชื่อมต่อไม่ได้</h2><p>ลองเปลี่ยนไปใช้อินเทอร์เน็ตมือถือ แล้วกดลองใหม่</p><button class="btn primary" data-lvs="retry">ลองใหม่</button></div>';
    else if (!m) body = `<div class="lv-wait"><h2>${S.status === 'ok' ? 'รอครูเปิดข้อ…' : 'กำลังเชื่อมต่อ…'}</h2>${S.okAt && Date.now() - S.okAt > 6500 ? '<p class="small muted">ยังไม่พบห้องนี้ ตรวจรหัสห้องกับครูอีกครั้ง หรือรอให้ครูเปิดโหมดตอบจากมือถือ</p>' : ''}</div>`;
    else if (m.teams && myTeam(m) === null) {
      body = `<p class="small muted">ข้อที่ ${m.idx} / ${m.total}</p><h2 style="margin:6px 0 0">คาบนี้เล่นเป็นทีม</h2><p class="muted">เลือกทีมตามที่ครูแบ่ง คะแนนเป็นของทั้งทีม ไม่มีอันดับรายคน</p>
        <div class="lv-teampick">${Array.from({ length: m.teams }, (_, i) => `<button data-lvs="team" data-i="${i}" style="--tc:${TEAMS[i][1]}">${teamTag(i)}</button>`).join('')}</div>`;
    } else {
      const reveal = m.phase === 'reveal', canAns = m.phase === 'open';
      const mine = S.mineSeq === m.seq ? S.mine : null, tm = myTeam(m);
      const board = tm !== null && m.tot ? `<div class="lv-tscore"><div class="lv-teams">${m.tot.map((pts, i) => `<div class="lv-team" style="--tc:${TEAMS[i][1]}"><span class="nm">${teamTag(i)}${i === tm ? ' <span class="small muted">(ทีมฉัน)</span>' : ''}</span><div class="track"><i style="width:${pct(pts, Math.max(1, ...m.tot))}%"></i></div><span class="n">${pts} แต้ม${reveal && m.ts && m.ts[i] ? `<small>${m.ts[i].n ? `ข้อนี้ถูก ${m.ts[i].ok}/${m.ts[i].n}` : 'ข้อนี้ไม่มีคนตอบ'}</small>` : ''}</span></div>`).join('')}</div></div>` : '';
      body = `<p class="small muted">ข้อที่ ${m.idx} / ${m.total}${m.round === 2 && !reveal ? '' : ''}</p>
        ${m.round === 2 && canAns ? '<p class="trial"><b>รอบที่ 2</b> คุยกับเพื่อนข้าง ๆ ว่าทำไมถึงเลือกข้อนั้น แล้วตอบใหม่อีกครั้ง</p>' : ''}
        <div class="lv-choices">${Array.from({ length: m.n }, (_, i) => `<button data-lvs="ans" data-c="${i}" class="${mine === i ? 'on' : ''} ${reveal ? (i === m.answer ? 'right' : mine === i ? 'wrong' : '') : ''}" ${canAns ? '' : 'disabled'}><b>${LETTERS[i] || i + 1}</b>${m.ch && m.ch[i] ? `<span>${esc(m.ch[i])}</span>` : ''}</button>`).join('')}</div>
        <p class="center">${reveal ? (mine == null ? `คำตอบคือ <b>${LETTERS[m.answer]}</b>` : mine === m.answer ? '<b style="color:var(--good)">ถูกต้อง ✓</b>' : `ยังไม่ถูก คำตอบคือ <b>${LETTERS[m.answer]}</b> ฟังครูอธิบายนะ`)
          : canAns ? (mine == null ? 'ดูโจทย์บนจอหน้าห้อง แล้วเลือกคำตอบ' : 'ส่งคำตอบแล้ว เปลี่ยนได้จนกว่าครูจะปิดรับ') : 'ครูปิดรับคำตอบแล้ว ดูที่จอหน้าห้อง'}</p>${board}`;
    }
    C.$app.innerHTML = `${navLive()}<main class="narrow lv-join"><div class="page-head"><p class="eyebrow">ห้องเรียนสด · รหัส ${S.code}</p><h1>${esc((m && m.title) || 'ห้องเรียนสด')}</h1></div>
      <section class="card">${body}</section>
      <p class="small muted center">ชื่อที่ครูเห็น: ${esc(S.name)} · <button class="link" data-lvs="rename">เปลี่ยนชื่อ</button>${myTeam(m) !== null ? ` · <span class="lv-myteam" style="--tc:${TEAMS[myTeam(m)][1]}">${teamTag(myTeam(m))}</span> · <button class="link" data-lvs="reteam">เปลี่ยนทีม</button>` : ''}</p></main>${C.footer()}`;
  }

  /* ---------- ปุ่ม ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-lv],[data-lvs]'); if (!t) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const a = t.dataset.lv;
    if (a === 'start') return startLive(L.K);
    if (a === 'hands') { H.on = true; H.key = ''; hSync(); return renderInto(); }
    if (a === 'h+' || a === 'h-') { const i = parseInt(t.dataset.i, 10); if (H.counts[i] != null) H.counts[i] = Math.max(0, H.counts[i] + (a === 'h+' ? 1 : -1)); hSync(); return renderInto(); }
    if (a === 'h-revote') { H.prev = H.counts.slice(); H.counts = H.counts.map(() => 0); H.round = 2; return renderInto(); }
    if (a === 'h-reset') { H.counts = H.counts.map(() => 0); H.prev = null; H.round = 1; if (L.K) delete L.log[L.K.idx]; hSync(); return renderInto(); }
    if (a === 'h-end') { H.on = false; return renderInto(); }
    if (a === 'end') { if (!confirm('ปิดห้องสด? มือถือของนักเรียนจะขึ้นว่าครูปิดห้องแล้ว')) return; return endLive(); }
    if (a === 'close') { L.phase = 'closed'; sendState(); return paintPanel(); }
    if (a === 'open') { L.phase = 'open'; sendState(); return paintPanel(); }
    if (a === 'show') { L.show = true; return paintPanel(); }
    if (a === 'hide') { L.show = false; return paintPanel(); }
    if (a === 'missing') { L.missing = !L.missing; return paintPanel(); }
    if (a === 'revote') { L.prev = counts(); L.ans = new Map(); L.round = 2; L.phase = 'open'; L.seq++; L.show = false; sendState(); return paintPanel(); }
    if (a === 'copysum') { const txt = summaryText(); if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => { t.textContent = 'คัดลอกแล้ว ✓'; }, () => prompt('คัดลอก', txt)); else prompt('คัดลอก', txt); return; }
    const s = t.dataset.lvs;
    if (s === 'ans') {
      const m = S.st; if (!m || m.phase !== 'open' || !S.tr) return;
      S.mine = parseInt(t.dataset.c, 10); S.mineSeq = m.seq;
      S.tr.send({ t: 'ans', who: S.who, name: S.name, seq: m.seq, c: S.mine, team: myTeam(m) });
      return paintLive();
    }
    if (s === 'team') { const i = parseInt(t.dataset.i, 10); if (S.st && i >= 0 && i < S.st.teams) { S.team = i; LS.set('cn_lv_team_' + S.code, String(i)); sayHello(); if (S.mine !== null && S.mineSeq === S.st.seq && S.st.phase === 'open' && S.tr) S.tr.send({ t: 'ans', who: S.who, name: S.name, seq: S.st.seq, c: S.mine, team: i }); } return paintLive(); }
    if (s === 'reteam') { S.team = null; return paintLive(); }
    if (s === 'rename') { const v = prompt('ชื่อที่จะให้ครูเห็น', S.name); if (v && v.trim()) { S.name = v.trim().slice(0, 30); LS.set('cn_lv_name', S.name); sayHello(); paintLive(); } return; }
    if (s === 'retry') { leave(); S.status = ''; return pageLive(S.code); }
  }, true);
  document.addEventListener('change', (e) => {
    const sel = e.target.closest && e.target.closest('[data-lvc="teams"]'); if (!sel) return;
    L.teams = Math.min(4, Math.max(0, parseInt(sel.value, 10) || 0)); LS.set('cn_lv_teams', String(L.teams));
    L.tlog = {}; [...L.team.entries()].forEach(([w, t]) => { if (t >= L.teams) L.team.delete(w); }); // เปลี่ยนจำนวนทีม = เริ่มนับแต้มใหม่
    sendState(); paintPanel();
  });
  window.addEventListener('hashchange', () => {
    if (!/^#\/live/.test(location.hash)) leave();
    if (!/^#\/(admin\/class|teach-demo|admin\/deck|deck-demo)/.test(location.hash)) { H.on = false; if (L.on) endLive(); } // ออกจากโหมดสอนหน้าห้องหรือหน้าสอน = ปิดห้องสด
  });
  PAGES.live = (arg) => pageLive(arg);
})();
