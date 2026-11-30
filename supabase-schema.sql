-- ==============================================================================
-- ฐานข้อมูลระบบตรวจสอบบิลและยอดหนี้ชำระ (Bill & Debt Checking System)
-- รองรับการรันบน Supabase SQL Editor
-- ==============================================================================

-- 1. สร้างตาราง customers (ข้อมูลลูกค้า)
CREATE TABLE IF NOT EXISTS public.customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. สร้างตาราง bills (ข้อมูลบิลและยอดชำระ)
CREATE TABLE IF NOT EXISTS public.bills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_phone VARCHAR(20) NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    billing_month VARCHAR(50) NOT NULL,      -- เช่น "มีนาคม 2569"
    amount NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    due_date DATE NOT NULL,                  -- วันครบกำหนดชำระ เช่น 2026-03-25
    status VARCHAR(20) NOT NULL DEFAULT 'unpaid', -- 'unpaid' (ค้างชำระ) หรือ 'paid' (ชำระแล้ว)
    paid_at TIMESTAMPTZ,                     -- วันเวลาที่ชำระ
    note TEXT,                               -- หมายเหตุ
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- สร้าง Index เพื่อให้ค้นหาด้วยเบอร์โทรได้อย่างรวดเร็ว
CREATE INDEX IF NOT EXISTS idx_bills_customer_phone ON public.bills(customer_phone);
CREATE INDEX IF NOT EXISTS idx_bills_status ON public.bills(status);

-- 3. ตั้งค่า Row Level Security (RLS)
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bills ENABLE ROW LEVEL SECURITY;

-- นโยบาย RLS สำหรับ customers (เปิดให้อ่านและเขียนผ่าน Anon Key ได้)
CREATE POLICY "Allow public read customers" 
    ON public.customers FOR SELECT 
    USING (true);

CREATE POLICY "Allow public insert customers" 
    ON public.customers FOR INSERT 
    WITH CHECK (true);

CREATE POLICY "Allow public update customers" 
    ON public.customers FOR UPDATE 
    USING (true);

-- นโยบาย RLS สำหรับ bills (เปิดให้อ่านและเขียนผ่าน Anon Key ได้)
CREATE POLICY "Allow public read bills" 
    ON public.bills FOR SELECT 
    USING (true);

CREATE POLICY "Allow public insert bills" 
    ON public.bills FOR INSERT 
    WITH CHECK (true);

CREATE POLICY "Allow public update bills" 
    ON public.bills FOR UPDATE 
    USING (true);

CREATE POLICY "Allow public delete bills" 
    ON public.bills FOR DELETE 
    USING (true);

-- ==============================================================================
-- 4. ข้อมูลตัวอย่าง 2 ตัวอย่าง (Sample Data)
-- ==============================================================================

-- ลูกค้าตัวอย่าง 2 ราย
INSERT INTO public.customers (phone, name) VALUES
('0812345678', 'สมชาย ใจดี'),
('0898765432', 'วิภาดา มีสุข')
ON CONFLICT (phone) DO UPDATE SET name = EXCLUDED.name;

-- ล้างข้อมูลบิลตัวอย่างเดิมก่อนใส่ใหม่เพื่อป้องกันข้อมูลซ้ำซ้อน
DELETE FROM public.bills WHERE customer_phone IN ('0812345678', '0898765432');

-- ตัวอย่างที่ 1: คุณสมชาย ใจดี (เบอร์ 0812345678)
-- มีประวัติจ่ายแล้ว 2 เดือน (มกราคม, กุมภาพันธ์) และมียอดค้างชำระ 2 เดือน (มีนาคม, เมษายน)
INSERT INTO public.bills (customer_phone, customer_name, billing_month, amount, due_date, status, paid_at, note) VALUES
('0812345678', 'สมชาย ใจดี', 'มกราคม 2569', 650.00, '2026-01-25', 'paid', '2026-01-22 14:15:00+07', 'ชำระผ่านพร้อมเพย์'),
('0812345678', 'สมชาย ใจดี', 'กุมภาพันธ์ 2569', 720.00, '2026-02-25', 'paid', '2026-02-20 10:40:00+07', 'ชำระผ่านบัตรเครดิต'),
('0812345678', 'สมชาย ใจดี', 'มีนาคม 2569', 680.00, '2026-03-25', 'unpaid', NULL, 'เกินกำหนดชำระ'),
('0812345678', 'สมชาย ใจดี', 'เมษายน 2569', 650.00, '2026-04-25', 'unpaid', NULL, 'รอบบิลล่าสุด');

-- ตัวอย่างที่ 2: คุณวิภาดา มีสุข (เบอร์ 0898765432)
-- ไม่มีหนี้ค้างชำระ (ชำระแล้วทุกงวด)
INSERT INTO public.bills (customer_phone, customer_name, billing_month, amount, due_date, status, paid_at, note) VALUES
('0898765432', 'วิภาดา มีสุข', 'มีนาคม 2569', 499.00, '2026-03-20', 'paid', '2026-03-18 16:30:00+07', 'ชำระผ่าน Mobile Banking'),
('0898765432', 'วิภาดา มีสุข', 'เมษายน 2569', 499.00, '2026-04-20', 'paid', '2026-04-19 11:20:00+07', 'ชำระผ่าน Mobile Banking');
