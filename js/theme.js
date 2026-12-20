/* =========================================================
   theme.js — โหมดสว่าง / โหมดมืด (19 ธ.ค. 2569)
   ค่าเริ่มต้นเป็นโหมดสว่าง (20 ธ.ค. 2569 ดรีมให้คล้าย goarno.io ที่สุด) ผู้ใช้กดปุ่มสลับเป็นโหมดมืดได้ ระบบจำไว้ในเครื่องนั้น (localStorage cn_theme)
   เปลี่ยนค่าเริ่มต้นกลับเป็นโหมดมืด: แก้เงื่อนไข !=='dark' เป็น ==='light' ในบรรทัดสคริปต์ของ index.html และ tools/build_pages.js
   <html data-theme="light"> ถูกตั้งตั้งแต่ก่อนวาดหน้า โดยบรรทัดสคริปต์สั้น ๆ ใน <head> ของ index.html และหน้าคอร์ส (กันหน้ากะพริบ)
   ปุ่มสลับ: ทุกปุ่มที่มี data-theme-toggle · ไฟล์นี้เติมปุ่มให้แถบบนของทุกหน้าที่ยังไม่มีปุ่ม
   สีของโหมดสว่างอยู่ใน css/light.css
   ========================================================= */
(() => {
  const KEY = 'cn_theme', root = document.documentElement;
  try { if (!root.dataset.theme && localStorage.getItem(KEY) !== 'dark') root.dataset.theme = 'light'; } catch (e) { root.dataset.theme = 'light'; } // หน้าที่ไม่มีบรรทัดสคริปต์ใน <head>
  const get = () => (root.dataset.theme === 'light' ? 'light' : 'dark');
  const label = () => (get() === 'light' ? 'โหมดมืด' : 'โหมดสว่าง'); // ชื่อปุ่มคือโหมดที่จะเปลี่ยนไป
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  const paint = () => {
    // ปุ่มในแถบบนเป็นไอคอน (ที่แคบ) ปุ่มในเมนูเป็นข้อความ
    document.querySelectorAll('[data-theme-toggle]').forEach((b) => { if (b.classList.contains('theme-ico')) b.innerHTML = get() === 'light' ? MOON : SUN; else b.textContent = label(); b.setAttribute('aria-label', 'เปลี่ยนเป็น' + label()); b.title = 'เปลี่ยนเป็น' + label(); });
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = get() === 'light' ? '#f5f6f4' : '#0b0b0d';
  };
  const set = (t) => { if (t === 'light') root.dataset.theme = 'light'; else delete root.dataset.theme; try { localStorage.setItem(KEY, t); } catch (e) { /* จำไม่ได้ก็ใช้ได้เฉพาะรอบนี้ */ } paint(); };
  window.CN_THEME = { get, set, label, toggle: () => set(get() === 'light' ? 'dark' : 'light') };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-theme-toggle]'); if (b) { e.preventDefault(); window.CN_THEME.toggle(); } });
  /* เติมปุ่มให้แถบบนที่ยังไม่มี (หน้าสาธารณะ หน้าครู และหน้าเดิมใน app.js) */
  const inject = () => {
    if (/^#\/play/.test(location.hash)) return paint(); // ระหว่างทำโจทย์ไม่ใส่ปุ่ม แถบบนมีที่น้อยและไม่ควรมีอะไรดึงสายตา
    document.querySelectorAll('header.top').forEach((h) => {
      if (h.querySelector('[data-theme-toggle]')) return;
      const navs = h.querySelectorAll('nav'), nav = navs[navs.length - 1]; if (!nav) return;
      const b = document.createElement('button'); b.className = 'theme-ico'; b.type = 'button'; b.setAttribute('data-theme-toggle', '');
      const out = nav.querySelector('[data-act="logout"]'); if (out) nav.insertBefore(b, out); else nav.appendChild(b);
    });
    paint();
  };
  const start = () => { inject(); const app = document.getElementById('app'); if (app && window.MutationObserver) new MutationObserver(inject).observe(app, { childList: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
