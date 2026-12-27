/* =========================================================
   guard.js — รหัส 1 รหัส ใช้ได้ 1 คน (27 ธ.ค. 2569)
   ดรีมสั่ง: "มีคนเหลี่ยม เช่น ซื้อรหัสเดียวแล้วใช้ 2 คนแบ่งกันใช้ ช่วยแก้ปัญหาตรงนี้ให้ด้วย"
   วิธีทำงาน: เบราว์เซอร์สุ่มรหัสประจำเครื่องเก็บไว้ในเครื่อง แล้วบอกฐานข้อมูลทุกครั้งที่ใช้รหัสเข้าเรียน
     ฐานข้อมูล (supabase/guard.sql) ตัดสินว่าใช้ได้ไหม: ไม่เกิน 2 เครื่องต่อรหัส เป็นมือถือได้ 1 เครื่อง ใช้ทีละเครื่อง
     ถ้าไม่ผ่าน ไฟล์นี้ขึ้นหน้าจอบังบทเรียน พร้อมปุ่มย้ายมาใช้เครื่องนี้ (จำกัดจำนวนครั้ง) หรือออกจากระบบ
   เปิดใช้: guard: true ใน js/config.js หลังรัน supabase/guard.sql แล้ว · เครื่องต้นฉบับลองได้ด้วย ?guard=1
     ถ้าฐานข้อมูลยังไม่ได้ติดตั้งหรือเชื่อมต่อไม่ได้ ไฟล์นี้ปล่อยให้เรียนต่อตามปกติ (ไม่ขวางคนที่จ่ายเงินแล้ว)
   ไม่แตะไฟล์อื่น: ฟังการเปลี่ยนหน้าเอง และต่อท้ายหน้า "การใช้งาน" ของดรีมผ่าน CN_HOOKS.usageExtra
   ข้อมูลที่ส่ง: รหัสสุ่มของเบราว์เซอร์ ชนิดเครื่องแบบกว้าง ๆ (เช่น "iPhone · Safari") และรหัสย่อของชนิดเครื่องกับขนาดจอ ไม่มี IP ไม่มีตำแหน่ง
   ========================================================= */
(() => {
  const cfg = window.CLARINERD_CONFIG || {};
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const ON = cfg.guard === true || (LOCAL && /[?&]guard=1/.test(location.search));
  window.CN_GUARD_ON = ON;   // js/app.js ใช้เลือกข้อความในหน้าข้อตกลง
  if (!window.Store) return;
  const SIM = LOCAL && !Store.remote;   // โหมดออฟไลน์ในเครื่องต้นฉบับ: จำลองผลด้วย localStorage cn_guard_sim
  const LINE = 'https://line.me/ti/p/~k.kaewta19';
  // หน้าที่ใครก็เปิดได้โดยไม่ต้องมีรหัส: ไม่ต้องตรวจเครื่อง
  const PUBLIC = new Set(['', 'enter', 'teacher', 'teachers', 'buy', 'pay', 'paid', 'pay-sim', 'terms', 'about', 'news', 'preview', 'try', 'glossary', 'vocab', 'game', 'practice', 'ps',
    'plans', 'plan', 'term', 'teach-demo', 'sheet-demo', 'deck-demo', 'paper-demo', 'class-summary', 'live', 'admin']);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const page = () => location.hash.replace(/^#\/?/, '').split('/')[0];
  const sess = () => { const s = Store.session && Store.session(); return s && s.type === 'student' && s.code ? s : null; };

  /* ---------- รู้จักเครื่อง ---------- */
  let memId = '';
  function deviceId() {
    let id = memId;
    try { id = localStorage.getItem('cn_device') || id; } catch (e) { /* เก็บในเครื่องไม่ได้ (โหมดส่วนตัว): ใช้ค่าชั่วคราวของหน้านี้ */ }
    if (!/^[A-Za-z0-9_-]{16,64}$/.test(id)) {
      const b = new Uint8Array(16);
      (window.crypto || window.msCrypto).getRandomValues(b);
      id = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
      try { localStorage.setItem('cn_device', id); } catch (e) { /* ไม่เป็นไร */ }
    }
    memId = id;
    return id;
  }
  // แฮชสั้น ๆ (ไม่ใช่เรื่องความลับ ใช้แค่ให้เครื่องเดียวกันคนละเบราว์เซอร์ได้ค่าเดียวกัน)
  function hash(str) {
    let h1 = 0xdeadbeef ^ 7, h2 = 0x41c6ce57 ^ 7;
    for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }
  /** ชนิดเครื่อง (phone = มือถือ · big = คอมหรือแท็บเล็ต) ป้ายที่คนอ่านได้ และรหัสย่อของเครื่อง
      ดูจากขนาดจอจริงและการสัมผัส จึงไม่เปลี่ยนเมื่อกด "ขอเว็บไซต์สำหรับเดสก์ท็อป" */
  function describe(nav, scr, dpr) {
    nav = nav || navigator; scr = scr || screen;
    const ua = nav.userAgent || '', tp = nav.maxTouchPoints || 0;
    const sw = Math.min(scr.width || 0, scr.height || 0), sh = Math.max(scr.width || 0, scr.height || 0);
    const small = sw > 0 && sw <= 500;
    const apple = /iPhone|iPod|iPad/.test(ua) || (/Macintosh/.test(ua) && tp > 1);
    const phone = (tp > 0 && small) || /iPhone|iPod|Android.+Mobile|Windows Phone/.test(ua);
    const os = apple ? (phone ? 'iPhone' : 'iPad')
      : /Android/.test(ua) || (phone && /Linux/.test(ua)) ? 'Android'
      : /Windows/.test(ua) ? 'Windows' : /Macintosh|Mac OS X/.test(ua) ? 'Mac' : /CrOS/.test(ua) ? 'Chromebook' : /Linux/.test(ua) ? 'Linux' : 'อุปกรณ์';
    const br = /\bLine\//i.test(ua) ? 'LINE' : /FBAN|FBAV|FB_IAB/.test(ua) ? 'Facebook' : /Instagram/.test(ua) ? 'Instagram' : /TikTok|musical_ly|Bytedance/i.test(ua) ? 'TikTok'
      : /EdgA?\/|EdgiOS/.test(ua) ? 'Edge' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /OPR\/|OPT\//.test(ua) ? 'Opera' : /FxiOS|Firefox\//.test(ua) ? 'Firefox'
      : /CriOS|Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : '';
    const name = os === 'Android' ? (phone ? 'มือถือ Android' : 'แท็บเล็ต Android') : os === 'Windows' ? 'คอม Windows' : os;
    const kind = phone ? 'phone' : 'big';
    const ratio = Number(dpr === undefined ? window.devicePixelRatio : dpr) || 1;
    // มือถือ: ชนิดเครื่อง ขนาดจอ ความละเอียด · คอม: ไม่ใช้ความละเอียดเพราะเปลี่ยนตามการซูมหน้าเว็บ
    const slot = hash([kind, os, sw + 'x' + sh, phone ? ratio.toFixed(2) : '', tp > 0 ? 't' : 'm'].join('|'));
    return { id: deviceId(), kind, slot, label: name + (br ? ' · ' + br : '') };
  }

  /* ---------- คุยกับฐานข้อมูล (ผิดพลาดเมื่อไร ถือว่าผ่าน) ---------- */
  let dead = false;   // ฐานข้อมูลยังไม่ได้ติดตั้ง guard.sql: ไม่ต้องถามซ้ำในการเปิดหน้านี้
  try { dead = sessionStorage.getItem('cn_guard_dead') === '1'; } catch (e) { /* ไม่เป็นไร */ }
  async function call(fn, args) {
    if (SIM) return simCall(fn, args);
    const sb = Store._sb;
    if (!sb || dead) return null;
    try {
      const { data, error } = await sb.rpc(fn, args);
      if (error) {
        if (/PGRST202|404|does not exist|Could not find/i.test(String(error.code || '') + ' ' + String(error.message || ''))) { dead = true; try { sessionStorage.setItem('cn_guard_dead', '1'); } catch (e) { /* ไม่เป็นไร */ } }
        return null;
      }
      return data;
    } catch (e) { return null; }
  }
  // จำลองในเครื่องต้นฉบับ: ตั้ง localStorage cn_guard_sim = phone | total | nomove | in_use เพื่อดูหน้าจอแต่ละแบบ
  function simCall(fn, args) {
    let how = '';
    try { how = localStorage.getItem('cn_guard_sim') || ''; } catch (e) { /* ไม่เป็นไร */ }
    const devs = [{ label: 'iPhone · Safari', kind: 'phone', last: new Date(Date.now() - 26 * 3600e3).toISOString() }, { label: 'คอม Windows · Chrome', kind: 'big', last: new Date(Date.now() - 3 * 86400e3).toISOString() }];
    if (fn === 'guard_enter') {
      if (args.p_take && how !== 'nomove') { try { localStorage.removeItem('cn_guard_sim'); } catch (e) { /* ไม่เป็นไร */ } return { ok: true, first: false, max: 2, phones: 1, one: true }; }
      if (how === 'phone' || how === 'total' || how === 'nomove') return { ok: false, reason: 'device_limit', conflict: how === 'total' ? 'total' : 'phone', kind: how === 'total' ? 'big' : 'phone', max: 2, phones: 1, moves: 2, moves_left: how === 'nomove' ? 0 : 1, devices: how === 'total' ? devs : devs.slice(0, 1) };
      if (how === 'in_use') return { ok: false, reason: 'in_use', device: devs[1] };
      let first = false;
      try { first = !localStorage.getItem('cn_guard_sim_seen'); localStorage.setItem('cn_guard_sim_seen', '1'); } catch (e) { /* ไม่เป็นไร */ }
      return { ok: true, first, max: 2, phones: 1, one: true };
    }
    if (fn === 'guard_beat') return how === 'in_use' ? { ok: false, reason: 'in_use', device: devs[1] } : { ok: true };
    if (fn === 'guard_overview') {
      const set = (() => { try { return JSON.parse(localStorage.getItem('cn_guard_sim_set') || 'null'); } catch (e) { return null; } })() || { on: true, max_devices: 2, max_phones: 1, moves: 2, one: true };
      return { ok: true, settings: set, totals: { codes: 14, devices: 19 }, codes: [
        { code: 'CN-TEST-AAAA', name: 'น้องมิว ม.6', active: true, exempt: false, devices: devs, blocks: 7, moves: 2, takeovers: 11, last: new Date(Date.now() - 2 * 3600e3).toISOString(), score: 36 },
        { code: 'CN-TEST-BBBB', name: 'ภูมิ', active: true, exempt: false, devices: devs.slice(0, 1), blocks: 0, moves: 1, takeovers: 0, last: new Date(Date.now() - 5 * 86400e3).toISOString(), score: 2 },
        { code: 'CN-TEST-CCCC', name: 'ห้อง ม.4/2 (รหัสห้อง)', active: true, exempt: true, devices: [], blocks: 0, moves: 0, takeovers: 0, last: null, score: 0 }] };
    }
    if (fn === 'guard_settings_save') { try { localStorage.setItem('cn_guard_sim_set', JSON.stringify({ on: !!args.p_on, max_devices: args.p_max_devices, max_phones: Math.min(args.p_max_phones, args.p_max_devices), moves: args.p_moves, one: !!args.p_one })); } catch (e) { /* ไม่เป็นไร */ } return { ok: true }; }
    return { ok: true };
  }

  /* ---------- หน้าจอ ---------- */
  if (!document.getElementById('guard-css')) {
    const st = document.createElement('style');
    st.id = 'guard-css';
    st.textContent = `
.gd-veil{position:fixed;inset:0;z-index:9990;display:grid;place-items:center;padding:20px;background:color-mix(in oklab,var(--paper) 86%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);overflow:auto}
.gd-box{width:min(460px,100%);background:var(--card);border:1px solid var(--line-2);border-radius:18px;padding:26px 24px;box-shadow:0 18px 60px rgba(0,0,0,.35)}
.gd-box h2{margin:0 0 8px;font-size:1.3rem;line-height:1.35}
.gd-box p{margin:0 0 12px;color:var(--ink-2);line-height:1.6}
.gd-list{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:8px}
.gd-list li{display:flex;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--paper-2);font-size:.92rem}
.gd-list li span{color:var(--muted);white-space:nowrap}
.gd-box .btn{width:100%;margin-top:8px}
.gd-box .gd-note{font-size:.84rem;color:var(--muted);margin:10px 0 0}
.gd-box .error{margin:8px 0 0}
.gd-toast{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9980;width:min(520px,calc(100% - 24px));display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:14px;background:var(--card);border:1px solid var(--line-2);box-shadow:0 10px 36px rgba(0,0,0,.3);font-size:.9rem;line-height:1.5;color:var(--ink-2)}
.gd-toast b{color:var(--ink)}
.gd-toast button{flex:none;background:none;border:0;color:var(--muted);font-size:1.2rem;line-height:1;cursor:pointer;padding:2px 4px}
.gd-set{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:10px 0}
.gd-set label{display:grid;gap:5px;font-weight:600;font-size:.9rem}
.gd-set label.ck{display:flex;gap:10px;align-items:center;font-weight:500;grid-column:1/-1}
.gd-set label.ck input{width:auto}
.gd-dev{display:block;white-space:nowrap}
@media (max-width:640px){.gd-set{grid-template-columns:1fr}}
`;
    document.head.appendChild(st);
  }
  const ago = (iso) => {
    const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
    if (!(m >= 0)) return '';
    if (m < 2) return 'เมื่อสักครู่';
    if (m < 60) return m + ' นาทีที่แล้ว';
    if (m < 60 * 36) return Math.round(m / 60) + ' ชั่วโมงที่แล้ว';
    return Math.round(m / 1440) + ' วันที่แล้ว';
  };
  const kindTH = (k) => (k === 'phone' ? 'มือถือ' : 'คอมหรือแท็บเล็ต');
  const st = { shown: null, block: null, lastEnter: 0, busy: false, off: false, lastBeat: 0 };   // block = ผลล่าสุดที่ไม่ผ่าน (จำไว้จนกว่าจะผ่าน)

  function hide() {
    const v = document.getElementById('gdVeil');
    if (v) v.remove();
    if (st.shown) document.documentElement.style.overflow = st.prevOverflow || '';
    st.shown = null;
  }
  function show(r) {
    hide();
    const pay = !!Store.payEnabled, me = describe();
    let title = '', body = '', btn = '', note = '';
    if (r.reason === 'in_use') {
      title = 'รหัสนี้กำลังเปิดใช้อยู่ในอีกเครื่อง';
      body = `<p>${r.device && r.device.label ? 'เครื่องนั้นคือ <b>' + esc(r.device.label) + '</b> ' : ''}รหัส 1 รหัสใช้ได้ 1 คน และใช้ได้ทีละเครื่อง ถ้ากดใช้เครื่องนี้ อีกเครื่องจะหยุดใช้ภายใน 1 นาที</p>`;
      btn = '<button class="btn primary" id="gdTake">ใช้เครื่องนี้แทน</button>';
    } else {
      const phone = r.conflict === 'phone';
      title = phone ? 'รหัสนี้ใช้กับมือถืออีกเครื่องอยู่แล้ว' : `รหัสนี้ใช้ครบ ${r.max} เครื่องแล้ว`;
      body = `<p>รหัส 1 รหัสใช้ได้ 1 คน บนมือถือ ${r.phones} เครื่อง รวมกับคอมพิวเตอร์หรือแท็บเล็ตแล้วไม่เกิน ${r.max} เครื่อง เครื่องที่ใช้รหัสนี้อยู่ตอนนี้</p>
        <ul class="gd-list">${(r.devices || []).map((d) => `<li><b>${esc(d.label || kindTH(d.kind))}</b><span>ใช้ล่าสุด ${esc(ago(d.last))}</span></li>`).join('')}</ul>`;
      if (r.moves_left > 0) {
        btn = '<button class="btn primary" id="gdTake">ย้ายมาใช้เครื่องนี้</button>';
        // ฐานข้อมูลเอาเครื่องชนิดเดียวกับเครื่องนี้ออกก่อน (มือถือแทนมือถือ คอมแทนคอม) ถ้าไม่มีจึงเอาเครื่องที่ไม่ได้ใช้นานที่สุดออก
        const sameKind = (r.devices || []).some((d) => d.kind === r.kind);
        const who = phone || (sameKind && r.kind === 'phone') ? 'มือถือเครื่องเดิม' : sameKind ? 'คอมหรือแท็บเล็ตเครื่องเดิม' : 'เครื่องที่ไม่ได้ใช้นานที่สุด';
        note = `เครื่องนี้คือ ${esc(me.label)} ถ้าย้าย ${who}จะใช้รหัสนี้ไม่ได้อีก ย้ายเองได้อีก ${r.moves_left} ครั้งใน 30 วันนี้`;
      } else {
        body += `<p>รหัสนี้ย้ายเครื่องครบ ${r.moves} ครั้งใน 30 วันแล้ว ถ้าเปลี่ยนเครื่องจริง ทัก <a href="${LINE}" target="_blank" rel="noopener">LINE k.kaewta19</a> ให้ครูดรีมล้างเครื่องให้</p>`;
      }
    }
    const own = pay ? '<a class="btn" href="#/buy" id="gdBuy">สมัครรหัสของตัวเอง</a>' : `<a class="btn" href="${LINE}" target="_blank" rel="noopener">ทัก LINE สมัครรหัสของตัวเอง</a>`;
    const v = document.createElement('div');
    v.id = 'gdVeil'; v.className = 'gd-veil'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-labelledby', 'gdTitle');
    v.innerHTML = `<div class="gd-box"><h2 id="gdTitle">${title}</h2>${body}${btn}${r.reason === 'in_use' ? '' : own}<button class="btn" id="gdOut">ออกจากระบบ</button><p class="error" id="gdErr"></p>${note ? `<p class="gd-note">${note}</p>` : ''}</div>`;
    document.body.appendChild(v);
    st.prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    st.shown = r.reason;
    const take = document.getElementById('gdTake');
    if (take) {
      take.focus();
      take.onclick = async () => {
        take.disabled = true;
        const out = await enter(true);
        const still = document.getElementById('gdTake'), err = document.getElementById('gdErr');
        if (out === null && still) still.disabled = false;      // มีการตรวจอีกรอบค้างอยู่: กดใหม่ได้
        if (out && out.ok === false && err) err.textContent = out.reason === 'device_limit' ? 'ย้ายเครื่องไม่ได้แล้วในเดือนนี้' : 'ยังใช้เครื่องนี้ไม่ได้ ลองอีกครั้ง';
      };
    }
    const leave = async () => { hide(); try { await Store.logout(); } catch (e) { /* ไม่เป็นไร */ } };
    document.getElementById('gdOut').onclick = async () => { await leave(); location.hash = '#/'; };
    const buy = document.getElementById('gdBuy');
    if (buy) buy.onclick = async (e) => { e.preventDefault(); await leave(); location.hash = '#/buy'; };
  }
  function toast(r) {
    const s = sess(); if (!s) return;
    try { if (localStorage.getItem('cn_guard_seen') === s.code) return; localStorage.setItem('cn_guard_seen', s.code); } catch (e) { return; }
    const old = document.getElementById('gdToast'); if (old) old.remove();
    const t = document.createElement('div');
    t.id = 'gdToast'; t.className = 'gd-toast'; t.setAttribute('role', 'status');
    t.innerHTML = `<div><b>จำเครื่องนี้ไว้กับรหัสของคุณแล้ว</b><br>รหัส 1 รหัสใช้ได้ 1 คน บนมือถือ ${r.phones || 1} เครื่อง รวมกับคอมพิวเตอร์หรือแท็บเล็ตแล้วไม่เกิน ${r.max || 2} เครื่อง${r.one === false ? '' : ' และใช้ทีละเครื่อง'}</div><button aria-label="ปิด">×</button>`;
    document.body.appendChild(t);
    const close = () => t.remove();
    t.querySelector('button').onclick = close;
    setTimeout(close, 12000);
  }

  /* ---------- ตรวจเมื่อเข้าหน้าเรียน และส่งสัญญาณทุกนาที ---------- */
  async function enter(take) {
    const s = sess();
    if (!s) { hide(); return null; }
    if (st.busy) return null;
    st.busy = true;
    const d = describe();
    const r = await call('guard_enter', { p_code: s.code, p_device: d.id, p_kind: d.kind, p_slot: d.slot, p_label: d.label, p_take: !!take });
    st.busy = false; st.lastEnter = Date.now(); st.lastBeat = Date.now();
    if (!sess()) { hide(); return r; }                       // ออกจากระบบไประหว่างรอ
    if (!r || r.ok !== false) {                               // ผ่าน หรือฐานข้อมูลยังไม่พร้อม
      st.off = !r || !!r.off || !!r.exempt;
      st.block = null;
      hide();
      if (r && r.first) toast(r);
      return r;
    }
    if (r.reason === 'device_limit' || r.reason === 'in_use') { st.block = r; if (!PUBLIC.has(page())) show(r); } else { st.block = null; hide(); }
    return r;
  }
  async function beat() {
    const s = sess();
    if (!s || st.off || st.shown || st.busy || document.visibilityState !== 'visible' || PUBLIC.has(page())) return;
    st.lastBeat = Date.now();
    const r = await call('guard_beat', { p_code: s.code, p_device: describe().id });
    if (!r || r.ok !== false || !sess()) return;
    if (r.reason === 'unknown') return enter(false);         // เครื่องนี้ถูกแทนที่หรือถูกล้าง: ขอเข้าใหม่
    if (r.reason === 'in_use') { st.block = r; show(r); }
  }
  function onRoute() {
    if (!ON) return;
    const s = sess();
    if (!s) { hide(); st.off = false; st.block = null; return; }
    if (PUBLIC.has(page())) { if (st.shown) hide(); return; }      // หน้าที่ไม่ต้องมีรหัส (เช่น ข้อตกลง) เปิดอ่านได้เสมอ
    if (st.block && !st.shown) show(st.block);                      // ยังไม่ผ่านอยู่: บังไว้ก่อนแล้วค่อยถามใหม่
    if (st.block || Date.now() - st.lastEnter > 45000) enter(false);
  }
  if (ON) {
    window.addEventListener('hashchange', () => setTimeout(onRoute, 0));
    setTimeout(onRoute, 0);
    setInterval(beat, 60000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && Date.now() - st.lastBeat > 20000) beat(); });
    // ออกจากระบบ: ปล่อยให้อีกเครื่องใช้ได้ทันที (เครื่องนี้ยังผูกกับรหัสอยู่)
    const logout = Store.logout;
    Store.logout = async function () {
      const s = sess();
      if (s && !st.off && !SIM) { try { await call('guard_leave', { p_code: s.code, p_device: describe().id }); } catch (e) { /* ไม่เป็นไร */ } }
      st.lastEnter = 0; st.off = false; st.block = null;
      return logout.apply(Store, arguments);
    };
  }

  /* ---------- หน้า "การใช้งาน" ของดรีม: รหัสที่ใช้หลายเครื่อง และตั้งค่า ---------- */
  const HOOKS = (window.CN_HOOKS = window.CN_HOOKS || {});
  HOOKS.usageExtra = async (main) => {
    if (!main || !(ON || SIM)) return;
    const wrap = document.createElement('div');
    wrap.id = 'gdAdmin';
    main.appendChild(wrap);
    const C = window.CN;
    const draw = async () => {
      const r = await call('guard_overview', {});
      if (!document.body.contains(wrap)) return;
      if (!r || !r.ok) {
        wrap.innerHTML = `<section class="card"><h2>รหัส 1 รหัส ใช้ได้ 1 คน</h2><p class="muted">ยังไม่ได้ติดตั้งในฐานข้อมูล รันไฟล์ <code>supabase/guard.sql</code> ใน Supabase ก่อน แล้วส่วนนี้จะแสดงรหัสที่ใช้หลายเครื่อง</p></section>`;
        return;
      }
      const s = r.settings || {}, rows = r.codes || [];
      const hot = (x) => x.blocks >= 3 || x.takeovers >= 6;
      const devs = (x) => (x.devices || []).map((d) => `<span class="gd-dev">${esc(d.label || kindTH(d.kind))} <span class="muted">${esc(ago(d.last))}</span></span>`).join('') || '—';
      wrap.innerHTML = `
        <section class="card">
          <div class="row between"><h2>รหัส 1 รหัส ใช้ได้ 1 คน</h2><span class="status ${s.on ? 'on' : 'off'}">${s.on ? 'จำกัดเครื่องอยู่' : 'ปิดอยู่'}</span></div>
          <p class="small muted">ตอนนี้มี ${r.totals ? r.totals.codes : 0} รหัสที่ระบบจำเครื่องไว้ รวม ${r.totals ? r.totals.devices : 0} เครื่อง · เบราว์เซอร์อื่นในเครื่องเดิมไม่นับเพิ่ม · เครื่องที่ไม่ได้ใช้เกิน 30 วัน ระบบปล่อยที่ให้เอง</p>
          <form id="gdSet" autocomplete="off">
            <div class="gd-set">
              <label>เครื่องต่อ 1 รหัส<input type="number" id="gsMax" min="1" max="10" value="${Number(s.max_devices) || 2}"></label>
              <label>ในนั้นเป็นมือถือได้<input type="number" id="gsPh" min="1" max="10" value="${Number(s.max_phones) || 1}"></label>
              <label>ย้ายเครื่องเองได้ (ครั้งต่อ 30 วัน)<input type="number" id="gsMv" min="0" max="20" value="${s.moves === undefined ? 2 : Number(s.moves)}"></label>
              <label class="ck"><input type="checkbox" id="gsOne" ${s.one ? 'checked' : ''}> ใช้ได้ทีละเครื่อง (เครื่องที่เปิดทีหลังต้องกดรับช่วง แล้วอีกเครื่องจะหยุด)</label>
              <label class="ck"><input type="checkbox" id="gsOn" ${s.on ? 'checked' : ''}> เปิดใช้การจำกัดเครื่อง</label>
            </div>
            <div class="row"><button class="btn primary">บันทึก</button><span class="small muted" id="gsMsg"></span></div>
          </form>
        </section>
        <section class="card">
          <h2>รหัสที่ควรดู (30 วันล่าสุด)</h2>
          <p class="small muted">แถวสีแดง = มีเครื่องอื่นพยายามใช้รหัสนี้หลายครั้ง หรือสองเครื่องแย่งกันใช้บ่อย น่าจะมีการแบ่งรหัสกัน · ถูกกันไว้ = เครื่องที่เกินจำนวนพยายามเข้า · ย้ายเครื่อง = เจ้าของรหัสกดย้ายเอง · แย่งกันใช้ = เปิดสองเครื่องพร้อมกันแล้วกดรับช่วง</p>
          ${rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ชื่อ</th><th>รหัส</th><th>เครื่องที่ผูกอยู่</th><th>ถูกกันไว้</th><th>ย้ายเครื่อง</th><th>แย่งกันใช้</th><th>ล่าสุด</th><th></th></tr></thead><tbody>
          ${rows.map((x) => `<tr class="${hot(x) ? 'flag' : ''}"><td>${esc(x.name || '—')}${x.exempt ? ' <span class="tag">ใช้ร่วมกันได้</span>' : ''}${x.active === false ? ' <span class="tag warn">ปิดแล้ว</span>' : ''}</td>
            <td><a href="#/admin/student/${encodeURIComponent(x.code)}"><code>${esc(x.code)}</code></a></td><td class="small">${devs(x)}</td>
            <td>${x.blocks}</td><td>${x.moves}</td><td>${x.takeovers}</td><td class="small">${x.last ? esc(C.fmtDateTime(x.last)) : '—'}</td>
            <td class="actions"><button class="link" data-gd-reset="${esc(x.code)}" data-name="${esc(x.name || x.code)}">ล้างเครื่อง</button> · <button class="link" data-gd-ex="${esc(x.code)}" data-on="${x.exempt ? '0' : '1'}" data-name="${esc(x.name || x.code)}">${x.exempt ? 'เลิกให้ใช้ร่วมกัน' : 'ให้ใช้ร่วมกันได้'}</button></td></tr>`).join('')}
          </tbody></table></div>` : '<p class="muted">ยังไม่มีรหัสที่ต้องดู ทุกรหัสใช้ไม่เกินจำนวนเครื่องที่กำหนด</p>'}
          <ul class="small" style="margin-top:14px">
            <li>ถ้านักเรียนทักมาว่าเปลี่ยนเครื่องแล้วเข้าไม่ได้ กด “ล้างเครื่อง” ที่รหัสนั้น (ถ้ารหัสไม่อยู่ในตาราง ใส่รหัสในช่องด้านล่าง) นักเรียนเข้าใหม่ได้ทันที</li>
            <li>ถ้าเห็นว่าแบ่งรหัสกันจริง ปิดรหัสได้ที่หน้า “รหัสนักเรียน” ข้อตกลงของเว็บเขียนไว้แล้วว่าระงับได้โดยไม่คืนเงิน</li>
            <li>“ให้ใช้ร่วมกันได้” ใช้กับรหัสที่ดรีมตั้งใจให้หลายคนใช้ เช่น รหัสของทั้งห้อง รหัสนั้นจะไม่ถูกจำกัดเครื่อง</li>
            <li>มือถือรุ่นเดียวกันสองเครื่อง ระบบแยกจากกันไม่ได้ จะเห็นเป็นเครื่องเดียว แต่ยังใช้พร้อมกันไม่ได้ และจะขึ้นในช่อง “แย่งกันใช้”</li>
          </ul>
          <form id="gdOne" class="row" autocomplete="off" style="margin-top:8px"><input id="gdCode" class="code-input" placeholder="CN-XXXX-XXXX" maxlength="20" style="max-width:240px"><button class="btn">ล้างเครื่องของรหัสนี้</button><span class="small muted" id="gdOneMsg"></span></form>
        </section>`;
      wrap.querySelector('#gdSet').onsubmit = async (e) => {
        e.preventDefault();
        const msg = wrap.querySelector('#gsMsg'); msg.textContent = 'กำลังบันทึก…';
        const out = await call('guard_settings_save', { p_on: wrap.querySelector('#gsOn').checked, p_max_devices: Number(wrap.querySelector('#gsMax').value) || 2, p_max_phones: Number(wrap.querySelector('#gsPh').value) || 1, p_moves: Math.max(0, Number(wrap.querySelector('#gsMv').value) || 0), p_one: wrap.querySelector('#gsOne').checked });
        if (out && out.ok) { await draw(); const m = wrap.querySelector('#gsMsg'); if (m) m.textContent = 'บันทึกแล้ว'; } else msg.textContent = 'บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง';
      };
      // คืน null = กดยกเลิก · true = ล้างแล้ว · false = ไม่สำเร็จ (เช่น ไม่พบรหัส)
      const reset = async (code, name) => {
        if (!confirm(`ล้างเครื่องของ “${name}”?\nทุกเครื่องที่ผูกกับรหัสนี้จะถูกนำออก แล้วเจ้าของรหัสเข้าใหม่ได้ทันที`)) return null;
        const out = await call('guard_reset', { p_code: code });
        return !!(out && out.ok);
      };
      wrap.querySelectorAll('[data-gd-reset]').forEach((b) => (b.onclick = async () => { if (await reset(b.dataset.gdReset, b.dataset.name)) draw(); }));
      wrap.querySelectorAll('[data-gd-ex]').forEach((b) => (b.onclick = async () => {
        const on = b.dataset.on === '1';
        if (!confirm(on ? `ให้ “${b.dataset.name}” ใช้ร่วมกันได้โดยไม่จำกัดเครื่อง?` : `กลับมาจำกัดเครื่องของ “${b.dataset.name}”?`)) return;
        const out = await call('guard_exempt', { p_code: b.dataset.gdEx, p_exempt: on });
        if (out && out.ok) draw();
      }));
      wrap.querySelector('#gdOne').onsubmit = async (e) => {
        e.preventDefault();
        const code = wrap.querySelector('#gdCode').value.trim().toUpperCase(), msg = wrap.querySelector('#gdOneMsg');
        if (!/^[A-Z0-9-]{4,20}$/.test(code)) { msg.textContent = 'ใส่รหัสให้ครบก่อน'; return; }
        const ok = await reset(code, code);
        msg.textContent = ok ? 'ล้างแล้ว' : ok === false ? 'ไม่พบรหัสนี้' : '';
        if (ok) wrap.querySelector('#gdCode').value = '';
      };
    };
    draw();
  };

  window.CN_GUARD = { describe, hash, enter, beat };   // ให้สคริปต์ตรวจเรียกได้
})();
