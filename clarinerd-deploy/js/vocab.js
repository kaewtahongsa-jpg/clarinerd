/* =========================================================
   vocab.js — ฝึกจำศัพท์ดนตรี และเกมอ่านโน้ต (19 ธ.ค. 2569)
   ที่มา: ดรีมชอบเครื่องมือเรียนคำศัพท์ (ทบทวนแบบเว้นระยะ) และเกมฝึกสั้น ๆ ของ goarno.io
   • #/vocab  บัตรคำจากคลังศัพท์ (js/glossary.js) ทบทวนแบบเว้นระยะ: จำได้ → เว้นนานขึ้น 1 · 3 · 7 · 14 · 30 วัน
              ยังจำไม่ได้ → กลับมาอีกรอบในวันนี้ และเริ่มนับระยะใหม่
   • #/game   เกมอ่านโน้ต 60 วินาที ใช้ตัวสร้างโจทย์ของคอร์สพื้นฐาน (Music.GEN.bTreble ฯลฯ) ตอบให้ได้มากที่สุด
   ทั้งสองหน้าใช้ได้โดยไม่ต้องมีรหัส ข้อมูลความจำและสถิติเก็บในเบราว์เซอร์เครื่องนี้ (localStorage) ไม่ส่งขึ้นฐานข้อมูล
   ========================================================= */
(() => {
  const PAGES = (window.CN_PAGES = window.CN_PAGES || {});
  const C = () => window.CN, S = () => window.Store, UX = () => window.CN_UX || {};
  const esc = (s) => C().esc(s);
  const $ = (id) => document.getElementById(id);
  const DAY = 86400000;
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = () => iso(new Date()), plus = (n) => iso(new Date(Date.now() + n * DAY));
  const student = () => { const s = S().session(); if (!s || s.type !== 'student') return null; const chk = S().checkCode(s.code); return chk.ok ? chk.rec : null; };
  const who = () => { const r = student(); return r ? r.code : 'guest'; };
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ใช้ได้เฉพาะรอบนี้ */ } };
  /** โครงหน้า: มีรหัส = เมนูนักเรียน · ไม่มีรหัส = แถบบนสาธารณะ */
  const shell = (cls, inner) => {
    const X = C(), rec = student();
    X.$app.innerHTML = rec ? `${X.studentNav(rec)}<main class="${cls}">${inner}</main>` : `${UX().pubTop('<a href="#/">← หน้าแรก</a>')}<main class="${cls}">${inner}</main>${X.footer()}`;
  };

  /* =========================================================
     ฝึกจำศัพท์ #/vocab
     ========================================================= */
  const GAP = [0, 1, 3, 7, 14, 30]; // วันก่อนถามซ้ำ ตามระดับความจำ 0–5
  const VKEY = () => 'cn_vocab_' + who();
  const terms = () => window.GLOSSARY || [];
  let V = null; // รอบที่กำลังทบทวน { cat, queue, i, show, known, again }
  const stats = (st, list) => { const td = today(); return { all: list.length, known: list.filter((g) => st[g.id] && st[g.id].b >= 3).length, seen: list.filter((g) => st[g.id]).length, due: list.filter((g) => st[g.id] && st[g.id].d <= td).length }; };
  function queueFor(cat) {
    const st = read(VKEY(), {}), td = today(), list = terms().filter((g) => !cat || g.cat === cat);
    const due = list.filter((g) => st[g.id] && st[g.id].d <= td).sort((a, b) => st[a.id].b - st[b.id].b).slice(0, 20);
    const fresh = list.filter((g) => !st[g.id]).slice(0, Math.max(due.length >= 20 ? 0 : 3, 10 - due.length));
    return [...due, ...fresh].map((g) => g.id);
  }
  function vocabHome() {
    const st = read(VKEY(), {}), all = terms(), s = stats(st, all), cats = [...new Set(all.map((g) => g.cat))];
    const q = queueFor(''), fresh = q.filter((id) => !st[id]).length;
    shell('vc', `<div class="page-head"><p class="eyebrow">ฝึกจำศัพท์ดนตรี</p><h1>บัตรคำ ${s.all} คำ</h1>
        <p class="muted">ดูคำ นึกความหมายในใจ แล้วเปิดดูคำอธิบาย คำที่จำได้จะเว้นช่วงนานขึ้น คำที่ยังจำไม่ได้จะกลับมาอีกรอบ</p></div>
      <div class="ux-stats vc-stats"><span><b>${s.seen}</b><i>คำที่ฝึกแล้ว</i></span><span><b>${s.due}</b><i>ถึงรอบทบทวนวันนี้</i></span><span><b>${s.known}</b><i>คำที่จำแม่นแล้ว</i></span></div>
      <section class="ux-cont vc-start">${q.length ? `<p class="eyebrow">รอบวันนี้</p><h2>ทบทวน ${q.length} คำ</h2><p class="where">${q.length - fresh ? `ถึงรอบทบทวน ${q.length - fresh} คำ` : ''}${q.length - fresh && fresh ? ' และ' : ''}${fresh ? `คำใหม่ ${fresh} คำ` : ''} ใช้เวลาประมาณ ${Math.max(2, Math.round(q.length * 0.4))} นาที</p>
          <button class="btn primary big" data-vc="start" data-cat="">เริ่มทบทวน</button>`
        : `<p class="eyebrow">รอบวันนี้</p><h2>วันนี้ทบทวนครบแล้ว</h2><p class="where">พรุ่งนี้กลับมาใหม่ คำที่ถึงรอบจะขึ้นให้เอง ถ้าอยากฝึกเพิ่ม เลือกหมวดด้านล่างได้เลย</p>`}</section>
      <div class="sec-h"><h2>ฝึกทีละหมวด</h2><a class="small" href="#/glossary">เปิดคลังศัพท์ทั้งหมด →</a></div>
      <div class="vc-cats">${cats.map((c) => { const l = all.filter((g) => g.cat === c), k = stats(st, l); return `<button class="vc-cat" data-vc="start" data-cat="${esc(c)}"><b>${esc(c)}</b><span class="small muted">ฝึกแล้ว ${k.seen} จาก ${k.all} คำ</span><div class="progress"><i style="width:${Math.round((k.seen / k.all) * 100)}%"></i></div></button>`; }).join('')}</div>
      <p class="small muted vc-note">ความจำของแต่ละคำเก็บในเครื่องนี้ ${student() ? '' : 'ใช้ได้โดยไม่ต้องมีรหัสเข้าเรียน '}· อยากฝึกอ่านโน้ตให้ไว <a href="#/game">เล่นเกมอ่านโน้ต 60 วินาที</a></p>`);
  }
  function vocabCard() {
    const g = terms().find((x) => x.id === V.queue[V.i]);
    if (!g) return vocabEnd();
    const n = V.queue.length, para = (t) => String(t || '').split('\n').map((x) => `<p>${esc(x)}</p>`).join('');
    shell('vc play', `<div class="play-top"><div><p class="small muted">ฝึกจำศัพท์${V.cat ? ' · ' + esc(V.cat) : ''}</p><p class="qcount">คำที่ ${V.i + 1} / ${n}</p></div><a class="small" href="#/vocab" data-vc="quit">ออก</a></div>
      <div class="progress"><i style="width:${Math.round(((V.i + (V.show ? 1 : 0)) / n) * 100)}%"></i></div>
      <article class="card vc-card"><span class="tag">${esc(g.cat)}</span><h2>${esc(g.t)}</h2><p class="vc-en">${esc(g.e)}</p>
        ${V.show ? `<div class="vc-back">${g.n ? '<div class="staff" id="vcStaff"></div>' : ''}${para(g.th)}</div>` : '<p class="muted vc-think">นึกความหมายในใจก่อน แล้วค่อยเปิดดู</p>'}</article>
      ${V.show ? `<div class="vc-btns"><button class="btn big" data-vc="no">ยังจำไม่ได้</button><button class="btn primary big" data-vc="yes">จำได้แล้ว</button></div>` : '<div class="vc-btns one"><button class="btn primary big" data-vc="show">ดูคำอธิบาย</button></div>'}`);
    if (V.show && g.n) { try { Music.renderStaff($('vcStaff'), g.n); } catch (e) { const el = $('vcStaff'); if (el) el.remove(); } }
  }
  function vocabEnd() {
    const st = read(VKEY(), {}), s = stats(st, terms()), tm = plus(1), next = terms().filter((g) => st[g.id] && st[g.id].d <= tm).length;
    const v = V; V = null;
    shell('vc', `<section class="card try-end"><h1>ทบทวนครบ ${v.total} คำ</h1><p class="muted">จำได้ ${v.known} คำ ยังจำไม่ได้ ${v.total - v.known} คำ${v.total - v.known ? ' คำที่ยังจำไม่ได้จะขึ้นให้ทบทวนอีกในรอบถัดไป' : ''}</p>
        <div class="facts"><b>ฝึกไปแล้ว ${s.seen} จาก ${s.all} คำ</b> จำแม่นแล้ว ${s.known} คำ (คำที่ตอบได้ติดกัน 3 รอบ) พรุ่งนี้มีคำถึงรอบทบทวน ${next} คำ</div>
        <div class="row"><a class="btn primary big" href="#/vocab" data-vc="home">กลับหน้าฝึกศัพท์</a><a class="btn" href="#/game">เล่นเกมอ่านโน้ต</a></div></section>`);
  }
  function vocabAnswer(ok) {
    const st = read(VKEY(), {}), id = V.queue[V.i], cur = st[id] || { b: 0 };
    if (ok) { const b = Math.min(5, (cur.b || 0) + 1); st[id] = { b, d: plus(GAP[b]) }; if (!V.again.includes(id)) V.known++; }
    else { st[id] = { b: 0, d: today() }; if (!V.again.includes(id)) { V.again.push(id); V.queue.push(id); } } // ถามซ้ำอีกครั้งท้ายรอบ
    write(VKEY(), st); V.i++; V.show = false;
    return V.i >= V.queue.length ? vocabEnd() : vocabCard();
  }
  PAGES.vocab = () => (V ? vocabCard() : vocabHome());

  /* =========================================================
     เกมอ่านโน้ต 60 วินาที #/game
     ========================================================= */
  // key · place = แบบลงมือทำ (26 ธ.ค. 2569 · js/gen-tap.js): กดคีย์เปียโนให้ตรงกับโน้ต และแตะบรรทัดเพื่อวางโน้ต
  const MODES = [['treble', 'กุญแจซอล', 'ชื่อโน้ตบนกุญแจซอล', ['bTreble']], ['bass', 'กุญแจฟา', 'ชื่อโน้ตบนกุญแจฟา', ['bBass']],
    ['key', 'กดคีย์ตามโน้ต', 'เห็นโน้ตบนบรรทัด แล้วกดคีย์เปียโนให้ตรง มีเสียง', ['tKeyTreble', 'tKeyBass']], ['place', 'วางโน้ตบนบรรทัด', 'เห็นชื่อโน้ต แล้วแตะบรรทัดให้โน้ตอยู่ถูกที่', ['tPlaceTreble']],
    ['value', 'ค่าโน้ตและตัวหยุด', 'ตัวกลม ตัวขาว ตัวดำ เขบ็ต และตัวหยุด', ['bNoteValue', 'bRestValue']], ['mix', 'รวมทุกแบบ', 'สลับกุญแจซอล กุญแจฟา และค่าโน้ต', ['bTreble', 'bBass', 'bNoteValue', 'bRestValue']]];
  const TAP = () => window.CN_TAP || null;
  const qText = (q) => (TAP() ? TAP().prompt(q) : q.q), qStaff = (q) => (TAP() ? TAP().showStaff(q) : !!q.notation);
  const SECS = 60, GKEY = () => 'cn_game_' + who();
  let G = null, tick = 0; // { mode, gens, end, score, n, streak, top, q, r, miss }
  const stopTick = () => { clearInterval(tick); tick = 0; };
  const newQ = () => { const name = G.gens[Math.floor(Math.random() * G.gens.length)]; return C().prepare(Music.GEN[name]()); };
  function gameHome() {
    stopTick(); G = null;
    const best = read(GKEY(), {}), ok = MODES.filter((m) => m[3].every((g) => Music.GEN[g]));
    shell('gm', `<div class="page-head"><p class="eyebrow">เกมอ่านโน้ต</p><h1>60 วินาที ตอบให้ได้มากที่สุด</h1><p class="muted">เห็นโน้ตแล้วกดคำตอบทันที ตอบถูกได้ 1 แต้ม ตอบผิดเกมเฉลยให้แล้วไปข้อต่อไป ใช้ได้โดยไม่ต้องมีรหัส</p></div>
      <div class="gm-modes">${ok.map(([id, t, d]) => `<button class="gm-mode" data-gm="start" data-mode="${id}"><b>${t}</b><span class="small muted">${d}</span><span class="gm-best">${best[id] ? `สถิติของฉัน ${best[id]} แต้ม` : 'ยังไม่เคยเล่น'}</span></button>`).join('')}</div>
      <p class="small muted">บนคอมพิวเตอร์กดปุ่มเลข 1–4 แทนการคลิกได้ แบบกดคีย์ให้พิมพ์ชื่อโน้ต C ถึง B · อยากจำศัพท์ดนตรี <a href="#/vocab">ไปที่ฝึกศัพท์</a></p>`);
  }
  function gameDraw() {
    const q = G.q, left = Math.max(0, Math.ceil((G.end - Date.now()) / 1000));
    const tin = TAP() ? TAP().inputHTML(q, G.r, { reveal: G.r !== null, attr: (j) => ({ gm: 'pick', j }) }) : '';
    const btns = q.choices.map((ch, j) => { const cls = G.r === null ? '' : j === q.answer ? 'right' : j === G.r ? 'wrong' : 'dim'; return `<button class="choice ${cls}" data-gm="pick" data-j="${j}" ${G.r !== null ? 'disabled' : ''}><span class="letter">${j + 1}</span><span>${esc(ch)}</span></button>`; }).join('');
    shell('gm play', `<div class="play-top"><div><p class="small muted">เกมอ่านโน้ต · ${esc(G.label)}</p><p class="qcount"><span id="gmLeft">${left}</span> วินาที</p></div><div class="gm-score"><b id="gmScore">${G.score}</b><span class="small muted">แต้ม</span></div></div>
      <div class="progress"><i id="gmBar" style="width:${(left / SECS) * 100}%"></i></div>
      <article class="card question gm-q"><h2>${esc(qText(q))}</h2>${qStaff(q) ? '<div class="staff" id="gmStaff"></div>' : ''}${tin || `<div class="choices">${btns}</div>`}</article>
      <p class="small muted gm-streak">${G.streak >= 3 ? `ถูกติดกัน ${G.streak} ข้อ` : '&nbsp;'}</p>`);
    if (qStaff(q)) { try { Music.renderStaff($('gmStaff'), q.notation); } catch (e) { /* ข้ามข้อที่วาดไม่ได้ */ } }
  }
  function gameStart(mode) {
    const m = MODES.find((x) => x[0] === mode) || MODES[0];
    G = { mode: m[0], label: m[1], gens: m[3], end: Date.now() + SECS * 1000, score: 0, n: 0, streak: 0, top: 0, q: null, r: null, miss: [] };
    G.q = newQ(); gameDraw(); stopTick();
    tick = setInterval(() => {
      if (!G || !/^#\/game/.test(location.hash)) return stopTick();
      const ms = G.end - Date.now(), a = $('gmLeft'), b = $('gmBar');
      if (a) a.textContent = Math.max(0, Math.ceil(ms / 1000)); if (b) b.style.width = Math.max(0, (ms / (SECS * 1000)) * 100) + '%';
      if (ms <= 0) gameEnd();
    }, 200);
  }
  function gamePick(j) {
    if (!G || G.r !== null || Date.now() > G.end) return;
    const q = G.q, ok = j === q.answer; G.r = j; G.n++;
    if (ok) { G.score++; G.streak++; G.top = Math.max(G.top, G.streak); } else { G.streak = 0; G.miss.push({ q: qText(q), notation: q.notation, right: q.choices[q.answer], mine: q.choices[j] }); }
    gameDraw();
    setTimeout(() => { if (!G || Date.now() > G.end) return; G.q = newQ(); G.r = null; gameDraw(); }, ok ? 220 : 900);
  }
  function gameEnd() {
    stopTick(); if (!G) return;
    const g = G, best = read(GKEY(), {}), old = best[g.mode] || 0, record = g.score > old;
    if (record) { best[g.mode] = g.score; write(GKEY(), best); }
    G = null;
    const acc = g.n ? Math.round((g.score / g.n) * 100) : 0, rec = student();
    shell('gm', `<section class="card try-end"><div class="ring ${C().scoreClass(acc)}" style="--p:${acc}"><span>${g.score}</span></div>
        <h1>ได้ ${g.score} แต้ม ใน 60 วินาที</h1><p class="muted">${esc(g.label)} · ตอบ ${g.n} ข้อ ถูก ${acc}% · ถูกติดกันมากที่สุด ${g.top} ข้อ</p>
        <div class="facts">${record ? `<b>สถิติใหม่ของฉัน</b> ${old ? `ครั้งก่อนทำได้ ${old} แต้ม` : 'เล่นอีกรอบเพื่อทำลายสถิติตัวเอง'}` : `<b>สถิติของฉัน ${old} แต้ม</b> ยังขาดอีก ${old - g.score + 1} แต้มจะทำลายสถิติ`}</div>
        <div class="row"><button class="btn primary big" data-gm="start" data-mode="${g.mode}">เล่นอีกครั้ง</button><a class="btn" href="#/game" data-gm="home">เปลี่ยนแบบ</a></div>
        ${g.miss.length ? `<details class="gm-miss"><summary>ดูข้อที่ตอบผิด ${g.miss.length} ข้อ</summary>${g.miss.slice(0, 12).map((m, i) => `<div class="gm-m"><p class="small muted">${esc(m.q)}</p>${m.notation ? `<div class="staff" data-gmn="${i}"></div>` : ''}<p>คำตอบคือ <b>${esc(m.right)}</b> <span class="small muted">(ตอบ ${esc(m.mine)})</span></p></div>`).join('')}</details>` : ''}
        <p class="try-msg">${rec ? '<a href="#/courses">กลับไปที่ห้องเรียน</a>' : 'อยากเรียนอ่านโน้ตเป็นขั้นตอน <a href="#/try/basics">ลองทำ 5 ข้อของคอร์สพื้นฐานดนตรี</a>'}</p></section>`);
    C().$app.querySelectorAll('[data-gmn]').forEach((el) => { try { Music.renderStaff(el, g.miss[+el.dataset.gmn].notation); } catch (e) { el.remove(); } });
  }
  PAGES.game = () => (G && Date.now() < G.end ? gameDraw() : gameHome());

  /* ---------- การคลิกและปุ่มกด ---------- */
  document.addEventListener('click', (e) => {
    const v = e.target.closest('[data-vc]'), g = e.target.closest('[data-gm]');
    if (v) {
      const a = v.dataset.vc;
      if (a === 'start') { const q = queueFor(v.dataset.cat) ; const list = q.length ? q : terms().filter((t) => !v.dataset.cat || t.cat === v.dataset.cat).map((t) => t.id).slice(0, 10); V = { cat: v.dataset.cat, queue: list, total: list.length, i: 0, show: false, known: 0, again: [] }; window.scrollTo(0, 0); return vocabCard(); }
      if (a === 'show') { V.show = true; return vocabCard(); }
      if (a === 'yes' || a === 'no') return vocabAnswer(a === 'yes');
      if (a === 'quit' || a === 'home') { V = null; if (/^#\/vocab/.test(location.hash)) { e.preventDefault(); vocabHome(); } }
      return;
    }
    if (g) {
      const a = g.dataset.gm;
      if (a === 'start') { window.scrollTo(0, 0); return gameStart(g.dataset.mode); }
      if (a === 'pick') return gamePick(+g.dataset.j);
      if (a === 'home' && /^#\/game/.test(location.hash)) { e.preventDefault(); gameHome(); }
    }
  });
  document.addEventListener('keydown', (e) => {
    if (G && /^#\/game/.test(location.hash) && /^[1-4]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !(G.q && G.q.input && TAP())) { e.preventDefault(); gamePick(+e.key - 1); }
  });
  window.addEventListener('hashchange', () => { if (!/^#\/game/.test(location.hash)) { stopTick(); G = null; } if (!/^#\/vocab/.test(location.hash)) V = null; });
})();
