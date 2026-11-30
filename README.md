# 📱 ระบบตรวจสอบบิลและยอดหนี้ชำระ (Bill & Debt Tracking System)

เว็บแอปพลิเคชันสำหรับตรวจสอบยอดหนี้ค้างชำระ ตรวจสอบรอบบิลที่ค้างจ่าย และดูประวัติบิลที่ชำระเงินแล้วผ่านเบอร์โทรศัพท์ พร้อมระบบบริหารจัดการบิลสำหรับผู้ดูแลระบบ (Admin) รองรับฐานข้อมูล **Supabase** และพร้อม Deploy บน **Vercel** ด้วย `git push` ทันที

---

## 🌟 ฟีเจอร์การทำงานหลัก

### 1. ฝั่งผู้ใช้งานทั่วไป (User View)
- 🔍 **ค้นหาด้วยเบอร์โทรศัพท์**: กรอกเบอร์โทร (รองรับทั้งแบบมีขีด เช่น `081-234-5678` หรือไม่มีขีด)
- 💰 **แสดงยอดหนี้ชำระ**: แสดงยอดรวมหนี้ค้างชำระทั้งหมดอย่างชัดเจน
- ⚠️ **แสดงเดือนที่ค้างจ่าย**: แสดงรายการรอบบิลที่ยังไม่ชำระ พร้อมระบุเดือน วันครบกำหนด และจำนวนเงิน
- 📜 **ประวัติการชำระเงิน**: แสดงรอบบิลที่จ่ายไปแล้ว วันเวลาที่ชำระ และช่องทางการชำระเงิน
- 🧪 **ปุ่มทดสอบตัวอย่าง (1-2 ตัวอย่างตามโจทย์)**:
  - **ตัวอย่างที่ 1 คุณสมชาย ใจดี (`081-234-5678`)**: มีรายการค้างชำระ 2 เดือน (มีนาคม, เมษายน 2569) และจ่ายแล้ว 2 เดือน (มกราคม, กุมภาพันธ์ 2569)
  - **ตัวอย่างที่ 2 คุณวิภาดา มีสุข (`089-876-5432`)**: จ่ายครบทุกงวด ไม่มีหนี้ค้างชำระ

### 2. ฝั่งผู้ดูแลระบบ (Admin View)
- 🔒 **ระบบความปลอดภัย PIN**: เข้าใช้งานด้วย PIN (ค่าเริ่มต้น: `1234` หรือกดปุ่มทดลองเข้าสู่ระบบด่วน)
- 📊 **สถิติภาพรวม**: ยอดบิลทั้งหมด, ยอดหนี้ค้างชำระรวม, ยอดที่ชำระแล้วรวม
- ➕ **เพิ่มบิลใหม่**: เพิ่มรายการบิล กำหนดชื่อลูกค้า เบอร์โทร รอบบิล วันครบกำหนด จำนวนเงิน และสถานะ
- 🔄 **เปลี่ยนสถานะบิล**: สลับสถานะระหว่าง "ค้างชำระ" และ "ชำระแล้ว" ได้ใน 1 คลิก พร้อมบันทึกวันเวลา
- 🗑️ **ลบบิล**: จัดการลบรายการบิลที่ไม่ต้องการ
- 🔁 **รีเซ็ตข้อมูลตัวอย่าง**: คืนค่ากลับสู่ตัวอย่าง 1-2 รายการได้ตลอดเวลา

---

## 🛠️ เทคโนโลยีที่ใช้
- **Framework**: Next.js (App Router, Turbopack, TypeScript)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL + Row Level Security) พร้อมโหมด Demo LocalStorage สำรอง
- **Hosting**: Vercel Ready

---

## 🚀 การรันโปรเจกต์ในเครื่อง (Local Development)

```bash
# 1. ติดตั้ง Dependencies (ถ้ายังไม่ได้ติดตั้ง)
npm install

# 2. รันเซิร์ฟเวอร์สำหรับพัฒนา
npm run dev
```

เปิดเบราว์เซอร์ไปที่ [http://localhost:3000](http://localhost:3000)

> **หมายเหตุ**: เว็บไซต์สามารถทำงานได้ทันทีแม้ยังไม่ได้ต่อ Supabase (จะทำงานในโหมด Demo LocalStorage พร้อมข้อมูลตัวอย่าง 1-2 รายการ)

---

## 🗄️ การตั้งค่าฐานข้อมูล Supabase

1. ไปที่ [Supabase.com](https://supabase.com) แล้วสร้างโปรเจกต์ใหม่ (**New Project**)
2. ไปที่เมนู **SQL Editor** ในแดชบอร์ด Supabase
3. เปิดไฟล์ `supabase-schema.sql` ในโปรเจกต์นี้ คัดลอกโค้ดทั้งหมดไปวางใน SQL Editor แล้วกด **Run**
4. ไปที่เมนู **Project Settings** > **API** แล้วคัดลอก:
   - **Project URL**
   - **anon / public Key**
5. สร้างไฟล์ `.env.local` ในโฟลเดอร์หลักของโปรเจกต์:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```
6. รีสตาร์ท `npm run dev` หน้าเว็บจะแสดงป้าย `Supabase Connected` ทันที

---

## 🌐 การ Deploy บน Vercel ด้วย Git Push

Next.js ได้รับการออกแบบให้ Deploy บน Vercel ได้อย่างสะดวกและรวดเร็วที่สุด:

### ขั้นตอนที่ 1: Push โค้ดขึ้น GitHub
```bash
git add .
git commit -m "feat: bill and debt checking application"
git remote add origin https://github.com/YOUR_USERNAME/billnumber.git
git branch -M main
git push -u origin main
```

### ขั้นตอนที่ 2: นำเข้าโปรเจกต์บน Vercel
1. เข้าไปที่ [Vercel.com](https://vercel.com) แล้วล็อกอินด้วย GitHub
2. กดปุ่ม **Add New...** > **Project**
3. เลือก Repository `billnumber` ที่เพิ่ง Push ขึ้นไป แล้วคลิก **Import**

### ขั้นตอนที่ 3: ตั้งค่า Environment Variables บน Vercel
ในหน้า **Configure Project** ก่อนกด Deploy ให้เปิดหัวข้อ **Environment Variables** แล้วใส่ 2 ค่านี้:
| Key | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL ของโปรเจกต์ Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon public key ของ Supabase |

*(หากยังไม่มี Supabase สามารถ Deploy ได้เลย ระบบจะทำงานด้วยข้อมูลตัวอย่างในตัวทันที)*

4. กดปุ่ม **Deploy** ระบบ Vercel จะทำการ Build และสร้าง URL สำหรับเข้าใช้งานให้ทันที!
