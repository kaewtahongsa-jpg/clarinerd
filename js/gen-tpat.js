/* =========================================================
   gen-tpat.js — โจทย์สุ่มสำหรับคอร์ส TPAT22 แบบหนังสือเรียน (11 ธ.ค. 2569)
   แท็กตรงกับหัวข้อใน Test Blueprint (จังหวะ · ทำนอง · เสียงประสาน · ลักษณะของเสียง) และมี q.sub
   ทุกข้อมีเฉลยละเอียด q.ex = { th, why[], tip, img? } (why เรียงตาม c[1], c[2], c[3])
   โหลดหลัง js/music.js (ใช้ Music.addInterval, Music.KEYS, Music.pretty ฯลฯ) และหลัง js/gen-explain.js (ไม่ถูกห่อซ้ำ)
   ========================================================= */
(() => {
  const M = Music; // music.js ประกาศ Music เป็นตัวแปรระดับบนสุด (ไม่ได้ผูกกับ window)
  const { pick, shuffle, rand, pretty, addInterval, KEYS, dIndex, fromDIndex } = M;
  const BAR = { bar: true };
  const nt = (k, dur, x) => ({ keys: [k], dur: dur || 'q', ...(x || {}) });
  const Q = (tag, sub, q, c, th, why, tip, extra) => ({ tag, sub, q, c, e: th, ex: { th, why, tip, ...(extra && extra.img ? { img: extra.img } : {}) }, ...(extra && extra.n ? { notation: extra.n } : {}) });
  /** เลือกตัวลวง k ตัวที่ไม่ซ้ำกับคำตอบ */
  const others = (correct, pool, k) => shuffle(pool.filter((x) => x !== correct)).slice(0, k || 3);
  /** จำนวนจังหวะเป็นข้อความ เช่น 1.5 → 1½ */
  const beats = (v) => { const w = Math.floor(v + 1e-9), f = v - w; const fr = Math.abs(f - 0.5) < 1e-9 ? '½' : Math.abs(f - 0.25) < 1e-9 ? '¼' : Math.abs(f - 0.75) < 1e-9 ? '¾' : ''; return (w ? String(w) : (fr ? '' : '0')) + fr; };
  const VAL = { w: 4, h: 2, q: 1, '8': 0.5, '16': 0.25 };
  const NAME = { w: 'ตัวกลม', h: 'ตัวขาว', q: 'ตัวดำ', '8': 'เขบ็ต 1 ชั้น', '16': 'เขบ็ต 2 ชั้น' };
  const valOf = (x) => VAL[x.dur] * (x.dots ? 1.5 : 1);
  const nameOf = (x) => NAME[x.dur] + (x.dots ? 'ประจุด' : '') + (x.rest ? ' (ตัวหยุด)' : '');
  const POS_TH = (pos) => (pos >= 0 && pos <= 8 ? (pos % 2 === 0 ? `เส้นที่ ${pos / 2 + 1}` : `ช่องที่ ${(pos + 1) / 2}`) : pos === -1 ? 'ช่องใต้บรรทัด' : pos === 9 ? 'ช่องเหนือบรรทัด' : pos < 0 ? 'เส้นน้อยใต้บรรทัด' : 'เส้นน้อยเหนือบรรทัด');
  const TQ = { major: 'major', minor: 'minor', diminished: 'dim' };

  const GEN = {
    /* ---------- จังหวะ: ห้องนี้ขาดอีกกี่จังหวะ ---------- */
    tpBarFill() {
      const top = pick([2, 3, 4]);
      const missing = pick(top === 2 ? [0.5, 1, 1.5] : [0.5, 1, 1.5, 2]);
      let left = top - missing; const notes = [];
      const steps = shuffle([['q', 0, 1], ['h', 0, 2], ['8', 0, 0.5], ['q', 1, 1.5]]);
      let guard = 0;
      while (left > 1e-9 && guard++ < 50) {
        const ok = steps.filter(([, , v]) => v <= left + 1e-9);
        const [dur, dots, v] = pick(ok.length ? ok : [['8', 0, 0.5]]);
        // ตัวดำประจุดต้องตามด้วยเขบ็ต 1 ชั้นให้ครบจังหวะ ถ้าเหลือพอ
        notes.push(nt(pick(['G4', 'A4', 'B4', 'C5', 'D5', 'E4', 'F4']), dur, dots ? { dots: 1 } : {}));
        left -= v;
        if (dots && left >= 0.5 - 1e-9) { notes.push(nt(pick(['A4', 'B4', 'C5']), '8')); left -= 0.5; }
      }
      const have = top - missing;
      const opts = [...new Set([missing, 0.5, 1, 1.5, 2, 2.5].map((x) => +x.toFixed(2)))].filter((x) => x > 0);
      const wrong = others(missing, opts.filter((x) => x <= top), 3);
      const list = notes.map((x) => `${nameOf(x)} = ${beats(valOf(x))}`).join(' · ');
      return Q('จังหวะ', 'value', `ห้องเพลงนี้อยู่ในอัตราจังหวะ ${top}/4 ยังขาดโน้ตอีกกี่จังหวะจึงจะครบห้อง (นับตัวดำ = 1 จังหวะ)`,
        [beats(missing) + ' จังหวะ', ...wrong.map((x) => beats(x) + ' จังหวะ')],
        `ขั้นที่ 1 ${top}/4 = ห้องละ ${top} จังหวะ จังหวะละตัวดำ\nขั้นที่ 2 รวมค่าโน้ตที่มี: ${list} รวม ${beats(have)} จังหวะ\nขั้นที่ 3 ขาดอีก ${top} − ${beats(have)} = ${beats(missing)} จังหวะ`,
        wrong.map((x) => `ถ้าขาด ${beats(x)} จังหวะ โน้ตที่มีต้องรวมได้ ${beats(top - x)} จังหวะ แต่นับได้จริง ${beats(have)}`),
        'เขียนเลขจังหวะใต้โน้ตทีละตัว แล้วลบออกจากจำนวนจังหวะของห้อง',
        { n: { clef: 'treble', time: `${top}/4`, quiz: true, notes } });
    },

    /* ---------- จังหวะ: ห้องนี้ควรใช้อัตราจังหวะใด (ดูการจับกลุ่ม) ---------- */
    tpTimeSig() {
      const R = (ks, d, x) => ks.map((k) => nt(k, d, x));
      const PAT = {
        '2/4': [[nt('G4'), nt('A4')], [nt('B4', 'h')], [...R(['G4', 'A4'], '8'), nt('B4')], [...R(['C5', 'B4', 'A4', 'G4'], '8')]],
        '3/4': [[nt('G4', 'h'), nt('A4')], [nt('E4'), nt('F4'), nt('G4')], [...R(['G4', 'A4', 'B4', 'C5', 'B4', 'A4'], '8')], [...R(['E4', 'F4'], '8'), nt('G4'), nt('A4')]],
        '4/4': [[nt('C5', 'w')], [nt('G4', 'h'), nt('A4', 'h')], [nt('E4'), nt('F4'), nt('G4', 'h')], [...R(['G4', 'A4'], '8'), nt('B4'), nt('C5', 'h')]],
        '6/8': [[nt('G4', 'q', { dots: 1 }), nt('A4', 'q', { dots: 1 })], [...R(['G4', 'A4', 'B4', 'C5', 'B4', 'A4'], '8')], [nt('G4'), nt('A4', '8'), nt('B4', 'q', { dots: 1 })]],
        '9/8': [[nt('G4', 'q', { dots: 1 }), nt('A4', 'q', { dots: 1 }), nt('B4', 'q', { dots: 1 })], [...R(['E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'B4', 'A4', 'G4'], '8')]],
        '3/8': [[nt('G4', 'q', { dots: 1 })], [...R(['G4', 'A4', 'B4'], '8')], [nt('C5'), nt('B4', '8')]],
      };
      const INFO = {
        '2/4': 'simple duple: 2 จังหวะ จังหวะละตัวดำ แบ่งย่อยเป็นเขบ็ต 2 ตัว', '3/4': 'simple triple: 3 จังหวะ จังหวะละตัวดำ (เขบ็ตจับกลุ่มละ 2 ตัว)',
        '4/4': 'simple quadruple: 4 จังหวะ จังหวะละตัวดำ', '6/8': 'compound duple: 2 จังหวะ จังหวะละตัวดำประจุด (เขบ็ตจับกลุ่มละ 3 ตัว)',
        '9/8': 'compound triple: 3 จังหวะ จังหวะละตัวดำประจุด', '3/8': 'เขบ็ต 1 ชั้น 3 ตัวต่อห้อง (ห้องสั้น ๆ นับ 1 จังหวะใหญ่หรือ 3 จังหวะย่อย)',
      };
      const TOTAL = { '2/4': 2, '3/4': 3, '4/4': 4, '6/8': 3, '9/8': 4.5, '3/8': 1.5 };
      const ts = pick(Object.keys(PAT)), notes = pick(PAT[ts]).map((x) => ({ ...x }));
      const compound = ['6/8', '9/8', '3/8'].includes(ts);
      // ตัวลวงที่ยาวเท่ากันมาก่อน (3/4 กับ 6/8) เพื่อให้ต้องดูการจับกลุ่มจริง
      const same = Object.keys(PAT).filter((x) => x !== ts && Math.abs(TOTAL[x] - TOTAL[ts]) < 1e-9);
      const wrong = [...same, ...others(ts, Object.keys(PAT).filter((x) => !same.includes(x)), 3)].slice(0, 3);
      const total = notes.reduce((s, x) => s + valOf(x), 0);
      return Q('จังหวะ', 'meter', 'ห้องเพลงนี้ (ไม่ได้เขียนอัตราจังหวะไว้) ควรใช้อัตราจังหวะใด ดูความยาวรวมและการจับกลุ่มของโน้ต',
        [ts, ...wrong],
        `ขั้นที่ 1 รวมความยาวของห้อง (นับตัวดำ = 1): ${notes.map((x) => beats(valOf(x))).join(' + ')} = ${beats(total)} จังหวะตัวดำ\nขั้นที่ 2 ดูการจับกลุ่ม: ${compound ? 'จังหวะหลักเป็นตัวดำประจุด หรือเขบ็ตจับกลุ่มละ 3 ตัว จึงเป็น compound time' : 'จังหวะหลักเป็นตัวดำ เขบ็ตจับกลุ่มละ 2 ตัว จึงเป็น simple time'}\nคำตอบ: ${ts} = ${INFO[ts]}`,
        wrong.map((w) => Math.abs(TOTAL[w] - total) < 1e-9 ? `${w} ยาวเท่ากัน แต่ ${INFO[w]} ซึ่งไม่ตรงกับการจับกลุ่มในภาพ` : `${w} ยาว ${beats(TOTAL[w])} จังหวะตัวดำ แต่ห้องนี้ยาว ${beats(total)}`),
        '3/4 กับ 6/8 ยาวเท่ากัน ต่างกันที่การจับกลุ่ม: 2+2+2 = 3/4 · 3+3 = 6/8',
        { n: { clef: 'treble', beam: true, ...(compound ? { groups: ['3/8'] } : {}), notes } });
    },

    /* ---------- จังหวะ: ประเภทของอัตราจังหวะ ---------- */
    tpMeterType() {
      const T = { '2/4': 'Simple duple', '2/2': 'Simple duple', '3/4': 'Simple triple', '3/8': 'Simple triple', '4/4': 'Simple quadruple', '6/8': 'Compound duple', '9/8': 'Compound triple', '12/8': 'Compound quadruple' };
      const TH = { 'Simple duple': 'Simple duple (ธรรมดา 2 จังหวะ)', 'Simple triple': 'Simple triple (ธรรมดา 3 จังหวะ)', 'Simple quadruple': 'Simple quadruple (ธรรมดา 4 จังหวะ)', 'Compound duple': 'Compound duple (ผสม 2 จังหวะ)', 'Compound triple': 'Compound triple (ผสม 3 จังหวะ)', 'Compound quadruple': 'Compound quadruple (ผสม 4 จังหวะ)' };
      const ts = pick(Object.keys(T)), [top] = ts.split('/').map(Number), right = T[ts];
      const compound = [6, 9, 12].includes(top);
      const wrong = others(right, Object.keys(TH), 3);
      const n = compound ? top / 3 : top;
      return Q('จังหวะ', 'meter', `อัตราจังหวะ ${ts} จัดเป็นอัตราจังหวะประเภทใด`, [TH[right], ...wrong.map((w) => TH[w])],
        `ขั้นที่ 1 ดูเลขบน ${top}: ${compound ? `เป็น 6, 9 หรือ 12 จึงเป็น compound (แต่ละจังหวะแบ่งย่อยเป็น 3)` : `เป็น 2, 3 หรือ 4 จึงเป็น simple (แต่ละจังหวะแบ่งย่อยเป็น 2)`}\nขั้นที่ 2 จำนวนจังหวะหลัก = ${compound ? `${top} ÷ 3 = ${n}` : n} → ${n === 2 ? 'duple' : n === 3 ? 'triple' : 'quadruple'}\nคำตอบ: ${TH[right]}`,
        wrong.map((w) => `${TH[w]} ต้องมี${w.startsWith('Simple') ? 'เลขบน 2, 3 หรือ 4' : 'เลขบน 6, 9 หรือ 12'} และนับได้ ${w.endsWith('duple') ? 2 : w.endsWith('triple') ? 3 : 4} จังหวะหลัก`),
        'เลขบน 2 3 4 = simple · 6 9 12 = compound แล้วหาร 3');
    },

    /* ---------- จังหวะ: รวมค่าโน้ต ---------- */
    tpNoteSum() {
      const pool = [['w', 0], ['h', 0], ['h', 1], ['q', 0], ['q', 1], ['8', 0]];
      const k = pick([2, 3]); const notes = [];
      for (let i = 0; i < k; i++) { const [d, dots] = pick(pool); notes.push(nt(pick(['G4', 'B4', 'D5']), d, dots ? { dots: 1 } : {})); }
      const sum = notes.reduce((s, x) => s + valOf(x), 0);
      const cands = [...new Set([sum + 1, sum - 1, sum + 0.5, sum - 0.5, sum * 2, sum + 2].filter((x) => x > 0 && Math.abs(x - sum) > 1e-9).map((x) => +x.toFixed(2)))];
      const wrong = shuffle(cands).slice(0, 3);
      return Q('จังหวะ', 'value', 'โน้ตทั้งหมดในภาพรวมกันยาวกี่จังหวะ (นับตัวดำ = 1 จังหวะ)', [beats(sum) + ' จังหวะ', ...wrong.map((x) => beats(x) + ' จังหวะ')],
        `${notes.map((x) => `${nameOf(x)} = ${beats(valOf(x))}`).join(' · ')}\nรวม ${notes.map((x) => beats(valOf(x))).join(' + ')} = ${beats(sum)} จังหวะ\n(จุดหลังโน้ตเพิ่มค่าครึ่งหนึ่งของโน้ตตัวนั้น)`,
        wrong.map((x) => (Math.abs(x - sum) === 0.5 || Math.abs(x - sum) === 1 ? `ต่างจากคำตอบ ${beats(Math.abs(x - sum))} จังหวะ ตรวจค่าของโน้ตประจุดอีกครั้ง` : `ผลรวมจริงคือ ${beats(sum)} ไม่ใช่ ${beats(x)}`)),
        'ตัวกลม 4 · ตัวขาว 2 · ตัวดำ 1 · เขบ็ต 1 ชั้น ½ · ประจุด ×1½',
        { n: { clef: 'treble', notes } });
    },

    /* ---------- จังหวะ: เรียงศัพท์ความเร็ว ---------- */
    tpTempoOrder() {
      const ALL = ['Largo', 'Adagio', 'Andante', 'Moderato', 'Allegro', 'Presto'];
      const MEAN = { Largo: 'ช้ามาก กว้าง ๆ', Adagio: 'ช้า', Andante: 'ช้าปานกลาง (ความเร็วแบบเดิน)', Moderato: 'ปานกลาง', Allegro: 'เร็ว ร่าเริง', Presto: 'เร็วมาก' };
      const pickN = shuffle(ALL).slice(0, 4).sort((a, b) => ALL.indexOf(a) - ALL.indexOf(b));
      const up = Math.random() < 0.6, right = (up ? pickN : [...pickN].reverse());
      const perms = new Set([right.join(' – ')]); const wrong = [];
      while (wrong.length < 3) { const p = shuffle(right).join(' – '); if (!perms.has(p)) { perms.add(p); wrong.push(p); } }
      return Q('จังหวะ', 'tempo', `ข้อใดเรียงศัพท์บอกความเร็วจาก${up ? 'ช้าที่สุดไปเร็วที่สุด' : 'เร็วที่สุดไปช้าที่สุด'}ได้ถูกต้อง`, [right.join(' – '), ...wrong],
        `ความหมาย: ${pickN.map((x) => `${x} = ${MEAN[x]}`).join(' · ')}\nลำดับมาตรฐานจากช้าไปเร็ว: Largo – Adagio – Andante – Moderato – Allegro – Presto`,
        wrong.map((w) => { const a = w.split(' – '); const i = a.findIndex((x, j) => x !== right[j]); return `ตำแหน่งที่ ${i + 1} ต้องเป็น ${right[i]} (${MEAN[right[i]]}) ไม่ใช่ ${a[i]}`; }),
        'ช้า → เร็ว: Largo Adagio Andante Moderato Allegro Presto');
    },

    /* ---------- ทำนอง: โน้ตตัวใดสูงที่สุด/ต่ำที่สุด (แบบตัวอย่างข้อสอบทางการ) ---------- */
    tpPitchHigh() {
      const clef = pick(['none', 'none', 'treble', 'bass']);
      const bottom = clef === 'bass' ? 'G2' : 'E4';
      const base = dIndex(bottom), poss = shuffle([...Array(13).keys()].map((i) => i - 2)).slice(0, 4);
      const notes = poss.map((p, i) => nt(fromDIndex(base + p), 'w', { txtAbove: String(i + 1) }));
      const high = Math.random() < 0.6, target = high ? Math.max(...poss) : Math.min(...poss), ans = poss.indexOf(target);
      const label = (i) => `ตัวที่ ${i + 1}`;
      const wrong = [0, 1, 2, 3].filter((i) => i !== ans);
      const name = (i) => (clef === 'none' ? '' : ` (${fromDIndex(base + poss[i]).replace(/\d/, '')})`);
      return Q('ทำนอง', 'pitch', `โน้ตตัวใดมีระดับเสียง${high ? 'สูง' : 'ต่ำ'}ที่สุด${clef === 'none' ? ' (บรรทัดห้าเส้นไม่มีกุญแจ ดูจากตำแหน่ง)' : clef === 'treble' ? ' (กุญแจซอล)' : ' (กุญแจฟา)'}`,
        [label(ans), ...wrong.map(label)],
        `ตำแหน่งบนบรรทัดห้าเส้นยิ่งสูง เสียงยิ่งสูง ${clef === 'none' ? 'แม้ไม่มีกุญแจจะบอกชื่อโน้ตไม่ได้ แต่ยังเทียบสูงต่ำได้' : 'กุญแจไม่เปลี่ยนหลักนี้'}\n${poss.map((p, i) => `ตัวที่ ${i + 1} อยู่${POS_TH(p)}${name(i)}`).join('\n')}\nตัวที่${high ? 'สูง' : 'ต่ำ'}ที่สุดคือตัวที่ ${ans + 1}`,
        wrong.map((i) => `ตัวที่ ${i + 1} อยู่${POS_TH(poss[i])} ซึ่ง${poss[i] < target ? 'ต่ำกว่า' : 'สูงกว่า'}ตัวที่ ${ans + 1}`),
        'นับเส้นและช่องจากล่างขึ้นบน ยิ่งนับได้มากยิ่งสูง',
        { n: { clef, notes } });
    },

    /* ---------- ทำนอง: บันไดเสียงคู่สัมพันธ์ ---------- */
    tpRelKey() {
      const ks = KEYS.filter((k) => k.n <= 5), k = pick(ks), toMinor = Math.random() < 0.55;
      const maj = (x) => pretty(x.major) + ' major', min = (x) => pretty(x.minor) + ' minor';
      const right = toMinor ? min(k) : maj(k);
      const wrongKeys = shuffle(ks.filter((x) => x !== k)).slice(0, 3);
      const sig = k.n === 0 ? 'ไม่มีชาร์ปหรือแฟลต' : `มี${k.type === '#' ? 'ชาร์ป' : 'แฟลต'} ${k.n} ตัว`;
      return Q('ทำนอง', 'scale', toMinor ? `บันไดเสียงไมเนอร์คู่สัมพันธ์ (relative minor) ของ ${maj(k)} คือข้อใด` : `บันไดเสียงเมเจอร์คู่สัมพันธ์ (relative major) ของ ${min(k)} คือข้อใด`,
        [right, ...wrongKeys.map((x) => (toMinor ? min(x) : maj(x)))],
        `บันไดเสียงคู่สัมพันธ์ใช้เครื่องหมายประจำกุญแจชุดเดียวกัน (${sig})\nไมเนอร์คู่สัมพันธ์อยู่ต่ำกว่าเมเจอร์ 3 ครึ่งเสียง (ขั้นที่ 6 ของเมเจอร์)\n${maj(k)} ↔ ${min(k)}`,
        wrongKeys.map((x) => `${toMinor ? min(x) : maj(x)} คู่กับ ${toMinor ? maj(x) : min(x)}`),
        'เมเจอร์ลงมา 3 ครึ่งเสียง = ไมเนอร์คู่สัมพันธ์');
    },

    /* ---------- เสียงประสาน: คอร์ดบนขั้นต่าง ๆ ของบันไดเสียงเมเจอร์ ---------- */
    tpKeyChord() {
      const tonic = pick(['C4', 'G4', 'D4', 'A3', 'F4', 'Bb3', 'Eb4']);
      const scale = [tonic, ...[['M', 2], ['M', 3], ['P', 4], ['P', 5], ['M', 6], ['M', 7]].map(([q, n]) => addInterval(tonic, q, n))];
      if (scale.some((x) => !x)) return GEN.tpKeyChord();
      const NUM = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], QUAL = ['major', 'minor', 'minor', 'major', 'major', 'minor', 'diminished'];
      const nm = (s) => pretty(s.replace(/-?\d+$/, ''));
      const triadOf = (d) => [scale[d % 7], scale[(d + 2) % 7], scale[(d + 4) % 7]].map(nm).join(' – ');
      const deg = pick([0, 3, 4, 1, 5]);
      const wrongDeg = shuffle([0, 1, 2, 3, 4, 5].filter((x) => x !== deg)).slice(0, 3);
      const key = nm(tonic) + ' major';
      return Q('เสียงประสาน', 'chord', `ในบันไดเสียง ${key} คอร์ด ${NUM[deg]} ประกอบด้วยโน้ตใด`, [triadOf(deg), ...wrongDeg.map(triadOf)],
        `ขั้นที่ 1 เขียนบันไดเสียง ${key}: ${scale.map(nm).join(' ')}\nขั้นที่ 2 คอร์ด ${NUM[deg]} สร้างบนขั้นที่ ${deg + 1} โดยเลือกโน้ตเว้นตัว (ขั้น ${deg + 1}–${((deg + 2) % 7) + 1}–${((deg + 4) % 7) + 1})\nคำตอบ: ${triadOf(deg)} เป็นคอร์ด ${QUAL[deg]}`,
        wrongDeg.map((d) => `${triadOf(d)} คือคอร์ด ${NUM[d]} (สร้างบนขั้นที่ ${d + 1})`),
        'ตัวเลขโรมันใหญ่ = major (I IV V) · ตัวเล็ก = minor (ii iii vi)',
        { img: [{ cap: `คอร์ด ${NUM[deg]} ใน ${key}`, n: { clef: 'treble', notes: [{ keys: M.triad(scale[deg], TQ[QUAL[deg]]), dur: 'w' }] } }] });
    },

    /* ---------- เสียงประสาน: การจบประโยค ---------- */
    tpCadence() {
      const tonic = pick(['C4', 'G4', 'D4', 'F4']);
      const scale = [tonic, ...[['M', 2], ['M', 3], ['P', 4], ['P', 5], ['M', 6], ['M', 7]].map(([q, n]) => addInterval(tonic, q, n))];
      const nm = (s) => pretty(s.replace(/-?\d+$/, ''));
      const QUAL = ['major', 'minor', 'minor', 'major', 'major', 'minor', 'diminished'];
      const chName = (d) => `${nm(scale[d])} ${QUAL[d]}`;
      const TYPES = [
        { name: 'Perfect cadence (V – I)', pair: [4, 0], why: 'จบด้วย V ไป I ให้ความรู้สึกจบสมบูรณ์' },
        { name: 'Plagal cadence (IV – I)', pair: [3, 0], why: 'จบด้วย IV ไป I ฟังนุ่มคล้ายคำว่า “อาเมน”' },
        { name: 'Imperfect cadence (จบที่ V)', pair: [pick([0, 1, 3]), 4], why: 'จบที่คอร์ด V ฟังค้างเหมือนคำถาม' },
        { name: 'Interrupted cadence (V – vi)', pair: [4, 5], why: 'V ไม่ไป I ตามที่หูคาด แต่ไป vi' },
      ];
      const t = pick(TYPES), [a, b] = t.pair, key = nm(tonic) + ' major';
      const NUM = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
      const tri = (d) => M.triad(scale[d], TQ[QUAL[d]]);
      return Q('เสียงประสาน', 'cadence', `ในคีย์ ${key} วลีเพลงจบด้วยคอร์ด ${chName(a)} ไปคอร์ด ${chName(b)} เป็นการจบประโยค (cadence) แบบใด`,
        [t.name, ...TYPES.filter((x) => x !== t).map((x) => x.name)],
        `ขั้นที่ 1 หาตำแหน่งคอร์ดในคีย์ ${key}: ${chName(a)} = ${NUM[a]} · ${chName(b)} = ${NUM[b]}\nขั้นที่ 2 ${NUM[a]} → ${NUM[b]} คือ ${t.name}: ${t.why}`,
        TYPES.filter((x) => x !== t).map((x) => `${x.name.split(' (')[0]} ต้องเป็น ${x.pair[1] === 4 && x.name.startsWith('Imperfect') ? 'คอร์ดใดก็ได้ไป V' : NUM[x.pair[0]] + ' → ' + NUM[x.pair[1]]}`),
        'จบที่ I = จบสนิท (V–I, IV–I) · จบที่ V = ค้าง · V–vi = ผิดคาด',
        { img: [{ cap: `${NUM[a]} → ${NUM[b]} ใน ${key}`, n: { clef: 'treble', notes: [{ keys: tri(a), dur: 'h' }, { keys: tri(b), dur: 'h' }] } }] });
    },

    /* ---------- ลักษณะของเสียง: ความถี่และช่วงทบ ---------- */
    tpFreq() {
      const base = pick([{ n: 'A4', f: 440 }, { n: 'A4', f: 440 }, { n: 'C4', f: 262 }]);
      const letter = base.n[0], oct = +base.n[1], shift = pick([1, -1, 2, -1, 1]);
      const target = letter + (oct + shift), f = base.f * Math.pow(2, shift);
      const cands = [...new Set([base.f * 2, base.f / 2, base.f * 4, base.f / 4, base.f + 100, base.f * 3, base.f + base.f / 2].filter((x) => Math.abs(x - f) > 1e-9))];
      const wrong = shuffle(cands).slice(0, 3);
      const fmt = (x) => (Number.isInteger(x) ? x : x.toFixed(1)) + ' Hz';
      return Q('ลักษณะของเสียง', 'props', `ถ้าโน้ต ${base.n} มีความถี่ ${base.f} Hz โน้ต ${target} มีความถี่ประมาณเท่าใด`, [fmt(f), ...wrong.map(fmt)],
        `โน้ตชื่อเดียวกันที่ห่างกัน 1 ช่วงทบ (octave) มีความถี่ต่างกัน 2 เท่า: สูงขึ้น 1 ช่วงทบ = ×2 · ต่ำลง 1 ช่วงทบ = ÷2\n${base.n} → ${target} ${shift > 0 ? 'สูงขึ้น' : 'ต่ำลง'} ${Math.abs(shift)} ช่วงทบ = ${base.f} ${shift > 0 ? '×' : '÷'} ${Math.pow(2, Math.abs(shift))} = ${fmt(f)}`,
        wrong.map((x) => `${fmt(x)} ${x === base.f * 2 ? `คือสูงขึ้น 1 ช่วงทบ (${letter}${oct + 1})` : x === base.f / 2 ? `คือต่ำลง 1 ช่วงทบ (${letter}${oct - 1})` : x === base.f * 4 ? `คือสูงขึ้น 2 ช่วงทบ (${letter}${oct + 2})` : x === base.f / 4 ? `คือต่ำลง 2 ช่วงทบ (${letter}${oct - 2})` : 'ช่วงทบต้องคูณหรือหารด้วย 2 ไม่ใช่บวกหรือคูณ 3'}`),
        'ขึ้น 1 octave ×2 · ลง 1 octave ÷2');
    },

    /* ---------- ลักษณะของเสียง: ความดัง–เบา ---------- */
    tpDynOrder() {
      const ALL = ['pp', 'p', 'mp', 'mf', 'f', 'ff'];
      const MEAN = { pp: 'pianissimo เบามาก', p: 'piano เบา', mp: 'mezzo piano เบาปานกลาง', mf: 'mezzo forte ดังปานกลาง', f: 'forte ดัง', ff: 'fortissimo ดังมาก' };
      if (Math.random() < 0.45) {
        const set = shuffle(ALL).slice(0, 4), soft = Math.random() < 0.5;
        const ans = set.reduce((a, b) => ((ALL.indexOf(b) < ALL.indexOf(a)) === soft ? b : a));
        const wrong = set.filter((x) => x !== ans);
        return Q('ลักษณะของเสียง', 'dyn', `เครื่องหมายใด${soft ? 'เบา' : 'ดัง'}ที่สุด`, [ans, ...wrong],
          `${set.map((x) => `${x} = ${MEAN[x]}`).join(' · ')}\nเรียงจากเบาไปดัง: pp – p – mp – mf – f – ff จึงตอบ ${ans}`,
          wrong.map((x) => `${x} = ${MEAN[x]} ${soft ? 'ดังกว่า' : 'เบากว่า'} ${ans}`), 'p = เบา · f = ดัง · m = ปานกลาง · ซ้ำตัว = มาก');
      }
      const pickN = shuffle(ALL).slice(0, 4).sort((a, b) => ALL.indexOf(a) - ALL.indexOf(b));
      const right = pickN.join(' – '); const seen = new Set([right]); const wrong = [];
      while (wrong.length < 3) { const p = shuffle(pickN).join(' – '); if (!seen.has(p)) { seen.add(p); wrong.push(p); } }
      return Q('ลักษณะของเสียง', 'dyn', 'ข้อใดเรียงเครื่องหมายความดัง–เบาจากเบาที่สุดไปดังที่สุดได้ถูกต้อง', [right, ...wrong],
        `${pickN.map((x) => `${x} = ${MEAN[x]}`).join(' · ')}\nลำดับเต็มจากเบาไปดัง: pp – p – mp – mf – f – ff`,
        wrong.map((w) => { const a = w.split(' – '); const i = a.findIndex((x, j) => x !== pickN[j]); return `ตำแหน่งที่ ${i + 1} ต้องเป็น ${pickN[i]} ไม่ใช่ ${a[i]}`; }),
        'mezzo อยู่ตรงกลางเสมอ: p < mp < mf < f');
    },
  };
  Object.assign(M.GEN, GEN);
})();
