/* =========================================================
   pay.js — สมัครสมาชิกและจ่ายเงินในเว็บ แล้วได้รหัสเข้าเรียนทันที (27 ธ.ค. 2569)
   ดรีมสั่ง: "เปลี่ยนจากการทักไลน์เป็นจ่ายเงินแล้วได้รหัสเองเลย" และก่อนหน้านั้น: เงินเข้าบัญชีดรีมโดยตรง ไม่ใช้ Stripe
   วิธีทำงาน: หน้าเว็บวาด QR พร้อมเพย์ตามยอด → ผู้ซื้อโอนเข้าบัญชีของดรีม → อัปโหลดสลิป → เซิร์ฟเวอร์ตรวจสลิปกับธนาคาร → ออกรหัส
   ฝั่งเซิร์ฟเวอร์คือ supabase/functions/pay และ supabase/payments.sql · คู่มือติดตั้ง docs/payments-setup.md
   สวิตช์มีสองชั้น
     1) ดรีมเปิด "รับสมัครในเว็บ" ในหน้า "รับเงิน" (เก็บในฐานข้อมูล เปิดปิดได้เองโดยไม่ต้องอัปเว็บ) → หน้า #/buy ใช้ได้จริง
     2) payments: true ใน js/config.js → ปุ่มและลิงก์ทั่วเว็บเปลี่ยนจาก "ทัก LINE" เป็น "สมัครในเว็บ"
     จึงทดสอบจ่ายจริงที่ #/buy ได้ก่อน โดยที่คนทั่วไปยังไม่เห็นปุ่ม · ในเครื่องต้นฉบับ ?offline=1&pay=1 จำลองทั้งหมด ไม่มีเงินจริง
   หน้า: #/buy · #/buy/renew/<รหัส> · #/pay/<เลขรายการ> · #/paid/<เลขรายการ> · #/admin/payments
   ใช้ตัวช่วยจาก app.js ผ่าน window.CN และลงทะเบียนหน้าไว้ที่ window.CN_PAGES
   ไม่เก็บรูปสลิป: หน้าเว็บอ่าน QR ในสลิปแล้วส่งเฉพาะข้อความใน QR ถ้าอ่านไม่ได้จึงส่งรูปที่ย่อแล้วให้เซิร์ฟเวอร์ตรวจ แล้วทิ้ง
   ========================================================= */
(() => {
  const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const QR_LIB = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';
  const JSQR_LIB = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js';
  const C = () => window.CN; // ตัวช่วยจาก app.js
  const DAYS = () => (window.SITE && window.SITE.days) || 30;
  const on = () => !!(window.Store && Store.payEnabled);
  const sim = () => LOCAL && !!(window.Store && Store.paySim);   // โหมดจำลองในเครื่อง (ออฟไลน์)
  const short = (id) => String(id || '').slice(0, 8).toUpperCase();
  const lineA = () => `<a href="${C().LINE}" target="_blank" rel="noopener">LINE k.kaewta19</a>`;
  const backNav = () => { const s = Store.session(); return s && s.type === 'student' ? '<a href="#/courses">กลับห้องเรียน</a>' : '<a href="#/">หน้าแรก</a>'; };
  const baht = (satang) => { const v = (Number(satang) || 0) / 100; return Number.isInteger(v) ? String(v) : v.toFixed(2); };

  // จำรายการล่าสุดของเครื่องนี้ไว้ 7 วัน เผื่อผู้ซื้อปิดหน้าไปก่อนเห็นรหัส
  const mem = {
    get() {
      try {
        const v = JSON.parse(localStorage.getItem('cn_pay') || 'null');
        if (!v || !UUID.test(v.order || '') || !(Date.now() - v.at < 7 * 86400e3)) return null;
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
    busy: 'มีการทำรายการจากเครือข่ายนี้ถี่เกินไป รอสักครู่แล้วลองใหม่',
    not_configured: 'ตอนนี้ยังสมัครในเว็บไม่ได้ ทัก {LINE} เพื่อสมัครแทน',
    network: 'เชื่อมต่อไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่',
    server: 'ระบบขัดข้อง ลองใหม่อีกครั้ง ถ้ายังไม่ได้ ทัก {LINE}',
  };
  const reasonHTML = (r) => (REASON[r] || REASON.server).replace('{LINE}', lineA());
  /** ข้อความเมื่อส่งสลิปแล้วยังออกรหัสไม่ได้ (เงินอาจโอนไปแล้ว จึงบอกทุกครั้งว่าต้องทำอะไรต่อและไม่ต้องโอนซ้ำ) */
  function slipMsg(r, ctx) {
    const esc = C().esc, ref = `<code>${short(ctx.order)}</code>`, viaLine = `ส่งสลิปทาง ${lineA()} พร้อมเลขรายการ ${ref} แล้วครูดรีมจะออกรหัสให้`;
    switch (r && r.reason) {
      case 'slip_unreadable': return 'อ่านสลิปใบนี้ไม่ได้ ใช้รูปสลิปที่บันทึกจากแอปธนาคารทั้งใบ ไม่ครอปและไม่แต่งรูป แล้วลองอีกครั้ง';
      case 'slip_not_found': return 'ธนาคารไม่พบรายการโอนของสลิปใบนี้ ตรวจว่าเป็นสลิปของการโอนครั้งนี้แล้วลองอีกครั้ง ถ้าเพิ่งโอน รอสัก 1 นาที';
      case 'receiver': return `สลิปใบนี้ไม่ได้โอนเข้าบัญชีของ Clarinerd ชื่อผู้รับต้องเป็น <b>${esc(ctx.receiver || '')}</b> ถ้าโอนผิดบัญชี ติดต่อธนาคารของคุณ`;
      case 'amount': return `ยอดในสลิปคือ ${baht(r.got)} บาท ยังไม่ครบ ${baht(r.need)} บาท ไม่ต้องโอนเพิ่มเอง ${viaLine}`;
      case 'slip_used': return `สลิปใบนี้ใช้รับรหัสไปแล้ว ถ้าเป็นสลิปของคุณและยังไม่ได้รหัส ทัก ${lineA()} พร้อมเลขรายการ ${ref}`;
      case 'slip_old': return `สลิปใบนี้โอนไว้นานเกิน ${Math.round((r.hours || 72) / 24)} วัน ระบบจึงไม่ออกรหัสให้เอง ${viaLine}`;
      case 'slip_time': return `เวลาในสลิปไม่ตรงกับเวลาจริง ${viaLine}`;
      case 'bank_down': return 'ระบบของธนาคารขัดข้องชั่วคราว รอประมาณ 15 นาทีแล้วส่งสลิปใบเดิมอีกครั้ง ไม่ต้องโอนซ้ำ';
      case 'too_many': return `ส่งสลิปของรายการนี้หลายครั้งเกินไป ไม่ต้องโอนซ้ำ ${viaLine}`;
      case 'busy': return 'มีการส่งสลิปจากเครือข่ายนี้ถี่เกินไป รอสักครู่แล้วส่งใหม่ ไม่ต้องโอนซ้ำ';
      case 'network': return 'เชื่อมต่อไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วส่งสลิปใบเดิมอีกครั้ง ไม่ต้องโอนซ้ำ';
      case 'no_order': return `ไม่พบรายการนี้แล้ว ถ้าโอนเงินไปแล้ว ${viaLine}`;
      default: return `ระบบตรวจสลิปยังใช้ไม่ได้ตอนนี้ ไม่ต้องโอนซ้ำ ${viaLine}`;
    }
  }

  /* ---------- สไตล์ของหน้าเหล่านี้ (อยู่ในไฟล์นี้ ไม่ต้องแก้ css/style.css) ---------- */
  if (!document.getElementById('pay-css')) {
    const st = document.createElement('style');
    st.id = 'pay-css';
    st.textContent = `
.pay-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px}
.pay-tabs a{padding:7px 16px;border-radius:999px;background:var(--paper-2);color:var(--ink-2);text-decoration:none;font-weight:600;font-size:.92rem}
.pay-tabs a.on{background:var(--ink);color:var(--paper)}
.pay-form{display:grid;gap:14px}
.pay-form .hint{margin:-6px 0 0;font-size:.84rem;color:var(--muted)}
.pay-sum{display:flex;align-items:center;justify-content:space-between;gap:6px 12px;flex-wrap:wrap;padding:14px 16px;border-radius:12px;border:1px solid color-mix(in oklab,var(--gold) 45%,transparent)}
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
.pay-prog{list-style:none;display:flex;gap:6px;margin:0 0 18px;padding:0}
.pay-prog li{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:7px 6px;border-radius:999px;border:1px solid var(--line-2);color:var(--muted);font-size:.8rem;font-weight:600;white-space:nowrap}
.pay-prog li span{flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-size:.7rem;background:var(--paper-2);color:var(--ink-2)}
.pay-prog li.cur{border-color:var(--gold);color:var(--ink);background:var(--gold-soft)}
.pay-prog li.cur span{background:var(--gold);color:var(--card)}
.pay-prog li.done{border-color:color-mix(in oklab,var(--good) 40%,var(--line));color:var(--good);background:var(--good-bg)}
.pay-prog li.done span{background:var(--good);color:var(--card)}
.pay-qrbox{text-align:center}
.pay-qr{display:block;width:min(260px,78vw);height:auto;aspect-ratio:1;margin:6px auto 10px;background:#fff;border-radius:14px;border:1px solid var(--line-2)}
.pay-qr.wait{display:grid;place-items:center;color:#666;font-size:.9rem}
.pay-amt{font-size:2.1rem;font-weight:700;letter-spacing:-.02em;margin:0;line-height:1.2}
.pay-to{margin:4px 0 0;color:var(--ink-2)}
.pay-to b{color:var(--ink)}
.pay-qrbox .row{justify-content:center;margin-top:14px}
.pay-num{margin:12px auto 0;padding:10px 14px;border-radius:12px;background:var(--paper);max-width:340px;font-size:.92rem;line-height:1.6}
.pay-num code{font-size:1.05rem;letter-spacing:.04em}
.pay-up{display:block;width:100%;text-align:center;cursor:pointer}
.pay-up input{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
.pay-msg{margin:14px 0 0;padding:12px 14px;border-radius:12px;line-height:1.6;font-size:.95rem}
.pay-msg:empty{display:none}
.pay-msg.bad{background:var(--low-bg);color:var(--ink)}
.pay-msg.info{background:var(--mid-bg);color:var(--ink)}
.pay-msg b.t{display:block;margin-bottom:2px}
.pay-count{font-variant-numeric:tabular-nums;font-weight:700}
.pay-sim{margin-top:16px;padding:12px 14px;border-radius:12px;border:1px dashed var(--line-2)}
.pay-sim .row{gap:6px;margin-top:8px}
.pay-sim .btn{padding:6px 12px;font-size:.82rem}
.pay-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:0 0 16px}
.pay-stats div{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px}
.pay-stats b{display:block;font-size:1.4rem;letter-spacing:-.02em}
.pay-stats span{font-size:.82rem;color:var(--muted)}
.pay-set{display:grid;gap:12px;max-width:520px}
.pay-set label{display:grid;gap:5px;font-weight:600}
.pay-set label.ck{display:flex;gap:10px;align-items:center;font-weight:500}
.pay-set .hint{margin:-6px 0 0;font-size:.84rem;color:var(--muted);font-weight:400}
.pay-ready{display:inline-block;padding:2px 12px;border-radius:999px;font-size:.8rem;font-weight:700}
.pay-ready.on{background:var(--good-bg);color:var(--good)}
.pay-ready.off{background:var(--paper-2);color:var(--ink-2)}
.pay-test{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-top:6px}
.pay-test .pay-qr{width:150px;margin:0}
.pay-test p{flex:1;min-width:220px;margin:0}
@media (max-width:640px){.pay-stats{grid-template-columns:repeat(2,1fr)}.pay-prog li{font-size:.74rem}}
`;
    document.head.appendChild(st);
  }

  /* =========================================================
     QR พร้อมเพย์ (มาตรฐาน EMVCo ของธนาคารแห่งประเทศไทย)
     เบอร์มือถือ 10 หลัก → 0066 + 9 หลักท้าย · เลขประจำตัว 13 หลัก → ใช้ตรง ๆ · ใส่ยอด = QR ใช้ครั้งเดียวตามยอดนั้น
     ========================================================= */
  function crc16(s) {
    let crc = 0xffff;
    for (let i = 0; i < s.length; i++) {
      crc ^= s.charCodeAt(i) << 8;
      for (let k = 0; k < 8; k++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
  }
  function promptpayPayload(id, amountBaht) {
    const f = (k, v) => k + String(v.length).padStart(2, '0') + v;
    const n = String(id || '').replace(/\D/g, '');
    if (!(/^0\d{9}$/.test(n) || /^\d{13}$/.test(n) || /^\d{15}$/.test(n))) return '';
    const target = n.length >= 15 ? f('03', n) : n.length >= 13 ? f('02', n) : f('01', ('0000000000000' + n.replace(/^0/, '66')).slice(-13));
    const amt = Number(amountBaht) > 0 ? Number(amountBaht).toFixed(2) : '';
    const body = f('00', '01') + f('01', amt ? '12' : '11') + f('29', f('00', 'A000000677010111') + target) + f('58', 'TH') + f('53', '764') + (amt ? f('54', amt) : '') + '6304';
    return body + crc16(body);
  }

  /* ---------- โหลดไลบรารีเฉพาะตอนใช้ (หน้าอื่นของเว็บไม่ต้องโหลด) ---------- */
  const libs = {};
  const lib = (url, name) => (window[name] ? Promise.resolve() : libs[url] || (libs[url] = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = url; s.async = true;
    s.onload = () => (window[name] ? res() : rej(new Error('lib')));
    s.onerror = () => { delete libs[url]; rej(new Error('lib')); };
    document.head.appendChild(s);
  })));
  /** วาด QR เป็นรูป PNG (data URL) เพื่อให้แตะค้างแล้วบันทึกรูปได้บนมือถือ */
  async function qrImage(text, caption) {
    await lib(QR_LIB, 'qrcode');
    const qr = window.qrcode(0, 'M');
    qr.addData(text); qr.make();
    const n = qr.getModuleCount(), cell = 10, pad = 4 * cell, cap = caption ? 54 : 0;
    const cv = document.createElement('canvas');
    cv.width = n * cell + pad * 2; cv.height = cv.width + cap;
    const g = cv.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = '#000';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) g.fillRect(pad + c * cell, pad + r * cell, cell, cell);
    if (caption) { g.font = '600 22px sans-serif'; g.textAlign = 'center'; g.fillText(caption, cv.width / 2, cv.width + 18); }
    return cv.toDataURL('image/png');
  }

  /* ---------- อ่านสลิป: หา QR ในรูปก่อน (ส่งแค่ข้อความใน QR) อ่านไม่ได้จึงส่งรูปที่ย่อแล้ว ---------- */
  const SLIP_QR = /^[\x20-\x7E]{20,400}$/;
  function loadImage(file) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); res(img); };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('image')); };
      img.src = url;
    });
  }
  function draw(img, maxSide, crop) {
    const sx = crop ? crop.x : 0, sy = crop ? crop.y : 0, sw = crop ? crop.w : img.naturalWidth, sh = crop ? crop.h : img.naturalHeight;
    const k = Math.min(crop && crop.zoom ? crop.zoom : 1, maxSide / Math.max(sw, sh));
    const cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.round(sw * k)); cv.height = Math.max(1, Math.round(sh * k));
    const g = cv.getContext('2d', { willReadFrequently: true });
    g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
    g.drawImage(img, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
    return cv;
  }
  async function findQR(img) {
    const pick = (list) => { const ok = list.filter((t) => SLIP_QR.test(t)); return ok.find((t) => !/^000201/.test(t)) || ok[0] || ''; }; // 000201… คือ QR สำหรับจ่ายเงิน ไม่ใช่ QR ของสลิป
    const W = img.naturalWidth, H = img.naturalHeight;
    const views = [null, { x: 0, y: Math.floor(H / 2), w: W, h: H - Math.floor(H / 2), zoom: 2 }, { x: Math.floor(W / 2), y: Math.floor(H / 2), w: W - Math.floor(W / 2), h: H - Math.floor(H / 2), zoom: 3 }];
    if ('BarcodeDetector' in window) {
      try {
        const det = new window.BarcodeDetector({ formats: ['qr_code'] });
        for (const v of views) { const got = pick((await det.detect(draw(img, 2200, v))).map((x) => String(x.rawValue || ''))); if (got) return got; }
      } catch (e) { /* เบราว์เซอร์นี้อ่าน QR เองไม่ได้ ใช้ไลบรารีแทน */ }
    }
    try {
      await lib(JSQR_LIB, 'jsQR');
      for (const v of views) {
        const cv = draw(img, 1800, v), d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height);
        const r = window.jsQR(d.data, cv.width, cv.height, { inversionAttempts: 'dontInvert' });
        const got = r && r.data ? pick([String(r.data)]) : '';
        if (got) return got;
      }
    } catch (e) { /* อ่านไม่ได้: ส่งรูปให้เซิร์ฟเวอร์ตรวจแทน */ }
    return '';
  }
  async function readSlip(file) {
    if (!file || !/^image\//.test(file.type || '') || file.size > 15e6) return null;
    let img;
    try { img = await loadImage(file); } catch (e) { return null; }
    if (!img.naturalWidth || !img.naturalHeight) return null;
    const payload = await findQR(img);
    if (payload) return { payload };
    for (const [side, q] of [[1400, 0.85], [1100, 0.8], [900, 0.72]]) {
      const b64 = draw(img, side).toDataURL('image/jpeg', q).split(',')[1] || '';
      if (b64 && b64.length < 1300000) return { image: b64, mime: 'image/jpeg' };
    }
    return null;
  }

  const progHTML = (step) => `<ol class="pay-prog" aria-label="ขั้นตอน">${['กรอกชื่อ', 'จ่ายเงิน', 'รับรหัส'].map((t, i) => `<li class="${i + 1 < step ? 'done' : i + 1 === step ? 'cur' : ''}"><span>${i + 1 < step ? '✓' : i + 1}</span>${t}</li>`).join('')}</ol>`;

  /* =========================================================
     #/buy และ #/buy/renew/<รหัส> — กรอกข้อมูลแล้วไปหน้าจ่ายเงิน
     ========================================================= */
  let buyTok = 0;
  async function pageBuy(renew, codeArg) {
    const cn = C(), esc = cn.esc, s = Store.session(), tok = ++buyTok;
    const shell = (html) => { cn.$app.innerHTML = `${cn.header(backNav())}<main class="narrow wide">${html}</main>${cn.footer()}`; };
    shell('<section class="card"><div class="pay-wait"><span></span>กำลังเปิดหน้าสมัคร…</div></section>');
    // ถามเซิร์ฟเวอร์ว่าเปิดรับสมัครในเว็บอยู่ไหม และราคาที่จะเก็บจริง (ราคาบนหน้านี้จึงตรงกับยอดใน QR เสมอ)
    let ping = null, net = false;
    try { ping = Store.payPing ? await Store.payPing() : null; } catch (e) { net = true; }
    if (tok !== buyTok || !/^#\/buy(\/|$)/.test(location.hash)) return;
    if (!ping || !ping.ok || !ping.ready) {
      shell(`<section class="card"><h1>สมัครสมาชิก</h1>${net && on()
        ? `<p>เปิดหน้าสมัครไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่ หรือทัก ${lineA()} เพื่อสมัครแทน</p><button class="btn primary" onclick="location.reload()">ลองอีกครั้ง</button>`
        : `<p>ตอนนี้ยังสมัครในเว็บไม่ได้ ทัก ${lineA()} แล้วครูดรีมจะส่งรหัสให้</p><a class="btn primary" href="${cn.LINE}" target="_blank" rel="noopener">ทัก LINE สมัครสมาชิก</a>`}</section>`);
      return;
    }
    const PRICE = baht(ping.price), NDAYS = ping.days || DAYS();
    const m = mem.get();
    const preset = String(codeArg || (renew && m && m.kind === 'renew' && m.code) || (renew && s && s.type === 'student' ? s.code : '') || '').toUpperCase();
    const banner = m && !m.done
      ? `<div class="callout link"><b>มีรายการที่ยังไม่เสร็จ</b> เครื่องนี้เปิดรายการไว้เมื่อ ${cn.fmtDateTime(new Date(m.at).toISOString())} ถ้าโอนเงินแล้ว ส่งสลิปได้ที่ <a href="#/pay/${m.order}">หน้ารายการเดิม →</a></div>`
      : m && m.done && m.code ? `<div class="callout good"><b>รหัสที่ได้ล่าสุดจากเครื่องนี้</b> <code>${esc(m.code)}</code> <a href="#/paid/${m.order}">ดูรายละเอียด →</a></div>` : '';
    cn.$app.innerHTML = `${cn.header(backNav())}
      <main class="narrow wide">
        <div class="page-head"><p class="eyebrow">สมาชิก Clarinerd</p><h1>${renew ? 'ต่ออายุรหัสเข้าเรียน' : 'สมัครแล้วได้รหัสทันที'}</h1>
          <p class="muted">จ่าย ${PRICE} บาทด้วย QR พร้อมเพย์ แล้วส่งสลิปในเว็บ ระบบตรวจกับธนาคารและ${renew ? 'ต่ออายุรหัสเดิม' : 'ออกรหัสเข้าเรียน'}ให้ทันที ไม่ต้องรอใครตอบ</p></div>
        ${banner}
        ${progHTML(1)}
        <nav class="pay-tabs"><a href="#/buy" class="${renew ? '' : 'on'}">สมัครใหม่</a><a href="#/buy/renew" class="${renew ? 'on' : ''}">ต่ออายุรหัสเดิม</a></nav>
        <form class="card pay-form" id="payForm" autocomplete="off" novalidate>
          ${renew
            ? `<label>รหัสเข้าเรียนเดิม<input id="payCode" class="code-input" value="${esc(preset)}" placeholder="CN-XXXX-XXXX" autocapitalize="characters" spellcheck="false" maxlength="20"></label>
          <p class="hint">วันที่ยังเหลืออยู่ไม่หาย ระบบต่อจากวันหมดอายุเดิมอีก ${NDAYS} วัน ถ้าหมดอายุไปแล้วจะเริ่มนับจากวันนี้</p>`
            : `<label>ชื่อที่ใช้ในห้องเรียน<input id="payName" maxlength="60" placeholder="เช่น น้องมิว ม.6"></label>
          <p class="hint">ครูเห็นชื่อนี้คู่กับคะแนน ใช้ชื่อเล่นได้</p>
          <label>เรียนกับครูคนไหน (ไม่กรอกก็ได้)<input id="payTeacher" maxlength="60" placeholder="เช่น ครูแพร"></label>`}
          <div class="pay-sum"><b>สมาชิก ${NDAYS} วัน · เข้าได้ทุกคอร์ส · ใช้ได้ 1 คน</b><span class="amt">${PRICE} บาท</span><p>จ่ายครั้งเดียว ไม่ตัดเงินอัตโนมัติ ครบกำหนดแล้วค่อยมาต่ออายุเอง</p></div>
          <label class="pay-agree"><input type="checkbox" id="payAgree"><span>อ่าน<a href="#/terms" target="_blank">ข้อตกลงและนโยบาย</a>แล้ว รหัสนี้ใช้คนเดียว ไม่แบ่งให้คนอื่นใช้ และไม่นำเนื้อหาไปเผยแพร่หรือใช้หารายได้ เข้าใจว่าจ่ายแล้วไม่คืนเงิน และถ้าผู้เรียนอายุต่ำกว่า 20 ปี ผู้ปกครองรู้และยินยอมแล้ว</span></label>
          <p class="error" id="payErr"></p>
          <button class="btn primary block" id="payBtn">ไปหน้าจ่ายเงิน ${PRICE} บาท</button>
          <p class="small muted center">เงินโอนเข้าบัญชีของครูดรีมโดยตรง Clarinerd ไม่เห็นและไม่เก็บข้อมูลบัญชีธนาคารของคุณ</p>
        </form>
        <section class="card"><h2>จ่ายอย่างไร</h2><ol class="pay-steps">
          <li>กดปุ่มด้านบน หน้าถัดไปมี QR พร้อมเพย์ยอด ${PRICE} บาท</li>
          <li>สแกน QR ด้วยแอปธนาคารแล้วกดโอน ถ้าใช้มือถือเครื่องเดียว บันทึกรูป QR แล้วเลือกรูปนั้นในแอปธนาคาร</li>
          <li>บันทึกสลิปจากแอปธนาคาร กลับมาอัปโหลดสลิปในหน้าเดิม ${renew ? 'วันหมดอายุใหม่' : 'รหัสเข้าเรียน'}จะขึ้นบนหน้าจอ</li></ol>
          <p class="small muted">ก่อนสมัคร ลองทำโจทย์ตัวอย่าง 5 ข้อของทุกคอร์สได้ที่หน้าแรก โดยไม่ต้องมีรหัส</p></section>
        <section class="card"><h2>รหัส 1 รหัส ใช้ได้ 1 คน</h2><p class="muted" style="margin:0">ใช้ได้บนมือถือ 1 เครื่อง กับคอมพิวเตอร์หรือแท็บเล็ตอีก 1 เครื่อง และใช้ทีละเครื่อง ถ้าเรียนกันหลายคน สมัครคนละรหัส คะแนน แผนเรียน และรายงานจะได้เป็นของแต่ละคน</p></section>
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
      btn.disabled = true; btn.textContent = 'กำลังเปิดรายการ…';
      let r = null;
      try { r = await Store.payStart(body); } catch (x) { r = { ok: false, reason: 'network' }; }
      if (!r || !r.ok || !UUID.test(r.order || '')) {
        err.innerHTML = reasonHTML(r && r.reason);
        btn.disabled = false; btn.textContent = label;
        return;
      }
      mem.set({ order: r.order, kind: r.kind, code: body.code || '', at: Date.now() });
      cn.go('#/pay/' + r.order);
    };
  }

  /* =========================================================
     #/pay/<เลขรายการ> — QR พร้อมเพย์ และส่งสลิป
     ========================================================= */
  let payTok = 0;
  function pagePay(rawId) {
    const cn = C(), esc = cn.esc, id = String(rawId || '').toLowerCase();
    if (!UUID.test(id)) return cn.go('#/buy');
    const tok = ++payTok;
    const alive = () => tok === payTok && location.hash.toLowerCase() === '#/pay/' + id;
    const ref = `<code>${short(id)}</code>`;
    cn.$app.innerHTML = `${cn.header('<a href="#/buy">ยกเลิก</a>')}<main class="narrow wide"><div id="payBox"><section class="card"><div class="pay-wait"><span></span>กำลังเปิดรายการ…</div></section></div></main>${cn.footer()}`;
    const box = (html) => { const b = document.getElementById('payBox'); if (b) b.innerHTML = html; };
    let info = null, timer = 0, busy = false;

    const done = (r) => { const m = mem.get(); mem.set({ order: id, kind: r.kind, code: r.code, at: (m && m.order === id && m.at) || Date.now(), done: true }); cn.go('#/paid/' + id); };
    const msg = (cls, html) => { const el = document.getElementById('payMsg'); if (el) { el.className = 'pay-msg ' + cls; el.innerHTML = html; if (html) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } };

    /** ธนาคารยังไม่ให้ตรวจ: นับถอยหลัง แล้วถามเซิร์ฟเวอร์ (เซิร์ฟเวอร์ตรวจซ้ำด้วยข้อความ QR ที่จำไว้) */
    function waitFor(seconds, bank, auto) {
      clearInterval(timer);
      const end = Date.now() + Math.max(0, seconds) * 1000;
      const paint = () => {
        if (!alive()) return clearInterval(timer);
        const left = Math.ceil((end - Date.now()) / 1000);
        if (left > 0) {
          const mm = Math.floor(left / 60), ss = String(left % 60).padStart(2, '0');
          return msg('info', `<b class="t">ได้รับสลิปแล้ว กำลังรอธนาคาร เหลืออีก <span class="pay-count">${mm}:${ss}</span></b>${bank ? 'สลิปจากธนาคาร' + esc(bank) + ' ' : 'สลิปจากธนาคารนี้'}ตรวจได้หลังโอนไม่กี่นาที ${auto ? 'ถึงเวลาแล้วระบบจะตรวจให้เอง เปิดหน้านี้ค้างไว้ หรือปิดแล้วกลับมาที่หน้านี้ทีหลังก็ได้' : 'ถึงเวลาแล้วกดอัปโหลดสลิปใบเดิมอีกครั้ง'} ไม่ต้องโอนซ้ำ`);
        }
        clearInterval(timer);
        if (!auto) return msg('info', '<b class="t">ถึงเวลาแล้ว</b>กดอัปโหลดสลิปใบเดิมอีกครั้ง ไม่ต้องโอนซ้ำ');
        msg('info', '<div class="pay-wait"><span></span>กำลังตรวจสลิปกับธนาคาร…</div>');
        recheck(0);
      };
      paint(); timer = setInterval(paint, 1000);
    }
    async function recheck(n) {
      if (!alive()) return;
      let r = null;
      try { r = await Store.payCheck(id); } catch (e) { r = null; }
      if (!alive()) return;
      if (r && r.ok && r.status === 'paid' && r.code) return done(r);
      if (r && r.ok && r.status === 'pending') {
        if (r.wait !== null && r.wait !== undefined) return r.wait > 0 ? waitFor(r.wait, '', true) : n < 8 ? setTimeout(() => recheck(n + 1), 8000) : msg('info', `<b class="t">ธนาคารยังไม่ตอบ</b>กลับมาเปิดหน้านี้อีกครั้งในอีกสักครู่ หรือทัก ${lineA()} พร้อมเลขรายการ ${ref} ไม่ต้องโอนซ้ำ`);
        if (r.last) return msg('bad', slipMsg(r.last, { order: id, receiver: info && info.receiver }));
        return msg('', '');
      }
      msg('bad', slipMsg({ reason: 'network' }, { order: id }));
    }

    async function send(slip) {
      if (busy) return;
      busy = true; clearInterval(timer);
      msg('info', '<div class="pay-wait"><span></span>กำลังตรวจสลิปกับธนาคาร…</div>');
      let r = null;
      try { r = await Store.payVerify(id, slip); } catch (e) { r = { ok: false, reason: 'network' }; }
      busy = false;
      if (!alive()) return;
      if (r && r.ok && r.status === 'paid' && r.code) return done(r);
      if (r && r.reason === 'slip_delay') return waitFor((r.minutes || 5) * 60, r.bank || '', !!r.auto);
      msg('bad', slipMsg(r, { order: id, receiver: info && info.receiver }));
    }

    async function render() {
      const amount = baht(info.amount), payload = promptpayPayload(info.promptpay, Number(amount));
      const what = info.kind === 'renew' ? `ต่ออายุรหัส <code>${esc(info.renew_code || '')}</code>` : `สมัครใหม่ ชื่อ ${esc(info.name)}`;
      const num = /^0\d{9}$/.test(info.promptpay) ? info.promptpay.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3') : info.promptpay;
      const manual = `<p class="pay-num">สแกนไม่ได้? โอนเข้าพร้อมเพย์ <code>${esc(num)}</code><br>ชื่อบัญชี ${esc(info.receiver)} ยอด ${amount} บาท</p>`;
      box(`${progHTML(2)}
        <section class="card pay-qrbox">
          <p class="eyebrow">สมาชิก ${info.days} วัน · ${what}</p>
          <div class="pay-qr wait" id="payQR">กำลังสร้าง QR…</div>
          <p class="pay-amt">${amount} บาท</p>
          <p class="pay-to">ชื่อบัญชีผู้รับ <b>${esc(info.receiver)}</b></p>
          <p class="small muted">แอปธนาคารจะขึ้นชื่อนี้ ตรวจให้ตรงก่อนกดโอน</p>
          <div class="row"><a class="btn" id="paySave" download="clarinerd-qr.png" hidden>บันทึกรูป QR</a></div>
          <p class="small muted" style="margin-top:10px">ใช้มือถือเครื่องเดียว: บันทึกรูป QR แล้วเปิดแอปธนาคาร เลือกสแกนจากรูปภาพ</p>
          <details class="small" style="margin-top:6px"><summary>สแกนไม่ได้</summary>${manual}</details>
        </section>
        <section class="card">
          <h2>โอนแล้ว ส่งสลิปที่นี่</h2>
          <p class="muted">บันทึกสลิปจากแอปธนาคาร แล้วเลือกรูปสลิปใบนั้น ระบบตรวจกับธนาคารแล้วออกรหัสให้ทันที</p>
          <label class="btn primary big pay-up">อัปโหลดสลิป<input type="file" id="paySlip" accept="image/*"></label>
          <div class="pay-msg" id="payMsg" role="status" aria-live="polite"></div>
          ${sim() ? `<div class="pay-sim"><b>หน้าจำลอง</b> <span class="small muted">ใช้ทดสอบในเครื่องเท่านั้น ไม่มีเงินจริง เลือกผลตรวจสลิปที่อยากเห็น</span>
            <div class="row">${[['ok', 'สลิปถูกต้อง'], ['amount', 'ยอดไม่ครบ'], ['receiver', 'โอนผิดบัญชี'], ['slip_used', 'สลิปซ้ำ'], ['slip_unreadable', 'อ่านไม่ได้'], ['slip_delay', 'ธนาคารหน่วง'], ['slip_old', 'สลิปเก่า'], ['bank_down', 'ธนาคารล่ม'], ['service', 'ระบบตรวจล่ม']].map(([k, t]) => `<button class="btn" type="button" data-sim="${k}">${t}</button>`).join('')}</div></div>` : ''}
        </section>
        <p class="small muted center">เลขรายการ ${ref} · หน้านี้เปิดซ้ำได้จากเครื่องเดิมภายใน 7 วัน · มีปัญหา ทัก ${lineA()}</p>`);
      const file = document.getElementById('paySlip');
      file.onchange = async () => {
        const f = file.files && file.files[0]; file.value = '';
        if (!f || busy) return;
        msg('info', '<div class="pay-wait"><span></span>กำลังอ่านสลิป…</div>');
        const slip = await readSlip(f);
        if (!alive()) return;
        if (!slip) return msg('bad', slipMsg({ reason: 'slip_unreadable' }, { order: id }));
        send(slip);
      };
      cn.$app.querySelectorAll('[data-sim]').forEach((b) => (b.onclick = () => send({ sim: b.dataset.sim })));
      if (info.wait !== null && info.wait !== undefined) waitFor(info.wait, '', true);
      else if (info.last) msg('bad', slipMsg(info.last, { order: id, receiver: info.receiver }));
      const qr = document.getElementById('payQR');
      if (!payload) { if (qr) qr.textContent = 'สร้าง QR ไม่ได้ ทัก LINE'; return; }
      try {
        const url = await qrImage(payload, `Clarinerd ${amount} บาท`);
        if (!alive()) return;
        const el = document.getElementById('payQR'); if (!el) return;
        el.outerHTML = `<img class="pay-qr" id="payQR" src="${url}" alt="QR พร้อมเพย์ ยอด ${amount} บาท">`;
        const a = document.getElementById('paySave'); if (a) { a.href = url; a.hidden = false; }
      } catch (e) {
        const el = document.getElementById('payQR'); if (el) el.outerHTML = manual;   // โหลดตัวสร้าง QR ไม่ได้: ให้โอนด้วยเบอร์พร้อมเพย์แทน
      }
    }

    (async () => {
      let r = null;
      try { r = await Store.payCheck(id); } catch (e) { r = null; }
      if (!alive()) return;
      if (!r || !r.ok) return box(`<section class="card"><h2>เปิดรายการไม่สำเร็จ</h2><p class="muted">ตรวจอินเทอร์เน็ตแล้วลองใหม่ · เลขรายการ ${ref}</p><a class="btn primary" href="#/pay/${id}" onclick="location.reload();return false">ลองอีกครั้ง</a></section>`);
      if (r.status === 'paid' && r.code) return done(r);
      if (r.status !== 'pending') return box(`<section class="card"><h2>ไม่พบรายการนี้</h2><p class="muted">ลิงก์อาจไม่ครบ หรือรายการที่ไม่ได้จ่ายถูกลบไปแล้ว (ระบบเก็บไว้ 7 วัน) ถ้าโอนเงินไปแล้ว ทัก ${lineA()} พร้อมสลิป</p><a class="btn primary" href="#/buy">ไปหน้าสมัคร</a></section>`);
      if (!r.promptpay || !r.receiver || r.open === false) return box(`<section class="card"><h2>ตอนนี้ระบบรับสมัครในเว็บปิดอยู่</h2><p>ยังไม่ต้องโอนเงิน ทัก ${lineA()} เพื่อสมัครแทน ถ้าโอนไปแล้ว ส่งสลิปทาง LINE พร้อมเลขรายการ ${ref} แล้วครูดรีมจะออกรหัสให้</p><a class="btn primary" href="${cn.LINE}" target="_blank" rel="noopener">ทัก LINE</a></section>`);
      info = r; render();
    })();
  }

  /* =========================================================
     #/paid/<เลขรายการ> — แสดงรหัส (ใช้ได้แม้สวิตช์ payments ปิด เผื่อมีคนจ่ายค้างไว้)
     ========================================================= */
  function pagePaid(rawId) {
    const cn = C(), esc = cn.esc, id = String(rawId || '').toLowerCase();
    if (!UUID.test(id)) return cn.go('#/buy');
    const tok = ++payTok;
    cn.$app.innerHTML = `${cn.header(backNav())}<main class="narrow wide"><div id="payBox"><section class="card"><div class="pay-wait"><span></span>กำลังเปิดรายการ…</div></section></div></main>${cn.footer()}`;
    const alive = () => tok === payTok && location.hash.toLowerCase() === '#/paid/' + id;
    const box = (html) => { const b = document.getElementById('payBox'); if (b) b.innerHTML = html; };
    const ref = `<code>${short(id)}</code>`;
    (async () => {
      let r = null;
      try { r = await Store.payCheck(id); } catch (e) { r = null; }
      if (!alive()) return;
      if (!r || !r.ok) return box(`<section class="card"><h2>เปิดรายการไม่สำเร็จ</h2><p class="muted">ตรวจอินเทอร์เน็ตแล้วลองใหม่ · เลขรายการ ${ref}</p><a class="btn primary" href="#/paid/${id}" onclick="location.reload();return false">ลองอีกครั้ง</a></section>`);
      if (r.status === 'pending') return cn.go('#/pay/' + id);
      if (r.status !== 'paid' || !r.code) return box(`<section class="card"><h2>ไม่พบรายการนี้</h2><p class="muted">ลิงก์อาจไม่ครบ หรือรายการที่ไม่ได้จ่ายถูกลบไปแล้ว (ระบบเก็บไว้ 7 วัน)</p><a class="btn primary" href="#/buy">ไปหน้าสมัคร</a></section>`);
      const m = mem.get();
      if (m && m.order === id) mem.set({ ...m, done: true, code: r.code, kind: r.kind });
      box(`${progHTML(4)}<section class="card pay-done">
        <p class="eyebrow">จ่ายเงินสำเร็จ ✓</p>
        <h1>${r.kind === 'renew' ? 'ต่ออายุรหัสแล้ว' : `รหัสเข้าเรียนของ ${esc(r.name)}`}</h1>
        <p class="big-code">${esc(r.code)}</p>
        <p>ใช้ได้ถึง <b>${r.expires ? cn.fmtDate(r.expires) : 'ไม่มีวันหมดอายุ'}</b> · เข้าได้ทุกคอร์ส</p>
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
    })();
  }

  /* =========================================================
     #/admin/payments — ตั้งค่ารับเงินและรายการรับเงิน (เจ้าของเว็บเท่านั้น)
     ========================================================= */
  const BANK = { '002': 'กรุงเทพ', '004': 'กสิกรไทย', '006': 'กรุงไทย', '011': 'ทีทีบี', '014': 'ไทยพาณิชย์', '022': 'ซีไอเอ็มบี', '024': 'ยูโอบี', '025': 'กรุงศรี', '030': 'ออมสิน', '033': 'อาคารสงเคราะห์', '034': 'ธ.ก.ส.', '067': 'ทิสโก้', '069': 'เกียรตินาคินภัทร', '073': 'แลนด์ แอนด์ เฮ้าส์' };
  async function pageOrders() {
    const cn = C(), esc = cn.esc;
    if (Store.role && Store.role() !== 'owner') return cn.go('#/admin/codes');
    const list = Store.orders ? Store.orders() : null;
    let set = null;
    try { set = Store.paySettings ? await Store.paySettings() : null; } catch (e) { set = null; }
    if (!/^#\/admin\/payments/.test(location.hash)) return;
    if (!list || !set || !set.ok) {
      cn.$app.innerHTML = `${cn.adminNav('payments')}<main><div class="page-head"><h1>รับเงิน</h1></div>
        <section class="card"><p>ระบบจ่ายเงินในเว็บยังไม่ได้ติดตั้งในฐานข้อมูล ทำตามคู่มือ <code>docs/payments-setup.md</code> ก่อน แล้วหน้านี้จะมีช่องตั้งค่าและรายการรับเงิน</p></section></main>`;
      return;
    }
    const ym = (iso) => new Date(new Date(iso).getTime() + 7 * 3600e3).toISOString().slice(0, 7); // เดือนตามเวลาไทย
    const nowYm = ym(new Date().toISOString());
    const paidM = list.filter((o) => o.status === 'paid' && o.paid_at && ym(o.paid_at) === nowYm);
    const sum = paidM.reduce((n, o) => n + (o.amount || 0), 0) / 100;
    const nNew = paidM.filter((o) => o.kind === 'new').length, nSlip = paidM.filter((o) => o.method !== 'manual').length;
    const pend = list.filter((o) => o.status === 'pending');
    const fmt = (n) => n.toLocaleString('th-TH', { maximumFractionDigits: 2 });
    const stat = (o) => (o.status === 'paid' ? `<span class="status on">${o.method === 'manual' ? 'อนุมัติเอง' : 'จ่ายแล้ว'}</span>` : o.slip_retry_at ? '<span class="status off">รอธนาคาร</span>' : o.tries ? '<span class="status off">ส่งสลิปแล้วไม่ผ่าน</span>' : '<span class="status off">ยังไม่ส่งสลิป</span>');
    const slip = (o) => (o.slip_ref ? `${fmt(Number(o.slip_amount) || 0)} บาท · ${esc(o.slip_sender || '')}${o.slip_bank ? ' · ' + esc(BANK[o.slip_bank] || o.slip_bank) : ''}<br><span class="muted">${o.slip_at ? cn.fmtDateTime(o.slip_at) : ''} · ${esc(o.slip_ref)}</span>` : '—');
    // สถานะจริงจากเซิร์ฟเวอร์: เปิดรับได้เมื่อมีกุญแจตรวจสลิป มีพร้อมเพย์ และดรีมเปิดสวิตช์
    let ping = null;
    try { ping = Store.payPing ? await Store.payPing() : null; } catch (e) { ping = null; }
    if (!/^#\/admin\/payments/.test(location.hash)) return;
    const ready = !!(ping && ping.ready), shown = on();
    const srvPrice = ping && ping.price ? baht(ping.price) : String(cn.PRICE);
    const todo = [];
    if (!ping) todo.push('ยังเรียกฟังก์ชัน <code>pay</code> ใน Supabase ไม่ได้ (ยังไม่ได้ติดตั้ง หรืออินเทอร์เน็ตมีปัญหา)');
    if (!set.promptpay || !set.receiver) todo.push('กรอกพร้อมเพย์และชื่อบัญชีด้านล่าง แล้วกดบันทึก');
    if (!set.open) todo.push('ติ๊ก “เปิดรับสมัครในเว็บ” แล้วกดบันทึก');
    if (ping && !ready && set.open && set.promptpay && set.receiver) todo.push('ใส่กุญแจของบริการตรวจสลิปใน Supabase (Edge Functions → Secrets: <code>SLIPOK_BRANCH_ID</code> และ <code>SLIPOK_API_KEY</code>)');
    if (ping && ping.price && Number(srvPrice) !== Number(cn.PRICE)) todo.push(`ราคาที่ระบบเก็บจริงคือ ${srvPrice} บาท แต่หน้าเว็บเขียน ${cn.PRICE} บาท ต้องแก้ให้ตรงกัน (Secret <code>PRICE_SATANG</code> ใน Supabase หรือ <code>price</code> ใน data/site.js)`);
    cn.$app.innerHTML = `${cn.adminNav('payments')}
      <main>
        <div class="page-head"><h1>รับเงิน</h1><p class="muted">นักเรียนสมัครหรือต่ออายุเองที่หน้า “สมัครสมาชิก” โอนเข้าบัญชีของดรีมด้วย QR พร้อมเพย์ แล้วส่งสลิป ระบบตรวจสลิปกับธนาคารและออกรหัสให้ทันที ดรีมไม่ต้องสร้างรหัสเอง</p></div>
        <section class="card">
          <div class="row between"><h2>ตั้งค่ารับเงิน</h2><span class="pay-ready ${ready ? 'on' : 'off'}">${ready ? 'หน้าสมัครใช้ได้แล้ว' : 'หน้าสมัครยังปิดอยู่'}</span></div>
          ${todo.length ? `<div class="callout rem"><b>ยังเหลือ ${todo.length} อย่างก่อนรับเงินในเว็บได้</b><ul class="small" style="margin:6px 0 0">${todo.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : ''}
          <p class="small muted">${shown ? 'ปุ่ม “สมัครสมาชิก” ทั่วเว็บพาคนมาที่หน้าสมัครในเว็บแล้ว' : `ตอนนี้ปุ่มทั่วเว็บยังพาคนไปทัก LINE คนทั่วไปยังไม่เห็นหน้าสมัคร${ready ? ' ดรีมลองจ่ายจริงได้ที่ <a href="#/buy">หน้าสมัคร</a> ก่อน ใช้ได้แล้วค่อยเปิดปุ่มทั่วเว็บ (สวิตช์ <code>payments</code> ใน js/config.js แล้วอัปเว็บ)' : ''}`}</p>
          <form class="pay-set" id="paySet" autocomplete="off" novalidate>
            <label>พร้อมเพย์ที่รับเงิน<input id="psPP" inputmode="numeric" maxlength="17" placeholder="เบอร์มือถือ 10 หลัก หรือเลขประจำตัว 13 หลัก" value="${esc(set.promptpay || '')}"></label>
            <p class="hint">ต้องเป็นพร้อมเพย์ของบัญชีเดียวกับที่ผูกไว้ในบริการตรวจสลิป ผู้ซื้อทุกคนเห็นเลขนี้ได้ จึงควรใช้เบอร์มือถือ ไม่ควรใช้เลขบัตรประชาชน</p>
            <label>ชื่อบัญชีที่จะขึ้นในแอปธนาคารของผู้จ่าย<input id="psName" maxlength="60" placeholder="ตามที่แอปธนาคารแสดงตอนมีคนโอนให้" value="${esc(set.receiver || '')}"></label>
            <label class="ck"><input type="checkbox" id="psOpen" ${set.open ? 'checked' : ''}> เปิดรับสมัครในเว็บ</label>
            <p class="error" id="psErr"></p>
            <div class="row"><button class="btn primary">บันทึก</button><button type="button" class="btn" id="psQuota">ดูโควตาตรวจสลิป</button></div>
            <p class="small muted" id="psQuotaOut"></p>
          </form>
          ${set.promptpay ? `<div class="pay-test"><div class="pay-qr wait" id="psQR">กำลังสร้าง QR…</div><p class="small"><b>ลองสแกน QR นี้ด้วยแอปธนาคารของดรีม</b><br>แอปต้องขึ้นชื่อบัญชีของดรีมและยอด ${srvPrice} บาท ดูแค่ชื่อกับยอด ไม่ต้องกดโอน ถ้าชื่อไม่ใช่ของดรีม แก้เลขพร้อมเพย์ด้านบน</p></div>` : ''}
        </section>
        <div class="pay-stats">
          <div><b>${fmt(sum)} บาท</b><span>รับเดือนนี้ ${paidM.length} รายการ</span></div>
          <div><b>${nNew} / ${paidM.length - nNew}</b><span>สมัครใหม่ / ต่ออายุ เดือนนี้</span></div>
          <div><b>${nSlip}</b><span>สลิปที่ตรวจผ่านเดือนนี้ (โควตาฟรี 100 ใบต่อเดือน)</span></div>
          <div><b>${pend.length}</b><span>เปิดรายการแล้วยังไม่ได้รหัส</span></div>
        </div>
        <section class="card">
          <div class="row between"><h2>รายการทั้งหมด (${list.length})</h2><input id="payQ" class="search" placeholder="ค้นหาชื่อ รหัส เลขรายการ เลขอ้างอิงสลิป"></div>
          ${list.length ? `<div class="tbl-wrap"><table class="tbl" id="payTbl"><thead><tr><th>เวลา</th><th>ชื่อ</th><th>แบบ</th><th>รหัส</th><th>ใช้ได้ถึง</th><th>สถานะ</th><th>สลิป</th><th>ครูที่ระบุ</th><th>เลขรายการ</th><th></th></tr></thead><tbody>
          ${list.map((o) => `<tr data-row="${esc([o.name, o.code, o.renew_code, o.teacher, short(o.id), o.slip_ref, o.slip_sender].join(' ').toLowerCase())}">
            <td class="small">${cn.fmtDateTime(o.paid_at || o.created_at)}</td>
            <td><b>${esc(o.name)}</b></td>
            <td>${o.kind === 'renew' ? 'ต่ออายุ' : 'สมัครใหม่'}</td>
            <td>${o.code ? `<a href="#/admin/student/${encodeURIComponent(o.code)}"><code>${esc(o.code)}</code></a>` : o.renew_code ? `<code>${esc(o.renew_code)}</code>` : '—'}</td>
            <td class="small">${o.expires ? cn.fmtDate(o.expires) : '—'}</td>
            <td>${stat(o)}</td>
            <td class="small">${slip(o)}</td>
            <td class="small">${esc(o.teacher || '—')}</td>
            <td><code>${short(o.id)}</code></td>
            <td class="actions">${o.status === 'pending' ? `<button class="link" data-approve="${esc(o.id)}" data-name="${esc(o.name)}">ออกรหัสให้เอง</button>` : ''}</td></tr>`).join('')}
          </tbody></table></div>` : '<p class="muted">ยังไม่มีรายการ</p>'}
        </section>
        <section class="card"><h2>ควรรู้</h2><ul class="small">
          <li>เงินเข้าบัญชีธนาคารของดรีมทันทีที่ผู้ซื้อโอน ดูยอดได้ในแอปธนาคารตามปกติ หน้านี้แสดงเฉพาะรายการที่ออกรหัสผ่านเว็บ</li>
          <li>ถ้านักเรียนบอกว่าโอนแล้วแต่ไม่ได้รหัส ขอเลขรายการ 8 ตัวกับสลิปทาง LINE เทียบกับเงินเข้าในแอปธนาคาร ถ้าเงินเข้าจริง กด “ออกรหัสให้เอง” ที่รายการนั้น แล้วส่งรหัสให้นักเรียน</li>
          <li>ระบบเก็บจากสลิปเฉพาะยอด เวลา ธนาคาร ชื่อผู้โอนแบบย่อ และเลขอ้างอิง ไม่เก็บรูปสลิป สลิปหนึ่งใบใช้รับรหัสได้ครั้งเดียว</li>
          <li>รหัสที่ซื้อผ่านเว็บเข้าได้ทุกคอร์ส จะผูกครูผู้ดูแล ปิดรหัส หรือแก้วันหมดอายุ ทำได้ที่หน้า “รหัสนักเรียน” ตามปกติ</li>
        </ul></section>
      </main>`;
    const q = document.getElementById('payQ');
    if (q) q.oninput = () => { const v = q.value.toLowerCase(); cn.$app.querySelectorAll('#payTbl tbody tr').forEach((tr) => (tr.style.display = tr.dataset.row.includes(v) ? '' : 'none')); };
    const SERR = { bad_promptpay: 'เลขพร้อมเพย์ต้องเป็นเบอร์มือถือ 10 หลักขึ้นต้นด้วย 0 หรือเลขประจำตัว 13 หลัก', need_promptpay: 'จะเปิดรับสมัคร ต้องกรอกทั้งพร้อมเพย์และชื่อบัญชีก่อน', not_owner: 'เฉพาะเจ้าของเว็บเท่านั้นที่ตั้งค่าได้' };
    document.getElementById('paySet').onsubmit = async (e) => {
      e.preventDefault();
      const err = document.getElementById('psErr'); err.textContent = '';
      let r = null;
      try { r = await Store.paySettingsSave({ promptpay: document.getElementById('psPP').value, receiver: document.getElementById('psName').value, open: document.getElementById('psOpen').checked }); } catch (x) { r = null; }
      if (!r || !r.ok) { err.textContent = (r && SERR[r.reason]) || 'บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง'; return; }
      pageOrders();
    };
    document.getElementById('psQuota').onclick = async (e) => {
      const out = document.getElementById('psQuotaOut'); e.target.disabled = true; out.textContent = 'กำลังถามบริการตรวจสลิป…';
      let r = null;
      try { r = await Store.payQuota(); } catch (x) { r = null; }
      e.target.disabled = false;
      out.textContent = r && r.ok ? `โควตาตรวจสลิปเหลือ ${r.quota} ใบ${r.over ? ` · ใช้เกินโควตาไปแล้ว ${r.over} ใบ (คิดเงินใบละ 1 บาท)` : ''}`
        : r && r.reason === 'not_configured' ? 'ยังไม่ได้ใส่กุญแจของบริการตรวจสลิปใน Supabase (SLIPOK_BRANCH_ID และ SLIPOK_API_KEY)'
        : 'ถามโควตาไม่สำเร็จ ตรวจกุญแจของบริการตรวจสลิปใน Supabase แล้วลองใหม่';
    };
    cn.$app.querySelectorAll('[data-approve]').forEach((b) => (b.onclick = async () => {
      if (!confirm(`ออกรหัสให้ “${b.dataset.name}” โดยไม่ตรวจสลิป?\nกดเมื่อดรีมเห็นเงิน ${srvPrice} บาทของรายการนี้เข้าบัญชีแล้วเท่านั้น`)) return;
      b.disabled = true; b.textContent = 'กำลังออกรหัส…';
      try {
        const r = await Store.payApprove(b.dataset.approve);
        await Store.prepare('admin');
        pageOrders();
        alert(r && r.ok ? 'ออกรหัสแล้ว: ' + r.code + '\nส่งรหัสนี้ให้นักเรียนทาง LINE' : 'ออกรหัสไม่สำเร็จ ลองใหม่อีกครั้ง');
      } catch (x) { alert('ออกรหัสไม่สำเร็จ: ' + x.message); b.disabled = false; b.textContent = 'ออกรหัสให้เอง'; }
    }));
    if (set.promptpay) {
      try {
        const url = await qrImage(promptpayPayload(set.promptpay, Number(srvPrice)), '');
        const el = document.getElementById('psQR'); if (el) el.outerHTML = `<img class="pay-qr" src="${url}" alt="QR พร้อมเพย์สำหรับลองสแกน">`;
      } catch (e) { const el = document.getElementById('psQR'); if (el) el.textContent = 'สร้าง QR ไม่ได้'; }
    }
  }

  /* ---------- ลงทะเบียนหน้า (app.js เรียกผ่าน window.CN_PAGES) ---------- */
  const P = (window.CN_PAGES = window.CN_PAGES || {});
  P.buy = (arg, rest) => pageBuy(arg === 'renew', rest && rest[0] ? decodeURIComponent(rest[0]) : '');
  P.pay = (arg) => pagePay(arg);
  P.paid = (arg) => pagePaid(arg);
  P['pay-sim'] = (arg) => C().go('#/pay/' + String(arg || ''));   // ลิงก์ของฉบับเก่า
  P['admin/payments'] = () => pageOrders();
  window.CN_PAY = { promptpayPayload, crc16 };   // ให้สคริปต์ตรวจเรียกได้
})();
