/* =========================================================
   app.js — หน้าเว็บทั้งหมดของ Clarinerd (ฝั่งนักเรียน + ฝั่งครู)
   ========================================================= */
(() => {
  const $app = document.getElementById('app');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const go = (h) => { if (location.hash === h) route(); else location.hash = h; };
  // ลิงก์เว็บสำหรับข้อความที่ส่งให้นักเรียน/ครู (เปิดจากเครื่องต้นฉบับ = ใช้ลิงก์เว็บหลัก)
  const siteURL = () => (/localhost|127\.0\.0\.1/.test(location.hostname) || location.protocol === 'file:') ? 'https://kaewtahongsa-jpg.github.io/clarinerd/' : location.origin + location.pathname.replace(/index\.html$/, '');
  const pct = (s, t) => (t ? Math.round((s / t) * 100) : 0);
  const fmtDate = (iso) => { if (!iso) return '—'; const d = new Date(iso); return d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: '2-digit' }); };
  const fmtDateTime = (iso) => { const d = new Date(iso); return d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }) + ' ' + d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }); };
  const fmtDur = (sec) => { const m = Math.floor(sec / 60), s = sec % 60; return `${m}:${String(s).padStart(2, '0')}`; };
  const courseById = (id) => COURSES.find((c) => c.id === id);
  const scoreClass = (p) => (p >= 80 ? 'good' : p >= 50 ? 'mid' : 'low');
  const getLang = () => { try { return localStorage.getItem('cn_lang') || 'th'; } catch (e) { return 'th'; } };
  const nl = (t) => esc(t).replace(/\n/g, '<br>');
  /* โจทย์ลงมือทำ (q.input · js/tap.js): ช่องตอบเป็นคีย์เปียโนหรือบรรทัดที่แตะได้ แทนปุ่ม ก ข ค ง · ไม่มี js/tap.js = ใช้ตัวเลือกปกติ */
  const TAP = () => window.CN_TAP || null;
  const tapIn = (q, r, o) => (TAP() ? TAP().inputHTML(q, r, o) : '');
  const qText = (q) => (TAP() ? TAP().prompt(q) : q.q);
  const qStaff = (q) => (TAP() ? TAP().showStaff(q) : !!q.notation);
  /** เฉลยแบบละเอียด (q.ex) — คำแปลโจทย์ · ไทย/English · ทำไมข้ออื่นผิด · จำง่าย · ภาพโน้ต */
  /* ---------- คลังศัพท์: ทำให้ศัพท์ในเฉลยกดอ่านต่อได้ ---------- */
  let GLRE = null, GLMAP = null;
  const glById = (id) => (window.GLOSSARY || []).find((g) => g.id === id);
  function glBuild() {
    GLMAP = {}; const th = [], en = [];
    (window.GLOSSARY || []).forEach((g) => (g.k || []).forEach((k) => { GLMAP[k.toLowerCase()] = g.id; (/^[\x20-\x7e]+$/.test(k) ? en : th).push(k); }));
    const rx = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), byLen = (a, b) => b.length - a.length;
    const parts = [];
    if (th.length) parts.push(th.sort(byLen).map(rx).join('|'));
    if (en.length) parts.push('\\b(?:' + en.sort(byLen).map(rx).join('|') + ')\\b');
    GLRE = parts.length ? new RegExp(parts.join('|'), 'gi') : /$^/g;
  }
  /** html ต้องผ่าน esc มาแล้ว · used = ศัพท์ที่ลิงก์ไปแล้วในก้อนนี้ (ลิงก์แค่ครั้งแรก) */
  function linkTerms(html, used) {
    if (!window.GLOSSARY) return html;
    if (!GLRE) glBuild();
    return html.replace(GLRE, (m) => { const id = GLMAP[m.toLowerCase()]; if (!id || used.has(id)) return m; used.add(id); return `<button type="button" class="gl" data-gl="${id}">${m}</button>`; });
  }
  function openGloss(id) {
    const g = glById(id); if (!g) return;
    closeGloss();
    const en = getLang() === 'en', used = new Set([id]);
    const veil = document.createElement('div');
    veil.className = 'gl-veil'; veil.id = 'glVeil';
    veil.innerHTML = `<div class="gl-sheet" role="dialog" aria-modal="true" aria-label="${esc(g.t)}">
      <button class="gl-x" data-act="gl-close" aria-label="ปิด">✕</button>
      <p class="eyebrow">${esc(g.cat)}</p>
      <h2>${esc(en ? g.e : g.t)}</h2><p class="gl-sub">${esc(en ? g.t : g.e)}</p>
      ${g.n ? '<div class="staff" id="glStaff"></div>' : ''}
      <p class="gl-body">${linkTerms(esc(en ? g.en : g.th), used).replace(/\n/g, '<br>')}</p>
      ${g.rel.length ? `<p class="ex-h">${en ? 'Read next' : 'อ่านต่อ'}</p><p class="gl-rel">${g.rel.map((r) => { const x = glById(r); return x ? `<button type="button" data-gl="${x.id}">${esc(en ? x.e : x.t)} →</button>` : ''; }).join('')}</p>` : ''}
      <p class="gl-foot"><a href="#/glossary" data-act="gl-close">${en ? 'All terms' : 'ดูคลังศัพท์ทั้งหมด'}</a></p>
    </div>`;
    document.body.appendChild(veil);
    if (g.n) Music.renderStaff(document.getElementById('glStaff'), g.n);
    veil.querySelector('.gl-sheet').scrollTop = 0;
  }
  function closeGloss() { const v = document.getElementById('glVeil'); if (v) v.remove(); }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeGloss(); });

  /** tapped = ข้อนี้ตอบด้วยการกดคีย์หรือวางโน้ต (js/tap.js) จึงใช้คำแปลของคำสั่งแบบนั้น */
  function explainHTML(q, withImages, tapped) {
    const x = q.ex, used = new Set();
    const L = (t) => linkTerms(esc(t), used);
    if (!x) return q.e ? `<p class="explain">${L(q.e).replace(/\n/g, '<br>')}</p>` : '';
    const lang = getLang(), en = !!(lang === 'en' && x.en);
    // คำแปลของโจทย์: แสดงเมื่อเป็นภาษาเดียวกับคำอธิบายที่เลือกอ่าน (โจทย์ไทยอ่านแบบไทย ไม่ต้องมีบรรทัดอังกฤษนำหน้า)
    const alt = tapped && q.input && q.input.qAlt ? q.input.qAlt : x.qAlt;
    return `<div class="ex">
      ${alt && /[ก-๙]/.test(alt) === !en ? `<p class="ex-alt">${esc(alt)}</p>` : ''}
      ${x.en ? `<div class="ex-lang"><button class="${!en ? 'on' : ''}" data-lang="th">ไทย</button><button class="${en ? 'on' : ''}" data-lang="en">English</button></div>` : ''}
      <p class="explain">${L(en ? x.en : (x.th || q.e || '')).replace(/\n/g, '<br>')}</p>
      ${withImages && x.img ? x.img.map((im, i) => `<figure class="ex-fig"><div class="staff ex-img" data-img="${i}"></div><figcaption>${esc(en && im.capEn ? im.capEn : im.cap || '')}</figcaption></figure>`).join('') : ''}
      ${x.why && x.why.length && !en ? `<p class="ex-h">${esc(x.whyTitle || 'ทำไมตัวเลือกอื่นผิด')}</p><ul class="ex-why">${x.why.map((w) => `<li>${L(w)}</li>`).join('')}</ul>` : ''}
      ${x.whyEn && x.whyEn.length && en ? `<p class="ex-h">${esc(x.whyTitleEn || 'Why the other choices are wrong')}</p><ul class="ex-why">${x.whyEn.map((w) => `<li>${L(w)}</li>`).join('')}</ul>` : ''}
      ${x.tip ? `<p class="ex-tip"><b>${en ? 'Tip' : 'จำง่าย'}</b> ${L(en && x.tipEn ? x.tipEn : x.tip)}</p>` : ''}
      ${used.size ? `<p class="gl-hint">${en ? 'Tap an underlined word to read more about it.' : 'กดคำที่ขีดเส้นใต้เพื่ออ่านเรื่องนั้นต่อได้'}</p>` : ''}
    </div>`;
  }
  /* ---------- ฝึกต่อเนื่อง (streak) ---------- */
  const dayKey = (d) => { d = new Date(d); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const dayBack = (n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return d; };
  /** list = attempts ของนักเรียนคนเดียว → { n: วันต่อเนื่อง, today: วันนี้ฝึกแล้วไหม, week: 7 วันล่าสุด, best, days: จำนวนวันที่เคยฝึก } */
  function streakOf(list) {
    const days = new Set(list.map((a) => dayKey(a.date)));
    const today = days.has(dayKey(dayBack(0)));
    let n = 0;
    for (let i = today ? 0 : 1; days.has(dayKey(dayBack(i))); i++) n++;
    const sorted = [...days].sort(); let best = 0, run = 0, prev = null;
    sorted.forEach((k) => { const t = new Date(k + 'T12:00:00').getTime(); run = prev !== null && Math.round((t - prev) / 864e5) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = t; });
    const week = Array.from({ length: 7 }, (_, i) => { const d = dayBack(6 - i); return { on: days.has(dayKey(d)), label: 'อาจอพพฤศส'.match(/พฤ|อา|./g)[d.getDay()], today: i === 6 }; });
    return { n, today, week, best, days: days.size };
  }
  /** ภารกิจประจำวัน — นับจากผลที่ทำวันนี้ */
  function questsHTML(list) {
    const td = dayKey(new Date()), today = list.filter((a) => dayKey(a.date) === td);
    const right = today.reduce((n, a) => n + a.score, 0), high = today.some((a) => a.total >= 5 && a.score / a.total >= 0.8);
    const qs = [['ทำแบบฝึกหัด 1 ชุด', today.length ? 1 : 0, 1], ['ตอบถูกรวม 15 ข้อ', Math.min(right, 15), 15], ['ได้ 80% ขึ้นไป 1 ชุด', high ? 1 : 0, 1]];
    const done = qs.filter((q) => q[1] >= q[2]).length;
    return `<div class="quests"><p class="ex-h">ภารกิจวันนี้ <span>${done}/3</span></p>
      ${qs.map(([t, v, m]) => `<div class="quest ${v >= m ? 'ok' : ''}"><i>${v >= m ? '✓' : ''}</i><span>${t}</span><em>${m > 1 ? `${v}/${m}` : ''}</em></div>`).join('')}
      ${done === 3 ? '<p class="small quest-all">ครบทั้ง 3 ภารกิจแล้ว เก่งมาก พรุ่งนี้มาเก็บใหม่อีกรอบ</p>' : ''}</div>`;
  }
  /** แต้มที่ได้จากการทำครั้งนี้ (สูตรเดียวกับกระดานอันดับ) */
  function xpGain(a, list) {
    const d = dayKey(a.date), t = new Date(a.date).getTime();
    const before = list.filter((x) => x.id !== a.id && new Date(x.date).getTime() < t);
    const sameDay = before.filter((x) => dayKey(x.date) === d), same = (x) => x.courseId === a.courseId && x.setId === a.setId;
    const prevBest = Math.max(0, ...sameDay.filter(same).map((x) => x.score));
    const earlier = before.filter((x) => same(x) && x.total);
    return { pts: Math.max(0, a.score - prevBest) * 10, bonus: sameDay.length ? 0 : 20, repeat: sameDay.some(same),
      pb: earlier.length > 0 && a.total > 0 && a.score / a.total > Math.max(...earlier.map((x) => x.score / x.total)) };
  }
  function gainHTML(a, list) {
    const g = xpGain(a, list), sum = g.pts + g.bonus, k = streakOf(list);
    return `<section class="card gain"><div class="gain-n"><b>+${sum}</b><span>แต้ม</span></div>
      <div class="gain-body"><p class="chips">${g.pts ? `<span>ตอบถูก +${g.pts}</span>` : ''}${g.bonus ? '<span>ฝึกครั้งแรกของวัน +20</span>' : ''}${g.pb ? '<span class="hot">สถิติใหม่ของชุดนี้</span>' : ''}${k.today && k.n >= 2 ? `<span class="hot">ฝึกต่อเนื่อง ${k.n} วัน</span>` : ''}</p>
        <p class="small muted">${g.repeat && !g.pts ? 'ชุดนี้ทำไปแล้ววันนี้ แต้มนับเฉพาะครั้งที่คะแนนดีที่สุด ลองชุดอื่นเพื่อเก็บแต้มเพิ่ม' : 'แต้มนี้ไปรวมในอันดับสัปดาห์นี้และระดับ (Rank) ของเธอ'} · <a href="${(window.CN_OVERRIDE || {}).me ? '#/me' : '#/courses'}">ดูอันดับ →</a></p></div></section>`;
  }
  function streakHTML(list) {
    const k = streakOf(list);
    const msg = !k.days ? 'ทำแบบฝึกหัดชุดแรกวันนี้ เพื่อเริ่มนับวันฝึกต่อเนื่อง'
      : k.today ? (k.n >= 2 ? `ฝึกครบแล้ววันนี้ ต่อเนื่องมา ${k.n} วัน พรุ่งนี้มาต่ออีกนะ` : 'วันนี้ฝึกแล้ว พรุ่งนี้กลับมาอีกเพื่อต่อเป็น 2 วัน')
      : k.n ? `วันนี้ยังไม่ได้ฝึก ทำ 1 ชุดเพื่อรักษาสถิติ ${k.n} วันไว้` : 'สถิติหลุดไปแล้ว ทำ 1 ชุดวันนี้เพื่อเริ่มนับใหม่';
    return `<section class="card streak ${k.today ? 'done' : ''}">
      <div class="streak-n"><b>${k.n}</b><span>วันต่อเนื่อง</span></div>
      <div class="streak-body"><p>${esc(msg)}</p>
        <div class="streak-week">${k.week.map((d) => `<i class="${d.on ? 'on' : ''} ${d.today ? 'today' : ''}"><em>${d.label}</em></i>`).join('')}</div>
        ${k.best > k.n ? `<p class="small muted">สถิติดีที่สุด ${k.best} วัน · ฝึกมาแล้วทั้งหมด ${k.days} วัน</p>` : k.days ? `<p class="small muted">ฝึกมาแล้วทั้งหมด ${k.days} วัน</p>` : ''}</div>
      ${questsHTML(list)}
    </section>`;
  }

  /* ---------- ระดับ (Rank) และกระดานอันดับรายสัปดาห์ ---------- */
  const TIERS = [[0, 'Largo', 'ช้ามาก'], [300, 'Adagio', 'ช้า'], [800, 'Andante', 'ความเร็วเดิน'], [1600, 'Moderato', 'ปานกลาง'], [3000, 'Allegro', 'เร็ว'], [5000, 'Vivace', 'เร็ว มีชีวิตชีวา'], [8000, 'Presto', 'เร็วมาก']];
  function tierOf(xp) {
    let i = 0; while (i < TIERS.length - 1 && xp >= TIERS[i + 1][0]) i++;
    const next = TIERS[i + 1] || null;
    return { i, name: TIERS[i][1], th: TIERS[i][2], next, pct: next ? Math.round(((xp - TIERS[i][0]) / (next[0] - TIERS[i][0])) * 100) : 100, left: next ? next[0] - xp : 0 };
  }
  const fmtN = (n) => Number(n || 0).toLocaleString('en-US');
  function boardHTML(rec) {
    const b = Store.board ? Store.board() : null;
    if (!b) return '';
    const t = tierOf(b.total || 0), me = b.me, top = b.top || [];
    const days = Math.max(1, Math.ceil((new Date(b.resets) - Date.now()) / 864e5));
    const inTop = top.some((x) => x.me);
    const gap = me && me.next ? me.next - me.xp + 10 : 0;
    const status = !me ? 'สัปดาห์นี้ยังไม่มีแต้ม ทำ 1 ชุดเพื่อขึ้นกระดาน'
      : me.rk === 1 ? 'นำอยู่อันดับ 1 รักษาไว้ให้ถึงวันอาทิตย์'
      : `อยู่อันดับ ${me.rk} จาก ${b.players} คน · อีก ${fmtN(gap)} แต้ม (ตอบถูก ${Math.ceil(gap / 10)} ข้อ) จะแซงคนข้างหน้า`;
    return `<section class="card rank" id="rankCard">
      <div class="rank-tier t${t.i}">
        <div class="rank-badge"><span>RANK</span><b>${t.name}</b><i>${t.th}</i></div>
        <div class="rank-prog"><p><b>${fmtN(b.total)}</b> แต้มสะสม</p>
          <div class="progress"><i style="width:${t.pct}%"></i></div>
          <p class="small muted">${t.next ? `อีก ${fmtN(t.left)} แต้ม ขึ้นระดับ ${t.next[1]}` : 'ถึงระดับสูงสุดแล้ว'}</p></div>
      </div>
      <div class="rank-head"><h2>อันดับสัปดาห์นี้</h2><span class="small muted">เริ่มนับใหม่ทุกวันจันทร์ · เหลือ ${days} วัน</span></div>
      ${top.length ? `<ol class="rank-list">${top.map((x) => `<li class="${x.me ? 'me' : ''} r${x.rk}"><span class="rk">${x.rk}</span><span class="nm">${esc(x.name)}${x.me ? ' <em>(ฉัน)</em>' : ''}</span><span class="xp">${fmtN(x.xp)}</span></li>`).join('')}
        ${me && !inTop ? `<li class="gap">⋯</li><li class="me"><span class="rk">${me.rk}</span><span class="nm">${esc(b.nick || rec.name.trim().split(' ')[0])} <em>(ฉัน)</em></span><span class="xp">${fmtN(me.xp)}</span></li>` : ''}</ol>` : '<p class="muted">ยังไม่มีใครขึ้นกระดานสัปดาห์นี้ เป็นคนแรกได้เลย</p>'}
      <p class="rank-status">${esc(status)}</p>
      <details class="rank-set"><summary>วิธีได้แต้ม และตั้งชื่อบนกระดาน</summary>
        <p class="small muted">ตอบถูก 1 ข้อ = 10 แต้ม · ฝึกวันไหนได้เพิ่มวันละ 20 แต้ม · ทำชุดเดิมซ้ำในวันเดียวกัน นับครั้งที่คะแนนดีที่สุด<br>ระดับ (Rank) ใช้ชื่อศัพท์ความเร็วจากช้าไปเร็ว: ${TIERS.map((x) => x[1]).join(' → ')}</p>
        <form id="boardForm" class="row"><input id="boardNick" maxlength="20" placeholder="ชื่อบนกระดาน" value="${esc(b.nick || '')}">
          <label class="small"><input type="checkbox" id="boardShow" ${b.board !== false ? 'checked' : ''}> แสดงชื่อฉันบนกระดาน</label>
          <button class="btn">บันทึก</button></form>
        <p class="small muted">ถ้าไม่ตั้งชื่อ ระบบใช้ชื่อแรกที่ครูลงทะเบียนไว้ เพื่อนเห็นแค่ชื่อกับแต้มรวม ไม่เห็นคะแนนรายชุด</p>
      </details>
    </section>`;
  }
  document.addEventListener('submit', async (e) => {
    if (e.target.id !== 'boardForm') return;
    e.preventDefault();
    const btn = e.target.querySelector('.btn'); btn.disabled = true; btn.textContent = 'กำลังบันทึก…';
    try { await Store.setBoardProfile(document.getElementById('boardNick').value, document.getElementById('boardShow').checked); route(); }
    catch (x) { btn.disabled = false; btn.textContent = 'บันทึกไม่สำเร็จ ลองใหม่'; }
  });

  /* ---------- กล่องถามครู ---------- */
  const ASK = {};            // key → ข้อมูลโจทย์ที่จะส่งไปพร้อมคำถาม
  const ASKED = new Set();   // ข้อที่ส่งคำถามไปแล้วในรอบนี้
  function askBoxHTML(key, payload) {
    if (Store.questionsReady && !Store.questionsReady()) return ''; // ยังไม่ได้เปิดระบบในฐานข้อมูล
    ASK[key] = payload;
    const sig = payload.courseId + '|' + (payload.qId || payload.snapshot.q);
    if (ASKED.has(sig)) return `<div class="ask sent">ส่งคำถามถึงครูแล้ว · <a href="#/questions">ดูคำตอบที่หน้า “ถามครู”</a></div>`;
    return `<div class="ask" data-ask="${key}">
      <button class="ask-open" data-act="ask-open">ยังสงสัยข้อนี้? ถามครู</button>
      <form class="ask-form" hidden>
        <textarea maxlength="1000" rows="3" placeholder="พิมพ์คำถามถึงครู เช่น ยังไม่เข้าใจขั้นที่ 2 ว่าทำไม…" required></textarea>
        <div class="row between"><span class="small muted">ครูจะเห็นโจทย์ข้อนี้พร้อมคำถาม และตอบกลับในหน้า “ถามครู”</span>
        <span class="row"><button type="button" class="link" data-act="ask-close">ยกเลิก</button><button class="btn primary">ส่งถึงครู</button></span></div>
        <p class="error"></p>
      </form></div>`;
  }
  function playAskPayload(P, q) {
    const chosen = P.resp[P.idx] === null ? null : q.choices[P.resp[P.idx]];
    return { courseId: P.courseId, setId: P.setId, qId: q.id || null, snapshot: {
      course: P.course.short, set: P.set.title, tag: q.tag, q: qText(q), choices: q.input ? q.choices.slice(0, q.c.length) : q.choices, correct: q.choices[q.answer], chosen,
      notation: q.notation || null, audio: !!q.audio, explain: q.ex ? (q.ex.th || q.e || '') : (q.e || '') } };
  }
  document.addEventListener('submit', async (e) => {
    const box = e.target.closest('.ask'); if (!box) return;
    e.preventDefault();
    const rec = requireStudent(); if (!rec) return;
    const payload = ASK[box.dataset.ask], ta = box.querySelector('textarea'), btn = box.querySelector('.btn'), err = box.querySelector('.error');
    if (!payload || !ta.value.trim()) return;
    btn.disabled = true; btn.textContent = 'กำลังส่ง…';
    try {
      await Store.askQuestion(rec.code, { ...payload, message: ta.value.trim() });
      ASKED.add(payload.courseId + '|' + (payload.qId || payload.snapshot.q));
      box.outerHTML = `<div class="ask sent">ส่งคำถามถึงครูแล้ว · <a href="#/questions">ดูคำตอบที่หน้า “ถามครู”</a></div>`;
    } catch (x) {
      err.textContent = /rate_limited/.test(x.message) ? 'วันนี้ส่งคำถามครบ 30 ข้อแล้ว ลองใหม่พรุ่งนี้นะ' : 'ส่งไม่สำเร็จ ลองใหม่อีกครั้ง';
      btn.disabled = false; btn.textContent = 'ส่งถึงครู';
    }
  });

  /* ---------- ลายน้ำชื่อ·รหัส (กันการแคปหน้าจอไปเผยแพร่) ---------- */
  function watermark(rec) {
    if (!rec) return '';
    const t = esc(`${rec.name} · ${rec.code}`);
    return `<div class="wm" aria-hidden="true">${Array.from({ length: 24 }, () => `<span>${t}</span>`).join('')}</div>`;
  }

  function renderExImages(q) {
    if (!q.ex || !q.ex.img) return;
    document.querySelectorAll('.ex-img').forEach((el) => { const im = q.ex.img[+el.dataset.img]; if (im) Music.renderStaff(el, im.n); });
  }

  let timerId = null;
  let PLAY = null;
  let FOLLOW = {}; // รหัส → ข้อความทักตาม (หน้าครู)

  /* ---------------- ส่วนหัว ---------------- */
  const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="13" y="3" width="6" height="22" rx="2" fill="currentColor"/><path d="M10 25h12l-2 5h-8z" fill="currentColor"/><circle cx="16" cy="9" r="1.6" fill="var(--paper)"/><circle cx="16" cy="14" r="1.6" fill="var(--paper)"/><circle cx="16" cy="19" r="1.6" fill="var(--paper)"/></svg>`;

  const YT = 'https://www.youtube.com/@Clarinerdth', LINE = 'https://line.me/ti/p/~k.kaewta19';
  /* โดเนทปิดแล้ว (ดรีมสั่ง 27 ธ.ค. 2569) donateLink ใน js/config.js ว่าง = ไม่แสดงปุ่มโดเนททั้งเว็บ */
  const DONATE = () => { const u = String((window.CLARINERD_CONFIG || {}).donateLink || '').trim(); return /^https:\/\//.test(u) ? u : ''; };
  const DONATE_NAME = () => String((window.CLARINERD_CONFIG || {}).donateName || 'Easy Donate');
  /* ค่าสมาชิก (ดรีมกำหนด 27 ธ.ค. 2569): เดือนละ 239 บาท ต่อคน เข้าได้ทุกคอร์ส ราคากับจำนวนวันแก้ที่ data/site.js ที่เดียว
     รหัสนักเรียน: ค่าเริ่มต้น CODE_DAYS วัน (30) ตั้งได้ไม่เกิน CODE_MAX วัน · รหัสเดิมที่ออกไปแล้วไม่ถูกแก้
     บัญชีครู: ยังใช้ฟรีครั้งละไม่เกิน TEACHER_DAYS วัน (ดรีมสั่ง 11 ธ.ค. 2569 "ครูก็ 14 วัน" ยังไม่ได้สั่งเปลี่ยน) */
  const CODE_DAYS = (window.SITE && window.SITE.days) || 30, CODE_MAX = 366, TEACHER_DAYS = 14;
  const capExp = (v) => (!v ? Store.addDays(CODE_DAYS) : v > Store.addDays(CODE_MAX) ? Store.addDays(CODE_MAX) : v);
  const capStaff = (v) => (!v || v > Store.addDays(TEACHER_DAYS) ? Store.addDays(TEACHER_DAYS) : v);
  const COPY_YEARS = () => { const y = new Date().getFullYear() + 543; return y > 2569 ? `2569–${y}` : '2569'; };
  function header(right = '') {
    return `<header class="top"><a class="brand" href="#/"><span class="dot"></span><b>Clarinerd</b><i>by Dream</i></a><nav>${right}</nav></header>`;
  }
  function footer() {
    return `<footer class="foot"><span>© ${COPY_YEARS()} Kaewta Hongsa (ครูดรีม) · Clarinerd · สงวนลิขสิทธิ์</span>
      <span class="links"><a href="#/about">เกี่ยวกับและข้อชี้แจง</a><a href="#/terms">ลิขสิทธิ์และข้อตกลง</a><a href="#/news">มีอะไรใหม่</a>${DONATE() ? `<a href="${esc(DONATE())}" target="_blank" rel="noopener">สนับสนุนครูดรีม</a>` : ''}<a href="${YT}" target="_blank" rel="noopener">YouTube</a><a href="${LINE}" target="_blank" rel="noopener">LINE: k.kaewta19</a></span></footer>`;
  }
  function studentNav(rec) {
    const unread = Store.myQuestions ? Store.myQuestions(rec.code).filter((q) => q.answer && !q.seen).length : 0;
    if (window.CN_HOOKS && window.CN_HOOKS.studentNav) return window.CN_HOOKS.studentNav(rec, unread); // เมนูแบบใหม่อยู่ใน js/ux.js
    return header(`<a href="#/courses">คอร์ส</a><a href="#/me">ผลของฉัน</a>${(window.CN_PAGES || {}).practice ? '<a href="#/practice">ห้องซ้อม</a>' : ''}<a href="#/glossary">คลังศัพท์</a><a href="#/questions">ถามครู${unread ? `<span class="badge">${unread}</span>` : ''}</a><span class="who">${esc(rec.name)}</span><button class="link" data-act="logout">ออก</button>`);
  }
  function adminNav(active) {
    const t = (id, label) => `<a href="#/admin/${id}" class="${active === id ? 'on' : ''}">${label}</a>`;
    const open = Store.adminQuestions ? Store.adminQuestions().filter((q) => !q.answer).length : 0;
    const owner = Store.role ? Store.role() === 'owner' && Store.staff && Store.staff() : false;
    // เมนูครูแบบจัดกลุ่มตามงานอยู่ใน js/teachkit.js
    if (window.CN_HOOKS && window.CN_HOOKS.adminNav) return window.CN_HOOKS.adminNav(active, { open, owner: !!owner, teacher: !!(Store.role && Store.role() === 'teacher'), pay: !!(Store.orders && Store.orders() && (!Store.role || Store.role() === 'owner')) });
    return header(`${t('codes', Store.role && Store.role() === 'teacher' ? 'นักเรียนของฉัน' : 'รหัสนักเรียน')}${(window.CN_PAGES || {})['admin/groups'] ? t('groups', 'กลุ่ม') : ''}${t('results', 'ผลคะแนน')}${t('questions', 'คำถาม' + (open ? `<span class="badge">${open}</span>` : ''))}${t('teach', 'สอน')}${t('homework', 'การบ้าน')}${(window.CN_PAGES || {})['admin/practice'] ? t('practice', 'ใบซ้อม') : ''}${Store.orders && Store.orders() && (!Store.role || Store.role() === 'owner') ? t('payments', 'รับเงิน') : ''}${owner ? t('staff', 'ครู') + t('usage', 'การใช้งาน') : ''}${t('settings', 'ตั้งค่า')}<button class="link" data-act="logout">ออก</button>`);
  }

  /* ---------------- ตรวจสิทธิ์ ---------------- */
  function requireStudent() {
    const s = Store.session();
    if (!s || s.type !== 'student') { go('#/'); return null; }
    const chk = Store.checkCode(s.code);
    if (!chk.ok) { Store.setSession(null); flash = chk.reason; flashCode = s.code; go('#/'); return null; }
    return chk.rec;
  }
  function requireAdmin() {
    const s = Store.session();
    if (!s || s.type !== 'admin') { go('#/teacher'); return false; }
    return true;
  }
  let flash = '', flashCode = '';

  /* ---------- สมัครสมาชิกออนไลน์ (หน้าอยู่ใน js/pay.js · เปิดด้วย payments: true ใน js/config.js) ---------- */
  const PAY = () => !!Store.payEnabled;
  const GUARD = () => (window.CLARINERD_CONFIG || {}).guard === true || !!window.CN_GUARD_ON;   // จำกัดเครื่องต่อรหัส (js/guard.js)
  const renewHint = (reason, code) => (PAY() && code && /หมดอายุ/.test(reason || '') ? ` <a href="#/buy/renew/${encodeURIComponent(String(code).trim().toUpperCase())}">หรือต่ออายุเองได้ที่นี่</a>` : '');

  /* =========================================================
     หน้าเข้าสู่ระบบ
     ========================================================= */
  function pageLogin() {
    const s = Store.session();
    if (s && s.type === 'student' && Store.checkCode(s.code).ok) return go('#/courses');
    if (s && s.type === 'admin') return go((window.CN_PAGES || {})['admin/home'] ? '#/admin/home' : '#/admin/codes');
    const msg = flash, msgCode = flashCode; flash = ''; flashCode = '';
    $app.innerHTML = `
      ${header('<a href="' + YT + '" target="_blank" rel="noopener">YouTube</a>' + ((window.CN_PAGES || {}).practice ? '<a href="#/practice">ห้องซ้อม</a>' : '') + '<a href="#/teachers">สำหรับครู</a>')}
      <div class="landing">
        <section class="hero">
          <div>
            <p class="eyebrow">ทฤษฎีดนตรีออนไลน์ · โดยครูดรีม</p>
            <h1>ฝึกทฤษฎีดนตรี<br>และทำข้อสอบ <em>ทุกวัน</em></h1>
            <p class="lead">ดรีมทำเว็บนี้ให้น้อง ๆ เรียนทฤษฎีดนตรีและทำข้อสอบเองได้ทุกวัน ตั้งแต่อ่านโน้ตตัวแรกไปจนถึง ABRSM Theory, TPAT22 และสอบตรงคณะดนตรี บทเรียนอธิบายทีละขั้น ทุกข้อมีเฉลยบอกเหตุผล ตอบผิดตรงไหนจะได้ฝึกเรื่องนั้นซ้ำ และดรีมเห็นคะแนนของทุกคน เลยช่วยดูได้ว่าควรฝึกอะไรต่อ</p>
            <p class="chips"><span>บทเรียนทฤษฎีทีละขั้น</span><span>เฉลยละเอียดทุกข้อ</span><span>ไทย | English</span><span>ฝึกซ้ำเรื่องที่ผิด</span></p>
            <p class="trial"><b>สมาชิก ${PRICE} บาทต่อเดือน</b> เข้าได้ทุกคอร์ส ทัก LINE <a href="${LINE}" target="_blank" rel="noopener">k.kaewta19</a> บอกคอร์สที่อยากเรียน แล้วดรีมจะส่งวิธีสมัครและรหัสเข้าเรียนให้ รหัสใช้ได้ ${CODE_DAYS} วัน มีเนื้อหาใหม่ทุกสัปดาห์${PAY() ? ' หรือ <a href="#/buy">สมัครและจ่ายออนไลน์ ได้รหัสทันที</a>' : ''}</p>
          </div>
          <div class="side">
            <div class="teacher"><img src="img/dream.jpg" alt="ครูดรีม Kaewta Hongsa"><div><b>Kaewta Hongsa (Dream)</b><span>ครูคลาริเน็ต · ABRSM · Audition prep</span></div></div>
            <form class="card login-card" id="loginForm" autocomplete="off">
              <h2>เข้าห้องเรียน</h2>
              <p class="muted small">ใส่รหัสที่ได้รับจากครู</p>
              <input id="code" class="code-input" placeholder="CN-XXXX-XXXX" required autocapitalize="characters" spellcheck="false">
              ${msg ? `<p class="error">${esc(msg)}${renewHint(msg, msgCode)}</p>` : '<p class="error" id="err"></p>'}
              <button class="btn primary block" type="submit">เข้าเรียน</button>
              ${PAY() ? '<p class="small muted center" style="margin:10px 0 0">ยังไม่มีรหัส? <a href="#/buy">สมัครสมาชิก</a> · รหัสหมดอายุ? <a href="#/buy/renew">ต่ออายุ</a></p>' : ''}
            </form>
            ${(window.CN_PAGES || {}).live ? '<p class="small muted center" style="margin:0">ครูให้รหัสห้องเรียนสด? <a href="#/live">เข้าห้องเรียนสด</a></p>' : ''}
          </div>
        </section>
        <section class="shelf">
          <h2>คอร์สที่เปิดสอน</h2>
          <div class="posters">${POSTERS.map(([id, k, big, sub]) => `<a class="poster" href="#/preview/${id}" style="--c:${PREVIEW[id].color}"><span>${k}</span><b>${big}</b><i>${sub}</i><u>ดูตัวอย่าง →</u></a>`).join('')}</div>
        </section>
        <section class="shelf for-t"><div class="card"><div><p class="eyebrow">สำหรับครูสอนทฤษฎีดนตรี</p>${window.CN_PAGES && window.CN_PAGES['admin/groups'] ? '<h2>ใบงาน ข้อสอบจำลอง และการบ้านทฤษฎี พร้อมใช้</h2><p class="muted">สั่งการบ้านทั้งกลุ่ม เห็นว่ากลุ่มยังอ่อนหัวข้อไหน แล้วทำใบงานฝึกเรื่องนั้นได้ทันที แผนบทแรกของทุกคอร์สเปิดอ่านฟรี</p>' : '<h2>แผนการสอน ใบงาน และโจทย์ฉายหน้าห้อง พร้อมใช้</h2><p class="muted">ไม่ต้องเตรียมสไลด์ ไม่ต้องพิมพ์โน้ตเอง แผนบทแรกของทุกคอร์สเปิดอ่านฟรี</p>'}</div><div class="row"><a class="btn primary" href="#/teachers">ดูเครื่องมือครู</a><a class="btn" href="#/plans">ดูแผนการสอน</a></div></div></section>
        <section class="shelf"><h2>อัปเดตทุกสัปดาห์</h2><section class="card">${newsHTML(1)}<p class="small"><a href="#/news">ดูอัปเดตทั้งหมด →</a></p></section></section>
        ${priceHTML(false)}
        <section class="yt">
          <div><h2>ดูคลิปสอนคลาริเน็ตบน YouTube</h2><p>เทคนิคการเป่า สเกล และเรื่องการเตรียมสอบ — ช่อง Clarinerd (@Clarinerdth)</p></div>
          <a class="btn" href="${YT}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12c0 1.6.2 3.2.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.3-1.6.5-3.2.5-4.8s-.2-3.2-.5-4.8zM9.8 15.2V8.8l5.7 3.2-5.7 3.2z"/></svg>ไปที่ช่อง</a>
        </section>
      </div>
      ${footer()}`;
    document.getElementById('loginForm').onsubmit = async (e) => {
      e.preventDefault();
      const btn = e.target.querySelector('button'), el = document.querySelector('.login-card .error');
      btn.disabled = true; btn.textContent = 'กำลังตรวจสอบ…';
      try {
        const chk = await Store.login(document.getElementById('code').value);
        if (!chk.ok) { el.innerHTML = esc(chk.reason) + renewHint(chk.reason, document.getElementById('code').value); return; }
        go('#/courses');
      } catch (err) { el.textContent = 'เชื่อมต่อไม่สำเร็จ ลองใหม่อีกครั้ง'; }
      finally { btn.disabled = false; btn.textContent = 'เข้าเรียน'; }
    };
  }

  function pageTeacherLogin() {
    $app.innerHTML = `
      ${header('<a href="#/">หน้านักเรียน</a>')}
      <main class="narrow">
        <form class="card" id="tForm">
          <h2>เข้าสู่ระบบครู</h2>
          ${Store.remote ? '<label>อีเมล<input type="email" id="em" required autocomplete="username"></label>' : ''}
          <label>รหัสผ่านครู<input type="password" id="pw" required autocomplete="current-password"></label>
          <p class="error" id="err"></p>
          <button class="btn primary block">เข้าสู่ระบบ</button>
          ${Store.remote ? '' : '<p class="small muted">โหมดออฟไลน์ใช้รหัสผ่านเริ่มต้น <code>clarinerd</code> เปลี่ยนได้ในหน้าตั้งค่า</p>'}
        </form>
        <p class="small muted center">ยังไม่มีบัญชีครู? <a href="#/teachers">สมัครฟรี</a></p>
      </main>`;
    document.getElementById('tForm').onsubmit = async (e) => {
      e.preventDefault();
      const err = document.getElementById('err');
      try {
        const r = await Store.adminLogin(document.getElementById('em')?.value || '', document.getElementById('pw').value);
        if (!r.ok) { err.textContent = r.reason; return; }
        go((window.CN_PAGES || {})['admin/home'] ? '#/admin/home' : '#/admin/codes');
      } catch (x) { err.textContent = 'เชื่อมต่อไม่สำเร็จ ลองใหม่อีกครั้ง'; }
    };
  }

  /* =========================================================
     หน้าเลือกคอร์ส
     ========================================================= */
  function bestScores(code) {
    const best = {};
    Store.attemptsFor(code).forEach((a) => {
      const k = a.courseId + '/' + a.setId;
      const p = pct(a.score, a.total);
      if (!(k in best) || p > best[k]) best[k] = p;
    });
    return best;
  }
  const allSets = (course) => course.units.flatMap((u) => u.sets);

  function pageCourses() {
    const rec = requireStudent(); if (!rec) return;
    const best = bestScores(rec.code);
    const cards = COURSES.map((c) => {
      const open = rec.courses.includes(c.id);
      const sets = allSets(c);
      const done = sets.filter((s) => (c.id + '/' + s.id) in best).length;
      const status = !open ? '<span class="tag lock">ยังไม่ได้ลงทะเบียน</span>' : c.comingSoon ? '<span class="tag soon">เนื้อหากำลังมาเร็ว ๆ นี้</span>' : `<span class="tag">${done}/${sets.length} ชุดที่ทำแล้ว</span>`;
      const inner = `<div class="cc-bar"></div><span class="cc-kicker">คอร์ส</span><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p>${status}
        ${open && !c.comingSoon ? `<div class="progress"><i style="width:${pct(done, sets.length)}%"></i></div>` : ''}`;
      return open && !c.comingSoon
        ? `<a class="card course-card" style="--c:${c.color}" href="#/course/${c.id}">${inner}</a>`
        : `<div class="card course-card disabled" style="--c:${c.color}">${inner}${!open ? '<p class="small muted">ติดต่อครูเพื่อเปิดคอร์สนี้</p>' : ''}</div>`;
    }).join('');
    $app.innerHTML = `${studentNav(rec)}
      <main>
        <div class="page-head"><p class="eyebrow">ห้องเรียนของฉัน</p><h1>สวัสดี ${esc(rec.name)}</h1>
        <p class="muted">เลือกคอร์สที่ต้องการเรียน ${rec.expires ? `· รหัสใช้ได้ถึง ${fmtDate(rec.expires)}${PAY() && rec.expires <= Store.addDays(7) ? ` · <a href="#/buy/renew/${encodeURIComponent(rec.code)}">ต่ออายุอีก 30 วัน</a>` : ''}` : ''}</p></div>
        <div class="dash">${streakHTML(Store.attemptsFor(rec.code))}${boardHTML(rec)}</div>
        ${window.CN_HOOKS && window.CN_HOOKS.studentHome ? window.CN_HOOKS.studentHome(rec) : ''}
        ${nextHTML(rec, best)}
        <div class="grid courses">${cards}</div>
        ${(window.NEWS || []).length ? `<section class="card news-card"><h2>ใหม่สัปดาห์นี้</h2>${newsHTML(1)}<p class="small"><a href="#/news">ดูอัปเดตทั้งหมด →</a></p></section>` : ''}
      </main>${footer()}`;
  }

  /* =========================================================
     หน้าคอร์ส (บทเรียน + ชุดแบบฝึกหัด)
     ========================================================= */
  function pageCourse(id) {
    const rec = requireStudent(); if (!rec) return;
    const c = courseById(id);
    if (!c || !rec.courses.includes(id) || c.comingSoon) return go('#/courses');
    const best = bestScores(rec.code), read = readSet(rec.code);
    // u.part = หัวข้อกลุ่มบท (เช่น Grade 1 · Grade 2 ในคอร์ส ABRSM G1–4) แสดงเมื่อเริ่มกลุ่มใหม่
    const units = c.units.map((u, i) => `${u.part && (i === 0 || c.units[i - 1].part !== u.part) ? `<h2 class="unit-part" style="--c:${c.color}">${esc(u.part)}</h2>` : ''}
      <section class="card unit">
        <div class="unit-head"><span class="num" style="background:${c.color}">${i + 1}</span>
          <div><h2>${esc(u.title)}</h2><p class="muted">${esc(u.desc || '')}</p></div></div>
        ${u.lesson ? `<a class="learn-step ${read.has(c.id + '/' + u.id) ? 'done' : ''}" href="#/lesson/${c.id}/${u.id}"><span class="ls-n">${read.has(c.id + '/' + u.id) ? '✓' : '1'}</span><div><b>เรียนก่อน: อ่านบทเรียนของบทนี้</b><span class="small muted">${read.has(c.id + '/' + u.id) ? 'อ่านแล้ว · เปิดทบทวนได้ทุกเมื่อ' : `ใช้เวลาประมาณ ${readMin(u.lesson)} นาที มีภาพโน้ตประกอบ และคำถามเช็กความเข้าใจท้ายบท`}</span></div><span class="go">${read.has(c.id + '/' + u.id) ? 'ทบทวน' : 'เริ่มเรียน'} →</span></a>` : ''}
        <ul class="sets">${u.sets.map((s) => {
          const b = best[c.id + '/' + s.id];
          const n = countQuestions(s);
          return `<li><div><b>${esc(s.title)}</b><span class="small muted"> · ${n} ข้อ${s.timeLimitMin ? ` · ${s.timeLimitMin} นาที` : ''}${s.desc ? ' · ' + esc(s.desc) : ''}</span>
            ${b !== undefined ? `<span class="score-pill ${scoreClass(b)}">ดีที่สุด ${b}%</span>` : ''}</div>
            <div class="set-btns">${s.exam ? '' : `<a class="btn ghost" href="#/learn/${c.id}/${s.id}">ดูตัวอย่าง</a><button class="btn" data-play="${c.id}|${s.id}|practice">ฝึก</button>`}
            <button class="btn ${s.exam ? 'primary' : 'ghost'}" data-play="${c.id}|${s.id}|exam">${s.exam ? 'เริ่มสอบ' : 'สอบ'}</button></div></li>`;
        }).join('')}</ul>
      </section>`).join('');
    $app.innerHTML = `${studentNav(rec)}
      <main>
        <a class="back" href="#/courses">← คอร์สทั้งหมด</a>
        <div class="page-head" style="--c:${c.color}"><h1 class="accent-title">${esc(c.title)}</h1><p class="muted">${esc(c.desc)}</p>
        <ol class="path"><li><b>เรียน</b><span>อ่านบทเรียนของบท</span></li><li><b>ดูตัวอย่าง</b><span>โจทย์ 3 ข้อพร้อมวิธีคิด</span></li><li><b>ฝึก</b><span>เฉลยทันทีทีละข้อ ผิดแล้วได้ฝึกซ้ำ</span></li><li><b>สอบ</b><span>ทำครบแล้วดูคะแนน</span></li></ol>
        <p class="small muted">ทำตามลำดับนี้ในแต่ละบท ครูเห็นผลทั้งโหมดฝึกและโหมดสอบ</p></div>
        ${c.examInfo ? `<a class="card info-card" href="#/info/${c.id}" style="--c:${c.color}"><div><h2>ข้อมูลการสอบ ${esc(c.short)}</h2><p class="muted small">รูปแบบข้อสอบ การสมัคร วันสอบ สิ่งที่ต้องเตรียม กฎในห้องสอบ และเคล็ดลับ</p></div><span class="go">→</span></a>` : ''}
        ${(() => {
          const w = weakTags(rec.code, c.id);
          return `<section class="card weak-card"><div><h2>ฝึกจุดอ่อน</h2><p class="small muted">${w.length
            ? `จากผลที่ทำมา หัวข้อที่ควรฝึกเพิ่ม: ${w.map(([t, v]) => `<b>${esc(t)}</b> (ถูก ${pct(v.ok, v.n)}%)`).join(' · ')}`
            : 'ระบบจะเลือกหัวข้อที่ทำผิดบ่อยมาให้ฝึกซ้ำโดยอัตโนมัติ ทำแบบฝึกหัดสัก 1–2 ชุดก่อนแล้วปุ่มนี้จะใช้ได้'}</p></div>
            <button class="btn primary" data-play="${c.id}|weak|practice" ${w.length ? '' : 'disabled'}>เริ่มฝึก 15 ข้อ</button></section>`;
        })()}
        ${units}
      </main>${watermark(rec)}`;
    // ภาพโน้ตในสรุปบทเรียน — วาดตอนเปิดบทเรียน (ขนาดพอดีความกว้างจริง)
    const drawLesson = (root) => root.querySelectorAll('.lesson-staff:not([data-done])').forEach((el) => {
      try { Music.renderStaff(el, JSON.parse(el.dataset.n)); el.dataset.done = '1'; } catch (e) { el.remove(); }
    });
    $app.querySelectorAll('details.lesson').forEach((d) => { if (d.open) drawLesson(d); d.addEventListener('toggle', () => { if (d.open) drawLesson(d); }); });
  }

  /* ---------- เรียนก่อนฝึก: หน้าบทเรียน + เช็กความเข้าใจ · หน้าตัวอย่างพร้อมวิธีคิด ---------- */
  const readKey = (code) => 'cn_read_' + code;
  function readSet(code) { try { return new Set(JSON.parse(localStorage.getItem(readKey(code)) || '[]')); } catch (e) { return new Set(); } }
  function markRead(code, id) { const r = readSet(code); if (r.has(id)) return; r.add(id); try { localStorage.setItem(readKey(code), JSON.stringify([...r])); } catch (e) {} }
  const readMin = (html) => Math.max(2, Math.round(String(html || '').replace(/<[^>]+>/g, '').length / 450));
  /** สุ่มโจทย์ตัวอย่างจากชุด: เลือกให้ต่างหัวข้อกันเท่าที่ทำได้ */
  function sampleFrom(sets, n) {
    const out = [], seen = new Set(), tags = new Set();
    for (let round = 0; round < 2 && out.length < n; round++) {
      for (const st of sets) {
        if (out.length >= n) break;
        let qs = []; try { qs = buildQuestions(st); } catch (e) { qs = []; }
        for (const q of qs) {
          const k = qKey(q);
          if (seen.has(k) || (round === 0 && tags.has(q.tag))) continue;
          seen.add(k); tags.add(q.tag); out.push(q);
          if (out.length >= n || round === 0) break;
        }
      }
    }
    return out;
  }
  function pageLesson(cid, uid) {
    // ครู (บัญชีครู) เปิดบทเรียนได้ทุกคอร์ส เพื่ออ่านเตรียมสอน ฉายหน้าห้อง หรือพิมพ์แจก · นักเรียนเปิดได้เฉพาะคอร์สที่มีสิทธิ์
    const sess = Store.session(), teacher = !!(sess && sess.type === 'admin');
    const rec = teacher ? null : requireStudent(); if (!teacher && !rec) return;
    const c = courseById(cid);
    if (!c || (!teacher && !rec.courses.includes(cid)) || c.comingSoon) return go(teacher ? '#/admin/teach' : '#/courses');
    const idx = c.units.findIndex((x) => x.id === uid), u = c.units[idx];
    if (!u || !u.lesson) return go(teacher ? '#/admin/teach' : '#/course/' + cid);
    const sets = u.sets.filter((x) => !x.exam), first = sets[0] || u.sets[0];
    const qs = sampleFrom(sets, 3);
    PV = { id: 'lesson', qs, resp: qs.map(() => null), key: teacher ? null : cid + '/' + uid, code: teacher ? null : rec.code, plain: true };
    const nextU = c.units[idx + 1], prevU = idx > 0 ? c.units[idx - 1] : null, plan = planOf(cid, uid);
    const goal = ((window.LESSON_GOALS || {})[cid] || {})[uid]; // ต้นบท: จบบทนี้แล้วทำอะไรได้ (data/goals.js)
    $app.innerHTML = `${teacher ? adminNav('teach') : studentNav(rec)}
      <main class="lesson-page">
        <a class="back" href="${teacher ? '#/admin/teach' : '#/course/' + cid}">← ${esc(teacher ? 'สอน' : (c.short || c.title))}</a>
        <div class="page-head" style="--c:${c.color}"><p class="eyebrow">${teacher ? esc(c.short || c.title) + ' · ' : ''}บทที่ ${idx + 1} · เรียนก่อนฝึก</p><h1 class="accent-title">${esc(u.title)}</h1>${u.desc ? `<p class="muted">${esc(u.desc)}</p>` : ''}
          <p class="small muted">อ่านประมาณ ${readMin(u.lesson)} นาที${qs.length ? ` · ท้ายบทมีคำถามเช็กความเข้าใจ ${qs.length} ข้อ` : ''}</p>
          ${goal ? `<p class="lesson-goal"><span>จบบทนี้แล้ว</span>${esc(goal)}</p>` : ''}</div>
        ${teacher ? `<section class="card teacher-tools"><p class="small muted" style="margin:0 0 8px"><b>โหมดครู</b> นี่คือบทเรียนที่นักเรียนอ่านก่อนฝึก ใช้อ่านเตรียมสอน ฉายหน้าห้องทีละขั้น หรือพิมพ์แจกได้</p>
          <div class="row">${plan ? `<a class="btn" href="#/plan/${cid}/${uid}">แผนการสอนบทนี้</a>` : ''}${first ? `<button class="btn" data-teach="class|${cid}|${first.id}">สอนหน้าห้อง</button><button class="btn" data-teach="sheet|${cid}|${first.id}">ใบงาน</button>` : ''}<button class="btn primary" id="lessonPrint">พิมพ์ / บันทึก PDF</button></div></section>` : ''}
        <section class="card"><div class="lesson-body">${u.lesson}</div></section>
        ${qs.length ? `<section class="card"><h2>เช็กความเข้าใจ</h2><p class="muted small">ลองตอบจากที่เพิ่งอ่าน ไม่เก็บคะแนน ตอบแล้วเห็นเฉลยและวิธีคิดทันที ถ้าตอบไม่ได้ให้เลื่อนขึ้นไปอ่านส่วนนั้นอีกรอบ</p>
          ${qs.map((q, i) => `<div class="pv-q" id="pv${i}"></div>`).join('')}<p class="center small muted" id="pvScore"></p></section>` : ''}
        ${teacher ? `<section class="trial pv-cta"><div><b>บทเรียนของคอร์สนี้</b> ${c.units.filter((x) => x.lesson).length} บท</div>
          <span class="row">${prevU && prevU.lesson ? `<a class="btn" href="#/lesson/${cid}/${prevU.id}">← บทก่อนหน้า</a>` : ''}${nextU && nextU.lesson ? `<a class="btn primary" href="#/lesson/${cid}/${nextU.id}">บทถัดไป →</a>` : `<a class="btn primary" href="#/admin/teach">กลับไปหน้าสอน</a>`}</span></section>`
        : `<section class="trial pv-cta"><div><b>อ่านจบแล้ว</b> ${first ? (first.exam ? `พร้อมแล้วไปทำ “${esc(first.title)}” ได้เลย จับเวลาและเก็บคะแนน` : `ไปต่อที่ “${esc(first.title)}” ดูตัวอย่างพร้อมวิธีคิดก่อน หรือเริ่มฝึกเลยก็ได้`) : nextU ? 'ไปบทถัดไปได้เลย' : ''}</div>
          <span class="row">${first && !first.exam ? `<a class="btn" href="#/learn/${cid}/${first.id}" data-read="${cid}/${uid}">ดูตัวอย่าง</a>` : ''}${first ? `<button class="btn primary" data-read="${cid}/${uid}" data-play="${cid}|${first.id}|${first.exam ? 'exam' : 'practice'}">${first.exam ? 'เริ่มสอบ' : 'เริ่มฝึก'}</button>` : `<a class="btn primary" data-read="${cid}/${uid}" href="#/course/${cid}">กลับไปที่คอร์ส</a>`}</span></section>`}
      </main>${teacher ? '' : watermark(rec)}`;
    $app.querySelectorAll('.lesson-staff:not([data-done])').forEach((el) => { try { Music.renderStaff(el, JSON.parse(el.dataset.n)); el.dataset.done = '1'; } catch (e) { el.remove(); } });
    qs.forEach((_, i) => pvDraw(i));
    if (rec) $app.querySelectorAll('[data-read]').forEach((b) => b.addEventListener('click', () => markRead(rec.code, b.dataset.read)));
    const pr = document.getElementById('lessonPrint'); if (pr) pr.onclick = () => window.print();
    if (window.CN_HOOKS && window.CN_HOOKS.lessonRendered) window.CN_HOOKS.lessonRendered({ cid, uid, teacher, course: c, unit: u, idx, rec, first, nextU });
  }
  function pageLearn(cid, sid) {
    const rec = requireStudent(); if (!rec) return;
    const f = findSet(cid, sid);
    if (!f || !rec.courses.includes(cid) || f.course.comingSoon) return go('#/courses');
    const qs = sampleFrom([f.set], 3);
    if (!qs.length) return go('#/course/' + cid);
    PV = { id: 'learn', qs, resp: qs.map((q) => q.answer), plain: true, demo: true };
    $app.innerHTML = `${studentNav(rec)}
      <main class="lesson-page">
        <a class="back" href="#/course/${cid}">← ${esc(f.course.short || f.course.title)}</a>
        <div class="page-head" style="--c:${f.course.color}"><p class="eyebrow">ดูตัวอย่างก่อนฝึก</p><h1 class="accent-title">${esc(f.set.title)}</h1>
          <p class="muted">โจทย์ ${qs.length} ข้อจากชุดนี้ พร้อมคำตอบและวิธีคิดทีละขั้น อ่านให้เข้าใจว่าโจทย์ถามอะไรและคิดอย่างไร แล้วค่อยเริ่มฝึกเอง</p></div>
        ${f.unit.lesson ? `<p class="small"><a href="#/lesson/${cid}/${f.unit.id}">ยังไม่ได้อ่านบทเรียนของบทนี้? อ่านก่อน →</a></p>` : ''}
        ${qs.map((q, i) => `<section class="card"><p class="eyebrow">ตัวอย่างที่ ${i + 1}</p><div class="pv-q" id="pv${i}"></div></section>`).join('')}
        <section class="trial pv-cta"><div><b>เข้าใจวิธีคิดแล้ว</b> ลองทำเองในโหมดฝึก ตอบแล้วเห็นเฉลยทันทีทุกข้อ</div>
          <span class="row"><a class="btn" href="#/learn/${cid}/${sid}" data-again="1">ดูตัวอย่างชุดใหม่</a><button class="btn primary" data-play="${cid}|${sid}|practice">เริ่มฝึก</button></span></section>
      </main>${watermark(rec)}`;
    qs.forEach((_, i) => pvDraw(i));
    const again = $app.querySelector('[data-again]'); if (again) again.onclick = (e) => { e.preventDefault(); window.scrollTo(0, 0); pageLearn(cid, sid); };
  }

  /* =========================================================
     สร้างชุดคำถาม
     ========================================================= */
  const v2 = () => !!(Store.isV2 && Store.isV2());
  // src.tags = หัวข้อใหญ่ · src.subs = หัวข้อย่อยในบท (q.sub) เช่น 'grouping', 'rests'
  const srcMatch = (src) => (q) => (!src.tags || src.tags.includes(q.tag)) && (!src.subs || src.subs.includes(q.sub));
  function countQuestions(set) {
    return set.source.reduce((n, src) => n + (src.n ?? (v2() ? Store.bankCount(src.bank, src.tags) : (BANKS[src.bank] || []).filter(srcMatch(src)).length)), 0);
  }
  function buildQuestions(set) {
    const out = [];
    set.source.forEach((src) => {
      if (src.bank) {
        const pool = (BANKS[src.bank] || []).filter(srcMatch(src));
        Music.shuffle(pool).slice(0, src.n ?? pool.length).forEach((q) => out.push({ ...q, part: src.part }));
      } else if (src.gen) {
        const seen = new Set();
        for (let i = 0, tries = 0; i < src.n && tries < src.n * 20; tries++) {
          const q = Music.GEN[Music.pick(src.gen)]();
          const key = q.q + JSON.stringify(q.notation || q.audio) + q.c[0] + (q.input ? q.input.kind : ''); // โจทย์ลงมือทำสองแบบของโน้ตตัวเดียวกัน (กดคีย์ · วางโน้ต) นับเป็นคนละข้อ
          if (seen.has(key)) continue;
          seen.add(key); out.push({ ...q, part: src.part }); i++;
        }
      }
    });
    // ข้อสอบรวมให้สลับลำดับ แต่ข้อฟังเสียงไว้ท้าย (เหมือนสอบจริงที่แยกตอนฟัง)
    // set.ordered = แบ่งเป็นตอน (part 1, 2, …) เหมือนสนามจริง สลับเฉพาะข้อภายในตอนเดียวกัน
    const ordered = set.ordered
      ? [...new Set(out.map((q) => q.part))].sort().flatMap((pt) => Music.shuffle(out.filter((q) => q.part === pt)))
      : set.exam ? [...Music.shuffle(out.filter((q) => !q.audio)), ...Music.shuffle(out.filter((q) => q.audio))] : Music.shuffle(out);
    return ordered.map(prepare);
  }
  /** สลับลำดับตัวเลือก (c[0] = ข้อถูก) */
  function prepare(q) {
    const order = Music.shuffle(q.c.map((_, i) => i));
    return { ...q, choices: order.map((i) => q.c[i]), answer: order.indexOf(0) };
  }
  const qKey = (q) => q.id || q.q + JSON.stringify(q.notation || q.audio) + q.c[0] + (q.input ? q.input.kind : '');

  /* ---------- ระบบฝึกซ้ำ: หาโจทย์ “หัวข้อเดียวกัน” จากคลังและตัวสร้างของคอร์สนั้น ---------- */
  let GEN_TAG = null;
  function genTag(name) {
    if (!GEN_TAG) GEN_TAG = {};
    if (!(name in GEN_TAG)) { try { GEN_TAG[name] = Music.GEN[name]().tag; } catch (e) { GEN_TAG[name] = null; } }
    return GEN_TAG[name];
  }
  function courseSources(course) {
    const banks = new Set(), gens = new Set();
    allSets(course).forEach((s) => s.source.forEach((src) => { if (src.bank) banks.add(src.bank); if (src.gen) src.gen.forEach((g) => gens.add(g)); }));
    return { banks: [...banks], gens: [...gens] };
  }
  function similarQuestion(course, tag, used) {
    const { banks, gens } = courseSources(course);
    const pool = banks.flatMap((b) => BANKS[b] || []).filter((q) => q.tag === tag && !used.has(q.id));
    const g = gens.filter((n) => genTag(n) === tag);
    // ถ้ามีตัวสร้างโจทย์ ให้สุ่มสลับกับคลัง เพื่อไม่ให้คลังหมดเร็ว
    if (g.length && (!pool.length || Math.random() < 0.5)) {
      for (let t = 0; t < 15; t++) { const q = Music.GEN[Music.pick(g)](); if (q.tag === tag && !used.has(qKey(q))) return q; }
    }
    if (pool.length) return { ...Music.pick(pool) };
    return null;
  }
  /** สถิติรายหัวข้อของนักเรียนในคอร์สนี้ → หัวข้อที่อ่อน (ถูกน้อยกว่า 80%) */
  function weakTags(code, courseId) {
    const course = courseById(courseId);
    if (!course) return [];
    // เฉพาะหัวข้อที่ยังมีโจทย์อยู่ในคอร์ส (กันกรณีครูเปลี่ยนชื่อหัวข้อ แล้วผลเก่ายังใช้ชื่อเดิม)
    const { banks, gens } = courseSources(course);
    const live = new Set([...banks.flatMap((b) => (v2() ? Store.bankTags(b) : (BANKS[b] || []).map((q) => q.tag))), ...gens.map(genTag)]);
    const items = Store.attemptsFor(code).filter((a) => a.courseId === courseId).flatMap((a) => a.items).filter((x) => live.has(x.tag));
    return tagBreakdown(items).filter(([, v]) => v.n >= 2 && v.ok / v.n < 0.8).slice(0, 3);
  }
  function buildWeakSet(code, course) {
    const weak = weakTags(code, course.id);
    if (!weak.length) return null;
    const used = new Set(), qs = [];
    for (let i = 0, miss = 0; qs.length < 15 && miss < 30; i++) {
      const tag = weak[i % weak.length][0];
      const q = similarQuestion(course, tag, used);
      if (!q) { miss++; continue; }
      used.add(qKey(q)); qs.push(prepare(q));
    }
    return { set: { id: 'weak', title: 'ฝึกจุดอ่อน: ' + weak.map(([t]) => t).join(', ') }, qs };
  }

  function findSet(courseId, setId) {
    const c = courseById(courseId);
    for (const u of c?.units || []) for (const s of u.sets) if (s.id === setId) return { course: c, unit: u, set: s };
    return null;
  }

  let starting = false;
  async function startPlay(courseId, setId, mode) {
    if (starting) return;
    // v2: ดึงข้อสอบของชุดนี้จากเซิร์ฟเวอร์ก่อน (เซิร์ฟเวอร์ไม่ส่งทั้งคลังให้เบราว์เซอร์)
    if (v2()) {
      const course = courseById(courseId);
      let sources;
      if (setId === 'weak') {
        const rec = requireStudent(); if (!rec) return;
        const tags = weakTags(rec.code, courseId).map(([t]) => t);
        sources = courseSources(course).banks.filter((b) => Store.bankTags(b).some((t) => tags.includes(t))).map((b) => ({ bank: b, tags, n: 30 }));
      } else {
        const f0 = findSet(courseId, setId); if (!f0) return;
        sources = f0.set.source.filter((x) => x.bank).map((x) => ({ ...x, n: mode === 'exam' && x.n ? x.n : undefined }));
      }
      if (sources.length) {
        starting = true;
        $app.insertAdjacentHTML('beforeend', '<div class="loading-veil"><div class="loading"><span></span>กำลังเตรียมข้อสอบ…</div></div>');
        try { await Store.fetchQuestions(courseId, setId, sources); }
        catch (err) {
          document.querySelector('.loading-veil')?.remove(); starting = false;
          return alert(/rate_limited/.test(err.message) ? 'วันนี้ทำแบบฝึกหัดครบจำนวนที่กำหนดแล้ว พักก่อนแล้วกลับมาพรุ่งนี้นะ' : 'โหลดข้อสอบไม่สำเร็จ ลองใหม่อีกครั้ง');
        }
        document.querySelector('.loading-veil')?.remove(); starting = false;
      }
    }
    let f, qs;
    if (setId === 'weak') {
      const rec = requireStudent(); if (!rec) return;
      const course = courseById(courseId);
      const w = buildWeakSet(rec.code, course);
      if (!w) return alert('ยังไม่พบหัวข้อที่อ่อน ลองทำแบบฝึกหัดชุดอื่นก่อนสัก 1–2 ชุดนะ');
      f = { course, set: w.set }; qs = w.qs; mode = 'practice';
    } else {
      f = findSet(courseId, setId); if (!f) return;
      qs = buildQuestions(f.set);
    }
    PLAY = {
      courseId, setId, mode, course: f.course, set: f.set, qs, idx: 0, extra: 0,
      used: new Set(qs.map(qKey)),
      resp: Array(qs.length).fill(null), start: Date.now(),
      limit: mode === 'exam' ? (f.set.timeLimitMin || Math.max(5, Math.ceil(qs.length * 1.2))) * 60 : null,
    };
    go('#/play');
  }

  /* =========================================================
     หน้าทำแบบฝึกหัด
     ========================================================= */
  function pagePlay() {
    const rec = requireStudent(); if (!rec) return;
    if (!PLAY) return go('#/courses');
    const P = PLAY, q = P.qs[P.idx], exam = P.mode === 'exam';
    const answered = P.resp[P.idx] !== null;
    const reveal = !exam && answered;
    const nDone = P.resp.filter((r) => r !== null).length;

    const choices = q.choices.map((ch, i) => {
      let cls = '';
      if (reveal) cls = i === q.answer ? 'right' : i === P.resp[P.idx] ? 'wrong' : 'dim';
      else if (P.resp[P.idx] === i) cls = 'picked';
      return `<button class="choice ${cls}" data-choice="${i}" ${reveal ? 'disabled' : ''}><span class="letter">${'กขคงจฉ'[i] || i + 1}</span><span>${esc(ch)}</span></button>`;
    }).join('');

    const tin = tapIn(q, P.resp[P.idx], { reveal, attr: (j) => ({ choice: j }) });
    const last = P.idx === P.qs.length - 1;
    let nav;
    if (exam) {
      nav = `<div class="play-nav">
        <button class="btn ghost" data-act="prev" ${P.idx === 0 ? 'disabled' : ''}>← ก่อนหน้า</button>
        ${last ? '<button class="btn primary" data-act="submit">ส่งคำตอบ</button>' : '<button class="btn primary" data-act="next">ถัดไป →</button>'}
      </div>
      <div class="qgrid">${P.qs.map((_, i) => `<button class="${i === P.idx ? 'cur' : ''} ${P.resp[i] !== null ? 'done' : ''}" data-jump="${i}">${i + 1}</button>`).join('')}</div>
      <p class="center"><button class="link" data-act="submit">ส่งคำตอบ (ทำแล้ว ${nDone}/${P.qs.length} ข้อ)</button></p>`;
    } else {
      nav = reveal ? `<div class="feedback ${P.resp[P.idx] === q.answer ? 'ok' : 'no'}">
          <b>${P.resp[P.idx] === q.answer ? '✓ ถูกต้อง!' : '✗ ยังไม่ถูก คำตอบคือ “' + esc(q.choices[q.answer]) + '”'}</b>
          ${explainHTML(q, true, !!tin)}
          ${P.added && P.added[P.idx] ? '<p class="retry-note">+ เพิ่มโจทย์เรื่องนี้ให้ฝึกซ้ำอีก 1 ข้อ</p>' : ''}
          ${askBoxHTML('p' + P.idx, playAskPayload(P, q))}</div>
        <div class="play-nav"><span></span><button class="btn primary" data-act="${last ? 'submit' : 'next'}">${last ? 'ดูผลคะแนน' : 'ข้อต่อไป →'}</button></div>` : '';
    }

    $app.innerHTML = `${header(`<button class="link" data-act="quit">✕ ออกจากแบบฝึกหัด</button>`)}
      <main class="play${P.set.kid ? ' kid' : ''}">
        <div class="play-top">
          <div><p class="small muted">${esc(P.course.short)} · ${esc(P.set.title)} · ${exam ? 'โหมดสอบ' : 'โหมดฝึก'}</p>
          <p class="qcount">ข้อ ${P.idx + 1} / ${P.qs.length}</p></div>
          ${P.limit ? `<div class="timer" id="timer">--:--</div>` : ''}
        </div>
        <div class="progress"><i style="width:${pct(exam ? nDone : P.idx + (answered ? 1 : 0), P.qs.length)}%;background:${P.course.color}"></i></div>
        <article class="card question">
          ${q.part ? `<span class="tag part">ตอนที่ ${q.part}</span> ` : ''}<span class="tag">${esc(q.tag)}</span>${q.retry ? ' <span class="tag retry">ฝึกซ้ำ</span>' : ''}
          <h2>${esc(qText(q))}</h2>
          ${P.set.kid && window.speechSynthesis ? '<button class="btn say" data-act="say">🔊 ฟังคำถาม</button>' : ''}
          ${qStaff(q) ? '<div class="staff" id="staff"></div>' : ''}
          ${q.audio ? '<div class="audio-box"><button class="btn audio" data-act="listen">▶ ฟังเสียง</button><span class="small muted">กดฟังซ้ำได้</span></div>' : ''}
          ${tin || `<div class="choices">${choices}</div>`}
        </article>
        ${nav}
      </main>${watermark(rec)}`;
    if (qStaff(q)) Music.renderStaff(document.getElementById('staff'), q.notation);
    if (reveal) renderExImages(q);
    if (P.limit) startTimer();
  }

  function startTimer() {
    clearInterval(timerId);
    const tick = () => {
      if (!PLAY) return clearInterval(timerId);
      const left = PLAY.limit - Math.floor((Date.now() - PLAY.start) / 1000);
      const el = document.getElementById('timer');
      if (el) { el.textContent = '⏱ ' + fmtDur(Math.max(0, left)); el.classList.toggle('warn', left < 120); }
      if (left <= 0) { clearInterval(timerId); alert('หมดเวลา! ระบบจะส่งคำตอบให้อัตโนมัติ'); finishPlay(); }
    };
    tick(); timerId = setInterval(tick, 1000);
  }

  async function finishPlay() {
    const rec = requireStudent(); if (!rec || !PLAY) return;
    clearInterval(timerId); Music.stop();
    const P = PLAY;
    const items = P.qs.map((q, i) => ({
      tag: q.tag, part: q.part, q: qText(q), e: q.e || '', ex: q.ex ? { qAlt: (TAP() && TAP().usable(q) && q.input.qAlt) || q.ex.qAlt, th: q.ex.th, en: q.ex.en, why: q.ex.why, whyEn: q.ex.whyEn, whyTitle: q.ex.whyTitle, whyTitleEn: q.ex.whyTitleEn, tip: q.ex.tip, tipEn: q.ex.tipEn } : undefined,
      chosen: P.resp[i] === null ? null : q.choices[P.resp[i]],
      correct: q.choices[q.answer], ok: P.resp[i] === q.answer,
    }));
    let a;
    try {
      a = await Store.addAttempt({
        code: rec.code, name: rec.name, courseId: P.courseId, setId: P.setId, setTitle: P.set.title, mode: P.mode,
        score: items.filter((x) => x.ok).length, total: items.length, durSec: Math.round((Date.now() - P.start) / 1000), items,
      });
    } catch (err) {
      alert('ส่งคำตอบไม่สำเร็จ (อินเทอร์เน็ตอาจหลุด) กรุณากด “ส่งคำตอบ” อีกครั้ง คำตอบยังอยู่ครบ');
      return;
    }
    PLAY = null;
    go('#/result/' + a.id);
  }

  /* =========================================================
     หน้าผลคะแนน
     ========================================================= */
  function tagBreakdown(items) {
    const t = {};
    items.forEach((x) => { t[x.tag] = t[x.tag] || { ok: 0, n: 0 }; t[x.tag].n++; if (x.ok) t[x.tag].ok++; });
    return Object.entries(t).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
  }
  function breakdownHTML(items) {
    return `<div class="breakdown">${tagBreakdown(items).map(([tag, v]) => {
      const p = pct(v.ok, v.n);
      return `<div class="brow"><span>${esc(tag)}</span><div class="bar"><i class="${scoreClass(p)}" style="width:${Math.max(p, 3)}%"></i></div><b>${v.ok}/${v.n}</b></div>`;
    }).join('')}</div>`;
  }
  let REVIEW_CTX = null;
  function reviewHTML(items, onlyWrong) {
    return `<ol class="review">${items.map((x, i) => (onlyWrong && x.ok) ? '' : `
      <li class="${x.ok ? 'ok' : 'no'}" value="${i + 1}"><p><span class="tag">${esc(x.tag)}</span> ${esc(x.q)}</p>
      <p class="small">${x.ok ? '✓' : '✗'} ตอบ: <b>${x.chosen === null ? '(ไม่ได้ตอบ)' : esc(x.chosen)}</b>${x.ok ? '' : ` · เฉลย: <b>${esc(x.correct)}</b>`}</p>
      ${x.e || x.ex ? `<details class="small"><summary>ดูคำอธิบาย</summary>${explainHTML(x, false)}</details>` : ''}
      ${REVIEW_CTX ? askBoxHTML('r' + i, { courseId: REVIEW_CTX.courseId, setId: REVIEW_CTX.setId, qId: null, snapshot: { course: REVIEW_CTX.course, set: REVIEW_CTX.set, tag: x.tag, q: x.q, correct: x.correct, chosen: x.chosen, explain: x.ex ? (x.ex.th || x.e || '') : (x.e || '') } }) : ''}</li>`).join('')}</ol>`;
  }

  function pageResult(id) {
    const rec = requireStudent(); if (!rec) return;
    const a = Store.attemptById(id);
    if (!a || a.code !== rec.code) return go('#/me');
    const p = pct(a.score, a.total), c = courseById(a.courseId);
    REVIEW_CTX = { courseId: a.courseId, setId: a.setId, course: c?.short || '', set: a.setTitle };
    const msg = p >= 80 ? 'เยี่ยมมาก เก็บความแม่นนี้ไว้นะ' : p >= 50 ? 'ดีแล้ว ฝึกจุดที่พลาดอีกนิด' : 'ไม่เป็นไร อ่านสรุปบทเรียนแล้วลองใหม่อีกรอบ';
    $app.innerHTML = `${studentNav(rec)}
      <main>
        <a class="back" href="#/course/${a.courseId}">← กลับไปที่คอร์ส</a>
        <section class="card result-hero">
          <div class="ring ${scoreClass(p)}" style="--p:${p}"><span>${p}%</span></div>
          <div><p class="small muted">${esc(c?.short || '')} · ${esc(a.setTitle)} · ${a.mode === 'exam' ? 'โหมดสอบ' : 'โหมดฝึก'}</p>
          <h1>${a.score} / ${a.total} คะแนน</h1><p>${msg}</p><p class="small muted">ใช้เวลา ${fmtDur(a.durSec)} นาที</p>
          ${window.CN_HOOKS && window.CN_HOOKS.resultActions ? window.CN_HOOKS.resultActions(a, rec) : `<div class="row"><button class="btn primary" data-play="${a.courseId}|${a.setId}|${a.mode}">ทำอีกครั้ง</button>${weakTags(rec.code, a.courseId).length ? `<button class="btn" data-play="${a.courseId}|weak|practice">ฝึกจุดอ่อน</button>` : ''}<a class="btn ghost" href="#/course/${a.courseId}">เลือกชุดอื่น</a></div>`}${certOK(a) ? `<p class="cert-link"><a href="#/cert/${a.id}">รับเกียรติบัตรของการทดสอบนี้ →</a></p>` : ''}</div>
        </section>
        ${gainHTML(a, Store.attemptsFor(rec.code))}
        ${window.CN_HOOKS && window.CN_HOOKS.resultReport ? window.CN_HOOKS.resultReport(a, rec) : ''}
        <section class="card"><h2>คะแนนแยกตามหัวข้อ</h2>${breakdownHTML(a.items)}</section>
        <section class="card"><h2>ทบทวนคำตอบ</h2>
          <label class="toggle"><input type="checkbox" id="onlyWrong"> แสดงเฉพาะข้อที่ผิด</label>
          <div id="rev">${reviewHTML(a.items, false)}</div></section>
      </main>`;
    document.getElementById('onlyWrong').onchange = (e) => { document.getElementById('rev').innerHTML = reviewHTML(a.items, e.target.checked); };
  }

  function pageMe() {
    const rec = requireStudent(); if (!rec) return;
    const list = Store.attemptsFor(rec.code).slice().reverse();
    $app.innerHTML = `${studentNav(rec)}
      <main><div class="page-head"><h1>ผลของฉัน</h1><p class="muted">ทำไปแล้ว ${list.length} ครั้ง${list.length ? ' · <a href="#/report">รายงานผล 30 วัน (พิมพ์ให้ผู้ปกครองได้) →</a>' : ''}</p></div>
      ${streakHTML(list)}
      ${list.length ? `<section class="card"><table class="tbl"><thead><tr><th>วันที่</th><th>ชุด</th><th>โหมด</th><th>คะแนน</th></tr></thead><tbody>
        ${list.map((a) => `<tr class="click" data-href="#/result/${a.id}"><td>${fmtDateTime(a.date)}</td><td>${esc(courseById(a.courseId)?.short || '')} · ${esc(a.setTitle)}</td><td>${a.mode === 'exam' ? 'สอบ' : 'ฝึก'}</td><td><span class="score-pill ${scoreClass(pct(a.score, a.total))}">${a.score}/${a.total}</span></td></tr>`).join('')}
      </tbody></table></section>` : '<section class="card empty">ยังไม่มีผล ลองเริ่มทำแบบฝึกหัดชุดแรกได้เลย <a href="#/courses">ไปที่คอร์ส →</a></section>'}
      </main>`;
  }

  /* =========================================================
     หน้าถามครู (นักเรียน)
     ========================================================= */
  function qSnapshotHTML(s, id) {
    if (!s || !s.q) return '';
    return `<div class="qa-q">
      <p class="small muted">${esc([s.course, s.set, s.tag].filter(Boolean).join(' · '))}</p>
      <p><b>${esc(s.q)}</b></p>
      ${s.notation ? `<div class="staff qa-staff" id="${id}"></div>` : ''}${s.audio ? '<p class="small muted">(โจทย์ฟังเสียง)</p>' : ''}
      ${s.correct ? `<p class="small">ตอบ: <b>${s.chosen == null ? '(ไม่ได้ตอบ)' : esc(s.chosen)}</b> · เฉลย: <b>${esc(s.correct)}</b></p>` : ''}
    </div>`;
  }
  function renderSnapshots(list) {
    list.forEach((q, i) => { const el = document.getElementById('qs' + i); if (el && q.snapshot && q.snapshot.notation) Music.renderStaff(el, q.snapshot.notation); });
  }
  function pageQuestions() {
    const rec = requireStudent(); if (!rec) return;
    const ready = Store.questionsReady ? Store.questionsReady() : true;
    const list = Store.myQuestions(rec.code);
    const courses = COURSES.filter((c) => rec.courses.includes(c.id));
    ASK.g = null;
    $app.innerHTML = `${studentNav(rec)}
      <main>
        <div class="page-head"><p class="eyebrow">กล่องถามครู</p><h1>ถามครูดรีม</h1>
        <p class="muted">สงสัยข้อไหน กด “ถามครู” ใต้เฉลยได้เลย หรือพิมพ์ถามเรื่องอื่นด้านล่าง ครูจะตอบกลับในหน้านี้</p></div>
        ${!ready ? '<section class="card"><p>ระบบถามครูยังไม่เปิดใช้งาน กรุณาแจ้งครู</p></section>' : `
        <section class="card">
          <h2>ถามเรื่องอื่น</h2>
          <form id="gForm">
            <select id="gCourse">${courses.map((c) => `<option value="${c.id}">${esc(c.short || c.title)}</option>`).join('')}</select>
            <textarea id="gMsg" rows="3" maxlength="1000" placeholder="เช่น ควรเริ่มอ่านเรื่องไหนก่อน หรือเรื่องที่ยังไม่เข้าใจในบทเรียน" required style="margin-top:10px"></textarea>
            <p class="error" id="gErr"></p>
            <button class="btn primary">ส่งถึงครู</button>
          </form>
        </section>
        <h2 style="margin-top:28px">คำถามของฉัน <span class="muted small">(${list.length})</span></h2>
        ${list.length ? list.map((q, i) => `
          <article class="card qa-card ${q.answer ? (q.seen ? 'done' : 'new') : 'wait'}">
            <div class="row between"><span class="status ${q.answer ? 'on' : 'off'}">${q.answer ? (q.seen ? 'ครูตอบแล้ว' : 'คำตอบใหม่') : 'รอครูตอบ'}</span><span class="small muted">${fmtDateTime(q.date)}</span></div>
            ${qSnapshotHTML(q.snapshot, 'qs' + i)}
            <p class="qa-msg"><span class="small muted">คำถามของฉัน</span><br>${nl(q.message)}</p>
            ${q.answer ? `<div class="qa-answer"><span class="small">ครูดรีมตอบ · ${fmtDateTime(q.answeredAt)}</span><p>${nl(q.answer)}</p></div>` : ''}
          </article>`).join('') : '<section class="card empty">ยังไม่มีคำถาม ลองกด “ถามครู” ใต้เฉลยของข้อที่สงสัยดูนะ</section>'}`}
      </main>${footer()}`;
    renderSnapshots(list);
    const f = document.getElementById('gForm');
    if (f) f.onsubmit = async (e) => {
      e.preventDefault();
      const btn = f.querySelector('.btn'), msg = document.getElementById('gMsg').value.trim();
      if (!msg) return;
      btn.disabled = true; btn.textContent = 'กำลังส่ง…';
      try {
        const cid = document.getElementById('gCourse').value, c = courseById(cid);
        await Store.askQuestion(rec.code, { courseId: cid, setId: null, qId: null, snapshot: { course: c?.short || '', set: 'คำถามทั่วไป' }, message: msg });
        pageQuestions();
      } catch (x) {
        document.getElementById('gErr').textContent = /rate_limited/.test(x.message) ? 'วันนี้ส่งคำถามครบ 30 ข้อแล้ว ลองใหม่พรุ่งนี้นะ' : 'ส่งไม่สำเร็จ ลองใหม่อีกครั้ง';
        btn.disabled = false; btn.textContent = 'ส่งถึงครู';
      }
    };
    if (list.some((q) => q.answer && !q.seen)) Store.markAnswersSeen(rec.code).catch(() => {});
  }

  /* =========================================================
     หน้าข้อมูลการสอบ
     ========================================================= */
  function pageInfo(id) {
    const rec = requireStudent(); if (!rec) return;
    const c = courseById(id);
    if (!c || !c.examInfo || !rec.courses.includes(id)) return go('#/courses');
    $app.innerHTML = `${studentNav(rec)}
      <main>
        <a class="back" href="#/course/${c.id}">← กลับไปที่คอร์ส</a>
        <div class="page-head" style="--c:${c.color}"><p class="eyebrow">ข้อมูลการสอบ</p><h1 class="accent-title">${esc(c.title)}</h1>
        <p class="muted">ทุกอย่างที่ต้องรู้นอกจากเนื้อหา อ่านให้ครบก่อนวันสอบ · ข้อมูลตรวจสอบล่าสุด ${esc(c.examInfo.checked)}</p></div>
        <article class="card info-body" style="--c:${c.color}">${c.examInfo.html}</article>
      </main>`;
    $app.querySelectorAll('.toc a').forEach((a) => a.onclick = (e) => { e.preventDefault(); document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' }); });
  }

  /* =========================================================
     ฝั่งครู: รหัสนักเรียน
     ========================================================= */
  function codeStatus(c) {
    if (!c.active) return '<span class="status off">ปิดใช้งาน</span>';
    if (c.expires && c.expires < Store.today()) return '<span class="status off">หมดอายุ</span>';
    return '<span class="status on">ใช้งานได้</span>';
  }
  function shareText(c) {
    return `รหัสเข้าเรียน Clarinerd ของ ${c.name}\nรหัส: ${c.code}\nคอร์ส: ${c.courses.map((id) => courseById(id)?.short).join(', ')}\nใช้ได้ถึง: ${c.expires ? fmtDate(c.expires) : 'ไม่มีวันหมดอายุ'}\nเข้าเรียนที่: ${siteURL()}`;
  }

  const staffName = (id) => { const s = (Store.staff && Store.staff()) || []; const x = s.find((a) => a.user_id === id); return x ? x.name || x.email : '—'; };
  /** ครูสมาชิก: รายชื่อนักเรียนที่ผูกกับตัวเอง (ดูได้อย่างเดียว เจ้าของเป็นคนออกรหัส) */
  function pageMyStudents() {
    const list = Store.codes(), att = Store.attempts();
    $app.innerHTML = `${adminNav('codes')}
      <main>
        <div class="page-head"><h1>นักเรียนของฉัน</h1><p class="muted">${window.CN_PAGES && window.CN_PAGES['admin/groups'] ? 'นักเรียนที่เข้ากลุ่มของครูด้วยรหัสกลุ่ม และนักเรียนที่ครูดรีมผูกให้ จะขึ้นในรายชื่อนี้' : `นักเรียนสมัครสมาชิก Clarinerd (เดือนละ ${PRICE} บาท) แล้วแจ้งชื่อครูตอนสมัคร ครูดรีมจะผูกนักเรียนเข้ามาในรายชื่อนี้ให้`}</p></div>
        ${window.CN_PAGES && window.CN_PAGES['admin/groups'] ? '<section class="trial pv-cta"><div><b>เพิ่มนักเรียนเอง</b> ตั้งกลุ่มในแท็บ “กลุ่ม” แล้วส่งรหัสกลุ่มให้นักเรียนใส่ที่หน้าห้องเรียนของตัวเอง ถ้านักเรียนยังไม่มีรหัสเข้าเรียน ส่งข้อความชวนสมัครให้ก่อน</div><span class="row"><a class="btn primary" href="#/admin/groups">ไปที่กลุ่ม</a><button class="btn" id="invCopy">คัดลอกข้อความชวนสมัคร</button></span></section>' : '<section class="trial pv-cta"><div><b>ให้นักเรียนสมัครอย่างไร</b> ส่งข้อความนี้ให้นักเรียนหรือผู้ปกครอง แล้วให้บอกชื่อครูตอนทัก LINE</div><button class="btn primary" id="invCopy">คัดลอกข้อความชวนนักเรียน</button></section>'}
        <section class="card">
          <h2>รายชื่อ (${list.length})</h2>
          ${list.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ชื่อ</th><th>คอร์ส</th><th>ใช้ได้ถึง</th><th>สถานะ</th><th>ทำแล้ว</th><th></th></tr></thead><tbody>
          ${list.map((c) => `<tr><td><b>${esc(c.name)}</b></td><td class="small">${c.courses.map((x) => esc(courseById(x)?.short || x)).join(', ')}</td><td>${c.expires ? fmtDate(c.expires) : 'ไม่หมดอายุ'}</td><td>${codeStatus(c)}</td>
            <td><a href="#/admin/student/${encodeURIComponent(c.code)}">${att.filter((a) => a.code === c.code).length} ครั้ง</a></td>
            <td class="actions"><a href="#/admin/report/${encodeURIComponent(c.code)}">รายงาน 30 วัน</a></td></tr>`).join('')}
          </tbody></table></div>` : `<p class="muted">${window.CN_PAGES && window.CN_PAGES['admin/groups'] ? 'ยังไม่มีนักเรียน ตั้งกลุ่มแล้วส่งรหัสกลุ่มให้นักเรียน เมื่อนักเรียนใส่รหัสกลุ่ม รายชื่อจะขึ้นที่นี่' : 'ยังไม่มีนักเรียนที่ผูกกับบัญชีนี้ เมื่อนักเรียนสมัครและแจ้งชื่อครูแล้ว รายชื่อจะขึ้นที่นี่'}</p>`}
        </section>
      </main>`;
    const me = ((Store.staff && Store.staff()) || []).find((a) => a.role === 'teacher');
    const site = siteURL();
    document.getElementById('invCopy').onclick = (e) => copyText(e.target, `ครูใช้เว็บ Clarinerd ให้ฝึกทำข้อสอบดนตรีและส่งการบ้าน\nสมัครสมาชิก ${PRICE} บาทต่อเดือน เข้าได้ทุกคอร์ส\n1) ดูตัวอย่างที่ ${site}\n2) ทัก LINE k.kaewta19 แล้วบอกว่าเป็นนักเรียนของ${me && me.name ? ' ' + me.name : 'ครูคนไหน'}\nเมื่อได้รหัสแล้ว ครูจะเห็นคะแนนและการบ้านในระบบ`);
  }
  function pageAdminCodes() {
    if (!requireAdmin()) return;
    if (Store.role && Store.role() === 'teacher') return pageMyStudents();
    const tCol = Store.role && Store.role() === 'owner' && Store.staff && Store.staff() && Store.staff().length > 1;
    const staffAll = tCol ? Store.staff() : [], ownerId = (staffAll.find((a) => a.role === 'owner') || {}).user_id || '';
    const tOpts = (sel) => staffAll.map((a) => `<option value="${a.user_id}" ${a.user_id === (sel || ownerId) ? 'selected' : ''}>${esc(a.role === 'owner' ? 'ไม่มีครู (ดรีมดูแลเอง)' : a.name || a.email)}</option>`).join('');
    const list = Store.codes();
    const att = Store.attempts();
    $app.innerHTML = `${adminNav('codes')}
      <main>
        <div class="page-head"><h1>รหัสนักเรียน</h1><p class="muted">สร้างรหัสให้นักเรียน แล้วส่งรหัสให้นักเรียนทาง LINE (สมาชิก ${PRICE} บาทต่อเดือน เมื่อนักเรียนโอนแล้วตั้งวันหมดอายุ ${CODE_DAYS} วัน)${tCol ? ' ถ้านักเรียนบอกว่าเรียนกับครูสมาชิกคนไหน ให้เลือกชื่อครูในช่อง “ครูผู้ดูแล” ครูคนนั้นจะเห็นคะแนนของนักเรียน' : ''}</p></div>
        <section class="card">
          <h2>สร้างรหัสใหม่</h2>
          <form id="newCode" class="form-grid">
            <label>ชื่อนักเรียน<input id="nName" required placeholder="เช่น น้องมิว ม.6"></label>
            <label>ใช้ได้ถึงวันที่<input id="nExp" type="date" required min="${Store.addDays(0)}" max="${Store.addDays(CODE_MAX)}" value="${Store.addDays(CODE_DAYS)}"><span class="small muted"><button type="button" class="link" data-exp="7">7 วัน</button> · <button type="button" class="link" data-exp="30">1 เดือน</button> · <button type="button" class="link" data-exp="90">3 เดือน</button></span></label>
            <fieldset><legend>เปิดคอร์ส</legend>${COURSES.map((c) => `<label class="check"><input type="checkbox" name="nc" value="${c.id}" ${c.id === 'tpat22' ? 'checked' : ''}> ${esc(c.title)}</label>`).join('')}</fieldset>
            ${tCol ? `<label>ครูผู้ดูแล<select id="nTeacher">${tOpts(ownerId)}</select></label>` : ''}
            <label>หมายเหตุ (นักเรียนไม่เห็น)<input id="nNote" placeholder="เช่น โอนแล้ว 5 พ.ย."></label>
            <button class="btn primary">สร้างรหัส</button>
          </form>
          <div id="newOut"></div>
        </section>
        <section class="card">
          <div class="row between"><h2>รายชื่อทั้งหมด (${list.length})</h2><input id="q" class="search" placeholder="ค้นหาชื่อหรือรหัส"></div>
          <div class="tbl-wrap"><table class="tbl" id="codeTbl"><thead><tr><th>ชื่อ</th>${tCol ? '<th>ครู</th>' : ''}<th>รหัส</th><th>คอร์ส</th><th>ใช้ได้ถึง</th><th>สถานะ</th><th>ทำแล้ว</th><th></th></tr></thead><tbody>
          ${list.map((c) => `<tr data-row="${esc((c.name + ' ' + c.code).toLowerCase())}">
            <td><b>${esc(c.name)}</b>${c.nick ? `<br><span class="small muted">ชื่อบนกระดาน: ${esc(c.nick)}</span>` : ''}${c.note ? `<br><span class="small muted">${esc(c.note)}</span>` : ''}</td>
            ${tCol ? `<td><select class="mini-sel" data-teacher-of="${esc(c.code)}">${tOpts(c.teacherId)}</select></td>` : ''}
            <td><code>${esc(c.code)}</code></td>
            <td>${COURSES.map((x) => `<label class="mini"><input type="checkbox" data-course="${esc(c.code)}|${x.id}" ${c.courses.includes(x.id) ? 'checked' : ''}>${esc(x.short)}</label>`).join('')}</td>
            <td><input type="date" class="mini-date" data-exp-of="${esc(c.code)}" max="${Store.addDays(CODE_MAX)}" value="${c.expires || ''}"></td>
            <td>${codeStatus(c)}</td>
            <td><a href="#/admin/student/${encodeURIComponent(c.code)}">${att.filter((a) => a.code === c.code).length} ครั้ง</a></td>
            <td class="actions"><button class="link" data-copy="${esc(c.code)}">คัดลอกข้อความ</button>
              <button class="link" data-toggle="${esc(c.code)}">${c.active ? 'ปิด' : 'เปิด'}</button>
              <button class="link danger" data-del="${esc(c.code)}">ลบ</button></td></tr>`).join('')}
          </tbody></table></div>
        </section>
      </main>`;

    const exp = document.getElementById('nExp');
    document.querySelectorAll('[data-exp]').forEach((b) => b.onclick = () => { const n = +b.dataset.exp; exp.value = n ? Store.addDays(n) : ''; });
    document.getElementById('newCode').onsubmit = async (e) => {
      e.preventDefault();
      const courses = [...document.querySelectorAll('input[name=nc]:checked')].map((x) => x.value);
      if (!courses.length) return alert('เลือกอย่างน้อย 1 คอร์ส');
      let c;
      try { c = await Store.createCode({ name: document.getElementById('nName').value.trim(), courses, expires: capExp(exp.value), note: document.getElementById('nNote').value.trim(), teacherId: (document.getElementById('nTeacher') || {}).value || null }); }
      catch (err) { return alert('สร้างรหัสไม่สำเร็จ: ' + err.message); }
      pageAdminCodes();
      document.getElementById('newOut').innerHTML = `<div class="new-code"><p>สร้างรหัสให้ <b>${esc(c.name)}</b> แล้ว</p><p class="big-code">${esc(c.code)}</p>
        <textarea readonly rows="5">${esc(shareText(c))}</textarea><button class="btn" data-copy="${esc(c.code)}">คัดลอกข้อความส่งนักเรียน</button></div>`;
      bindCopy();
    };
    document.getElementById('q').oninput = (e) => {
      const v = e.target.value.toLowerCase();
      document.querySelectorAll('#codeTbl tbody tr').forEach((tr) => tr.style.display = tr.dataset.row.includes(v) ? '' : 'none');
    };
    const safe = (fn) => async (...args) => { try { await fn(...args); } catch (err) { alert('บันทึกไม่สำเร็จ: ' + err.message); pageAdminCodes(); } };
    document.querySelectorAll('[data-course]').forEach((cb) => cb.onchange = safe(async () => {
      const [code, cid] = cb.dataset.course.split('|');
      const c = Store.findCode(code);
      const courses = cb.checked ? [...new Set([...c.courses, cid])] : c.courses.filter((x) => x !== cid);
      await Store.updateCode(code, { courses });
    }));
    document.querySelectorAll('[data-exp-of]').forEach((inp) => inp.onchange = safe(async () => { await Store.updateCode(inp.dataset.expOf, { expires: capExp(inp.value) }); pageAdminCodes(); }));
    document.querySelectorAll('[data-teacher-of]').forEach((sel) => sel.onchange = safe(async () => { await Store.updateCode(sel.dataset.teacherOf, { teacher_id: sel.value }); }));
    document.querySelectorAll('[data-toggle]').forEach((b) => b.onclick = safe(async () => { const c = Store.findCode(b.dataset.toggle); await Store.updateCode(c.code, { active: !c.active }); pageAdminCodes(); }));
    document.querySelectorAll('[data-del]').forEach((b) => b.onclick = safe(async () => {
      const c = Store.findCode(b.dataset.del);
      if (confirm(`ลบรหัสของ “${c.name}” ใช่ไหม?\n(ผลคะแนนเดิมยังเก็บไว้ แต่นักเรียนจะเข้าใช้ไม่ได้อีก)`)) { await Store.deleteCode(c.code); pageAdminCodes(); }
    }));
    bindCopy();
  }
  function bindCopy() {
    document.querySelectorAll('[data-copy]').forEach((b) => b.onclick = async () => {
      const t = shareText(Store.findCode(b.dataset.copy));
      try { await navigator.clipboard.writeText(t); b.textContent = 'คัดลอกแล้ว ✓'; } catch (e) { prompt('คัดลอกข้อความนี้', t); }
    });
  }

  /* =========================================================
     ฝั่งครู: ผลคะแนน
     ========================================================= */
  function pageAdminResults() {
    if (!requireAdmin()) return;
    const att = Store.attempts();
    const codes = Store.codes();
    const rows = codes.map((c) => {
      const mine = att.filter((a) => a.code === c.code);
      const sc = mine.reduce((s, a) => s + a.score, 0), tot = mine.reduce((s, a) => s + a.total, 0);
      const items = mine.flatMap((a) => a.items);
      const weak = tagBreakdown(items).filter(([, v]) => v.n >= 3 && v.ok / v.n < 0.6).slice(0, 2).map(([t]) => t);
      const last = mine.length ? mine[mine.length - 1].date : null;
      return { c, n: mine.length, p: tot ? pct(sc, tot) : null, weak, last };
    }).sort((a, b) => (b.last || '').localeCompare(a.last || ''));
    const recent = att.slice(-15).reverse();
    const todayStr = Store.today(), noon = (k) => new Date(k + 'T12:00:00').getTime(), nowDay = noon(dayKey(new Date()));
    const away = rows.filter((r) => r.c.active !== false && (!r.c.expires || r.c.expires >= todayStr)).map((r) => {
      const from = r.last ? dayKey(r.last) : (r.c.created || null);
      return { ...r, gone: from ? Math.round((nowDay - noon(from)) / 864e5) : null, streak: streakOf(att.filter((a) => a.code === r.c.code)).n };
    }).filter((r) => r.gone !== null && r.gone >= 3).sort((a, b) => a.gone - b.gone);
    FOLLOW = {};
    away.forEach((r) => { FOLLOW[r.c.code] = r.last
      ? `สวัสดี ${r.c.name} ไม่ได้เข้ามาฝึกใน Clarinerd ${r.gone} วันแล้วนะ วันนี้ลองทำสัก 1 ชุดก็พอ ใช้เวลาประมาณ 10 นาที${r.weak.length ? ' ดรีมแนะนำเรื่อง “' + r.weak[0] + '” ที่ยังพลาดบ่อย' : ''}\nเข้าได้ที่ ${siteURL()} ด้วยรหัสเดิม ติดตรงไหนกดถามครูใต้เฉลยได้เลย`
      : `สวัสดี ${r.c.name} รหัสเข้า Clarinerd ที่ดรีมส่งให้ยังไม่ได้ลองใช้เลยนะ ลองเข้าไปทำชุดแรกดู ใช้เวลาประมาณ 10 นาที\nเข้าได้ที่ ${siteURL()} รหัส ${r.c.code} ติดตรงไหนทักดรีมได้เลย`; });
    const followCard = `<section class="card"><h2>ควรทักตาม <span class="badge">${away.length}</span></h2>
      <p class="muted small">นักเรียนที่รหัสยังใช้ได้ แต่ไม่ได้เข้ามาฝึก 3 วันขึ้นไป กด “คัดลอกข้อความ” แล้วไปวางใน LINE ของนักเรียนได้เลย</p>
      ${away.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ชื่อ</th><th>หายไป</th><th>ฝึกล่าสุด</th><th>ควรทบทวน</th><th></th></tr></thead><tbody>
        ${away.map((r) => `<tr><td><b>${esc(r.c.name)}</b><br><code class="small">${esc(r.c.code)}</code></td><td><span class="score-pill ${r.gone >= 7 ? 'low' : 'mid'}">${r.gone} วัน</span></td><td class="small">${r.last ? fmtDateTime(r.last) : 'ยังไม่เคยเข้า'}</td><td>${r.weak.map((w) => `<span class="tag warn">${esc(w)}</span>`).join(' ') || '<span class="muted">—</span>'}</td><td><button class="btn" data-act="copy-follow" data-code="${esc(r.c.code)}">คัดลอกข้อความ</button></td></tr>`).join('')}
      </tbody></table></div>` : '<p class="muted">ไม่มีใครหายไปเกิน 3 วัน</p>'}</section>`;
    $app.innerHTML = `${adminNav('results')}
      <main>
        <div class="page-head"><h1>ผลคะแนนนักเรียน</h1><p class="muted">ทั้งหมด ${att.length} ครั้ง จากนักเรียน ${codes.length} คน</p></div>
        ${followCard}
        <section class="card"><h2>ภาพรวมรายคน</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>ชื่อ</th><th>ทำแล้ว</th><th>คะแนนเฉลี่ย</th><th>หัวข้อที่ควรทบทวน</th><th>ล่าสุด</th></tr></thead><tbody>
          ${rows.map((r) => `<tr class="click" data-href="#/admin/student/${encodeURIComponent(r.c.code)}"><td><b>${esc(r.c.name)}</b><br><code class="small">${esc(r.c.code)}</code></td><td>${r.n} ครั้ง</td>
            <td>${r.p === null ? '—' : `<span class="score-pill ${scoreClass(r.p)}">${r.p}%</span>`}</td><td>${r.weak.map((w) => `<span class="tag warn">${esc(w)}</span>`).join(' ') || '<span class="muted">—</span>'}</td><td>${r.last ? fmtDateTime(r.last) : '—'}</td></tr>`).join('')}
        </tbody></table></div></section>
        <section class="card"><h2>ทำล่าสุด</h2>${recent.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>เวลา</th><th>นักเรียน</th><th>ชุด</th><th>โหมด</th><th>คะแนน</th></tr></thead><tbody>
          ${recent.map((a) => `<tr class="click" data-href="#/admin/attempt/${a.id}"><td>${fmtDateTime(a.date)}</td><td>${esc(a.name)}</td><td>${esc(courseById(a.courseId)?.short || '')} · ${esc(a.setTitle)}</td><td>${a.mode === 'exam' ? 'สอบ' : 'ฝึก'}</td><td><span class="score-pill ${scoreClass(pct(a.score, a.total))}">${a.score}/${a.total}</span></td></tr>`).join('')}
        </tbody></table></div>` : '<p class="muted">ยังไม่มีนักเรียนทำแบบฝึกหัด</p>'}</section>
      </main>`;
  }

  /* ---------- รายงานผล 30 วัน (พิมพ์ให้ผู้ปกครอง) · เกียรติบัตร · ตามการบ้าน ---------- */
  function reportHTML(name, all, back, teacher) {
    const since = dayBack(29); since.setHours(0, 0, 0, 0);
    const list = all.filter((a) => new Date(a.date) >= since);
    const items = list.flatMap((a) => a.items), ok = items.filter((x) => x.ok).length;
    const days = new Set(list.map((a) => dayKey(a.date))).size, st = streakOf(all);
    const tb = tagBreakdown(items).filter(([, v]) => v.n >= 3);
    const weak = tb.filter(([, v]) => v.ok / v.n < 0.7).slice(0, 4), strong = tb.slice().reverse().filter(([, v]) => v.ok / v.n >= 0.8).slice(0, 4);
    const byC = {}; list.forEach((a) => { const k = a.courseId; byC[k] = byC[k] || { n: 0, s: 0, t: 0, sets: new Set() }; byC[k].n++; byC[k].s += a.score; byC[k].t += a.total; byC[k].sets.add(a.setId); });
    const exams = list.filter((a) => a.mode === 'exam').slice(-6).reverse();
    const half = (from, to) => { const x = list.filter((a) => { const d = new Date(a.date); return d >= from && d < to; }); const t = x.reduce((n, a) => n + a.total, 0); return t ? pct(x.reduce((n, a) => n + a.score, 0), t) : null; };
    const mid = dayBack(14); mid.setHours(0, 0, 0, 0); const p1 = half(since, mid), p2 = half(mid, new Date(Date.now() + 864e5));
    const trend = p1 === null || p2 === null ? '' : p2 - p1 >= 5 ? `ความแม่นยำ 15 วันหลังสูงขึ้นจาก ${p1}% เป็น ${p2}%` : p1 - p2 >= 5 ? `ความแม่นยำ 15 วันหลังลดลงจาก ${p1}% เป็น ${p2}% ควรทบทวนหัวข้อที่อ่อนก่อนไปต่อ` : `ความแม่นยำคงที่ประมาณ ${p2}%`;
    const tl = (rows) => rows.map(([t, v]) => `<tr><td>${esc(t)}</td><td>${v.ok}/${v.n}</td><td>${pct(v.ok, v.n)}%</td></tr>`).join('');
    return `<div class="sheet-bar"><a class="link" href="${back}">← กลับ</a><span class="row"><button class="btn primary" data-act="sh-print">พิมพ์ / บันทึก PDF</button></span></div>
      <main class="sheet plan report">
        <header class="sheet-head"><div><span>รายงานผลการฝึก 30 วัน</span><b>${esc(name)}</b></div>
          <div class="sheet-name"><span>${fmtDate(dayKey(since))} – ${fmtDate(dayKey(new Date()))}</span><span>Clarinerd</span></div></header>
        ${list.length ? `<div class="rep-stats"><div><b>${days}</b><span>วันที่ฝึก จาก 30 วัน</span></div><div><b>${list.length}</b><span>ชุดที่ทำ</span></div><div><b>${items.length}</b><span>ข้อที่ตอบ</span></div><div><b>${pct(ok, items.length)}%</b><span>ตอบถูก</span></div><div><b>${st.best}</b><span>วันติดต่อกันสูงสุด</span></div></div>
        ${trend ? `<p class="rep-trend">${trend}</p>` : ''}
        <h3>แยกตามคอร์ส</h3><table class="plan-t"><thead><tr><th>คอร์ส</th><th>ทำกี่ครั้ง</th><th>ชุดที่ทำแล้ว</th><th>คะแนนเฉลี่ย</th></tr></thead><tbody>${Object.entries(byC).map(([k, v]) => { const c = courseById(k); return `<tr><td>${esc(c ? c.title : k)}</td><td>${v.n}</td><td>${v.sets.size}${c ? ' จาก ' + allSets(c).length : ''}</td><td>${pct(v.s, v.t)}%</td></tr>`; }).join('')}</tbody></table>
        <div class="rep-cols"><div><h3>ทำได้ดี</h3>${strong.length ? `<table class="plan-t"><tbody>${tl(strong)}</tbody></table>` : '<p>ยังไม่มีหัวข้อที่ตอบถูกถึง 80%</p>'}</div>
          <div><h3>ควรฝึกเพิ่ม</h3>${weak.length ? `<table class="plan-t"><tbody>${tl(weak)}</tbody></table>` : '<p>ไม่มีหัวข้อที่ต่ำกว่า 70%</p>'}</div></div>
        ${exams.length ? `<h3>ผลโหมดสอบล่าสุด</h3><table class="plan-t"><thead><tr><th>วันที่</th><th>ชุด</th><th>คะแนน</th></tr></thead><tbody>${exams.map((a) => `<tr><td>${fmtDate(dayKey(a.date))}</td><td>${esc(courseById(a.courseId)?.short || '')} · ${esc(a.setTitle)}</td><td>${a.score}/${a.total} (${pct(a.score, a.total)}%)</td></tr>`).join('')}</tbody></table>` : ''}
        <h3>แนะนำสำหรับเดือนถัดไป</h3><ul>${weak.length ? `<li>ฝึกหัวข้อ ${weak.map(([t]) => `“${esc(t)}”`).join(' ')} ด้วยปุ่ม “ฝึกจุดอ่อน” ในหน้าคอร์ส</li>` : '<li>ลองทำชุดถัดไปของคอร์ส หรือทำข้อสอบจับเวลา</li>'}<li>${days >= 20 ? 'ฝึกสม่ำเสมอดีมาก รักษาจังหวะนี้ไว้' : days >= 8 ? 'เพิ่มเป็นวันเว้นวัน ครั้งละ 10 นาที จะจำได้นานกว่าฝึกครั้งเดียวนาน ๆ' : 'ตั้งเป้าฝึกสัปดาห์ละ 3 วัน วันละ 1 ชุด'}</li></ul>`
        : '<p>ยังไม่มีผลการฝึกในช่วง 30 วันนี้</p>'}
        ${teacher ? '<h3 class="plan-note-h">ความเห็นครู</h3><div class="plan-note"><i></i><i></i><i></i></div>' : ''}
        <footer class="sheet-foot">Clarinerd · kaewtahongsa-jpg.github.io/clarinerd · คำนวณจากผลที่บันทึกในระบบ ณ วันที่พิมพ์</footer>
      </main>`;
  }
  function pageReport() { const rec = requireStudent(); if (!rec) return; $app.innerHTML = reportHTML(rec.name, Store.attemptsFor(rec.code), '#/me', false); }
  function pageAdminReport(code) {
    if (!requireAdmin()) return; code = decodeURIComponent(code);
    const c = Store.findCode(code), mine = Store.attemptsFor(code);
    $app.innerHTML = reportHTML(c?.name || mine[0]?.name || code, mine, '#/admin/student/' + encodeURIComponent(code), true);
  }
  const certOK = (a) => { const f = findSet(a.courseId, a.setId); return a.mode === 'exam' && f && f.set.exam && a.total >= 15 && a.score / a.total >= 0.8; };
  function pageCert(id) {
    const rec = requireStudent(); if (!rec) return;
    const a = Store.attemptById(id); if (!a || a.code !== rec.code || !certOK(a)) return go('#/me');
    const c = courseById(a.courseId);
    $app.innerHTML = `<div class="sheet-bar"><a class="link" href="#/result/${a.id}">← กลับ</a><span class="row"><button class="btn primary" data-act="sh-print">พิมพ์ / บันทึก PDF</button></span></div>
      <main class="sheet cert" style="--c:${c.color}"><div class="cert-in">
        <p class="cert-brand"><i></i>Clarinerd</p><p class="cert-k">เกียรติบัตร</p><p>มอบให้เพื่อแสดงว่า</p>
        <h1>${esc(rec.name)}</h1>
        <p>ผ่านการทดสอบ</p><h2>${esc(a.setTitle)}</h2><p>คอร์ส ${esc(c.title)}</p>
        <p class="cert-score">${a.score} / ${a.total} คะแนน (${pct(a.score, a.total)}%)</p>
        <p class="cert-date">${fmtDate(dayKey(a.date))}</p>
        <p class="cert-foot">เกียรติบัตรนี้ออกโดย Clarinerd สำหรับแบบทดสอบในเว็บ kaewtahongsa-jpg.github.io/clarinerd ไม่ใช่ผลสอบของหน่วยงานจัดสอบ</p>
      </div></main>`;
  }
  function copyText(btn, msg) {
    const label = btn.textContent, done = () => { btn.textContent = 'คัดลอกแล้ว ✓'; setTimeout(() => { btn.textContent = label; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(done, () => prompt('คัดลอกข้อความนี้', msg)); else prompt('คัดลอกข้อความนี้', msg);
  }
  let HW = null;
  function pageAdminHomework() {
    if (!requireAdmin()) return;
    const cs = COURSES.filter((c) => !c.comingSoon);
    if (!HW || !courseById(HW.c)) HW = { c: cs[0].id, s: allSets(cs[0])[0].id, d: dayKey(dayBack(7)) };
    const c = courseById(HW.c), sets = allSets(c); if (!sets.some((x) => x.id === HW.s)) HW.s = sets[0].id;
    const set = sets.find((x) => x.id === HW.s), from = new Date(HW.d + 'T00:00:00'), today = Store.today();
    const att = Store.attempts().filter((a) => a.courseId === HW.c && a.setId === HW.s && new Date(a.date) >= from);
    const rows = Store.codes().filter((k) => k.courses.includes(HW.c) && k.active !== false && (!k.expires || k.expires >= today)).map((k) => {
      const mine = att.filter((a) => a.code === k.code), best = mine.length ? Math.max(...mine.map((a) => pct(a.score, a.total))) : null;
      return { k, n: mine.length, best, last: mine.length ? mine[mine.length - 1].date : null };
    }).sort((a, b) => (a.n ? 1 : 0) - (b.n ? 1 : 0) || a.k.name.localeCompare(b.k.name, 'th'));
    const done = rows.filter((r) => r.n), avg = done.length ? Math.round(done.reduce((n, r) => n + r.best, 0) / done.length) : null;
    const site = siteURL();
    const assign = `การบ้าน Clarinerd\nคอร์ส ${c.short || c.title} ชุด “${set.title}”\nทำในโหมดฝึกให้ได้ 80% ขึ้นไป ทำซ้ำได้หลายรอบ ครูเห็นคะแนนที่ดีที่สุด\nเข้าที่ ${site} แล้วใส่รหัสของตัวเอง`;
    const remind = `ยังไม่เห็นการบ้านชุด “${set.title}” (${c.short || c.title}) ของ: ${rows.filter((r) => !r.n).map((r) => r.k.name).join(', ')}\nทำได้ที่ ${site} ใช้เวลาประมาณ 10 นาที`;
    $app.innerHTML = `${adminNav('homework')}
      <main><div class="page-head"><h1>การบ้าน</h1><p class="muted">เลือกชุดที่สั่ง แล้วดูว่าใครทำแล้ว ใครยังไม่ทำ และได้คะแนนดีที่สุดเท่าไร นับจากวันที่สั่ง</p></div>
      <section class="card hw-pick"><label>คอร์ส<select id="hwC">${cs.map((x) => `<option value="${x.id}" ${x.id === HW.c ? 'selected' : ''}>${esc(x.short || x.title)}</option>`).join('')}</select></label>
        <label>ชุดฝึก<select id="hwS">${c.units.map((u) => u.sets.length ? `<optgroup label="${esc(u.title)}">${u.sets.map((x) => `<option value="${x.id}" ${x.id === HW.s ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}</optgroup>` : '').join('')}</select></label>
        <label>สั่งเมื่อ<input type="date" id="hwD" value="${HW.d}" max="${dayKey(new Date())}"></label></section>
      <section class="card"><div class="row between hw-top"><h2>${done.length} / ${rows.length} คนทำแล้ว${avg === null ? '' : ` · เฉลี่ย ${avg}%`}</h2>
        <span class="row"><button class="btn primary" id="hwA">คัดลอกข้อความสั่งงาน</button>${rows.length > done.length ? '<button class="btn" id="hwR">คัดลอกข้อความตามคนที่ยังไม่ทำ</button>' : ''}</span></div>
        ${rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ชื่อ</th><th>สถานะ</th><th>คะแนนดีที่สุด</th><th>ทำกี่รอบ</th><th>ล่าสุด</th></tr></thead><tbody>
          ${rows.map((r) => `<tr class="click" data-href="#/admin/student/${encodeURIComponent(r.k.code)}"><td><b>${esc(r.k.name)}</b></td><td>${r.n ? '<span class="score-pill good">ทำแล้ว</span>' : '<span class="score-pill low">ยังไม่ทำ</span>'}</td><td>${r.best === null ? '—' : `<span class="score-pill ${scoreClass(r.best)}">${r.best}%</span>`}</td><td>${r.n || '—'}</td><td class="small">${r.last ? fmtDateTime(r.last) : '—'}</td></tr>`).join('')}
        </tbody></table></div>` : '<p class="muted">ยังไม่มีนักเรียนที่เปิดคอร์สนี้ ไปที่ “รหัสนักเรียน” เพื่อเปิดคอร์สให้ก่อน</p>'}</section></main>`;
    document.getElementById('hwC').onchange = (e) => { HW.c = e.target.value; HW.s = allSets(courseById(HW.c))[0].id; pageAdminHomework(); };
    document.getElementById('hwS').onchange = (e) => { HW.s = e.target.value; pageAdminHomework(); };
    document.getElementById('hwD').onchange = (e) => { if (e.target.value) { HW.d = e.target.value; pageAdminHomework(); } };
    document.getElementById('hwA').onclick = (e) => copyText(e.target, assign);
    const r = document.getElementById('hwR'); if (r) r.onclick = (e) => copyText(e.target, remind);
  }
  /** การ์ด “ทำอะไรต่อดี” บนแดชบอร์ดนักเรียน: ชุดถัดไปที่ยังไม่เคยทำ + จุดอ่อน */
  function nextHTML(rec, best) {
    const open = COURSES.filter((c) => rec.courses.includes(c.id) && !c.comingSoon);
    const last = Store.attemptsFor(rec.code).slice(-1)[0];
    const order = last ? [...open.filter((c) => c.id === last.courseId), ...open.filter((c) => c.id !== last.courseId)] : open;
    let pick = null;
    for (const c of order) { const st = allSets(c).find((x) => !((c.id + '/' + x.id) in best)); if (st) { pick = { c, st, u: c.units.find((x) => x.sets.includes(st)) }; break; } }
    const needRead = pick && pick.u && (pick.u.hasLesson || pick.u.lesson) && !readSet(rec.code).has(pick.c.id + '/' + pick.u.id);
    const wc = order.find((c) => weakTags(rec.code, c.id).length);
    if (!pick && !wc) return '';
    return `<section class="card next-card"><div><p class="eyebrow">ทำอะไรต่อดี</p>
      ${pick ? needRead ? `<p><b>เรียนบท “${esc(pick.u.title)}”</b><span class="small muted"> · ${esc(pick.c.short || pick.c.title)} · อ่านบทเรียนก่อน แล้วค่อยทำชุด “${esc(pick.st.title)}”</span></p>` : `<p><b>${esc(pick.st.title)}</b><span class="small muted"> · ${esc(pick.c.short || pick.c.title)} · ชุดถัดไปที่ยังไม่เคยทำ</span></p>` : ''}
      ${wc ? `<p class="small muted">จุดที่ควรทบทวนใน ${esc(wc.short || wc.title)}: ${weakTags(rec.code, wc.id).map(([t]) => esc(t)).join(' · ')}</p>` : ''}</div>
      <div class="row">${pick ? needRead ? `<a class="btn primary" href="#/lesson/${pick.c.id}/${pick.u.id}">เริ่มเรียน</a>` : `<button class="btn primary" data-play="${pick.c.id}|${pick.st.id}|${pick.st.exam ? 'exam' : 'practice'}">เริ่มเลย</button>` : ''}${wc ? `<button class="btn" data-play="${wc.id}|weak|practice">ฝึกจุดอ่อน</button>` : ''}</div></section>`;
  }

  function pageAdminStudent(code) {
    if (!requireAdmin()) return;
    code = decodeURIComponent(code);
    const c = Store.findCode(code);
    const mine = Store.attemptsFor(code);
    const items = mine.flatMap((a) => a.items);
    const name = c?.name || mine[0]?.name || code;
    $app.innerHTML = `${adminNav('results')}
      <main>
        <a class="back" href="#/admin/results">← ผลคะแนนทั้งหมด</a>
        <div class="page-head"><h1>${esc(name)}</h1><p class="muted"><code>${esc(code)}</code> ${c ? `· ${c.courses.map((x) => courseById(x)?.short).join(', ')} · ใช้ได้ถึง ${c.expires ? fmtDate(c.expires) : 'ไม่หมดอายุ'}` : '· (รหัสถูกลบแล้ว)'}</p>${mine.length ? `<p><a class="btn" href="#/admin/report/${encodeURIComponent(code)}">รายงานผล 30 วัน สำหรับส่งผู้ปกครอง</a></p>` : ''}</div>
        ${mine.length ? `
        <section class="card"><h2>ความแม่นยำแยกตามหัวข้อ (รวมทุกครั้ง)</h2><p class="small muted">เรียงจากหัวข้อที่อ่อนที่สุดขึ้นก่อน</p>${breakdownHTML(items)}</section>
        <section class="card"><h2>ประวัติการทำ (${mine.length} ครั้ง)</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>เวลา</th><th>ชุด</th><th>โหมด</th><th>เวลาที่ใช้</th><th>คะแนน</th></tr></thead><tbody>
          ${mine.slice().reverse().map((a) => `<tr class="click" data-href="#/admin/attempt/${a.id}"><td>${fmtDateTime(a.date)}</td><td>${esc(courseById(a.courseId)?.short || '')} · ${esc(a.setTitle)}</td><td>${a.mode === 'exam' ? 'สอบ' : 'ฝึก'}</td><td>${fmtDur(a.durSec)}</td><td><span class="score-pill ${scoreClass(pct(a.score, a.total))}">${a.score}/${a.total}</span></td></tr>`).join('')}
        </tbody></table></div></section>` : '<section class="card empty">นักเรียนคนนี้ยังไม่ได้ทำแบบฝึกหัด</section>'}
      </main>`;
  }

  function pageAdminAttempt(id) {
    if (!requireAdmin()) return;
    const a = Store.attemptById(id); if (!a) return go('#/admin/results');
    const p = pct(a.score, a.total);
    $app.innerHTML = `${adminNav('results')}
      <main>
        <a class="back" href="#/admin/student/${encodeURIComponent(a.code)}">← ${esc(a.name)}</a>
        <section class="card result-hero"><div class="ring ${scoreClass(p)}" style="--p:${p}"><span>${p}%</span></div>
          <div><p class="small muted">${esc(courseById(a.courseId)?.short || '')} · ${esc(a.setTitle)} · ${a.mode === 'exam' ? 'โหมดสอบ' : 'โหมดฝึก'}</p><h1>${esc(a.name)} · ${a.score}/${a.total}</h1>
          <p class="small muted">${fmtDateTime(a.date)} · ใช้เวลา ${fmtDur(a.durSec)} นาที</p></div></section>
        <section class="card"><h2>แยกตามหัวข้อ</h2>${breakdownHTML(a.items)}</section>
        <section class="card"><h2>คำตอบทุกข้อ</h2>${(REVIEW_CTX = null, reviewHTML(a.items, false))}</section>
      </main>`;
  }

  /* =========================================================
     ฝั่งครู: ตั้งค่า
     ========================================================= */
  /* ---------- หน้าคำถามจากนักเรียน (ครู) ---------- */
  let qFilter = 'open';
  function pageAdminQuestions() {
    if (!requireAdmin()) return;
    const ready = Store.questionsReady ? Store.questionsReady() : true;
    const all = Store.adminQuestions();
    const list = all.filter((q) => (qFilter === 'open' ? !q.answer : qFilter === 'done' ? !!q.answer : true));
    const nOpen = all.filter((q) => !q.answer).length;
    const tab = (id, label) => `<button class="btn ${qFilter === id ? 'primary' : 'ghost'}" data-qf="${id}">${label}</button>`;
    $app.innerHTML = `${adminNav('questions')}
      <main>
        <div class="page-head"><h1>คำถามจากนักเรียน</h1><p class="muted">รอตอบ ${nOpen} ข้อ · ทั้งหมด ${all.length} ข้อ</p></div>
        ${!ready ? `<section class="card"><h2>ต้องเปิดใช้ระบบถามครูก่อน</h2><p>เปิด Supabase → SQL Editor → New query → วางไฟล์ <code>supabase/questions.sql</code> ทั้งไฟล์ → กด Run (ทำครั้งเดียว)</p></section>` : `
        <div class="row" style="margin-bottom:16px">${tab('open', 'รอตอบ')}${tab('done', 'ตอบแล้ว')}${tab('all', 'ทั้งหมด')}</div>
        ${list.length ? list.map((q, i) => `
          <article class="card qa-card ${q.answer ? 'done' : 'wait'}">
            <div class="row between"><span><b>${esc(q.name || '')}</b> <code>${esc(q.code)}</code></span><span class="small muted">${fmtDateTime(q.date)}</span></div>
            ${qSnapshotHTML(q.snapshot, 'qs' + i)}
            ${q.snapshot && q.snapshot.explain ? `<details class="small"><summary>ดูเฉลยที่นักเรียนเห็น</summary><p class="explain muted">${nl(q.snapshot.explain)}</p></details>` : ''}
            <p class="qa-msg"><span class="small muted">คำถาม</span><br>${nl(q.message)}</p>
            <form class="qa-reply" data-qid="${esc(q.id)}">
              <textarea rows="3" maxlength="4000" placeholder="พิมพ์คำตอบถึงนักเรียน…">${esc(q.answer || '')}</textarea>
              <div class="row between"><span class="small muted">${q.answer ? `ตอบแล้ว ${fmtDateTime(q.answeredAt)}${q.seen ? ' · นักเรียนอ่านแล้ว' : ''}` : ''}</span>
              <span class="row"><button type="button" class="link danger" data-qdel="${esc(q.id)}">ลบ</button><button class="btn primary">${q.answer ? 'บันทึกการแก้ไข' : 'ส่งคำตอบ'}</button></span></div>
            </form>
          </article>`).join('') : `<section class="card empty">${qFilter === 'open' ? 'ไม่มีคำถามที่รอตอบ' : 'ยังไม่มีคำถาม'}</section>`}`}
      </main>`;
    renderSnapshots(list);
    $app.querySelectorAll('[data-qf]').forEach((b) => (b.onclick = () => { qFilter = b.dataset.qf; pageAdminQuestions(); }));
    $app.querySelectorAll('.qa-reply').forEach((f) => (f.onsubmit = async (e) => {
      e.preventDefault();
      const btn = f.querySelector('.btn'), txt = f.querySelector('textarea').value.trim();
      if (!txt) return;
      btn.disabled = true; btn.textContent = 'กำลังบันทึก…';
      try { await Store.answerQuestion(f.dataset.qid, txt); pageAdminQuestions(); }
      catch (x) { alert('บันทึกไม่สำเร็จ: ' + x.message); btn.disabled = false; btn.textContent = 'ส่งคำตอบ'; }
    }));
    $app.querySelectorAll('[data-qdel]').forEach((b) => (b.onclick = async () => {
      if (!confirm('ลบคำถามนี้? (ย้อนกลับไม่ได้)')) return;
      try { await Store.deleteQuestion(b.dataset.qdel); pageAdminQuestions(); } catch (x) { alert('ลบไม่สำเร็จ: ' + x.message); }
    }));
  }

  /* ---------- ครูในสังกัด (เจ้าของเท่านั้น) ---------- */
  function pageAdminStaff() {
    if (!requireAdmin()) return;
    if (!(Store.role && Store.role() === 'owner' && Store.staff && Store.staff())) return go('#/admin/codes');
    const staff = Store.staff(), inv = Store.invites();
    const codes = Store.codes();
    const until = (id) => ((staff.find((a) => a.user_id === id) || {}).paid_until || '');
    const rows = [...staff.map((a) => ({ email: a.email, name: a.name, role: a.role, id: a.user_id, account: true })),
      ...inv.filter((i) => !staff.some((a) => (a.email || '').toLowerCase() === i.email)).map((i) => ({ email: i.email, name: i.name, role: i.role, account: false }))];
    $app.innerHTML = `${adminNav('staff')}
      <main>
        <div class="page-head"><h1>ครูสมาชิก</h1><p class="muted">ครูสมาชิกใช้แผนการสอน สอนหน้าห้อง ใบงาน และเห็นคะแนนของนักเรียนที่ผูกกับตัวเอง แต่สร้างหรือแก้รหัสนักเรียนไม่ได้ ดรีมเป็นคนออกรหัสทุกคนที่หน้า “รหัสนักเรียน” · บัญชีครูใช้ได้ครั้งละไม่เกิน 14 วัน ครบแล้วเลื่อนวันในช่อง “ใช้ได้ถึง” ได้ครั้งละไม่เกิน 14 วันนับจากวันนี้</p></div>
        <section class="card">
          <h2>เพิ่มครู</h2>
          <form id="stForm" class="form-grid">
            <label>ชื่อครู<input id="stName" required placeholder="เช่น ครูแพร"></label>
            <label>อีเมล (ใช้เข้าสู่ระบบ)<input id="stEmail" type="email" required placeholder="name@example.com"></label>
            <button class="btn primary">เพิ่มครู</button>
          </form>
          <div class="callout small" style="margin-top:14px"><b>ขั้นต่อไปหลังกดเพิ่ม</b> (ทำครั้งเดียวต่อครู 1 คน): เปิด Supabase → Authentication → Users → <b>Add user</b> → <b>Send invitation</b> ใส่อีเมลเดียวกัน — ครูจะได้อีเมลให้ตั้งรหัสผ่าน แล้วเข้าสู่ระบบที่หน้า “สำหรับครู” ได้ทันที (ระบบให้สิทธิ์ครูอัตโนมัติ)</div>
          <p class="error" id="stErr"></p>
        </section>
        <section class="card">
          <h2>รายชื่อ (${rows.length})</h2>
          <div class="tbl-wrap"><table class="tbl"><thead><tr><th>ชื่อ</th><th>อีเมล</th><th>บทบาท</th><th>บัญชี</th><th>ใช้ได้ถึง</th><th>นักเรียน</th><th></th></tr></thead><tbody>
          ${rows.map((r) => `<tr><td><b>${esc(r.name || '—')}</b></td><td>${esc(r.email || '')}</td><td>${r.role === 'owner' ? 'เจ้าของ' : 'ครู'}</td>
            <td>${r.account ? '<span class="status on">พร้อมใช้</span>' : '<span class="status off">รอสร้างบัญชีใน Supabase</span>'}</td>
            <td>${r.role === 'owner' ? '—' : r.id ? `<input type="date" class="mini-date" data-until="${r.id}" max="${Store.addDays(TEACHER_DAYS)}" value="${until(r.id)}">${until(r.id) && until(r.id) < Store.today() ? ' <span class="status off">หมดอายุ</span>' : ''}` : '<span class="small muted">ตั้งได้หลังครูสร้างบัญชี</span>'}</td>
            <td>${r.id ? codes.filter((c) => c.teacherId === r.id).length : 0} คน</td>
            <td class="actions">${r.role === 'owner' ? '' : `<button class="link danger" data-rmst="${esc(r.email)}">เอาออก</button>`}</td></tr>`).join('')}
          </tbody></table></div>
          <p class="small muted">ช่อง “ใช้ได้ถึง” เลือกได้ไม่เกิน 14 วันนับจากวันนี้ (เว้นว่าง = 14 วัน) · เอาครูออก = ครูคนนั้นเข้าหน้าครูไม่ได้อีก นักเรียนของครูคนนั้นยังใช้รหัสได้ตามปกติ และกลับมาอยู่ในความดูแลของดรีม</p>
        </section>
      </main>`;
    document.getElementById('stForm').onsubmit = async (e) => {
      e.preventDefault();
      const err = document.getElementById('stErr');
      try {
        const em = document.getElementById('stEmail').value.trim();
        const r = await Store.addStaff(em, document.getElementById('stName').value.trim());
        await Store.prepare('admin');
        // บัญชีครูใช้ได้ไม่เกิน 14 วัน: ถ้าฐานข้อมูลตั้งวันหมดอายุไว้นานกว่านั้น (ฟังก์ชันเดิม +30 วัน) ปรับเป็น 14 วันจากวันนี้
        const st = (Store.staff ? Store.staff() : []).find((x) => (x.email || '').toLowerCase() === em.toLowerCase());
        if (st && st.role === 'teacher' && (!st.paid_until || st.paid_until > Store.addDays(TEACHER_DAYS))) await Store.setStaffUntil(st.user_id, Store.addDays(TEACHER_DAYS));
        pageAdminStaff();
        alert(r && r.hasAccount ? 'เพิ่มแล้ว — ครูคนนี้มีบัญชีอยู่แล้ว เข้าสู่ระบบได้เลย' : 'เพิ่มแล้ว — อย่าลืมสร้างบัญชีใน Supabase (Authentication → Add user → Send invitation) ด้วยอีเมลเดียวกัน');
      } catch (x) { err.textContent = 'เพิ่มไม่สำเร็จ: ' + x.message; }
    };
    $app.querySelectorAll('[data-until]').forEach((inp) => (inp.onchange = async () => { try { await Store.setStaffUntil(inp.dataset.until, capStaff(inp.value)); pageAdminStaff(); } catch (x) { alert('บันทึกไม่สำเร็จ: ' + x.message); } }));
    $app.querySelectorAll('[data-rmst]').forEach((b) => (b.onclick = async () => {
      if (!confirm(`เอา ${b.dataset.rmst} ออกจากครูในสังกัด?`)) return;
      try { await Store.removeStaff(b.dataset.rmst); await Store.prepare('admin'); pageAdminStaff(); } catch (x) { alert('ไม่สำเร็จ: ' + x.message); }
    }));
  }

  /* ---------- การใช้งาน (เจ้าของเท่านั้น) — ดูการดึงข้อสอบผิดปกติ ---------- */
  function pageAdminUsage() {
    if (!requireAdmin()) return;
    if (!(Store.role && Store.role() === 'owner' && Store.staff && Store.staff())) return go('#/admin/codes');
    const log = Store.usage(), codes = Store.codes(), now = Date.now();
    const by = {};
    log.forEach((r) => {
      const x = by[r.code] || (by[r.code] = { sets24: 0, sets7: 0, q7: 0, last: r.at });
      if (r.kind === 'set') { x.sets7++; x.q7 += r.n || 0; if (now - new Date(r.at) < 864e5) x.sets24++; }
      if (r.at > x.last) x.last = r.at;
    });
    const rows = Object.entries(by).map(([code, v]) => ({ code, ...v, c: codes.find((k) => k.code === code) })).sort((a, b) => b.q7 - a.q7);
    const flag = (r) => r.sets24 >= 80 || r.q7 >= 1500;
    $app.innerHTML = `${adminNav('usage')}
      <main>
        <div class="page-head"><h1>การใช้งาน 7 วันล่าสุด</h1><p class="muted">นับจากการเปิดชุดแบบฝึกหัด (ระบบจำกัดไม่เกิน 200 ชุดต่อวันต่อรหัส) · แถวสีแดง = ใช้มากผิดปกติ อาจมีการดึงข้อสอบไปเผยแพร่ ควรตรวจสอบ</p></div>
        <section class="card">${rows.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ชื่อ</th><th>รหัส</th><th>ครู</th><th>ชุด (24 ชม.)</th><th>ชุด (7 วัน)</th><th>ข้อที่ได้ (7 วัน)</th><th>ล่าสุด</th></tr></thead><tbody>
          ${rows.map((r) => `<tr class="${flag(r) ? 'flag' : ''}"><td>${esc(r.c?.name || '—')}</td><td><code>${esc(r.code)}</code></td><td class="small">${esc(staffName(r.c?.teacherId))}</td><td>${r.sets24}</td><td>${r.sets7}</td><td>${r.q7}</td><td class="small">${fmtDateTime(r.last)}</td></tr>`).join('')}
          </tbody></table></div>` : '<p class="muted">ยังไม่มีข้อมูลการใช้งาน (เริ่มบันทึกหลังเปิดระบบครูหลายคน)</p>'}</section>
      </main>`;
    if (window.CN_HOOKS && window.CN_HOOKS.usageExtra) window.CN_HOOKS.usageExtra($app.querySelector('main'));   // js/guard.js: รหัสที่ใช้หลายเครื่อง
  }

  function pageAdminSettings() {
    if (!requireAdmin()) return;
    const R = Store.remote;
    $app.innerHTML = `${adminNav('settings')}
      <main>
        <div class="page-head"><h1>ตั้งค่า</h1><p class="muted">${R ? '🟢 โหมดออนไลน์ — ข้อมูลเก็บบนเซิร์ฟเวอร์ (Supabase)' : '⚪ โหมดออฟไลน์ — ข้อมูลเก็บในเบราว์เซอร์เครื่องนี้'}</p></div>
        ${R ? `<section class="card"><h2>เนื้อหาของเว็บ</h2><p class="small muted">บทเรียน คลังข้อสอบ และข้อมูลการสอบติดไปกับเว็บทุกครั้งที่อัปเดตเว็บ (ตั้งแต่ 1 ธ.ค. 2569) ไม่ต้องกดอัปโหลดอีก ฐานข้อมูลเก็บเฉพาะรหัสเข้าเรียน คะแนน และคำถามถึงครู</p></section>` : ''}
        ${R && Store.canUpload && /upload=1/.test(location.search) && (!Store.role || Store.role() === 'owner') ? `<section class="card"><h2>อัปโหลดเนื้อหาขึ้นเซิร์ฟเวอร์ (สำรอง)</h2>
          <p class="small muted">ส่งบทเรียน ข้อมูลการสอบ และคลังข้อสอบจากไฟล์ในเครื่อง (โฟลเดอร์ data) ขึ้นฐานข้อมูล — กดทุกครั้งหลังแก้ไขเนื้อหา นักเรียนจะเห็นของใหม่ทันที (รหัสและคะแนนไม่ได้รับผลกระทบ)</p>
          <button class="btn primary" id="upload">อัปโหลดเนื้อหา</button><p id="upMsg" class="small"></p></section>` : ''}
        <section class="card"><h2>เปลี่ยนรหัสผ่านครู</h2>
          <form id="pwForm" class="row"><input type="password" id="np" placeholder="รหัสผ่านใหม่ (อย่างน้อย 8 ตัว)" minlength="8" required autocomplete="new-password"><button class="btn primary">บันทึก</button></form><p id="pwMsg" class="small"></p></section>
        <section class="card"><h2>สำรองข้อมูล</h2>
          <p class="small muted">ดาวน์โหลดรายชื่อรหัสและคะแนนทั้งหมดเป็นไฟล์ .json เก็บไว้</p>
          <div class="row"><button class="btn" id="exp">ดาวน์โหลดไฟล์สำรอง (.json)</button>${R ? '' : '<label class="btn ghost">นำเข้าไฟล์สำรอง<input type="file" id="imp" accept=".json" hidden></label>'}</div></section>
        ${R ? '' : `<section class="card"><h2>เกี่ยวกับโหมดออฟไลน์</h2>
          <ul class="small"><li>รหัสและคะแนนเก็บในเครื่องที่เปิดเว็บเท่านั้น</li><li>รหัสทดลอง <code>DEMO-2026</code> เปิดครบทุกคอร์ส</li></ul>
          <button class="btn danger" id="reset">ล้างข้อมูลทั้งหมด</button></section>`}
      </main>`;
    document.getElementById('pwForm').onsubmit = async (e) => {
      e.preventDefault(); const m = document.getElementById('pwMsg');
      try { await Store.setAdminPw(document.getElementById('np').value); m.textContent = 'เปลี่ยนรหัสผ่านแล้ว ✓'; } catch (err) { m.textContent = 'ไม่สำเร็จ: ' + err.message; }
    };
    document.getElementById('exp').onclick = () => {
      const blob = new Blob([Store.exportAll()], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `clarinerd-backup-${Store.today()}.json`; a.click();
    };
    const up = document.getElementById('upload');
    if (up) up.onclick = async () => {
      const m = document.getElementById('upMsg'); up.disabled = true; m.textContent = 'กำลังอัปโหลด…';
      try { const r = await Store.uploadContent(); m.textContent = `อัปโหลดแล้ว ✓ ${r.courses} คอร์ส · ข้อสอบในคลัง ${r.questions} ข้อ`; } catch (err) { m.textContent = 'ไม่สำเร็จ: ' + err.message; }
      up.disabled = false;
    };
    const imp = document.getElementById('imp');
    if (imp) imp.onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      if (!confirm('นำเข้าไฟล์นี้จะแทนที่ข้อมูลปัจจุบันทั้งหมด ดำเนินการต่อไหม?')) return;
      try { Store.importAll(await f.text()); Store.setSession({ type: 'admin' }); alert('นำเข้าข้อมูลแล้ว'); go('#/admin/codes'); } catch (err) { alert('นำเข้าไม่สำเร็จ: ' + err.message); }
    };
    const rs = document.getElementById('reset');
    if (rs) rs.onclick = () => { if (confirm('ล้างรหัสนักเรียนและคะแนนทั้งหมด? (ย้อนกลับไม่ได้)')) { Store.resetAll(); go('#/'); } };
  }


  /* =========================================================
     หน้าตัวอย่างคอร์ส (เปิดดูได้โดยไม่ต้องมีรหัส)
     ========================================================= */
  const PREVIEW = {
    basics: { kicker: 'Start here', title: 'พื้นฐานดนตรี 0 → เริ่มเรียน', color: '#ff7a1a',
      who: 'คนที่ยังอ่านโน้ตไม่เป็น หรืออยากปูพื้นใหม่ให้แน่นก่อนเรียนทฤษฎีและเครื่องดนตรี',
      topics: ['บรรทัด 5 เส้นและระดับเสียง', 'ชื่อโน้ตกุญแจซอล', 'ชื่อโน้ตกุญแจฟา', 'ค่าโน้ตและตัวหยุด', 'อัตราจังหวะและห้องเพลง', 'ชาร์ป แฟลต เนเชอรัล', 'บันไดเสียงและขั้นคู่', 'เครื่องหมายและศัพท์ดนตรี'],
      get: ['สรุปบทเรียนทุกบท อ่านจบแล้วทำแบบฝึกหัดของบทนั้นได้ทันที', 'คลังข้อสอบ 60 ข้อ และโจทย์อ่านโน้ตที่สุ่มสร้างใหม่ทุกครั้ง ฝึกได้ไม่จำกัด', 'ทุกข้อมีภาพโน้ตและเฉลยเป็นขั้นตอน'] },
    tpat22: { kicker: 'TCAS', title: 'TPAT22 ความถนัดดนตรี', color: '#e8115b',
      who: 'นักเรียน ม.ปลาย ที่จะสอบ TPAT22 เพื่อยื่นคณะดนตรีและคณะที่ใช้คะแนนนี้',
      topics: ['ลักษณะของเสียง', 'จังหวะ', 'ทำนองและบันไดเสียง', 'เสียงประสาน', 'รูปพรรณ', 'รูปแบบและสังคีตลักษณ์', 'สีสันของเสียง', 'เครื่องดนตรีและวงดนตรี', 'ประวัติดนตรีตะวันตกและไทย', 'ดนตรีกับสังคม', 'การฟังและการปฏิบัติ'],
      get: ['บทเรียนแบบหนังสือ 14 บท เรียงจากพื้นฐานที่ต้องรู้ก่อน บทแรกมีแผนติว 6 สัปดาห์ก่อนสอบ', 'คลังข้อสอบ 392 ข้อ มีทั้งดนตรีสากลและดนตรีไทย เฉลยบอกเหตุผลทุกตัวเลือก', 'ข้อสอบเสมือนจริง 50 ข้อ แบ่งส่วนละ 25 ข้อเหมือนสนามจริง', 'โหมดสอบจับเวลา และโหมดฝึกที่เฉลยทันทีทีละข้อ'] },
    abrsm: { kicker: 'Theory', title: 'ABRSM Music Theory Grade 5', color: '#2d6cf6',
      who: 'คนที่เตรียมสอบ ABRSM Theory Grade 5 ซึ่งต้องผ่านก่อนสอบปฏิบัติ Grade 6 ขึ้นไป',
      topics: ['Rhythm & metre', 'Clefs & pitch', 'Transposition', 'Keys & scales', 'Intervals', 'Chords & cadences', 'Terms & signs', 'Instruments'],
      get: ['โจทย์ภาษาอังกฤษตามหัวข้อในหลักสูตร Grade 5 มีคำแปลโจทย์ให้', 'เฉลยสลับอ่านได้ทั้งไทยและอังกฤษ เพื่อคุ้นศัพท์ที่ใช้ในห้องสอบ', 'คลังข้อสอบ 99 ข้อ และโจทย์สุ่มเรื่องกุญแจเสียง ขั้นคู่ และการทดเสียง'] },
    uni: { kicker: 'Audition', title: 'สอบตรงคณะดนตรี', color: '#8b5cf6',
      who: 'คนที่จะสอบเข้าคณะดนตรีหรือดุริยางคศาสตร์ ซึ่งมีข้อเขียนทฤษฎีและประวัติดนตรีระดับสูงกว่า TPAT',
      topics: ['การประสานเสียง 4 แนว', 'โน้ตนอกคอร์ด', 'คอร์ดและการดำเนินคอร์ด', 'การเปลี่ยนกุญแจเสียง', 'บันไดเสียงและโหมด', 'สังคีตลักษณ์', 'การอ่านสกอร์และการทดเสียง', 'ประวัติดนตรีตะวันตก', 'โสตทักษะ'],
      get: ['ทฤษฎีระดับมหาวิทยาลัยปี 1 พร้อมภาพโน้ตประกอบเฉลย', 'แบบฝึกโสตทักษะที่กดฟังเสียงได้ในเว็บ', 'ข้อมูลการเตรียมสอบปฏิบัติและสิ่งที่กรรมการมักดู'] },
  };
  PREVIEW.abrsm14 = { kicker: 'Theory', title: 'ทฤษฎีดนตรี ABRSM Grade 1–4', color: '#14b8a6',
    who: 'คนที่เริ่มสอบ ABRSM Theory ตั้งแต่เกรดต้น หรืออยากไล่พื้นฐานให้ครบก่อนขึ้น Grade 5',
    topics: ['Note values & time signatures', 'Notes in treble, bass and alto clefs', 'Keys & scales', 'Intervals', 'Tonic triads & chords I IV V', 'Terms & signs', 'Ornaments & instruments'],
    get: ['แบ่งเนื้อหาตามเกรด 1 ถึง 4 ไล่ระดับความยากขึ้นทีละขั้น', 'โจทย์ภาษาอังกฤษตามหลักสูตรจริง เฉลยอ่านได้ทั้งไทยและอังกฤษ', 'โจทย์สุ่มทุกเกรด ฝึกได้ไม่จำกัด และข้อสอบย่อยจับเวลา'] };
  PREVIEW.ear = { kicker: 'Aural', title: 'ฝึกหู (Ear Training)', color: '#ec4899',
    who: 'คนที่อยากฟังออกว่าเสียงสูงหรือต่ำ ขั้นคู่อะไร คอร์ดอะไร ทั้งมือใหม่และคนเตรียมสอบโสตทักษะ',
    topics: ['สูง–ต่ำ และทิศทางทำนอง', 'นับจำนวนเสียง', 'ทีละขั้นหรือกระโดด', 'คอร์ดเมเจอร์–ไมเนอร์', 'ขั้นคู่', 'บันไดเสียงและเคเดนซ์', 'จังหวะและอัตราจังหวะ'],
    get: ['กดฟังเสียงในเว็บได้เลย ฟังซ้ำกี่รอบก็ได้', 'ทุกข้อสุ่มเสียงใหม่ทุกครั้ง ไม่มีทางจำคำตอบได้', 'ไล่จากง่ายมาก (สูงหรือต่ำ) ไปถึงระดับสอบเข้า'],
    gen: [['eHighLow', 'ง่าย'], ['eCount', 'ง่าย'], ['eContour', 'กลาง'], ['eMajorMinor', 'กลาง'], ['eIntervalBasic', 'ยาก']] };
  PREVIEW.clarinet = { kicker: 'Clarinet', title: 'คลาริเน็ต: รู้จักเครื่องและทฤษฎีที่ต้องใช้', color: '#f59e0b',
    who: 'นักเรียนคลาริเน็ตทุกระดับ ที่อยากเข้าใจเครื่องของตัวเอง การทดเสียง และประวัติเครื่อง',
    topics: ['ส่วนประกอบและการดูแลเครื่อง', 'ลิ้น รูปปาก และการหายใจ', 'ช่วงเสียงและ the break', 'คู่ 12 และ register key', 'การทดเสียง B♭ / A / E♭', 'ครอบครัวคลาริเน็ต', 'ประวัติและบทเพลงสำคัญ'],
    get: ['เนื้อหาเรียบเรียงจากเรื่องที่นักเรียนคลาริเน็ตมักสงสัย', 'โจทย์สุ่มเรื่องช่วงเสียง คู่ 12 และการทดเสียง พร้อมภาพโน้ต', 'ใช้ทบทวนก่อนสอบปฏิบัติที่มีถามความรู้เรื่องเครื่อง'] };
  PREVIEW.kids = { kicker: 'Kids', title: 'ดนตรีสำหรับเด็กเล็ก', color: '#22c1c3',
    who: 'เด็ก 4–9 ปีที่เพิ่งเริ่มรู้จักดนตรี และครูหรือผู้ปกครองที่อยากมีกิจกรรมฟังเสียงเล่นกับเด็ก',
    topics: ['เสียงสูง–เสียงต่ำ', 'ดัง–เบา', 'เร็ว–ช้า', 'ยาว–สั้น', 'นับเสียง', 'เส้นกับช่อง', 'โด เร มี ฟา ซอล', 'ตัวดำ ตัวขาว ตัวกลม', 'ตา กับ ติติ'],
    get: ['ระดับ 1 (4–6 ปี) ฟังเสียงแล้วเลือกรูป แทบไม่ต้องอ่าน มีปุ่มอ่านคำถามให้ฟัง', 'ระดับ 2 (6–9 ปี) เริ่มอ่านโน้ต 5 ตัวแรกและนับจังหวะ', 'ปุ่มใหญ่ กดง่ายบนแท็บเล็ต ทุกข้อสุ่มเสียงใหม่ มีคำแนะนำกิจกรรมสำหรับครูและผู้ปกครอง'],
    gen: [['kHighLow', 'ง่าย'], ['kFastSlow', 'ง่าย'], ['kCount', 'กลาง'], ['kLineSpace', 'กลาง'], ['kSolfege', 'ยาก']] };
  PREVIEW.band = { kicker: 'Military band', title: 'เตรียมสอบดุริยางค์ทหาร 3 เหล่าทัพ', color: '#5b8c3a',
    who: 'นักเรียน ม.3 ที่เล่นเครื่องดนตรีอยู่แล้ว และจะสอบเข้าโรงเรียนดุริยางค์ทหารบก ทหารเรือ หรือทหารอากาศ',
    topics: ['ทฤษฎีดนตรีพื้นฐาน', 'บันไดเสียงที่ใช้สอบ (ถึง 4 ชาร์ป 4 แฟลต)', 'ฮาร์โมนิกไมเนอร์', 'อ่านโน้ตและจังหวะ', 'โสตประสาท (Ear Test)', 'เครื่องดนตรีในวงโยธวาทิต', 'การทดเสียง', 'ข้อสอบจำลองจับเวลา'],
    get: ['ข้อมูลการสมัครล่าสุดของทั้ง 3 เหล่าทัพ: วันรับสมัคร คุณสมบัติ เครื่องดนตรีที่รับ และเกณฑ์คะแนน พร้อมวันที่ตรวจสอบ', 'ฝึกตามเกณฑ์ที่ประกาศกำหนด เช่น Scale ถึง 4 ชาร์ป 4 แฟลต การอ่านโน้ตฉับพลัน และโสตประสาท', 'แผนฝึก 8 สัปดาห์ก่อนสอบ รวมการเตรียมสมรรถภาพร่างกายและบุคลิกภาพ'],
    gen: [['bBass', 'ง่าย'], ['mScaleSig', 'ง่าย'], ['a3Time', 'กลาง'], ['mRaised7', 'กลาง'], ['earInterval', 'ยาก']] };
  // 28 ธ.ค. 2569 วิชาระดับมหาวิทยาลัยวิชาแรก (แผน: docs/reports/วิชาระดับมหาวิทยาลัย-แผนหลักสูตร.md) ตัวสร้างโจทย์อยู่ใน js/gen-harmony1.js และ js/gen-harmony2.js
  PREVIEW.harmony = { kicker: 'University', title: 'Harmony: เสียงประสาน 4 แนว', color: '#16a34a',
    who: 'นักศึกษาดนตรีและคนที่ผ่านทฤษฎีระดับ ABRSM Grade 5 แล้ว อยากเข้าใจเสียงประสานจนเขียน 4 แนวเองและวิเคราะห์เพลงได้',
    topics: ['เลขโรมันและตัวเลขกำกับเบส', 'การวางคอร์ดลง 4 แนว', 'กฎการเดินแนวเสียง', 'เคเดนซ์', 'โน้ตนอกคอร์ด', 'คอร์ด 6/4 และคอร์ดเซเวนท์', 'Secondary dominant', 'การเปลี่ยนกุญแจเสียง', 'คอร์ดโครมาติกเบื้องต้น'],
    get: ['บทเรียน 12 บท บอกเหตุผลของกฎทุกข้อ ภาพโน้ต 4 แนวทุกภาพกดฟังเสียงได้', 'ช่องลองเขียนเอง เติมแนวเสียงแล้วกดตรวจ ระบบบอกทันทีว่าผิดกฎข้อไหน', 'โจทย์สุ่มใหม่ทุกครั้ง และข้อสอบรวมจับเวลา 3 ชุด'],
    gen: [['hTriadInKey', 'ง่าย'], ['hRomanSATB', 'ง่าย'], ['hFindParallel', 'กลาง'], ['hCadenceType', 'กลาง'], ['hV7Inversion', 'ยาก']] };
  // เรียงคอร์สทฤษฎีไว้ก่อน (7 ธ.ค. 2569 ดรีมอยากให้เว็บเน้นทฤษฎี)
  const POSTERS = [['basics', 'Start here', 'พื้นฐาน<br>ดนตรี', 'เริ่มจากศูนย์ อ่านโน้ต จังหวะ ชาร์ป–แฟลต'],
    ['abrsm14', 'Theory', 'ABRSM<br>Grade 1–4', 'ไล่ทีละเกรด โจทย์อังกฤษ เฉลยสองภาษา'], ['abrsm', 'Theory', 'ABRSM<br>Grade 5', 'โจทย์ภาษาอังกฤษ เฉลยสองภาษา'],
    ['tpat22', 'TCAS', 'TPAT22<br>ดนตรี', 'ตามโครงสร้างข้อสอบล่าสุด ทั้งสากลและไทย'], ['uni', 'Audition', 'สอบตรง<br>คณะดนตรี', 'ทฤษฎี โสตทักษะ และเตรียมสอบปฏิบัติ'],
    ['harmony', 'University', 'Harmony<br>4 แนว', 'เลขโรมัน เขียน 4 แนว เคเดนซ์ ถึงการเปลี่ยนคีย์'],
    ['band', 'Military band', 'ดุริยางค์ทหาร<br>3 เหล่าทัพ', 'ทหารบก ทหารเรือ ทหารอากาศ ข้อมูลรับสมัครล่าสุด'],
    ['ear', 'Aural', 'ฝึกหู', 'กดฟังเสียงในเว็บ สุ่มใหม่ทุกครั้ง'], ['kids', 'Kids 4–9', 'ดนตรี<br>เด็กเล็ก', 'ฟังเสียง เลือกรูป เริ่มอ่าน โด เร มี'],
    ['clarinet', 'Clarinet', 'คลาริเน็ต', 'รู้จักเครื่อง การทดเสียง และประวัติ']];
  /** สารบัญบทเรียนของคอร์ส (หัวข้อ + คำอธิบายสั้น) — มาจากโครงสร้างคอร์สที่เปิดสาธารณะอยู่แล้ว ไม่มีเนื้อหาบทเรียน */
  function outlineHTML(id) {
    const c = courseById(id), units = (c && c.units) || [];
    if (!units.length) return '';
    const nSets = units.reduce((n, u) => n + (u.sets || []).length, 0);
    return `<section class="card"><h2>สารบัญบทเรียน</h2><p class="muted small">${units.length} บท · ${nSets} ชุดฝึก · เนื้อหาเต็มและแบบฝึกหัดทุกชุดเปิดเมื่อมีรหัส</p>
      <ol class="pv-outline">${units.map((u, i) => `<li><span class="n">${i + 1}</span><div><b>${esc(u.title)}</b>${u.desc ? `<p>${esc(u.desc)}</p>` : ''}<p class="small muted">${u.hasLesson || u.lesson ? 'สรุปบทเรียน · ' : ''}${(u.sets || []).length} ชุดฝึก</p></div><span class="lock" aria-label="ต้องมีรหัส">🔒</span></li>`).join('')}</ol></section>`;
  }
  let PV = null; // { id, qs, resp }
  const LV = { 'ง่าย': 'easy', 'กลาง': 'mid', 'ยาก': 'hard' };
  function pvCardHTML(q, i) {
    const r = PV.resp[i], done = r !== null;
    const choices = q.choices.map((ch, j) => {
      const cls = !done ? '' : j === q.answer ? 'right' : j === r ? 'wrong' : 'dim';
      return `<button class="choice ${cls}" data-pv="${i}|${j}" ${done ? 'disabled' : ''}><span class="letter">${'กขคงจฉ'[j] || j + 1}</span><span>${esc(ch)}</span></button>`;
    }).join('');
    const tin = tapIn(q, r, { reveal: done, attr: (j) => ({ pv: i + '|' + j }) });
    return `${PV.plain ? '' : `<span class="tag lv ${LV[q.lv] || ''}">ระดับ${esc(q.lv)}</span> `}<span class="tag">${esc(q.tag)}</span>
      <h3>${i + 1}. ${esc(qText(q))}</h3>
      ${qStaff(q) ? '<div class="staff pv-staff"></div>' : ''}
      ${q.audio ? `<div class="audio-box"><button class="btn audio" data-act="pv-listen" data-i="${i}">▶ ฟังเสียง</button><span class="small muted">กดฟังซ้ำได้</span></div>` : ''}
      ${tin || `<div class="choices">${choices}</div>`}
      ${done ? `<div class="feedback ${r === q.answer ? 'ok' : 'no'}"><b>${PV.demo ? 'คำตอบ: ' + esc(q.choices[q.answer]) : r === q.answer ? '✓ ถูกต้อง!' : '✗ ยังไม่ถูก คำตอบคือ “' + esc(q.choices[q.answer]) + '”'}</b>${explainHTML(q, true, !!tin)}</div>` : ''}`;
  }
  function pvDraw(i) {
    const el = document.getElementById('pv' + i), q = PV.qs[i]; if (!el) return;
    el.innerHTML = pvCardHTML(q, i);
    const st = el.querySelector('.pv-staff'); if (st) Music.renderStaff(st, q.notation);
    if (q.ex && q.ex.img) el.querySelectorAll('.ex-img').forEach((x) => { const im = q.ex.img[+x.dataset.img]; if (im) Music.renderStaff(x, im.n); });
    const n = PV.resp.filter((x) => x !== null).length, ok = PV.resp.filter((x, k) => x === PV.qs[k].answer).length;
    const sc = document.getElementById('pvScore');
    if (sc) sc.textContent = PV.demo ? '' : n ? `ทำแล้ว ${n}/${PV.qs.length} ข้อ · ถูก ${ok} ข้อ` : '';
    if (PV.key && n === PV.qs.length) markRead(PV.code, PV.key);
  }
  function pagePreview(id) {
    const m = PREVIEW[id];
    const src = m && (m.gen ? (PV && PV.id === id ? PV.src : m.gen.map(([g, lv]) => ({ ...Music.GEN[g](), lv }))) : (window.SAMPLES || {})[id]);
    if (!m || !src) return go('#/');
    if (!PV || PV.id !== id) PV = { id, src, qs: src.map(prepare), resp: src.map(() => null) };
    $app.innerHTML = `${header('<a href="#/">← หน้าแรก</a><a href="#/glossary">คลังศัพท์</a>')}
      <main class="preview" style="--c:${m.color}">
        <section class="pv-hero"><p class="eyebrow">${esc(m.kicker)} · ตัวอย่างคอร์ส</p><h1>${esc(m.title)}</h1>
          <p class="lead"><b>เหมาะกับ</b> ${esc(m.who)}</p></section>
        <div class="pv-cols">
          <section class="card"><h2>เรียนอะไรบ้าง</h2><p class="chips">${m.topics.map((t) => `<span>${esc(t)}</span>`).join('')}</p></section>
          <section class="card"><h2>ในคอร์สมีอะไร</h2><ul class="pv-get">${m.get.map((t) => `<li>${esc(t)}</li>`).join('')}<li>ตอบผิดเรื่องไหน ระบบเพิ่มโจทย์เรื่องนั้นให้ฝึกซ้ำ และครูเห็นคะแนนเพื่อช่วยดูว่าควรฝึกอะไรต่อ</li></ul></section>
        </div>
        ${outlineHTML(id)}
        <div class="page-head"><h2>ลองทำ ${src.length} ข้อ</h2><p class="muted">มีทั้งข้อง่าย กลาง และยาก กดตอบแล้วจะเห็นเฉลยแบบเดียวกับที่นักเรียนเห็นในคอร์ส <span id="pvScore" class="pv-score"></span></p></div>
        ${PV.qs.map((q, i) => `<article class="card question pv-q" id="pv${i}"></article>`).join('')}
        <section class="trial pv-cta"><div><b>อยากทำต่อทั้งคอร์ส?</b> สมาชิกเดือนละ ${PRICE} บาท เข้าได้ทุกคอร์ส ทัก LINE บอกว่าอยากเรียนคอร์ส “${esc(m.title)}” แล้วดรีมจะส่งวิธีสมัครให้ รหัสใช้ได้ ${CODE_DAYS} วัน</div>
          <a class="btn primary" href="${LINE}" target="_blank" rel="noopener">ทัก LINE k.kaewta19</a></section>
      </main>${footer()}`;
    PV.qs.forEach((_, i) => pvDraw(i));
  }

  /* =========================================================
     คลังศัพท์
     ========================================================= */
  function pageGlossary() {
    const s = Store.session(), isStu = s && s.type === 'student';
    const en = getLang() === 'en', cats = [];
    (window.GLOSSARY || []).forEach((g) => { let c = cats.find((x) => x.name === g.cat); if (!c) cats.push(c = { name: g.cat, items: [] }); c.items.push(g); });
    $app.innerHTML = `${header(isStu ? '<a href="#/courses">← กลับไปคอร์ส</a>' : '<a href="#/">← หน้าแรก</a>')}
      <main>
        <div class="page-head"><p class="eyebrow">Glossary</p><h1>คลังศัพท์ดนตรี</h1>
          <p class="muted">ศัพท์ที่เจอในโจทย์และเฉลย กดที่คำเพื่ออ่านคำอธิบาย ภาพโน้ต และเรื่องที่ควรอ่านต่อ</p>
          <div class="ex-lang"><button class="${!en ? 'on' : ''}" data-lang="th">ไทย</button><button class="${en ? 'on' : ''}" data-lang="en">English</button></div>
          <input id="glSearch" type="search" placeholder="ค้นหาศัพท์ เช่น ขั้นคู่, cadence" autocomplete="off"></div>
        ${cats.map((c) => `<section class="gl-cat"><h2>${esc(c.name)}</h2><div class="gl-list">${c.items.map((g) => `<button type="button" data-gl="${g.id}" data-find="${esc((g.t + ' ' + g.e + ' ' + g.k.join(' ')).toLowerCase())}"><b>${esc(en ? g.e : g.t)}</b><span>${esc(en ? g.t : g.e)}</span></button>`).join('')}</div></section>`).join('')}
        <p class="muted center" id="glNone" hidden>ไม่พบศัพท์นี้ ลองคำอื่น หรือถามครูได้ในกล่อง “ถามครู” ใต้เฉลย</p>
      </main>${footer()}`;
    document.getElementById('glSearch').oninput = (e) => {
      const v = e.target.value.trim().toLowerCase(); let any = false;
      document.querySelectorAll('.gl-cat').forEach((sec) => {
        let n = 0; sec.querySelectorAll('[data-find]').forEach((b) => { const hit = !v || b.dataset.find.includes(v); b.hidden = !hit; if (hit) n++; });
        sec.hidden = !n; if (n) any = true;
      });
      document.getElementById('glNone').hidden = any;
    };
  }


  /* =========================================================
     เครื่องมือสำหรับครู: สอนหน้าห้อง + ใบงานพิมพ์ได้
     ========================================================= */
  let CLASS = null; // { title, sub, qs, idx, shown, back, demo }
  let SHEET = null; // { title, sub, qs, back, demo, key }
  const LETTERS = 'กขคงจฉ'; // โจทย์บางชนิดมี 5 ตัวเลือก (เช่น ชนิดของขั้นคู่ ABRSM Grade 4) เดิมมีแค่ 4 ตัว เฉลยของครูจึงขึ้น undefined
  const demoQuestions = (id) => {
    const m = PREVIEW[id]; if (!m) return null;
    return m.gen ? m.gen.map(([g]) => Music.GEN[g]()) : ((window.SAMPLES || {})[id] || null);
  };
  function pageClass() {
    const K = CLASS; if (!K) return go('#/teachers');
    const q = K.qs[K.idx], last = K.idx === K.qs.length - 1;
    $app.innerHTML = `<main class="klass">
      <header class="klass-top"><a class="link" href="${K.back}">✕ ออก</a>
        <span class="klass-title">${esc(K.title)}${K.sub ? ' · ' + esc(K.sub) : ''}</span>
        <span class="klass-count">${K.idx + 1} / ${K.qs.length}</span></header>
      <div class="progress"><i style="width:${pct(K.idx + (K.shown ? 1 : 0), K.qs.length)}%"></i></div>
      <section class="klass-q">
        <span class="tag">${esc(q.tag || '')}</span>
        <h1>${esc(q.q)}</h1>
        ${q.notation ? '<div class="staff" id="klStaff"></div>' : ''}
        ${q.audio ? '<div class="audio-box"><button class="btn audio" data-act="kl-listen">▶ ฟังเสียง</button><span class="muted">กดฟังซ้ำได้</span></div>' : ''}
        <div class="klass-choices">${q.choices.map((ch, i) => `<div class="kc ${K.shown ? (i === q.answer ? 'right' : 'dim') : ''}"><span>${LETTERS[i] || i + 1}</span>${esc(ch)}</div>`).join('')}</div>
        ${K.shown ? `<div class="feedback ok klass-ex"><b>คำตอบ: ${LETTERS[q.answer]} · ${esc(q.choices[q.answer])}</b>${explainHTML(q, true)}</div>` : ''}
      </section>
      <footer class="klass-nav">
        <button class="btn ghost" data-act="kl-prev" ${K.idx === 0 ? 'disabled' : ''}>← ก่อนหน้า</button>
        ${K.shown ? (last ? `<a class="btn primary" href="${K.back}">จบ</a>` : '<button class="btn primary" data-act="kl-next">ข้อต่อไป →</button>') : '<button class="btn primary" data-act="kl-show">เฉลย</button>'}
        <span class="small muted klass-keys">คีย์ลัด: Space = เฉลย/ถัดไป · ← → = เลื่อนข้อ</span>
      </footer>
      ${K.demo && K.shown && last ? `<section class="trial pv-cta"><div><b>นี่คือตัวอย่าง 5 ข้อ</b> บัญชีครูเปิดได้ทุกชุดในทุกคอร์ส พร้อมใบงานและคะแนนนักเรียนรายคน</div><a class="btn primary" href="#/teachers/join">สมัครบัญชีครูฟรี</a></section>` : ''}
    </main>`;
    if (q.notation) Music.renderStaff(document.getElementById('klStaff'), q.notation);
    if (K.shown) renderExImages(q);
    if (window.CN_HOOKS && window.CN_HOOKS.classRendered) window.CN_HOOKS.classRendered(K); // ห้องสด: นักเรียนตอบจากมือถือ (js/live.js)
  }
  function klassStep(act) {
    const K = CLASS; if (!K) return;
    if (act === 'kl-show') K.shown = true;
    else if (act === 'kl-next' && K.idx < K.qs.length - 1) { K.idx++; K.shown = false; }
    else if (act === 'kl-prev' && K.idx > 0) { K.idx--; K.shown = false; }
    else return;
    Music.stop(); window.scrollTo(0, 0); pageClass();
  }
  // ปุ่ม ▶ ในบทเรียน (data-audio = รายการเสียงสำหรับ Music.play)
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-audio]'); if (!b) return;
    e.preventDefault();
    try { Music.play(JSON.parse(b.dataset.audio)); } catch (x) {}
  });
  document.addEventListener('keydown', (e) => {
    if (!CLASS || !document.querySelector('main.klass') || document.getElementById('glVeil') || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); klassStep(CLASS.shown ? 'kl-next' : 'kl-show'); }
    else if (e.key === 'ArrowRight') klassStep('kl-next');
    else if (e.key === 'ArrowLeft') klassStep('kl-prev');
  });

  function pageSheet() {
    const S = SHEET; if (!S) return go('#/teachers');
    const today = new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' });
    $app.innerHTML = `<div class="sheet-bar"><a class="link" href="${S.back}">← กลับ</a>
        <span class="row">${S.reroll ? '<button class="btn" data-act="sh-reroll">สุ่มชุดใหม่</button>' : ''}
        <label class="small"><input type="checkbox" id="shKey" ${S.key ? 'checked' : ''}> พิมพ์เฉลยด้วย</label>
        <button class="btn primary" data-act="sh-print">พิมพ์ / บันทึก PDF</button></span></div>
      <main class="sheet ${S.key ? '' : 'nokey'}">
        <header class="sheet-head"><div><b>${esc(S.title)}</b><span>${esc(S.sub || '')}</span></div>
          <div class="sheet-name"><span>ชื่อ ______________________________</span><span>วันที่ ________________</span><span>คะแนน ______ / ${S.qs.length}</span></div></header>
        <ol class="sheet-qs">${S.qs.map((q, i) => `<li><p class="sq">${esc(q.q)}</p>
          ${q.notation ? `<div class="staff sheet-staff" data-i="${i}"></div>` : ''}
          <div class="sc">${q.choices.map((ch, j) => `<span><b>${LETTERS[j] || j + 1}.</b> ${esc(ch)}</span>`).join('')}</div></li>`).join('')}</ol>
        <footer class="sheet-foot">© ${COPY_YEARS()} Kaewta Hongsa · Clarinerd · kaewtahongsa-jpg.github.io/clarinerd${S.demo ? ' · ใบงานตัวอย่าง' : ''} · ใช้สอนนักเรียนของตัวเองได้ ห้ามเผยแพร่ซ้ำหรือขาย</footer>
        <section class="sheet-key"><h2>เฉลย · ${esc(S.title)}</h2><p class="small">${esc(S.sub || '')} · พิมพ์เมื่อ ${today}</p>
          <ol>${S.qs.map((q) => { const x = q.ex || {}; const why = (x.th || q.e || '').split('\n')[0]; return `<li><b>${LETTERS[q.answer]}. ${esc(q.choices[q.answer])}</b>${why ? `<span>${esc(why)}</span>` : ''}</li>`; }).join('')}</ol></section>
      </main>
      ${S.demo ? `<section class="trial pv-cta sheet-cta"><div><b>นี่คือใบงานตัวอย่าง 5 ข้อ</b> บัญชีครูเลือกหัวข้อ จำนวนข้อ และสุ่มชุดใหม่ได้ไม่ซ้ำ</div><a class="btn primary" href="#/teachers/join">สมัครบัญชีครูฟรี</a></section>` : ''}`;
    document.querySelectorAll('.sheet-staff').forEach((el) => Music.renderStaff(el, S.qs[+el.dataset.i].notation));
    document.getElementById('shKey').onchange = (e) => { S.key = e.target.checked; document.querySelector('main.sheet').classList.toggle('nokey', !S.key); };
    if (window.CN_HOOKS && window.CN_HOOKS.sheetRendered) window.CN_HOOKS.sheetRendered(S); // ปุ่มดาวน์โหลด Word อยู่ใน js/teachfiles.js
  }

  /* ---------- หน้าสำหรับครู (สาธารณะ): ลองใช้ได้เลยโดยไม่ต้องสมัคร ---------- */
  function pageTeachers() {
    const s = Store.session(), tt = !!(window.CN_PAGES && window.CN_PAGES['admin/groups']); // tt = เครื่องมือครูชุดใหม่พร้อมใช้ (รัน teacher-tools.sql แล้ว)
    $app.innerHTML = `${header('<a href="#/">หน้านักเรียน</a><a href="#/teacher">เข้าสู่ระบบครู</a>')}
      <div class="landing tland">
        <section class="pv-hero" style="--c:#1ed760"><p class="eyebrow">สำหรับครูสอนทฤษฎีดนตรี</p>
          <h1>เปิดแล้วสอนได้เลย<br>ไม่ต้องเตรียมสไลด์</h1>
          <p class="lead">สอนทฤษฎีดนตรีได้ตั้งแต่พื้นฐานจนถึง ABRSM Grade 5, TPAT22 และสอบตรง มีแผนการสอนรายบท โจทย์พร้อมภาพโน้ต ใบงาน ข้อสอบจำลอง และเฉลยละเอียดสองภาษา ลองกดดูข้างล่างได้เลย ไม่ต้องสมัคร ไม่ต้องมีรหัส</p><p class="chips"><span>แผนการสอนพร้อมใช้</span><span>สอนหน้าห้อง</span><span>ใบงานพิมพ์ได้</span><span>ใหม่ทุกสัปดาห์</span></p></section>
        <section class="shelf"><h2>ลองสอนหน้าห้อง</h2>
          <p class="muted">ฉายขึ้นจอหรือเปิดบนแท็บเล็ต โจทย์ตัวใหญ่ ให้นักเรียนตอบพร้อมกัน แล้วกดเฉลยเมื่อพร้อม เลือกคอร์สเพื่อลอง 5 ข้อ</p>
          <div class="tdemo">${POSTERS.map(([id, k, big]) => `<a href="#/teach-demo/${id}" style="--c:${PREVIEW[id].color}"><span>${k}</span><b>${big.replace('<br>', ' ')}</b><i>ลองสอน →</i></a>`).join('')}</div></section>
        <section class="shelf"><h2>ลองพิมพ์ใบงาน</h2>
          <p class="muted">ใบงาน A4 พร้อมภาพโน้ต ช่องชื่อ–คะแนน และหน้าเฉลยแยก กดพิมพ์หรือบันทึกเป็น PDF ได้ทันที</p>
          <div class="tdemo">${POSTERS.filter(([id]) => !PREVIEW[id].gen).map(([id, k, big]) => `<a href="#/sheet-demo/${id}" style="--c:${PREVIEW[id].color}"><span>${k}</span><b>${big.replace('<br>', ' ')}</b><i>ดูใบงาน →</i></a>`).join('')}</div></section>
        ${window.CN_HOOKS && window.CN_HOOKS.teachersShelf ? window.CN_HOOKS.teachersShelf() : ''}
        <section class="shelf"><h2>แผนการสอนพร้อมใช้</h2>
          <p class="muted">แผนรายบทบอกเวลาเป็นนาที ขั้นตอนในคาบ คำถามที่ใช้ถาม จุดที่นักเรียนมักเข้าใจผิดพร้อมวิธีแก้ การบ้าน และเกณฑ์ผ่าน แผนบทแรกของทุกคอร์สและแผนรายเทอมเปิดอ่านและพิมพ์ได้ฟรี</p>
          <div class="tdemo">${planCourses().map((c) => `<a href="#/plan/${c.id}/${freePlan(c.id)}" style="--c:${c.color}"><span>แผนบทแรก · ฟรี</span><b>${esc(c.short || c.title)}</b><i>อ่านแผน →</i></a>`).join('')}</div>
          <p class="center" style="margin-top:14px"><a class="btn" href="#/plans">ดูแผนการสอนทั้งหมด</a></p></section>
        <section class="shelf"><h2>เมื่อมีบัญชีครู</h2>
          <div class="pv-cols">
            <section class="card"><h2>ในห้องเรียน</h2><ul class="pv-get"><li>แผนการสอนรายบทฉบับเต็มทุกบท และแผนรายเทอมทุกคอร์ส</li><li>สอนหน้าห้องได้ทุกชุดในทุกคอร์ส ไม่จำกัดจำนวนข้อ</li>${tt ? '<li>ใบงานและแบบทดสอบเลือกหลายหัวข้อและจำนวนข้อได้ บันทึกเก็บไว้พิมพ์หรือสั่งเป็นการบ้าน</li>' : '<li>ใบงานพิมพ์ได้ทุกชุด พร้อมหน้าเฉลย สุ่มชุดใหม่ได้</li>'}<li>โจทย์สุ่มสร้างใหม่ทุกครั้ง ใช้ซ้ำกับหลายห้องได้</li></ul></section>
            <section class="card"><h2>นอกห้องเรียน</h2><ul class="pv-get">${tt ? '<li>ตั้งกลุ่ม ส่งรหัสกลุ่มให้นักเรียนเข้ากลุ่มเอง</li><li>สั่งการบ้านทั้งกลุ่ม มีวันส่งและคะแนนที่ต้องได้ ระบบนับให้ว่าใครผ่านแล้ว</li>' : ''}<li>นักเรียนของครูสมัครสมาชิกเป็นรายคน เดือนละ ${PRICE} บาท แล้วฝึกเองที่บ้านได้ทุกคอร์ส</li><li>เห็นคะแนนรายคน หัวข้อที่อ่อน และใครหายไปหลายวัน</li><li>นักเรียนส่งคำถามใต้เฉลย ครูตอบได้ในระบบ</li></ul></section>
          </div></section>
        ${priceHTML(true)}
        <section class="shelf"><h2>อัปเดตทุกสัปดาห์</h2><section class="card">${newsHTML(1)}</section></section>
        ${window.CN_HOOKS && window.CN_HOOKS.teacherSignup ? window.CN_HOOKS.teacherSignup() : `<section class="trial pv-cta"><div><b>อยากใช้กับนักเรียนของตัวเอง?</b> ทัก LINE บอกว่าเป็นครูและสอนอะไร ดรีมจะเปิดบัญชีครูให้ บัญชีครูใช้ฟรี ครั้งละ 14 วัน นักเรียนของครูสมัครสมาชิกเป็นรายคน เดือนละ ${PRICE} บาท</div>
          <a class="btn primary" href="${LINE}" target="_blank" rel="noopener">ทัก LINE k.kaewta19</a></section>`}
        ${s && s.type === 'admin' ? '<p class="center"><a href="#/admin/teach">ไปที่เครื่องมือสอนของฉัน →</a></p>' : ''}
      </div>${footer()}`;
  }
  function startDemo(kind, id) {
    const src = demoQuestions(id), m = PREVIEW[id];
    if (!src) return go('#/teachers');
    const qs = src.map(prepare);
    if (kind === 'class') { CLASS = { title: m.title, sub: 'ตัวอย่างสอนหน้าห้อง', qs, idx: 0, shown: false, back: '#/teachers', demo: true }; pageClass(); }
    else { SHEET = { title: m.title, sub: 'ใบงานตัวอย่าง', qs: qs.filter((q) => !q.audio), back: '#/teachers', demo: true, key: true }; pageSheet(); }
  }

  /* ---------- ห้องเตรียมสอน: แผนการสอนรายบท + แผนรายเทอม ---------- */
  const PLANS = window.LESSON_PLANS || {};
  const PRICE = (window.SITE && window.SITE.price) || 239; // บาทต่อเดือน ต่อคน แก้ที่ data/site.js
  const planOf = (c, u) => (PLANS[c] || {})[u];
  const isAdmin = () => { const s = Store.session(); return !!(s && s.type === 'admin'); };
  /** แผนที่เปิดอ่านฟรี = บทแรกของแต่ละคอร์ส (ไม่นับคาบทดสอบ) */
  const freePlan = (cid) => { const c = courseById(cid); const u = c && c.units.find((x) => planOf(cid, x.id) && !planOf(cid, x.id).test); return u ? u.id : null; };
  const sessionsOf = (p) => Math.max(1, Math.round(p.t / 55));
  const planCourses = () => COURSES.filter((c) => !c.comingSoon && PLANS[c.id] && c.units.some((u) => planOf(c.id, u.id)));
  const priceHTML = (forTeacher) => `<section class="price"><div><p class="eyebrow">${forTeacher ? 'บัญชีครู Clarinerd' : 'สมาชิก Clarinerd'}</p><p class="price-n">${forTeacher ? '<b>ใช้ฟรี</b> ครั้งละ 14 วัน' : `<b>${PRICE}</b> บาท / เดือน`}</p></div>
    <ul>${(forTeacher ? (window.CN_PAGES && window.CN_PAGES['admin/groups'] ? ['แผนการสอนและแผนรายเทอมครบทุกคอร์ส', 'สอนหน้าห้อง ใบงาน และแบบทดสอบที่บันทึกไว้ใช้ซ้ำ', 'ตั้งกลุ่ม สั่งการบ้านมีวันส่ง และดูผลรายกลุ่ม', `นักเรียนของครูสมัครสมาชิกเป็นรายคน เดือนละ ${PRICE} บาท`]
      : ['แผนการสอนและแผนรายเทอมครบทุกคอร์ส', 'สอนหน้าห้องและใบงานได้ทุกชุด สุ่มโจทย์ใหม่ไม่ซ้ำ', 'เนื้อหาและข้อสอบใหม่ทุกสัปดาห์', `นักเรียนของครูสมัครสมาชิกเป็นรายคน เดือนละ ${PRICE} บาท`]) : ['เข้าได้ทุกคอร์ส ทุกชุดฝึก ทุกข้อมีเฉลยละเอียด', 'เนื้อหาและข้อสอบใหม่ทุกสัปดาห์', 'ข้อมูลการสอบที่ตรวจสอบและลงวันที่ทุกครั้ง', `รหัสใช้ได้ ${CODE_DAYS} วัน ไม่ต่ออายุเอง ลองทำโจทย์ตัวอย่างได้ฟรีก่อนสมัคร`]).map((t) => `<li>${t}</li>`).join('')}</ul>
    <div class="price-cta">${forTeacher ? `<a class="btn primary" href="${LINE}" target="_blank" rel="noopener">ทัก LINE ขอบัญชีครูฟรี</a>` : PAY() ? '<a class="btn primary" href="#/buy">สมัครเลย ได้รหัสทันที</a>' : `<a class="btn primary" href="${LINE}" target="_blank" rel="noopener">ทัก LINE สมัครสมาชิก</a>`}<a class="small" href="#/terms">${forTeacher ? 'อ่านลิขสิทธิ์และข้อตกลง' : 'โอนผ่านพร้อมเพย์ · ไม่ต่ออายุอัตโนมัติ · อ่านข้อตกลง'}</a></div></section>`;
  function newsHTML(n) {
    const list = (window.NEWS || []).slice(0, n || 99);
    return list.map((w) => `<div class="news-w"><p class="ex-h">สัปดาห์ ${esc(w.w)}</p><ul class="news">${w.items.map(([k, t]) => `<li><span class="tag">${esc(k)}</span><span>${esc(t)}</span></li>`).join('')}</ul>
      ${w.next && w.next.length ? `<p class="small muted news-next"><b>กำลังทำต่อ:</b> ${w.next.map(esc).join(' · ')}</p>` : ''}</div>`).join('');
  }
  function pageNews() {
    const s = Store.session();
    $app.innerHTML = `${header(s && s.type === 'student' ? '<a href="#/courses">กลับห้องเรียน</a>' : '<a href="#/">หน้าแรก</a><a href="#/teachers">สำหรับครู</a>')}
      <main class="narrow wide"><div class="page-head"><p class="eyebrow">อัปเดตทุกสัปดาห์</p><h1>มีอะไรใหม่</h1><p class="muted">Clarinerd เพิ่มเนื้อหา ข้อสอบ และตรวจข้อมูลการสอบใหม่ทุกสัปดาห์ รายการล่าสุดอยู่บนสุด</p></div>
      <section class="card">${newsHTML()}</section></main>${footer()}`;
  }
  function pageAbout() {
    const s = Store.session();
    const sec = (h, ps) => `<section class="card about"><h2>${h}</h2>${ps.map((t) => `<p>${t}</p>`).join('')}</section>`;
    $app.innerHTML = `${header(s && s.type === 'student' ? '<a href="#/courses">กลับห้องเรียน</a>' : '<a href="#/">หน้าแรก</a><a href="#/teachers">สำหรับครู</a>')}
      <main class="narrow wide"><div class="page-head"><p class="eyebrow">เกี่ยวกับ Clarinerd</p><h1>เกี่ยวกับและข้อชี้แจง</h1></div>
      ${sec('Clarinerd คืออะไร', ['Clarinerd เป็นเว็บฝึกทำข้อสอบและทบทวนเนื้อหาดนตรี จัดทำโดย Clarinerd ภายใต้การดูแลของครูดรีม (Kaewta Hongsa) ครูคลาริเน็ต สำหรับนักเรียนที่เตรียมสอบ และครูดนตรีที่ต้องการสื่อการสอนพร้อมใช้'])}
      ${sec('ไม่ได้เป็นตัวแทนของหน่วยงานจัดสอบ', ['Clarinerd เป็นสื่อเตรียมสอบอิสระ ไม่ได้เป็นตัวแทน ไม่ได้รับการรับรอง และไม่มีส่วนเกี่ยวข้องกับ ABRSM ที่ประชุมอธิการบดีแห่งประเทศไทย (ทปอ.) มหาวิทยาลัย โรงเรียนดุริยางค์ทหารบก ทหารเรือ ทหารอากาศ หรือหน่วยงานจัดสอบใด', 'ชื่อการสอบ เช่น ABRSM, TPAT และ TCAS เป็นชื่อและเครื่องหมายของเจ้าของแต่ละราย ใช้ในเว็บนี้เพื่อบอกว่าเนื้อหาเตรียมสำหรับการสอบใดเท่านั้น'])}
      ${sec('ข้อสอบในเว็บ', ['ข้อสอบทุกข้อเป็นแบบฝึกหัดที่ Clarinerd แต่งขึ้นเองตามหัวข้อในหลักสูตรหรือโครงสร้างข้อสอบที่หน่วยงานเผยแพร่ ไม่ใช่ข้อสอบจริงและไม่ได้คัดลอกจากข้อสอบจริง', 'การทำแบบฝึกหัดในเว็บช่วยทบทวนเนื้อหา แต่ไม่ได้รับประกันผลสอบ'])}
      ${sec('ข้อมูลการสอบและกำหนดการ', ['ข้อมูลวันสมัคร คุณสมบัติ และกำหนดการ สรุปจากประกาศของหน่วยงานที่เกี่ยวข้อง และระบุวันที่ตรวจสอบไว้ในแต่ละหน้า ประกาศอาจเปลี่ยนแปลงได้หลังวันที่ตรวจสอบ', 'ก่อนสมัครหรือชำระเงินให้หน่วยงานใด โปรดตรวจกับประกาศฉบับจริงของหน่วยงานนั้นทุกครั้ง'])}
      ${sec('พบข้อผิดพลาด', [`ถ้าพบคำตอบ คำอธิบาย หรือข้อมูลการสอบที่ไม่ถูกต้อง แจ้งได้ที่ LINE <a href="${LINE}" target="_blank" rel="noopener">k.kaewta19</a> หรือกดปุ่ม “ถามครู” ใต้เฉลยของข้อนั้น เราจะตรวจและแก้ไข แล้วลงรายการไว้ในหน้า <a href="#/news">มีอะไรใหม่</a>`])}
      </main>${footer()}`;
  }
  function pageTerms() {
    const s = Store.session();
    const sec = (h, li) => `<section class="card about"><h2>${h}</h2><ul class="pv-get">${li.map((t) => `<li>${t}</li>`).join('')}</ul></section>`;
    $app.innerHTML = `${header(s && s.type === 'student' ? '<a href="#/courses">กลับห้องเรียน</a>' : '<a href="#/">หน้าแรก</a><a href="#/teachers">สำหรับครู</a>')}
      <main class="narrow wide"><div class="page-head"><p class="eyebrow">ลิขสิทธิ์และข้อตกลง</p><h1>ลิขสิทธิ์ ค่าสมาชิก ข้อตกลงการใช้งาน และข้อมูลส่วนบุคคล</h1><p class="muted">ปรับปรุงล่าสุด 27 ธ.ค. 2569</p></div>
      ${sec('ลิขสิทธิ์', ['เนื้อหาทุกอย่างในเว็บไซต์นี้ ทั้งบทเรียน โจทย์และแบบฝึกหัด เฉลยและคำอธิบาย ข้อสอบจำลอง ใบงาน แผนการสอน ชุดสอน และภาพโน้ต รวมถึงการออกแบบแบบฝึกหัดและการเรียงลำดับเนื้อหา เป็นลิขสิทธิ์ของ Kaewta Hongsa (ครูดรีม) ผู้จัดทำ Clarinerd และได้รับความคุ้มครองตามพระราชบัญญัติลิขสิทธิ์ พ.ศ. 2537', 'ห้ามคัดลอก ทำซ้ำ ดัดแปลง แคปหน้าจอไปเผยแพร่ หรือนำไปลงในเว็บไซต์ แอป กลุ่มออนไลน์ ชีต หนังสือ หรือคอร์สอื่น ไม่ว่าจะแจกฟรีหรือขาย เว้นแต่ได้รับอนุญาตเป็นลายลักษณ์อักษรจากครูดรีม', 'ใช้ได้โดยไม่ต้องขออนุญาต เฉพาะผู้ที่เป็นสมาชิกหรือมีบัญชีครูที่ยังไม่หมดอายุ: นักเรียนฝึกเพื่อการเรียนของตัวเอง และครูเปิดสอนหน้าห้องหรือพิมพ์ใบงานแจกนักเรียนของตัวเอง โดยไม่ลบชื่อ Clarinerd ชื่อครูดรีม และข้อความลิขสิทธิ์ออก', 'ห้ามนำเนื้อหาไปใช้หารายได้หรือใช้ในกิจการของตนเอง เช่น ขายต่อ ทำชีต หนังสือ หรือคอร์สขาย ใช้เป็นเนื้อหาของโรงเรียนกวดวิชา เพจ ช่อง หรือแอปของตนเอง หรือให้โปรแกรมคัดลอกเนื้อหาไปใช้ที่อื่น ถ้าต้องการใช้ในเชิงธุรกิจ ต้องได้รับอนุญาตเป็นลายลักษณ์อักษรก่อน', 'เมื่อพูดถึงหรือแนะนำเนื้อหาของ Clarinerd ให้ระบุที่มาว่า “Clarinerd โดยครูดรีม (Kaewta Hongsa)” พร้อมลิงก์ของเว็บ และห้ามทำให้ผู้อื่นเข้าใจว่าเป็นผลงานของตนเอง', 'ผู้ละเมิดลิขสิทธิ์มีโทษตามมาตรา 69 แห่งพระราชบัญญัติลิขสิทธิ์ พ.ศ. 2537 คือปรับตั้งแต่ 20,000 ถึง 200,000 บาท ถ้าทำเพื่อการค้า จำคุกตั้งแต่ 6 เดือนถึง 4 ปี หรือปรับตั้งแต่ 100,000 ถึง 800,000 บาท หรือทั้งจำทั้งปรับ และอาจถูกฟ้องเรียกค่าเสียหายด้วย', `ขออนุญาตใช้เนื้อหา หรือแจ้งเมื่อพบการนำเนื้อหาไปใช้โดยไม่ได้รับอนุญาต ทัก LINE <a href="${LINE}" target="_blank" rel="noopener">k.kaewta19</a>`])}
      ${sec('ค่าสมาชิกและการชำระเงิน', [`ค่าสมาชิก ${PRICE} บาทต่อ ${CODE_DAYS} วัน ต่อ 1 คน เข้าได้ทุกคอร์ส เริ่มใช้กับรหัสที่ออกตั้งแต่ 27 ธ.ค. 2569 รหัสที่ออกก่อนวันนั้นใช้ได้ต่อจนครบวันโดยไม่มีค่าใช้จ่าย`, 'ก่อนสมัคร ลองทำโจทย์ตัวอย่าง 5 ข้อของทุกคอร์สได้ฟรีโดยไม่ต้องมีรหัส เกมอ่านโน้ต บัตรคำศัพท์ คลังศัพท์ และห้องซ้อมใช้ได้ฟรีเช่นกัน', PAY() ? `ชำระที่หน้า <a href="#/buy">สมัครสมาชิก</a> โดยโอนด้วย QR พร้อมเพย์เข้าบัญชีของครูดรีมโดยตรง แล้วส่งสลิปในหน้าเดียวกัน ระบบตรวจสลิปกับธนาคารแล้วออกรหัสหรือต่ออายุให้ทันที ถ้าติดขัด สมัครทาง LINE <a href="${LINE}" target="_blank" rel="noopener">k.kaewta19</a> ได้เช่นกัน` : `สมัครโดยทัก LINE <a href="${LINE}" target="_blank" rel="noopener">k.kaewta19</a> ชำระโดยโอนผ่านพร้อมเพย์ แล้วส่งหลักฐานการโอนทาง LINE จากนั้นครูดรีมจะส่งรหัสเข้าเรียนให้`, `ไม่มีการตัดเงินหรือต่ออายุอัตโนมัติ รหัสใช้ได้ ${CODE_DAYS} วันนับจากวันที่เปิดใช้ เมื่อครบกำหนดต้องชำระใหม่จึงจะต่ออายุ ถ้าไม่ต่อ รหัสจะหมดอายุเองโดยไม่มีค่าใช้จ่าย`, 'ไม่คืนเงินหลังชำระแล้ว จึงควรลองทำโจทย์ตัวอย่างก่อนสมัคร', 'ค่าสมาชิกอาจเปลี่ยนได้ รหัสที่ชำระแล้วใช้ได้จนครบวันตามเดิม ราคาใหม่มีผลกับการสมัครหรือต่ออายุครั้งถัดไป', 'บัญชีครูใช้ฟรี ใช้ได้ครั้งละไม่เกิน 14 วัน ขอได้ที่หน้า <a href="#/teachers">สำหรับครู</a> นักเรียนของครูสมัครสมาชิกเป็นของตัวเองแต่ละคน'])}
      ${sec('ข้อตกลงการใช้งาน', ['รหัส 1 รหัสใช้ได้ 1 คน ห้ามแบ่ง ให้ยืม ขายต่อ หรือโพสต์รหัสให้ผู้อื่นใช้' + (GUARD() ? ' ระบบจำเครื่องที่ใช้รหัสไว้ โดยปกติใช้ได้บนมือถือ 1 เครื่อง กับคอมพิวเตอร์หรือแท็บเล็ตอีก 1 เครื่อง ใช้ได้ทีละเครื่อง และเปลี่ยนเครื่องเองได้จำนวนจำกัดต่อเดือน' : ''), 'ถ้าพบการใช้รหัสร่วมกัน หรือการนำเนื้อหาไปเผยแพร่หรือใช้หารายได้ Clarinerd ระงับรหัสหรือบัญชีได้ทันทีโดยไม่คืนเงิน', 'สิทธิ์ใช้งานเป็นของสมาชิกเจ้าของรหัสเท่านั้น โอนหรือยกให้ผู้อื่นไม่ได้ นักเรียนใช้เพื่อการเรียนของตัวเอง', 'ครูและโรงเรียนสอนดนตรีที่มีบัญชีครูใช้สอนนักเรียนของตัวเองได้ เปิดสอนหน้าห้อง พิมพ์ใบงานและแผนการสอนแจกนักเรียนของตัวเองได้ โดยคงชื่อ Clarinerd และครูดรีมไว้ทุกหน้า ห้ามขายต่อ ห้ามเผยแพร่ซ้ำทางออนไลน์ ห้ามนำไปรวมในเอกสารที่จำหน่าย และห้ามส่งต่อให้ครูหรือสถาบันอื่นที่ไม่ได้เป็นสมาชิก', 'Clarinerd เป็นสื่อเตรียมสอบอิสระ ไม่รับประกันผลสอบ รายละเอียดอยู่ในหน้า <a href="#/about">เกี่ยวกับและข้อชี้แจง</a>', 'Clarinerd ปรับปรุงเนื้อหาอย่างต่อเนื่อง และอาจเพิ่ม ลด หรือแก้ไขเนื้อหาได้'])}
      ${sec('ข้อมูลส่วนบุคคล', ['<b>ข้อมูลที่เก็บ</b> ชื่อที่ใช้กับรหัส ชื่อเล่นบนกระดานอันดับ (ถ้าตั้ง) คำตอบและคะแนนของแบบฝึกหัด วันเวลาที่ฝึก และคำถามที่ส่งถึงครู สำหรับครูเก็บชื่อและอีเมลที่ใช้เข้าสู่ระบบ' + (PAY() ? ' เมื่อจ่ายในเว็บ เก็บชื่อครูที่ระบุ (ถ้ามี) เลขรายการ และข้อมูลจากสลิป ได้แก่ ยอดเงิน เวลาที่โอน ธนาคาร ชื่อผู้โอนแบบย่อตามที่ธนาคารให้มา และเลขอ้างอิงของรายการโอน' : '') + (GUARD() ? ' และเพื่อให้รหัส 1 รหัสใช้ได้ 1 คน ระบบจำเครื่องที่ใช้รหัสด้วยรหัสสุ่มที่เก็บในเบราว์เซอร์ ชนิดเครื่องแบบกว้าง ๆ (เช่น iPhone · Safari) และเวลาที่ใช้ล่าสุด' : ''), '<b>ข้อมูลที่ไม่เก็บ</b> เลขบัตรประชาชน ที่อยู่ เบอร์โทรศัพท์ และข้อมูลบัตรหรือบัญชีธนาคาร เว็บนี้ไม่มีโฆษณาและไม่มีตัวติดตามของบุคคลที่สาม' + (DONATE() ? ` การโดเนททำในหน้าของ ${esc(DONATE_NAME())} เว็บนี้ไม่ได้เก็บข้อมูลการโดเนท` : '') + (PAY() ? ' รูปสลิปไม่ถูกเก็บไว้ หน้าเว็บอ่านรหัส QR ในสลิปแล้วส่งให้ผู้ให้บริการตรวจสลิป (SlipOK) ยืนยันกับธนาคาร Clarinerd ไม่เห็นเลขบัญชีเต็มของผู้จ่าย' : '') + (GUARD() ? ' ไม่เก็บหมายเลข IP และไม่เก็บตำแหน่งของเครื่อง' : ''), '<b>ใช้ทำอะไร</b> แสดงผลคะแนนและรายงานให้เจ้าของรหัสและครูผู้ดูแล จัดอันดับเฉพาะคนที่เลือกแสดงชื่อเล่น และปรับปรุงข้อสอบ', '<b>ใครเห็น</b> นักเรียนเห็นข้อมูลของตัวเอง ครูผู้ดูแลเห็นข้อมูลของนักเรียนในความดูแล รวมถึงครูของกลุ่มที่นักเรียนใส่รหัสกลุ่มเข้าไปเอง (ออกจากกลุ่มได้ทุกเมื่อที่หน้าห้องเรียน) กระดานอันดับแสดงเฉพาะชื่อเล่นและแต้ม', '<b>เก็บที่ไหน</b> ฐานข้อมูล Supabase และเว็บโฮสต์ GitHub Pages ซึ่งเป็นผู้ให้บริการในต่างประเทศ' + (PAY() ? ' การตรวจสลิปทำผ่านบริการ SlipOK' : ''), (PAY() ? '<b>ผู้เยาว์</b> ผู้ใช้อายุต่ำกว่า 20 ปีต้องได้รับความยินยอมจากผู้ปกครองก่อนสมัคร ถ้าสมัครทาง LINE ผู้ปกครองยืนยันทาง LINE ก่อนรับรหัส ถ้าสมัครออนไลน์ ผู้ปกครองยืนยันโดยติ๊กช่องยินยอมก่อนจ่าย' : '<b>ผู้เยาว์</b> ผู้ใช้อายุต่ำกว่า 20 ปีต้องได้รับความยินยอมจากผู้ปกครองก่อนสมัคร โดยผู้ปกครองยืนยันทาง LINE ก่อนรับรหัส'), `<b>สิทธิของเจ้าของข้อมูล</b> ขอดู แก้ไข หรือลบข้อมูลได้ทาง LINE <a href="${LINE}" target="_blank" rel="noopener">k.kaewta19</a> ข้อมูลจะถูกลบภายใน 12 เดือนหลังรหัสหมดอายุ`])}
      </main>${footer()}`;
  }
  function pagePlans() {
    const adm = isAdmin(), list = planCourses();
    const total = list.reduce((n, c) => n + c.units.filter((u) => planOf(c.id, u.id)).length, 0);
    $app.innerHTML = `${adm ? adminNav('teach') : header('<a href="#/">หน้านักเรียน</a><a href="#/teachers">สำหรับครู</a>')}
      <div class="landing tland">
        <section class="pv-hero" style="--c:#1ed760"><p class="eyebrow">ห้องเตรียมสอน</p><h1>แผนการสอนพร้อมใช้<br>${total} แผน ครบทุกบท</h1>
          <p class="lead">แต่ละแผนบอกเวลาเป็นนาที ขั้นตอนในคาบ คำถามที่ใช้ถาม จุดที่นักเรียนมักเข้าใจผิดพร้อมวิธีแก้ การบ้าน และเกณฑ์ผ่าน กดเปิดโจทย์สอนหน้าห้องหรือพิมพ์ใบงานของบทนั้นได้จากหน้าเดียวกัน${adm ? '' : ' แผนบทแรกของทุกคอร์สและแผนรายเทอมเปิดอ่านฟรี'}</p></section>
        ${list.map((c) => { const fp = freePlan(c.id); const us = c.units.filter((u) => planOf(c.id, u.id)); const ses = us.reduce((n, u) => n + sessionsOf(planOf(c.id, u.id)), 0);
          return `<section class="card plan-course" style="--c:${c.color}"><div class="plan-ch"><div><h2>${esc(c.title)}</h2><p class="small muted">${us.length} แผน · รวมประมาณ ${ses} คาบ</p></div><a class="btn" href="#/term/${c.id}">แผนรายเทอม</a></div>
            ${us.map((u) => { const p = planOf(c.id, u.id), open = adm || fp === u.id; return `<a class="plan-row" href="#/plan/${c.id}/${u.id}"><span class="n">${c.units.indexOf(u) + 1}</span><div><b>${esc(u.title)}</b><p>${esc(p.goals[0])}</p></div><span class="plan-meta">${p.t} นาที</span>${adm ? '' : open ? '<span class="tag free">อ่านฟรี</span>' : '<span class="lock" aria-label="สำหรับสมาชิก">🔒</span>'}</a>`; }).join('')}</section>`; }).join('')}
        ${adm ? '' : priceHTML(true)}
      </div>${footer()}`;
  }
  function pagePlan(cid, uid) {
    const c = courseById(cid), u = c && c.units.find((x) => x.id === uid), p = planOf(cid, uid);
    if (!c || !u || !p) return go('#/plans');
    const adm = isAdmin(), open = adm || freePlan(cid) === uid, idx = c.units.indexOf(u);
    const us = c.units.filter((x) => planOf(cid, x.id)), at = us.indexOf(u), prev = us[at - 1], next = us[at + 1];
    const li = (a) => a.map((t) => `<li>${esc(t)}</li>`).join('');
    const sets = u.sets || [];
    $app.innerHTML = `<div class="sheet-bar"><a class="link" href="#/plans">← แผนทั้งหมด</a>
        <span class="row">${prev ? `<a class="btn ghost" href="#/plan/${cid}/${prev.id}">← บทก่อน</a>` : ''}${next ? `<a class="btn ghost" href="#/plan/${cid}/${next.id}">บทถัดไป →</a>` : ''}${open ? '<button class="btn primary" data-act="sh-print">พิมพ์ / บันทึก PDF</button>' : ''}</span></div>
      <main class="sheet plan">
        <header class="sheet-head"><div><span>แผนการสอน · ${esc(c.short || c.title)} · บทที่ ${idx + 1}</span><b>${esc(u.title)}</b></div>
          <div class="sheet-name"><span>เวลา ${p.t} นาที${sessionsOf(p) > 1 ? ` (${sessionsOf(p)} คาบ)` : ''}</span><span>วันที่สอน ________________</span><span>ห้อง / กลุ่ม ____________</span></div></header>
        <p class="plan-who"><b>ผู้เรียน</b> ${esc(p.who)}</p>
        <h3>จุดประสงค์ เมื่อจบคาบนักเรียนจะ</h3><ol>${li(p.goals)}</ol>
        ${open ? `<h3>สื่อและอุปกรณ์</h3><ul>${li(p.prep)}</ul>
        <h3>ขั้นตอนการสอน</h3><table class="plan-t"><thead><tr><th>นาที</th><th>ช่วง</th><th>กิจกรรม</th></tr></thead><tbody>${p.steps.map(([m, k, t]) => `<tr><td>${m}</td><td>${esc(k)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table>
        <h3>คำถามที่ใช้ถามในคาบ</h3><ul>${li(p.ask)}</ul>
        <h3>จุดที่นักเรียนมักเข้าใจผิด</h3><table class="plan-t"><thead><tr><th>ที่พบบ่อย</th><th>วิธีแก้</th></tr></thead><tbody>${p.miss.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table>
        <h3>ปรับตามผู้เรียน</h3><ul><li><b>ยังไม่ทัน</b> ${esc(p.ext[0])}</li><li><b>ไปได้เร็ว</b> ${esc(p.ext[1])}</li></ul>
        <h3>การบ้าน</h3><p>${esc(p.hw)}</p>
        <h3>เกณฑ์ผ่าน</h3><p>${esc(p.pass)}</p>`
        : `<h3>ขั้นตอนการสอน</h3><table class="plan-t"><thead><tr><th>นาที</th><th>ช่วง</th><th>กิจกรรม</th></tr></thead><tbody>${p.steps.map(([m, k]) => `<tr><td>${m}</td><td>${esc(k)}</td><td class="blur">รายละเอียดกิจกรรมสำหรับสมาชิก</td></tr>`).join('')}</tbody></table>
        <p class="plan-locked">🔒 แผนฉบับเต็มมีรายละเอียดกิจกรรมทุกช่วง สื่อที่ต้องเตรียม คำถามที่ใช้ถาม จุดที่นักเรียนมักเข้าใจผิดพร้อมวิธีแก้ การบ้าน และเกณฑ์ผ่าน</p>`}
        ${sets.length ? `<h3>ชุดฝึกของบทนี้ในเว็บ</h3><ul>${sets.map((s) => `<li>${esc(s.title)}</li>`).join('')}</ul>` : ''}
        ${open ? '<h3 class="plan-note-h">บันทึกหลังสอน</h3><div class="plan-note"><i></i><i></i><i></i><i></i></div>' : ''}
        <footer class="sheet-foot">© ${COPY_YEARS()} Kaewta Hongsa · Clarinerd · kaewtahongsa-jpg.github.io/clarinerd · ปรับใช้ตามบริบทของห้องเรียนได้ ห้ามเผยแพร่ซ้ำหรือขาย</footer>
      </main>
      <section class="plan-tools">${adm && sets.length ? `<div class="card"><h2>เปิดใช้ในคาบ</h2><ul class="sets">${sets.map((s) => `<li><div><b>${esc(s.title)}</b></div><div class="set-btns"><button class="btn primary" data-teach="class|${cid}|${s.id}">สอนหน้าห้อง</button><button class="btn" data-teach="sheet|${cid}|${s.id}">ใบงาน</button></div></li>`).join('')}</ul></div>` : ''}
        ${adm ? '' : open ? `<div class="trial pv-cta"><div><b>แผนนี้เปิดอ่านฟรี</b> ลองใช้คู่กับโหมดสอนหน้าห้องและใบงานตัวอย่างของคอร์สนี้ได้เลย</div>${PREVIEW[cid] ? `<a class="btn primary" href="#/teach-demo/${cid}">ลองสอนหน้าห้อง</a>` : `<a class="btn primary" href="#/teachers">ดูเครื่องมือครู</a>`}</div>${priceHTML(true)}` : priceHTML(true)}</section>`;
  }
  function pageTerm(cid) {
    const c = courseById(cid); if (!c || !PLANS[cid]) return go('#/plans');
    const us = c.units.filter((u) => planOf(cid, u.id)); let k = 0;
    const rows = us.map((u) => { const p = planOf(cid, u.id), n = sessionsOf(p), from = k + 1; k += n;
      return `<tr><td>${n > 1 ? `${from}–${k}` : from}</td><td><b>${esc(u.title)}</b><br><span>${p.t} นาที</span></td><td><ul>${p.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></td><td>${(u.sets || []).length ? `<ul>${u.sets.map((s) => `<li>${esc(s.title)}</li>`).join('')}</ul>` : '–'}</td><td>${esc(p.hw)}</td><td>${esc(p.pass)}</td></tr>`; }).join('');
    $app.innerHTML = `<div class="sheet-bar"><a class="link" href="#/plans">← แผนทั้งหมด</a><span class="row"><button class="btn primary" data-act="sh-print">พิมพ์ / บันทึก PDF</button></span></div>
      <main class="sheet plan term">
        <header class="sheet-head"><div><span>แผนการสอนรายเทอม</span><b>${esc(c.title)}</b></div>
          <div class="sheet-name"><span>รวม ${k} คาบ · ${us.length} บท</span><span>ภาคเรียน ____ ปีการศึกษา ______</span><span>ครูผู้สอน __________________</span></div></header>
        <p class="plan-who">${esc(c.desc || '')}</p>
        <table class="plan-t term-t"><thead><tr><th>คาบที่</th><th>บท</th><th>จุดประสงค์</th><th>ชุดฝึกในเว็บ</th><th>การบ้าน</th><th>เกณฑ์ผ่าน</th></tr></thead><tbody>${rows}</tbody></table>
        <p class="small">หนึ่งคาบคิดประมาณ 50–60 นาที ปรับจำนวนคาบได้ตามเวลาเรียนจริงและพื้นฐานของนักเรียน แผนรายบทมีขั้นตอนละเอียดของแต่ละคาบ</p>
        <footer class="sheet-foot">© ${COPY_YEARS()} Kaewta Hongsa · Clarinerd · kaewtahongsa-jpg.github.io/clarinerd · ปรับใช้ตามบริบทของห้องเรียนได้ ห้ามเผยแพร่ซ้ำหรือขาย</footer>
      </main>
      ${isAdmin() ? '' : `<section class="plan-tools">${priceHTML(true)}</section>`}`;
  }

  /* ---------- หน้า “สอน” ของครู: เลือกชุดแล้วสอนหน้าห้อง / ทำใบงาน ---------- */
  // ปุ่ม “ใบงาน” ขึ้นเฉพาะชุดที่มีโจทย์พิมพ์ได้ (ชุดฟังเสียงล้วนพิมพ์ไม่ได้) · ตัวสร้างโจทย์ที่ลองสุ่ม 3 ครั้งแล้วมีเสียงทุกครั้ง = ฟังเสียงล้วน
  const AUDIO_GEN = {};
  const genIsAudio = (g) => {
    if (!(g in AUDIO_GEN)) { try { AUDIO_GEN[g] = !!Music.GEN[g] && [0, 1, 2].every(() => !!Music.GEN[g]().audio); } catch (e) { AUDIO_GEN[g] = false; } }
    return AUDIO_GEN[g];
  };
  const printable = (st) => (st.source || []).some((src) => {
    if (src.bank) { const pool = (BANKS[src.bank] || []).filter(srcMatch(src)); return !pool.length || pool.some((q) => !q.audio); }
    return (src.gen || []).some((g) => !genIsAudio(g));
  });
  function pageAdminTeach() {
    if (!requireAdmin()) return;
    $app.innerHTML = `${adminNav('teach')}
      <main><div class="page-head"><h1>สอน</h1><p class="muted">เลือกชุดแล้วกด “สอนหน้าห้อง” เพื่อฉายโจทย์ทีละข้อ หรือ “ใบงาน” เพื่อพิมพ์แจก ไม่มีการเก็บคะแนนในโหมดนี้</p></div>
      ${window.CN_PAGES && window.CN_PAGES['admin/sheets'] ? '<section class="trial pv-cta"><div><b>ใบงานและแบบทดสอบ</b> เลือกหลายหัวข้อ กำหนดจำนวนข้อ บันทึกไว้พิมพ์ ฉายหน้าห้อง หรือสั่งเป็นการบ้าน</div><a class="btn primary" href="#/admin/sheets">สร้างใบงาน</a></section>' : ''}
      <section class="trial pv-cta"><div><b>ห้องเตรียมสอน</b> แผนการสอนรายบทและแผนรายเทอมของทุกคอร์ส พิมพ์ได้</div><a class="btn primary" href="#/plans">เปิดแผนการสอน</a></section>
      ${COURSES.filter((c) => !c.comingSoon).map((c) => `<details class="card teach-course" style="--c:${c.color}"><summary><b>${esc(c.title)}</b><span class="small muted"> · ${c.units.length} บท</span></summary>
        ${PLANS[c.id] ? `<p class="teach-links"><a href="#/term/${c.id}">แผนรายเทอม →</a></p>` : ''}
        ${c.units.map((u, i) => `<div class="teach-unit"><p><span class="num" style="background:${c.color}">${i + 1}</span><b>${esc(u.title)}</b>${u.lesson ? ` <a class="small" href="#/lesson/${c.id}/${u.id}">บทเรียน →</a>` : ''}${planOf(c.id, u.id) ? ` <a class="small" href="#/plan/${c.id}/${u.id}">แผนการสอน →</a>` : ''}</p>
          <ul class="sets">${u.sets.map((st) => `<li><div><b>${esc(st.title)}</b></div><div class="set-btns">
            <button class="btn primary" data-teach="class|${c.id}|${st.id}">สอนหน้าห้อง</button>
            ${printable(st) ? `<button class="btn" data-teach="sheet|${c.id}|${st.id}">ใบงาน</button>` : ''}</div></li>`).join('')}</ul></div>`).join('')}
      </details>`).join('')}
      </main>`;
  }
  async function startTeach(kind, courseId, setId, n) {
    const c = courseById(courseId), st = c && allSets(c).find((x) => x.id === setId);
    if (!st) return;
    const veil = document.createElement('div'); veil.className = 'loading-veil'; veil.innerHTML = '<div class="loading"><span></span>กำลังเตรียมโจทย์…</div>'; document.body.appendChild(veil);
    let ok = false; try { ok = await Store.loadCourseAdmin(courseId); } catch (e) { ok = false; }
    veil.remove();
    let qs = ok ? buildQuestions(st) : [];
    if (!qs.length) return alert('เปิดชุดนี้ไม่ได้ บัญชีนี้ยังไม่มีสิทธิ์อ่านคลังข้อสอบ หรือยังไม่ได้อัปโหลดเนื้อหา');
    const back = '#/admin/teach';
    if (kind === 'class') { CLASS = { title: c.short, sub: st.title, qs, idx: 0, shown: false, back }; go('#/admin/class'); }
    else { qs = qs.filter((q) => !q.audio).slice(0, n || 10); if (!qs.length) return alert('ชุดนี้เป็นโจทย์ฟังเสียงทั้งหมด พิมพ์เป็นใบงานไม่ได้ ใช้ “สอนหน้าห้อง” แทน');
      SHEET = { title: c.short, sub: st.title, qs, back, key: true, reroll: [courseId, setId, n || 10] }; go('#/admin/sheet'); }
  }

  /* =========================================================
     การคลิก (ใช้ร่วมทุกหน้า)
     ========================================================= */
  document.addEventListener('click', (e) => {
    if (e.target.id === 'glVeil') return closeGloss();
    const t = e.target.closest('[data-act],[data-play],[data-choice],[data-jump],[data-href],[data-lang],[data-gl],[data-pv],[data-teach]');
    if (!t) return;
    if (t.dataset.teach) { const [k, c, st] = t.dataset.teach.split('|'); return startTeach(k, c, st); }
    if (/^kl-(show|next|prev)$/.test(t.dataset.act || '')) return klassStep(t.dataset.act);
    if (t.dataset.act === 'kl-listen' && CLASS) { Music.play(CLASS.qs[CLASS.idx].audio); t.textContent = '↻ ฟังอีกครั้ง'; return; }
    if (t.dataset.act === 'sh-print') return window.print();
    if (t.dataset.act === 'sh-reroll' && SHEET && SHEET.reroll) return startTeach('sheet', ...SHEET.reroll);
    if (t.dataset.gl) { e.preventDefault(); return openGloss(t.dataset.gl); }
    if (t.dataset.act === 'gl-close') return closeGloss();
    if (t.dataset.act === 'say') { // อ่านคำถามให้เด็กที่ยังอ่านไม่คล่องฟัง
      try { const u = new SpeechSynthesisUtterance(t.closest('.question').querySelector('h2').textContent); u.lang = 'th-TH'; u.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (x) {}
      return;
    }
    if (t.dataset.act === 'pv-listen' && PV) { Music.play(PV.qs[+t.dataset.i].audio); t.textContent = '↻ ฟังอีกครั้ง'; return; }
    if (t.dataset.act === 'copy-follow') {
      const msg = FOLLOW[t.dataset.code] || '';
      const done = () => { t.textContent = 'คัดลอกแล้ว ✓'; setTimeout(() => { t.textContent = 'คัดลอกข้อความ'; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(done, () => prompt('คัดลอกข้อความนี้', msg));
      else prompt('คัดลอกข้อความนี้', msg);
      return;
    }
    if (t.dataset.pv && PV) { const [i, j] = t.dataset.pv.split('|').map(Number); if (PV.resp[i] === null) { PV.resp[i] = j; pvDraw(i); } return; }
    if (t.dataset.href) return go(t.dataset.href);
    if (t.dataset.lang) { try { localStorage.setItem('cn_lang', t.dataset.lang); } catch (x) {} const y = window.scrollY; const r = PLAY ? pagePlay() : route(); Promise.resolve(r).then(() => window.scrollTo(0, y)); return; }
    if (t.dataset.play) { const [c, s, m] = t.dataset.play.split('|'); return startPlay(c, s, m); }
    if (t.dataset.choice !== undefined && PLAY) {
      const i = +t.dataset.choice;
      if (PLAY.mode === 'practice' && PLAY.resp[PLAY.idx] !== null) return;
      PLAY.resp[PLAY.idx] = i;
      // ตอบผิดในโหมดฝึก → เพิ่มโจทย์หัวข้อเดียวกันให้ทำซ้ำ (สูงสุด 10 ข้อต่อชุด)
      if (PLAY.mode === 'practice' && i !== PLAY.qs[PLAY.idx].answer && PLAY.extra < 10) {
        const q2 = similarQuestion(PLAY.course, PLAY.qs[PLAY.idx].tag, PLAY.used);
        if (q2) {
          const at = Math.min(PLAY.idx + 3, PLAY.qs.length);
          PLAY.used.add(qKey(q2)); PLAY.extra++;
          PLAY.qs.splice(at, 0, { ...prepare(q2), retry: true });
          PLAY.resp.splice(at, 0, null);
          PLAY.added = PLAY.added || {}; PLAY.added[PLAY.idx] = true;
        }
      }
      if (PLAY.mode === 'exam' && PLAY.idx < PLAY.qs.length - 1) {
        const P = PLAY, at = P.idx;
        setTimeout(() => { if (PLAY === P && P.idx === at) { P.idx++; Music.stop(); pagePlay(); } }, 220);
        pagePlay(); return;
      }
      return pagePlay();
    }
    if (t.dataset.jump !== undefined && PLAY) { PLAY.idx = +t.dataset.jump; Music.stop(); return pagePlay(); }
    const act = t.dataset.act;
    if (act === 'ask-open' || act === 'ask-close') {
      const box = t.closest('.ask'), form = box.querySelector('.ask-form'), open = act === 'ask-open';
      form.hidden = !open; box.querySelector('.ask-open').hidden = open;
      if (open) form.querySelector('textarea').focus();
      return;
    }
    if (act === 'logout') { PLAY = null; Store.logout().finally(() => go('#/')); return; }
    if (act === 'listen' && PLAY) { Music.play(PLAY.qs[PLAY.idx].audio); t.textContent = '↻ ฟังอีกครั้ง'; return; }
    if (act === 'next' && PLAY) { PLAY.idx = Math.min(PLAY.idx + 1, PLAY.qs.length - 1); Music.stop(); window.scrollTo(0, 0); return pagePlay(); }
    if (act === 'prev' && PLAY) { PLAY.idx = Math.max(PLAY.idx - 1, 0); Music.stop(); return pagePlay(); }
    if (act === 'submit' && PLAY) {
      const left = PLAY.resp.filter((r) => r === null).length;
      if (PLAY.mode === 'exam' && left && !confirm(`ยังไม่ได้ตอบอีก ${left} ข้อ ต้องการส่งคำตอบเลยไหม?`)) return;
      return finishPlay();
    }
    if (act === 'quit' && PLAY) {
      if (confirm('ออกจากแบบฝึกหัด? คำตอบที่ทำไว้จะไม่ถูกบันทึก')) { const c = PLAY.courseId; PLAY = null; clearInterval(timerId); Music.stop(); go('#/course/' + c); }
    }
  });

  /* =========================================================
     เส้นทางหน้า
     ========================================================= */
  // เครื่องมือครู (js/teacher-tools.js): เปิดโหมดสอนหน้าห้อง/พิมพ์ใบงานจากโจทย์ที่ครูบันทึกไว้ และให้นักเรียนทำชุดโจทย์ของครูเป็นการบ้าน
  const showClass = (k) => { CLASS = { idx: 0, shown: false, ...k }; go('#/admin/class'); };
  const showSheet = (s) => { SHEET = { key: true, ...s }; go('#/admin/sheet'); };
  function playCustom(courseId, set, qs, mode) {
    const course = courseById(courseId); if (!course || !qs.length) return false;
    PLAY = { courseId, setId: set.id, mode, course, set, qs, idx: 0, extra: 0, used: new Set(qs.map(qKey)), resp: Array(qs.length).fill(null), start: Date.now(),
      limit: mode === 'exam' ? (set.timeLimitMin || Math.max(5, Math.ceil(qs.length * 1.2))) * 60 : null };
    go('#/play'); return true;
  }
  // ให้ไฟล์เสริม (เช่น js/pay.js) ใช้ตัวช่วยของหน้าเว็บ และเพิ่มหน้าของตัวเองที่ window.CN_PAGES
  window.CN = { $app, esc, go, header, footer, adminNav, requireAdmin, fmtDate, fmtDateTime, siteURL, copyText, LINE, PRICE, DONATE, DONATE_NAME, COPY_YEARS,
    requireStudent, studentNav, buildQuestions, prepare, allSets, courseById, pct, scoreClass, showClass, showSheet, playCustom,
    // ใช้โดย js/ux.js และ js/teachkit.js
    bestScores, readSet, markRead, readMin, weakTags, countQuestions, streakOf, streakHTML, boardHTML, newsHTML, priceHTML, explainHTML, watermark,
    POSTERS, PREVIEW, planOf, findSet, sampleFrom, tierOf, YT, PAY, renewHint, getLang, startPlay, startTeach, isAdmin, freePlan, planCourses, sessionsOf,
    printable, takeFlash: () => { const r = { msg: flash, code: flashCode }; flash = ''; flashCode = ''; return r; } };
  let routeSeq = 0;
  async function route() {
    clearInterval(timerId);
    const [page, arg] = location.hash.replace(/^#\/?/, '').split('/');
    closeGloss();
    if (page !== 'play') Music.stop();
    window.scrollTo(0, 0);
    const my = ++routeSeq;
    const slow = setTimeout(() => { if (my === routeSeq) $app.innerHTML = '<div class="loading"><span></span>กำลังโหลด…</div>'; }, 250);
    try { await Store.prepare(page, arg); }
    catch (err) {
      clearTimeout(slow);
      $app.innerHTML = `${header()}<main class="narrow"><section class="card"><h2>เชื่อมต่อไม่สำเร็จ</h2><p class="muted">ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่อีกครั้ง</p><p class="small muted">${esc(err.message)}</p><button class="btn primary" onclick="location.reload()">ลองใหม่</button></section></main>`;
      return;
    }
    clearTimeout(slow);
    if (my !== routeSeq) return;
    // js/ux.js จัดหน้าใหม่ทับหน้าเดิมได้ที่ window.CN_OVERRIDE[ชื่อหน้า] (หน้าแรก = home · คืน false = ใช้หน้าเดิมข้างล่าง)
    if (window.CN_HOOKS && window.CN_HOOKS.beforeRoute) window.CN_HOOKS.beforeRoute(page, arg);
    const ov = (window.CN_OVERRIDE || {})[page || 'home'];
    if (ov && ov(arg, location.hash.split('/').slice(3)) !== false) return;
    switch (page) {
      case '': return pageLogin();
      case 'teacher': return pageTeacherLogin();
      case 'courses': return pageCourses();
      case 'course': return pageCourse(arg);
      case 'lesson': return pageLesson(arg, location.hash.split('/')[3]);
      case 'learn': return pageLearn(arg, location.hash.split('/')[3]);
      case 'play': return pagePlay();
      case 'result': return pageResult(arg);
      case 'me': return pageMe();
      case 'info': return pageInfo(arg);
      case 'questions': return pageQuestions();
      case 'preview': return pagePreview(arg);
      case 'teachers': return pageTeachers();
      case 'teach-demo': return startDemo('class', arg);
      case 'sheet-demo': return startDemo('sheet', arg);
      case 'glossary': return pageGlossary();
      case 'plans': return pagePlans();
      case 'plan': return pagePlan(arg, location.hash.split('/')[3]);
      case 'term': return pageTerm(arg);
      case 'news': return pageNews();
      case 'report': return pageReport();
      case 'cert': return pageCert(arg);
      case 'about': return pageAbout();
      case 'terms': return pageTerms();
      case 'admin':
        if (arg === 'results') return pageAdminResults();
        if (arg === 'student') return pageAdminStudent(location.hash.split('/').slice(3).join('/'));
        if (arg === 'attempt') return pageAdminAttempt(location.hash.split('/')[3]);
        if (arg === 'settings') return pageAdminSettings();
        if (arg === 'questions') return pageAdminQuestions();
        if (arg === 'staff') return pageAdminStaff();
        if (arg === 'usage') return pageAdminUsage();
        if (arg === 'teach') return pageAdminTeach();
        if (arg === 'homework' && !(window.CN_PAGES || {})['admin/homework']) return pageAdminHomework(); // หน้าการบ้านแบบใหม่อยู่ใน js/teacher-tools.js
        if (arg === 'report') return pageAdminReport(location.hash.split('/').slice(3).join('/'));
        if (arg === 'class') return requireAdmin() && (CLASS ? pageClass() : go('#/admin/teach'));
        if (arg === 'sheet') return requireAdmin() && (SHEET ? pageSheet() : go('#/admin/teach'));
        if ((window.CN_PAGES || {})['admin/' + arg]) return requireAdmin() && window.CN_PAGES['admin/' + arg]();
        return pageAdminCodes();
      default: return (window.CN_PAGES || {})[page] ? window.CN_PAGES[page](arg, location.hash.split('/').slice(3)) : go('#/');
    }
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', (e) => { if (PLAY) { e.preventDefault(); e.returnValue = ''; } });
  route();
})();
