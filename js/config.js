/* =========================================================
   config.js — ตั้งค่าการเชื่อมต่อ Supabase
   ว่างไว้ = โหมดออฟไลน์ (เก็บข้อมูลในเบราว์เซอร์เครื่องนี้ เหมือนต้นแบบ)
   ใส่ค่า = โหมดออนไลน์ (ดูค่าได้ที่ Supabase → Project Settings → API)
   anonKey เป็นคีย์สาธารณะที่ออกแบบมาให้อยู่ในหน้าเว็บได้ (ข้อมูลถูกป้องกันด้วย Row Level Security)
   payments = ปุ่มและลิงก์ทั่วเว็บพาคนไปสมัครและจ่ายในเว็บ (QR พร้อมเพย์ + ตรวจสลิป) แทนการทัก LINE เปลี่ยนเป็น true เมื่อทำตาม docs/payments-setup.md ครบและดรีมทดลองจ่ายจริงผ่านแล้วเท่านั้น
   guard = จำกัดเครื่องต่อรหัส (รหัส 1 รหัส ใช้ได้ 1 คน) เปลี่ยนเป็น true หลังรัน supabase/guard.sql แล้วเท่านั้น
   ========================================================= */
window.CLARINERD_CONFIG = {
  payments: false,
  guard: false,
  // โดเนท: ปิดแล้ว ดรีมสั่ง 27 ธ.ค. 2569 ว่าไม่ต้องมีโดเนท เปลี่ยนเป็นสมาชิกรายเดือน (ราคาอยู่ที่ data/site.js ตอนนี้ 239 บาท) · ว่าง = ไม่แสดงปุ่มโดเนททั้งเว็บ
  // หน้า Easy Donate เดิมของดรีมคือ https://ezdn.app/clarinerdth (เก็บไว้เผื่อดรีมเปลี่ยนใจ อย่าใส่กลับเองโดยไม่ถาม)
  donateLink: '',
  donateName: 'Easy Donate',
  supabaseUrl: 'https://pavchyapgiwapqzxzwgu.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBhdmNoeWFwZ2l3YXBxenh6d2d1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQxMTY1MjYsImV4cCI6MjEwOTY5MjUyNn0.fGX3xPlH7d15lwB5Av-mi8adGCTZQZ8X9_pRSrS_LZI',
};
