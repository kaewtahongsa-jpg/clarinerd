/* =========================================================
   pay.js — สมัครสมาชิกและจ่ายเงินออนไลน์ แล้วได้รหัสเข้าเรียนทันที
   QR พร้อมเพย์ผ่าน Stripe · ฝั่งเซิร์ฟเวอร์คือ supabase/functions/pay และ supabase/payments.sql
   เปิดใช้: payments: true ใน js/config.js
     ในเครื่องต้นฉบับลองได้ด้วย ?pay=1 · ถ้าใส่ ?offline=1&pay=1 ด้วย จะจำลองทั้งหมด ไม่มีเงินจริง
   หน้า: #/buy · #/buy/renew/<รหัส> · #/paid/<เลขรายการ> · #/pay-sim/<เลขรายการ> (จำลองในเครื่อง) · #/admin/payments
   ใช้ตัวช่วยจาก app.js ผ่าน window.CN และลงทะเบียนหน้าไว้ที่ window.CN_PAGES
   ต้องโหลดก่อน app.js เพื่อแปลงลิงก์ที่ Stripe พากลับมา (?paid=… / ?buy=…) ให้เป็นหน้าในเว็บ
   คู่มือติดตั้ง: docs/payments-setup.md
   ========================================================= */
(() => {
  /* ---------- Stripe พากลับมาที่ <เว็บ>/?paid=<เลขรายการ> (จ่ายแล้ว) หรือ ?buy=new|renew (กดยกเลิก) ---------- */
  try {
    const q = new URLSearchParams(location.search), paid = q.get('paid'), buy = q.get('buy');
    if (paid !== null || buy !== null) {
      q.delete('paid'); q.delete('buy');
      const rest = q.toString();
      const hash = paid && /^[0-9a-f-]{36}$/i.test(paid) ? '#/paid/' + paid.toLowerCase() : buy === 'renew' ? '#/buy/renew' : '#/buy';
      history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + hash);
    }
  } catch (e) { /* เบราว์เซอร์เก่ามาก: ปล่อยผ่าน */ }

  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const STRIPE_URL = /^https:\/\/checkout\.stripe\.com\//;
  const DAYS = 30;
  const C = () => window.CN; // ตัวช่วยจาก app.js
  const on = () => !!(window.Store && Store.payEnabled);
  const short = (id) => String(id || '').slice(0, 8).toUpperCase();
  const lineA = () => `<a href="${C().LINE}" target="_blank" rel="noopener">LINE k.kaewta19</a>`;
  const backNav = () => { const s = Store.session(); return s && s.type === 'student' ? '<a href="#/courses">กลับห้องเรียน</a>' : '<a href="#/">หน้าแรก</a>'; };

  // จำรายการล่าสุดของเครื่องนี้ไว้ 48 ชั่วโมง เผื่อผู้ซื้อปิดหน้าไปก่อนเห็นรหัส
  const mem = {
    get() {
      try {
        const v = JSON.parse(localStorage.getItem('cn_pay') || 'null');
        if (!v || !UUID.test(v.order || '') || !(Date.now() - v.at < 48 * 3600e3)) return null;
        if (v.url && !STRIPE_URL.test(v.url)) v.url = '';
        if (v.code && !/^[A-Z0-9-]{4,20}$/.test(v.code)) v.code = '';
        return v;
      } catch (e) { return null; }
    },
    set(v) { try { localStorage.setItem('cn_pay', JSON.stringify(v)); } catch (e) {} },
  };

  const REASON = {
    name: 'ใส่ชื่อที่ใช้ในห้องเรียนก่อน',
    no_code: 'ไม่พบรหัสนี้ ตรวจตัวอักษรอีกครั้ง รหัสหน้าตาแบบ CN-XXXX-XXXX',
    inactive: 'รหัสนี้ถูกปิดการใช้งาน ทัก {LINE}',
    no_expiry: 'รหัสนี้ไม่มีวันหมดอายุอยู่แล้ว ไม่ต้องต่ออายุ',
    busy: 'มีการเปิดหน้าจ่ายเงินจากเครือข่ายนี้หลายครั้งเกินไป รอสักครู่แล้วลองใหม่',
    not_configured: 'ระบบจ่ายเงินออนไลน์ยังไม่เปิด ทัก {LINE} เพื่อสมัครแทน',
    stripe: 'เปิดหน้าชำระเงินไม่สำเร็จ ลองอีกครั้ง ถ้ายังไม่ได้ ทัก {LINE}',
    network: 'เชื่อมต่อไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่',
    server: 'ระบบขัดข้อง ลองใหม่อีกครั้ง ถ้ายังไม่ได้ ทัก {LINE}',
  };
  const reasonHTML = (r) => (REASON[r] || REASON.server).replace('{LINE}', lineA());

  /* ---------- สไตล์ของหน้าเหล่านี้ (อยู่ในไฟล์นี้ ไม่ต้องแก้ css/style.css) ---------- */
  if (!document.getElementById('pay-css')) {
    const st = document.createElement('style');
    st.id = 'pay-css';
    st.textContent = `
.pay-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px}
.pay-tabs a{padding:7px 16px;border-radius:999px;background:var(--paper-2);color:var(--ink-2);text-decoration:none;font-weight:600;font-size:.92rem}
.pay-tabs a.on{background:var(--ink);color:#000}
.pay-form{display:grid;gap:14px}
.pay-form .hint{margin:-6px 0 0;font-size:.84rem;color:var(--muted)}
.pay-sum{display:flex;align-items:center;justify-content:space-between;gap:6px 12px;flex-wrap:wrap;padding:14px 16px;border-radius:12px;border:1px solid rgba(30,215,96,.45)}
.pay-sum .amt{font-size:1.8rem;font-weight:700;letter-spacing:-.02em;white-space:nowrap}
.pay-sum p{flex-basis:100%;margin:0;font-size:.84rem;color:var(--muted)}
label.pay-agree{display:flex;gap:10px;align-items:flex-start;font-size:.9rem;line-height:1.55}
label.pay-agree input{margin-top:5px;flex:none}
.pay-steps{margin:6px 0 10px;padding-left:22px;color:var(--ink-2)}
.pay-steps li{margin:6px 0}
.pay-done h1{font-size:clamp(1.3rem,5vw,1.8rem);margin:0 0 4px}
.pay-done .big-code{font-size:clamp(1.7rem,8vw,2.6rem);margin:6px 0 4px;word-break:break-all}
.pay-wait{display:flex;align-items:center;gap:12px;color:var(--muted)}
.pay-wait span{width:20px;height:20px;border-radius:50%;border:3px solid var(--line-2);border-top-color:var(--gold);animation:spin .8s linear infinite;flex:none}
.pay-qr{display:block;width:200px;height:200px;margin:14px auto;background:#fff;border-radius:12px;padding:10px}
.pay-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:0 0 16px}
.pay-stats div{background:var(--card);border-radius:12px;padding:14px 16px}
.pay-stats b{display:block;font-size:1.4rem;letter-spacing:-.02em}
.pay-stats span{font-size:.82rem;color:var(--muted)}
.tag.test{color:var(--mid);background:var(--mid-bg)}
@media (max-width:640px){.pay-stats{grid-template-columns:repeat(2,1fr)}}
`;
    document.head.appendChild(st);
  }

  /* =========================================================
     #/buy และ #/buy/renew/<รหัส> — กรอกข้อมูลแล้วไปหน้าชำระเงิน
     ========================================================= */
  function pageBuy(renew, codeArg) {
    const cn = C(), esc = cn.esc, s = Store.session();
    if (!on()) {
      cn.$app.innerHTML = `${cn.header(backNav())}<main class="narrow wide"><section class="card"><h1>สมัครสมาชิก</h1>
        <p>ตอนนี้ยังสมัครออนไลน์ไม่ได้ ทัก ${lineA()} แล้วดรีมจะส่งรหัสให้</p></section></main>${cn.footer()}`;
      return;
    }
    const m = mem.get();
    const preset = String(codeArg || (renew && m && m.kind === 'renew' && m.code) || (renew && s && s.type === 'student' ? s.code : '') || '').toUpperCase();
    const banner = m && !m.done
      ? `<div class="callout link"><b>มีรายการที่ยังไม่เสร็จ</b> เครื่องนี้เปิดหน้าชำระเงินไว้เมื่อ ${cn.fmtDateTime(new Date(m.at).toISOString())} <a href="#/paid/${m.order}">ดูสถานะและรับรหัส →</a></div>`
      : m && m.done && m.code ? `<div class="callout good"><b>รหัสที่ซื้อล่าสุดจากเครื่องนี้</b> <code>${esc(m.code)}</code> <a href="#/paid/${m.order}">ดูรายละเอียด →</a></div>` : '';
    cn.$app.innerHTML = `${cn.header(backNav())}
      <main class="narrow wide">
        <div class="page-head"><p class="eyebrow">สมาชิก Clarinerd</p><h1>${renew ? 'ต่ออายุรหัสเข้าเรียน' : 'สมัครแล้วได้รหัสทันที'}</h1>
          <p class="muted">จ่าย ${cn.PRICE} บาทด้วย QR พร้อมเพย์ ระบบ${renew ? 'ต่ออายุรหัสเดิม' : 'ออกรหัสเข้าเรียน'}ให้ทันทีที่จ่ายเสร็จ ไม่ต้องทัก LINE รอรหัส</p></div>
        ${banner}
        <nav class="pay-tabs"><a href="#/buy" class="${renew ? '' : 'on'}">สมัครใหม่</a><a href="#/buy/renew" class="${renew ? 'on' : ''}">ต่ออายุรหัสเดิม</a></nav>
        <form class="card pay-form" id="payForm" autocomplete="off" novalidate>
          ${renew
            ? `<label>รหัสเข้าเรียนเดิม<input id="payCode" class="code-input" value="${esc(preset)}" placeholder="CN-XXXX-XXXX" autocapitalize="characters" spellcheck="false" maxlength="20"></label>
          <p class="hint">วันที่ยังเหลืออยู่ไม่หาย ระบบต่อจากวันหมดอายุเดิมอีก ${DAYS} วัน ถ้าหมดอายุไปแล้วจะเริ่มนับจากวันนี้</p>`
            : `<label>ชื่อที่ใช้ในห้องเรียน<input id="payName" maxlength="60" placeholder="เช่น น้องมิว ม.6"></label>
          <p class="hint">ครูเห็นชื่อนี้คู่กับคะแนน ใช้ชื่อเล่นได้</p>
          <label>เรียนกับครูคนไหน (ไม่กรอกก็ได้)<input id="payTeacher" maxlength="60" placeholder="เช่น ครูแพร"></label>`}
          <div class="pay-sum"><b>สมาชิก ${DAYS} วัน · เข้าได้ทุกคอร์ส</b><span class="amt">${cn.PRICE} บาท</span><p>จ่ายครั้งเดียว ไม่ตัดเงินอัตโนมัติ ครบกำหนดแล้วค่อยมาต่ออายุเอง</p></div>
          <label class="pay-agree"><input type="checkbox" id="payAgree"><span>อ่าน<a href="#/terms" target="_blank">ข้อตกลงและนโยบาย</a>แล้ว เข้าใจว่าจ่ายแล้วไม่คืนเงิน และถ้าผู้เรียนอายุต่ำกว่า 20 ปี ผู้ปกครองรู้และยินยอมแล้ว</span></label>
          <p class="error" id="payErr"></p>
          <button class="btn primary block" id="payBtn">ไปหน้าจ่ายเงิน ${cn.PRICE} บาท</button>
          <p class="small muted center">หน้าชำระเงินเป็นของ Stripe ผู้ให้บริการรับชำระเงิน Clarinerd ไม่เห็นข้อมูลบัญชีธนาคารของคุณ</p>
        </form>
        <section class="card"><h2>จ่ายอย่างไร</h2><ol class="pay-steps">
          <li>กดปุ่มด้านบน เว็บจะพาไปหน้าชำระเงินที่มี QR พร้อมเพย์</li>
          <li>สแกน QR ด้วยแอปธนาคารแล้วยืนยันการโอน แอปจะขึ้นชื่อผู้รับเงินว่า STRIPE PAYMENTS (THAILAND) LTD ซึ่งรับเงินแทน Clarinerd ถ้าจ่ายจากมือถือเครื่องเดียวกัน ให้บันทึกภาพ QR แล้วเลือกภาพนั้นในแอปธนาคาร</li>
          <li>จ่ายเสร็จแล้วเว็บจะพากลับมาที่ Clarinerd เอง ${renew ? 'วันหมดอายุใหม่' : 'รหัสเข้าเรียน'}จะขึ้นบนหน้าจอทันที</li></ol>
          <p class="small muted">สแกนจ่ายครั้งเดียวพอ อย่าใช้ QR เดิมจ่ายซ้ำหลังจ่ายสำเร็จแล้ว</p>
          <p class="small muted">อยากลองก่อนจ่าย? ทดลองใช้ฟรี 7 วัน ทัก ${lineA()}</p></section>
      </main>${cn.footer()}`;

    const err = document.getElementById('payErr'), btn = document.getElementById('payBtn'), label = btn.textContent;
    document.getElementById('payForm').onsubmit = async (e) => {
      e.preventDefault();
      err.textContent = '';
      const body = { kind: renew ? 'renew' : 'new', courses: (window.COURSES || []).map((c) => c.id) };
      if (renew) {
        body.code = document.getElementById('payCode').value.trim().toUpperCase();
        if (!/^[A-Z0-9-]{4,20}$/.test(body.code)) { err.textContent = 'ใส่รหัสเข้าเรียนเดิม หน้าตาแบบ CN-XXXX-XXXX'; return; }
      } else {
        body.name = document.getElementById('payName').value.replace(/\s+/g, ' ').trim();
        body.teacher = document.getElementById('payTeacher').value.replace(/\s+/g, ' ').trim();
        if (!body.name) { err.textContent = REASON.name; return; }
      }
      if (!document.getElementById('payAgree').checked) { err.textContent = 'ติ๊กช่องยอมรับข้อตกลงก่อน'; return; }
      btn.disabled = true; btn.textContent = 'กำลังเปิดหน้าชำระเงิน…';
      let r = null;
      try { r = await Store.payStart(body); } catch (x) { r = { ok: false, reason: 'network' }; }
      const url = r && r.ok ? String(r.url || '') : '';
      if (!(STRIPE_URL.test(url) || /^#\/pay-sim\/[0-9a-f-]{36}$/.test(url)) || !UUID.test((r && r.order) || '')) {
        err.innerHTML = reasonHTML(r && r.ok ? 'stripe' : r && r.reason);
        btn.disabled = false; btn.textContent = label;
        return;
      }
      mem.set({ order: r.order, kind: r.kind, code: body.code || '', url: STRIPE_URL.test(url) ? url : '', at: Date.now() });
      if (url.startsWith('#')) cn.go(url); else location.assign(url);
    };
  }

  /* =========================================================
     #/paid/<เลขรายการ> — ตรวจสถานะแล้วแสดงรหัส (ใช้ได้แม้สวิตช์ payments ปิด เผื่อมีคนจ่ายค้างไว้)
     ========================================================= */
  let pollTok = 0;
  function pagePaid(rawId) {
    const cn = C(), esc = cn.esc, id = String(rawId || '').toLowerCase();
    if (!UUID.test(id)) return cn.go('#/buy');
    const tok = ++pollTok;
    let tries = 0;
    cn.$app.innerHTML = `${cn.header(backNav())}<main class="narrow wide"><div id="payBox"><section class="card"><div class="pay-wait"><span></span>กำลังตรวจสอบการชำระเงิน…</div></section></div></main>${cn.footer()}`;
    const alive = () => tok === pollTok && location.hash.toLowerCase() === '#/paid/' + id;
    const box = (html) => { const b = document.getElementById('payBox'); if (b) b.innerHTML = html; };
    const m = mem.get(), mine = m && m.order === id ? m : null;
    const qrLink = () => (mine && mine.url && Date.now() - mine.at < 2 * 3600e3 ? `<a class="btn" href="${esc(mine.url)}">กลับไปหน้า QR</a>` : '');
    const ref = `<code>${short(id)}</code>`;
    const retry = (label) => { const b = document.getElementById('payRe'); if (b) b.onclick = () => { tries = 0; box(`<section class="card"><div class="pay-wait"><span></span>${label}</div></section>`); tick(); }; };

    function showPaid(r) {
      if (mine) mem.set({ ...mine, done: true, code: r.code, kind: r.kind });
      box(`<section class="card pay-done">
        <p class="eyebrow">จ่ายเงินสำเร็จ ✓${r.test ? ' · รายการทดสอบ' : ''}</p>
        <h1>${r.kind === 'renew' ? 'ต่ออายุรหัสแล้ว' : `รหัสเข้าเรียนของ ${esc(r.name)}`}</h1>
        <p class="big-code">${esc(r.code)}</p>
        <p>ใช้ได้ถึง <b>${r.expires ? cn.fmtDate(r.expires) : 'ไม่มีวันหมดอายุ'}</b> · เข้าได้ทุกคอร์ส</p>
        ${r.test ? '<p class="small muted">จ่ายในโหมดทดสอบของ Stripe ไม่มีเงินจริง รหัสจากการจ่ายทดสอบจึงใช้ได้ 1 วัน</p>' : ''}
        <div class="row"><button class="btn primary" id="payGo">เข้าเรียนเลย</button><button class="btn" id="payCopy">คัดลอกรหัส</button></div>
        <p class="error" id="payGoErr"></p>
        <div class="callout rem"><b>เก็บรหัสนี้ไว้</b> จดไว้หรือแคปหน้าจอ ใช้รหัสนี้เข้าเรียนทุกครั้งและใช้ต่ออายุครั้งต่อไป ถ้าลืมรหัส ทัก ${lineA()} แล้วบอกเลขรายการ ${ref}</div>
      </section>`);
      document.getElementById('payCopy').onclick = (e) => cn.copyText(e.target, r.code);
      document.getElementById('payGo').onclick = async (e) => {
        const b = e.target, out = document.getElementById('payGoErr');
        b.disabled = true;
        try {
          const chk = await Store.login(r.code);
          if (!chk.ok) { out.textContent = chk.reason; b.disabled = false; return; }
          cn.go('#/courses');
        } catch (x) { out.textContent = 'เชื่อมต่อไม่สำเร็จ ลองใหม่อีกครั้ง'; b.disabled = false; }
      };
    }

    async function tick() {
      if (!alive()) return;
      let r;
      try { r = await Store.payCheck(id); } catch (e) { r = null; }
      if (!alive()) return;
      if (!r || !r.ok) {
        box(`<section class="card"><h2>ตรวจสถานะไม่สำเร็จ</h2><p class="muted">ตรวจอินเทอร์เน็ตแล้วลองใหม่ · เลขรายการ ${ref}</p><button class="btn primary" id="payRe">ลองอีกครั้ง</button></section>`);
        return retry('กำลังตรวจสอบการชำระเงิน…');
      }
      if (r.status === 'paid' && r.code) return showPaid(r);
      if (r.status === 'expired') {
        return box(`<section class="card"><h2>หน้าชำระเงินหมดเวลาแล้ว</h2><p>รายการนี้ยังไม่มีการตัดเงิน เริ่มใหม่ได้เลย</p><a class="btn primary" href="${r.kind === 'renew' ? '#/buy/renew' : '#/buy'}">เริ่มใหม่</a></section>`);
      }
      if (r.status === 'none') {
        return box(`<section class="card"><h2>ไม่พบรายการนี้</h2><p class="muted">ลิงก์อาจไม่ครบ หรือรายการที่ไม่ได้จ่ายถูกลบไปแล้ว (ระบบเก็บไว้ 7 วัน)</p><a class="btn primary" href="#/buy">ไปหน้าสมัคร</a></section>`);
      }
      tries++;
      if (tries === 1) {
        box(`<section class="card"><h2>รอยืนยันการชำระเงิน</h2><div class="pay-wait"><span></span>ถ้าเพิ่งจ่าย รอสักครู่ ระบบตรวจให้เองทุก 3 วินาที</div>
          ${qrLink() ? `<p class="small" style="margin-top:14px">ยังไม่ได้สแกน? ${qrLink()}</p>` : ''}</section>`);
      }
      if (tries <= 20) { setTimeout(tick, 3000); return; }
      box(`<section class="card"><h2>ยังไม่พบการชำระเงินของรายการนี้</h2>
        <p>ถ้ายังไม่ได้จ่าย กลับไปสแกน QR ได้ (หน้า QR ใช้ได้ 2 ชั่วโมง) ถ้าจ่ายแล้ว รอสัก 1–2 นาทีแล้วกดตรวจอีกครั้ง อย่าจ่ายซ้ำ</p>
        <div class="row"><button class="btn primary" id="payRe">ตรวจอีกครั้ง</button>${qrLink()}<a class="btn ghost" href="#/buy">เริ่มใหม่</a></div>
        <p class="small muted">ถ้าจ่ายแล้วแต่ผ่านไป 10 นาทียังไม่ขึ้น ทัก ${lineA()} แล้วบอกเลขรายการ ${ref}</p></section>`);
      retry('กำลังตรวจสอบการชำระเงิน…');
    }
    tick();
  }

  /* =========================================================
     #/pay-sim/<เลขรายการ> — หน้าจำลองแทน Stripe (ในเครื่องต้นฉบับ + โหมดออฟไลน์เท่านั้น)
     ========================================================= */
  function fakeQR(seed) {
    let h = 2166136261;
    for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    h = h || 1;
    const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
    const n = 25, cells = [];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const fx = x < 7 ? x : x >= n - 7 ? x - (n - 7) : -1, fy = y < 7 ? y : y >= n - 7 ? y - (n - 7) : -1;
      const finder = fx >= 0 && fy >= 0 && !(x >= n - 7 && y >= n - 7);
      const dark = finder ? Math.max(Math.abs(fx - 3), Math.abs(fy - 3)) !== 2 : rnd() < 0.47;
      if (dark) cells.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`);
    }
    return `<svg class="pay-qr" viewBox="-1 -1 ${n + 2} ${n + 2}" shape-rendering="crispEdges" role="img" aria-label="QR จำลอง">${cells.join('')}</svg>`;
  }
  function pageSim(id) {
    const cn = C(), esc = cn.esc;
    if (!LOCAL || !Store.paySimulate || !UUID.test(String(id || ''))) return cn.go('#/buy');
    const o = (Store.orders() || []).find((x) => x.id === id);
    if (!o || o.status !== 'pending') return cn.go('#/paid/' + id);
    cn.$app.innerHTML = `${cn.header('<a href="#/buy">ยกเลิก</a>')}
      <main class="narrow wide">
        <div class="callout know"><b>หน้าจำลอง</b> ใช้ทดสอบในเครื่องเท่านั้น ไม่มีเงินจริง ของจริงคือหน้าชำระเงินของ Stripe ที่มี QR พร้อมเพย์ให้สแกน</div>
        <section class="card center">
          <p class="eyebrow">Stripe · จำลอง</p>
          <h2>Clarinerd สมาชิก ${o.days} วัน</h2>
          <p class="muted">${o.kind === 'renew' ? 'ต่ออายุรหัส ' + esc(o.renew_code || '') : 'สมัครใหม่ ชื่อ ' + esc(o.name)}</p>
          ${fakeQR(id)}
          <p class="price-n"><b>฿${(o.amount / 100).toFixed(2)}</b></p>
          <div class="row" style="justify-content:center"><button class="btn primary" data-sim="pay">จำลอง: จ่ายสำเร็จ</button><button class="btn" data-sim="expire">จำลอง: ปล่อยให้หมดเวลา</button></div>
        </section>
      </main>${cn.footer()}`;
    cn.$app.querySelectorAll('[data-sim]').forEach((b) => (b.onclick = async () => { b.disabled = true; await Store.paySimulate(id, b.dataset.sim); cn.go('#/paid/' + id); }));
  }

  /* =========================================================
     #/admin/payments — รายการรับเงิน (เจ้าของเว็บเท่านั้น)
     ========================================================= */
  function pageOrders() {
    const cn = C(), esc = cn.esc;
    if (Store.role && Store.role() !== 'owner') return cn.go('#/admin/codes');
    const list = Store.orders ? Store.orders() : null;
    if (!list) {
      cn.$app.innerHTML = `${cn.adminNav('payments')}<main><div class="page-head"><h1>รับเงินออนไลน์</h1></div>
        <section class="card"><p>ยังไม่มีข้อมูลรายการรับเงิน ต้องตั้งค่าระบบจ่ายเงินตามคู่มือ <code>docs/payments-setup.md</code> ก่อน</p></section></main>`;
      return;
    }
    const ym = (iso) => new Date(new Date(iso).getTime() + 7 * 3600e3).toISOString().slice(0, 7); // เดือนตามเวลาไทย
    const nowYm = ym(new Date().toISOString());
    const paidM = list.filter((o) => o.livemode !== false && o.status === 'paid' && o.paid_at && ym(o.paid_at) === nowYm);
    const sum = paidM.reduce((n, o) => n + (o.amount || 0), 0) / 100;
    const nNew = paidM.filter((o) => o.kind === 'new').length;
    const pend = list.filter((o) => o.status === 'pending').length;
    const baht = (n) => n.toLocaleString('th-TH', { maximumFractionDigits: 2 });
    const stat = (o) => (o.status === 'paid' ? '<span class="status on">จ่ายแล้ว</span>' : o.status === 'expired' ? '<span class="status off">หมดเวลา</span>' : '<span class="status off">รอจ่าย</span>');
    cn.$app.innerHTML = `${cn.adminNav('payments')}
      <main>
        <div class="page-head"><h1>รับเงินออนไลน์</h1><p class="muted">นักเรียนสมัครหรือต่ออายุเองที่หน้า “สมัครสมาชิก” จ่ายด้วย QR พร้อมเพย์ผ่าน Stripe แล้วระบบออกรหัสให้ทันที ดรีมไม่ต้องสร้างรหัสเอง รายการที่ขึ้นว่า “จ่ายแล้ว” คือเงินเข้าบัญชี Stripe แล้ว</p></div>
        <div class="pay-stats">
          <div><b>${baht(sum)} บาท</b><span>รับเดือนนี้ ${paidM.length} รายการ</span></div>
          <div><b>≈ ${baht(sum * (1 - 0.0165))} บาท</b><span>หลังหักค่าธรรมเนียม Stripe 1.65%</span></div>
          <div><b>${nNew} / ${paidM.length - nNew}</b><span>สมัครใหม่ / ต่ออายุ เดือนนี้</span></div>
          <div><b>${pend}</b><span>เปิดหน้าจ่ายแล้วแต่ยังไม่จ่าย</span></div>
        </div>
        ${list.some((o) => o.livemode === false) ? '<p class="small muted">รายการที่มีป้าย “ทดสอบ” มาจากโหมดทดสอบ ไม่มีเงินจริง และไม่นับในยอด</p>' : ''}
        <section class="card">
          <div class="row between"><h2>รายการทั้งหมด (${list.length})</h2><input id="payQ" class="search" placeholder="ค้นหาชื่อ รหัส อีเมล เลขรายการ"></div>
          ${list.length ? `<div class="tbl-wrap"><table class="tbl" id="payTbl"><thead><tr><th>เวลา</th><th>ชื่อ</th><th>แบบ</th><th>รหัส</th><th>ใช้ได้ถึง</th><th>สถานะ</th><th>ครูที่ระบุ</th><th>อีเมล</th><th>เลขรายการ</th><th></th></tr></thead><tbody>
          ${list.map((o) => `<tr data-row="${esc([o.name, o.code, o.renew_code, o.email, o.teacher, short(o.id)].join(' ').toLowerCase())}">
            <td class="small">${cn.fmtDateTime(o.paid_at || o.created_at)}</td>
            <td><b>${esc(o.name)}</b></td>
            <td>${o.kind === 'renew' ? 'ต่ออายุ' : 'สมัครใหม่'}${o.livemode === false ? ' <span class="tag test">ทดสอบ</span>' : ''}</td>
            <td>${o.code ? `<a href="#/admin/student/${encodeURIComponent(o.code)}"><code>${esc(o.code)}</code></a>` : o.renew_code ? `<code>${esc(o.renew_code)}</code>` : '—'}</td>
            <td class="small">${o.expires ? cn.fmtDate(o.expires) : '—'}</td>
            <td>${stat(o)}</td>
            <td class="small">${esc(o.teacher || '—')}</td>
            <td class="small">${esc(o.email || '—')}</td>
            <td><code>${short(o.id)}</code></td>
            <td class="actions">${o.status === 'pending' ? `<button class="link" data-recheck="${esc(o.id)}">ตรวจกับ Stripe</button>` : ''}</td></tr>`).join('')}
          </tbody></table></div>` : '<p class="muted">ยังไม่มีรายการ</p>'}
        </section>
        <section class="card"><h2>ควรรู้</h2><ul class="small">
          <li>Stripe โอนเงินเข้าบัญชีธนาคารของดรีมให้อัตโนมัติ ครั้งแรกใช้เวลาประมาณ 7–14 วัน ดูยอดและรอบโอนได้ใน Stripe เมนู Balances</li>
          <li>ถ้านักเรียนบอกว่าจ่ายแล้วแต่ไม่ได้รหัส ขอเลขรายการ 8 ตัวจากหน้าจอของนักเรียน ค้นในช่องค้นหา ถ้ายังขึ้นว่ารอจ่าย กด “ตรวจกับ Stripe”</li>
          <li>รหัสที่ซื้อผ่านเว็บเข้าได้ทุกคอร์ส รวมคอร์สที่เพิ่มทีหลัง จะผูกครูผู้ดูแล ปิดรหัส หรือแก้วันหมดอายุ ทำได้ที่หน้า “รหัสนักเรียน” ตามปกติ</li>
        </ul></section>
      </main>`;
    const q = document.getElementById('payQ');
    if (q) q.oninput = () => { const v = q.value.toLowerCase(); cn.$app.querySelectorAll('#payTbl tbody tr').forEach((tr) => (tr.style.display = tr.dataset.row.includes(v) ? '' : 'none')); };
    cn.$app.querySelectorAll('[data-recheck]').forEach((b) => (b.onclick = async () => {
      b.disabled = true; b.textContent = 'กำลังตรวจ…';
      try {
        const r = await Store.payCheck(b.dataset.recheck);
        await Store.prepare('admin');
        pageOrders();
        alert(r && r.status === 'paid' ? 'จ่ายแล้ว ระบบออกรหัสให้แล้ว: ' + r.code : r && r.status === 'expired' ? 'รายการนี้หมดเวลาแล้ว ไม่มีการจ่าย' : 'ยังไม่พบการจ่ายของรายการนี้');
      } catch (x) { alert('ตรวจไม่สำเร็จ: ' + x.message); b.disabled = false; b.textContent = 'ตรวจกับ Stripe'; }
    }));
  }

  /* ---------- ลงทะเบียนหน้า (app.js เรียกผ่าน window.CN_PAGES) ---------- */
  const P = (window.CN_PAGES = window.CN_PAGES || {});
  P.buy = (arg, rest) => pageBuy(arg === 'renew', rest && rest[0] ? decodeURIComponent(rest[0]) : '');
  P.paid = (arg) => pagePaid(arg);
  P['pay-sim'] = (arg) => pageSim(arg);
  P['admin/payments'] = () => pageOrders();

  // กดย้อนกลับจากหน้า Stripe แล้วเบราว์เซอร์คืนหน้าเดิมจากแคช: วาดหน้าใหม่ ปุ่มจะได้ไม่ค้างที่ "กำลังเปิด…"
  window.addEventListener('pageshow', (e) => { if (e.persisted && /^#\/(buy|paid)/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange')); });
})();
