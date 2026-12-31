/* =========================================================
   teachfiles.js — ของครูที่เก็บ แก้ และพิมพ์ได้ (10 ธ.ค. 2569)
   ที่มา: รายงาน "ครูดนตรียอมจ่ายเงินซื้ออะไร" ครูจ่ายเพื่อไฟล์ที่เก็บและแก้เป็นของตัวเองได้
   ข้อสอบพร้อมเฉลยและเกณฑ์ และหลักฐานว่านักเรียนได้อะไรจากคาบ
   ของในไฟล์นี้
     1) ตัวสร้างไฟล์ Word (.docx) ในเบราว์เซอร์ ไม่ใช้ไลบรารีภายนอก
        ใบงานพร้อมเฉลย · แผนการสอน · ข้อสอบจำลอง · สรุปผลทั้งห้อง
     2) ข้อสอบจำลองฉบับพิมพ์  #/admin/exams → #/admin/paper/<คอร์ส>/<ชุด>
        ทั้งฉบับ + กระดาษคำตอบ + เฉลย + คะแนนรายส่วน + ตารางเทียบผล · ตัวอย่างสาธารณะ #/paper-demo/<คอร์ส>
     3) สรุปผลทั้งห้องหลังฉายโจทย์  #/admin/classlog (ตัวอย่างสาธารณะ #/class-summary)
        ผลรายข้อ รายหัวข้อ และรายคน เก็บในเครื่องนี้ พิมพ์ คัดลอก หรือโหลดเป็น Word ได้
   จุดเสียบ: CN_HOOKS.sheetRendered (pageSheet ใน app.js) · CN_HOOKS.liveResult (js/live.js)
            ครอบ CN_HOOKS.classRendered และ CN_OVERRIDE.admin / CN_OVERRIDE.plan
   ต้องโหลดหลัง js/teachkit.js · เอาไฟล์นี้ออกเมื่อไร ปุ่มและหน้าพวกนี้หายไป ส่วนอื่นทำงานเหมือนเดิม
   ========================================================= */
(() => {
  const PAGES = (window.CN_PAGES = window.CN_PAGES || {});
  const HOOKS = (window.CN_HOOKS = window.CN_HOOKS || {});
  const OV = (window.CN_OVERRIDE = window.CN_OVERRIDE || {});
  const C = () => window.CN, S = () => window.Store;
  const esc = (s) => C().esc(s);
  const get = (k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const courses = () => COURSES.filter((c) => !c.comingSoon);
  const canPrint = (st) => { try { return C().printable ? C().printable(st) : true; } catch (e) { return true; } };
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const sum = (a) => (a || []).reduce((x, y) => x + y, 0);
  const LET = 'กขคงจฉ';
  const SITE = 'kaewtahongsa-jpg.github.io/clarinerd';
  const RIGHTS = `© ${(() => { const y = new Date().getFullYear() + 543; return y > 2569 ? '2569–' + y : '2569'; })()} Kaewta Hongsa (ครูดรีม) · ใช้สอนนักเรียนของตัวเองได้ ห้ามขายต่อหรือเผยแพร่ซ้ำ`; // ตรงกับหน้าข้อตกลงการใช้งาน
  const thDate = (d, long) => new Date(d).toLocaleDateString('th-TH', { day: 'numeric', month: long ? 'long' : 'short', year: 'numeric' });
  const thTime = (d) => new Date(d).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
  const firstWhy = (q) => (q.why != null ? q.why : String((q.ex && q.ex.th) || q.e || '').split('\n')[0]);
  const filesOn = () => (window.CLARINERD_CONFIG || {}).teacherFiles !== false; // ปิดปุ่มดาวน์โหลดทั้งหมดได้ด้วย teacherFiles: false ใน js/config.js

  /* =========================================================
     1) ZIP แบบไม่บีบอัด (ไฟล์ .docx คือ ZIP ของ XML และรูป)
     ========================================================= */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = (u) => { let c = 0xffffffff; for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const utf8 = (s) => new TextEncoder().encode(s);
  function zip(files, type) { // files: [[ชื่อ, ข้อความหรือ Uint8Array]]
    const parts = [], cd = [], d = new Date();
    const time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    let off = 0;
    files.forEach(([name, data]) => {
      const body = typeof data === 'string' ? utf8(data) : data, nm = utf8(name), crc = crc32(body);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, time, true); h.setUint16(12, date, true);
      h.setUint32(14, crc, true); h.setUint32(18, body.length, true); h.setUint32(22, body.length, true); h.setUint16(26, nm.length, true); h.setUint16(28, 0, true);
      parts.push(new Uint8Array(h.buffer), nm, body);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, time, true); c.setUint16(14, date, true);
      c.setUint32(16, crc, true); c.setUint32(20, body.length, true); c.setUint32(24, body.length, true); c.setUint16(28, nm.length, true); c.setUint32(42, off, true);
      cd.push(new Uint8Array(c.buffer), nm);
      off += 30 + nm.length + body.length;
    });
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cd.reduce((n, x) => n + x.length, 0), true); e.setUint32(16, off, true);
    return new Blob([...parts, ...cd, new Uint8Array(e.buffer)], { type });
  }

  /* =========================================================
     2) ชิ้นส่วนของไฟล์ Word (WordprocessingML)
     ลำดับของแท็กใน w:pPr w:rPr w:tblPr w:tcPr ต้องตรงตามมาตรฐาน ไม่งั้น Word แจ้งว่าไฟล์เสีย
     ========================================================= */
  const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  const XHEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  const W_NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const DOC_NS = `${W_NS} xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"`;
  // ฟอนต์ตั้งต้น Tahoma 11 มีทั้งใน Windows และ Mac ขนาดตัวอักษรจึงไม่เพี้ยนเมื่อเปิดต่างเครื่อง · เปลี่ยนได้ที่ docFont ใน js/config.js เช่น ['TH Sarabun New', 16]
  const docFont = () => { const f = (window.CLARINERD_CONFIG || {}).docFont; return Array.isArray(f) && f[0] ? { name: String(f[0]), size: +f[1] || 11 } : { name: 'Tahoma', size: 11 }; };
  // ♭ ♯ ♮ และสัญลักษณ์ดนตรี: Tahoma ไม่มีตัวพวกนี้ ถ้าไม่ระบุฟอนต์ Word จะหยิบฟอนต์สำรองที่ตัวกว้างเกิน จึงระบุฟอนต์สัญลักษณ์ของเครื่องที่สร้างไฟล์ (ครูมักเปิดไฟล์บนเครื่องเดียวกัน)
  // ลองเทียบบน Mac แล้ว (10 ธ.ค. 2569): Arial Unicode MS ได้ตัวแคบพอดีคำ · Segoe UI Symbol ไม่มีใน Mac จึงได้ตัวสำรองที่กว้างและมีช่องว่าง
  const symFont = () => { const ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1); return (window.CLARINERD_CONFIG || {}).docSymbolFont || (ios ? 'Apple Symbols' : /Macintosh/.test(ua) ? 'Arial Unicode MS' : 'Segoe UI Symbol'); };
  const SYM = /([♩-♯\u{1D100}-\u{1D1FF}]+)/u;
  const xe = (s) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f￾￿]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  function rpr(o) { // o.sz หน่วยพอยต์
    const x = (o.font ? `<w:rFonts w:ascii="${xe(o.font)}" w:hAnsi="${xe(o.font)}" w:eastAsia="${xe(o.font)}" w:cs="${xe(o.font)}"/>` : '') + (o.b ? '<w:b/><w:bCs/>' : o.b === false ? '<w:b w:val="0"/><w:bCs w:val="0"/>' : '') + (o.i ? '<w:i/><w:iCs/>' : '')
      + (o.color ? `<w:color w:val="${o.color}"/>` : '') + (o.sz ? `<w:sz w:val="${Math.round(o.sz * 2)}"/><w:szCs w:val="${Math.round(o.sz * 2)}"/>` : '');
    return x ? `<w:rPr>${x}</w:rPr>` : '';
  }
  function wr(t, o = {}) { // ข้อความ → w:r · \n = ขึ้นบรรทัด · \t = แท็บ · t เป็น {t, b, i, sz, color} หรือ {xml} ก็ได้
    if (t == null || t === '') return '';
    if (typeof t === 'object') return t.xml ? t.xml : wr(t.t, { ...o, ...t });
    const pr = rpr(o), ps = rpr({ ...o, font: symFont() });
    return String(t).split(/(\n|\t)/).map((seg) => (seg === '\n' ? `<w:r>${pr}<w:br/></w:r>` : seg === '\t' ? `<w:r>${pr}<w:tab/></w:r>`
      : seg.split(SYM).map((s, k) => (s ? `<w:r>${k % 2 ? ps : pr}<w:t xml:space="preserve">${xe(s)}</w:t></w:r>` : '')).join(''))).join('');
  }
  function wp(runs, o = {}) {
    const sp = o.before != null || o.after != null || o.line != null;
    const pp = (o.style ? `<w:pStyle w:val="${o.style}"/>` : '') + (o.keepNext ? '<w:keepNext/>' : '') + (o.keepLines ? '<w:keepLines/>' : '') + (o.pageBreak ? '<w:pageBreakBefore/>' : '')
      + (o.num ? `<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${o.num}"/></w:numPr>` : '')
      + (o.rule ? `<w:pBdr><w:${o.rule} w:val="single" w:sz="6" w:space="4" w:color="${o.ruleColor || '999999'}"/></w:pBdr>` : '')
      + (o.shade ? `<w:shd w:val="clear" w:color="auto" w:fill="${o.shade}"/>` : '')
      + (o.tabs ? `<w:tabs>${o.tabs.map((t) => `<w:tab w:val="${t[1] || 'left'}" w:pos="${t[0]}"/>`).join('')}</w:tabs>` : '')
      + (sp ? `<w:spacing${o.before != null ? ` w:before="${o.before}"` : ''}${o.after != null ? ` w:after="${o.after}"` : ''}${o.line != null ? ` w:line="${o.line}" w:lineRule="auto"` : ''}/>` : '')
      + (o.left != null || o.hang != null ? `<w:ind w:left="${o.left || 0}"${o.hang ? ` w:hanging="${o.hang}"` : ''}/>` : '')
      + (o.align ? `<w:jc w:val="${o.align}"/>` : '')
      + (o.mark ? `<w:rPr><w:sz w:val="${o.mark * 2}"/><w:szCs w:val="${o.mark * 2}"/></w:rPr>` : '');
    return `<w:p>${pp ? `<w:pPr>${pp}</w:pPr>` : ''}${[].concat(runs).map((x) => wr(x, o.run)).join('')}</w:p>`;
  }
  /** ตาราง · rows = [[เซลล์]] เซลล์เป็นข้อความ หรือ {t, b, align, shade, span, v, sz, color, ps:[xml ของย่อหน้า]} · o = {widths:[twips], borders:'all'|'none'|'bottom'|'rows', header, pad, padV} */
  function wt(rows, o) {
    const cols = o.widths, line = (k, n) => `<w:${k} w:val="single" w:sz="${n || 4}" w:space="0" w:color="${o.lineColor || '999999'}"/>`, nil = (k) => `<w:${k} w:val="nil"/>`;
    const E = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'];
    const bd = o.borders === 'none' ? E.map(nil).join('') : o.borders === 'bottom' ? nil('top') + nil('left') + `<w:bottom w:val="single" w:sz="12" w:space="0" w:color="111111"/>` + nil('right') + nil('insideH') + nil('insideV')
      : o.borders === 'rows' ? line('top') + nil('left') + line('bottom') + nil('right') + line('insideH') + nil('insideV') : E.map((k) => line(k)).join('');
    const pv = o.padV == null ? 40 : o.padV, ph = o.pad == null ? 90 : o.pad;
    const cell = (c, i, head, row) => {
      if (c == null || typeof c !== 'object' || Array.isArray(c)) c = { t: c == null ? '' : c };
      const span = c.span || 1, w = cols.slice(row.at, row.at + span).reduce((a, b) => a + b, 0); row.at += span;
      const ps = c.ps && c.ps.length ? c.ps : [wp(c.t, { align: c.align, after: 0, run: { b: c.b || head || undefined, sz: c.sz, color: c.color } })];
      return `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${span > 1 ? `<w:gridSpan w:val="${span}"/>` : ''}${c.shade || head ? `<w:shd w:val="clear" w:color="auto" w:fill="${c.shade || 'EFEFEF'}"/>` : ''}${c.v ? `<w:vAlign w:val="${c.v}"/>` : ''}</w:tcPr>${ps.join('')}</w:tc>`;
    };
    return `<w:tbl><w:tblPr><w:tblW w:w="${sum(cols)}" w:type="dxa"/>${o.indent ? `<w:tblInd w:w="${o.indent}" w:type="dxa"/>` : ''}<w:tblBorders>${bd}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="${pv}" w:type="dxa"/><w:left w:w="${ph}" w:type="dxa"/><w:bottom w:w="${pv}" w:type="dxa"/><w:right w:w="${ph}" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${cols.map((w) => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>`
      + rows.map((r, ri) => { const head = !!o.header && ri === 0, st = { at: 0 }; return `<w:tr><w:trPr><w:cantSplit/>${head ? '<w:tblHeader/>' : ''}</w:trPr>${r.map((c, i) => cell(c, i, head, st)).join('')}</w:tr>`; }).join('') + '</w:tbl>';
  }
  /** เอกสารหนึ่งฉบับ: เก็บย่อหน้า รูป และรายการเลขข้อ แล้วประกอบเป็นไฟล์ .docx */
  function Doc(meta = {}) {
    const F = docFont(), b = F.size;
    const sz = { base: b, big: Math.round(b * 1.45), mid: Math.round(b * 1.2), small: Math.max(8, Math.round(b * 0.82)) };
    const body = [], media = [];
    let lists = 1; // numId 1 = จุดนำ · 2 ขึ้นไป = เลขข้อที่เริ่มนับ 1 ใหม่ทุกรายการ
    const D = {
      sz, TW: 9638, IND: 510, // TW = ความกว้างพื้นที่พิมพ์ของ A4 ขอบ 2 ซม. (หน่วย twip = 1/20 พอยต์)
      add(...x) { body.push(...x); return D; },
      p(runs, o) { body.push(wp(runs, o)); return D; },
      table(rows, o) { body.push(wt(rows, o), wp('', { after: 0, mark: 2 })); return D; }, // ย่อหน้าเล็กคั่น ไม่ให้ตารางสองอันติดกันเป็นอันเดียว
      list() { return ++lists; },
      lines(n) { body.push(wt(Array.from({ length: n }, () => ['']), { widths: [D.TW], borders: 'rows', pad: 0, padV: 130 }), wp('', { after: 0, mark: 2 })); return D; }, // เส้นให้เขียนด้วยมือ
      bullets(items, o = {}) { items.forEach((t) => body.push(wp(t, { num: 1, after: 40, ...o }))); return D; },
      image(png, w, h, alt) { // png = Uint8Array · w h = ขนาดที่แสดง หน่วยพิกเซล 96 dpi
        media.push(png); const id = media.length, cx = Math.round(w * 9525), cy = Math.round(h * 9525);
        return { xml: `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${id}" name="Picture ${id}" descr="${xe(alt || '')}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${id}" name="image${id}.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId${100 + id}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>` };
      },
      blob() { return zip(D.files(), DOCX_MIME); },
      files() { // ชิ้นส่วนทั้งหมดของไฟล์ [[ชื่อ, เนื้อหา]] (ตัวตรวจใน _qa ใช้ดูว่า XML ถูกรูปแบบ)
        const f = xe(F.name), now = new Date().toISOString().replace(/\.\d+Z$/, 'Z'), REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
        const hs = (id, name, lvl, size, before) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="${before}" w:after="100"/><w:outlineLvl w:val="${lvl}"/></w:pPr><w:rPr><w:b/><w:bCs/><w:sz w:val="${size * 2}"/><w:szCs w:val="${size * 2}"/></w:rPr></w:style>`;
        const foot = meta.foot == null ? `Clarinerd · ${SITE} · ${RIGHTS}` : meta.foot, fr = `<w:rPr><w:color w:val="555555"/><w:sz w:val="${sz.small * 2 - 2}"/><w:szCs w:val="${sz.small * 2 - 2}"/></w:rPr>`;
        return [
          ['[Content_Types].xml', `${XHEAD}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>`],
          ['_rels/.rels', `${XHEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="${REL}/extended-properties" Target="docProps/app.xml"/></Relationships>`],
          ['docProps/core.xml', `${XHEAD}<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${xe(meta.title || 'Clarinerd')}</dc:title><dc:creator>Clarinerd</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${now}</dcterms:modified></cp:coreProperties>`],
          ['docProps/app.xml', `${XHEAD}<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Clarinerd</Application></Properties>`],
          ['word/document.xml', `${XHEAD}<w:document ${DOC_NS}><w:body>${body.join('')}<w:sectPr><w:footerReference w:type="default" r:id="rId4"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`],
          ['word/_rels/document.xml.rels', `${XHEAD}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/styles" Target="styles.xml"/><Relationship Id="rId2" Type="${REL}/numbering" Target="numbering.xml"/><Relationship Id="rId3" Type="${REL}/settings" Target="settings.xml"/><Relationship Id="rId4" Type="${REL}/footer" Target="footer1.xml"/>${media.map((_, i) => `<Relationship Id="rId${101 + i}" Type="${REL}/image" Target="media/image${i + 1}.png"/>`).join('')}</Relationships>`],
          ['word/styles.xml', `${XHEAD}<w:styles ${W_NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${f}" w:hAnsi="${f}" w:eastAsia="${f}" w:cs="${f}"/><w:sz w:val="${b * 2}"/><w:szCs w:val="${b * 2}"/><w:lang w:val="en-US" w:eastAsia="en-US" w:bidi="th-TH"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>${hs('Heading1', 'heading 1', 0, sz.big, 0)}${hs('Heading2', 'heading 2', 1, sz.mid, 220)}<w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/><w:semiHidden/><w:unhideWhenUsed/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style><w:style w:type="numbering" w:default="1" w:styleId="NoList"><w:name w:val="No List"/><w:uiPriority w:val="99"/><w:semiHidden/><w:unhideWhenUsed/></w:style></w:styles>`],
          ['word/numbering.xml', `${XHEAD}<w:numbering ${W_NS}><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="decimal"/><w:lvlText w:val="%1."/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="${D.IND}" w:hanging="${D.IND}"/></w:pPr><w:rPr><w:b/><w:bCs/></w:rPr></w:lvl></w:abstractNum><w:abstractNum w:abstractNumId="1"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="340" w:hanging="255"/></w:pPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="1"/></w:num>${Array.from({ length: lists - 1 }, (_, i) => `<w:num w:numId="${i + 2}"><w:abstractNumId w:val="0"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride></w:num>`).join('')}</w:numbering>`],
          ['word/settings.xml', `${XHEAD}<w:settings ${W_NS}><w:zoom w:percent="100"/><w:defaultTabStop w:val="720"/><w:characterSpacingControl w:val="doNotCompress"/><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat><w:themeFontLang w:val="en-US" w:bidi="th-TH"/></w:settings>`],
          ['word/footer1.xml', `${XHEAD}<w:ftr ${W_NS}><w:p><w:pPr><w:pBdr><w:top w:val="single" w:sz="4" w:space="4" w:color="BBBBBB"/></w:pBdr><w:tabs><w:tab w:val="right" w:pos="${D.TW}"/></w:tabs><w:spacing w:after="0"/></w:pPr><w:r>${fr}<w:t xml:space="preserve">${xe(foot)}</w:t></w:r><w:r>${fr}<w:tab/></w:r><w:r>${fr}<w:t xml:space="preserve">หน้า </w:t></w:r><w:r>${fr}<w:fldChar w:fldCharType="begin"/></w:r><w:r>${fr}<w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r>${fr}<w:fldChar w:fldCharType="separate"/></w:r><w:r>${fr}<w:t>1</w:t></w:r><w:r>${fr}<w:fldChar w:fldCharType="end"/></w:r></w:p></w:ftr>`],
          ...media.map((png, i) => [`word/media/image${i + 1}.png`, png]),
        ];
      },
    };
    return D;
  }

  /* ---------- ภาพโน้ต: วาดนอกจอด้วยตัววาดเดิม (Music.renderStaff) แล้วแปลงเป็น PNG ---------- */
  let RBOX = null;
  const rbox = () => { if (!RBOX || !RBOX.isConnected) { RBOX = document.createElement('div'); RBOX.className = 'tf-render'; RBOX.setAttribute('aria-hidden', 'true'); document.body.appendChild(RBOX); } return RBOX; };
  function svgPng(svg, w, h) {
    return new Promise((res, rej) => {
      const im = new Image();
      im.onload = () => {
        try {
          const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
          const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(im, 0, 0, w, h);
          // toDataURL ทำงานทันที ส่วน toBlob ถูกหน่วงมากเมื่อแท็บไม่ได้อยู่หน้าจอ (ครูสลับแท็บระหว่างรอไฟล์)
          const bin = atob(cv.toDataURL('image/png').split(',')[1]), u = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
          res(u);
        } catch (e) { rej(e); }
      };
      im.onerror = () => rej(new Error('svg'));
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
    });
  }
  /** กรอบของภาพโน้ตเมื่อตัดที่ว่างบน ล่าง และขวาออก (ตัววาดโน้ตเผื่อที่ไว้ให้โน้ตที่อยู่สูงหรือต่ำมาก) หน่วยเดียวกับ viewBox */
  function cropBox(svg) {
    const vb = svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.viewBox.baseVal : { x: 0, y: 0, width: (+svg.getAttribute('width') || 300) / 1.5, height: (+svg.getAttribute('height') || 190) / 1.5 };
    let x = vb.x, y = vb.y, w = vb.width, h = vb.height;
    try { const bb = svg.getBBox(), m = 5; if (bb && bb.width > 20 && bb.height > 20) { const y0 = Math.max(vb.y, bb.y - m), y1 = Math.min(vb.y + vb.height, bb.y + bb.height + m), x1 = Math.min(vb.x + vb.width, bb.x + bb.width + m); y = y0; h = y1 - y0; w = x1 - x; } } catch (e) {}
    return { x, y, w, h };
  }
  /** ภาพโน้ตบนหน้าข้อสอบ: ย่อให้บรรทัดห้าเส้นสูงราว 1 ซม. และตัดที่ว่าง ข้อสอบ 75 ข้อจึงใช้กระดาษน้อยลงราวครึ่งหนึ่ง และท่อนยาวไม่ถูกตัดตอนพิมพ์ */
  function fitStaffs(root, K) {
    root.querySelectorAll('.staff-hint').forEach((x) => x.remove());
    root.querySelectorAll('.staff svg').forEach((svg) => {
      const { x, y, w, h } = cropBox(svg); if (!(w > 0 && h > 0)) return;
      svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`); svg.setAttribute('width', Math.round(w * K)); svg.setAttribute('height', Math.round(h * K));
      svg.style.width = Math.round(w * K) + 'px'; svg.style.height = 'auto'; svg.style.maxWidth = '100%'; svg.style.flexShrink = '1';
      const box = svg.closest('.staff'); if (box) { box.style.justifyContent = 'flex-start'; box.style.overflow = 'visible'; }
    });
  }
  /** ภาพโน้ตหนึ่งบรรทัด → { png, w, h } ขนาดเป็นพิกเซลที่จะแสดงในเอกสาร ตัดขอบว่างบนล่างออกเพื่อประหยัดกระดาษ */
  async function staffPng(n, maxPx, K = 0.92) { // K: 1 หน่วยของภาพ = กี่พิกเซล · 0.92 = บรรทัดห้าเส้นสูงราว 1 ซม. อ่านง่ายเมื่อพิมพ์
    const el = document.createElement('div'); rbox().appendChild(el);
    try {
      Music.renderStaff(el, n);
      const svg = el.querySelector('svg'); if (!svg) return null;
      const { x, y, w, h } = cropBox(svg);
      let pw = w * K, ph = h * K;
      if (pw > maxPx) { ph *= maxPx / pw; pw = maxPx; }
      const sc = Math.min(3, 2200 / pw), cw = Math.round(pw * sc), ch = Math.round(ph * sc);
      const c = svg.cloneNode(true); c.removeAttribute('style'); c.setAttribute('viewBox', `${x} ${y} ${w} ${h}`); c.setAttribute('width', cw); c.setAttribute('height', ch);
      return { png: await svgPng(c, cw, ch), w: Math.round(pw), h: Math.round(ph) };
    } catch (e) { return null; } finally { const hint = el.nextElementSibling; if (hint && hint.classList.contains('staff-hint')) hint.remove(); el.remove(); } // ตัววาดโน้ตเติมคำบอก "เลื่อนดูโน้ตต่อ" ให้ท่อนยาว ไม่ใช้ในเอกสาร
  }

  /* ---------- ชิ้นส่วนที่ใช้ซ้ำในเอกสาร ---------- */
  function headTable(D, o) { // หัวกระดาษ: ซ้าย = ชื่อเอกสาร · ขวา = ช่องให้กรอก
    const L = [o.small ? wp(o.small, { after: 0, run: { sz: D.sz.small, color: '444444' } }) : '', wp(o.big, { after: 0, run: { b: true, sz: D.sz.big } }), o.sub ? wp(o.sub, { after: 0, run: { color: '444444' } }) : ''].filter(Boolean);
    const R = (o.right || []).map((t) => wp(t, { align: 'right', after: 0, run: { sz: D.sz.small + 1 } }));
    D.table([[{ ps: L, v: 'bottom' }, { ps: R.length ? R : [wp('')], v: 'bottom' }]], { widths: [5700, 3938], borders: 'bottom', pad: 0, padV: 70 });
    D.p('', { after: 60, mark: 4 });
  }
  const vlen = (s) => String(s).replace(/[ัิ-ฺ็-๎]/g, '').length; // ความยาวที่ตาเห็น (สระบนล่างและวรรณยุกต์ไม่กินที่)
  async function notationParas(D, n) {
    const max = Math.floor((D.TW - D.IND) / 15) - 4, pic = (im) => (im ? D.image(im.png, im.w, im.h, 'ภาพโน้ต') : { t: '[ภาพโน้ต]', color: '999999' });
    if (!n.multi) return [wp(pic(await staffPng(n, max)), { left: D.IND, keepNext: true, after: 60 })];
    // หลายบรรทัดในข้อเดียว (เช่น A B C): ตารางไม่มีเส้น ป้ายอยู่ซ้าย กึ่งกลางความสูงของภาพ
    const lw = Math.min(1700, Math.max(520, ...n.multi.map((it) => vlen(it.label || '') * 150 + 220))), rows = [];
    for (const it of n.multi) rows.push([{ v: 'center', ps: [wp(it.label || '', { keepNext: true, after: 0, run: { b: true } })] }, { v: 'center', ps: [wp(pic(await staffPng(it.n, max - Math.ceil(lw / 15) - 8)), { keepNext: true, after: 0 })] }]);
    return [wt(rows, { widths: [lw, D.TW - D.IND - lw], borders: 'none', indent: D.IND, pad: 40, padV: 30 }), wp('', { keepNext: true, after: 0, mark: 2 })];
  }
  async function addQuestion(D, q, num) {
    D.p(q.q, { num, keepNext: true, keepLines: true, after: 60, run: { b: true } });
    if (q.notation) D.add(...(await notationParas(D, q.notation)));
    const mx = Math.max(...q.choices.map(vlen)), per = mx <= 12 ? 4 : mx <= 30 ? 2 : 1, W = D.TW - D.IND;
    for (let i = 0; i < q.choices.length; i += per) {
      const runs = [], last = i + per >= q.choices.length;
      q.choices.slice(i, i + per).forEach((ch, k) => { if (k) runs.push('\t'); runs.push({ t: `${LET[i + k]}.`, b: true }, ' ' + ch); });
      D.p(runs, { left: D.IND, keepLines: true, keepNext: !last, after: last ? 200 : 20, tabs: per > 1 ? Array.from({ length: per - 1 }, (_, k) => [D.IND + Math.round((W / per) * (k + 1))]) : null });
    }
  }
  function addWhyList(D, qs) {
    const num = D.list();
    qs.forEach((q) => { const why = firstWhy(q); D.p([{ t: `${LET[q.answer]}. ${q.choices[q.answer]}`, b: true }, why ? { t: '\n' + why, color: '444444', sz: D.sz.small + 1 } : ''], { num, keepLines: true, after: 100 }); });
  }

  /* ---------- ใบงานพร้อมเฉลย ---------- */
  async function sheetDoc(Sh) {
    const D = Doc({ title: `${Sh.title} ${Sh.sub || ''}`.trim() }), n = Sh.qs.length;
    headTable(D, { small: 'ใบงาน', big: Sh.title, sub: Sh.sub || '', right: ['ชื่อ ______________________________', 'วันที่ ____________________', `คะแนน ________ / ${n}`] });
    const num = D.list();
    for (const q of Sh.qs) await addQuestion(D, q, num);
    if (Sh.key !== false) {
      D.p(`เฉลย · ${Sh.title}`, { style: 'Heading1', pageBreak: true });
      D.p([Sh.sub ? Sh.sub + ' · ' : '', 'สร้างเมื่อ ' + thDate(Date.now(), true)], { after: 160, run: { sz: D.sz.small, color: '444444' } });
      addWhyList(D, Sh.qs);
    }
    return D;
  }

  /* ---------- แผนการสอน ---------- */
  function planDoc(cid, uid) {
    const X = C(), c = X.courseById(cid), u = c && c.units.find((x) => x.id === uid), p = X.planOf(cid, uid);
    if (!c || !u || !p) throw new Error('plan');
    const D = Doc({ title: `แผนการสอน ${u.title}` }), ses = X.sessionsOf(p), H = (t) => D.p(t, { style: 'Heading2' });
    headTable(D, { small: `แผนการสอน · ${c.short || c.title} · บทที่ ${c.units.indexOf(u) + 1}`, big: u.title, right: [`เวลา ${p.t} นาที${ses > 1 ? ` (${ses} คาบ)` : ''}`, 'วันที่สอน ____________________', 'ห้อง / กลุ่ม ____________________'] });
    D.p([{ t: 'ผู้เรียน ', b: true }, p.who]);
    H('จุดประสงค์ เมื่อจบคาบนักเรียนจะ'); const g = D.list(); p.goals.forEach((t) => D.p(t, { num: g, after: 40 }));
    H('สื่อและอุปกรณ์'); D.bullets(p.prep);
    H('ขั้นตอนการสอน'); D.table([['นาที', 'ช่วง', 'กิจกรรม'], ...p.steps.map(([m, k, t]) => [{ t: String(m), align: 'center' }, { t: k, b: true }, t])], { widths: [800, 1900, 6938], header: true });
    H('คำถามที่ใช้ถามในคาบ'); D.bullets(p.ask);
    H('จุดที่นักเรียนมักเข้าใจผิด'); D.table([['ที่พบบ่อย', 'วิธีแก้'], ...p.miss.map(([a, b]) => [a, b])], { widths: [4000, 5638], header: true });
    H('ปรับตามผู้เรียน'); D.bullets([[{ t: 'ยังไม่ทัน ', b: true }, p.ext[0]], [{ t: 'ไปได้เร็ว ', b: true }, p.ext[1]]]);
    H('การบ้าน'); D.p(p.hw);
    H('เกณฑ์ผ่าน'); D.p(p.pass);
    if ((u.sets || []).length) { H('ชุดฝึกของบทนี้ในเว็บ'); D.bullets(u.sets.map((s) => s.title)); }
    H('บันทึกหลังสอน'); D.lines(4);
    return D;
  }

  /* =========================================================
     3) ข้อสอบจำลองฉบับพิมพ์
     ========================================================= */
  const CODE_CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const newCode = () => Array.from({ length: 4 }, () => CODE_CH[Math.floor(Math.random() * CODE_CH.length)]).join('');
  const PKEY = 'cn_tk_paper'; // ฉบับล่าสุดที่สุ่มไว้ เปิดอีกครั้งได้ฉบับเดิมและเฉลยเดิม จนกว่าจะกดสุ่มฉบับใหม่
  const NOT_REAL = 'ข้อสอบชุดนี้ Clarinerd แต่งขึ้นตามหัวข้อในหลักสูตร ไม่ใช่ข้อสอบจริง และไม่ได้รับรองโดยหน่วยงานจัดสอบ';
  const examSets = (c) => c.units.flatMap((u) => u.sets.filter((st) => st.exam && canPrint(st)).map((st) => ({ u, st })));
  const partOf = (u, t) => (u.part && !t.includes(u.part) ? u.part + ' · ' : '');
  const paperName = (u, st) => { const t = st.title.replace(/\s*\([^)]*\)\s*$/, '').replace(/\s*·?\s*\d+\s*ข้อ(\s*\d+\s*คะแนน)?/, '').trim() || st.title; return partOf(u, t) + t; };
  const slim = (q) => ({ q: q.q, tag: q.tag || '', part: q.part == null ? '' : q.part, notation: q.notation || null, choices: q.choices, answer: q.answer, why: firstWhy(q) });
  function sections(qs) { const out = []; qs.forEach((q) => { const k = q.part == null ? '' : String(q.part); if (!out.length || out[out.length - 1].key !== k) out.push({ key: k, from: out.reduce((n, s) => n + s.qs.length, 0), qs: [] }); out[out.length - 1].qs.push(q); }); return out; }
  const secName = (k) => { if (!k) return ''; const m = /^(\d+)\s+(.+)$/.exec(k); return m ? `ส่วนที่ ${m[1]} · ${m[2]}` : /^\d+$/.test(k) ? `ตอนที่ ${k}` : k; };
  /** ตารางเทียบผล: ABRSM ใช้สัดส่วนของข้อสอบจริง (เต็ม 75 ผ่าน 50 · Merit 60 · Distinction 65) คอร์สอื่นใช้เกณฑ์ฝึกของเว็บ (80%) */
  function bands(cid, n) {
    if (/^abrsm/.test(cid)) {
      const f = (m) => Math.ceil((m * n) / 75);
      return { rows: [['Distinction', f(65), n], ['Merit', f(60), f(65) - 1], ['Pass (ผ่าน)', f(50), f(60) - 1], ['ยังไม่ผ่าน', 0, f(50) - 1]].filter((r) => r[1] <= r[2]),
        note: n === 75 ? 'เกณฑ์เดียวกับข้อสอบ ABRSM Music Theory: เต็ม 75 ผ่านที่ 50 · Merit 60 · Distinction 65' : `เทียบสัดส่วนจากข้อสอบ ABRSM Music Theory (เต็ม 75 ผ่านที่ 50 · Merit 60 · Distinction 65) มาเป็นคะแนนเต็ม ${n}` };
    }
    const a = Math.ceil(n * 0.8), b = Math.ceil(n * 0.5);
    return { rows: [['ผ่านเกณฑ์', a, n], ['ควรฝึกเพิ่ม', b, a - 1], ['ควรทบทวนบทเรียนก่อน', 0, b - 1]].filter((r) => r[1] <= r[2]), note: 'เกณฑ์ฝึกของ Clarinerd (80% ขึ้นไปถือว่าผ่าน) ไม่ใช่เกณฑ์ของหน่วยงานจัดสอบ ครูปรับได้ตามห้องเรียน' };
  }
  const range = (a, b) => (a === b ? String(a) : `${a}–${b}`);
  const pMeta = (P) => `${P.qs.length} ข้อ · ${P.qs.length} คะแนน${P.time ? ` · เวลา ${P.time} นาที` : ''} · ฉบับ ${P.code}`;
  const pRule = (P) => `เลือกคำตอบที่ถูกที่สุดเพียงข้อเดียว ข้อละ 1 คะแนน ${P.opt.ans ? 'ตอบในกระดาษคำตอบท้ายฉบับ' : 'วงกลมตัวเลือกที่ต้องการในข้อสอบ'}`;
  const pBands = (P) => (P.demo && P.full ? { ...bands(P.cid, P.full.n), of: P.full.n } : { ...bands(P.cid, P.qs.length), of: P.qs.length });
  const cols = (n, max) => (n > 40 ? max : n > 15 ? Math.min(2, max) : 1);

  let PP = null; // { cid, sid, c, u, st, qs, code, name, time, skipped, demo, full, opt: { ans, key, why } }
  function demoQs(cid) {
    const X = C(), m = X.PREVIEW[cid]; if (!m) return null;
    let src = null; try { src = m.gen ? m.gen.map(([g]) => Music.GEN[g]()) : (window.SAMPLES || {})[cid]; } catch (e) { src = null; }
    return src ? src.map(X.prepare).filter((q) => !q.audio).map(slim) : null;
  }
  const veil = (t) => { const v = document.createElement('div'); v.className = 'loading-veil'; v.innerHTML = `<div class="loading"><span></span>${t}</div>`; document.body.appendChild(v); return v; };
  async function openPaper(cid, sid, demo, fresh) {
    const X = C(), c = X.courseById(cid), at = location.hash;
    if (!c) return X.go(demo ? '#/teachers' : '#/admin/exams');
    if (demo) {
      if (!PP || !PP.demo || PP.cid !== cid) {
        const qs = demoQs(cid); if (!qs || !qs.length) return X.go('#/teachers');
        const full = examSets(c).sort((a, b) => (b.st.timeLimitMin || 0) - (a.st.timeLimitMin || 0))[0]; // ฉบับเต็มที่ยาวที่สุดของคอร์ส ใช้บอกว่าบัญชีครูได้อะไร
        PP = { cid, sid: '', c, demo: true, qs, code: 'DEMO', name: (X.PREVIEW[cid] || {}).title || c.title, time: 0, skipped: 0,
          full: full ? { n: X.countQuestions(full.st), time: full.st.timeLimitMin || 0, name: paperName(full.u, full.st) } : null, opt: { ans: true, key: true, why: true } };
      }
      return drawPaper();
    }
    const f = X.findSet(cid, sid); if (!f || !f.set.exam) return X.go('#/admin/exams');
    if (!PP || PP.demo || PP.cid !== cid || PP.sid !== sid || fresh) {
      const sv = fresh ? null : get(PKEY);
      let qs, code, skipped;
      if (sv && sv.cid === cid && sv.sid === sid && Array.isArray(sv.qs) && sv.qs.length) ({ qs, code, skipped } = sv);
      else {
        const v = veil('กำลังเตรียมข้อสอบ…');
        let ok = false; try { ok = await S().loadCourseAdmin(cid); } catch (e) { ok = false; }
        let all = []; try { all = ok ? X.buildQuestions(f.set) : []; } catch (e) { all = []; }
        v.remove();
        if (location.hash !== at) return;
        if (!all.length) { alert('เปิดชุดนี้ไม่ได้ บัญชีนี้ยังไม่มีสิทธิ์อ่านคลังข้อสอบ หรือยังไม่ได้อัปโหลดเนื้อหา'); return X.go('#/admin/exams'); }
        qs = all.filter((q) => !q.audio).map(slim); skipped = all.length - qs.length; code = newCode();
        if (!qs.length) { alert('ชุดนี้เป็นโจทย์ฟังเสียงทั้งหมด พิมพ์ไม่ได้ ใช้การฉายโจทย์แทน'); return X.go('#/admin/exams'); }
        put(PKEY, { cid, sid, code, skipped, at: Date.now(), qs });
      }
      const n = qs.length, t0 = f.set.timeLimitMin || 0, same = PP && !PP.demo && PP.cid === cid && PP.sid === sid;
      PP = { cid, sid, c, u: f.unit, st: f.set, demo: false, qs, code, skipped: skipped || 0, name: paperName(f.unit, f.set),
        time: skipped && t0 ? Math.max(5, Math.round((t0 * n) / (n + skipped) / 5) * 5) : t0, opt: same ? PP.opt : { ans: n > 15, key: true, why: n <= 30 } };
    }
    drawPaper();
  }
  function drawPaper() {
    const X = C(), P = PP, n = P.qs.length, secs = sections(P.qs), bd = pBands(P), o = P.opt;
    const scCls = (q) => { const mx = Math.max(...q.choices.map(vlen)); return mx <= 12 ? ' sc4' : mx > 30 ? ' sc1' : ''; }; // ตัวเลือกสั้นเรียงแถวเดียว 4 ช่อง ประหยัดกระดาษ
    const qLi = (q, i) => `<li><p class="sq">${esc(q.q)}</p>${q.notation ? `<div class="staff sheet-staff" data-i="${i}"></div>` : ''}<div class="sc${scCls(q)}">${q.choices.map((ch, j) => `<span><b>${LET[j]}.</b> ${esc(ch)}</span>`).join('')}</div></li>`;
    const aCols = cols(n, 3), kCols = Math.min(5, Math.max(1, Math.ceil(n / 5)));
    document.body.dataset.side = 'teacher';
    X.$app.innerHTML = `<div class="sheet-bar"><a class="link" href="${P.demo ? '#/teachers' : '#/admin/exams'}">← กลับ</a>
        <span class="row">${P.demo ? '' : '<button class="btn" data-tf="p-reroll">สุ่มฉบับใหม่</button>'}${filesOn() ? '<button class="btn" data-tf="p-word">ดาวน์โหลด Word</button>' : ''}<button class="btn primary" data-act="sh-print">พิมพ์ / บันทึก PDF</button></span></div>
      <div class="xp-opts"><span>รวมในฉบับนี้</span><label><input type="checkbox" data-tf-opt="ans" ${o.ans ? 'checked' : ''}> กระดาษคำตอบ</label><label><input type="checkbox" data-tf-opt="key" ${o.key ? 'checked' : ''}> เฉลยและตารางเทียบผล</label><label><input type="checkbox" data-tf-opt="why" ${o.why ? 'checked' : ''}> คำอธิบายรายข้อ</label></div>
      <main class="sheet xp${o.ans ? '' : ' no-ans'}${o.key ? '' : ' no-key'}${o.why ? '' : ' no-why'}">
        <header class="sheet-head"><div><span>${P.demo ? 'ตัวอย่างข้อสอบจำลอง' : 'ข้อสอบจำลอง'} · ${esc(P.c.short || P.c.title)}</span><b>${esc(P.name)}</b><span class="xp-meta">${esc(pMeta(P))}</span></div>
          <div class="sheet-name"><span>ชื่อ ______________________________</span><span>วันที่ ________________</span><span>คะแนน ______ / ${n}</span></div></header>
        <p class="xp-rule"><b>คำชี้แจง</b> <span id="xpRule">${esc(pRule(P))}</span>${P.skipped ? ` · ฉบับพิมพ์ไม่รวมข้อฟังเสียง ${P.skipped} ข้อ` : ''}</p>
        ${secs.map((sc) => `${sc.key ? `<h2 class="xp-sec"><span>${esc(secName(sc.key))}</span><i>${sc.qs.length} คะแนน</i></h2>` : ''}<ol class="sheet-qs" start="${sc.from + 1}">${sc.qs.map((q, k) => qLi(q, sc.from + k)).join('')}</ol>`).join('')}
        <footer class="sheet-foot">Clarinerd · ${SITE} · ฉบับ ${P.code} · ${RIGHTS}<br>${NOT_REAL}</footer>
        <section class="xp-ans"><h2>กระดาษคำตอบ · ${esc(P.name)}</h2>
          <p class="xp-fill"><span>ชื่อ ______________________________</span><span>วันที่ ________________</span><span>ฉบับ ${P.code}</span><span>คะแนน ______ / ${n}</span></p>
          <p class="small">วงกลมตัวอักษรของคำตอบที่เลือก ข้อละหนึ่งตัวเลือก</p>
          <div class="xp-grid" style="--rows:${Math.ceil(n / aCols)}">${P.qs.map((q, i) => `<div><b>${i + 1}</b>${q.choices.map((_, j) => `<i>${LET[j]}</i>`).join('')}</div>`).join('')}</div></section>
        <section class="xp-key"><h2>เฉลย · ${esc(P.name)}</h2><p class="small">${esc(P.c.short || P.c.title)} · ฉบับ ${P.code} · สร้างเมื่อ ${thDate(Date.now(), true)}</p>
          <div class="xp-grid xp-kgrid" style="--rows:${Math.ceil(n / kCols)}">${P.qs.map((q, i) => `<div><b>${i + 1}</b><span>${LET[q.answer]}</span></div>`).join('')}</div>
          <div class="xp-two">${secs.length > 1 ? `<div><h3>คะแนนรายส่วน</h3><table class="xp-t"><thead><tr><th>ส่วน</th><th>ข้อที่</th><th>เต็ม</th><th>ได้</th></tr></thead><tbody>${secs.map((sc) => `<tr><td>${esc(secName(sc.key))}</td><td>${range(sc.from + 1, sc.from + sc.qs.length)}</td><td>${sc.qs.length}</td><td></td></tr>`).join('')}<tr><th>รวม</th><th>${range(1, n)}</th><th>${n}</th><th></th></tr></tbody></table></div>` : ''}
            <div><h3>ตารางเทียบผล${P.demo && P.full ? ` ของฉบับเต็ม ${bd.of} คะแนน` : ''}</h3><table class="xp-t xp-band"><thead><tr><th>ระดับผล</th><th>คะแนนที่ได้ (เต็ม ${bd.of})</th></tr></thead><tbody>${bd.rows.map(([t, a, b]) => `<tr><td>${esc(t)}</td><td>${range(a, b)}</td></tr>`).join('')}</tbody></table>
            <p class="small">${esc(bd.note)}</p></div></div>
          <div class="xp-why"><h3>คำอธิบายรายข้อ</h3><ol>${P.qs.map((q) => `<li><b>${LET[q.answer]}. ${esc(q.choices[q.answer])}</b>${q.why ? `<span>${esc(q.why)}</span>` : ''}</li>`).join('')}</ol></div></section>
      </main>
      ${P.demo ? `<section class="trial pv-cta sheet-cta"><div><b>นี่คือตัวอย่าง ${n} ข้อ</b> ${P.full ? `บัญชีครูเปิดฉบับเต็มได้ เช่น ${esc(P.full.name)} ${P.full.n} ข้อ${P.full.time ? ` ${P.full.time} นาที` : ''}` : 'บัญชีครูเปิดฉบับเต็มของทุกคอร์สได้'} สุ่มฉบับใหม่ได้ไม่ซ้ำ และโหลดเป็น Word ไปแก้ต่อได้</div><a class="btn primary" href="#/teachers/join">สมัครบัญชีครูฟรี</a></section>` : ''}`;
    X.$app.querySelectorAll('.sheet-staff').forEach((el) => { try { Music.renderStaff(el, P.qs[+el.dataset.i].notation); } catch (e) { el.remove(); } });
    fitStaffs(X.$app.querySelector('main.sheet.xp'), 0.95);
  }
  async function paperDoc(P) {
    const D = Doc({ title: `${P.name} ฉบับ ${P.code}` }), n = P.qs.length, secs = sections(P.qs), bd = pBands(P), o = P.opt, gray = { sz: D.sz.small, color: '444444' };
    headTable(D, { small: `${P.demo ? 'ตัวอย่างข้อสอบจำลอง' : 'ข้อสอบจำลอง'} · ${P.c.short || P.c.title}`, big: P.name, sub: pMeta(P), right: ['ชื่อ ______________________________', 'วันที่ ____________________', `คะแนน ________ / ${n}`] });
    D.p([{ t: 'คำชี้แจง ', b: true }, pRule(P), P.skipped ? ` · ฉบับพิมพ์ไม่รวมข้อฟังเสียง ${P.skipped} ข้อ` : ''], { after: 160 });
    const num = D.list();
    for (const sc of secs) {
      if (sc.key) D.p([secName(sc.key), '\t', { t: `${sc.qs.length} คะแนน`, b: false, sz: D.sz.base }], { style: 'Heading2', shade: 'EFEFEF', tabs: [[D.TW, 'right']] });
      for (const q of sc.qs) await addQuestion(D, q, num);
    }
    D.p(NOT_REAL, { rule: 'top', before: 200, run: gray });
    if (o.ans) {
      D.p(`กระดาษคำตอบ · ${P.name}`, { style: 'Heading1', pageBreak: true });
      D.p(`ชื่อ ________________________   วันที่ ____________   ฉบับ ${P.code}   คะแนน _____ / ${n}`, { after: 80 });
      D.p('วงกลมตัวอักษรของคำตอบที่เลือก ข้อละหนึ่งตัวเลือก', { after: 160, run: gray });
      const g = cols(n, 3), rows = Math.ceil(n / g), ws = []; for (let k = 0; k < g; k++) ws.push(700, 2400);
      D.table(Array.from({ length: rows }, (_, r) => Array.from({ length: g }, (_, k) => { const i = k * rows + r, q = P.qs[i]; return q ? [{ t: String(i + 1), b: true, align: 'center' }, '   ' + q.choices.map((_, j) => LET[j]).join('       ')] : ['', '']; }).flat()), { widths: ws, padV: 70 });
    }
    if (o.key) {
      D.p(`เฉลย · ${P.name}`, { style: 'Heading1', pageBreak: true });
      D.p(`${P.c.short || P.c.title} · ฉบับ ${P.code} · สร้างเมื่อ ${thDate(Date.now(), true)}`, { after: 160, run: gray });
      const g = Math.min(5, Math.max(1, Math.ceil(n / 5))), rows = Math.ceil(n / g), ws = []; for (let k = 0; k < g; k++) ws.push(800, 1000);
      D.table(Array.from({ length: rows }, (_, r) => Array.from({ length: g }, (_, k) => { const i = k * rows + r, q = P.qs[i]; return q ? [{ t: String(i + 1), align: 'center', shade: 'EFEFEF' }, { t: LET[q.answer], b: true, align: 'center' }] : ['', '']; }).flat()), { widths: ws });
      if (secs.length > 1) {
        D.p('คะแนนรายส่วน', { style: 'Heading2' });
        D.table([['ส่วน', 'ข้อที่', 'คะแนนเต็ม', 'คะแนนที่ได้'], ...secs.map((sc) => [secName(sc.key), { t: range(sc.from + 1, sc.from + sc.qs.length), align: 'center' }, { t: String(sc.qs.length), align: 'center' }, '']), [{ t: 'รวม', b: true }, { t: range(1, n), align: 'center', b: true }, { t: String(n), align: 'center', b: true }, '']], { widths: [4438, 1700, 1700, 1800], header: true });
      }
      D.p(`ตารางเทียบผล${P.demo && P.full ? ` ของฉบับเต็ม ${bd.of} คะแนน` : ''}`, { style: 'Heading2' });
      D.table([['ระดับผล', `คะแนนที่ได้ (เต็ม ${bd.of})`], ...bd.rows.map(([t, a, b]) => [t, { t: range(a, b), align: 'center' }])], { widths: [4438, 3000], header: true });
      D.p(bd.note, { run: gray });
      if (o.why) { D.p('คำอธิบายรายข้อ', { style: 'Heading2' }); addWhyList(D, P.qs); }
    }
    return D;
  }
  function examsPage() {
    const X = C(); if (!X.requireAdmin()) return;
    const list = courses().map((c) => ({ c, sets: examSets(c) })).filter((x) => x.sets.length);
    X.$app.innerHTML = `${X.adminNav('exams')}
      <main>
        <div class="page-head"><p class="eyebrow">สั่งงาน</p><h1>ข้อสอบจำลองฉบับพิมพ์</h1><p class="muted">พิมพ์ได้ทั้งฉบับ มีกระดาษคำตอบ เฉลย และตารางเทียบผล สุ่มฉบับใหม่ได้ทุกครั้ง${filesOn() ? ' และโหลดเป็น Word ไปแก้ต่อได้' : ''}</p></div>
        ${list.map(({ c, sets }) => `<section class="card tf-exams" style="--c:${c.color}"><h2>${esc(c.title)}</h2>
          <ul class="sets">${sets.map(({ u, st }) => `<li><div><b>${esc(partOf(u, st.title) + st.title)}</b></div><div class="set-btns"><a class="btn" href="#/admin/paper/${c.id}/${st.id}">เปิดฉบับพิมพ์</a></div></li>`).join('')}</ul></section>`).join('')}
        ${list.length ? '' : '<p class="muted">ยังไม่มีข้อสอบจำลองที่พิมพ์ได้</p>'}
        <p class="small muted" style="margin-top:14px">อยากได้ชุดสั้นเฉพาะเรื่อง ${PAGES['admin/sheets'] ? 'ไปที่ <a href="#/admin/sheets">ใบงาน</a> แล้วเลือกหัวข้อและจำนวนข้อเองได้' : 'ไปที่ <a href="#/admin/teach">สอน</a> แล้วกด “ใบงาน” ของชุดที่ต้องการ'}</p>
      </main>`;
  }

  /* =========================================================
     4) สรุปผลทั้งห้องหลังฉายโจทย์
     js/live.js เรียก CN_HOOKS.liveResult ทุกครั้งที่ครูกดเฉลยข้อที่มีคนตอบ (มือถือหรือนับมือ)
     ========================================================= */
  const LOGKEY = 'cn_tk_classlog', LOGMAX = 30;
  let REC = null; // บันทึกของคาบที่กำลังฉาย { K, id, at, title, sub, total, demo, back, joined, rows: {ลำดับข้อ: {...}}, names: {รหัสเครื่อง: ชื่อ} }
  const logs = () => { const a = get(LOGKEY); return Array.isArray(a) ? a : []; };
  const plain = (r) => { const { K, ...x } = r; return x; };
  function saveRec() { if (!REC || REC.demo) return; put(LOGKEY, [plain(REC), ...logs().filter((x) => x.id !== REC.id)].slice(0, LOGMAX)); } // ตัวอย่างสาธารณะไม่บันทึกลงเครื่อง
  HOOKS.liveResult = (m) => {
    const K = m && m.K, q = K && K.qs[K.idx]; if (!q) return;
    if (!REC || REC.K !== K) REC = { K, id: Date.now().toString(36), at: new Date().toISOString(), title: K.title || '', sub: K.sub || '', total: K.qs.length, demo: !!K.demo, back: K.back || '', joined: 0, rows: {}, names: {} };
    const counts = (m.counts || []).slice(), n = sum(counts);
    if (!n) delete REC.rows[K.idx];
    else {
      const by = {}; (m.by || []).forEach(([w, name, c]) => { by[w] = c; REC.names[w] = name; });
      (m.joined || []).forEach(([w, name]) => { REC.names[w] = name; });
      REC.joined = Math.max(REC.joined, (m.joined || []).length, n);
      REC.rows[K.idx] = { no: K.idx + 1, q: String(q.q).slice(0, 160), tag: q.tag || '', a: q.answer, at: String(q.choices[q.answer]).slice(0, 80), pic: !!q.notation, nt: q.notation && JSON.stringify(q.notation).length < 4000 ? q.notation : null, mode: m.mode, n, ok: counts[q.answer] || 0, counts, first: m.first ? { n: sum(m.first), ok: m.first[q.answer] || 0 } : null, by };
    }
    saveRec(); sumLink(K);
  };
  const recRows = (r) => Object.values(r.rows || {}).filter((x) => x.n > 0).sort((a, b) => a.no - b.no);
  const sumHref = (r) => (r.demo ? '#/class-summary' : '#/admin/classlog/' + r.id);
  /** ปุ่ม "ดูสรุปผลทั้งห้อง" ในโหมดฉายโจทย์ ขึ้นเมื่อเฉลยข้อสุดท้ายแล้วและมีคำตอบที่เก็บได้ (ออกจากหน้าฉายกลางคาบจะปิดห้องสด จึงไม่ชวนกดระหว่างทาง) */
  function sumLink(K) {
    const nav = document.querySelector('main.klass .klass-nav'); if (!nav) return;
    nav.querySelectorAll('.tf-sum').forEach((x) => x.remove());
    const rec = REC && REC.K === K ? REC : null, n = rec ? recRows(rec).length : 0;
    const end = [...nav.querySelectorAll('a.btn')].find((a) => !a.classList.contains('tf-sum'));
    if (!n || !K.shown || K.idx !== K.qs.length - 1 || !end) return;
    end.classList.remove('primary'); end.classList.add('ghost');
    const a = document.createElement('a'); a.className = 'btn primary tf-sum'; a.href = sumHref(rec); a.textContent = 'ดูสรุปผลทั้งห้อง';
    nav.insertBefore(a, end);
  }
  const prevCR = HOOKS.classRendered;
  HOOKS.classRendered = (K) => { if (prevCR) prevCR(K); sumLink(K); };

  function stats(r) {
    const rows = recRows(r), tot = { n: 0, ok: 0 }, tags = {}, people = {};
    rows.forEach((x) => {
      tot.n += x.n; tot.ok += x.ok;
      const t = (tags[x.tag || 'ไม่ระบุหัวข้อ'] = tags[x.tag || 'ไม่ระบุหัวข้อ'] || { n: 0, ok: 0, nos: [] }); t.n += x.n; t.ok += x.ok; t.nos.push(x.no);
      Object.entries(x.by || {}).forEach(([w, c]) => { const p = (people[w] = people[w] || { name: (r.names || {})[w] || 'ไม่ระบุชื่อ', n: 0, ok: 0, miss: [] }); p.n++; if (c === x.a) p.ok++; else p.miss.push(x.no); });
    });
    const plist = Object.values(people).sort((a, b) => a.name.localeCompare(b.name, 'th')); // เรียงตามชื่อ ไม่เรียงตามคะแนน
    const tlist = Object.entries(tags).map(([t, v]) => ({ t, ...v, p: pct(v.ok, v.n) })).sort((a, b) => a.p - b.p);
    return { rows, tot, p: pct(tot.ok, tot.n), people: plist, tags: tlist, weak: tlist.filter((x) => x.p < 60), anyFirst: rows.some((x) => x.first && x.first.n), joined: Math.max(r.joined || 0, plist.length) };
  }
  const WEAK_NOTE = 'ข้อที่ตอบถูกน้อยกว่า 60% ควรสอนซ้ำด้วยวิธีอื่นหรือยกตัวอย่างเพิ่ม';
  const SUM_NOTE = 'เก็บจากคำตอบของนักเรียนระหว่างฉายโจทย์ในห้อง ไม่ใช่คะแนนสอบ';
  function sumText(r) { // ข้อความสั้นสำหรับวางใน LINE ไม่มีชื่อนักเรียน
    const st = stats(r), L = [`สรุปผลทั้งห้อง ${r.title}${r.sub ? ' · ' + r.sub : ''} (${thDate(r.at)})`, `ผู้ตอบ ${st.joined} คน · ตอบถูกเฉลี่ย ${st.p}%`];
    st.rows.forEach((x) => L.push(`ข้อ ${x.no}: ถูก ${x.ok}/${x.n} (${pct(x.ok, x.n)}%)${x.first && x.first.n ? ` · รอบแรก ${pct(x.first.ok, x.first.n)}%` : ''} — ${x.q.slice(0, 70)}`));
    if (st.weak.length) L.push('ควรทบทวน: ' + st.weak.map((x) => `${x.t} (${x.p}%)`).join(', '));
    return L.join('\n');
  }
  async function sumDoc(r) {
    const st = stats(r), pics = {};
    for (const x of st.rows) if (x.nt) { // ภาพโน้ตย่อในช่องคำถาม
      const ps = [];
      for (const it of x.nt.multi ? x.nt.multi : [{ label: '', n: x.nt }]) { const im = await staffPng(it.n, it.label ? 215 : 250, 0.62); if (im) ps.push([it.label, im]); }
      pics[x.no] = ps;
    }
    const qCell = (x, D, gray) => ({ ps: [wp([x.q, !x.nt && x.pic ? { t: ' [มีภาพโน้ต]', ...gray } : ''], { after: 20 }), ...(pics[x.no] || []).map(([lab, im]) => wp([lab ? { t: lab + ' ', b: true } : '', D.image(im.png, im.w, im.h, 'ภาพโน้ต')], { after: 20 })), x.tag ? wp(x.tag, { after: 0, run: gray }) : ''].filter(Boolean) });
    const D = Doc({ title: `สรุปผลทั้งห้อง ${r.title}` }), gray = { sz: D.sz.small, color: '444444' }, H = (t) => D.p(t, { style: 'Heading2' });
    headTable(D, { small: 'สรุปผลทั้งห้อง', big: r.title, sub: r.sub || '', right: [`${thDate(r.at, true)} · ${thTime(r.at)} น.`, `ผู้ตอบ ${st.joined} คน`, `ตอบถูกเฉลี่ย ${st.p}%`] });
    H('ผลรายข้อ');
    D.table([['ข้อ', 'คำถาม', 'เฉลย', 'ตอบถูก', ...(st.anyFirst ? ['รอบแรก'] : [])], ...st.rows.map((x) => { const p = pct(x.ok, x.n), weak = p < 60; return [{ t: String(x.no), align: 'center' }, qCell(x, D, gray), `${LET[x.a]}. ${x.at}`, { t: `${x.ok}/${x.n} · ${p}%`, align: 'center', b: weak, shade: weak ? 'FCE9E6' : '' }, ...(st.anyFirst ? [{ t: x.first && x.first.n ? pct(x.first.ok, x.first.n) + '%' : '', align: 'center' }] : [])]; })],
      { widths: st.anyFirst ? [600, 4238, 1900, 1750, 1150] : [600, 4838, 2300, 1900], header: true });
    D.p(WEAK_NOTE, { run: gray });
    H('ผลรายหัวข้อ');
    D.table([['หัวข้อ', 'ข้อที่', 'ตอบถูก'], ...st.tags.map((x) => [x.t, { t: x.nos.join(', '), align: 'center' }, { t: x.p + '%', align: 'center', b: x.p < 60, shade: x.p < 60 ? 'FCE9E6' : '' }])], { widths: [5438, 2400, 1800], header: true });
    if (st.people.length) {
      H('ผลรายคน');
      D.table([['ชื่อ', 'ตอบถูก', 'ข้อที่ตอบผิด', 'ไม่ได้ตอบ'], ...st.people.map((p) => [p.name, { t: `${p.ok}/${p.n}`, align: 'center' }, p.miss.join(', '), { t: st.rows.length - p.n ? String(st.rows.length - p.n) + ' ข้อ' : '', align: 'center' }])], { widths: [3438, 1500, 3200, 1500], header: true });
    }
    D.p(SUM_NOTE, { rule: 'top', before: 240, run: gray });
    H('บันทึกของครู'); D.lines(3);
    return D;
  }
  function sumPage(r, pub) {
    const X = C(), st = stats(r), back = pub ? r.back || '#/teachers' : '#/admin/classlog';
    document.body.dataset.side = 'teacher';
    if (r === REC || (REC && REC.id === r.id)) REC.seen = true;
    X.$app.innerHTML = `<div class="sheet-bar"><a class="link" href="${back}">← กลับ</a>
        <span class="row"><button class="btn" data-tf="s-copy" data-id="${r.id}">คัดลอกข้อความ</button>${filesOn() ? `<button class="btn" data-tf="s-word" data-id="${r.id}">ดาวน์โหลด Word</button>` : ''}<button class="btn primary" data-act="sh-print">พิมพ์ / บันทึก PDF</button></span></div>
      <main class="sheet cs">
        <header class="sheet-head"><div><span>สรุปผลทั้งห้อง</span><b>${esc(r.title)}</b><span>${esc(r.sub || '')}</span></div>
          <div class="sheet-name"><span>${thDate(r.at, true)} · ${thTime(r.at)} น.</span><span>ผู้ตอบ ${st.joined} คน</span><span>ตอบถูกเฉลี่ย <b>${st.p}%</b></span></div></header>
        ${st.rows.length ? `<h3>ผลรายข้อ</h3>
        <table class="xp-t cs-t"><thead><tr><th>ข้อ</th><th>คำถาม</th><th>เฉลย</th><th>ตอบถูก</th>${st.anyFirst ? '<th>รอบแรก</th>' : ''}</tr></thead><tbody>
          ${st.rows.map((x) => { const p = pct(x.ok, x.n); return `<tr class="${p < 60 ? 'weak' : ''}"><td>${x.no}</td><td>${esc(x.q)}${x.nt ? `<div class="staff cs-staff" data-no="${x.no}"></div>` : x.pic ? ' <span class="cs-n">[มีภาพโน้ต]</span>' : ''}${x.tag ? `<span class="cs-tag">${esc(x.tag)}</span>` : ''}</td><td>${LET[x.a]}. ${esc(x.at)}</td><td><div class="cs-bar"><i style="width:${p}%"></i></div><b>${p}%</b> <span class="cs-n">${x.ok}/${x.n}</span></td>${st.anyFirst ? `<td>${x.first && x.first.n ? pct(x.first.ok, x.first.n) + '%' : ''}</td>` : ''}</tr>`; }).join('')}</tbody></table>
        <p class="small">${WEAK_NOTE}</p>
        <h3>ผลรายหัวข้อ</h3>
        <table class="xp-t cs-t"><thead><tr><th>หัวข้อ</th><th>ข้อที่</th><th>ตอบถูก</th></tr></thead><tbody>${st.tags.map((x) => `<tr class="${x.p < 60 ? 'weak' : ''}"><td>${esc(x.t)}</td><td>${x.nos.join(', ')}</td><td><b>${x.p}%</b></td></tr>`).join('')}</tbody></table>
        ${st.people.length ? `<h3>ผลรายคน</h3>
        <table class="xp-t cs-t"><thead><tr><th>ชื่อ</th><th>ตอบถูก</th><th>ข้อที่ตอบผิด</th><th>ไม่ได้ตอบ</th></tr></thead><tbody>${st.people.map((p) => `<tr><td>${esc(p.name)}</td><td>${p.ok}/${p.n}</td><td>${p.miss.join(', ')}</td><td>${st.rows.length - p.n ? st.rows.length - p.n + ' ข้อ' : ''}</td></tr>`).join('')}</tbody></table>`
          : '<p class="small">คาบนี้ใช้การนับมือ จึงมีผลรวมของห้องแต่ไม่มีผลรายคน ถ้าให้นักเรียนตอบจากมือถือ จะเห็นผลรายคนด้วย</p>'}`
          : '<p>คาบนี้ยังไม่มีคำตอบที่เก็บได้</p>'}
        <footer class="sheet-foot">Clarinerd · ${SITE} · ${SUM_NOTE}${pub ? '' : ' · บันทึกนี้เก็บอยู่ในเครื่องนี้เท่านั้น'}<br>${RIGHTS}</footer>
      </main>
      ${pub ? '<section class="trial pv-cta sheet-cta"><div><b>บัญชีครูเก็บสรุปแบบนี้ไว้ให้ทุกคาบ</b> เปิดดูย้อนหลัง พิมพ์ หรือโหลดเป็น Word ได้</div><a class="btn primary" href="#/teachers/join">สมัครบัญชีครูฟรี</a></section>' : ''}`;
    X.$app.querySelectorAll('.cs-staff').forEach((el) => { const x = st.rows.find((y) => y.no === +el.dataset.no); try { Music.renderStaff(el, x.nt); } catch (e) { el.remove(); } });
    const main = X.$app.querySelector('main.sheet.cs'); if (main) fitStaffs(main, 0.62);
  }
  function classlogPage() {
    const X = C(); if (!X.requireAdmin()) return;
    const list = logs();
    X.$app.innerHTML = `${X.adminNav('classlog')}
      <main>
        <div class="page-head"><p class="eyebrow">ดูผล</p><h1>สรุปผลทั้งห้อง</h1><p class="muted">ทุกครั้งที่ฉายโจทย์แล้วให้นักเรียนตอบจากมือถือหรือนับมือ ระบบสรุปให้ว่าข้อไหนและหัวข้อไหนที่ห้องยังตอบผิดมาก</p></div>
        ${list.length ? `<section class="card"><ul class="sets tf-logs">${list.map((r) => { const st = stats(r); return `<li><div><b>${esc(r.title)}${r.sub ? ' · ' + esc(r.sub) : ''}</b><span class="small muted">${thDate(r.at)} ${thTime(r.at)} น. · ${st.rows.length} ข้อ · ผู้ตอบ ${st.joined} คน · ตอบถูกเฉลี่ย ${st.p}%</span></div>
            <div class="set-btns"><a class="btn" href="#/admin/classlog/${r.id}">เปิดสรุป</a><button class="link danger" data-tf="s-del" data-id="${r.id}">ลบ</button></div></li>`; }).join('')}</ul></section>
          <p class="small muted">เก็บไว้ในเครื่องนี้ ${list.length} คาบล่าสุด (สูงสุด ${LOGMAX} คาบ) เปิดจากเครื่องอื่นจะไม่เห็น ถ้าต้องการเก็บถาวรให้โหลดเป็น Word หรือบันทึก PDF</p>`
          : `<section class="ux-cont tk-cont"><p class="eyebrow">ยังไม่มีสรุป</p><h2>ฉายโจทย์ แล้วให้ทั้งห้องตอบ</h2><p class="where">เปิดชุดสอนหรือกด “ฉายโจทย์” จากหน้าสอน แล้วเลือกให้นักเรียนตอบจากมือถือหรือนับมือ เมื่อเฉลยข้อสุดท้าย ปุ่ม “ดูสรุปผลทั้งห้อง” จะขึ้นให้</p><div class="row"><a class="btn primary big" href="#/admin/teach">ไปหน้าสอน</a></div></section>`}
      </main>`;
  }
  const findRec = (id) => (REC && REC.id === id ? plain(REC) : logs().find((x) => x.id === id) || null);
  PAGES['class-summary'] = () => { if (!REC || !recRows(REC).length) return C().go('#/teachers'); sumPage(REC, true); };

  /* =========================================================
     5) ส่งไฟล์ให้ครู: คอมพิวเตอร์โหลดทันที · มือถือขึ้นปุ่มบันทึกหรือส่งต่อ (ต้องกดเองเพราะเบราว์เซอร์มือถือบังคับ)
     ========================================================= */
  const fileName = (s) => String(s).replace(/[\\/:*?"<>|\n\r\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
  let READY = null;
  function closeReady() { document.querySelectorAll('.tf-ready').forEach((x) => x.remove()); if (READY && READY.url) { const u = READY.url; setTimeout(() => URL.revokeObjectURL(u), 60000); } READY = null; }
  function ready(blob, name) {
    closeReady();
    const url = URL.createObjectURL(blob), touch = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
    let file = null; try { file = new File([blob], name, { type: blob.type }); } catch (e) { file = null; }
    let share = false; try { share = !!(touch && file && navigator.canShare && navigator.canShare({ files: [file] })); } catch (e) { share = false; }
    const box = document.createElement('div'); box.className = 'tf-ready'; box.setAttribute('role', 'status');
    box.innerHTML = `<div><b>${touch ? 'ไฟล์ Word พร้อมแล้ว' : 'ดาวน์โหลดไฟล์ Word แล้ว'}</b><span>${esc(name)} · ${Math.max(1, Math.round(blob.size / 1024))} KB</span></div>
      <span class="row">${share ? '<button class="btn" data-tf="share">ส่งต่อ</button>' : ''}<a class="btn${touch ? ' primary' : ''}" href="${url}" download="${esc(name)}">${touch ? 'บันทึกไฟล์' : 'โหลดอีกครั้ง'}</a><button class="link" data-tf="ready-x" aria-label="ปิด">✕</button></span>`;
    document.body.appendChild(box); READY = { url, file, name };
    if (!touch) { box.querySelector('a').click(); setTimeout(() => { if (READY && READY.url === url) closeReady(); }, 15000); }
  }
  async function deliver(make, name) {
    const v = veil('กำลังสร้างไฟล์ Word…');
    let blob = null; try { blob = (await make()).blob(); } catch (e) { blob = null; if (window.console) console.error(e); }
    v.remove();
    if (!blob) return alert('สร้างไฟล์ไม่สำเร็จ ลองใหม่อีกครั้ง หรือใช้ปุ่ม “พิมพ์ / บันทึก PDF” แทน');
    ready(blob, fileName(name) + '.docx');
  }
  function toast(html) { // แถบแจ้งสั้น ๆ ใช้กล่องเดียวกับไฟล์พร้อม
    closeReady();
    const box = document.createElement('div'); box.className = 'tf-ready tf-toast'; box.setAttribute('role', 'status');
    box.innerHTML = `${html}<span class="row"><button class="link" data-tf="ready-x" aria-label="ปิด">✕</button></span>`;
    document.body.appendChild(box); setTimeout(() => { if (box.isConnected) box.remove(); }, 12000);
  }

  /* ---------- ปุ่ม Word ในหน้าใบงานและหน้าแผนการสอน (หน้าทั้งสองอยู่ใน app.js) ---------- */
  let SH = null;
  const wordBtn = (act) => { const b = document.createElement('button'); b.className = 'btn'; b.dataset.tf = act; b.textContent = 'ดาวน์โหลด Word'; return b; };
  function addBarBtn(act) {
    const row = document.querySelector('.sheet-bar .row'); if (!row || row.querySelector('[data-tf]') || !filesOn()) return;
    const pr = row.querySelector('[data-act="sh-print"]'); if (pr) row.insertBefore(wordBtn(act), pr); else row.appendChild(wordBtn(act));
  }
  HOOKS.sheetRendered = (Sh) => { SH = Sh; addBarBtn('sheet-word'); };
  const prevPlan = OV.plan;
  OV.plan = (cid, rest) => {
    if (prevPlan && prevPlan(cid, rest) !== false) return;
    const uid = rest[0];
    Promise.resolve().then(() => { // app.js วาดหน้าแผนเสร็จในรอบเดียวกัน แล้วจึงเติมปุ่ม เฉพาะแผนที่เปิดอ่านได้เต็ม
      const X = C(); if (!document.querySelector('main.sheet.plan') || !X.planOf(cid, uid) || !(X.isAdmin() || X.freePlan(cid) === uid)) return;
      addBarBtn('plan-word'); const b = document.querySelector('[data-tf="plan-word"]'); if (b) { b.dataset.c = cid; b.dataset.u = uid; }
    });
    return false;
  };

  /* ---------- เส้นทางหน้า ---------- */
  const prevAdmin = OV.admin;
  OV.admin = (arg, rest) => {
    if (arg === 'exams') return examsPage();
    if (arg === 'paper') { if (!C().requireAdmin()) return; return openPaper(rest[0], rest[1], false); }
    if (arg === 'classlog') { if (!C().requireAdmin()) return; const r = rest[0] ? findRec(rest[0]) : null; return rest[0] ? (r ? sumPage(r, false) : C().go('#/admin/classlog')) : classlogPage(); }
    return prevAdmin ? prevAdmin(arg, rest) : false;
  };
  PAGES['admin/exams'] = examsPage; PAGES['admin/classlog'] = classlogPage; // ให้เมนูครูรู้ว่ามีหน้าพวกนี้
  PAGES['paper-demo'] = (cid) => openPaper(cid, '', true);

  /* ---------- การคลิก ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tf]'); if (!t) return;
    const a = t.dataset.tf, X = C();
    if (a === 'ready-x') return t.closest('.tf-ready').remove();
    if (a === 'share' && READY && READY.file) { navigator.share({ files: [READY.file], title: READY.name }).catch(() => {}); return; }
    if (a === 'sheet-word' && SH) return deliver(() => sheetDoc(SH), `ใบงาน ${SH.title} ${SH.sub || ''}`);
    if (a === 'plan-word') { const c = X.courseById(t.dataset.c), u = c && c.units.find((x) => x.id === t.dataset.u); return deliver(async () => planDoc(t.dataset.c, t.dataset.u), `แผนการสอน ${c ? c.short || c.title : ''} ${u ? u.title : ''}`); }
    if (a === 'p-word' && PP) return deliver(() => paperDoc(PP), `ข้อสอบ ${PP.c.short || PP.c.title} ${PP.name} ฉบับ ${PP.code}`);
    if (a === 'p-reroll' && PP && !PP.demo) { if (!confirm('สุ่มฉบับใหม่? ฉบับนี้และเฉลยของฉบับนี้จะเปิดกลับมาไม่ได้อีก ถ้ายังไม่ได้พิมพ์หรือโหลดเก็บไว้')) return; return openPaper(PP.cid, PP.sid, false, true); }
    const r = t.dataset.id ? findRec(t.dataset.id) : null;
    if (a === 's-word' && r) return deliver(async () => sumDoc(r), `สรุปผลทั้งห้อง ${r.title} ${thDate(r.at)}`);
    if (a === 's-copy' && r) { const txt = sumText(r), ok = () => { t.textContent = 'คัดลอกแล้ว ✓'; setTimeout(() => { t.textContent = 'คัดลอกข้อความ'; }, 1800); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, () => prompt('คัดลอกข้อความนี้', txt)); else prompt('คัดลอกข้อความนี้', txt); return; }
    if (a === 's-del' && t.dataset.id) { if (!confirm('ลบสรุปของคาบนี้ออกจากเครื่อง?')) return; put(LOGKEY, logs().filter((x) => x.id !== t.dataset.id)); if (REC && REC.id === t.dataset.id) REC = null; return classlogPage(); }
  });
  document.addEventListener('change', (e) => {
    const t = e.target.closest('[data-tf-opt]'); if (!t || !PP) return;
    PP.opt[t.dataset.tfOpt] = t.checked;
    const m = document.querySelector('main.sheet.xp'); if (m) m.classList.toggle('no-' + t.dataset.tfOpt, !t.checked);
    const rule = document.getElementById('xpRule'); if (rule) rule.textContent = pRule(PP);
  });
  // ออกจากโหมดฉายโจทย์ก่อนถึงข้อสุดท้าย: บอกว่าสรุปของคาบนี้เก็บไว้แล้ว และอยู่ที่ไหน
  let lastHash = location.hash;
  window.addEventListener('hashchange', () => {
    const was = /^#\/(admin\/class|teach-demo)/.test(lastHash), now = location.hash; lastHash = now;
    document.querySelectorAll('.tf-toast').forEach((x) => x.remove());
    if (!/^#\/(admin\/paper|paper-demo|admin\/sheet|sheet-demo|plan|admin\/classlog|class-summary)/.test(now)) closeReady();
    if (was && REC && !REC.seen && recRows(REC).length && !/^#\/(admin\/class|teach-demo|admin\/classlog|class-summary)/.test(now)) {
      REC.seen = true;
      setTimeout(() => toast(`<div><b>เก็บสรุปผลทั้งห้องของคาบนี้แล้ว</b><span>${recRows(REC).length} ข้อ · ${esc(REC.title)}</span></div><span class="row"><a class="btn primary" href="${sumHref(REC)}">ดูสรุป</a></span>`), 300);
    }
  });

  // ให้ตัวตรวจ (_qa) และไฟล์อื่นเรียกใช้
  window.CN_FILES = { zip, Doc, wp, wt, staffPng, make: { sheet: sheetDoc, plan: async (c, u) => planDoc(c, u), paper: paperDoc, summary: async (r) => sumDoc(r) }, paper: () => PP, rec: () => REC, logs, stats, sumText, bands, examSets, paperName, sheet: () => SH };
})();
