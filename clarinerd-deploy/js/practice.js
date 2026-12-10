/* =========================================================
   practice.js — ห้องซ้อม และ ใบซ้อม (7 ธ.ค. 2569)
   ที่มา: รายงาน docs/reports/ครูดนตรีต้องการอะไร ตอนสอนจริงและตอนซ้อม.md
   • ห้องซ้อม #/practice — เครื่องมือที่ใช้ได้ทันทีในเบราว์เซอร์ ไม่ต้องล็อกอิน ไม่ใช้ฐานข้อมูล
       metro  เมโทรนอม + ไต่ความเร็ว (อัตโนมัติ หรือ "เล่นถูกครบกี่ครั้งแล้วค่อยเร่ง") + ห้องเงียบ
       tone   โดรน (ชื่อโน้ตตามเครื่อง B♭ / E♭ / F / เสียงจริง) + ตัวจับเวลาเป่าเสียงยาว
       rec    อัดเสียงแล้วฟังทวน แยกเสียงตัวอย่างของครูกับรอบของนักเรียน ให้คะแนนตัวเอง ส่งไฟล์เข้า LINE
       random สุ่มลำดับซ้อม (เรียกบันไดเสียงแบบกรรมการสอบ ข้อที่ยังไม่ผ่านกลับมาบ่อยกว่า)
     เปิดพร้อมค่าที่ครูตั้งได้ด้วยลิงก์ เช่น #/practice/metro?bpm=60&to=84&step=4&mode=pass&need=3
   • ใบซ้อม #/ps/<ข้อมูล> — ครูเขียนเป้าหมาย วิธีซ้อม และเกณฑ์ผ่านของแต่ละข้อ ได้ลิงก์ไปส่งใน LINE
     ข้อมูลทั้งใบอยู่ในลิงก์ (บีบอัด) นักเรียนติ๊กผลรายวันในเครื่องตัวเอง แล้วกดส่งสรุปกลับให้ครูทาง LINE
     ตัวสร้าง: #/practice/build (สาธารณะ) และแท็บ "ใบซ้อม" ของครู (#/admin/practice)
   ใช้ตัวช่วยจาก app.js ผ่าน window.CN · ลงหน้าไว้ที่ window.CN_PAGES
   ========================================================= */
(() => {
  const PAGES = (window.CN_PAGES = window.CN_PAGES || {});
  const HOOKS = (window.CN_HOOKS = window.CN_HOOKS || {});
  const X = () => window.CN;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const num = (v, d) => { const n = parseFloat(v); return Number.isFinite(n) ? n : d; };
  const int = (v, d, a, b) => clamp(Math.round(num(v, d)), a, b);
  const LS = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  };
  const dayKey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const addDays = (key, n) => { const d = new Date(key + 'T12:00:00'); d.setDate(d.getDate() + n); return dayKey(d); };
  const thDay = (key, wd = true) => (key ? new Date(key + 'T12:00:00').toLocaleDateString('th-TH', wd ? { weekday: 'short', day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short' }) : '');
  const parseQ = (s) => { const o = {}; new URLSearchParams(s || '').forEach((v, k) => { o[k] = v; }); return o; };
  const qstr = (o) => { const p = new URLSearchParams(); Object.keys(o).forEach((k) => { if (o[k] !== '' && o[k] != null) p.set(k, o[k]); }); return p.toString(); };
  const site = () => (X() && X().siteURL ? X().siteURL() : location.origin + location.pathname);
  const hash32 = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };
  function copy(btn, text) {
    const label = btn ? btn.textContent : '';
    const done = () => { if (!btn) return; btn.textContent = 'คัดลอกแล้ว ✓'; setTimeout(() => { btn.textContent = label; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => prompt('คัดลอกข้อความนี้', text));
    else prompt('คัดลอกข้อความนี้', text);
  }
  const lineShare = (text) => 'https://line.me/R/share?text=' + encodeURIComponent(text);

  /* =========================================================
     เสียง: AudioContext เดียวของไฟล์นี้
     ========================================================= */
  let AC = null, MASTER = null;
  function ac() {
    if (!AC) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      AC = new C(); MASTER = AC.createGain(); MASTER.gain.value = 0.9; MASTER.connect(AC.destination);
    }
    if (AC.state === 'suspended') AC.resume();
    return AC;
  }
  // iPhone: ให้เสียงออกแม้เปิดโหมดปิดเสียงอยู่ (Safari 16.4+) · ตอนอัดเสียงต้องเป็น play-and-record
  function audioMode(type) { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch (e) {} }
  function beep(t, f, dur, v, type = 'sine', dest = MASTER) {
    const c = AC, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.02);
  }

  /* =========================================================
     เมโทรนอม + ไต่ความเร็ว
     ========================================================= */
  const M = { on: false, bpm: 72, beats: 4, sub: 1, accent: true, quiet: '0-0', mode: 'off', from: 60, to: 80, step: 4, every: 4, need: 3,
    streak: 0, miss: 0, ok: 0, tries: 0, reached: false, label: '', next: 0, beat: 0, subi: 0, bar: 0, timer: 0, raf: 0, queue: [], taps: [], msg: '' };
  function metroFrom(q) { // ค่าจากลิงก์ของครู: ค่าที่ไม่ได้ระบุกลับเป็นค่าตั้งต้น
    M.bpm = int(q.bpm, 72, 30, 240); M.from = M.bpm; M.to = int(q.to, Math.max(M.bpm, 80), 30, 240); if (M.to < M.from) M.to = M.from;
    M.step = int(q.step, 4, 1, 20); M.every = int(q.every, 4, 1, 16); M.need = int(q.need, 3, 1, 10);
    M.beats = int(q.beats, 4, 1, 12); M.sub = int(q.sub, 1, 1, 4);
    M.mode = q.mode && /^(off|auto|pass)$/.test(q.mode) ? q.mode : q.to ? 'pass' : 'off';
    M.quiet = q.quiet && /^\d-\d$/.test(q.quiet) ? q.quiet : '0-0'; M.label = String(q.t || '').slice(0, 120);
    M.streak = 0; M.miss = 0; M.ok = 0; M.tries = 0; M.reached = false; M.msg = '';
  }
  const quietBar = (bar) => { const [a, b] = M.quiet.split('-').map(Number); return b > 0 && bar % (a + b) >= a; };
  function mClick(t, kind) { // 0 = จังหวะแรกของห้อง · 1 = จังหวะ · 2 = จังหวะย่อย
    beep(t, kind === 0 ? 1568 : kind === 1 ? 1047 : 784, 0.05, kind === 0 ? 0.9 : kind === 1 ? 0.55 : 0.25, 'triangle');
  }
  function mTick() {
    const c = AC; if (!c || !M.on) return;
    // หน้าจอดับหรือสลับแอปแล้วกลับมา: ข้ามจังหวะที่ค้าง ไม่ให้เสียงคลิกรัวออกมาพร้อมกัน
    if (M.next < c.currentTime - 0.03) { M.next = c.currentTime + 0.05; M.queue = []; }
    while (M.next < c.currentTime + 0.12) {
      const silent = quietBar(M.bar);
      if (!silent) mClick(M.next, M.subi === 0 ? (M.beat === 0 && M.accent && M.beats > 1 ? 0 : 1) : 2);
      if (M.subi === 0) M.queue.push({ t: M.next, beat: M.beat, silent });
      M.next += 60 / M.bpm / M.sub;
      if (++M.subi >= M.sub) {
        M.subi = 0;
        if (++M.beat >= M.beats) { M.beat = 0; M.bar++; if (M.mode === 'auto' && M.bar % M.every === 0 && M.bpm < M.to) { M.bpm = Math.min(M.to, M.bpm + M.step); if (M.bpm >= M.to) M.reached = true; mPaint(); } }
      }
    }
  }
  function mDraw() {
    if (!M.on) return;
    const now = AC.currentTime; let cur = null;
    while (M.queue.length && M.queue[0].t <= now) cur = M.queue.shift();
    if (cur) {
      document.querySelectorAll('.pr-dot').forEach((d, i) => d.classList.toggle('on', i === cur.beat));
      const box = $('prBeat');
      if (box) { box.classList.toggle('quiet', cur.silent); box.classList.remove('flash'); void box.offsetWidth; if (!cur.silent) box.classList.add(cur.beat === 0 ? 'flash' : 'flash2'); }
    }
    M.raf = requestAnimationFrame(mDraw);
  }
  function mStart() {
    const c = ac(); if (!c) return alert('เบราว์เซอร์นี้เล่นเสียงไม่ได้');
    audioMode(R.stream ? 'play-and-record' : 'playback');
    M.on = true; M.beat = 0; M.subi = 0; M.bar = 0; M.queue = []; M.next = c.currentTime + 0.1;
    clearInterval(M.timer); M.timer = setInterval(mTick, 25); mTick();
    cancelAnimationFrame(M.raf); M.raf = requestAnimationFrame(mDraw); mPaint();
  }
  function mStop() { M.on = false; clearInterval(M.timer); cancelAnimationFrame(M.raf); M.queue = []; mPaint(); }
  function mTap() {
    const now = performance.now();
    if (M.taps.length && now - M.taps[M.taps.length - 1] > 2000) M.taps = [];
    M.taps.push(now); if (M.taps.length > 5) M.taps.shift();
    if (M.taps.length >= 3) { const d = (M.taps[M.taps.length - 1] - M.taps[0]) / (M.taps.length - 1); M.bpm = clamp(Math.round(60000 / d), 30, 240); mPaint(); }
  }
  function mPass(good) {
    M.tries++;
    if (good) {
      M.ok++; M.streak++; M.miss = 0;
      if (M.streak >= M.need) {
        M.streak = 0;
        if (M.bpm < M.to) { M.bpm = Math.min(M.to, M.bpm + M.step); M.msg = `ถูกครบ ${M.need} ครั้งติดกัน เร่งเป็น ♩ = ${M.bpm}`; if (M.bpm >= M.to) M.reached = true; }
        else { M.reached = true; M.msg = 'ถึงความเร็วเป้าหมายแล้ว ถูกติดกันครบด้วย เยี่ยมมาก'; }
      } else M.msg = `ถูกติดกัน ${M.streak}/${M.need}`;
    } else {
      M.streak = 0; M.miss++;
      if (M.miss >= 2 && M.bpm > M.from) { M.bpm = Math.max(M.from, M.bpm - M.step); M.miss = 0; M.msg = `ผิด 2 ครั้งติด ลดลงเป็น ♩ = ${M.bpm} ก่อน แล้วค่อยไต่ขึ้นใหม่`; }
      else M.msg = 'ยังไม่ถูก นับใหม่ หาจุดที่ผิดแล้วเล่นเฉพาะตรงนั้นช้า ๆ ก่อนก็ได้';
    }
    mPaint();
  }
  const okRate = () => (M.tries ? Math.round((M.ok / M.tries) * 100) : null);
  function metroHTML() {
    const sub = [[1, '♩'], [2, '♫'], [3, '3'], [4, '♬']];
    const rate = okRate();
    return `<div class="pr-metro">
      ${M.label ? `<p class="pr-what">ซ้อม: <b>${esc(M.label)}</b></p>` : ''}
      <div class="pr-bpm"><button class="btn pr-pm" data-pr="m-down" aria-label="ช้าลง">−</button>
        <div class="pr-bpm-n"><span>♩ =</span><b id="prBpm">${M.bpm}</b></div>
        <button class="btn pr-pm" data-pr="m-up" aria-label="เร็วขึ้น">+</button></div>
      <input type="range" min="30" max="240" value="${M.bpm}" id="prBpmR" aria-label="ความเร็ว">
      <div class="pr-beat ${M.on ? '' : 'idle'}" id="prBeat"><div class="pr-dots">${Array.from({ length: M.beats }, (_, i) => `<i class="pr-dot ${i === 0 && M.accent && M.beats > 1 ? 'acc' : ''}"></i>`).join('')}</div><span class="pr-quiet-l">เงียบ นับในใจ</span></div>
      <div class="row pr-main"><button class="btn primary pr-go" data-pr="m-toggle">${M.on ? '■ หยุด' : '▶ เริ่ม'}</button><button class="btn" data-pr="m-tap">แตะตามจังหวะ</button></div>
      ${M.mode === 'pass' ? `<div class="pr-judge"><button class="btn pr-ok" data-pr="m-ok">✓ เล่นถูก</button><button class="btn pr-bad" data-pr="m-bad">✗ ยังไม่ถูก</button></div>
        <div class="pr-streak">${Array.from({ length: M.need }, (_, i) => `<i class="${i < M.streak ? 'on' : ''}"></i>`).join('')}</div>
        <p class="small muted center" id="prMsg">${esc(M.msg || `เล่นท่อนที่ซ้อมจบแล้วกดบอกผล ถูกครบ ${M.need} ครั้งติดกัน ความเร็วจะเพิ่มเอง`)}</p>
        ${rate != null ? `<p class="small center">รอบนี้เล่นถูก <b>${M.ok}</b> จาก ${M.tries} ครั้ง (${rate}%)${rate < 70 && M.tries >= 4 ? ' · ถูกน้อยกว่า 70% ลองลดความเร็วลงก่อน' : ''}</p>` : ''}` : ''}
      <div class="pr-ladder">
        <div class="pr-seg" role="tablist">${[['off', 'ความเร็วคงที่'], ['pass', 'ถูกครบแล้วค่อยเร่ง'], ['auto', 'เร่งเองทุกกี่ห้อง']].map(([v, l]) => `<button class="${M.mode === v ? 'on' : ''}" data-pr="m-mode" data-v="${v}">${l}</button>`).join('')}</div>
        ${M.mode === 'off' ? '' : `<div class="pr-track"><span>${M.from}</span><div class="progress"><i style="width:${M.to > M.from ? Math.round(((M.bpm - M.from) / (M.to - M.from)) * 100) : 100}%"></i></div><span>${M.to}</span></div>
        ${M.mode === 'auto' ? `<p class="small muted center">${M.reached ? 'ถึงความเร็วเป้าหมายแล้ว' : `เพิ่ม ${M.step} ทุก ${M.every} ห้อง จนถึง ♩ = ${M.to}`}</p>` : ''}
        <div class="pr-opts">
          <label>เริ่มที่ ♩<input type="number" id="prFrom" min="30" max="240" value="${M.from}"></label>
          <label>เป้าหมาย ♩<input type="number" id="prTo" min="30" max="240" value="${M.to}"></label>
          <label>เพิ่มทีละ<input type="number" id="prStep" min="1" max="20" value="${M.step}"></label>
          ${M.mode === 'auto' ? `<label>ทุก (ห้อง)<input type="number" id="prEvery" min="1" max="16" value="${M.every}"></label>` : `<label>ถูกติดกัน (ครั้ง)<input type="number" id="prNeed" min="1" max="10" value="${M.need}"></label>`}
        </div>`}
      </div>
      <div class="pr-opts">
        <label>จังหวะในห้อง<select id="prBeats">${[1, 2, 3, 4, 5, 6, 7, 9, 12].map((n) => `<option ${n === M.beats ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label>แบ่งจังหวะ<select id="prSub">${sub.map(([v, l]) => `<option value="${v}" ${v === M.sub ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label>ห้องเงียบ<select id="prQuiet">${[['0-0', 'ไม่มี'], ['1-1', 'ดัง 1 เงียบ 1'], ['2-2', 'ดัง 2 เงียบ 2'], ['4-4', 'ดัง 4 เงียบ 4'], ['3-1', 'ดัง 3 เงียบ 1']].map(([v, l]) => `<option value="${v}" ${v === M.quiet ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label class="check"><input type="checkbox" id="prAcc" ${M.accent ? 'checked' : ''}> เน้นจังหวะแรก</label>
      </div></div>`;
  }
  function mPaint() {
    if (!$('prMetro')) return;
    // ระหว่างเล่น: อัปเดตเฉพาะตัวเลข ไม่วาดใหม่ทั้งก้อน (ไม่ให้ช่องกรอกหลุดโฟกัส)
    const b = $('prBpm'), r = $('prBpmR');
    if (b) b.textContent = M.bpm; if (r && document.activeElement !== r) r.value = M.bpm;
    if (!M.on || /^m-(ok|bad|mode|toggle)$/.test(mPaint.why || '')) { $('prMetro').innerHTML = metroHTML(); bindMetro(); }
    const tr = document.querySelector('.pr-track i'); if (tr && M.to > M.from) tr.style.width = Math.round(((M.bpm - M.from) / (M.to - M.from)) * 100) + '%';
    const go = document.querySelector('[data-pr="m-toggle"]'); if (go) go.textContent = M.on ? '■ หยุด' : '▶ เริ่ม';
    const bt = $('prBeat'); if (bt) bt.classList.toggle('idle', !M.on);
    sheetSaveBar();
  }
  function bindMetro() {
    const r = $('prBpmR'); if (r) r.oninput = () => { M.bpm = int(r.value, M.bpm, 30, 240); $('prBpm').textContent = M.bpm; };
    const on = (id, fn) => { const el = $(id); if (el) el.onchange = () => { fn(el); M.queue = []; mPaint.why = 'm-mode'; mPaint(); mPaint.why = ''; }; };
    on('prBeats', (el) => { M.beats = int(el.value, 4, 1, 12); M.beat = 0; });
    on('prSub', (el) => { M.sub = int(el.value, 1, 1, 4); M.subi = 0; });
    on('prQuiet', (el) => { M.quiet = el.value; });
    on('prAcc', (el) => { M.accent = el.checked; });
    on('prFrom', (el) => { M.from = int(el.value, 60, 30, 240); M.bpm = M.from; M.to = Math.max(M.to, M.from); M.reached = false; });
    on('prTo', (el) => { M.to = int(el.value, 80, 30, 240); if (M.to < M.from) M.from = M.to; M.reached = M.bpm >= M.to; });
    on('prStep', (el) => { M.step = int(el.value, 4, 1, 20); });
    on('prEvery', (el) => { M.every = int(el.value, 4, 1, 16); });
    on('prNeed', (el) => { M.need = int(el.value, 3, 1, 10); M.streak = 0; });
  }

  /* =========================================================
     โดรน + เป่าเสียงยาว
     ========================================================= */
  const NAMES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
  const VIEWS = { c: { name: 'เสียงจริง (C)', hint: 'เปียโน ฟลุต โอโบ ไวโอลิน', tr: 0 }, bb: { name: 'B♭', hint: 'คลาริเน็ต ทรัมเป็ต เทเนอร์แซก', tr: 2 },
    eb: { name: 'E♭', hint: 'อัลโตแซก บาริโทนแซก', tr: 9 }, f: { name: 'F', hint: 'ฮอร์น', tr: 7 } };
  const midiName = (m) => NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
  const parseNote = (s) => { // 'G4' 'Bb3' 'F#5' → midi (เขียนตามเครื่อง)
    const m = /^([A-Ga-g])([#♯b♭]?)(-?\d)$/.exec(String(s || '').trim()); if (!m) return null;
    const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1].toUpperCase()];
    return 12 * (parseInt(m[3], 10) + 1) + base + (/[#♯]/.test(m[2]) ? 1 : /[b♭]/.test(m[2]) ? -1 : 0);
  };
  const D = { on: false, view: 'bb', midi: 67, a4: 440, fifth: false, vol: 0.6, nodes: null };
  const T = { on: false, inh: 2, hold: 8, rest: 2, bpm: 60, rounds: 5, dyn: 'flat', drone: true, t0: 0, raf: 0, droneByT: false, label: '' };
  const concertMidi = () => D.midi - VIEWS[D.view].tr;
  const hz = (m) => D.a4 * Math.pow(2, (m - 69) / 12);
  function toneFrom(q) {
    D.view = q.view && VIEWS[q.view] ? q.view : 'bb';
    const m = parseNote(q.n); D.midi = m != null ? clamp(m, 36, 96) : 67;
    D.a4 = int(q.a4, 440, 430, 450); T.hold = int(q.hold, 8, 2, 40); T.rounds = int(q.rounds, 5, 1, 20);
    T.inh = int(q.inh, 2, 1, 8); T.rest = int(q.rest, 2, 0, 8); T.bpm = int(q.tb, 60, 40, 120);
    T.dyn = q.dyn && /^(flat|cresc|dim|messa)$/.test(q.dyn) ? q.dyn : 'flat'; T.label = String(q.t || '').slice(0, 120);
  }
  function dStart() {
    const c = ac(); if (!c) return;
    audioMode(R.stream ? 'play-and-record' : 'playback'); dStop(true);
    const f = hz(concertMidi()), t = c.currentTime;
    const out = c.createGain(); out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(Math.max(0.001, D.vol * 0.45), t + 0.6);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; lp.Q.value = 0.3; lp.connect(out); out.connect(MASTER);
    const parts = [[1, 'sine', 0.5], [2, 'sine', 0.2], [3, 'sine', 0.08], [1, 'triangle', 0.16], [0.5, 'sine', 0.12]];
    if (D.fifth) parts.push([1.5, 'sine', 0.28], [3, 'sine', 0.05]); // คู่ 5 บริสุทธิ์ (3:2) ไม่มีคลื่นตี
    const oscs = parts.map(([mul, type, v]) => { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f * mul; g.gain.value = v; o.connect(g); g.connect(lp); o.start(t); return o; });
    D.nodes = { out, oscs }; D.on = true;
  }
  function dStop(now) {
    const n = D.nodes; D.nodes = null; D.on = false; if (!n || !AC) return;
    const t = AC.currentTime, d = now ? 0.05 : 0.5;
    n.out.gain.cancelScheduledValues(t); n.out.gain.setValueAtTime(Math.max(n.out.gain.value, 0.0001), t); n.out.gain.exponentialRampToValueAtTime(0.0001, t + d);
    n.oscs.forEach((o) => { try { o.stop(t + d + 0.02); } catch (e) {} });
  }
  function dVolume() { if (D.nodes && AC) D.nodes.out.gain.setTargetAtTime(Math.max(0.001, D.vol * 0.45), AC.currentTime, 0.05); }
  const roundLen = () => (T.inh + T.hold + T.rest) * (60 / T.bpm);
  function tStart() {
    const c = ac(); if (!c) return;
    audioMode(R.stream ? 'play-and-record' : 'playback');
    if (T.drone && !D.on) { dStart(); T.droneByT = true; } else T.droneByT = false;
    T.on = true; T.t0 = c.currentTime + 0.6;
    T.bus = c.createGain(); T.bus.connect(MASTER); // เสียงสัญญาณทั้งชุดผ่านทางนี้ กดหยุดแล้วตัดได้ทันที
    const spb = 60 / T.bpm;
    for (let r = 0; r < T.rounds; r++) {
      const base = T.t0 + r * roundLen();
      for (let b = 0; b < T.inh; b++) beep(base + b * spb, 523, 0.07, 0.22, 'sine', T.bus); // หายใจ: เสียงต่ำเบา
      beep(base + T.inh * spb, 1047, 0.12, 0.5, 'sine', T.bus); // เริ่มเป่า
      for (let b = 1; b < T.hold; b++) beep(base + (T.inh + b) * spb, 1568, 0.03, 0.12, 'triangle', T.bus);
      beep(base + (T.inh + T.hold) * spb, 392, 0.25, 0.4, 'sine', T.bus); // หยุด
    }
    cancelAnimationFrame(T.raf); T.raf = requestAnimationFrame(tDraw);
    clearTimeout(T.endT); T.endT = setTimeout(() => { if (T.on) tStop(true); }, (0.6 + T.rounds * roundLen()) * 1000 + 250); // จบเองแม้จอไม่วาดภาพ
    paintTool();
  }
  function tStop(done) {
    T.on = false; cancelAnimationFrame(T.raf); clearTimeout(T.endT);
    if (T.bus) { try { T.bus.disconnect(); } catch (e) {} T.bus = null; }
    if (T.droneByT) { dStop(); T.droneByT = false; }
    if (done) T.done = (T.done || 0) + 1;
    paintTool();
  }
  const dynAt = (x) => (T.dyn === 'cresc' ? 0.2 + 0.8 * x : T.dyn === 'dim' ? 1 - 0.8 * x : T.dyn === 'messa' ? 0.2 + 0.8 * Math.sin(Math.PI * x) : 0.7);
  function tDraw() {
    if (!T.on) return;
    const el = $('prTone'); const now = AC.currentTime - T.t0, spb = 60 / T.bpm;
    if (now >= T.rounds * roundLen()) return tStop(true);
    const r = Math.max(0, Math.floor(now / roundLen())), inR = Math.max(0, now - r * roundLen()), beat = inR / spb;
    let phase = 'พร้อม', left = 0, prog = 0, cls = 'wait';
    if (now < 0) { phase = 'เตรียมตัว'; left = Math.ceil(-now); }
    else if (beat < T.inh) { phase = 'หายใจเข้า'; left = Math.ceil(T.inh - beat); cls = 'inh'; }
    else if (beat < T.inh + T.hold) { phase = 'เป่ายาว'; left = Math.ceil(T.inh + T.hold - beat); prog = (beat - T.inh) / T.hold; cls = 'hold'; }
    else { phase = 'พัก'; left = Math.ceil(T.inh + T.hold + T.rest - beat); cls = 'rest'; }
    if (el) {
      const p = el.querySelector('.pr-lt'); if (p) p.className = 'pr-lt ' + cls;
      const set = (sel, v) => { const n = el.querySelector(sel); if (n) n.textContent = v; };
      set('.pr-lt-phase', phase); set('.pr-lt-left', left || ''); set('.pr-lt-round', `รอบ ${Math.min(r + 1, T.rounds)} / ${T.rounds}`);
      const bar = el.querySelector('.pr-lt-bar i'); if (bar) bar.style.width = Math.round(prog * 100) + '%';
      const dot = el.querySelector('.pr-lt-dyn i'); if (dot) { dot.style.left = Math.round(prog * 100) + '%'; dot.style.bottom = Math.round(dynAt(prog) * 100) + '%'; dot.style.opacity = cls === 'hold' ? 1 : 0.25; }
    }
    T.raf = requestAnimationFrame(tDraw);
  }
  function dynPath() {
    const pts = Array.from({ length: 21 }, (_, i) => { const x = i / 20; return `${(x * 100).toFixed(1)},${(100 - dynAt(x) * 100).toFixed(1)}`; });
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts.join(' ')}" fill="none" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`;
  }
  function toneHTML() {
    const v = VIEWS[D.view], cm = concertMidi(), pcs = NAMES.map((n, i) => i), oct = Math.floor(D.midi / 12) - 1;
    return `<div class="pr-tone">
      ${T.label ? `<p class="pr-what">ซ้อม: <b>${esc(T.label)}</b></p>` : ''}
      <div class="pr-seg wrap">${Object.keys(VIEWS).map((k) => `<button class="${D.view === k ? 'on' : ''}" data-pr="d-view" data-v="${k}" title="${esc(VIEWS[k].hint)}">${esc(VIEWS[k].name)}</button>`).join('')}</div>
      <p class="small muted">${D.view === 'c' ? 'ชื่อโน้ตตามเสียงจริง' : `ชื่อโน้ตตามที่เห็นในโน้ตของเครื่อง ${esc(v.name)} (${esc(v.hint)})`}</p>
      <div class="pr-keys">${pcs.map((pc) => `<button class="${D.midi % 12 === pc ? 'on' : ''}" data-pr="d-pc" data-v="${pc}">${NAMES[pc]}</button>`).join('')}</div>
      <div class="row pr-oct"><span class="small muted">ช่วงเสียง</span>${[3, 4, 5, 6].map((o) => `<button class="btn ${o === oct ? 'primary' : ''} pr-sm" data-pr="d-oct" data-v="${o}">${NAMES[D.midi % 12]}${o}</button>`).join('')}</div>
      <p class="pr-hz">${D.view === 'c' ? '' : `เขียน <b>${midiName(D.midi)}</b> · `}เสียงจริง <b>${midiName(cm)}</b> · ${hz(cm).toFixed(1)} Hz</p>
      <div class="row pr-main"><button class="btn primary pr-go" data-pr="d-toggle">${D.on ? '■ ปิดโดรน' : '▶ เปิดโดรน'}</button>
        <label class="check"><input type="checkbox" id="prFifth" ${D.fifth ? 'checked' : ''}> เพิ่มคู่ 5</label></div>
      <div class="pr-opts"><label>ความดัง<input type="range" id="prVol" min="0.05" max="1" step="0.05" value="${D.vol}"></label>
        <label>A4 =<select id="prA4">${[438, 440, 441, 442, 443].map((n) => `<option ${n === D.a4 ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
      <p class="small muted">โดรนใช้ฝึกฟังให้เสียงกลืนกัน ถ้าอยากดูตัวเลขว่าเพี้ยนกี่เซนต์ ใช้แอปจูนเนอร์ที่นักคลาริเน็ตใช้กัน เช่น Soundcorset (ฟรี) หรือ Tonal Energy</p>
      <h3>เป่าเสียงยาวตามจังหวะ</h3>
      <div class="pr-opts">
        <label>หายใจ (จังหวะ)<input type="number" id="prInh" min="1" max="8" value="${T.inh}"></label>
        <label>เป่ายาว (จังหวะ)<input type="number" id="prHold" min="2" max="40" value="${T.hold}"></label>
        <label>พัก (จังหวะ)<input type="number" id="prRest" min="0" max="8" value="${T.rest}"></label>
        <label>♩ =<input type="number" id="prTb" min="40" max="120" value="${T.bpm}"></label>
        <label>จำนวนรอบ<input type="number" id="prRounds" min="1" max="20" value="${T.rounds}"></label>
        <label>ความดังระหว่างเป่า<select id="prDyn">${[['flat', 'คงที่'], ['cresc', 'ค่อย ๆ ดังขึ้น'], ['dim', 'ค่อย ๆ เบาลง'], ['messa', 'เบา → ดัง → เบา']].map(([k, l]) => `<option value="${k}" ${k === T.dyn ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label class="check"><input type="checkbox" id="prTDrone" ${T.drone ? 'checked' : ''}> เปิดโดรนไปด้วย</label>
      </div>
      <div class="pr-lt wait"><div class="pr-lt-top"><b class="pr-lt-phase">${T.on ? '' : 'พร้อม'}</b><span class="pr-lt-left"></span><span class="pr-lt-round small muted">${T.rounds} รอบ · รอบละ ${Math.round(roundLen())} วินาที</span></div>
        <div class="pr-lt-bar"><i></i></div><div class="pr-lt-dyn">${dynPath()}<i></i></div></div>
      <div class="row pr-main"><button class="btn primary pr-go" data-pr="t-toggle">${T.on ? '■ หยุด' : '▶ เริ่มเป่าเสียงยาว'}</button>${T.done ? `<span class="small muted">ครบไปแล้ว ${T.done} ชุด</span>` : ''}</div>
    </div>`;
  }
  function bindTone() {
    const on = (id, fn, ev = 'onchange') => { const el = $(id); if (el) el[ev] = () => fn(el); };
    on('prFifth', (el) => { D.fifth = el.checked; if (D.on) dStart(); });
    on('prVol', (el) => { D.vol = num(el.value, 0.6); dVolume(); }, 'oninput');
    on('prA4', (el) => { D.a4 = int(el.value, 440, 430, 450); if (D.on) dStart(); paintTool(); });
    const re = () => { if (!T.on) paintTool(); };
    on('prInh', (el) => { T.inh = int(el.value, 2, 1, 8); re(); });
    on('prHold', (el) => { T.hold = int(el.value, 8, 2, 40); re(); });
    on('prRest', (el) => { T.rest = int(el.value, 2, 0, 8); re(); });
    on('prTb', (el) => { T.bpm = int(el.value, 60, 40, 120); re(); });
    on('prRounds', (el) => { T.rounds = int(el.value, 5, 1, 20); re(); });
    on('prDyn', (el) => { T.dyn = el.value; re(); });
    on('prTDrone', (el) => { T.drone = el.checked; });
  }

  /* =========================================================
     อัดเสียงแล้วฟังทวน
     ========================================================= */
  const RATE = [['n', 'โน้ตถูก'], ['r', 'จังหวะนิ่ง'], ['s', 'เสียงนิ่ง สวย'], ['e', 'ทำตามเครื่องหมาย']];
  const R = { stream: null, mr: null, chunks: [], takes: [], t0: 0, raf: 0, an: null, src: null, mime: '', peak: 0, n: 0, who: 'me', label: '', model: '', err: '', busy: false };
  // รูปแบบไฟล์: m4a เปิดฟังใน LINE ได้ทั้ง iPhone และ Android จึงลองก่อน เครื่องไหนเริ่มอัดไม่ได้ก็ลองแบบถัดไป
  const MIMES = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/webm', ''];
  function startRecorder(stream) {
    for (const m of MIMES) {
      if (m && !(window.MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m))) continue;
      try { const mr = new MediaRecorder(stream, m ? { mimeType: m } : undefined); mr.start(500); R.mime = m; return mr; } catch (e) { /* ลองแบบถัดไป */ }
    }
    return null;
  }
  async function rStart() {
    R.err = '';
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { R.err = 'เบราว์เซอร์นี้อัดเสียงไม่ได้ ถ้าเปิดจากในแอป LINE ให้กด ⋯ แล้วเลือกเปิดด้วย Safari หรือ Chrome'; return paintTool(); }
    R.busy = true; paintTool();
    try {
      audioMode('play-and-record');
      R.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch (e) {
      R.busy = false; audioMode('playback');
      R.err = e && e.name === 'NotAllowedError' ? 'ยังไม่ได้อนุญาตให้ใช้ไมโครโฟน กดอนุญาตที่แถบที่อยู่เว็บ แล้วลองใหม่' : 'เปิดไมโครโฟนไม่ได้ ' + (e && e.message ? e.message : '');
      return paintTool();
    }
    const c = ac();
    if (c) { R.src = c.createMediaStreamSource(R.stream); R.an = c.createAnalyser(); R.an.fftSize = 2048; R.src.connect(R.an); }
    R.chunks = [];
    R.mr = startRecorder(R.stream);
    if (!R.mr) { R.busy = false; rRelease(); R.err = 'เครื่องนี้เริ่มอัดเสียงไม่ได้ ลองเปิดด้วย Chrome หรือ Safari รุ่นใหม่'; return paintTool(); }
    R.mr.ondataavailable = (e) => { if (e.data && e.data.size) R.chunks.push(e.data); };
    R.mr.onstop = rDone;
    R.t0 = performance.now(); R.peak = 0; R.busy = false;
    paintTool(); cancelAnimationFrame(R.raf); R.raf = requestAnimationFrame(rMeter);
  }
  function rMeter() {
    if (!R.mr || R.mr.state !== 'recording') return;
    const sec = (performance.now() - R.t0) / 1000;
    const tEl = $('prRecT'); if (tEl) tEl.textContent = `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
    if (R.an) {
      const buf = new Float32Array(R.an.fftSize); R.an.getFloatTimeDomainData(buf);
      let sum = 0, pk = 0; for (let i = 0; i < buf.length; i++) { const v = Math.abs(buf[i]); sum += v * v; if (v > pk) pk = v; }
      R.peak = Math.max(R.peak, pk);
      const lv = $('prLevel'); if (lv) { lv.style.width = Math.min(100, Math.round(Math.sqrt(sum / buf.length) * 300)) + '%'; lv.classList.toggle('hot', pk > 0.97); }
    }
    if (sec > 600) return rStop(); // ยาวสุด 10 นาทีต่อรอบ
    R.raf = requestAnimationFrame(rMeter);
  }
  function rStop() { cancelAnimationFrame(R.raf); if (R.mr && R.mr.state !== 'inactive') R.mr.stop(); }
  function rRelease() {
    if (R.src) { try { R.src.disconnect(); } catch (e) {} } R.src = null; R.an = null;
    if (R.stream) R.stream.getTracks().forEach((t) => t.stop()); R.stream = null;
    audioMode('playback');
  }
  function rDone() {
    const type = (R.mr && R.mr.mimeType) || R.mime || 'audio/webm';
    const blob = new Blob(R.chunks, { type }), sec = (performance.now() - R.t0) / 1000;
    rRelease(); R.mr = null;
    if (blob.size < 200) { R.err = 'ไม่ได้เสียงเลย ลองอีกครั้ง'; return paintTool(); }
    R.n += R.who === 'me' ? 1 : 0;
    R.takes.unshift({ id: Date.now(), blob, url: URL.createObjectURL(blob), type, sec, who: R.who, no: R.n, at: new Date(), rate: {}, next: '', hot: R.peak > 0.97 });
    while (R.takes.length > 8) { const old = R.takes.pop(); URL.revokeObjectURL(old.url); }
    paintTool();
  }
  const takeName = (tk) => (tk.who === 'teacher' ? 'ตัวอย่างของครู' : `รอบที่ ${tk.no}`);
  const fmtSec = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
  function takeSummary(tk) {
    const marks = RATE.map(([k, l]) => (tk.rate[k] === 1 ? `✓ ${l}` : tk.rate[k] === -1 ? `✗ ${l}` : '')).filter(Boolean).join(' · ');
    return [`🎵 ${R.label ? R.label + ' · ' : ''}${takeName(tk)} (${fmtSec(tk.sec)})`, marks && `ประเมินตัวเอง: ${marks}`, tk.next && `รอบหน้าจะแก้: ${tk.next}`].filter(Boolean).join('\n');
  }
  async function shareTake(tk, btn) {
    const ext = /mp4|aac|m4a/.test(tk.type) ? 'm4a' : /ogg/.test(tk.type) ? 'ogg' : 'webm';
    const file = new File([tk.blob], `clarinerd-${dayKey()}-${tk.who === 'teacher' ? 'model' : 'take' + tk.no}.${ext}`, { type: tk.type.split(';')[0] });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'คลิปซ้อม', text: takeSummary(tk) }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = tk.url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
    if (btn) { btn.textContent = 'บันทึกไฟล์แล้ว ✓'; }
  }
  function recHTML() {
    const recOn = R.mr && R.mr.state === 'recording';
    return `<div class="pr-rec">
      <div class="pr-opts"><label>ซ้อมอะไร<input id="prRecLabel" maxlength="80" placeholder="เช่น Rose Etude ห้อง 1–8" value="${esc(R.label)}"></label>
        <label>ลิงก์เพลงตัวอย่าง (ถ้ามี)<input id="prModel" type="url" placeholder="https://youtu.be/…" value="${esc(R.model)}"></label></div>
      ${/^https?:\/\//.test(R.model) ? `<p><a class="btn" href="${esc(R.model)}" target="_blank" rel="noopener">▶ ฟังตัวอย่างก่อน</a></p>` : ''}
      <div class="pr-seg"><button class="${R.who === 'me' ? 'on' : ''}" data-pr="r-who" data-v="me">อัดรอบของนักเรียน</button><button class="${R.who === 'teacher' ? 'on' : ''}" data-pr="r-who" data-v="teacher">อัดตัวอย่างของครู</button></div>
      <div class="pr-recbox ${recOn ? 'live' : ''}">
        ${recOn ? `<span class="pr-recdot"></span><b id="prRecT">0:00</b><div class="pr-level"><i id="prLevel"></i></div><button class="btn primary pr-go" data-pr="r-stop">■ หยุดอัด</button>`
          : `<button class="btn primary pr-go" data-pr="r-start" ${R.busy ? 'disabled' : ''}>${R.busy ? 'กำลังเปิดไมค์…' : '● เริ่มอัดเสียง'}</button><span class="small muted">วางมือถือห่างเครื่องดนตรีราว 1–2 เมตร</span>`}
      </div>
      ${R.err ? `<p class="error">${esc(R.err)}</p>` : ''}
      ${R.takes.length ? R.takes.map((tk) => `<div class="pr-take ${tk.who === 'teacher' ? 'model' : ''}" data-id="${tk.id}">
          <div class="row between"><b>${takeName(tk)}</b><span class="small muted">${fmtSec(tk.sec)} · ${tk.at.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}</span></div>
          <audio controls preload="metadata" src="${tk.url}"></audio>
          ${tk.hot ? '<p class="small" style="color:var(--mid)">เสียงดังจนแตกบางช่วง รอบหน้าวางมือถือให้ห่างขึ้นอีกนิด</p>' : ''}
          ${tk.who === 'teacher' ? '' : `<div class="pr-rate">${RATE.map(([k, l]) => `<button class="${tk.rate[k] === 1 ? 'yes' : tk.rate[k] === -1 ? 'no' : ''}" data-pr="r-rate" data-k="${k}">${tk.rate[k] === 1 ? '✓' : tk.rate[k] === -1 ? '✗' : '·'} ${l}</button>`).join('')}</div>
          <label class="small">รอบหน้าจะแก้ 1 จุด<input data-pr-next="${tk.id}" maxlength="80" placeholder="เช่น ห้อง 5 ลิ้นให้ตรงจังหวะ" value="${esc(tk.next)}"></label>`}
          <div class="row"><button class="btn pr-sm" data-pr="r-share">ส่งให้ครู (LINE)</button><button class="btn ghost pr-sm" data-pr="r-del">ลบ</button></div>
        </div>`).join('') : '<p class="small muted">ยังไม่มีเสียงที่อัด เสียงที่อัดเก็บไว้ในหน้านี้เท่านั้น ปิดหน้าแล้วจะหาย ถ้าอยากเก็บให้กด “ส่งให้ครู” หรือบันทึกไฟล์ไว้</p>'}
    </div>`;
  }
  function bindRec() {
    const l = $('prRecLabel'); if (l) l.oninput = () => { R.label = l.value; };
    const m = $('prModel'); if (m) m.onchange = () => { R.model = m.value.trim(); paintTool(); };
    document.querySelectorAll('[data-pr-next]').forEach((inp) => { inp.oninput = () => { const tk = R.takes.find((x) => String(x.id) === inp.dataset.prNext); if (tk) tk.next = inp.value; }; });
  }

  /* =========================================================
     สุ่มลำดับซ้อม
     ========================================================= */
  const MAJ = ['C', 'G', 'D', 'A', 'E', 'B', 'F♯', 'F', 'B♭', 'E♭', 'A♭', 'D♭'];
  const MIN = ['A', 'E', 'B', 'F♯', 'C♯', 'G♯', 'D', 'G', 'C', 'F', 'B♭', 'E♭'];
  const TYPES = [['maj', 'เมเจอร์', 'M'], ['harm', 'ไมเนอร์ฮาร์โมนิก', 'm'], ['mel', 'ไมเนอร์เมโลดิก', 'm'], ['arpM', 'อาร์เปจโจเมเจอร์', 'M'], ['arpm', 'อาร์เปจโจไมเนอร์', 'm'], ['chr', 'โครมาติก', '*']];
  const ARTS = [['slur', 'เชื่อมเสียง'], ['tongue', 'ตัดลิ้น']];
  const Q = { text: '', items: [], marks: {}, cur: -1, called: [], mode: 'once', arts: [], art: '', on: false, pickM: [], pickm: [], types: ['maj'], label: '' };
  function randomFrom(q) {
    Q.text = String(q.l || '').split('|').map((s) => s.trim()).filter(Boolean).slice(0, 60).join('\n') || Q.text;
    Q.arts = String(q.arts || '').split(',').filter((a) => ARTS.some(([k]) => k === a));
    Q.mode = q.mode && /^(once|until)$/.test(q.mode) ? q.mode : 'once'; Q.label = String(q.t || '').slice(0, 120);
  }
  const qItems = () => Q.text.split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 60);
  const comboName = (ty, k) => ({ maj: `${k} เมเจอร์`, harm: `${k} ไมเนอร์ฮาร์โมนิก`, mel: `${k} ไมเนอร์เมโลดิก`, arpM: `อาร์เปจโจ ${k} เมเจอร์`, arpm: `อาร์เปจโจ ${k} ไมเนอร์`, chr: `โครมาติกเริ่มที่ ${k}` }[ty]);
  function buildCombos() {
    const out = [];
    Q.types.forEach((ty) => {
      const T0 = TYPES.find((x) => x[0] === ty); if (!T0) return;
      const keys = T0[2] === 'M' ? Q.pickM : T0[2] === 'm' ? Q.pickm : [...new Set([...Q.pickM, ...Q.pickm])];
      keys.forEach((k) => out.push(comboName(ty, k)));
    });
    return out;
  }
  function qPick() {
    const items = Q.items; if (!items.length) return -1;
    let pool = items.map((_, i) => i);
    if (Q.mode === 'once') pool = pool.filter((i) => !Q.called.includes(i));
    else pool = pool.filter((i) => !(Q.marks[i] && Q.marks[i].last === 1));
    if (!pool.length) return -1;
    if (pool.length > 1) pool = pool.filter((i) => i !== Q.cur);
    const w = pool.map((i) => (!Q.marks[i] ? 2 : Q.marks[i].last === -1 ? 3 : 1));
    let r = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let j = 0; j < pool.length; j++) { r -= w[j]; if (r <= 0) return pool[j]; }
    return pool[pool.length - 1];
  }
  function qNext() {
    Q.cur = qPick();
    if (Q.cur >= 0) { Q.called.push(Q.cur); Q.art = Q.arts.length ? ARTS.find(([k]) => k === Q.arts[Math.floor(Math.random() * Q.arts.length)])[1] : ''; }
    paintTool();
  }
  function qMark(v) {
    if (Q.cur < 0) return;
    const m = (Q.marks[Q.cur] = Q.marks[Q.cur] || { ok: 0, bad: 0, last: 0 });
    if (v === 1) m.ok++; else m.bad++; m.last = v;
    qNext();
  }
  const qStats = () => { const ms = Object.values(Q.marks); return { ok: Object.keys(Q.marks).filter((i) => Q.marks[i].last === 1).length, bad: Object.keys(Q.marks).filter((i) => Q.marks[i].last === -1).length, tries: ms.reduce((a, m) => a + m.ok + m.bad, 0) }; };
  function randomHTML() {
    if (Q.on) {
      const st = qStats(), it = Q.items, done = Q.cur < 0;
      return `<div class="pr-random">
        ${Q.label ? `<p class="pr-what">ซ้อม: <b>${esc(Q.label)}</b></p>` : ''}
        <div class="pr-call ${done ? 'done' : ''}">${done ? `<b>ครบแล้ว</b><span>ผ่าน ${st.ok} · ยังไม่ผ่าน ${st.bad} จาก ${it.length} ข้อ</span>` : `<span class="small muted">ข้อที่ ${Q.called.length}${Q.mode === 'once' ? ' / ' + it.length : ''}</span><b>${esc(it[Q.cur])}</b>${Q.art ? `<span class="pr-art">${esc(Q.art)}</span>` : ''}`}</div>
        ${done ? `<div class="row pr-main"><button class="btn primary" data-pr="q-again">เริ่มรอบใหม่</button>${st.bad ? '<button class="btn" data-pr="q-bad">ซ้อมเฉพาะข้อที่ยังไม่ผ่าน</button>' : ''}<button class="btn ghost" data-pr="q-edit">แก้รายการ</button></div>`
          : `<div class="pr-judge"><button class="btn pr-ok" data-pr="q-ok">✓ ผ่าน</button><button class="btn pr-bad" data-pr="q-no">✗ ยังไม่ผ่าน</button></div>
             <div class="row center-row"><button class="btn ghost pr-sm" data-pr="q-skip">ข้าม</button><button class="btn ghost pr-sm" data-pr="q-edit">หยุดแล้วแก้รายการ</button></div>`}
        <div class="pr-tally">${it.map((s, i) => `<span class="${Q.marks[i] ? (Q.marks[i].last === 1 ? 'yes' : 'no') : ''}">${esc(s)}</span>`).join('')}</div>
      </div>`;
    }
    const chip = (arr, v, k, l) => `<button class="${arr.includes(v) ? 'on' : ''}" data-pr="${k}" data-v="${esc(v)}">${esc(l || v)}</button>`;
    return `<div class="pr-random">
      <label>รายการที่จะสุ่ม (บรรทัดละ 1 ข้อ)<textarea id="prList" rows="6" placeholder="F เมเจอร์&#10;G ไมเนอร์ฮาร์โมนิก&#10;โครมาติกเริ่มที่ E&#10;ท่อน B ของเพลงสอบ">${esc(Q.text)}</textarea></label>
      <details class="pr-builder" ${Q.text ? '' : 'open'}><summary>ตัวช่วยเลือกบันไดเสียง</summary>
        <p class="small muted">เลือกคีย์กับประเภท แล้วกด “เพิ่มเข้ารายการ” ชื่อคีย์เป็นชื่อตามโน้ตของเครื่องที่เป่า</p>
        <p class="small">คีย์เมเจอร์</p><div class="pr-chips">${MAJ.map((k) => chip(Q.pickM, k, 'q-M')).join('')}</div>
        <p class="small">คีย์ไมเนอร์</p><div class="pr-chips">${MIN.map((k) => chip(Q.pickm, k, 'q-m')).join('')}</div>
        <p class="small">ประเภท</p><div class="pr-chips">${TYPES.map(([k, l]) => chip(Q.types, k, 'q-type', l)).join('')}</div>
        <button class="btn pr-sm" data-pr="q-add">เพิ่มเข้ารายการ</button>
      </details>
      <p class="small">ให้เรียกวิธีเป่าด้วย</p><div class="pr-chips">${ARTS.map(([k, l]) => chip(Q.arts, k, 'q-art', l)).join('')}</div>
      <div class="pr-seg"><button class="${Q.mode === 'once' ? 'on' : ''}" data-pr="q-mode" data-v="once">ครบทุกข้อ 1 รอบ</button><button class="${Q.mode === 'until' ? 'on' : ''}" data-pr="q-mode" data-v="until">วนจนผ่านทุกข้อ</button></div>
      <div class="row pr-main"><button class="btn primary pr-go" data-pr="q-start" ${qItems().length ? '' : 'disabled'}>▶ เริ่มสุ่ม (${qItems().length} ข้อ)</button></div>
    </div>`;
  }
  function bindRandom() {
    const t = $('prList'); if (t) t.oninput = () => { Q.text = t.value; const b = document.querySelector('[data-pr="q-start"]'); if (b) { const n = qItems().length; b.disabled = !n; b.textContent = `▶ เริ่มสุ่ม (${n} ข้อ)`; } };
  }

  /* =========================================================
     ลิงก์ของเครื่องมือ (ครูตั้งค่าแล้วส่งให้นักเรียน)
     ========================================================= */
  function toolParams(tool) {
    if (tool === 'metro') return M.mode === 'off' ? { bpm: M.bpm, beats: M.beats, sub: M.sub, quiet: M.quiet, t: M.label }
      : { bpm: M.from, to: M.to, step: M.step, mode: M.mode, need: M.mode === 'pass' ? M.need : '', every: M.mode === 'auto' ? M.every : '', beats: M.beats, sub: M.sub, quiet: M.quiet, t: M.label };
    if (tool === 'tone') return { view: D.view, n: midiName(D.midi).replace('♭', 'b').replace('♯', '#'), a4: D.a4 === 440 ? '' : D.a4, hold: T.hold, inh: T.inh, rest: T.rest, tb: T.bpm, rounds: T.rounds, dyn: T.dyn, t: T.label };
    if (tool === 'rec') return { t: R.label, m: R.model };
    if (tool === 'random') return { l: qItems().join('|'), arts: Q.arts.join(','), mode: Q.mode, t: Q.label };
    return {};
  }
  const toolLink = (tool, p) => `${site()}#/practice/${tool}${Object.keys(p || {}).length ? '?' + qstr(p) : ''}`;

  /* =========================================================
     หน้า ห้องซ้อม
     ========================================================= */
  const TOOLS = [['metro', 'เมโทรนอม'], ['tone', 'เสียงยาว · โดรน'], ['rec', 'อัดเสียง'], ['random', 'สุ่มลำดับ']];
  const TIPS = {
    metro: ['ช้าจนถูก แล้วค่อยเร่ง', 'เลือก “ถูกครบแล้วค่อยเร่ง” ตั้งความเร็วเริ่มที่เล่นถูกแน่ ๆ เล่นท่อนเดิมให้ถูกติดกัน 3 ครั้ง ความเร็วจะเพิ่มเอง งานวิจัยพบว่าสัดส่วนรอบที่เล่นถูกบอกได้ว่าวันรุ่งขึ้นจะยังเล่นได้ไหม มากกว่าจำนวนนาทีที่ซ้อม ถ้าผิดบ่อย ให้ลดความเร็วลงก่อน อย่าฝืนเล่นเร็วทั้งที่ยังผิด', 'ห้องเงียบช่วยฝึกนับในใจ เมโทรนอมดังสลับกับเงียบ ถ้าตอนกลับมาดังยังตรงจังหวะ แปลว่าจังหวะในใจนิ่งแล้ว'],
    tone: ['เสียงยาวคู่กับโดรน', 'เปิดโดรนเป็นโน้ตที่จะเป่า แล้วเป่าตามจนเสียงสองเสียงกลืนกัน ไม่มีเสียงตีเป็นจังหวะวูบวาบ ถ้าได้ยินเสียงตี แปลว่ายังไม่ตรง ลองปรับปากหรือลม แล้วค่อยลองโน้ตที่ห่างออกไปทีละตัว', 'ตั้ง “เบา → ดัง → เบา” เพื่อฝึกคุมลม เสียงต้องไม่เพี้ยนตอนดังขึ้นหรือเบาลง'],
    rec: ['อัด ฟังเทียบ ให้คะแนน', 'ฟังตัวอย่างก่อน 1 รอบ แล้วอัดรอบของตัวเอง ฟังเทียบกัน ให้คะแนนตัวเอง 4 ข้อ แล้วเลือกจุดที่จะแก้รอบหน้าเพียง 1 จุด การอัดเสียงช่วยได้จริงเมื่อฟังเทียบกับตัวอย่างและประเมินตัวเองด้วย ฟังเฉย ๆ อย่างเดียวช่วยไม่มาก', 'ครูกด “อัดตัวอย่างของครู” ในคาบได้ นักเรียนจะมีเสียงตัวอย่างไว้ฟังเทียบตอนซ้อมเอง'],
    random: ['สลับลำดับ ไม่ต้องเรียง', 'การซ้อมแบบสลับลำดับรู้สึกยากกว่าซ้อมเรียงทีละข้อ แต่งานวิจัยกับนักเรียนคลาริเน็ตเริ่มต้นพบว่าวันรุ่งขึ้นจำได้ดีกว่า และเหมือนวันสอบจริงที่กรรมการเรียกแบบไม่บอกล่วงหน้า', 'ข้อที่กด “ยังไม่ผ่าน” จะถูกเรียกบ่อยขึ้น จนกว่าจะผ่าน'],
  };
  let TOOL = 'metro', BACK = null; // BACK = { ps, i } เมื่อเปิดจากใบซ้อม
  function navFor(active) {
    const C = X(), s = window.Store && window.Store.session ? window.Store.session() : null;
    if (s && s.type === 'admin') return C.adminNav(active);
    if (s && s.type === 'student') { const chk = window.Store.checkCode(s.code); if (chk.ok) return C.studentNav(chk.rec); }
    return C.header(`<a href="#/">หน้าแรก</a><a href="#/teachers">สำหรับครู</a><a href="#/practice" class="${active === 'practice' ? 'on' : ''}">ห้องซ้อม</a>`);
  }
  // แถบบอกว่าเครื่องมือไหนยังเล่นอยู่ (เมื่อสลับไปแท็บอื่น)
  function liveBar() {
    const el = $('prLive'); if (!el) return;
    const on = [];
    if (M.on && TOOL !== 'metro') on.push(`<span>เมโทรนอม ♩ = ${M.bpm}</span><button class="link" data-pr="m-toggle">หยุด</button>`);
    if (D.on && TOOL !== 'tone') on.push(`<span>โดรน ${midiName(concertMidi())}</span><button class="link" data-pr="d-toggle">ปิด</button>`);
    if (R.mr && R.mr.state === 'recording' && TOOL !== 'rec') on.push('<span class="pr-recdot"></span><span>กำลังอัดเสียง</span><a href="#/practice/rec">ไปหยุด</a>');
    el.innerHTML = on.length ? `<div class="pr-live">${on.join('<i></i>')}</div>` : '';
  }
  function paintTool() {
    const box = $('prTool'); if (!box) return;
    const html = TOOL === 'metro' ? `<div id="prMetro">${metroHTML()}</div>` : TOOL === 'tone' ? `<div id="prTone">${toneHTML()}</div>` : TOOL === 'rec' ? recHTML() : randomHTML();
    box.innerHTML = html;
    if (TOOL === 'metro') bindMetro(); else if (TOOL === 'tone') bindTone(); else if (TOOL === 'rec') bindRec(); else bindRandom();
    sheetSaveBar(); liveBar();
  }
  function pagePractice() {
    // อ่านจาก hash ทั้งก้อน: ค่าในลิงก์อาจมี / (เช่นลิงก์ YouTube) ซึ่งตัวแยกหน้าของ app.js ตัดทิ้ง
    const full = location.hash.replace(/^#\/?practice\/?/, ''), qi = full.indexOf('?');
    const tool = qi < 0 ? full : full.slice(0, qi), query = qi < 0 ? '' : full.slice(qi + 1);
    if (tool === 'build') return pageBuild(false);
    const q = parseQ(query), hasCfg = Object.keys(q).some((k) => k !== 'ps' && k !== 'i');
    if (TOOLS.some(([k]) => k === tool)) {
      TOOL = tool;
      if (hasCfg) { if (tool === 'metro') metroFrom(q); else if (tool === 'tone') toneFrom(q); else if (tool === 'rec') { R.label = String(q.t || '').slice(0, 80); R.model = /^https?:\/\/\S+$/.test(q.m || '') ? q.m : ''; } else if (tool === 'random') { randomFrom(q); Q.on = false; } }
    }
    BACK = q.ps && /^[a-z0-9]{1,12}$/.test(q.ps) ? { ps: q.ps, i: int(q.i, 0, 0, 7) } : null;
    const C = X(), tip = TIPS[TOOL];
    const sheets = recentSheets();
    C.$app.innerHTML = `${navFor('practice')}
      <main class="pr-page">
        ${BACK ? `<p><a class="back" href="#/ps/${esc(sheetData(BACK.ps) || '')}">← กลับไปที่ใบซ้อม</a></p>` : ''}
        <div class="page-head"><p class="eyebrow">ห้องซ้อม</p><h1>ซ้อมให้ถูกวิธี ทีละขั้น</h1>
          <p class="muted">เมโทรนอม โดรน เครื่องอัดเสียง และตัวสุ่มลำดับ ใช้ได้ทั้งตอนซ้อมเองที่บ้าน และตอนครูสอนในคาบ ไม่ต้องลงแอปเพิ่ม</p></div>
        <nav class="pr-tabs">${TOOLS.map(([k, l]) => `<a href="#/practice/${k}${BACK ? `?ps=${BACK.ps}&i=${BACK.i}` : ''}" class="${TOOL === k ? 'on' : ''}">${l}</a>`).join('')}</nav>
        <div id="prLive"></div>
        <div class="pr-layout">
          <section class="card pr-tool" id="prTool"></section>
          <aside class="pr-side">
            <section class="card pr-tip"><p class="eyebrow">วิธีซ้อมที่ได้ผล</p><h2>${esc(tip[0])}</h2><p>${esc(tip[1])}</p><p class="small muted">${esc(tip[2])}</p></section>
            <div id="prSaveBar"></div>
            <section class="card pr-share"><h2>ครูตั้งค่าให้นักเรียน</h2><p class="small muted">ตั้งค่าเครื่องมือนี้ให้ตรงกับที่อยากให้ซ้อม แล้วคัดลอกลิงก์ส่งใน LINE นักเรียนเปิดแล้วได้ค่าเดียวกันทันที</p>
              <div class="row"><button class="btn pr-sm" data-pr="link">คัดลอกลิงก์การตั้งค่านี้</button><a class="btn pr-sm" href="#/practice/build">เขียนใบซ้อมทั้งสัปดาห์ →</a></div></section>
            ${sheets.length ? `<section class="card"><h2>ใบซ้อมในเครื่องนี้</h2>${sheets.map((s) => `<a class="pr-sheetlink" href="#/ps/${esc(s.d)}"><b>${esc(s.t)}</b><span class="small muted">${esc(s.by || '')} · ซ้อมแล้ว ${s.days} วัน</span></a>`).join('')}</section>` : ''}
          </aside>
        </div>
      </main>${C.footer()}`;
    paintTool();
  }
  // ปุ่มบันทึกผลลงใบซ้อม (เมื่อเปิดเครื่องมือจากใบซ้อม)
  function sheetSaveBar() {
    const el = $('prSaveBar'); if (!el) return;
    if (!BACK || !sheetData(BACK.ps)) { el.innerHTML = ''; return; }
    let txt = '';
    if (TOOL === 'metro') txt = M.tries ? `ซ้อมที่ ♩ = ${M.bpm} · เล่นถูก ${M.ok}/${M.tries} ครั้ง${M.reached ? ' · ถึงเป้าแล้ว' : ''}` : `ซ้อมที่ ♩ = ${M.bpm}`;
    else if (TOOL === 'tone') txt = T.done ? `เป่าเสียงยาวครบ ${T.done} ชุด (${T.rounds} รอบ × ${T.hold} จังหวะ)` : 'เป่าเสียงยาวกับโดรน';
    else if (TOOL === 'rec') { const mine = R.takes.filter((t) => t.who === 'me'); txt = mine.length ? `อัดเสียง ${mine.length} รอบ${mine[0].next ? ' · จะแก้: ' + mine[0].next : ''}` : ''; }
    else if (TOOL === 'random') { const st = qStats(); txt = st.tries ? `สุ่มซ้อม ผ่าน ${st.ok} ยังไม่ผ่าน ${st.bad} จาก ${Q.items.length || qItems().length} ข้อ` : ''; }
    el.innerHTML = txt ? `<section class="card pr-savebar"><p class="small muted">บันทึกผลวันนี้ลงใบซ้อม ข้อ ${BACK.i + 1}</p><p><b>${esc(txt)}</b></p>
      <div class="row"><button class="btn primary pr-sm" data-pr="save-pass" data-txt="${esc(txt)}">บันทึก: ผ่านเกณฑ์แล้ว</button><button class="btn pr-sm" data-pr="save-done" data-txt="${esc(txt)}">บันทึก: ซ้อมแล้ว ยังไม่ผ่าน</button></div></section>` : '';
  }

  /* =========================================================
     ใบซ้อม: ข้อมูลอยู่ในลิงก์
     { v, t ชื่อ, by ครู, to นักเรียน, d วันเป้าหมาย, due นัดครั้งหน้า, good ทำได้ดี, fix ต้องแก้,
       it: [{ w ซ้อมอะไร, g เกณฑ์ผ่าน, s วิธีซ้อม, tool เครื่องมือ+ค่า, m ลิงก์ตัวอย่าง, c ชุดฝึกในเว็บ "คอร์ส/ชุด" }] }
     ========================================================= */
  const STRATS = {
    ladder: ['ช้าจนถูก แล้วค่อยเร่ง', 'เริ่มที่ความเร็วที่เล่นถูกแน่ ๆ ถูกติดกันครบตามที่ครูตั้งแล้วค่อยเพิ่มความเร็ว ผิดสองครั้งติดให้ลดลงก่อน', 'metro'],
    chunk: ['แบ่งท่อนสั้น', 'ซ้อมทีละ 1–2 ห้อง เริ่มจากห้องที่ยากที่สุด ได้แล้วค่อยต่อกับห้องข้างหน้าทีละห้อง', ''],
    fix: ['แก้เฉพาะจุดผิด', 'เจอจุดผิดให้หยุด เล่นเฉพาะจุดนั้นช้า ๆ ให้ถูก 5 ครั้งติดกัน แล้วค่อยเล่นต่อจากก่อนหน้า 1 ห้อง อย่าเล่นรวดเดียวจบทั้งที่ยังผิดที่เดิม', ''],
    random: ['สลับลำดับ', 'สุ่มลำดับข้อที่ซ้อม ไม่ซ้อมเรียงจากง่ายไปยาก ข้อที่ยังไม่ผ่านจะกลับมาบ่อยขึ้น', 'random'],
    record: ['อัด ฟังเทียบ ให้คะแนน', 'ฟังตัวอย่าง อัดรอบของตัวเอง ฟังเทียบ ให้คะแนนตัวเอง แล้วเลือกจุดที่จะแก้รอบหน้า 1 จุด', 'rec'],
    long: ['เสียงยาวกับโดรน', 'เป่ายาวตามจังหวะคู่กับโดรน ฟังว่าเสียงกลืนกันไม่มีเสียงตี คุมให้เสียงนิ่งตลอด', 'tone'],
    mental: ['ซ้อมในใจก่อนเป่า', 'อ่านโน้ตในใจ ทำนิ้วโดยไม่เป่า นึกเสียงให้ชัด แล้วค่อยเป่าจริง ใช้คู่กับการเป่าจริงเสมอ', ''],
    listen: ['ฟังตัวอย่าง', 'ฟังเพลงตัวอย่างที่ครูให้ จดว่าชอบตรงไหน ดัง-เบาตรงไหน แล้วลองเลียนแบบ', ''],
    theory: ['ทำชุดฝึกในเว็บ', 'ทำชุดฝึกที่ครูเลือกในห้องเรียนของ Clarinerd ให้ได้ตามเกณฑ์', ''],
  };
  const SHEET_KEY = 'cn_ps_store';
  const store = () => LS.get(SHEET_KEY, {});
  const sheetData = (id) => (store()[id] || {}).d || '';
  function b64u(u8) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64u(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const bin = atob(s), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return u8; }
  async function pack(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj)), plain = 'u' + b64u(bytes);
    if (plain.length <= 3200 || !window.CompressionStream) return plain; // ลิงก์สั้นพอ ใช้แบบไม่บีบ (เปิดได้ทุกเครื่อง)
    try { const out = await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer(); return 'z' + b64u(new Uint8Array(out)); }
    catch (e) { return plain; }
  }
  async function unpack(s) {
    const kind = s[0]; let bytes = unb64u(s.slice(1));
    if (kind === 'z') {
      if (!window.DecompressionStream) throw new Error('old');
      bytes = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    } else if (kind !== 'u') throw new Error('bad');
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  function cleanSheet(o) {
    const s = (v, n) => String(v ?? '').slice(0, n);
    const out = { v: 1, t: s(o.t, 80) || 'ใบซ้อม', by: s(o.by, 40), to: s(o.to, 40), d: int(o.d, 5, 1, 7), due: /^\d{4}-\d{2}-\d{2}$/.test(o.due || '') ? o.due : '', good: s(o.good, 300), fix: s(o.fix, 300), it: [] };
    (Array.isArray(o.it) ? o.it : []).slice(0, 8).forEach((x) => {
      if (!x || !String(x.w || '').trim()) return;
      // เครื่องมือ: ชื่อที่รู้จัก + ค่าที่เข้ารหัสใหม่เสมอ (กันข้อความแปลกปลอมจากลิงก์)
      const [tn, tq] = String(x.tool || '').split('?'), tool = /^(metro|tone|rec|random)$/.test(tn) ? (tq ? tn + '?' + qstr(parseQ(tq)).slice(0, 900) : tn) : '';
      out.it.push({ w: s(x.w, 100), g: s(x.g, 160), s: STRATS[x.s] ? x.s : '', tool, m: /^https?:\/\/\S+$/.test(x.m || '') ? s(x.m, 300) : '', c: /^[\w-]+\/[\w-]+$/.test(x.c || '') ? x.c : '' });
    });
    return out;
  }
  const okData = (d) => /^[uz][A-Za-z0-9_-]{8,}$/.test(String(d || ''));
  function recentSheets() {
    const st = store();
    return Object.keys(st).map((id) => ({ id, ...st[id] })).filter((x) => x.d && x.t)
      .map((x) => ({ ...x, days: Object.keys(x.log || {}).filter((k) => Object.values(x.log[k].it || {}).some((v) => v && v.r)).length }))
      .sort((a, b) => (b.seen || 0) - (a.seen || 0)).slice(0, 5);
  }
  function saveLog(id, idx, r, txt) {
    const st = store(), rec = st[id]; if (!rec) return false;
    const day = dayKey(); rec.log = rec.log || {}; const L = (rec.log[day] = rec.log[day] || { it: {}, note: '' });
    L.it[idx] = { r, x: String(txt || '').slice(0, 160) };
    return LS.set(SHEET_KEY, st);
  }
  function sheetDays(rec) { // วันที่ซ้อม (มีอย่างน้อย 1 ข้อที่ติ๊ก)
    const log = rec.log || {};
    return Object.keys(log).filter((k) => Object.values(log[k].it || {}).some((v) => v && v.r)).sort();
  }
  function sheetSummary(S, rec) {
    const log = rec.log || {}, days = sheetDays(rec), start = rec.start || dayKey(), end = addDays(start, 6);
    const lines = [`📋 ${S.t}${S.by ? ` (${S.by})` : ''}`, `${S.to ? '👤 ' + S.to + ' · ' : ''}ซ้อมแล้ว ${days.length} จาก ${S.d} วัน (${thDay(start, false)} – ${thDay(end, false)})`];
    S.it.forEach((it, i) => {
      const hits = Object.keys(log).sort().map((k) => (log[k].it || {})[i]).filter((v) => v && v.r);
      const passed = hits.some((v) => v.r === 2), last = hits.length ? hits[hits.length - 1] : null;
      lines.push(`${i + 1}) ${it.w} — ${passed ? 'ผ่านเกณฑ์แล้ว ✓' : hits.length ? `ซ้อม ${hits.length} วัน ยังไม่ผ่าน` : 'ยังไม่ได้ซ้อม'}${last && last.x ? ` (${last.x})` : ''}`);
    });
    const notes = Object.keys(log).sort().map((k) => (log[k].note ? `${thDay(k, false)}: ${log[k].note}` : '')).filter(Boolean);
    if (notes.length) lines.push('อยากบอกครู: ' + notes.slice(-3).join(' / '));
    return lines.join('\n');
  }
  async function pageSheet(data) {
    const C = X();
    C.$app.innerHTML = `${navFor('')}<main class="narrow pr-page"><div class="loading"><span></span>กำลังเปิดใบซ้อม…</div></main>`;
    let S;
    try { if (!okData(data)) throw new Error('bad'); S = cleanSheet(await unpack(String(data))); }
    catch (e) {
      C.$app.innerHTML = `${navFor('')}<main class="narrow pr-page"><section class="card"><h2>เปิดใบซ้อมนี้ไม่ได้</h2><p class="muted">${e.message === 'old' ? 'เบราว์เซอร์ในเครื่องนี้เก่าเกินไปสำหรับลิงก์แบบย่อ ลองอัปเดตระบบ หรือเปิดด้วย Chrome' : 'ลิงก์อาจถูกตัดไม่ครบตอนคัดลอก ขอให้ครูส่งลิงก์ใหม่อีกครั้ง'}</p><a class="btn primary" href="#/practice">ไปที่ห้องซ้อม</a></section></main>${C.footer()}`;
      return;
    }
    const id = hash32(data), st = store();
    const rec = (st[id] = st[id] || { start: dayKey(), log: {} });
    Object.assign(rec, { d: data, t: S.t, by: S.by, seen: Date.now() });
    // เก็บได้สูงสุด 12 ใบ ลบใบที่ไม่ได้เปิดนานที่สุด
    const ids = Object.keys(st); if (ids.length > 12) ids.sort((a, b) => (st[a].seen || 0) - (st[b].seen || 0)).slice(0, ids.length - 12).forEach((k) => delete st[k]);
    LS.set(SHEET_KEY, st);
    paintSheet(S, id);
  }
  function paintSheet(S, id) {
    const C = X(), rec = store()[id] || { start: dayKey(), log: {} }, today = dayKey();
    const L = (rec.log || {})[today] || { it: {}, note: '' }, days = sheetDays(rec);
    const week = Array.from({ length: 7 }, (_, i) => addDays(rec.start, i));
    const s = window.Store && window.Store.session ? window.Store.session() : null, student = s && s.type === 'student';
    const itemHTML = (it, i) => {
      const st = STRATS[it.s], v = L.it[i] || {}, [tool, tq] = (it.tool || '').split('?');
      const toolHref = esc(tool ? `#/practice/${tool}?${tq ? tq + '&' : ''}ps=${id}&i=${i}` : st && st[2] ? `#/practice/${st[2]}?ps=${id}&i=${i}` : '');
      const passedBefore = Object.keys(rec.log || {}).some((k) => k !== today && ((rec.log[k].it || {})[i] || {}).r === 2);
      return `<section class="card ps-item">
        <div class="ps-n">${i + 1}</div>
        <div class="ps-body"><h2>${esc(it.w)}</h2>
          ${it.g ? `<p><span class="tag">ผ่านเมื่อ</span> ${esc(it.g)}</p>` : ''}
          ${st ? `<details class="ps-how"><summary>วิธีซ้อม: <b>${esc(st[0])}</b></summary><p class="small">${esc(st[1])}</p></details>` : ''}
          <div class="row">${toolHref ? `<a class="btn pr-sm" href="${toolHref}">เปิด${tool === 'metro' || (!tool && st[2] === 'metro') ? 'เมโทรนอม' : tool === 'tone' || (!tool && st[2] === 'tone') ? 'โดรน' : tool === 'rec' || (!tool && st[2] === 'rec') ? 'เครื่องอัดเสียง' : 'ตัวสุ่มลำดับ'} →</a>` : ''}
            ${it.m ? `<a class="btn pr-sm" href="${esc(it.m)}" target="_blank" rel="noopener">▶ ตัวอย่างของครู</a>` : ''}
            ${it.c ? `<a class="btn pr-sm" href="#/course/${esc(it.c.split('/')[0])}">${student ? 'ไปที่ชุดฝึก →' : 'ชุดฝึกใน Clarinerd (ต้องเข้าระบบนักเรียน)'}</a>` : ''}</div>
          <div class="ps-today"><span class="small muted">วันนี้</span>
            <div class="pr-seg">${[[0, 'ยังไม่ซ้อม'], [1, 'ซ้อมแล้ว'], [2, 'ผ่านเกณฑ์']].map(([r, l]) => `<button class="${(v.r || 0) === r ? 'on' : ''}" data-pr="ps-mark" data-i="${i}" data-r="${r}">${l}</button>`).join('')}</div>
            ${v.x ? `<p class="small muted">${esc(v.x)}</p>` : ''}${passedBefore && !v.r ? '<p class="small" style="color:var(--good)">เคยผ่านเกณฑ์แล้ว ทวนให้คล่องต่อ</p>' : ''}</div>
        </div></section>`;
    };
    C.$app.innerHTML = `${navFor('')}
      <main class="narrow pr-page ps">
        <div class="page-head"><p class="eyebrow">ใบซ้อม${S.by ? ' จาก ' + esc(S.by) : ''}</p><h1>${esc(S.t)}</h1>
          <p class="muted">${S.to ? esc(S.to) + ' · ' : ''}เป้าหมาย ${S.d} วันในสัปดาห์นี้${S.due ? ` · เจอครูครั้งหน้า ${thDay(S.due)}` : ''}</p></div>
        <section class="card ps-week"><div class="ps-days">${week.map((k) => `<span class="${days.includes(k) ? 'on' : ''} ${k === today ? 'today' : ''}"><i>${new Date(k + 'T12:00:00').toLocaleDateString('th-TH', { weekday: 'narrow' })}</i>${new Date(k + 'T12:00:00').getDate()}</span>`).join('')}</div>
          <p class="small center">ซ้อมแล้ว <b>${days.length}</b> จาก ${S.d} วัน${days.length >= S.d ? ' · ครบเป้าแล้ว เก่งมาก' : ''}</p></section>
        ${S.good || S.fix ? `<section class="card ps-note">${S.good ? `<p><b>วันนี้ทำได้ดี</b> ${esc(S.good)}</p>` : ''}${S.fix ? `<p><b>สัปดาห์นี้แก้</b> ${esc(S.fix)}</p>` : ''}</section>` : ''}
        ${S.it.map(itemHTML).join('')}
        <section class="card"><label>วันนี้ติดตรงไหน หรืออยากบอกครู<textarea id="psNote" rows="2" maxlength="200" placeholder="เช่น ห้อง 5 นิ้วข้ามรอยต่อเสียงไม่ทัน">${esc(L.note || '')}</textarea></label>
          <p class="small muted">ผลที่ติ๊กเก็บไว้ในเครื่องนี้ ครูจะเห็นเมื่อกดส่งสรุป</p>
          <div class="row"><button class="btn primary" data-pr="ps-send">ส่งสรุปให้ครูทาง LINE</button><button class="btn" data-pr="ps-copy">คัดลอกสรุป</button></div></section>
        <details class="card ps-parent"><summary><b>สำหรับผู้ปกครอง: ช่วยลูกซ้อมอย่างไร</b></summary>
          <ul class="small"><li>ตั้งเวลาซ้อมประจำวันให้ลูก เช่น หลังทำการบ้าน ไม่ต้องนั่งจับเวลา</li><li>ขอให้ลูกเล่นท่อนที่ครูให้ซ้อมให้ฟังสักครั้ง แล้วถามว่าวันนี้แก้ตรงไหนได้แล้ว</li><li>ชมวิธีซ้อมและความพยายาม เช่น “ซ้อมช้า ๆ จนถูกเลยนะ” มากกว่าชมว่าเก่ง</li><li>ถ้าลูกติดหรือท้อ ส่งข้อความบอกครู ครูจะปรับใบซ้อมให้</li></ul></details>
        <p class="center small"><a href="#/practice">ไปที่ห้องซ้อม</a></p>
      </main>${C.footer()}`;
    const n = $('psNote');
    if (n) n.onchange = () => { const st = store(), r = st[id]; if (!r) return; r.log = r.log || {}; (r.log[today] = r.log[today] || { it: {}, note: '' }).note = n.value.slice(0, 200); LS.set(SHEET_KEY, st); };
    pageSheet.cur = { S, id };
  }

  /* =========================================================
     ตัวสร้างใบซ้อม (ครู)
     ========================================================= */
  const PRESETS = [
    ['long', 'เสียงยาว', { w: 'เสียงยาวกับโดรน', g: 'เป่ายาว 8 จังหวะ เสียงนิ่ง ไม่มีเสียงตีกับโดรน 5 รอบ', s: 'long', tool: 'tone?view=bb&n=G4&hold=8&rounds=5' }],
    ['scale', 'บันไดเสียง', { w: 'บันไดเสียง F เมเจอร์', g: 'ถูก 3 ครั้งติดกันที่ ♩ = 80', s: 'ladder', tool: 'metro?bpm=60&to=80&step=4&mode=pass&need=3&sub=2' }],
    ['piece', 'ท่อนเพลง', { w: 'เพลงสอบ ห้อง 1–8', g: 'เล่นถูก 3 ครั้งติดกันที่ ♩ = 72', s: 'chunk', tool: 'metro?bpm=56&to=72&step=4&mode=pass&need=3' }],
    ['fix', 'แก้จุดผิด', { w: 'ห้อง 5–6 (ข้ามรอยต่อเสียง)', g: 'ถูก 5 ครั้งติดกันแบบช้า', s: 'fix', tool: '' }],
    ['rec', 'อัดเสียง', { w: 'อัดเพลงสอบ 1 รอบ', g: 'อัดแล้วให้คะแนนตัวเอง เลือกจุดที่จะแก้ 1 จุด', s: 'record', tool: 'rec' }],
    ['random', 'สุ่มบันไดเสียง', { w: 'สุ่มบันไดเสียงทั้งหมด', g: 'ผ่านทุกข้อในรอบเดียว', s: 'random', tool: 'random?l=F เมเจอร์|G เมเจอร์|C เมเจอร์|D ไมเนอร์ฮาร์โมนิก&arts=slur,tongue' }],
    ['listen', 'ฟังเพลง', { w: 'ฟังเพลงตัวอย่าง', g: 'จดว่าชอบตรงไหน 1 ข้อ', s: 'listen', tool: '' }],
    ['theory', 'ชุดฝึกทฤษฎี', { w: 'ชุดฝึกทฤษฎีในเว็บ', g: 'ได้ 80% ขึ้นไป', s: 'theory', tool: '' }],
  ];
  const DRAFT_KEY = 'cn_ps_draft', TPL_KEY = 'cn_ps_tpl';
  let B = null; // ข้อมูลในฟอร์ม
  const blankSheet = () => ({ t: 'ใบซ้อมสัปดาห์นี้', by: LS.get('cn_ps_by', ''), to: '', d: 5, due: addDays(dayKey(), 7), good: '', fix: '', it: [] });
  function pageBuild(inAdmin) {
    if (inAdmin && !X().requireAdmin()) return;
    if (!B) B = LS.get(DRAFT_KEY, null) || blankSheet();
    const C = X(), tpls = LS.get(TPL_KEY, []);
    C.$app.innerHTML = `${inAdmin ? C.adminNav('practice') : navFor('practice')}
      <main class="pr-page">
        <div class="page-head"><p class="eyebrow">ใบซ้อม</p><h1>เขียนใบซ้อมให้นักเรียน</h1>
          <p class="muted">แต่ละข้อบอก 3 อย่าง: ซ้อมอะไร ผ่านเมื่อไร และซ้อมวิธีไหน ไม่ต้องกำหนดนาที ได้ลิงก์เดียวส่งใน LINE นักเรียนติ๊กผลทุกวันแล้วส่งสรุปกลับมาให้ครู</p></div>
        <div class="pr-layout">
          <section class="card" id="psForm">${buildFormHTML()}</section>
          <aside class="pr-side">
            <section class="card"><h2>ส่งให้นักเรียน</h2><p class="small muted">กดสร้างลิงก์ แล้วส่งใน LINE ของนักเรียนหรือผู้ปกครอง</p>
              <div class="row"><button class="btn primary" data-pr="b-make">สร้างลิงก์ใบซ้อม</button></div><div id="psOut"></div></section>
            <section class="card"><h2>แม่แบบของฉัน</h2><p class="small muted">เก็บใบที่ใช้บ่อยไว้ในเครื่องนี้ แล้วเปิดมาแก้ชื่อนักเรียนส่งต่อได้</p>
              <div class="row"><button class="btn pr-sm" data-pr="b-savetpl">เก็บใบนี้เป็นแม่แบบ</button><button class="btn ghost pr-sm" data-pr="b-new">เริ่มใบใหม่</button></div>
              ${tpls.length ? tpls.map((t, i) => `<div class="pr-tpl"><button class="link" data-pr="b-tpl" data-i="${i}">${esc(t.t)}${t.to ? ' · ' + esc(t.to) : ''}</button><span class="small muted">${t.it.length} ข้อ</span><button class="link danger" data-pr="b-deltpl" data-i="${i}">ลบ</button></div>`).join('') : '<p class="small muted">ยังไม่มีแม่แบบ</p>'}</section>
            <section class="card pr-tip"><p class="eyebrow">ทำไมเขียนแบบนี้</p><p class="small">นักเรียนส่วนใหญ่ซ้อมด้วยการเล่นรวดเดียวจบ เพราะไม่รู้ว่าซ้อมแบบอื่นได้ งานวิจัยพบว่านักเรียนจะใช้วิธีซ้อมที่ครูย้ำเท่านั้น การบอกวิธีซ้อมและเกณฑ์ผ่านไว้ในใบซ้อมทุกข้อจึงช่วยมากกว่าการให้จดเวลาซ้อม ซึ่งทำให้เด็กเบื่อและไม่ได้บอกว่าซ้อมดีแค่ไหน</p></section>
          </aside>
        </div>
      </main>${C.footer()}`;
    bindBuild();
  }
  function buildFormHTML() {
    const strat = (v) => `<option value="">— ไม่ระบุ —</option>${Object.keys(STRATS).map((k) => `<option value="${k}" ${k === v ? 'selected' : ''}>${STRATS[k][0]}</option>`).join('')}`;
    const courses = (window.COURSES || []).filter((c) => !c.comingSoon && c.units);
    const setOpts = (v) => `<option value="">— เลือกชุดฝึก —</option>${courses.map((c) => `<optgroup label="${esc(c.short || c.title)}">${c.units.flatMap((u) => u.sets).map((st) => `<option value="${c.id}/${st.id}" ${v === c.id + '/' + st.id ? 'selected' : ''}>${esc(st.title)}</option>`).join('')}</optgroup>`).join('')}`;
    return `<div class="form-grid">
        <label>ชื่อใบซ้อม<input data-b="t" maxlength="80" value="${esc(B.t)}"></label>
        <label>ชื่อนักเรียน<input data-b="to" maxlength="40" placeholder="เช่น น้องมิว" value="${esc(B.to)}"></label>
        <label>ชื่อครู<input data-b="by" maxlength="40" placeholder="เช่น ครูดรีม" value="${esc(B.by)}"></label>
        <label>เจอครูครั้งหน้า<input data-b="due" type="date" value="${esc(B.due)}"></label>
        <label>เป้าหมายจำนวนวันที่ซ้อม<select data-b="d">${[3, 4, 5, 6, 7].map((n) => `<option ${n === B.d ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      </div>
      <div class="form-grid" style="margin-top:12px"><label>วันนี้ทำได้ดี<textarea data-b="good" rows="2" maxlength="300" placeholder="เช่น เสียงยาวนิ่งขึ้นมาก">${esc(B.good)}</textarea></label>
        <label>สัปดาห์นี้ให้แก้<textarea data-b="fix" rows="2" maxlength="300" placeholder="เช่น ลิ้นช้ากว่าจังหวะในห้อง 5–6">${esc(B.fix)}</textarea></label></div>
      <h3>รายการซ้อม (สูงสุด 8 ข้อ)</h3>
      ${B.it.map((it, i) => `<div class="ps-edit" data-i="${i}">
          <div class="row between"><b>ข้อ ${i + 1}</b><span><button class="link" data-pr="b-up" data-i="${i}" ${i ? '' : 'disabled'}>↑</button> <button class="link danger" data-pr="b-del" data-i="${i}">ลบ</button></span></div>
          <div class="form-grid">
            <label>ซ้อมอะไร<input data-bi="w" maxlength="100" value="${esc(it.w)}"></label>
            <label>ผ่านเมื่อ (เกณฑ์ที่วัดได้)<input data-bi="g" maxlength="160" value="${esc(it.g)}"></label>
            <label>วิธีซ้อม<select data-bi="s">${strat(it.s)}</select></label>
            <label>ลิงก์ตัวอย่างของครู (ถ้ามี)<input data-bi="m" type="url" maxlength="300" placeholder="https://youtu.be/…" value="${esc(it.m)}"></label>
            ${it.s === 'theory' ? `<label>ชุดฝึกใน Clarinerd<select data-bi="c">${setOpts(it.c)}</select></label>` : ''}
          </div>
          ${toolEditHTML(it, i)}
        </div>`).join('') || '<p class="small muted">ยังไม่มีรายการ เลือกจากปุ่มด้านล่างเพื่อเริ่มจากตัวอย่าง แล้วแก้ข้อความให้ตรงกับนักเรียน</p>'}
      ${B.it.length < 8 ? `<div class="pr-chips">${PRESETS.map(([k, l]) => `<button data-pr="b-add" data-k="${k}">+ ${l}</button>`).join('')}</div>` : ''}`;
  }
  function toolEditHTML(it, i) {
    const [tool, tq] = (it.tool || '').split('?'), q = parseQ(tq);
    if (tool === 'metro') return `<div class="ps-tool"><span class="small muted">เมโทรนอม:</span>
      <label>เริ่ม ♩<input type="number" data-bt="bpm" min="30" max="240" value="${int(q.bpm, 60, 30, 240)}"></label>
      <label>เป้า ♩<input type="number" data-bt="to" min="30" max="240" value="${int(q.to, q.bpm || 80, 30, 240)}"></label>
      <label>เพิ่มทีละ<input type="number" data-bt="step" min="1" max="20" value="${int(q.step, 4, 1, 20)}"></label>
      <label>ถูกติดกัน<input type="number" data-bt="need" min="1" max="10" value="${int(q.need, 3, 1, 10)}"></label></div>`;
    if (tool === 'tone') return `<div class="ps-tool"><span class="small muted">โดรน:</span>
      <label>โน้ต (ตามเครื่อง B♭)<input data-bt="n" maxlength="4" value="${esc(q.n || 'G4')}" placeholder="G4"></label>
      <label>เป่ายาว (จังหวะ)<input type="number" data-bt="hold" min="2" max="40" value="${int(q.hold, 8, 2, 40)}"></label>
      <label>จำนวนรอบ<input type="number" data-bt="rounds" min="1" max="20" value="${int(q.rounds, 5, 1, 20)}"></label></div>`;
    if (tool === 'random') return `<div class="ps-tool"><label>รายการที่จะสุ่ม (คั่นด้วย , )<input data-bt="l" maxlength="600" value="${esc(String(q.l || '').split('|').join(', '))}"></label></div>`;
    return '';
  }
  function bindBuild() {
    const save = () => { LS.set(DRAFT_KEY, B); };
    document.querySelectorAll('#psForm [data-b]').forEach((el) => { el.oninput = el.onchange = () => { const k = el.dataset.b; B[k] = k === 'd' ? int(el.value, 5, 1, 7) : el.value; if (k === 'by') LS.set('cn_ps_by', el.value); save(); }; });
    document.querySelectorAll('#psForm .ps-edit').forEach((box) => {
      const i = +box.dataset.i, it = B.it[i];
      box.querySelectorAll('[data-bi]').forEach((el) => { el.oninput = el.onchange = () => { it[el.dataset.bi] = el.value; save(); if (el.dataset.bi === 's' && el.type !== 'text') { autoTool(it); repaintForm(); } }; });
      box.querySelectorAll('[data-bt]').forEach((el) => { el.oninput = el.onchange = () => {
        const [tool, tq] = (it.tool || '').split('?'), q = parseQ(tq);
        q[el.dataset.bt] = el.dataset.bt === 'l' ? el.value.split(',').map((s) => s.trim()).filter(Boolean).join('|') : el.value;
        if (tool === 'metro') q.mode = 'pass';
        it.tool = tool + '?' + qstr(q); save();
      }; });
    });
  }
  function autoTool(it) { // เปลี่ยนวิธีซ้อมแล้วให้เครื่องมือตรงกัน
    const want = (STRATS[it.s] || [])[2] || '', cur = (it.tool || '').split('?')[0];
    if (want === cur) return;
    const p = PRESETS.find((x) => x[2].s === it.s);
    it.tool = want ? (p && p[2].tool.startsWith(want) ? p[2].tool : want) : (it.s === 'chunk' ? 'metro?bpm=56&to=72&step=4&mode=pass&need=3' : '');
  }
  function repaintForm() { const f = $('psForm'); if (f) { f.innerHTML = buildFormHTML(); bindBuild(); } }
  async function makeLink(btn) {
    const S = cleanSheet(B);
    const out = $('psOut');
    if (!S.it.length) { if (out) out.innerHTML = '<p class="error">เพิ่มรายการซ้อมอย่างน้อย 1 ข้อก่อน</p>'; return; }
    const data = await pack(S), url = `${site()}#/ps/${data}`;
    const msg = `${S.to ? S.to + ' ' : ''}ใบซ้อมสัปดาห์นี้${S.by ? 'จาก' + S.by : ''} ซ้อมตามทีละข้อ ติ๊กผลทุกวันที่ซ้อม แล้วก่อนเจอกันครั้งหน้ากดส่งสรุปกลับมาให้ครูด้วยนะ\n${url}`;
    if (out) out.innerHTML = `<p class="small muted">ลิงก์ยาว ${url.length} ตัวอักษร ${url.length > 4500 ? '<b style="color:var(--mid)">ยาวเกินกว่าที่ LINE รับได้ในข้อความเดียว ลองย่อข้อความในแต่ละข้อ</b>' : ''}</p>
      <div class="row"><a class="btn primary pr-sm" href="${lineShare(msg)}" target="_blank" rel="noopener">ส่งทาง LINE</a><button class="btn pr-sm" data-pr="b-copy">คัดลอกข้อความ</button><a class="btn ghost pr-sm" href="#/ps/${data}">ดูแบบนักเรียน</a></div>`;
    makeLink.msg = msg;
  }

  /* =========================================================
     ปุ่มทั้งหมดของไฟล์นี้ (จับในจังหวะ capture ก่อนตัวจัดการคลิกของ app.js)
     ========================================================= */
  document.addEventListener('click', async (e) => {
    const t = e.target.closest('[data-pr]'); if (!t) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const a = t.dataset.pr, v = t.dataset.v;
    switch (a) {
      // เมโทรนอม
      case 'm-toggle': mPaint.why = a; M.on ? mStop() : mStart(); mPaint.why = ''; return liveBar();
      case 'm-up': case 'm-down': M.bpm = clamp(M.bpm + (a === 'm-up' ? 1 : -1) * (e.shiftKey ? 10 : 1), 30, 240); return mPaint();
      case 'm-tap': return mTap();
      case 'm-mode': M.mode = v; if (v !== 'off') { M.from = Math.min(M.bpm, M.from); M.bpm = M.from; M.streak = 0; M.ok = 0; M.tries = 0; M.reached = false; M.msg = ''; } mPaint.why = a; mPaint(); mPaint.why = ''; return;
      case 'm-ok': case 'm-bad': mPaint.why = a; mPass(a === 'm-ok'); mPaint.why = ''; return;
      // โดรน + เสียงยาว
      case 'd-view': { const cm = concertMidi(); D.view = v; D.midi = cm + VIEWS[v].tr; if (D.on) dStart(); return paintTool(); }
      case 'd-pc': D.midi = (Math.floor(D.midi / 12)) * 12 + int(v, 0, 0, 11); if (D.on) dStart(); return paintTool();
      case 'd-oct': D.midi = (int(v, 4, 2, 7) + 1) * 12 + (D.midi % 12); if (D.on) dStart(); return paintTool();
      case 'd-toggle': D.on ? dStop() : dStart(); return paintTool();
      case 't-toggle': T.on ? tStop(false) : tStart(); return;
      // อัดเสียง
      case 'r-start': return rStart();
      case 'r-stop': return rStop();
      case 'r-who': R.who = v; return paintTool();
      case 'r-rate': case 'r-share': case 'r-del': {
        const box = t.closest('.pr-take'), tk = box && R.takes.find((x) => String(x.id) === box.dataset.id); if (!tk) return;
        if (a === 'r-rate') { const k = t.dataset.k; tk.rate[k] = tk.rate[k] === 1 ? -1 : tk.rate[k] === -1 ? 0 : 1; return paintTool(); }
        if (a === 'r-share') return shareTake(tk, t);
        URL.revokeObjectURL(tk.url); R.takes = R.takes.filter((x) => x !== tk); return paintTool();
      }
      // สุ่มลำดับ
      case 'q-M': case 'q-m': case 'q-type': case 'q-art': {
        const arr = a === 'q-M' ? Q.pickM : a === 'q-m' ? Q.pickm : a === 'q-type' ? Q.types : Q.arts;
        const i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else arr.push(v);
        const keep = $('prList') ? $('prList').value : Q.text; Q.text = keep; return paintTool();
      }
      case 'q-add': { const add = buildCombos(); if (!add.length) return alert('เลือกคีย์และประเภทก่อน'); const cur = qItems(); Q.text = [...cur, ...add.filter((x) => !cur.includes(x))].slice(0, 60).join('\n'); Q.pickM = []; Q.pickm = []; return paintTool(); }
      case 'q-mode': Q.mode = v; Q.text = $('prList') ? $('prList').value : Q.text; return paintTool();
      case 'q-start': Q.text = $('prList') ? $('prList').value : Q.text; Q.items = qItems(); if (!Q.items.length) return; Q.marks = {}; Q.called = []; Q.cur = -1; Q.on = true; return qNext();
      case 'q-ok': return qMark(1);
      case 'q-no': return qMark(-1);
      case 'q-skip': Q.called.pop(); return qNext();
      case 'q-again': Q.marks = {}; Q.called = []; Q.cur = -1; return qNext();
      case 'q-bad': { const bad = Q.items.filter((_, i) => Q.marks[i] && Q.marks[i].last === -1); Q.items = bad; Q.marks = {}; Q.called = []; Q.cur = -1; return qNext(); }
      case 'q-edit': Q.on = false; return paintTool();
      // ลิงก์ + บันทึกผลลงใบซ้อม
      case 'link': return copy(t, toolLink(TOOL, toolParams(TOOL)));
      case 'save-pass': case 'save-done': {
        if (!BACK) return;
        if (!saveLog(BACK.ps, BACK.i, a === 'save-pass' ? 2 : 1, t.dataset.txt)) return alert('บันทึกในเครื่องนี้ไม่ได้');
        const d = sheetData(BACK.ps); if (d) location.hash = '#/ps/' + d; return;
      }
      // ใบซ้อม (นักเรียน)
      case 'ps-mark': {
        const cur = pageSheet.cur; if (!cur) return;
        const i = int(t.dataset.i, 0, 0, 7), r = int(t.dataset.r, 0, 0, 2), st = store(), rec = st[cur.id]; if (!rec) return;
        const day = dayKey(); rec.log = rec.log || {}; const L = (rec.log[day] = rec.log[day] || { it: {}, note: '' });
        if (r) L.it[i] = { r, x: (L.it[i] || {}).x || '' }; else delete L.it[i];
        LS.set(SHEET_KEY, st); return paintSheet(cur.S, cur.id);
      }
      case 'ps-send': case 'ps-copy': {
        const cur = pageSheet.cur; if (!cur) return;
        const n = $('psNote'); if (n && n.onchange) n.onchange();
        const text = sheetSummary(cur.S, store()[cur.id] || {});
        if (a === 'ps-copy') return copy(t, text);
        window.open(lineShare(text), '_blank', 'noopener'); return;
      }
      // ตัวสร้างใบซ้อม
      case 'b-add': { const p = PRESETS.find((x) => x[0] === t.dataset.k); if (p && B.it.length < 8) B.it.push({ m: '', c: '', ...JSON.parse(JSON.stringify(p[2])) }); LS.set(DRAFT_KEY, B); return repaintForm(); }
      case 'b-del': B.it.splice(int(t.dataset.i, 0, 0, 7), 1); LS.set(DRAFT_KEY, B); return repaintForm();
      case 'b-up': { const i = int(t.dataset.i, 0, 0, 7); if (i > 0) [B.it[i - 1], B.it[i]] = [B.it[i], B.it[i - 1]]; LS.set(DRAFT_KEY, B); return repaintForm(); }
      case 'b-make': return makeLink(t);
      case 'b-copy': return copy(t, makeLink.msg || '');
      case 'b-new': if (B.it.length && !confirm('เริ่มใบใหม่? ใบที่เขียนอยู่จะหาย ถ้ายังไม่ได้เก็บเป็นแม่แบบ')) return; B = blankSheet(); LS.set(DRAFT_KEY, B); return pageBuild(/admin/.test(location.hash));
      case 'b-savetpl': { const tpls = LS.get(TPL_KEY, []); tpls.unshift(JSON.parse(JSON.stringify(B))); LS.set(TPL_KEY, tpls.slice(0, 20)); return pageBuild(/admin/.test(location.hash)); }
      case 'b-tpl': { const tp = LS.get(TPL_KEY, [])[int(t.dataset.i, 0, 0, 19)]; if (tp) { B = JSON.parse(JSON.stringify(tp)); B.due = addDays(dayKey(), 7); LS.set(DRAFT_KEY, B); } return pageBuild(/admin/.test(location.hash)); }
      case 'b-deltpl': { const tpls = LS.get(TPL_KEY, []); tpls.splice(int(t.dataset.i, 0, 0, 19), 1); LS.set(TPL_KEY, tpls); return pageBuild(/admin/.test(location.hash)); }
      default:
    }
  }, true);
  // ปุ่มลัดของเมโทรนอม: Space = เริ่ม/หยุด (เฉพาะเมื่อไม่ได้พิมพ์อยู่)
  document.addEventListener('keydown', (e) => {
    if (!/^#\/practice/.test(location.hash) || TOOL !== 'metro' || e.code !== 'Space' || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) return;
    e.preventDefault(); mPaint.why = 'm-toggle'; M.on ? mStop() : mStart(); mPaint.why = '';
  });
  // ออกจากห้องซ้อมแล้วหยุดเสียงทั้งหมด
  window.addEventListener('hashchange', () => {
    if (/^#\/practice/.test(location.hash)) return;
    if (M.on) mStop(); if (T.on) tStop(false); if (D.on) dStop(); if (R.mr && R.mr.state === 'recording') rStop(); else if (R.stream) rRelease();
  });

  /* =========================================================
     ลงทะเบียนหน้า และจุดเสียบในหน้าเดิม
     ========================================================= */
  // หน้า "สำหรับครู": ชั้นตัวอย่างห้องซ้อม ใบซ้อม และห้องสด (ลองได้โดยไม่ต้องมีบัญชี)
  HOOKS.teachersShelf = () => {
    const card = (href, c, k, b, i) => `<a href="${href}" style="--c:${c}"><span>${k}</span><b>${b}</b><i>${i}</i></a>`;
    return `<section class="shelf"><h2>สอนเครื่องดนตรี และพาเด็กซ้อมให้ได้ผล</h2>
      <p class="muted">เขียนใบซ้อมที่บอกเป้าหมาย วิธีซ้อม และเกณฑ์ผ่านของแต่ละข้อ ส่งลิงก์เดียวใน LINE นักเรียนเปิดเครื่องมือที่ตั้งค่าไว้แล้ว ติ๊กผลทุกวัน แล้วส่งสรุปกลับมาให้ครู ในคาบเรียนกด 📱 ให้นักเรียนตอบจากมือถือ ครูเห็นว่าทั้งห้องเข้าใจหรือยัง</p>
      <div class="tdemo">${card('#/practice/build', '#1ed760', 'ใบซ้อม', 'เขียนใบซ้อม ส่ง LINE', 'ลองเขียน →')}
        ${card('#/practice/metro?' + qstr({ bpm: 60, to: 80, step: 4, mode: 'pass', need: 3, t: 'บันไดเสียง F เมเจอร์' }), '#f59e0b', 'ห้องซ้อม', 'เมโทรนอม ถูกครบแล้วค่อยเร่ง', 'ลองใช้ →')}
        ${card('#/practice/tone', '#3b82f6', 'ห้องซ้อม', 'โดรน เป่าเสียงยาว', 'ลองใช้ →')}
        ${card('#/practice/rec', '#ec4899', 'ห้องซ้อม', 'อัด ฟังเทียบ ให้คะแนนตัวเอง', 'ลองใช้ →')}
        ${card('#/teach-demo/basics', '#ff7a1a', 'ห้องเรียนสด', 'นักเรียนตอบจากมือถือ', 'ลองเปิดห้อง →')}</div></section>`;
  };

  PAGES.practice = () => pagePractice();
  PAGES.ps = (arg) => pageSheet(arg);
  PAGES['admin/practice'] = () => pageBuild(true);
  const prevHome = HOOKS.studentHome;
  HOOKS.studentHome = (rec) => {
    const before = prevHome ? prevHome(rec) : '';
    const sheets = recentSheets();
    // หน้าแรกแบบใหม่ (js/ux.js) มี "ห้องซ้อม" อยู่ในเมนูแล้ว จึงขึ้นการ์ดนี้เฉพาะตอนมีใบซ้อมจากครู
    if (!sheets.length && (window.CN_OVERRIDE || {}).courses) return before;
    return `${before}<section class="card pr-home"><div><p class="eyebrow">ห้องซ้อม</p><h2>${sheets.length ? 'ใบซ้อมจากครู' : 'ซ้อมเครื่องดนตรีให้ถูกวิธี'}</h2>
      ${sheets.length ? sheets.slice(0, 2).map((s) => `<a class="pr-sheetlink" href="#/ps/${esc(s.d)}"><b>${esc(s.t)}</b><span class="small muted">${esc(s.by || '')} · ซ้อมแล้ว ${s.days} วัน</span></a>`).join('') : '<p class="small muted">เมโทรนอมแบบไต่ความเร็ว โดรนเป่าเสียงยาว อัดเสียงแล้วฟังเทียบ และตัวสุ่มบันไดเสียง</p>'}</div>
      <a class="btn" href="#/practice">เข้าห้องซ้อม →</a></section>`;
  };
})();
