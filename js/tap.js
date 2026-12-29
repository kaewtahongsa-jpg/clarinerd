/* =========================================================
   tap.js — ฟัง กด แตะ (26 ธ.ค. 2569)
   ที่มา: รายงาน docs/reports/ทำอย่างไรให้ Clarinerd น่าเรียน.md ชุดที่ 1 (บทเรียนต้องมีเสียงและให้ลงมือทำ ไม่ใช่อ่านแล้วเลือกอย่างเดียว)
   1) ปุ่ม "ฟังเสียงโน้ตนี้" ใต้ภาพโน้ตในบทเรียน ในเฉลย และในคลังศัพท์
      เสียงสร้างจากข้อมูลโน้ตของภาพนั้นเอง (ไม่ใช้ไฟล์เสียง) ระหว่างเล่น โน้ตที่กำลังดังจะเปลี่ยนสี
   2) คีย์เปียโนบนจอ และบรรทัดห้าเส้นที่แตะวางโน้ตได้ ใช้ในช่วง "ลองกดเอง" ของบทเรียน
      เขียนในบทเรียนเป็น <div class="tp-try" data-tp='{…}'></div> (ตัวช่วย TRYIT อยู่ใน window.LESSON_KIT)
   3) โจทย์แบบลงมือทำ: โจทย์ที่มี q.input ตอบด้วยการกดคีย์หรือวางโน้ต แทนการเลือก ก ข ค ง
      q.q q.c q.notation ยังครบเหมือนโจทย์เลือกคำตอบ หน้าที่ยังไม่รองรับ (สอนหน้าห้อง ห้องสด ใบงาน ไฟล์ Word) จึงใช้โจทย์เดียวกันได้ตามเดิม
   ใช้ Music (js/music.js) · VexFlow วาดบรรทัดและกุญแจ · หน้าเว็บเรียกผ่าน window.CN_TAP
   เอาไฟล์นี้ออกจาก index.html เมื่อไร เว็บกลับไปเป็นแบบเลือกคำตอบทั้งหมด และภาพโน้ตไม่มีปุ่มฟัง
   ========================================================= */
(() => {
  const M = Music;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LET = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const NAT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const SOL = { C: 'โด', D: 'เร', E: 'มี', F: 'ฟา', G: 'ซอล', A: 'ลา', B: 'ที' };
  const WHITE_PC = [0, 2, 4, 5, 7, 9, 11];
  const pcOf = (m) => ((m % 12) + 12) % 12;
  const isWhite = (m) => WHITE_PC.includes(pcOf(m));
  const letterOf = (m) => LET[WHITE_PC.indexOf(pcOf(m))];           // เฉพาะคีย์ขาว
  const dOfMidi = (m) => WHITE_PC.indexOf(pcOf(m)) + 7 * (Math.floor(m / 12) - 1); // ลำดับโน้ตบนบรรทัด (เท่ากับ Music.dIndex)
  const midiOfD = (d) => 12 * (Math.floor(d / 7) + 1) + NAT[LET[((d % 7) + 7) % 7]];
  const letterOfD = (d) => LET[((d % 7) + 7) % 7];
  const blackName = (m) => `${letterOf(m - 1)}♯/${letterOf(m + 1)}♭`;

  /* =========================================================
     1) ข้อมูลโน้ตของภาพ → เสียง
     score(n) คืน { ev: รายการเสียงสำหรับ Music.play, marks: [{k: ลำดับโน้ตในภาพ, t: วินาทีที่เริ่มดัง, d: ยาวกี่วินาที}], total, kind }
     หรือ null เมื่อภาพนั้นเล่นเป็นเสียงไม่ได้ (เช่น ภาพเครื่องหมายประจำกุญแจล้วน ภาพที่มีโน้ตประดับ ภาพหลายบรรทัด)
     ระดับเสียงของโน้ตแต่ละตัว (ตรวจกับภาพทั้งเว็บแล้ว 26 ธ.ค. 2569 ด้วยสคริปต์ที่ไล่ทุกภาพในบทเรียน คลังข้อสอบ และตัวสร้างโจทย์)
       1. มีเครื่องหมายเขียนหน้าโน้ต → ใช้เครื่องหมายนั้น
       2. ไม่ได้เขียน แต่ข้อมูลโน้ตมีเครื่องหมาย (เช่น F#4 ที่ซ่อนชาร์ปไว้เพราะมีผลมาจากต้นห้องหรือจากเครื่องหมายประจำกุญแจ) → ใช้ตามข้อมูล
       3. ข้อมูลเป็นชื่อโน้ตเปล่า → ใช้เครื่องหมายประจำกุญแจของภาพ ถ้าไม่มีก็เป็นเสียงปกติ
     ไม่ลากเครื่องหมายต่อไปถึงโน้ตตัวหลังในห้องเอง เพราะภาพที่ตั้งใจให้เป็นแบบนั้นเขียนข้อมูลไว้ตามข้อ 2 อยู่แล้ว ส่วนภาพอื่น (เช่น ภาพในเฉลยฝึกหู) ตั้งใจให้ตัวหลังเป็นเสียงปกติ
     ========================================================= */
  const QB = { '1/2': 8, w: 4, h: 2, q: 1, 8: 0.5, 16: 0.25, 32: 0.125, 64: 0.0625 }; // ค่าโน้ตเป็นจำนวนตัวดำ ('1/2' = breve)
  const SHARPS = ['F', 'C', 'G', 'D', 'A', 'E', 'B'], FLATS = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];
  const KS = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, 'C#': 7, F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5, Gb: -6, Cb: -7,
    Am: 0, Em: 1, Bm: 2, 'F#m': 3, 'C#m': 4, 'G#m': 5, 'D#m': 6, 'A#m': 7, Dm: -1, Gm: -2, Cm: -3, Fm: -4, Bbm: -5, Ebm: -6, Abm: -7 };
  const ACC = { '': 0, n: 0, '#': 1, '##': 2, b: -1, bb: -2 };
  const TEMPO = [[/largo|lento|grave/i, 52], [/adagio/i, 60], [/andantino/i, 84], [/andante/i, 76], [/moderato/i, 96], [/allegretto/i, 108], [/allegro/i, 126], [/vivace|vivo/i, 144], [/presto/i, 168]];
  const DYN = { ppp: 0.3, pp: 0.4, p: 0.55, mp: 0.75, mf: 1, f: 1.3, ff: 1.6, fff: 1.8 };
  const keyAlt = (key) => { const k = KS[key], o = {}; if (k) (k > 0 ? SHARPS.slice(0, k) : FLATS.slice(0, -k)).forEach((L) => { o[L] = k > 0 ? 1 : -1; }); return o; };

  function score(n) {
    if (n && n.grand) return M.grandScore ? M.grandScore(n) : null;
    if (!n || n.multi || n.multiRest || !Array.isArray(n.notes) || !n.notes.length) return null;
    const tup = {}; (n.tuplets || []).forEach((t) => { for (let i = t.start; i < t.start + t.count; i++) tup[i] = (t.occupied || 2) / t.count; });
    const tiedTo = {}; (n.ties || []).forEach(([a, b]) => { tiedTo[b] = a; });
    const ks = keyAlt(n.key);
    let k = -1, bad = false;
    const pitch = (key, shownAcc) => {
      const p = M.parse(key);
      const alt = shownAcc ? ACC[shownAcc] : p.acc ? p.accVal : (ks[p.letter] || 0);
      return 12 * (p.oct + 1) + NAT[p.letter] + alt;
    };
    const items = [];
    n.notes.forEach((x, i) => {
      if (x.bar) { items.push({ bar: true }); return; }
      k++;
      if (x.ghost) return;                        // เครื่องหมายที่วาดลอย ๆ ไม่มีเสียง
      let b = QB[String(x.dur || 'w')]; if (!b) { bad = true; return; }
      for (let d = 0, add = b; d < (x.dots || 0); d++) { add /= 2; b += add; }
      if (tup[i]) b *= tup[i];
      if (x.rest) { items.push({ i, k, beats: b, rest: true }); return; }
      // โน้ตประดับ (trill turn mordent) และ appoggiatura เล่นจริงได้หลายแบบตามยุคและบริบท จึงไม่ใส่เสียงให้ภาพนั้น · acciaccatura (โน้ตประดับมีขีด) เล่นเป็นโน้ตสั้นมากก่อนโน้ตหลัก
      if (!x.keys || !x.keys.length || x.orn || (x.grace && !x.grace.slash)) { bad = true; return; }
      try {
        const midi = x.keys.map((key, j) => pitch(key, x.hideAcc ? '' : (x.accs ? (x.accs[j] || '') : M.parse(key).acc)));
        const grace = x.grace && x.grace.keys ? x.grace.keys.map((key) => pitch(key, M.parse(key).acc)) : null;
        items.push({ i, k, beats: b, midi, x, grace });
      } catch (e) { bad = true; }
    });
    const sounding = items.filter((it) => it.midi);
    if (bad || !sounding.length) return null;
    const ev = [], marks = []; let t = 0;
    const push = (e, kk) => { ev.push(e); (kk || []).forEach((v) => marks.push({ k: v, t, d: e.len || e.dur })); t += e.dur; };
    const sameBeats = new Set(sounding.map((it) => it.beats)).size === 1;
    const rhythmic = !!n.time || !sameBeats || items.some((it) => it.rest) || !!(n.ties && n.ties.length);

    /* --- ภาพที่ตั้งใจให้ดูระดับเสียง (ชื่อโน้ต บันไดเสียง ขั้นคู่ คอร์ด): เล่นทีละตัวด้วยความยาวเท่ากัน --- */
    if (!rhythmic) {
      const chords = sounding.filter((it) => it.midi.length > 1);
      if (sounding.length === 2 && !chords.length && sounding[0].midi[0] !== sounding[1].midi[0] && !items.some((it) => it.bar)) {
        // โน้ตสองตัว: ฟังทีละตัว แล้วฟังพร้อมกัน จะได้ยินระยะห่าง
        push({ notes: sounding[0].midi, dur: 0.75 }, [sounding[0].k]); push({ notes: sounding[1].midi, dur: 0.85 }, [sounding[1].k]);
        push({ rest: true, dur: 0.3 }); push({ notes: [sounding[0].midi[0], sounding[1].midi[0]], dur: 1.4 }, [sounding[0].k, sounding[1].k]);
        return { ev, marks, total: t, kind: 'pitch' };
      }
      const step = sounding.length > 9 ? 0.46 : 0.6;
      items.forEach((it) => {
        if (it.bar) { if (ev.length) push({ rest: true, dur: 0.35 }); return; }
        if (!it.midi) return;
        if (it.midi.length > 1 && chords.length <= 2) { // คอร์ด: ไล่ทีละเสียงจากล่างขึ้นบน แล้วกดพร้อมกัน
          it.midi.slice().sort((a, b) => a - b).forEach((m) => push({ notes: [m], dur: 0.42 }, [it.k]));
          push({ notes: it.midi, dur: 1.35 }, [it.k]); push({ rest: true, dur: 0.25 });
        } else push({ notes: it.midi, dur: it.midi.length > 1 ? 1 : step }, [it.k]);
      });
      return { ev, marks, total: t, kind: chords.length ? 'chord' : 'pitch' };
    }

    /* --- ภาพที่มีจังหวะ: เล่นตามค่าโน้ต มีเสียงเคาะจังหวะเบา ๆ เมื่อภาพมีอัตราจังหวะ --- */
    let top = 0, bot = 4;
    if (n.time) { const m = /^(\d+)\/(\d+)$/.exec(n.time === 'C' ? '4/4' : n.time === 'C|' ? '2/2' : n.time); if (m) { top = +m[1]; bot = +m[2]; } }
    const compound = top > 3 && top % 3 === 0 && bot >= 8;
    const beatQ = compound ? (4 / bot) * 3 : 4 / bot, barQ = (top * 4) / bot;
    const minBeats = Math.min(...sounding.map((it) => it.beats));
    let bpm = minBeats <= 0.25 ? 72 : 88, marked = false;
    if (n.tempo) { const mm = /=\s*(\d{2,3})/.exec(n.tempo), f = TEMPO.find(([re]) => re.test(n.tempo)); if (mm) { bpm = +mm[1]; marked = true; } else if (f) bpm = f[1]; }
    let q = 60 / Math.max(40, Math.min(208, bpm));
    if (marked && compound) q /= 1.5;                        // ตัวเลขความเร็วของอัตราจังหวะผสมนับเป็นตัวดำประจุด
    if (minBeats >= 2) q = Math.min(q, 1.3 / minBeats);       // ภาพที่มีแต่ตัวขาวตัวกลม ไม่ต้องรอนานเกินไป
    const hp = {};
    (n.hairpins || []).forEach(([a, b, dir]) => { const idx = []; for (let i = a; i <= b; i++) if (n.notes[i] && !n.notes[i].bar) idx.push(i); idx.forEach((i, j) => { hp[i] = { f: idx.length > 1 ? j / (idx.length - 1) : 0, up: dir !== '>' }; }); });
    let pos = 0, vol = 1, segStart = 0, fermata = false;
    const on = [], merged = {}, segs = [];
    items.forEach((it) => {
      if (it.bar) { segs.push([segStart, pos]); segStart = pos; return; }
      if (it.rest) { pos += it.beats; return; }
      const x = it.x, arts = [].concat(x.art || []), dyn = DYN[String(x.txt || '').trim()];
      if (dyn !== undefined) vol = dyn;
      let v = vol; if (hp[it.i]) v *= hp[it.i].up ? 0.6 + 0.8 * hp[it.i].f : 1.4 - 0.8 * hp[it.i].f;
      if (arts.includes('a>') || arts.includes('a^')) v *= 1.5;
      const from = tiedTo[it.i] !== undefined ? (merged[tiedTo[it.i]] || on.find((e) => e.i === tiedTo[it.i])) : null;
      if (from && from.midi.join() === it.midi.join()) { from.len += it.beats; from.ks.push(it.k); merged[it.i] = from; pos += it.beats; return; } // เส้นโยงเสียง: ไม่เล่นซ้ำ ลากเสียงต่อ
      let len = it.beats, hold = 0;
      if (arts.includes('av')) len *= 0.3; else if (arts.includes('a.')) len *= 0.45;
      if (arts.includes('a@a')) { hold = it.beats * 0.8; fermata = true; }
      on.push({ i: it.i, ks: [it.k], pos, midi: it.midi, len: len + hold, vol: v, grace: it.grace });
      pos += it.beats + hold;
    });
    segs.push([segStart, pos]);
    const clicks = [];
    if (top && !fermata) segs.forEach(([a, b], si) => {
      const L = b - a; if (L < 1e-6) return;
      const off = si === 0 && segs.length > 1 && L < barQ - 1e-6 ? barQ - L : 0;   // ห้องยก (ห้องแรกไม่ครบ) เสียงเคาะหนักต้องตกที่ห้องถัดไป
      for (let j = 0; j * beatQ < off + L - 1e-6; j++) { const p = j * beatQ; if (p < off - 1e-6) continue; const r = p % barQ; clicks.push({ pos: a + p - off, acc: r < 1e-6 || barQ - r < 1e-6 }); }
    });
    else if (!top && !fermata) for (let p = 0; p < pos - 1e-6; p += 1) clicks.push({ pos: p, acc: false }); // ไม่มีอัตราจังหวะ (เช่น ภาพเทียบค่าโน้ต): เคาะเบา ๆ ทุกตัวดำ จะได้ยินว่าโน้ตยาวกี่เคาะ
    const T = new Map(), at = (p) => { const key = Math.round(p * 960); if (!T.has(key)) T.set(key, { p }); return T.get(key); };
    at(0); at(pos);
    on.forEach((e) => Object.assign(at(e.pos), { notes: e.midi, len: e.len, vol: e.vol, ks: e.ks, grace: e.grace }));
    clicks.forEach((c) => { at(c.pos).click = c.acc; });
    const pts = [...T.values()].sort((a, b) => a.p - b.p);
    for (let j = 0; j < pts.length - 1; j++) {
      const a = pts[j], e = { dur: (pts[j + 1].p - a.p) * q };
      if (a.grace) a.grace.forEach((g) => push({ notes: [g], dur: 0.09 }));
      if (a.notes) { e.notes = a.notes; e.len = a.len * q; if (Math.abs(a.vol - 1) > 0.01) e.vol = a.vol; } else e.rest = true;
      if (a.click !== undefined) { e.click = a.click; e.cv = 0.45; }
      push(e, a.notes ? a.ks : null);
    }
    const onePitch = new Set(sounding.map((it) => it.midi.join())).size === 1;
    return { ev, marks, total: t, kind: onePitch ? 'rhythm' : 'tune' };
  }

  /* ---------- เล่นเสียงของภาพ พร้อมเปลี่ยนสีโน้ตที่กำลังดัง ---------- */
  const play0 = M.play, stop0 = M.stop;
  let NOW = null;
  function clearNow() {
    if (!NOW) return;
    NOW.timers.forEach(clearTimeout); NOW.els.forEach((g) => g.classList.remove('tp-now'));
    if (NOW.btn && NOW.btn.isConnected) { NOW.btn.textContent = NOW.short ? '▶' : '▶ ฟังอีกครั้ง'; NOW.btn.classList.remove('on'); }
    NOW = null;
  }
  // iPhone ที่ปิดเสียงเรียกเข้าไว้: บอก Safari (16.4 ขึ้นไป) ว่านี่คือเสียงของบทเรียน ให้เล่นออกลำโพงได้ · ไม่แตะค่าที่ห้องซ้อมตั้งไว้ตอนอัดเสียง
  const audioOn = () => { try { const s = navigator.audioSession; if (s && s.type === 'auto') s.type = 'playback'; } catch (e) { /* เบราว์เซอร์อื่นไม่มีค่านี้ */ } };
  // เสียงอื่นของเว็บเริ่มเล่นหรือสั่งหยุดเมื่อไร ให้เลิกเปลี่ยนสีโน้ตด้วย
  M.play = (ev) => { audioOn(); clearNow(); return play0(ev); };
  M.stop = () => { clearNow(); return stop0(); };
  function playScore(sc, staffEl, btn) {
    clearNow(); audioOn();
    play0(sc.ev);
    const notes = staffEl ? [...staffEl.querySelectorAll('.vf-stavenote')].filter((g) => !g.parentElement.closest('.vf-stavenote')) : [];
    const timers = [], els = new Set(), me = {};
    sc.marks.forEach((m) => {
      const g = notes[m.k]; if (!g) return; els.add(g);
      timers.push(setTimeout(() => g.classList.add('tp-now'), 60 + m.t * 1000));
      timers.push(setTimeout(() => g.classList.remove('tp-now'), 60 + (m.t + m.d) * 1000 - 40));
    });
    timers.push(setTimeout(() => { if (NOW === me) clearNow(); }, 60 + sc.total * 1000 + 350));
    Object.assign(me, { timers, els, btn, short: !!(btn && btn._tp && btn._tp.short) });
    NOW = me;
    if (btn) { btn.textContent = me.short ? '■' : '■ หยุด'; btn.classList.add('on'); }
  }

  /* ---------- ปุ่มฟังใต้ภาพโน้ต: เสียบที่ Music.renderStaff จึงได้ทุกหน้าโดยไม่ต้องแก้หน้าเหล่านั้น ---------- */
  const LISTEN_LABEL = { harmony: 'ฟังเสียงนี้', rhythm: 'ฟังจังหวะนี้', chord: 'ฟังเสียงคอร์ดนี้', pitch: 'ฟังเสียงโน้ตนี้', tune: 'ฟังเสียงโน้ตนี้' };
  // ภาพประกอบบทเรียน เฉลย และคลังศัพท์ ใส่ปุ่มเสมอ · ภาพของโจทย์ ใส่เมื่อเฉลยแล้วเท่านั้น (ก่อนตอบ เสียงอาจบอกคำตอบ)
  function wantsListen(el) {
    if (el.closest('.sm-item, .sheet, .tp-try, .tp-in, .gm-m')) return false;
    if (el.matches('.lesson-staff, .ex-img, #glStaff, #vcStaff')) return true;
    const box = el.closest('.pv-q, #lpTry, main.play, .klass-q');
    return !!(box && el.matches('#staff, .pv-staff, #tryStaff, #lpStaff, #klStaff') && box.querySelector('.feedback'));
  }
  function addListen(el, n) {
    const host = el.parentNode; if (!host || !el.isConnected) return;
    let after = el;
    if (after.nextElementSibling && after.nextElementSibling.classList.contains('staff-hint')) after = after.nextElementSibling;
    if (after.nextElementSibling && after.nextElementSibling.classList.contains('tp-listen')) after.nextElementSibling.remove();
    if (!wantsListen(el)) return;
    if (n.multi) { // ภาพหลายบรรทัด: ปุ่มเล็กท้ายแต่ละบรรทัด
      [...el.children].filter((x) => x.classList.contains('sm-item')).forEach((item, i) => {
        const it = n.multi[i], sc = it && score(it.n); if (!sc) return;
        const b = document.createElement('button'); b.type = 'button'; b.className = 'tp-play tp-play-row'; b.dataset.tpListen = ''; b.textContent = '▶';
        b.setAttribute('aria-label', `${LISTEN_LABEL[sc.kind]}${it.label ? ' บรรทัด ' + it.label : ''}`); b.title = LISTEN_LABEL[sc.kind];
        b._tp = { el: item.querySelector('.sm-staff'), sc, short: true };
        item.appendChild(b);
      });
      return;
    }
    const sc = score(n); if (!sc) return;
    const row = document.createElement('div'); row.className = 'tp-listen';
    row.innerHTML = `<button type="button" class="tp-play" data-tp-listen>▶ ${LISTEN_LABEL[sc.kind]}</button>`;
    row.firstChild._tp = { el, sc };
    after.after(row);
  }
  const renderStaff0 = M.renderStaff;
  M.renderStaff = (el, n) => { const r = renderStaff0(el, n); try { if (el && n) addListen(el, n); } catch (e) { /* ภาพยังแสดงได้ตามปกติ */ } return r; };

  /* =========================================================
     2) คีย์เปียโน (SVG)
     key(midi) → { cls, lab, sub, attrs: {ชื่อ: ค่า} ใส่เป็น data-*, aria }
     ========================================================= */
  const WW = 46, WH = 156, BW = 28, BH = 98;
  function pianoHTML(o) {
    const whites = []; for (let m = o.lo; whites.length < o.whites; m++) if (isWhite(m)) whites.push(m);
    const last = whites[whites.length - 1], W = WW * whites.length;
    const attr = (a) => Object.keys(a || {}).map((k) => ` data-${k}="${esc(a[k])}"`).join('');
    const g = (m, cls, inner) => { const k = o.key(m) || {}; return `<g class="tp-key ${cls} ${k.cls || ''}" data-tp-midi="${m}"${attr(k.attrs)} tabindex="0" role="button" aria-label="${esc(k.aria || (isWhite(m) ? 'คีย์ขาว' : 'คีย์ดำ'))}">${inner(k)}</g>`; };
    let h = `<svg class="tp-piano" viewBox="0 0 ${W} ${WH + 4}" style="max-width:${Math.max(280, whites.length * 62)}px" role="group" aria-label="คีย์เปียโน">`;
    whites.forEach((m, i) => { h += g(m, 'tp-w', (k) => `<rect x="${i * WW + 1}" y="1" width="${WW - 2}" height="${WH}" rx="5"/>${k.lab ? `<text class="tp-lab" x="${i * WW + WW / 2}" y="${WH - (k.sub ? 31 : 16)}">${esc(k.lab)}</text>` : ''}${k.sub ? `<text class="tp-sub" x="${i * WW + WW / 2}" y="${WH - 12}">${esc(k.sub)}</text>` : ''}`); });
    whites.forEach((m, i) => { const b = m + 1; if (isWhite(b) || b > last) return; h += g(b, 'tp-b', (k) => `<rect x="${(i + 1) * WW - BW / 2}" y="1" width="${BW}" height="${BH}" rx="4"/>${k.lab ? `<text class="tp-lab" x="${(i + 1) * WW}" y="${BH - 12}">${esc(k.lab)}</text>` : ''}`); });
    return h + '</svg>';
  }
  const tone = (m, dur) => { try { M.play([{ notes: [m], dur: dur || 0.9 }]); } catch (e) { /* เบราว์เซอร์ไม่มีเสียง */ } };
  const flash = (el, cls, ms) => { if (!el) return; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms || 220); };

  /* =========================================================
     บรรทัดห้าเส้นที่แตะได้ — VexFlow วาดบรรทัดกับกุญแจ ส่วนหัวโน้ตและเส้นน้อยวาดเองเพื่อใส่สีและย้ายตำแหน่งได้ทันที
     staffDraw(host, { clef, lo, hi, tap(d) }) → { set(notes) } · notes = [{ d, cls, label }] (ตัวแรกอยู่ซ้าย)
     ========================================================= */
  const TOPD = { treble: 38, bass: 26 }, NS = 'http://www.w3.org/2000/svg';
  const sv = (tag, a) => { const el = document.createElementNS(NS, tag); Object.keys(a || {}).forEach((k) => el.setAttribute(k, a[k])); return el; };
  function staffDraw(host, o) {
    host.innerHTML = '';
    if (!window.Vex) { host.textContent = '(โหลดตัวแสดงโน้ตไม่สำเร็จ ตรวจสอบอินเทอร์เน็ต)'; return null; }
    const VF = Vex.Flow, W = 172, H = 126, S = 2;
    const r = new VF.Renderer(host, VF.Renderer.Backends.SVG); r.resize(W * S, H * S);
    const c = r.getContext(); c.scale(S, S);
    const stave = new VF.Stave(3, 3, W - 6); stave.addClef(o.clef); stave.setContext(c).draw();
    const svg = host.querySelector('svg'); if (!svg) return null;
    svg.classList.add('tp-staff'); svg.removeAttribute('width'); svg.removeAttribute('height'); svg.style.width = ''; svg.style.height = '';
    const yTop = stave.getYForLine(0), topD = TOPD[o.clef], botD = topD - 8, x0 = stave.getNoteStartX();
    const yOf = (d) => yTop + (topD - d) * 5;
    const layer = sv('g', { class: 'tp-notes' }), ghost = sv('g', { class: 'tp-ghost' });
    svg.appendChild(ghost); svg.appendChild(layer);
    const head = (g, d, x, cls, label) => {
      const y = yOf(d);
      for (let e = botD - 2; e >= d; e -= 2) g.appendChild(sv('line', { class: 'tp-ledger', x1: x - 11, x2: x + 11, y1: yOf(e), y2: yOf(e) }));
      for (let e = topD + 2; e <= d; e += 2) g.appendChild(sv('line', { class: 'tp-ledger', x1: x - 11, x2: x + 11, y1: yOf(e), y2: yOf(e) }));
      g.appendChild(sv('ellipse', { class: 'tp-nh ' + (cls || ''), cx: x, cy: y, rx: 6.5, ry: 4.7, transform: `rotate(-20 ${x} ${y})` }));
      if (label) { const tx = sv('text', { class: 'tp-name ' + (cls || ''), x: x + 13, y: y + 4 }); tx.textContent = label; g.appendChild(tx); }
    };
    const xs = [x0 + 30, x0 + 78];
    const set = (notes) => { layer.textContent = ''; (notes || []).forEach((nt, i) => head(layer, nt.d, xs[Math.min(i, 1)], nt.cls, nt.label)); };
    if (o.tap) {
      svg.classList.add('tp-tappable');
      const dAt = (e) => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse()); return Math.max(o.lo, Math.min(o.hi, Math.round(topD - (p.y - yTop) / 5))); };
      svg.addEventListener('click', (e) => { ghost.textContent = ''; o.tap(dAt(e)); });
      svg.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; ghost.textContent = ''; head(ghost, dAt(e), xs[0]); });
      svg.addEventListener('pointerleave', () => { ghost.textContent = ''; });
    }
    return { set, svg };
  }
  /** คำบอกตำแหน่งบนบรรทัด: [ไทย, อังกฤษ] */
  function posName(d, clef) {
    const p = d - (TOPD[clef] - 8);
    if (p >= 0 && p <= 8) return p % 2 === 0 ? [`เส้นที่ ${p / 2 + 1}`, `line ${p / 2 + 1}`] : [`ช่องที่ ${(p + 1) / 2}`, `space ${(p + 1) / 2}`];
    if (p === -1) return ['ใต้เส้นที่ 1 (เกาะใต้บรรทัด)', 'just below line 1'];
    if (p === -2) return ['เส้นน้อยใต้บรรทัด', 'the ledger line below the stave'];
    if (p === 9) return ['เหนือเส้นที่ 5 (เกาะบนบรรทัด)', 'just above line 5'];
    if (p === 10) return ['เส้นน้อยเหนือบรรทัด', 'the ledger line above the stave'];
    return p < 0 ? ['ใต้บรรทัด', 'below the stave'] : ['เหนือบรรทัด', 'above the stave'];
  }

  /* =========================================================
     3) โจทย์แบบลงมือทำ (q.input)
     piano: { kind, lo: midi ของ C ตัวซ้ายสุด, whites, keys: {midi: ชื่อที่ตรงกับตัวเลือก}, text: {midi: [ตัวใหญ่, ตัวเล็ก]}, show: 'all' | 'c' | 'none', where, q }
     staff: { kind, clef, lo, hi, pos: {ลำดับโน้ต: ชื่อที่ตรงกับตัวเลือก}, cap: {ลำดับโน้ต: ป้ายข้างหัวโน้ตตอนเฉลย}, q, noStaff }
     คำตอบเก็บเป็นลำดับใน q.choices เหมือนโจทย์เลือกคำตอบ ระบบคะแนน ฝึกซ้ำ และผลที่ครูเห็นจึงใช้ได้ตามเดิม
     ========================================================= */
  const REG = {}; let SEQ = 0;
  function expand(q) {
    const I = q.input; if (!I || q._tpx || !q.choices) return;
    Object.values(I.kind === 'piano' ? I.keys : I.pos).forEach((lab) => { if (!q.choices.includes(lab)) q.choices.push(lab); });
    q._tpx = 1;
  }
  const usable = (q) => !!(q && q.input && q.choices && (q.input.kind === 'piano' || (q.input.kind === 'staff' && window.Vex)));
  /** คืน HTML ของช่องตอบ (ว่าง = โจทย์นี้ใช้ตัวเลือกปกติ) · o.attr(j) = data-* ที่หน้านั้นใช้รับคำตอบข้อ j · o.reveal = เฉลยแล้ว */
  function inputHTML(q, r, o) {
    if (!usable(q)) return '';
    expand(q);
    const id = 'tpi' + (++SEQ);
    REG[id] = { q, r: r === undefined ? null : r, o: o || {} };
    return `<div class="tp-in tp-in-${q.input.kind}" id="${id}" data-tp-in></div>`;
  }
  function mountInput(el) {
    const R = REG[el.id]; el.removeAttribute('data-tp-in'); if (!R) return;
    delete REG[el.id];
    (R.q.input.kind === 'piano' ? mountPianoIn : mountStaffIn)(el, R);
  }
  function mountPianoIn(el, R) {
    const q = R.q, I = q.input, reveal = !!R.o.reveal, r = R.r;
    el.innerHTML = pianoHTML({ lo: I.lo, whites: I.whites || 7, key: (m) => {
      const label = I.keys[m], j = label === undefined ? -1 : q.choices.indexOf(label), tx = (I.text || {})[m] || [];
      const show = reveal || I.show === 'all' || (I.show === 'c' && pcOf(m) === 0);
      const cls = reveal ? (j === q.answer ? 'right' : j >= 0 && j === r ? 'wrong' : '') : (j >= 0 && j === r ? 'picked' : '');
      return { cls, lab: show ? tx[0] : '', sub: show ? tx[1] : '', attrs: !reveal && j >= 0 && R.o.attr ? R.o.attr(j) : null, aria: label || (isWhite(m) ? 'คีย์ขาว' : 'คีย์ดำ') };
    } }) + (I.where ? `<p class="small muted tp-where">${esc(I.where)}</p>` : '');
  }
  function mountStaffIn(el, R) {
    const q = R.q, I = q.input, reveal = !!R.o.reveal, lo = M.dIndex(I.lo), hi = M.dIndex(I.hi);
    const right = q.choices[q.answer], ds = Object.keys(I.pos).map(Number).sort((a, b) => a - b);
    const okD = ds.filter((d) => I.pos[d] === right);
    let cur = typeof q._tap === 'number' ? q._tap : null;
    if (cur === null && R.r !== null) { const same = ds.filter((d) => I.pos[d] === q.choices[R.r]); cur = same.length ? same[0] : null; } // เฉลยให้ดูโดยไม่ได้แตะเอง (หน้าดูตัวอย่าง)
    el.innerHTML = `<div class="staff tp-staffbox"></div>${reveal ? '' : `<div class="tp-ctl"><button type="button" class="btn sm" data-tp-nudge="-1" aria-label="เลื่อนโน้ตลง 1 ขั้น" disabled>▼ ลง</button><button type="button" class="btn sm" data-tp-nudge="1" aria-label="เลื่อนโน้ตขึ้น 1 ขั้น" disabled>▲ ขึ้น</button><button type="button" class="btn primary tp-ok" disabled>ตอบ</button></div><p class="small muted tp-tip">แตะบรรทัดเพื่อวางโน้ต ปรับขึ้นลงได้ทีละขั้น แล้วกด “ตอบ”</p>`}`;
    const cap = (d) => (I.cap && I.cap[d]) || '';
    const paint = () => {
      const notes = [];
      if (reveal) {
        const ok = cur !== null && I.pos[cur] === right;
        if (cur !== null) notes.push({ d: cur, cls: ok ? 'right' : 'wrong', label: cap(cur) });
        if (!ok && okD.length) { const best = cur === null ? okD[0] : okD.slice().sort((a, b) => Math.abs(a - cur) - Math.abs(b - cur))[0]; notes.push({ d: best, cls: 'right', label: cap(best) }); }
      } else if (cur !== null) notes.push({ d: cur });
      st.set(notes);
      const okBtn = el.querySelector('.tp-ok');
      if (okBtn) {
        const j = cur === null ? -1 : q.choices.indexOf(I.pos[cur]);
        okBtn.disabled = j < 0; el.querySelectorAll('[data-tp-nudge]').forEach((b) => { b.disabled = cur === null; });
        if (j >= 0 && R.o.attr) Object.assign(okBtn.dataset, R.o.attr(j));
      }
    };
    const place = (d) => { cur = Math.max(lo, Math.min(hi, d)); q._tap = cur; paint(); tone(midiOfD(cur), 0.6); };
    const st = staffDraw(el.querySelector('.tp-staffbox'), { clef: I.clef, lo, hi, tap: reveal ? null : place });
    if (!st) return;
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-tp-nudge]'); if (b && cur !== null) place(cur + (+b.dataset.tpNudge)); });
    paint();
  }

  /* =========================================================
     ช่วง "ลองกดเอง" ในบทเรียน
     piano: { kind:'piano', lo:'C4', whites:8, names:'th'|'en'|'kid'|'none', staff:'treble'|'bass'|'', quiz:'read'|'find'|'', n:5, mood:'highlow', title, hint }
     staff: { kind:'staff', clef, lo:'D4', hi:'G5', names:'th'|'en'|'kid'|'pos', quiz:true, n:5, title, hint }
     steps: { kind:'steps', lo:'C4', whites:8, terms:'th'|'en', quiz:true, n:5, title, hint }  (ครึ่งเสียง เต็มเสียง)
     ไม่เก็บคะแนน ตอบผิดลองใหม่ได้ทันที
     ========================================================= */
  const nameOf = (L, names) => (names === 'kid' ? SOL[L] : names === 'en' ? L : `${L} (${SOL[L]})`);
  const keyText = (L, names) => (names === 'kid' ? [SOL[L], ''] : names === 'en' ? [L, ''] : names === 'none' ? ['', ''] : [L, SOL[L]]);
  const shuffled = (a) => M.shuffle(a);
  const shell = (cfg, body) => `<div class="tp-top"><span class="tp-badge">ลองกดเอง</span><b>${esc(cfg.title || '')}</b></div>${cfg.hint ? `<p class="tp-hint">${esc(cfg.hint)}</p>` : ''}${body}`;
  const quizBar = (cfg) => (cfg.quiz ? `<div class="tp-foot"><button type="button" class="btn sm" data-tp-quiz>ลองทำ ${cfg.n || 5} ข้อ</button><span class="small muted">ไม่เก็บคะแนน ตอบผิดลองใหม่ได้</span></div>` : '');
  /** ตัวเดินโจทย์สั้น ๆ ในช่วงลองกดเอง: ask(i) ตั้งโจทย์ข้อ i · คืน { answer(ok, wrongMsg), stop() } */
  function runner(el, cfg, list, ask, done) {
    const say = el.querySelector('.tp-say'), foot = el.querySelector('.tp-foot');
    let i = 0, first = 0, tried = false, lock = false;
    const show = () => { tried = false; lock = false; say.className = 'tp-say ask'; say.innerHTML = `<b>ข้อ ${i + 1}/${list.length}</b> ${esc(ask(list[i]))}`; };
    if (foot) foot.innerHTML = '<button type="button" class="btn sm ghost" data-tp-quit>เลิกทำ กลับไปกดเล่น</button>';
    show();
    return {
      cur: () => list[i], locked: () => lock,
      answer(ok, wrongMsg) {
        if (lock) return;
        if (!ok) { tried = true; say.className = 'tp-say no'; say.innerHTML = `<b>ยังไม่ใช่</b> ${esc(wrongMsg)} ลองอีกที`; return; }
        if (!tried) first++;
        lock = true; say.className = 'tp-say ok'; say.innerHTML = '<b>ถูกต้อง</b>';
        setTimeout(() => {
          if (!el.isConnected) return;
          if (++i < list.length) return show();
          say.className = 'tp-say ok'; say.innerHTML = `<b>ครบ ${list.length} ข้อแล้ว</b> ตอบถูกตั้งแต่ครั้งแรก ${first} ข้อ`;
          if (foot) foot.innerHTML = `<button type="button" class="btn sm" data-tp-quiz>ทำอีกรอบ</button><button type="button" class="btn sm ghost" data-tp-quit>กลับไปกดเล่น</button>`;
          done();
        }, 750);
      },
    };
  }

  function tryPiano(el, cfg) {
    const lo = M.midi(cfg.lo || 'C4'), whites = cfg.whites || 8, names = cfg.names || 'th', clef = cfg.staff || '';
    const range = []; for (let m = lo; range.length < whites; m++) if (isWhite(m)) range.push(m);
    let run = null, st = null, hide = false;
    const idle = cfg.mood === 'highlow' ? 'กดคีย์ทางซ้ายสุด แล้วกดคีย์ทางขวาสุด ฟังว่าเสียงต่างกันอย่างไร' : clef ? 'กดคีย์ไหนก็ได้ แล้วดูว่าโน้ตตัวนั้นอยู่ตรงไหนของบรรทัด' : 'กดคีย์ไหนก็ได้ ฟังเสียง แล้วดูชื่อของคีย์นั้น';
    const piano = () => pianoHTML({ lo, whites, key: (m) => {
      if (!isWhite(m)) return { aria: 'คีย์ดำ ' + blackName(m) };
      const L = letterOf(m), tx = hide ? (pcOf(m) === 0 && names !== 'kid' ? keyText(L, names) : ['', '']) : keyText(L, names);
      return { lab: tx[0], sub: tx[1], aria: 'คีย์ ' + nameOf(L, names === 'none' ? 'th' : names) };
    } });
    const draw = () => {
      el.innerHTML = shell(cfg, `${clef ? '<div class="staff tp-staffbox tp-mini"></div>' : ''}<div class="tp-pianobox">${piano()}</div><p class="tp-say">${esc(idle)}</p>${quizBar(cfg)}`);
      st = clef ? staffDraw(el.querySelector('.tp-staffbox'), { clef }) : null;
    };
    const repaintKeys = () => { el.querySelector('.tp-pianobox').innerHTML = piano(); };
    const sayFree = (m) => {
      const say = el.querySelector('.tp-say'); say.className = 'tp-say';
      if (cfg.mood === 'highlow') { const f = (m - lo) / (range[range.length - 1] - lo); say.textContent = f < 0.34 ? '🐻 เสียงต่ำ ทุ้ม เหมือนหมีใหญ่' : f > 0.66 ? '🐦 เสียงสูง แหลม เหมือนนกน้อย' : 'เสียงกลาง ๆ ไม่สูงไม่ต่ำ'; return; }
      if (!isWhite(m)) { say.textContent = `คีย์ดำ ${blackName(m)}`; if (st) st.set([]); return; }
      const L = letterOf(m), d = dOfMidi(m);
      say.innerHTML = `<b>${esc(nameOf(L, names === 'none' ? 'th' : names))}</b>${clef ? ' · ' + esc(posName(d, clef)[0]) : ''}${m === 60 ? ' · โดกลาง (Middle C)' : ''}`;
      if (st) st.set([{ d, label: names === 'kid' ? SOL[L] : L }]);
    };
    const startQuiz = () => {
      const n = cfg.n || 5; let list = [];
      while (list.length < n) list = list.concat(shuffled(range)); list = list.slice(0, n);
      hide = cfg.quiz === 'find'; repaintKeys(); if (st) st.set([]);
      run = runner(el, cfg, list, (m) => {
        if (cfg.quiz === 'find') { if (st) st.set([]); return `กดคีย์ ${nameOf(letterOf(m), names)}${range.filter((x) => letterOf(x) === letterOf(m)).length > 1 ? (m === range[0] ? ' ตัวล่าง' : ' ตัวบน') : ''}`; }
        if (st) st.set([{ d: dOfMidi(m) }]);
        return 'โน้ตบนบรรทัดตัวนี้ คือคีย์ไหน';
      }, () => { run = null; hide = false; repaintKeys(); });
    };
    draw();
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-tp-quiz]')) return startQuiz();
      if (e.target.closest('[data-tp-quit]')) { run = null; hide = false; return draw(); }
      const k = e.target.closest('[data-tp-midi]'); if (!k) return;
      const m = +k.dataset.tpMidi;
      if (!run) return sayFree(m);
      if (run.locked()) return;
      const want = run.cur(), ok = m === want;
      flash(k, ok ? 'right' : 'wrong', 600);
      if (ok && st && cfg.quiz === 'find') st.set([{ d: dOfMidi(m), cls: 'right', label: names === 'kid' ? SOL[letterOf(m)] : letterOf(m) }]);
      run.answer(ok, isWhite(m) ? `คีย์นี้คือ ${nameOf(letterOf(m), names === 'none' ? 'th' : names)}` : 'คีย์นี้เป็นคีย์ดำ');
    });
  }

  function tryStaff(el, cfg) {
    const clef = cfg.clef || 'treble', names = cfg.names || 'th', lo = M.dIndex(cfg.lo || 'E4'), hi = M.dIndex(cfg.hi || 'F5');
    const range = []; for (let d = lo; d <= hi; d++) range.push(d);
    const lab = (d) => (names === 'kid' ? SOL[letterOfD(d)] : letterOfD(d));
    const full = (d) => (names === 'pos' ? posName(d, clef)[0] : nameOf(letterOfD(d), names));
    let run = null, st = null;
    const idle = names === 'pos' ? 'แตะที่เส้นหรือช่องไหนก็ได้ แล้วดูว่าตรงนั้นเรียกว่าอะไร' : 'แตะที่เส้นหรือช่องไหนก็ได้ ฟังเสียง แล้วดูชื่อโน้ตของตำแหน่งนั้น';
    const tap = (d) => {
      tone(midiOfD(d), 0.7);
      if (!run) {
        st.set([{ d, label: names === 'pos' ? '' : lab(d) }]);
        const say = el.querySelector('.tp-say'); say.className = 'tp-say';
        say.innerHTML = names === 'pos' ? `<b>${esc(posName(d, clef)[0])}</b>` : `<b>${esc(full(d))}</b> · ${esc(posName(d, clef)[0])}`;
        return;
      }
      if (run.locked()) return;
      const want = run.cur(), ok = names === 'pos' ? d === want : letterOfD(d) === letterOfD(want);
      st.set([{ d, cls: ok ? 'right' : 'wrong', label: names === 'pos' ? '' : lab(d) }]);
      run.answer(ok, `ตรงนี้คือ${names === 'pos' ? posName(d, clef)[0] : ' ' + full(d)}`);
    };
    const draw = () => {
      el.innerHTML = shell(cfg, `<div class="staff tp-staffbox"></div><p class="tp-say">${esc(idle)}</p>${quizBar(cfg)}`);
      st = staffDraw(el.querySelector('.tp-staffbox'), { clef, lo, hi, tap });
    };
    draw(); if (!st) return;
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-tp-quit]')) { run = null; return draw(); }
      if (!e.target.closest('[data-tp-quiz]')) return;
      const n = cfg.n || 5; let list = [];
      while (list.length < n) list = list.concat(shuffled(range)); list = list.slice(0, n);
      st.set([]);
      run = runner(el, cfg, list, (d) => { st.set([]); return names === 'pos' ? `แตะ${posName(d, clef)[0]}` : `วางโน้ต ${full(d)} บนบรรทัด`; }, () => { run = null; });
    });
  }

  function trySteps(el, cfg) {
    const lo = M.midi(cfg.lo || 'C4'), whites = cfg.whites || 8, en = cfg.terms === 'en';
    const keys = []; { let w = 0; for (let m = lo; w < whites; m++) { if (isWhite(m)) w++; keys.push(m); } }
    const nm = (m) => (isWhite(m) ? letterOf(m) : blackName(m));
    const semi = en ? 'semitone (ครึ่งเสียง)' : 'ครึ่งเสียง', whole = en ? 'tone (เต็มเสียง)' : 'เต็มเสียง';
    let run = null, a = null, b = null;
    const piano = () => pianoHTML({ lo, whites, key: (m) => ({ cls: m === a ? 'picked' : m === b ? 'picked2' : '', lab: isWhite(m) ? letterOf(m) : '', aria: 'คีย์ ' + nm(m) }) });
    const idle = `กดคีย์สองคีย์ทีละคีย์ แล้วดูว่าห่างกัน${en ? 'เป็น semitone หรือ tone' : 'ครึ่งเสียงหรือเต็มเสียง'}`;
    const draw = () => { el.innerHTML = shell(cfg, `<div class="tp-pianobox">${piano()}</div><p class="tp-say">${esc(idle)}</p>${quizBar(cfg)}`); };
    const repaint = () => { el.querySelector('.tp-pianobox').innerHTML = piano(); };
    const free = (m) => {
      const say = el.querySelector('.tp-say'); say.className = 'tp-say';
      if (a === null || b !== null) { a = m; b = null; repaint(); say.innerHTML = `เลือก <b>${esc(nm(m))}</b> แล้ว กดอีกคีย์หนึ่งเพื่อดูระยะห่าง`; return; }
      b = m; repaint();
      const n = Math.abs(b - a), between = n - 1;
      say.innerHTML = n === 0 ? 'คีย์เดียวกัน ลองกดคีย์อื่น'
        : n === 1 ? `<b>${esc(nm(a))} → ${esc(nm(b))}</b> ห่างกัน${semi} เป็นคีย์ที่ติดกัน ไม่มีคีย์คั่นกลาง`
        : n === 2 ? `<b>${esc(nm(a))} → ${esc(nm(b))}</b> ห่างกัน${whole} มีคีย์คั่นกลาง 1 คีย์`
        : `<b>${esc(nm(a))} → ${esc(nm(b))}</b> ห่างกัน ${n} ${en ? 'semitones' : 'ครึ่งเสียง'} มีคีย์คั่นกลาง ${between} คีย์`;
    };
    const startQuiz = () => {
      const n = cfg.n || 5, list = [];
      for (let tries = 0; list.length < n && tries < 200; tries++) {
        const from = M.pick(keys.filter(isWhite)), size = M.pick([1, 2]), up = Math.random() < 0.7, to = from + (up ? size : -size);
        if (!keys.includes(to) || list.some((x) => x.from === from && x.to === to)) continue;
        list.push({ from, to, size, up });
      }
      a = null; b = null;
      run = runner(el, cfg, list, (t) => { a = t.from; b = null; repaint(); return `กดคีย์ที่${t.up ? 'สูง' : 'ต่ำ'}กว่า ${nm(t.from)} ${t.size === 1 ? semi : whole}`; }, () => { run = null; a = null; b = null; repaint(); });
    };
    draw();
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-tp-quiz]')) return startQuiz();
      if (e.target.closest('[data-tp-quit]')) { run = null; a = null; b = null; return draw(); }
      const k = e.target.closest('[data-tp-midi]'); if (!k) return;
      const m = +k.dataset.tpMidi;
      if (!run) return free(m);
      if (run.locked()) return;
      const t = run.cur(), ok = m === t.to, d = Math.abs(m - t.from);
      if (ok) { b = m; repaint(); } else flash(k, 'wrong', 600);
      run.answer(ok, m === t.from ? 'คีย์นี้คือคีย์ตั้งต้น'
        : (m > t.from) !== t.up ? `${nm(m)} อยู่${m > t.from ? 'สูง' : 'ต่ำ'}กว่า ${nm(t.from)} แต่ข้อนี้ต้องการคีย์ที่${t.up ? 'สูง' : 'ต่ำ'}กว่า`
        : `${nm(m)} ห่างจาก ${nm(t.from)} ${d === 1 ? semi : d === 2 ? whole : d + (en ? ' semitones' : ' ครึ่งเสียง')}`);
    });
  }

  const TRY = { piano: tryPiano, staff: tryStaff, steps: trySteps };
  function mountTry(el) {
    el.dataset.tpOn = '1';
    let cfg; try { cfg = JSON.parse(el.dataset.tp); } catch (e) { el.hidden = true; return; }
    if (!TRY[cfg.kind] || ((cfg.kind === 'staff' || cfg.staff) && !window.Vex)) { el.hidden = true; return; }
    try { TRY[cfg.kind](el, cfg); } catch (e) { el.hidden = true; }
  }

  /* ---------- เฝ้าหน้าเว็บ: ช่องตอบและช่วงลองกดเองที่เพิ่งถูกวาด ให้ทำงานทันที ---------- */
  let busy = false;
  function mountAll() {
    if (busy) return; busy = true;
    try {
      document.querySelectorAll('[data-tp-in]').forEach(mountInput);
      document.querySelectorAll('.tp-try[data-tp]:not([data-tp-on])').forEach(mountTry);
      Object.keys(REG).forEach((id) => { if (!document.getElementById(id)) delete REG[id]; });
    } finally { busy = false; }
  }
  if (window.MutationObserver && document.getElementById('app')) new MutationObserver(mountAll).observe(document.getElementById('app'), { childList: true, subtree: true });

  /* ---------- การกด ---------- */
  let lastPiano = null;
  document.addEventListener('click', (e) => {
    const lb = e.target.closest && e.target.closest('[data-tp-listen]');
    if (lb) {
      const d = lb._tp; if (!d) return;
      if (NOW && NOW.btn === lb) { clearNow(); stop0(); return; }
      return playScore(d.sc, d.el, lb);
    }
    const k = e.target.closest && e.target.closest('[data-tp-midi]');
    if (k) { lastPiano = k.closest('.tp-piano'); tone(+k.dataset.tpMidi); flash(k, 'hit', 180); }
  });
  // คีย์เปียโนกดด้วยแป้นพิมพ์ได้: Enter หรือเว้นวรรคเมื่อโฟกัสอยู่ที่คีย์ · พิมพ์ตัวอักษร C–B เพื่อกดคีย์ชื่อนั้น
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return;
    const fk = e.target && e.target.closest ? e.target.closest('.tp-key') : null;
    if (fk && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); fk.dispatchEvent(new MouseEvent('click', { bubbles: true })); return; }
    const L = e.key && e.key.length === 1 ? e.key.toUpperCase() : '';
    if (!LET.includes(L)) return;
    const box = (lastPiano && lastPiano.isConnected ? lastPiano : null) || document.querySelector('.tp-in .tp-piano') || document.querySelector('.tp-piano');
    if (!box) return;
    const key = [...box.querySelectorAll('.tp-key.tp-w')].find((g) => letterOf(+g.dataset.tpMidi) === L);
    if (key) { e.preventDefault(); key.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  }, true);
  window.addEventListener('hashchange', clearNow);

  window.CN_TAP = { score, inputHTML, usable, mountAll, pianoHTML, posName, playScore,
    /** ข้อความโจทย์ที่นักเรียนเห็นจริง (โจทย์ลงมือทำใช้คำสั่งของตัวเอง) */
    prompt: (q) => (usable(q) && q.input.q ? q.input.q : q.q),
    /** โจทย์ลงมือทำบางแบบต้องซ่อนภาพโน้ตของโจทย์ เพราะภาพคือคำตอบ */
    showStaff: (q) => !!q.notation && !(usable(q) && q.input.noStaff) };
})();
