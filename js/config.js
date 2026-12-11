/* =========================================================
   config.js — ตั้งค่าการเชื่อมต่อ Supabase
   ว่างไว้ = โหมดออฟไลน์ (เก็บข้อมูลในเบราว์เซอร์เครื่องนี้ เหมือนต้นแบบ)
   ใส่ค่า = โหมดออนไลน์ (ดูค่าได้ที่ Supabase → Project Settings → API)
   anonKey เป็นคีย์สาธารณะที่ออกแบบมาให้อยู่ในหน้าเว็บได้ (ข้อมูลถูกป้องกันด้วย Row Level Security)
   payments = ปุ่มสมัครสมาชิกและจ่ายเงินออนไลน์ (Stripe + PromptPay) เปลี่ยนเป็น true เมื่อทำตาม docs/payments-setup.md ครบและทดสอบผ่านแล้วเท่านั้น
   ========================================================= */
window.CLARINERD_CONFIG = {
  payments: false,
  // โดเนท (ไม่บังคับ) ตั้งแต่ 11 ธ.ค. 2569 เว็บใช้ฟรีทุกคอร์ส: ใส่ลิงก์หน้าโดเนทของครูดรีมที่คนทั่วไปเปิดได้ (รูปแบบ https://ezdn.app/ชื่อ) · ว่าง = ไม่แสดงปุ่มโดเนท
  donateLink: 'https://ezdn.app/clarinerdth', // หน้ารับเงินของดรีม (อ่านจากหน้า EasyDonate ของดรีม 11 ธ.ค. 2569)
  donateName: 'Easy Donate',
  supabaseUrl: 'https://pavchyapgiwapqzxzwgu.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBhdmNoeWFwZ2l3YXBxenh6d2d1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQxMTY1MjYsImV4cCI6MjEwOTY5MjUyNn0.fGX3xPlH7d15lwB5Av-mi8adGCTZQZ8X9_pRSrS_LZI',
};
