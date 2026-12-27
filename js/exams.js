/* =========================================================
   exams.js — เมนู "ข้อสอบจำลอง" และรายงานผลสอบ (19 ธ.ค. 2569)
   ที่มา: ดรีมชอบข้อสอบจำลองและรายงานคะแนนของ goarno.io (คะแนนเทียบเป้าหมาย แยกส่วน จุดที่ต้องฝึก)
   • #/exams               รวมชุดสอบจับเวลาของทุกคอร์สที่เปิดไว้: คะแนนดีที่สุด ครั้งล่าสุด แนวโน้ม และปุ่มเริ่มสอบ
   • HOOKS.resultReport    การ์ด "รายงานผลสอบ" ในหน้าผลคะแนนของโหมดสอบ (app.js เรียกต่อจากการ์ดแต้ม)
       เทียบเป้าหมาย (เป้าจากแผนเรียน js/plan.js ถ้าไม่ได้ตั้งใช้ 80%) · เทียบครั้งก่อน · เวลา · คะแนนรายตอน · เรื่องที่ควรฝึกก่อน
       เกณฑ์ ABRSM ใช้สัดส่วนเดียวกับข้อสอบฉบับพิมพ์ใน js/teachfiles.js (เต็ม 75 ผ่าน 50 · Merit 60 · Distinction 65)
   คะแนนรายตอนมีเฉพาะผลสอบที่ทำหลังวันที่เพิ่มไฟล์นี้ (app.js เริ่มเก็บ part ของแต่ละข้อไว้ในผลสอบ)
   ========================================================= */
(() => {
  const PAGES = (window.CN_PAGES = window.CN_PAGES || {});
  const HOOKS = (window.CN_HOOKS = window.CN_HOOKS || {});
  const C = () => window.CN, S = () => window.Store;
  const esc = (s) => C().esc(s);
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const goalOf = (code, cid) => { try { const p = (JSON.parse(localStorage.getItem('cn_plan_' + code) || '{}') || {})[cid]; return (p && +p.goal) || 80; } catch (e) { return 80; } };
  const secName = (k) => { const m = /^(\d+)\s+(.+)$/.exec(k); return m ? `ส่วนที่ ${m[1]} · ${m[2]}` : /^\d+$/.test(k) ? `ตอนที่ ${k}` : k; };
  const mmss = (sec) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`;
  const isABRSM = (cid) => /^abrsm/.test(cid);
  /** เกณฑ์ ABRSM เทียบสัดส่วนจากคะแนนเต็ม 75 (เหมือนตารางเทียบผลของข้อสอบฉบับพิมพ์) */
  function abrsmBand(score, n) {
    const f = (m) => Math.ceil((m * n) / 75), steps = [['Distinction', f(65)], ['Merit', f(60)], ['Pass (ผ่าน)', f(50)]];
    const got = steps.find(([, min]) => score >= min), up = [...steps].reverse().find(([, min]) => score < min);
    return { name: got ? got[0] : 'ยังไม่ผ่าน', next: up ? `อีก ${up[1] - score} คะแนนถึง ${up[0].replace(' (ผ่าน)', '')}` : '' };
  }
  const examAttempts = (code, cid, sid) => S().attemptsFor(code).filter((a) => a.courseId === cid && a.setId === sid && a.mode === 'exam' && a.total);

  /* ---------- รายงานผลสอบ (หน้าผลคะแนน โหมดสอบ) ---------- */
  HOOKS.resultReport = (a, rec) => {
    if (a.mode !== 'exam' || !a.total || a.total < 8) return '';
    const X = C(), p = pct(a.score, a.total), goal = goalOf(rec.code, a.courseId), need = Math.max(0, Math.ceil((goal * a.total) / 100) - a.score);
    const f = X.findSet(a.courseId, a.setId), limit = f && f.set.timeLimitMin ? f.set.timeLimitMin * 60 : 0;
    const all = examAttempts(rec.code, a.courseId, a.setId), i = all.findIndex((x) => x.id === a.id), prev = i > 0 ? all[i - 1] : null, pp = prev ? pct(prev.score, prev.total) : null;
    const blank = a.items.filter((x) => x.chosen === null || x.chosen === undefined).length;
    const band = isABRSM(a.courseId) ? abrsmBand(a.score, a.total) : null;
    // คะแนนรายตอน (ตามลำดับที่ปรากฏในข้อสอบ)
    const secs = []; a.items.forEach((x) => { if (x.part == null) return; const k = String(x.part); let s = secs.find((y) => y.k === k); if (!s) secs.push(s = { k, ok: 0, n: 0 }); s.n++; if (x.ok) s.ok++; });
    /* ฝึกอะไรก่อนดี (26 ธ.ค. 2569 ตามรายงานผลสอบของ goarno.io: จัดลำดับจากจุดที่เพิ่มคะแนนได้เร็วที่สุด และกดเปิดดูข้อที่พลาดของเรื่องนั้นได้)
       หัวข้อที่มีอย่างน้อย 2 ข้อ: ได้ไม่ถึงครึ่ง = ฝึกก่อน · ได้ 50–79% = ฝึกเพิ่ม · ได้ 80% ขึ้นไป = ทำได้ดีแล้ว · ในกลุ่มเดียวกันเรียงจากหัวข้อที่เสียคะแนนมากที่สุด */
    const tags = {}; a.items.forEach((x) => { const t = (tags[x.tag] = tags[x.tag] || { ok: 0, n: 0, miss: [] }); t.n++; if (x.ok) t.ok++; else t.miss.push(x); });
    const multi = Object.entries(tags).filter(([, v]) => v.n >= 2), lost = (x, y) => (y[1].n - y[1].ok) - (x[1].n - x[1].ok) || x[1].ok / x[1].n - y[1].ok / y[1].n;
    const urgent = multi.filter(([, v]) => v.ok / v.n < 0.5).sort(lost), more = multi.filter(([, v]) => v.ok / v.n >= 0.5 && v.ok / v.n < 0.8).sort(lost);
    const strong = multi.filter(([, v]) => v.ok / v.n >= 0.8).sort((x, y) => y[1].n - x[1].n), single = Object.keys(tags).length - multi.length;
    const cut = (t) => { t = String(t || ''); return t.length > 150 ? t.slice(0, 148) + '…' : t; };
    const row = ([t, v]) => `<details class="xq-row"><summary><b>${esc(t)}</b><span class="xq-n">${v.ok}/${v.n}</span><span class="xq-lost">เสีย ${v.n - v.ok} คะแนน</span></summary>
        <ol class="xq-miss">${v.miss.slice(0, 5).map((m) => `<li><p>${esc(cut(m.q))}</p><p class="xq-ans"><span class="no">${m.chosen === null || m.chosen === undefined ? 'ไม่ได้ตอบ' : 'ตอบ ' + esc(m.chosen)}</span><span class="ok">คำตอบคือ ${esc(m.correct)}</span></p></li>`).join('')}</ol>
        ${v.miss.length > 5 ? `<p class="small muted">และอีก ${v.miss.length - 5} ข้อ ดูได้ที่ “ทบทวนคำตอบ” ด้านล่าง</p>` : ''}</details>`;
    const group = (cls, title, note, list) => (list.length ? `<div class="xq-g ${cls}"><p class="xq-gh"><b>${title}</b><span>${note}</span></p>${list.map(row).join('')}</div>` : '');
    const prio = urgent.length || more.length ? `<h3>ฝึกอะไรก่อนดี</h3><p class="small muted xq-lead">เรียงจากเรื่องที่เสียคะแนนมากที่สุด กดที่ชื่อเรื่องเพื่อดูข้อที่พลาด</p>
        ${group('urgent', 'ฝึกก่อน', 'ได้ไม่ถึงครึ่งของเรื่องนี้', urgent.slice(0, 6))}${group('more', 'ฝึกเพิ่มอีกนิด', 'ได้เกินครึ่งแต่ยังไม่ถึง 80%', more.slice(0, 6))}
        ${strong.length ? `<div class="xq-g strong"><p class="xq-gh"><b>ทำได้ดีแล้ว</b><span>ได้ 80% ขึ้นไป</span></p><p class="xq-strong">${strong.slice(0, 8).map(([t, v]) => `<span>${esc(t)} ${v.ok}/${v.n}</span>`).join('')}</p></div>` : ''}
        <p class="small muted">กดปุ่มฝึกจุดอ่อนด้านบน ระบบจะรวมโจทย์เฉพาะเรื่องที่ยังพลาดให้ แล้วค่อยกลับมาสอบชุดนี้อีกครั้ง${single > 0 ? ` · อีก ${single} เรื่องมีเรื่องละข้อเดียว ดูได้ที่ “คะแนนแยกตามหัวข้อ” ด้านล่าง` : ''}</p>`
      : '<p class="small muted xr-ok">ไม่มีหัวข้อไหนต่ำกว่า 80% ในการสอบครั้งนี้</p>';
    const tile = (n, t, d) => `<div class="xr-tile"><b>${n}</b><span>${t}</span>${d ? `<i>${d}</i>` : ''}</div>`;
    return `<section class="card xrep">
      <h2>รายงานผลสอบ</h2>
      <div class="xr-bar" role="img" aria-label="ได้ ${p}% เป้าหมาย ${goal}%"><i class="${X.scoreClass(p)}" style="width:${Math.max(p, 2)}%"></i><span class="xr-goal" style="left:${goal}%"><em>เป้า ${goal}%</em></span></div>
      <p class="xr-line">ได้ <b>${p}%</b> (${a.score} จาก ${a.total} ข้อ) · ${need ? `ยังขาดอีก <b>${need} ข้อ</b>จึงจะถึงเป้า ${goal}%` : `<b>ถึงเป้า ${goal}% แล้ว</b>`}${band ? ` · เทียบเกณฑ์ ABRSM: <b>${band.name}</b>${band.next ? ` (${band.next})` : ''}` : ''}</p>
      <div class="xr-tiles">
        ${pp === null ? tile('ครั้งแรก', 'ของชุดสอบนี้', 'สอบอีกครั้งแล้วจะเห็นว่าดีขึ้นเท่าไร') : tile(`${p - pp > 0 ? '+' : ''}${p - pp}`, 'เทียบกับครั้งก่อน', `ครั้งก่อน ${pp}% ครั้งนี้ ${p}%`)}
        ${tile(mmss(a.durSec || 0), limit ? `จากเวลา ${Math.round(limit / 60)} นาที` : 'เวลาที่ใช้', `เฉลี่ยข้อละ ${Math.round((a.durSec || 0) / a.total)} วินาที`)}
        ${tile(blank, 'ข้อที่ไม่ได้ตอบ', blank ? 'ข้อที่เว้นไว้นับเป็นผิด รอบหน้าลองเดาให้ครบ' : 'ตอบครบทุกข้อ')}
      </div>
      ${secs.length > 1 ? `<h3>คะแนนรายตอน</h3><div class="breakdown">${secs.map((s) => { const q = pct(s.ok, s.n); return `<div class="brow"><span>${esc(secName(s.k))}</span><div class="bar"><i class="${X.scoreClass(q)}" style="width:${Math.max(q, 3)}%"></i></div><b>${s.ok}/${s.n}</b></div>`; }).join('')}</div>` : ''}
      ${prio}
      <p class="small xr-more"><a href="#/exams">ดูข้อสอบจำลองทั้งหมด →</a>${PAGES.myplan ? ` · <a href="#/myplan/${a.courseId}">แผนเรียนของคอร์สนี้ →</a>` : ''}</p>
    </section>`;
  };

  /* ---------- เมนูข้อสอบจำลอง #/exams ---------- */
  PAGES.exams = () => {
    const X = C(), rec = X.requireStudent(); if (!rec) return;
    const mine = (window.COURSES || []).filter((c) => !c.comingSoon && rec.courses.includes(c.id));
    let nAll = 0, nDone = 0, hinted = false;
    const blocks = mine.map((c) => {
      const sets = c.units.flatMap((u) => u.sets.filter((s) => s.exam).map((s) => ({ u, s })));
      if (!sets.length) return '';
      const goal = goalOf(rec.code, c.id);
      const rows = sets.map(({ u, s }) => {
        const list = examAttempts(rec.code, c.id, s.id), last = list[list.length - 1], best = list.length ? Math.max(...list.map((a) => pct(a.score, a.total))) : null;
        nAll++; if (list.length) nDone++;
        const hint = !list.length && !hinted ? (hinted = true, ' hint') : '';
        const trend = list.slice(-6).map((a) => { const q = pct(a.score, a.total); return `<i class="${X.scoreClass(q)}" style="height:${Math.max(12, q)}%" title="${q}%"></i>`; }).join('');
        return `<li class="${best !== null && best >= goal ? 'ok' : ''}"><div><b>${esc(s.title)}</b><span class="small muted">${u.part ? esc(u.part) + ' · ' : ''}${X.countQuestions(s)} ข้อ${s.timeLimitMin ? ` · ${s.timeLimitMin} นาที` : ''}</span>
            ${last ? `<span class="xl-meta"><span class="score-pill ${X.scoreClass(best)}">ดีที่สุด ${best}%</span><span class="small muted">สอบแล้ว ${list.length} ครั้ง · ล่าสุด ${pct(last.score, last.total)}% เมื่อ ${X.fmtDate(last.date)}</span></span>` : '<span class="small muted xl-new">ยังไม่เคยสอบชุดนี้</span>'}</div>
          ${trend ? `<div class="xl-trend" aria-hidden="true">${trend}</div>` : '<div></div>'}
          <div class="u-act"><button class="btn${hint}" data-play="${c.id}|${s.id}|exam">${last ? 'สอบอีกครั้ง' : 'เริ่มสอบ'}</button>${last ? `<a class="small" href="#/result/${last.id}">รายงานครั้งล่าสุด</a>` : ''}</div></li>`;
      }).join('');
      return `<section class="card xl-course" style="--c:${c.color}"><div class="sec-h"><h2>${esc(c.title)}</h2><span class="small muted">เป้าหมาย ${goal}%${PAGES.myplan ? ` · <a href="#/myplan/${c.id}">แผนเรียน</a>` : ''}</span></div><ol class="usteps xl-list">${rows}</ol></section>`;
    }).join('');
    X.$app.innerHTML = `${X.studentNav(rec)}<main class="xl">
      <div class="page-head"><p class="eyebrow">ข้อสอบจำลอง</p><h1>สอบจับเวลาเหมือนสนามจริง</h1><p class="muted">${nAll ? `มีชุดสอบจับเวลา ${nAll} ชุดในคอร์สที่เปิดไว้ สอบแล้ว ${nDone} ชุด ทำจบแล้วมีรายงานผลเทียบกับเป้าหมาย คะแนนรายตอน และเรื่องที่ควรฝึกก่อน` : 'คอร์สที่เปิดไว้ยังไม่มีชุดสอบจับเวลา'}</p></div>
      ${blocks || `<section class="card empty">ยังไม่มีข้อสอบจำลองให้ทำ <a href="#/courses">กลับไปที่ห้องเรียน →</a></section>`}
      <p class="small muted">ชุดฝึกทุกชุดในคอร์สเปลี่ยนเป็นโหมดสอบได้เช่นกัน เปิดบทที่ต้องการแล้วกด “โหมดสอบ” ใต้ชุดนั้น</p>
    </main>${X.watermark(rec)}`;
  };
})();
