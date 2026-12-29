/* =========================================================
   teach-model.js — ข้อมูลของ "หน้าสอน" (27 ธ.ค. 2569)
   ที่มา: รายงาน docs/reports/ครูต้องการอะไรเวลาสอน.md หัวข้อ 4
   ไฟล์นี้ไม่แตะหน้าจอ รับบทเรียนของนักเรียน (HTML) แผนการสอน และชุดโจทย์ของบท แล้วคืนโครงของหน้าสอน
     build(c, u, plan, opt) → { steps: [{ no, title, cards, asks, figs, pool, note, mins }], total, sessions(mins, from) }
       cards = สไลด์สั้น หนึ่งสไลด์หนึ่งเรื่อง ข้อความไม่เกินราวสามบรรทัดคู่กับภาพ ย่อหน้ายาวเก็บไว้ใน card.note (โน้ตครู)
       asks  = คำถาม "ลองคิด" ของขั้นนั้น พร้อมภาพโน้ตที่ต้องอยู่บนจอ (ask.fig)
       pool  = โจทย์ของขั้นนั้น: gens (ตัวสร้างโจทย์) และ bank (ข้อจากคลังที่ตรงกับเรื่องของขั้น)
       note  = โน้ตครูของขั้น ดึงจากแผนการสอน: ask (ควรถามอะไร) miss (เด็กมักผิดตรงไหน)
   ใช้ได้ทั้งในเบราว์เซอร์และใน node (สคริปต์ตรวจทั้ง 102 บท) จึงไม่ใช้ DOM
   ========================================================= */
(() => {
  const TEXT_MAX = 170;      // ข้อความบนสไลด์: ราวสามบรรทัดที่ขนาดตัวหนังสือสำหรับฉาย
  const LIST_MAX = 4, LIST_CHARS = 300, ROWS_MAX = 6, TABLE_CHARS = 330, DENSE_AT = 300;
  const VOTES = 7;           // จำนวนรอบที่ขอโจทย์ตัวอย่างจากตัวสร้างโจทย์ ก่อนตัดสินว่าโจทย์นั้นเป็นของขั้นไหน
  /** เลขสุ่มที่ตั้งเมล็ดได้ (mulberry32 เมล็ดจาก FNV-1a ของข้อความ) และตัวครอบที่ให้ Math.random ใช้เลขชุดนั้นชั่วคราวระหว่างเรียก fn */
  const seeded = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } let a = h >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const stable = (key, fn) => { const real = Math.random; Math.random = seeded(key); try { return fn(); } finally { Math.random = real; } };
  const strip = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();

  /* ---------- แยกก้อนระดับบนสุดของบทเรียน ---------- */
  const VOID = /^(br|img|hr|input|source|path|circle|rect|line|ellipse|polygon|polyline|use|col|wbr|meta|link)$/i;
  function splitTop(html) {
    const out = [], re = /<(\/)?([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
    let depth = 0, start = -1, tag = '', attrs = '', m, last = 0;
    while ((m = re.exec(html))) {
      const close = !!m[1], t = m[2].toLowerCase(), self = /\/\s*$/.test(m[3]) || VOID.test(t);
      if (!close) {
        if (depth === 0) { const loose = html.slice(last, m.index); if (loose.trim()) out.push(node('p', '', `<p>${loose.trim()}</p>`)); start = m.index; tag = t; attrs = m[3]; }
        if (!self) depth++; else if (depth === 0) { out.push(node(tag, attrs, html.slice(start, re.lastIndex))); last = re.lastIndex; }
      } else if (depth > 0) { depth--; if (depth === 0) { out.push(node(tag, attrs, html.slice(start, re.lastIndex))); last = re.lastIndex; } }
    }
    return out;
  }
  function node(tag, attrs, html) {
    const cls = ((attrs || '').match(/class\s*=\s*"([^"]*)"/) || [])[1] || '';
    return { tag, cls: cls.split(/\s+/).filter(Boolean), html, text: strip(html) };
  }
  const has = (n, c) => n.cls.includes(c);
  const inner = (h) => h.replace(/^<[^>]+>/, '').replace(/<\/[a-zA-Z0-9]+>\s*$/, '');

  /* ---------- ตัดข้อความให้เหลือส่วนนำ โดยไม่ตัดกลางคำเชื่อมหรือกลางวงเล็บ ---------- */
  const BAD_END = /(?:^|[\s(“"'])(?:เช่น|คือ|และ|หรือ|แต่|ซึ่ง|ที่|ของ|โดย|เพราะ|จึง|ส่วน|ถ้า|เมื่อ|ว่า|กับ|ใน|เป็น|ให้|ได้แก่|แล้ว|ก็|จาก|ถึง|ด้วย|เพื่อ|ทั้ง|แม้|ยัง|จะ|ไม่|มี|อยู่|บน|ต่อ|เรียกว่า|เท่ากับ|หมายถึง|ได้|ต้อง|ควร|อย่าง|แบบ|ตาม|ระหว่าง|คู่|เสียง|ตัว|ข้อ|บท|ขั้น|ชุด|และ\/หรือ|a|an|the|of|and|or|to|in|is|as)$|[=→·:,;(\[“"'\/\-–+]$/i;
  const balanced = (s) => { const c = (re) => (s.match(re) || []).length; return c(/\(/g) === c(/\)/g) && c(/“/g) === c(/”/g) && c(/\[/g) === c(/\]/g) && c(/"/g) % 2 === 0; };
  /* ภาษาไทยเขียนติดกัน คำเชื่อมจึงมักติดกับคำหน้า ("จึงเป็น" "เกิดจาก") และช่องว่างรอบคำอังกฤษหรือตัวเลขไม่ใช่จุดจบประโยค
     END_GLUED = ท้ายส่วนนำที่ยังค้าง · TAIL_OPEN = ส่วนที่เหลือขึ้นต้นด้วยคำที่ต้องเกาะกับข้างหน้า */
  const END_GLUED = /(?:เช่น|คือ|และ|หรือ|เป็น|เรียกว่า|ได้แก่|หมายถึง|เท่ากับ|ตรงข้ามกับ|จาก|กับ|ของ|โดย|เพื่อ|ระหว่าง|ว่า|ให้|ด้วย|ซึ่ง|เพราะ|ถ้า|เมื่อ|แต่|ส่วน|ภายใน|ถึง|ตาม|แบบ|อย่าง|ทั้ง|แม้|ยัง|จะ|ต้อง|ควร|จึงมี|ก็มี|จะมี)$/;
  const TAIL_OPEN = /^(?:คือ|เป็น|ไหน|ก็|จึง|ยัง|จะ|ที่|ของ|ได้|ไม่ได้|นั้น|นี้|เหล่านี้|ดังกล่าว|ด้วย|กัน|เท่านั้น|เช่นกัน|เสมอ|อีก|ขึ้น|ลง|ไป|มา|อยู่|ต่อ|เลย|มี|ทุก|ธรรมดา|เต็ม|แทบ|เท่า|กว่า|มาก|น้อย|ตัว|พ\.ศ\.|ค\.ศ\.|(?:และ|หรือ|กับ)\s?[A-Za-z0-9♯♭]|[ๆฯ=+×→·,:;)\]…\-–])/;
  /* หลังคำอังกฤษ ชื่อโน้ต หรือเครื่องหมาย ♯ ♭ ภาษาไทยมักเป็นคำขยายของคำนั้น ("F ทุกตัว" "quaver ธรรมดา") ตัดได้เฉพาะเมื่อส่วนที่เหลือขึ้นต้นประโยคใหม่ชัด ๆ */
  const NEW_CLAUSE = /^(?:และ|หรือ|แต่|ส่วน|ซึ่ง|เช่น|ถ้า|เมื่อ|แล้ว|เพราะ|โดย|ดังนั้น|ต่างจาก|ขณะที่|นอกจากนี้|ตัวอย่าง|ข้อสอบ|สำหรับ|ปัจจุบัน)/;
  /* ก้อนสุดท้ายของส่วนนำ (หลังช่องว่างตัวสุดท้าย ไม่นับคำอังกฤษหรือตัวเลขท้ายสุด) ขึ้นต้นด้วยคำเปิดประโยครอง = ประโยคยังไม่จบ ("ถ้าไม่มีตัวกลาง" "ในเพลงสมัยนิยม") */
  const OPENER = /^(?:ถ้า|เมื่อ|หาก|เวลา|คำว่า|แต่ถ้า|และถ้า|หรือถ้า|เช่นใน|เช่นถ้า)|^(?:แต่|และ|หรือ|ซึ่ง|ที่|ส่วน|เพราะ|โดย|จน|เพื่อ|ทั้ง|แม้|เช่น|คือ|ใน|บน|จาก|กับ|ของ)$/;
  const LATIN = /[A-Za-z0-9]/;
  /** ข้อความล้วนของ HTML แบบที่ cutHTML นับ: แท็กไม่นับและไม่กลายเป็นช่องว่าง เอนทิตีนับ 1 ตัว ช่องว่างซ้อนนับครั้งเดียว
      (ห้ามใช้ strip หาตำแหน่งตัด เพราะ strip แทนแท็กด้วยช่องว่าง ตำแหน่งจะเลื่อนจนตัดกลางคำ) */
  const ENT = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };
  function plain(html) {
    const re = /(<[^>]+>)|(&[a-zA-Z#0-9]+;)|([^<&]+|&)/g; let m, out = '', lastSpace = true;
    while ((m = re.exec(html))) {
      if (m[1]) continue;
      if (m[2]) { const isSp = m[2] === '&nbsp;'; if (isSp && lastSpace) continue; out += isSp ? ' ' : (ENT[m[2]] || '?'); lastSpace = isSp; continue; }
      const t = m[3].replace(/\s+/g, ' ');
      for (let i = 0; i < t.length; i++) { const sp = t[i] === ' '; if (sp && lastSpace) continue; out += t[i]; lastSpace = sp; }
    }
    return out;
  }
  /** คืนตำแหน่งตัด (จำนวนตัวอักษรของ plain(html)) หรือ -1 เมื่อไม่ควรตัด */
  function cutAt(text, max) {
    if (text.length <= max) return -1;
    const ok = (i) => {
      const head = text.slice(0, i).trim(), tail = text.slice(i).trim();
      if (head.length < 40 || tail.length < 30 || !balanced(head) || BAD_END.test(head) || END_GLUED.test(head)) return false; // ส่วนที่เหลือสั้นกว่า 30 ตัวอักษร ไม่คุ้มตัด
      if (TAIL_OPEN.test(tail)) return false;
      if (/[\dๆ]$/.test(head)) return false; // ตัวเลขมักตามด้วยลักษณนามหรือหน่วย ("7 เสียง" "1 ข้อ") · "ค่อย ๆ" ยังไม่จบ
      if (/(?:^|[\s(])(?:[ก-ฮ]\.)+$/.test(head)) return false; // ตัวย่อ เช่น พ.ศ. ค.ศ.
      const first = tail.replace(/^[“"'(\[]+/, '')[0] || '';
      if (LATIN.test(first) && !/[.!?]$/.test(head)) return false; // ช่องว่างหน้าคำอังกฤษหรือตัวเลขอยู่กลางประโยค
      if (/[A-Za-z♯♭♮#]$/.test(head) && !NEW_CLAUSE.test(tail)) return false;
      const thai = head.replace(/(?:\s+[A-Za-z0-9♯♭♮#().,\/–\-“”"']+)+$/, ''), chunk = thai.slice(thai.lastIndexOf(' ') + 1);
      if (OPENER.test(chunk)) return false;
      return true;
    };
    const spaces = []; for (let i = 0; i < text.length; i++) if (text[i] === ' ') spaces.push(i);
    const before = spaces.filter((i) => i <= max && i >= max * 0.45 && ok(i));
    if (before.length) return before[before.length - 1];
    const after = spaces.filter((i) => i > max && i <= max * 1.35 && ok(i));
    if (after.length) return after[0];
    return -1;
  }
  /** ตัด HTML ที่ตำแหน่งตัวอักษรของข้อความล้วน แล้วปิดแท็กที่ค้าง */
  function cutHTML(html, pos) {
    const re = /(<[^>]+>)|(&[a-zA-Z#0-9]+;)|([^<&]+|&)/g; let m, n = 0, out = '', lastSpace = true; const open = [];
    while ((m = re.exec(html))) {
      if (m[1]) {
        const t = (m[1].match(/^<\/?([a-zA-Z0-9]+)/) || [])[1]; if (!t) continue;
        if (/^<\//.test(m[1])) { const k = open.lastIndexOf(t.toLowerCase()); if (k >= 0) open.splice(k, 1); }
        else if (!VOID.test(t) && !/\/>$/.test(m[1])) open.push(t.toLowerCase());
        out += m[1]; continue;
      }
      let piece = m[2] ? m[2] : m[3], plain = m[2] ? ' ' : piece.replace(/\s+/g, ' ');
      if (m[2]) { // เอนทิตีนับเป็น 1 ตัวอักษร (&nbsp; นับเป็นช่องว่าง)
        const isSp = /^&nbsp;$/.test(m[2]); if (isSp && lastSpace) { out += m[2]; continue; }
        if (n + 1 > pos) break; n += 1; lastSpace = isSp; out += m[2]; continue;
      }
      let buf = '';
      for (let i = 0; i < plain.length; i++) { // นับทีละหน่วย UTF-16 ให้ตรงกับ plain() และ cutAt
        const ch = plain[i], sp = ch === ' ';
        if (sp && lastSpace) { buf += ch; continue; } // ช่องว่างซ้อนไม่นับ (ให้ตรงกับ strip)
        if (n >= pos) { out += buf; return close(out, open); }
        n++; lastSpace = sp; buf += ch;
      }
      out += buf;
    }
    return close(out, open);
  }
  const close = (out, open) => out.replace(/\s+$/, '') + open.slice().reverse().map((t) => `</${t}>`).join('');
  /** ส่วนนำของย่อหน้า: { html, len, cut } */
  function lead(html, max) {
    const body = inner(html), text = plain(body), at = cutAt(text, max || TEXT_MAX);
    if (at < 0) return { html: `<p>${body}</p>`, len: text.length, cut: false };
    const h = cutHTML(body, at);
    return { html: `<p>${h}…</p>`, len: plain(h).length, cut: true };
  }

  /* ---------- ก้อนที่เป็นภาพ ตาราง รายการ กล่องข้อความ ---------- */
  const figsOf = (html) => { const out = []; const re = /data-n='([^']*)'/g; let m; while ((m = re.exec(html))) { try { out.push(JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'))); } catch (e) { /* ข้อมูลโน้ตอ่านไม่ได้ ข้าม */ } } return out; };
  function splitTable(n) {
    const rows = n.html.match(/<tr[\s\S]*?<\/tr>/g) || [];
    const open = (n.html.match(/^<table[^>]*>/) || ['<table>'])[0];
    const headN = rows.length && /<th[\s>]/.test(rows[0]) ? 1 : 0, head = rows.slice(0, headN), body = rows.slice(headN);
    if (body.length <= ROWS_MAX + 1 && n.text.length <= TABLE_CHARS) return [{ html: n.html, len: n.text.length }];
    // แบ่งเป็นช่วง: ไม่เกิน ROWS_MAX แถว และตัวหนังสือไม่เกิน TABLE_CHARS ต่อสไลด์ (หัวตารางซ้ำทุกสไลด์)
    const groups = []; let cur = [], len = 0;
    body.forEach((r) => { const l = strip(r).length; if (cur.length && (cur.length >= ROWS_MAX || len + l > TABLE_CHARS)) { groups.push(cur); cur = []; len = 0; } cur.push(r); len += l; });
    if (cur.length) groups.push(cur);
    if (groups.length > 1 && groups[groups.length - 1].length === 1 && groups[groups.length - 2].length < ROWS_MAX && strip(groups[groups.length - 2].join('') + groups[groups.length - 1].join('')).length <= TABLE_CHARS * 1.15) groups.splice(groups.length - 2, 2, groups[groups.length - 2].concat(groups[groups.length - 1]));
    return groups.map((g, i) => { const h = `${open}${head.join('')}${g.join('')}</table>`; return { html: h, len: strip(h).length, part: groups.length > 1 ? `${i + 1}/${groups.length}` : '' }; });
  }
  function splitList(n) {
    const items = n.html.match(/<li[\s\S]*?<\/li>/g) || [];
    if (items.length <= LIST_MAX && n.text.length <= LIST_CHARS) return [{ html: n.html, len: n.text.length }];
    const out = []; let cur = [], len = 0, from = 1;
    const flush = () => { if (!cur.length) return; const h = n.tag === 'ol' ? `<ol start="${from}">${cur.join('')}</ol>` : `<ul>${cur.join('')}</ul>`; out.push({ html: h, len }); from += cur.length; cur = []; len = 0; };
    items.forEach((li) => { const l = strip(li).length; if (cur.length && (cur.length >= LIST_MAX || len + l > LIST_CHARS)) flush(); cur.push(li); len += l; });
    flush();
    return out;
  }
  function figurePiece(n) {
    const cap = n.html.match(/<figcaption>([\s\S]*?)<\/figcaption>/);
    if (!cap) return { html: n.html, len: n.text.length };
    const text = plain(cap[1]), at = cutAt(text, TEXT_MAX);
    if (at < 0) return { html: n.html, len: text.length };
    return { html: n.html.replace(cap[0], `<figcaption>${cutHTML(cap[1], at)}…</figcaption>`), len: at, note: `<p>${cap[1]}</p>`, full: n.html };
  }
  const HEAD = (n) => (n.tag === 'h3' && !has(n, 'step-h')) || n.tag === 'h4' || n.tag === 'h5' || (n.tag === 'p' && has(n, 'chain-h'));
  const TEXT = (n) => (n.tag === 'p' && !has(n, 'play-row') && !has(n, 'small')) || (n.tag === 'div' && has(n, 'book-intro'));
  /** กล่อง "ในบทนี้จะได้เรียน" ของบทเรียน (หัวข้อ + รายการสั้น ๆ ใน <span>) → หัวสไลด์กับรายการ ไม่ตัดข้อความ */
  function introPiece(n) {
    if (!(n.tag === 'div' && has(n, 'book-intro'))) return null;
    const items = (n.html.match(/<span>[\s\S]*?<\/span>/g) || []).map((x) => inner(x).trim()).filter(Boolean);
    if (items.length < 2) return null;
    return { head: strip(items[0]), html: `<ul class="tc-introlist">${items.slice(1).map((t) => `<li>${t}</li>`).join('')}</ul>`, len: strip(items.slice(1).join(' ')).length };
  }
  const NOTE = (n) => n.tag === 'p' && has(n, 'small');
  const SMALL = (n) => n.tag === 'p' && has(n, 'play-row');
  function pieces(n) {
    if (n.tag === 'table') return splitTable(n);
    if (n.tag === 'ul' || n.tag === 'ol') return splitList(n);
    if (n.tag === 'figure') return [figurePiece(n)];
    return [{ html: n.html, len: n.text.length }];
  }
  /** น้ำหนักของก้อนภาพ ใช้ตัดสินว่าอยู่ร่วมสไลด์กับข้อความนำได้ไหม */
  function heavy(n, pc) {
    if (n.tag === 'table') return (pc.html.match(/<tr/g) || []).length > 5 || pc.len > 260;
    if (n.tag === 'ul' || n.tag === 'ol') return pc.len > 200;
    if (n.tag === 'figure') return (pc.html.match(/lesson-staff|<img|<svg/g) || []).length > 1 || pc.len > 120;
    if (has(n, 'tp-try')) return true;
    return pc.len > 200;
  }

  /** nodes ของขั้นหนึ่ง → cards · html = ที่ขึ้นจอ (ข้อความยาวถูกตัดเหลือส่วนนำ) · full = เนื้อหาเดียวกันฉบับไม่ตัด ใช้ตอนพิมพ์ */
  function cardsOf(nodes) {
    const cards = []; let cur = null, head = '';
    const push = () => { if (cur) { cur.figs = figsOf(cur.html); cur.dense = cur.len > DENSE_AT; cards.push(cur); } cur = null; };
    nodes.forEach((n) => {
      if (HEAD(n)) { push(); head = n.text; return; }
      if (NOTE(n)) { const to = cur || cards[cards.length - 1]; if (to) { to.note += n.html; to.full += n.html; } return; }
      if (SMALL(n)) { if (cur) { cur.html += n.html; cur.full += n.html; } else { cur = { head, html: n.html, full: n.html, len: n.text.length, text: 0, vis: 1, note: '' }; } return; }
      const intro = introPiece(n);
      if (intro) { push(); cur = { head: intro.head, html: intro.html, full: intro.html, len: intro.len, text: 0, vis: 1, note: '' }; push(); return; }
      if (TEXT(n)) {
        const L = lead(n.html), whole = `<p>${inner(n.html)}</p>`;
        if (cur && !cur.vis && cur.text + L.len <= TEXT_MAX) { cur.html += L.html; cur.full += whole; cur.text += L.len; cur.len += L.len; if (L.cut) cur.note += whole; return; }
        push(); cur = { head, html: L.html, full: whole, len: L.len, text: L.len, vis: 0, note: L.cut ? whole : '' };
        return;
      }
      pieces(n).forEach((pc, j) => {
        if (j === 0 && cur && !cur.vis && cur.text <= TEXT_MAX && !heavy(n, pc) && cur.text + pc.len <= 330) { cur.html += pc.html; cur.full += pc.full || pc.html; cur.len += pc.len; cur.vis = 1; if (pc.note) cur.note += pc.note; return; }
        push(); cur = { head, html: pc.html, full: pc.full || pc.html, len: pc.len, text: 0, vis: 1, note: pc.note || '', part: pc.part || '' };
      });
    });
    push();
    return cards;
  }

  /* ---------- คำถาม "ลองคิด" และภาพโน้ตที่ต้องอยู่บนจอ ---------- */
  const NOTE_WORDS = /โน้ต|ขั้นคู่|คู่\s?\d|(?:^|[^ิ])คอร์ด|ทรัยแอด|บันไดเสียง|กุญแจ|ห้องเพลง|ในห้อง|ห้องที่|เส้นกั้นห้อง|บรรทัด|ครึ่งเสียง|เต็มเสียง|ชาร์ป|แฟลต|เนเชอรัล|ตัวหยุด|ตัวดำ|ตัวขาว|ตัวกลม|เขบ็ต|อัตราจังหวะ|ช่วงทบ|ออกเทฟ|[A-G][♯♭#b]?\s?(?:major|minor|เมเจอร์|ไมเนอร์)|\b[A-G][♯♭]|interval|chord|triad|scale|clef|key signature|time signature|semitone|\b[2-9]\/[2-9]\b|\b12\/8\b|\b6\/8\b|\b9\/8\b/i;
  const REFERS = /ภาพข้างบน|ภาพด้านบน|ตัวอย่างข้างบน|ตัวอย่างด้านบน|ตัวอย่างนี้|ตัวอย่างข้างต้น|ในภาพ|จากภาพ|ดูภาพ|รูปข้างบน|โน้ตข้างบน|ข้างบนนี้/;
  const LET = 'CDEFGAB', ACC = { '♯': '#', '#': '#', '♭': 'b', b: 'b' };
  /** คำถามแบบ "C ขึ้นไป A" → ภาพโน้ตสองตัว (ตัวหลังอยู่เหนือตัวแรก) */
  function pairFig(text) {
    if (!/ขั้นคู่|คู่อะไร|คู่เท่าไร|คู่ที่เท่าไร|เป็นคู่|ครึ่งเสียง|เต็มเสียง|ห่างกัน|interval|semitone|tone\b/i.test(text)) return null;
    const m = text.match(/(?:^|[\s(“"])([A-G])([♯♭#b]?)\s*(ขึ้นไปถึง|ขึ้นไปหา|ขึ้นไป|ขึ้น|ลงไปถึง|ลงไปหา|ลงไป|ลง|ไปถึง|ไป|ถึง|กับ|และ|–|→|-)\s*([A-G])([♯♭#b]?)(?![A-Za-z♯♭#])/);
    if (!m) return null;
    const down = /^ลง/.test(m[3]), a = m[1] + (ACC[m[2]] || ''), b = m[4] + (ACC[m[5]] || '');
    const ia = LET.indexOf(m[1]), ib = LET.indexOf(m[4]);
    const lo = down ? b : a, hi = down ? a : b, il = down ? ib : ia, ih = down ? ia : ib;
    const loK = lo + '4', hiK = hi + (ih > il ? '4' : '5');
    return { clef: 'treble', notes: down ? [{ keys: [hiK] }, { keys: [loK] }] : [{ keys: [loK] }, { keys: [hiK] }] };
  }
  /* ภาพโน้ตที่สร้างจากตัวคำถามเอง: ชื่อบันไดเสียง กลุ่มโน้ต โน้ตตัวเดียว ค่าโน้ต */
  const KS = { C: 0, G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, 'C#': 7, F: -1, Bb: -2, Eb: -3, Ab: -4, Db: -5, Gb: -6, Cb: -7,
    Am: 0, Em: 1, Bm: 2, 'F#m': 3, 'C#m': 4, 'G#m': 5, 'D#m': 6, 'A#m': 7, Dm: -1, Gm: -2, Cm: -3, Fm: -4, Bbm: -5, Ebm: -6, Abm: -7 };
  const SH = 'FCGDAEB', FL = 'BEADGCF';
  const NT = '([A-G])([♯♭♮#b]?)';
  /** "G major" "E♭ major" "F♯ minor" "G♯ harmonic minor" → บันไดเสียงพร้อมเครื่องหมายประจำกุญแจ */
  function keyFig(text) {
    if (/ชาร์ป|แฟลต|key signature|เครื่องหมายประจำ|เครื่องหมายอะไร|เครื่องหมายจร|กุญแจอัลโต|กุญแจเทเนอร์|กุญแจฟา|ทดเสียง|ทดขึ้น|ทดลง|transpos|เสียงจริง|อ่านคีย์|เขียนในคีย์|อ่านโน้ตในคีย์/i.test(text)) return null;
    if (!/ขั้นที่|ทรัยแอด|คอร์ด|chord|triad|โทนิก|tonic|dominant|mediant|leading|คู่สัมพันธ์|relative|บันไดเสียง|scale|โน้ตอะไร|cadence|เคเดนซ์|arpeggio|ขั้นคู่|\\d(?:st|nd|rd|th)\\b|Mixolydian|Dorian|Lydian|Phrygian|Locrian|โหมด|ต้องมี|ทำนอง/i.test(text)) return null;
    const m = text.match(new RegExp('(?:^|[\\s(“"])' + NT + '\\s*([Hh]armonic\\s+|[Mm]elodic\\s+|[Nn]atural\\s+)?([Mm]ajor|[Mm]inor|เมเจอร์|ไมเนอร์)(?![a-z])'));
    if (!m) return null;
    const minor = /minor|ไมเนอร์/i.test(m[4]), name = m[1] + (ACC[m[2]] || '') + (minor ? 'm' : ''), k = KS[name];
    if (k === undefined) return null;
    const alt = {}; (k > 0 ? SH.slice(0, k) : FL.slice(0, -k)).split('').forEach((L) => { alt[L] = k > 0 ? '#' : 'b'; });
    const i0 = LET.indexOf(m[1]), notes = [];
    for (let j = 0; j < 8; j++) { const L = LET[(i0 + j) % 7], oct = 4 + Math.floor((i0 + j) / 7); notes.push({ keys: [L + (alt[L] || '') + oct], dur: 'q', hideAcc: true }); }
    if (minor && /harmonic/i.test(m[3] || '')) { const x = notes[6], L = x.keys[0][0], a = alt[L]; const up = a === 'b' ? 'n' : a === '#' ? '##' : '#'; x.keys = [L + (up === 'n' ? '' : up) + x.keys[0].slice(-1)]; x.accs = [up]; delete x.hideAcc; }
    return { clef: 'treble', key: name, notes };
  }
  /** "D F A" "C – E – G" "(G B D)" "G A B C D" → กลุ่มโน้ต (ซ้อนเป็นคอร์ดเมื่อคำถามพูดถึงคอร์ด) */
  function seqFig(text) {
    if (!/โน้ต|ทรัยแอด|คอร์ด|chord|triad|บันไดเสียง|scale|ไล่|ทำนอง|ซ้อน/i.test(text) || /รูปแบบ|สังคีตลักษณ์|form\b|ตัวเลือก|key signature|เครื่องหมายประจำ|ทดเสียง|transpos/i.test(text)) return null;
    const m = text.match(new RegExp('(?:^|[\\s(“":])((?:[A-G][♯♭♮#b]?)(?:\\s*[–\\-,]\\s*|\\s+)(?:[A-G][♯♭♮#b]?)(?:(?:\\s*[–\\-,]\\s*|\\s+)[A-G][♯♭♮#b]?){1,6})(?=$|[\\s)”".,?])'));
    if (!m) return null;
    let names = m[1].split(/\s*[–\-,]\s*|\s+/).filter(Boolean); if (names.length < 3 || names.length > 8) return null;
    const bass = text.match(/([A-G][♯♭]?)\s*เป็นเบส/); // คอร์ดพลิกกลับ: โน้ตที่บอกว่าเป็นเบสอยู่ล่างสุด
    if (bass && names.includes(bass[1])) { const k = names.indexOf(bass[1]); names = names.slice(k).concat(names.slice(0, k)); }
    const chord = /ทรัยแอด|คอร์ด|chord|triad|ซ้อน/i.test(text) && !/ทำนอง|ไล่|melody|เขียนออกมา/i.test(text) && names.length <= 4;
    // คอร์ด: ซ้อนขึ้นไปจากตัวแรก · ทำนอง: ตัวถัดไปอยู่ใกล้ตัวก่อนหน้าที่สุด (C – D – C กลับมาที่ C เดิม)
    let last = -1, oct = 4, prevD = null; const keys = names.map((nm) => {
      const i = LET.indexOf(nm[0]), a = ACC[nm[1]] || '';
      if (chord) { if (last >= 0 && i <= last) oct++; last = i; }
      else if (prevD !== null) { const base = Math.floor(prevD / 7); let best = base, bd = 99; [base - 1, base, base + 1].forEach((o) => { const d = Math.abs(o * 7 + i - prevD); if (d < bd) { bd = d; best = o; } }); oct = best; }
      prevD = oct * 7 + i;
      return { k: nm[0] + a + oct, nat: nm[1] === '♮' };
    });
    if (keys.some((x) => +x.k.slice(-1) > 5 || +x.k.slice(-1) < 3)) return null;
    if (chord) return { clef: 'treble', notes: [{ keys: keys.map((x) => x.k), dur: 'w' }] };
    return { clef: 'treble', notes: keys.map((x) => (x.nat ? { keys: [x.k], dur: 'q', accs: ['n'] } : { keys: [x.k], dur: 'q' })) };
  }
  /** "จาก E ขึ้นไป 1 semitone" "โน้ตที่เขียน G" "เขียน F♭ แทน E" → โน้ตตัวเดียวหรือสองตัว */
  function oneFig(text) {
    let m = text.match(new RegExp('เขียน\\s*' + NT + '\\s*แทน\\s*' + NT + '(?![A-Za-z])'));
    if (m) return { clef: 'treble', notes: [{ keys: [m[1] + (ACC[m[2]] || '') + '4'] }, { keys: [m[3] + (ACC[m[4]] || '') + '4'] }] };
    m = text.match(new RegExp('(?:จาก|โน้ตที่เขียน|โน้ต)\\s*' + NT + '(?![A-Za-z♯♭#])\\s*(?:ขึ้น|ลง|ได้ยิน|ต่ำลง|สูงขึ้น)'));
    if (m) return { clef: 'treble', notes: [{ keys: [m[1] + (ACC[m[2]] || '') + '4'] }] };
    return null;
  }
  const VAL = [['demisemiquaver', '32'], ['semibreve', 'w'], ['breve', '1/2'], ['ตัวกลม', 'w'], ['minim', 'h'], ['ตัวขาว', 'h'], ['crotchet', 'q'], ['ตัวดำ', 'q'], ['semiquaver', '16'], ['เขบ็ต 2 ชั้น', '16'], ['เขบ็ตสองชั้น', '16'], ['quaver', '8'], ['เขบ็ต 1 ชั้น', '8'], ['เขบ็ตหนึ่งชั้น', '8']];
  /** "dotted minim กับ crotchet" "3/8: quaver · quaver · …" "quaver 6 ตัว" → ค่าโน้ตเรียงกัน (ไม่สร้างเมื่อมีโน้ตสามพยางค์ เส้นโยง หรือคำถามเรื่องตัวหยุด เพราะภาพจะไม่ตรง) */
  function rhythmFig(text) {
    if (/triplet|duplet|สามพยางค์|โยง|\btie|ตัวหยุด|เงียบ|compound|สองเท่า|ครึ่งหนึ่ง/i.test(text)) return null;
    const re = new RegExp('(dotted\\s+)?(' + VAL.map((v) => v[0]).join('|') + ')(\\s+rest)?(\\s*ประจุดสองจุด|\\s*ประจุด)?(?:\\s*(\\d{1,2})\\s*ตัว)?', 'gi'), notes = []; let m;
    while ((m = re.exec(text)) && notes.length < 12) {
      const v = VAL.find((x) => x[0].toLowerCase() === m[2].toLowerCase()), n = Math.min(12 - notes.length, Math.max(1, +m[5] || 1));
      const dots = /สองจุด/.test(m[4] || '') ? 2 : m[1] || m[4] ? 1 : 0;
      for (let i = 0; i < n; i++) notes.push(m[3] ? { rest: true, dur: v[1], dots } : { keys: ['B4'], dur: v[1], dots });
    }
    const ts = text.match(/(?:^|[\s(])(\d{1,2}\/(?:2|4|8|16))(?=$|[\s:,)])/);
    if (notes.length < 2 && !(notes.length === 1 && ts)) return null;
    const out = { clef: 'treble', notes }; if (ts) out.time = ts[1];
    return out;
  }
  /** "key signature มีชาร์ป 3 ตัว เป็นคีย์อะไร" "คีย์เมเจอร์ใดมีแฟลต 1 ตัว" → เครื่องหมายประจำกุญแจตามจำนวนที่คำถามบอก */
  function sigFig(text) {
    if (!/คีย์|key|บันไดเสียง/i.test(text) || /[A-G][♯♭]?\s*(?:major|minor)/i.test(text)) return null;
    const m = text.match(/(ชาร์ป|แฟลต)\s*(\d)\s*ตัว/) || text.match(/(\d)\s*(ชาร์ป|แฟลต)/); if (!m) return null;
    const sharp = (m[1] === 'ชาร์ป' || m[2] === 'ชาร์ป'), n = +(/\d/.test(m[1]) ? m[1] : m[2]); if (!(n >= 1 && n <= 7)) return null;
    const name = Object.keys(KS).find((k) => !/m$/.test(k) && KS[k] === (sharp ? n : -n)); if (!name) return null;
    return { clef: 'treble', key: name, notes: [] };
  }
  const autoFig = (text) => pairFig(text) || seqFig(text) || oneFig(text) || rhythmFig(text) || sigFig(text) || keyFig(text);
  function askOf(n, figs, own) {
    const sm = n.html.match(/<summary>([\s\S]*?)<\/summary>/); if (!sm) return null;
    const q = sm[1].replace(/^\s*<b>[\s\S]*?<\/b>\s*/, '').trim();
    const a = n.html.slice(n.html.indexOf('</summary>') + 10).replace(/<\/details>\s*$/, '').trim();
    const text = strip(q), inQ = figsOf(q), inA = figsOf(a);
    const refers = REFERS.test(text), about = NOTE_WORDS.test(text);
    let fig = inQ[0] || own || null, from = fig ? (inQ[0] ? 'q' : 'own') : '';
    if (!fig && !refers) { let p = null; try { p = autoFig(text); } catch (e) { p = null; } if (p) { fig = p; from = 'auto'; } }
    if (!fig && (refers || about) && figs.length) { fig = figs[figs.length - 1]; from = 'step'; }
    return { q, a, text, fig, from, about, refers, aFig: inA.length > 0 };
  }

  /* ---------- ความใกล้กันของข้อความ (ใช้จับโจทย์กับขั้น และโน้ตครูกับขั้น) ---------- */
  const STOP = new Set(['the', 'of', 'and', 'or', 'to', 'in', 'is', 'as', 'a', 'an', 'for', 'on', 'with', 'this', 'that', 'what', 'which', 'are', 'be', 'it', 'by', 'at', 'from']);
  /** ชุดชื่อโน้ตที่เขียนเรียงกัน ("E G B D F" "F A C E") นับเป็นคำเดียว ไม่งั้นตัวอักษรเดี่ยวถูกทิ้งและโจทย์เรื่องเส้นกับช่องแยกจากกันไม่ได้ */
  const seqs = (text) => (String(text || '').match(/(?:^|[^A-Za-z])((?:[A-G][♯♭#b]?[ \-–·]){2,}[A-G][♯♭#b]?)(?![A-Za-z])/g) || []).map((m) => 'seq:' + m.replace(/[^A-Gb♯♭#]/g, '').toLowerCase());
  function tokens(text) {
    const out = new Set(), s = String(text || '').toLowerCase();
    seqs(text).forEach((w) => out.add(w));
    (s.match(/\d+(?:st|nd|rd|th|ve)(?![a-z])/g) || []).forEach((w) => out.add(w));
    (s.match(/[a-z][a-z0-9♯♭#]+/g) || []).forEach((w) => { if (!STOP.has(w) && w.length > 1) out.add(w); });
    (s.match(/[฀-๿]+/g) || []).forEach((run) => { for (let i = 0; i + 3 <= run.length; i++) out.add(run.slice(i, i + 3)); });
    (s.match(/\d+\/\d+/g) || []).forEach((w) => out.add(w));
    return out;
  }
  function counts(text) {
    const out = new Map(), s = String(text || '').toLowerCase(), add = (t) => out.set(t, (out.get(t) || 0) + 1);
    seqs(text).forEach(add);
    (s.match(/\d+(?:st|nd|rd|th|ve)(?![a-z])/g) || []).forEach(add);
    (s.match(/[a-z][a-z0-9♯♭#]+/g) || []).forEach((w) => { if (!STOP.has(w) && w.length > 1) add(w); });
    (s.match(/[\u0E00-\u0E7F]+/g) || []).forEach((run) => { for (let i = 0; i + 3 <= run.length; i++) add(run.slice(i, i + 3)); });
    (s.match(/\d+\/\d+/g) || []).forEach(add);
    return out;
  }
  /** texts ของแต่ละขั้น → ฟังก์ชันให้คะแนน (ข้อความ, ลำดับขั้น) 0 ถึง 1 · ขั้นที่ยาวไม่ได้เปรียบ (ปรับตามความยาวแบบ BM25) */
  function scorer(texts) {
    const docs = texts.map(counts), N = docs.length, df = new Map();
    docs.forEach((d) => d.forEach((_, t) => df.set(t, (df.get(t) || 0) + 1)));
    const len = docs.map((d) => { let n = 0; d.forEach((v) => { n += v; }); return n; }), avg = len.reduce((a, b) => a + b, 0) / (N || 1) || 1;
    const idf = (t) => Math.max(0.05, Math.log((N + 1) / ((df.get(t) || 0) + 0.5))) * (t.charCodeAt(3) === 58 && t.indexOf('seq:') === 0 ? 5 : 1); // ชุดชื่อโน้ตที่ตรงกันทั้งชุดเป็นหลักฐานที่หนักกว่าคำทั่วไป
    return (text, i) => { const atom = counts(text); let hit = 0, all = 0; atom.forEach((_, t) => { const w = idf(t), tf = docs[i].get(t) || 0; all += w; if (tf) hit += (w * tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * (len[i] / avg))); }); return all ? Math.min(1, hit / all) : 0; };
  }
  const MIN_FIT = 0.16, MIN_NOTE = 0.1;

  /* ---------- โครงของบท ---------- */
  const isReview = (st) => !!st.exam || /^ทบทวนรวม|ข้อสอบเสมือน|ข้อสอบย่อย|ข้อสอบเต็ม|Mock|แบบข้อสอบจริง\)?$/.test(st.title || '');
  /* ---------- ชุดฝึกของบท → ขั้นที่สอนเรื่องนั้น (ไล่ตรวจด้วยมือทั้ง 102 บท 27 ธ.ค. 2569) ----------
     เลข = ขั้นที่ (นับเฉพาะขั้นสอน ขั้นแรก = 1) · หลายขั้น = โจทย์จากคลังแต่ละข้อไปอยู่ขั้นที่เนื้อหาตรงที่สุดในรายการนั้น ส่วนตัวสร้างโจทย์อยู่ทุกขั้นในรายการ
     { ขั้น: 'กุญแจ โน้ต โน้ต …' } = ตัวสร้างโจทย์อยู่ขั้นนั้นโดยสุ่มเฉพาะโน้ตที่สอนไปแล้ว ('' = ไม่จำกัด) ใช้กับบทที่สอนอ่านโน้ตทีละส่วน (เส้นก่อน แล้วช่อง)
     '>': [['รูปแบบ', ขั้น], …] = ข้อจากคลังที่โจทย์หรือคำตอบเข้ารูปแบบนี้ไปขั้นนั้นเลย (ใช้กับชุดที่ตารางให้หลายขั้น เมื่อการเทียบข้อความแยกไม่ออก)
     '!': ['คำ', …] = ข้อจากคลังที่มีคำนี้ในโจทย์เกินเนื้อหาที่บทสอน ไม่ใช้ในขั้นสอน (ยังอยู่ในชุดฝึกของนักเรียนและชุดทบทวนรวม)
     0 = ไม่อยู่ในขั้นไหน ใช้ตอน "ฝึกรวมท้ายบท" เท่านั้น · คีย์ "ชุด" ใช้กับทุกอย่างในชุด · "ชุด:ชื่อตัวสร้างโจทย์" หรือ "ชุด:หัวข้อย่อยในคลัง" ใช้เฉพาะชิ้นนั้น
     หลักที่ใช้วาง: โจทย์อยู่ในขั้นได้ก็ต่อเมื่อสอนครบทุกอย่างที่โจทย์นั้นใช้แล้ว ตัวสร้างโจทย์ที่สุ่มทั้งเรื่องของบทจึงอยู่ขั้นสุดท้ายของเรื่องนั้น
     ดูโครงของทุกบทได้จาก teach-checks/curate-outline.js · ชุดที่ไม่มีในตารางนี้ (ชุดที่เพิ่มทีหลัง) ระบบจะเทียบข้อความเอง */
  const PLACE = {
    'kids/k-1': { 'k1-highlow': 1, 'k1-updown': 2 },
    'kids/k-2': { 'k2-loudsoft': 1, 'k2-fastslow': 2 },
    'kids/k-3': { 'k3-longshort': 1, 'k3-count': 2, 'k3-same': 3, 'k3-mix': 0 },
    'kids/k-4': { 'k4-do': 1, 'k4-linespace': 1, 'k4-updown': 1 },
    'kids/k-5': { 'k5-do': 1, 'k5-solfege': 1 },
    'kids/k-6': { 'k6-value': 1, 'k6-clap': 2 },
    'basics/b-staff': { 'b-staff-set': [1, 2, 3, 4, 5] },
    'basics/b-treble': { '!': ['โน้ตสองตัวนี้'], 'b-treble-do': 4, 'b-treble-read': { 2: 'treble E4 G4 B4 D5 F5', 3: 'treble E4 F4 G4 A4 B4 C5 D5 E5 F5', 4: '' }, 'b-treble-set': [1, 2, 3, 4] },
    'basics/b-bass': { 'b-bass-do': 4, 'b-bass-read': { 2: 'bass G2 B2 D3 F3 A3', 3: 'bass G2 A2 B2 C3 D3 E3 F3 G3 A3', 4: '' }, 'b-bass-set': [1, 2, 3, 4], 'b-both-read': 4 },
    'basics/b-values': { 'b-values-gen:bNoteValue': 1, 'b-values-gen:bRestValue': 2, 'b-values-set': [1, 2] },
    'basics/b-time': { 'b-time-gen': 3, 'b-time-set': [1, 2, 3], 'b-time-ear': 3 },
    'basics/b-acc': { 'b-acc-do': 1, 'b-acc-gen': 1, 'b-acc-set': [1, 2, 3] },
    'basics/b-scale': { 'b-interval-gen': 2, 'b-scale-set': [1, 2, 3] },
    'basics/b-terms': { 'b-terms-set': [1, 2, 3, 4] },
    'tpat22/tp-sound': { 'tp-s-props': [2, 3, 4, 5], 'tp-s-props:tpFreq': 4, 'tp-s-dyn': [5, 6], 'tp-s-dyn:tpDynOrder': 5 },
    'tpat22/tp-rhythm': { 'tp-r-meter': 4, 'tp-r-meter:tpNoteSum': 2, 'tp-r-meter:value': [1, 2], 'tp-r-meter:meter': [3, 4], 'tp-r-tempo': 5, 'tp-r-thai': [6, 7] },
    'tpat22/tp-melody': { '!': ['เนเชอรัล', 'ดับเบิลชาร์ป', 'Accidental', 'อัลโต'], read: 2, 'tp-m-pitch': [1, 2], 'tp-m-pitch:tpPitchHigh': 1, 'tp-m-scale': 3, 'tp-m-interval': 4, 'tp-m-thai:shape': 5, 'tp-m-thai:thai': 6 },
    'tpat22/tp-harmony': { 'tp-h-chord': [2, 3], 'tp-h-chord:chordVisual': 2, 'tp-h-chord:tpKeyChord': 3, 'tp-h-cadence': [1, 4], 'tp-h-cadence:tpCadence': 4, 'tp-h-thai': 5 },
    'tpat22/tp-texture': { 'tp-t-types': [2, 3, 4], 'tp-t-thai': [4, 5] },
    'tpat22/tp-form': { 'tp-f-west:west': [1, 2, 3], 'tp-f-west:genre': [3, 4], 'tp-f-thai': [5, 6] },
    'tpat22/tp-timbre': { 'tp-c-west': [1, 2, 3, 4], 'tp-c-thai': 5 },
    'tpat22/tp-instruments': { 'tp-i-source': [1, 2, 3, 4], 'tp-i-west': 5, 'tp-i-thai': 6 },
    'tpat22/tp-ensembles': { 'tp-e-thai': [1, 2, 3, 4], 'tp-e-west': 5 },
    'tpat22/tp-hist-west': { 'tp-hw-era:era': [1, 2, 3, 4, 5, 6], 'tp-hw-era:genre': [3, 4, 5], 'tp-hw-composer:modern': 6, 'tp-hw-composer:composer': [3, 4, 5, 6] },
    'tpat22/tp-hist-thai': { 'tp-ht-thai': [1, 2, 3, 4, 5, 6] },
    'tpat22/tp-society': { 'tp-so-ceremony': [1, 2, 3], 'tp-so-life:apply': 5, 'tp-so-life:folk': 4 },
    'tpat22/tp-listening': { 'tp-l-levels': [1, 2], 'tp-l-apply': [3, 4, 5] },
    'tpat22/tp-practice': { 'tp-p-skills:score': 3, 'tp-p-skills:practice': [1, 2], 'tp-p-ensemble:thai': 5, 'tp-p-ensemble:ensemble': 4 },
    'tpat22/ear': { 'ear-interval': 1, 'ear-chord': 2, 'ear-scale': 3, 'ear-meter': 4, 'ear-cadence': 3 },
    'abrsm14/g1-rhythm1': { 'a1-rhythm': [1, 2], 'a1-timesig': [4, 5], 'a1-timesig:a1TimeSigA': 5, 'a1-barline': 6 },
    'abrsm14/g1-pitch1': { 'a1-notes-do': 4, 'a1-notes': { 2: 'treble E4 F4 G4 A4 B4 C5 D5 E5 F5', 3: 'bass G2 A2 B2 C3 D3 E3 F3 G3 A3', 4: '' }, 'a1-clef': [1, 2, 3, 4, 5], 'a1-clef:a1ClefForNat': 6 },
    'abrsm14/g1-rhythm2': { 'a1-values2:a1HowManyB': 1, 'a1-values2:a1RestValue': 3, 'a1-grouping': 2, 'a1-rests': [3, 4, 5] },
    'abrsm14/g1-pitch2': { 'a1-acc-do': 3, 'a1-notes2': 6, 'a1-lower:a1Lower': 5, 'a1-lower:acc': [3, 4], 'a1-tone': [1, 2], 'a1-tone:a1ToneSemi': 2 },
    'abrsm14/g1-rhythm3': { 'a1-dots:a1HowMany': [2, 5], 'a1-dots:ties': [1, 2], 'a1-order': 4, 'a1-rhythm-mix': 6 },
    'abrsm14/g1-scales': { 'a1-degree': 5, 'a1-semis:a1ScaleSemi': 5, 'a1-semis:scale': [1, 2, 3], 'a1-scalecheck': 7 },
    'abrsm14/g1-keys': { 'a1-keys:a1KeySigPic': 3, 'a1-keys:keysig': [2, 4], 'a1-needacc': 6, 'a1-keys-tf': 4 },
    'abrsm14/g1-intervals': { 'a1-ivl': { 2: { clef: 'treble', q: 'C major' }, 3: { clef: 'treble', q: '[GDF] major' }, 4: { clef: 'bass' }, 6: '' }, 'a1-ivlbuild': 5 },
    'abrsm14/g1-triads': { 'a1-triadkey:a1TriadKey': 4, 'a1-triadkey:triad': [1, 2], 'a1-triadtf': 5 },
    'abrsm14/g1-terms': { 'a1-terms:a1TermSpeed': 2, 'a1-terms:a1TermDyn': 3, 'a1-terms:term': [1, 2, 3, 4], 'a1-signs:a1TermStyle': 4, 'a1-signs:a1Sign': 5, 'a1-signs:sign': 5 },
    'abrsm14/g1-context': { 'a1-context': 3 },
    'abrsm14/g2-pitch': { 'a2-notes': 2, 'a2-clef:a2ClefFor': 3, 'a2-clef:a2SamePitch': 4, 'a2-clef:stave': [1, 2, 3], 'a2-compare': 5 },
    'abrsm14/g2-rhythm1': { 'a2-rhythm:a2TimeSig': 4, 'a2-rhythm:timesig': [1, 2], 'a2-rewrite': 5, 'a2-barline': 6 },
    'abrsm14/g2-rhythm2': { 'a2-triplets:triplet': [1, 2, 3], 'a2-triplets:values': 4, 'a2-triplets:a2HowMany': 4, 'a2-dotrests': 5 },
    'abrsm14/g2-rhythm3': { 'a2-grouping': [1, 2, 3], 'a2-rests': 4, 'a2-rhythm-mix': 5 },
    'abrsm14/g2-keys1': { 'a2-keys:a2KeySigPic': 4, 'a2-keys:keysig': 5, 'a2-scales': 3, 'a2-degree': 6 },
    'abrsm14/g2-keys2': { 'a2-minor': [1, 2, 3], 'a2-melodykey': 4, 'a2-complete': 5 },
    'abrsm14/g2-intervals': { 'a2-ivl': 2, 'a2-ivlbuild': 3 },
    'abrsm14/g2-triads': { 'a2-triadkey': 3, 'a2-triadtf': 4 },
    'abrsm14/g2-terms': { 'a2-terms:a2TermNew': 4, 'a2-terms:term': [1, 2, 3, 4], 'a2-signs': 5 },
    'abrsm14/g2-context': { 'a2-context': 3 },
    'abrsm14/g3-rhythm1': { 'a3-rhythm': [1, 2], 'a3-simple:a3DescribeS': 3, 'a3-simple:upbeat': 4, 'a3-barline-s': 4, 'a3-rewrite': 5 },
    'abrsm14/g3-rhythm2': { 'a3-compound': 3, 'a3-describe': [1, 2], 'a3-describe:a3Describe': 2, 'a3-barline': 4, 'a3-grouping:grouping': 4, 'a3-grouping:rests': 5, 'a3-rhythm-mix': 0 },
    'abrsm14/g3-pitch': { 'a3-notes': [1, 2], 'a3-notes:a3NoteName': 2, 'a3-clef:a3ClefFor': 3, 'a3-clef:a3Compare': 4, 'a3-octave': 5 },
    'abrsm14/g3-keys1': { 'a3-keys': 3, 'a3-scales': 4, 'a3-degree': 5 },
    'abrsm14/g3-keys2': { 'a3-minor': [2, 3], 'a3-minor:a3ScaleMinor': 3, 'a3-melodykey': 5, 'a3-complete:a3ScaleComplete': 4, 'a3-complete:a3NeedAcc': 5 },
    'abrsm14/g3-intervals': { 'a3-ivl': [2, 3, 4], 'a3-ivl:a3IvlType': 4, 'a3-ivlbuild': 5 },
    'abrsm14/g3-triads': { 'a3-triadkey:a3TriadKey': 3, 'a3-triadkey:triad': [1, 2], 'a3-triadtf': 4 },
    'abrsm14/g3-terms': { 'a3-terms': [1, 2, 3], 'a3-terms:a3TermNew': 3, 'a3-signs': 4 },
    'abrsm14/g3-context': { 'a3-context': 3 },
    'abrsm14/g4-rhythm1': { 'a4-rhythm:a4Sentence': 3, 'a4-rhythm:duplet': 3, 'a4-rhythm:values': [1, 2], 'a4-convert': 4 },
    'abrsm14/g4-rhythm2': { 'a4-timesig': 2, 'a4-describe': 1, 'a4-grouping:grouping': 3, 'a4-grouping:rests': 4, 'a4-rhythm-mix': 0 },
    'abrsm14/g4-pitch': { 'a4-notes:a4NoteName': 2, 'a4-notes:alto': 1, 'a4-clefs': 4, 'a4-enh': 3 },
    'abrsm14/g4-keys1': { 'a4-keys': 4, 'a4-tech:a4TechName': 3, 'a4-tech:tech': 1, 'a4-scales': 3 },
    'abrsm14/g4-keys2': { 'a4-minor': 1, 'a4-complete:a4ScaleComplete': 2, 'a4-complete:a4ScaleFacts': 3, 'a4-chrom': 4 },
    'abrsm14/g4-intervals': { 'a4-ivl': [2, 3], 'a4-ivlbuild': 4 },
    'abrsm14/g4-chords': { 'a4-triads': [1, 2], 'a4-chords': 3 },
    'abrsm14/g4-instruments': { 'a4-instr': [1, 2, 3, 4], 'a4-instr:a4Instrument': 2 },
    'abrsm14/g4-terms': { 'a4-terms': [2, 3], 'a4-terms:a4TermNew': 3, 'a4-orn:a4Ornament': 1, 'a4-orn:a4Similar': 4, 'a4-orn:orn': 1, 'a4-review': 4 },
    'abrsm14/g4-context': { 'a4-context': 2 },
    'abrsm/g5-rhythm': { 'g5-timesig': 6, 'g5-grouping:grouping': 3, 'g5-grouping:rests': 7, 'g5-rewrite:rewrite': 1, 'g5-rewrite:tuplet': 5, 'g5-rhythm-set:general': [1, 2, 3, 5, 7], 'g5-rhythm-set:count': [1, 2] },
    'abrsm/g5-pitch': { 'g5-clefs:g5NoteClefs': 2, 'g5-clefs:tenor': 1, 'g5-octave': 4, 'g5-pitch-set:g5Enharmonic': 0, 'g5-pitch-set:general': [1, 2, 3] },
    'abrsm/g5-transp': { 'g5-keytrans': 2, 'g5-transcheck': 5, 'g5-transpose': [1, 5] },
    'abrsm/g5-keys': { 'g5-keysig:g5KeySig': 2, 'g5-keysig:keysigpic': 1, 'g5-melodykey:melodykey': 6, 'g5-melodykey:complete': 3, 'g5-clefscale:g5ClefForScale': 7, 'g5-clefscale:chromatic': 5, 'g5-degree': 4, 'g5-keys-set': [1, 2, 3, 4, 5] },
    'abrsm/g5-ivl': { '>': [['compound|octave and|\\b(9|1[0-5])th', 4], ['key signature', 2]], 'g5-intervals': 4, 'g5-ivltype': [1, 3], 'g5-ivlbuild': 5, 'g5-ivl-set': [1, 2, 3, 4] },
    'abrsm/g5-chords': { 'g5-chordname': 4, 'g5-cadname': 2, 'g5-cadchords': 3, 'g5-chords-set:general': [1, 2, 3, 4], 'g5-chords-set:cadence': 2 },
    'abrsm/g5-instr': { 'g5-instrtf': 6, 'g5-instr-set:general': [1, 2, 3, 4, 5, 6], 'g5-instr-set:new': [2, 3, 4, 5] },
    'abrsm/g5-terms': { 'g5-ornaments': 1, 'g5-terms-set': [2, 3, 4] },
    'abrsm/g5-context': { 'g5-context-set': 6 },
    'ear/e-1': { 'e1-highlow': 1, 'e1-count': 2, 'e1-contour': 3, 'e1-majmin': 4, 'e1-meter': 5 },
    'ear/e-2': { 'e2-int-basic': 1, 'e2-int-all': 2, 'e2-chord': 3, 'e2-scale': 4, 'e2-cadence': 5 },
    'ear/e-3': { 'e3-int-desc': 1, 'e3-seventh': 2, 'e3-modes': 3, 'e3-melody': 4, 'e3-rhythm': 5, 'e3-prog': 6 },
    'band/m-theory': { 'm-th-read': 1, 'm-th-read:bAccidental': 5, 'm-th-rhythm': 2, 'm-th-rhythm:อัตราจังหวะและห้องเพลง': [2, 3], 'm-th-rhythm:bBarMissing': 3, 'm-th-rhythm:bTimeSig': 3,
      'm-th-rhythm2:value': [2, 4], 'm-th-rhythm2:meter': [3, 4], 'm-th-rhythm2:tempo': 4, 'm-th-rhythm2:thai': 0, 'm-th-interval': 6, 'm-th-interval:chordVisual': 7,
      'm-th-melody': 0, 'm-th-melody:interval': 6, 'm-th-melody:chord': 7, 'm-th-melody:cadence': 7, 'm-th-melody:pitch': [1, 5] },
    'band/m-scale': { 'm-sc-sig': 4, 'm-sc-7': 4, 'm-sc-deg': 3, 'm-sc-key': 4 },
    'band/m-sight': { 'm-sr-time': 3, 'm-sr-value': 3, 'm-sr-terms': 5 },
    'band/m-ear': { 'm-ear-1': 1, 'm-ear-2': 2, 'm-ear-3': 3, 'm-ear-4': 4 },
    'band/m-inst': { 'm-in-1': 0, 'm-in-1:west': [1, 2, 3], 'm-in-1:source': 1, 'm-in-2': [4, 5], 'm-in-2:cTranspose': 5, 'm-in-2:cKeyTranspose': 5 },
    'uni/u-theory': { 'u-review': 0, 'u-seventh:uSeventh': 1, 'u-seventh:uFiguredV7': 2, 'u-seventh:คอร์ดและการดำเนินคอร์ด': [1, 2, 3, 4, 5, 6], 'u-chromatic': [3, 4, 5, 6],
      'u-voice:การประสานเสียง 4 แนว': [7, 8], 'u-voice:โน้ตนอกคอร์ด': 9, 'u-modulation': 10, 'u-modes': 11, 'u-form:สังคีตลักษณ์และการวิเคราะห์': 12, 'u-form:การอ่านสกอร์และทรานสโพส': 13 },
    'uni/u-ear': { 'u-ear-melody': 2, 'u-ear-rhythm': 3, 'u-ear-prog': 4, 'u-ear-chords': 5, 'u-ear-intervals': 6, 'u-ear-modes': 6 },
    'uni/u-history': { 'u-hist-early:ยุคกลางและเรอเนซองส์': 2, 'u-hist-early:บาโรก': 3, 'u-hist-classical:คลาสสิก': 4, 'u-hist-classical:โรแมนติก': 5, 'u-hist-modern': 6, 'u-hist-instr': 7 },
    'clarinet/c-parts': { 'c-parts-set': [1, 2, 3, 4, 5, 6, 7] },
    'clarinet/c-reed': { 'c-reed-set': [1, 2, 3, 4, 5, 6, 7] },
    'clarinet/c-range': { 'c-range-gen:cRegister': 2, 'c-range-gen:cTwelfth': 4, 'c-range-set': [1, 2, 3, 4, 5, 6, 7] },
    'clarinet/c-transpose': { 'c-tr-gen:cTranspose': 5, 'c-tr-gen:cKeyTranspose': 3, 'c-tr-set': [1, 2, 3, 4, 5, 6, 7] },
    'clarinet/c-family': { 'c-family-set': [1, 2, 3, 4, 5] },
    'clarinet/c-history': { 'c-history-set': [1, 2, 3, 4, 5, 6] },
    /* Harmony: เสียงประสาน 4 แนว (วาง 28 ธ.ค. 2569 โดยแชตที่สร้างคอร์ส c99af7cf) · ทุกชุดเป็นตัวสร้างโจทย์ จึงวางทีละตัว
       ตัวที่สุ่มทั้งคีย์เมเจอร์และไมเนอร์ จำกัดเป็นคีย์เมเจอร์ ({ q: 'major' }) ในขั้นที่ยังไม่ได้สอนเรื่องนั้นในคีย์ไมเนอร์ แล้วไม่จำกัดในขั้นที่สอนคีย์ไมเนอร์
       ขั้นที่ไม่มีโจทย์ (เช่น ขั้นแนะนำ ขั้นสรุป) ใช้คำถามลองคิดของบทเรียนและช่องลองเขียนเองแทน */
    'harmony/h-1': { 'h1-a:hConsonance': 2, 'h1-a:hTriadQuality': 3, 'h1-b:hDiatonicQuality': { 4: { q: 'major' }, 5: '' }, 'h1-b:hDiatonicSpell': { 4: { q: 'major' }, 5: '' }, 'h1-b:hTriadInKey': { 4: { q: 'major' }, 5: '' } },
    'harmony/h-2': { 'h2-a:hInversion': 2, 'h2-a:hRomanSATB': 4, 'h2-a:hBassNote': 4, 'h2-b:hFigMeaning': { 3: { q: '^ทรัยแอด|ไม่มีตัวเลข|ตัวเลขกำกับเบส 6(/4)? ใต้' }, 7: '' }, 'h2-b:hFigRealize': 6, 'h2-b:hFigFromChord': 7, 'h2-do:hKeyTone2': 4 },
    'harmony/h-3': { 'h3-a:hRange': 2, 'h3-b:hCloseOpen': 4, 'h3-a:hVoicingError': 6, 'h3-b:hDoubledTone': 6, 'h3-b:hDoublingRule': 6, 'h3-a:hSpacingWhich': 7 },
    'harmony/h-4': { 'h4-a:hMotion': 1, 'h4-a:hFindParallel': 3, 'h4-b:hLTResolve': 5, 'h4-b:hVLError': 6, 'h4-a:hCommonTone': 7, 'h4-b:hConnectRule': 7 },
    'harmony/h-5': { 'h5-b:hFunction5': 1, 'h5-a:hPacIac': { 3: { q: 'major' }, 8: '' }, 'h5-a:hCadenceType': { 6: { q: 'major' }, 8: '' }, 'h5-b:hCadenceChords': { 6: { q: 'major' }, 8: '' }, 'h5-b:hCadenceNames': 7 },
    'harmony/h-6': { 'h6-a:hSubstitute': { 5: { q: 'major' }, 8: '' }, 'h6-a:hNextChord': { 6: { q: 'major|ย้อนแผนผัง' }, 8: '' }, 'h6-a:hFunction6': { 6: { q: 'major' }, 8: '' }, 'h6-b:hAnalyze6': { 6: { q: 'major' }, 7: { q: 'major' }, 8: '' }, 'h6-b:hRootMotion': { 7: { q: 'major' }, 8: '' } },
    'harmony/h-7': { 'h7-a:hNCTSpot': 1, 'h7-b:hSusType': 4, 'h7-b:hSusParts': 4, 'h7-a:hNCTType': 7, 'h7-a:hNCTDef': 7 },
    'harmony/h-8': { 'h8-a:hSixFourResolve': [2, 7], 'h8-a:hSixFourType': 6, 'h8-b:hAnalyze8': 6 },
    'harmony/h-9': { 'h9-a:hV7Spell': { 1: { q: '^V⁷ ของคีย์ \\S+ major' }, 3: { q: 'major' }, 4: '' }, 'h9-a:hV7Tendency': { 2: { q: 'คอร์ด V⁷ ของคีย์ \\S+ major' }, 3: { q: 'major' }, 4: '' }, 'h9-a:hV7ResolveError': { 2: { q: '^การคลี่คลาย V⁷ ไป I ' }, 3: { q: 'major' }, 4: '' },
      'h9-a:hV7Inversion': { 3: { q: 'major' }, 4: '' }, 'h9-do:hKeyTone9': { 3: { q: 'major' }, 4: '' }, 'h9-b:hSeventhResolveNote': { 3: { q: 'ของคอร์ด V\\S* ในคีย์ \\S+ major' }, 6: '' }, 'h9-b:hAnalyze9': 6, 'h9-b:hSeventhQuality': 7, 'h9-b:hDiatonic7': 7 },
    'harmony/h-10': { 'h10-a:hSecSpell': { 2: { q: '/V ในคีย์ \\S+ major' }, 3: { q: 'major' }, 5: '' }, 'h10-a:hSecAccidental': { 3: { q: 'major' }, 5: '' }, 'h10-do:hKeyTone10': { 3: { q: 'major' }, 5: '' }, 'h10-a:hSecTarget': { 4: { q: 'major' }, 5: '' }, 'h10-b:hSecResolve': 6, 'h10-b:hAnalyze10': 7 },
    'harmony/h-11': { 'h11-a:hCloseKeys': 2, 'h11-a:hPivot': 3, 'h11-a:hPivotRoman': [3, 5], 'h11-b:hModPivotSpot': 6, 'h11-b:hModWhere': 7, 'h11-b:hNewKeyAcc': 7 },
    'harmony/h-12': { 'h12-b:hBorrowed': 1, 'h12-a:hAug6Spell': { 2: { q: '^N⁶' }, 4: '' }, 'h12-b:hAug6Spell': { 2: { q: '^N⁶' }, 4: '' }, 'h12-b:hAug6Resolve': 4, 'h12-a:hAnalyze12': 5, 'h12-a:hChromFacts': 6 },
  };

  function build(c, u, plan, opt) {
    opt = opt || {};
    // กล่อง "แบบฝึกหัด N ชุด …" และ "ความคืบหน้าของคุณ" เป็นทางไปชุดฝึกของนักเรียน ไม่ใช่เนื้อหาที่จะสอน จึงไม่ทำเป็นสไลด์ (เดิมกลายเป็นสไลด์เปล่าประโยชน์ท้ายบท 259 ใบ)
    const top = splitTop(u.lesson || '').filter((n) => !(n.tag === 'div' && has(n, 'callout') && (has(n, 'exbox') || has(n, 'prog')))), steps = [];
    const stepped = top.some((n) => n.tag === 'h3' && has(n, 'step-h'));
    const isStep = (n) => n.tag === 'h3' && (stepped ? has(n, 'step-h') : !has(n, 'part-h'));
    // บทที่เขียนเป็นขั้น: ส่วนก่อนขั้นแรกคือภาพรวมของบท · บทที่ไม่มีหัวข้อขั้น (พื้นฐานดนตรี เด็กเล็ก): หัวข้อย่อยแต่ละหัวคือหนึ่งขั้น ส่วนแรกใช้ชื่อบท
    let cur = stepped ? { no: '', title: 'ภาพรวมของบท', nodes: [], intro: true } : { no: '', title: strip(u.title).replace(/^บทที่\s*\d+\s*/, ''), nodes: [] };
    top.forEach((n) => {
      if (isStep(n)) {
        if (cur.nodes.some((x) => !(x.tag === 'div' && has(x, 'callout') && !cur.intro && cur.nodes.length === 1))) steps.push(cur); else if (cur.nodes.length) steps.push(Object.assign(cur, { intro: true, title: 'ก่อนเริ่ม' }));
        const no = (n.html.match(/<span>([^<]*)<\/span>/) || [])[1] || '';
        cur = { no: no.trim(), title: strip(n.html.replace(/<span>[^<]*<\/span>/, '')), nodes: [] };
      } else cur.nodes.push(n);
    });
    if (cur.nodes.length) steps.push(cur);
    { let k = 0; steps.forEach((s) => { if (!s.intro) { k++; if (!s.no) s.no = String(k); } }); }
    const ASK = (opt.askFig || {});
    steps.forEach((s, i) => {
      const body = s.nodes.filter((n) => !(n.tag === 'details' && has(n, 'try')));
      s.cards = cardsOf(body);
      s.figs = s.cards.flatMap((cd) => cd.figs);
      const seen = []; s.asks = [];
      s.nodes.forEach((n) => {
        if (n.tag === 'details' && has(n, 'try')) { const a = askOf(n, seen, ASK[`${c.id}/${u.id}/${i}/${s.asks.length}`]); if (a) s.asks.push(a); }
        else figsOf(n.html).forEach((f) => seen.push(f));
      });
      s.text = s.title + ' ' + s.nodes.map((n) => n.text).join(' ');
      s.ttok = tokens(s.title);
      s.pool = { gens: [], bank: [], sets: [] };
      s.note = { ask: [], miss: [] };
      s.code = (opt.codes || {})[`${c.id}/${u.id}/${i}`] || ''; // รหัสตัวชี้วัด (ยังไม่มีข้อมูล เตรียมช่องไว้)
      delete s.nodes;
    });
    const score = scorer(steps.map((s) => s.text));
    const tsim = (a, b) => { if (!a.size || !b.size) return 0; let n = 0; a.forEach((t) => { if (b.has(t)) n++; }); return n / Math.min(a.size, b.size); };
    /** ขั้นที่ตรงกับข้อความที่สุด: tok = ข้อความของสิ่งที่จะวาง · ttok = ชื่อชุด (เทียบกับชื่อขั้นโดยตรง) */
    // ชื่อชุดมักมีหลายเรื่อง (เช่น "ค่าโน้ต ห้องเพลง และอัตราจังหวะ") จึงเทียบทีละวลีกับชื่อขั้น แล้วให้เนื้อของโจทย์เป็นตัวตัดสินหลัก
    const phrases = (title) => String(title || '').split(/\s+|[·:,()\/–—]+/).map((x) => tokens(x.replace(/^และ|^กับ|^หรือ/, ''))).filter((t) => t.size >= 2);
    const psim = (ph, s) => { let m = 0; ph.forEach((p) => { let n = 0; p.forEach((t) => { if (s.ttok.has(t)) n++; }); m = Math.max(m, n / p.size); }); return m; };
    const rank = (tok, ph) => steps.map((s, i) => ({ i, s: s.intro ? 0 : (ph ? score(tok, i) + 0.3 * psim(ph, s) : score(tok, i)) })).sort((a, b) => b.s - a.s);
    const best = (tok) => { const r = rank(tok, null); return r.length ? { i: r[0].i, s: r[0].s } : { i: -1, s: 0 }; };

    /* โจทย์ของบท → ขั้น · ใช้ตาราง PLACE ที่ไล่ตรวจด้วยมือก่อน ชุดที่ไม่มีในตารางจึงเทียบข้อความเอง
       ชุดที่ไม่ได้อยู่ในขั้นไหน และชุดทบทวนรวม ไปอยู่ขั้น "ฝึกรวมท้ายบท" · ไม่มีการเอาโจทย์ของทั้งบทไปแปะขั้นที่ว่างอีกแล้ว (ทำให้ถามเรื่องที่ยังไม่ได้สอน) */
    const real = steps.filter((s) => !s.intro);
    const sets = (u.sets || []).filter((st) => !isReview(st)), all = (u.sets || []);
    const GEN = opt.gen || {}, BANKS = opt.banks || {};
    const fix = Object.assign({}, PLACE[`${c.id}/${u.id}`] || {}, (opt.pool || {})[`${c.id}/${u.id}`] || {});
    const idxOf = (no) => (real[no - 1] ? steps.indexOf(real[no - 1]) : -1);
    /** ขั้นที่ตารางกำหนดให้ชิ้นนี้ · null = ตารางไม่ได้พูดถึง · [] = ไม่อยู่ในขั้นไหน */
    const skip = [].concat(fix['!'] || []); // ข้อจากคลังที่มีคำเหล่านี้เกินเนื้อหาของบท ไม่ใช้ในขั้นสอน
    const routes = (fix['>'] || []).map(([re, no]) => ({ re: new RegExp(re, 'i'), i: idxOf(no) })); // ข้อที่โจทย์หรือคำตอบเข้ารูปนี้ ไปขั้นที่กำหนดเลย
    const limits = {}; // ลำดับขั้น → { ชื่อตัวสร้างโจทย์: { clef, keys } }
    const fixed = (st, item) => {
      const v = fix[`${st.id}:${item}`] !== undefined ? fix[`${st.id}:${item}`] : fix[st.id];
      if (v === undefined) return null;
      if (v && typeof v === 'object' && !Array.isArray(v)) return Object.keys(v).map((no) => {
        const i = idxOf(+no); if (i < 0) return -1;
        // ค่าของแต่ละขั้น: 'treble E4 G4' (กุญแจและโน้ตที่ใช้ได้) หรือ { clef, keys, q } โดย q = รูปของตัวโจทย์ที่ใช้ได้ในขั้นนั้น เช่น 'C major' (ตัวสร้างโจทย์ที่สุ่มคีย์เอง)
        const o = v[no] && typeof v[no] === 'object' ? v[no] : null, t = String(o ? o.keys || '' : v[no] || '').trim().split(/\s+/).filter(Boolean);
        const clef = o ? o.clef || '' : (/^(treble|bass|alto|tenor)$/.test(t[0] || '') ? t.shift() : ''), q = o ? o.q || '' : '';
        if (clef || t.length || q) (limits[i] = limits[i] || {})[item] = { clef, keys: t, q };
        return i;
      }).filter((i) => i >= 0);
      return [].concat(v).map(idxOf).filter((i) => i >= 0);
    };
    const srcMatch = (src) => (q) => (!src.tags || src.tags.includes(q.tag)) && (!src.subs || src.subs.includes(q.sub));
    const genSeen = new Set(), bankSeen = new Set(), trace = [], placedSets = new Set();
    const put = (i, kind, items, setId) => { const p = steps[i].pool; items.forEach((it) => { const list = kind === 'gen' ? p.gens : p.bank; if (!list.includes(it)) list.push(it); }); if (setId && !p.sets.includes(setId)) p.sets.push(setId); if (setId) placedSets.add(setId); };
    /** ของชิ้นนี้ควรอยู่ขั้นไหน (ยังไม่วาง) · to ว่าง = ไม่ตรงกับขั้นไหนชัดพอ */
    const choose = (r) => {
      const b = r[0];
      if (!b || b.s < MIN_FIT) return { to: [], s: b ? b.s : 0, next: 0 };
      const to = [b.i]; if (r[1] && r[1].s >= b.s * 0.92 && r[1].s >= MIN_FIT) to.push(r[1].i);
      return { to, s: b.s, next: r[1] ? r[1].s : 0 };
    };
    const decide = (tok, st) => choose(rank(tok, phrases(st.title)));
    /** ตัวสร้างโจทย์ให้โจทย์ไม่ซ้ำกันทุกครั้งที่เรียก จึงขอตัวอย่างหลายรอบด้วยเลขสุ่มที่ตั้งเมล็ดจากชื่อบทกับชื่อตัวสร้างโจทย์ แล้วตัดสินจากคะแนนเฉลี่ย: เปิดบทเดิมกี่ครั้งโจทย์ก็อยู่ขั้นเดิม */
    const vote = (g, st) => stable(`${c.id}/${u.id}/${g}`, () => {
      const sum = steps.map(() => 0), ph = phrases(st.title);
      for (let round = 0; round < VOTES; round++) {
        let sample = ''; for (let k = 0; k < 3; k++) { try { const q = GEN[g](); sample += ' ' + q.q + ' ' + (q.c ? q.c[0] : ''); } catch (e) { /* ตัวสร้างโจทย์บางตัวต้องใช้ของในหน้าเว็บ */ } }
        rank(sample, ph).forEach((x) => { sum[x.i] += x.s; });
      }
      return choose(sum.map((s, i) => ({ i, s: s / VOTES })).sort((a, b) => b.s - a.s));
    });
    const qText = (q) => q.q + ' ' + (q.c ? q.c[0] : '') + ' ' + (q.e || '');
    sets.forEach((st) => (st.source || []).forEach((src) => {
      if (src.gen) src.gen.forEach((g) => {
        if (genSeen.has(g) || !GEN[g]) return; genSeen.add(g);
        const f = fixed(st, g);
        if (f) { f.forEach((i) => put(i, 'gen', [g], st.id)); trace.push({ kind: 'gen', key: g, to: f, s: 1, forced: true }); return; }
        if (real.length === 1) { const i = steps.indexOf(real[0]); put(i, 'gen', [g], st.id); trace.push({ kind: 'gen', key: g, to: [i], s: 1 }); return; }
        const d = vote(g, st);
        d.to.forEach((i) => put(i, 'gen', [g], st.id)); trace.push({ kind: 'gen', key: g, to: d.to, s: d.s, next: d.next });
      });
      if (src.bank) {
        const groups = {};
        (BANKS[src.bank] || []).filter(srcMatch(src)).forEach((q) => { const key = q.id || q.q; if (bankSeen.has(key)) return; bankSeen.add(key); (groups[q.sub || q.tag || '_'] = groups[q.sub || q.tag || '_'] || []).push(q); });
        Object.keys(groups).forEach((sub) => {
          const key = `${src.bank}:${sub}`, qs = groups[sub], f = fixed(st, sub);
          if (f) {
            // หลายขั้น: แต่ละข้อไปขั้นที่เนื้อหาตรงที่สุดในรายการ ถ้าเทียบไม่ได้เลย (โจทย์ภาษาอังกฤษกับบทเรียนภาษาไทย) ไปขั้นสุดท้ายของรายการ ซึ่งสอนครบแล้ว
            // ข้อที่ตารางระบุว่าเกินเนื้อหาของบท (คีย์ '!') ไม่อยู่ในขั้นไหน
            const used = new Set(), keep = qs.filter((q) => !skip.some((w) => String(q.q).includes(w)));
            if (f.length === 1) { if (keep.length) { put(f[0], 'bank', keep, st.id); used.add(f[0]); } }
            else if (f.length) keep.forEach((q) => {
              const sent = routes.find((r) => r.re.test(q.q + ' ' + (q.c ? q.c[0] : '')));
              if (sent && sent.i >= 0) { put(sent.i, 'bank', [q], st.id); used.add(sent.i); return; }
              // ไปขั้นก่อนหน้าเฉพาะเมื่อเนื้อหาตรงกับขั้นนั้นชัดกว่าขั้นหลัง ๆ ทุกขั้น ไม่งั้นอยู่ขั้นสุดท้ายของรายการ: ถามช้าไปหนึ่งขั้นไม่เสียหาย แต่ถามก่อนสอนใช้ไม่ได้
              const t = qText(q), sc = f.map((i) => score(t, i)); let k = f.length - 1;
              for (let j = 0; j < f.length - 1; j++) { const later = Math.max(...sc.slice(j + 1)); if (sc[j] >= 0.2 && sc[j] >= later * 1.4) { k = j; break; } }
              put(f[k], 'bank', [q], st.id); used.add(f[k]);
            });
            trace.push({ kind: 'bank', key, to: [...used], s: 1, forced: true, n: qs.length }); return;
          }
          if (real.length < 2) { if (real.length) { const i = steps.indexOf(real[0]); put(i, 'bank', qs, st.id); trace.push({ kind: 'bank', key, to: [i], s: 1 }); } return; }
          // ไม่มีในตาราง: ทั้งกลุ่มไปขั้นที่ตรงที่สุด ยกเว้นข้อที่เนื้อของตัวเองตรงกับขั้นอื่นชัดเจน
          const g = rank(qs.map((q) => q.q + ' ' + (q.c ? q.c[0] : '')).join(' '), phrases(st.title))[0];
          const stay = [], move = {};
          qs.forEach((q) => { const r = rank(qText(q), null), own = r[0], here = g ? score(qText(q), g.i) : 0; if (g && own && own.i !== g.i && own.s >= 0.3 && own.s >= here * 1.6) (move[own.i] = move[own.i] || []).push(q); else stay.push(q); });
          if (stay.length) { const d = decide(stay.map((q) => q.q + ' ' + (q.c ? q.c[0] : '')).join(' '), st); d.to.forEach((i) => put(i, 'bank', stay, st.id)); trace.push({ kind: 'bank', key, to: d.to, s: d.s, next: d.next }); }
          Object.keys(move).forEach((i) => { put(+i, 'bank', move[i], st.id); trace.push({ kind: 'bank', key: key + '*', to: [+i], s: 0, n: move[i].length }); });
        });
      }
    }));
    steps.forEach((s, i) => { s.pool.shared = false; s.pool.only = limits[i] || {}; });

    /* โน้ตครูของขั้น: จากแผนการสอน */
    const looseAsk = [], looseMiss = [];
    if (plan) {
      (plan.ask || []).forEach((t) => { const b = best(t); if (b.i >= 0 && b.s >= MIN_NOTE) steps[b.i].note.ask.push(t); else looseAsk.push(t); });
      (plan.miss || []).forEach(([a, f]) => { const b = best(a + ' ' + f); if (b.i >= 0 && b.s >= MIN_NOTE) steps[b.i].note.miss.push([a, f]); else looseMiss.push([a, f]); });
    }

    /* ฝึกรวมท้ายบท: ชุดที่ไม่ได้อยู่ในขั้นไหน และชุดทบทวนรวมของบท (แต่ละชุดใช้โจทย์ของชุดนั้นตามที่บทเรียนกำหนดไว้) */
    const poolOfSets = (list) => { const gens = [], bank = [], seen = new Set(); list.forEach((st) => (st.source || []).forEach((src) => { if (src.gen) src.gen.forEach((g) => { if (GEN[g] && !gens.includes(g)) gens.push(g); }); if (src.bank) (BANKS[src.bank] || []).filter(srcMatch(src)).forEach((q) => { const k = q.id || q.q; if (!seen.has(k)) { seen.add(k); bank.push(q); } }); })); return { gens, bank, sets: list.map((st) => st.id) }; };
    const core = (t) => String(t || '').replace(/^Exercise\s*[\d–-]+\s*·\s*/, '').trim();
    const endSets = all.filter((st) => isReview(st) || fix[st.id] === 0 || (fix[st.id] === undefined && !placedSets.has(st.id) && !Object.keys(fix).some((k) => k.indexOf(st.id + ':') === 0)));
    const practice = endSets.map((st) => ({ id: st.id, title: core(st.title), review: isReview(st), pool: poolOfSets([st]) })).filter((x) => x.pool.gens.length || x.pool.bank.length);
    const blank = (extra) => Object.assign({ no: '', cards: [], asks: [], figs: [], text: '', ttok: new Set(), pool: { gens: [], bank: [], sets: [], shared: false }, note: { ask: [], miss: [] }, code: '' }, extra);
    if (practice.length) steps.push(blank({ kind: 'practice', no: String(real.length + 1), title: 'ฝึกรวมท้ายบท', practice }));
    /* ทบทวนตอนเปิดคาบ: โจทย์จากชุดฝึกของบทก่อนหน้า (แผนการสอนเกือบทุกบทเริ่มด้วยการถามทวน) · หน้าจอเป็นฝ่ายตัดสินว่าจะใช้หรือข้าม */
    const lessons = (c.units || []).filter((x) => x.lesson), at = lessons.indexOf(u), prev = at > 0 ? lessons[at - 1] : null;
    const prevPool = prev ? poolOfSets((prev.sets || []).filter((st) => !isReview(st))) : { gens: [], bank: [], sets: [] };
    steps.unshift(blank({ kind: 'review', intro: true, title: 'ทบทวนก่อนเริ่ม', prev: prev ? strip(prev.title) : '', review: prevPool }));

    /* เวลาของแต่ละขั้น */
    const T = plan ? plan.t : steps.length * 12, ps = plan ? plan.steps || [] : [];
    const kindMin = (re) => ps.filter(([, k]) => re.test(k)).reduce((n, [m]) => n + (+m || 0), 0);
    const review = kindMin(/ทบทวน|เปิด|อุ่น|นำเข้า/), wrap = kindMin(/สรุป|สั่งงาน|ปิด/);
    const lesson = steps.filter((s) => s.kind !== 'review');
    const mid = Math.max(lesson.length * 4, T - review - wrap);
    const w = lesson.map((s) => (s.kind === 'practice' ? 2 + s.practice.length * 4 : (s.intro ? 1 : 2) + s.cards.length * 1.2 + s.asks.length * 1.5 + (s.pool.gens.length || s.pool.bank.length ? 4 : 0)));
    const W = w.reduce((a, b) => a + b, 0) || 1;
    lesson.forEach((s, i) => { s.mins = Math.max(2, Math.round((mid * w[i]) / W)); });
    // ทบทวนเปิดคาบคือโจทย์ 3 ข้อ และปิดคาบคือสรุปกับสั่งงาน คาบละไม่เกิน 5 นาทีต่ออย่าง แม้แผนของทั้งบทจะให้เวลาสองช่วงนี้มากกว่านั้น
    // (แผนยาว 165 นาทีที่ให้ทบทวน 10 สรุป 15 เคยถูกหักทุกคาบ คาบ 50 นาทีจึงเหลือเวลาสอนขั้นเดียว บทเดียวกลายเป็น 7 คาบ)
    steps[0].mins = Math.max(3, Math.min(5, review || 5));
    /** คาบยาว mins นาที เริ่มที่ขั้น from → สอนถึงขั้นไหน (ลำดับใน steps) */
    const stopAt = (mins, from) => { const budget = Math.max(5, mins - steps[0].mins - Math.max(3, Math.min(5, wrap || 5))); let used = 0, i = Math.max(0, from || 0), to = i; for (; i < steps.length; i++) { if (i > (from || 0) && used + steps[i].mins > budget) break; used += steps[i].mins; to = i; } return to; };
    return { steps, total: T, review, wrap, stopAt, looseAsk, looseMiss, sets: all, reviewSets: all.filter(isReview), trace };
  }

  const api = { build, splitTop, cardsOf, lead, cutAt, cutHTML, plain, tokens, strip, figsOf, pairFig, autoFig, isReview, TEXT_MAX, NOTE_WORDS };
  if (typeof window !== 'undefined') window.CN_TEACH_MODEL = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
