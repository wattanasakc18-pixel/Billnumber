'use client';

import React, { useState } from 'react';
import { X, Database, Copy, Check, Terminal, Globe, Cloud, Sparkles, BookOpen } from 'lucide-react';

interface SupabaseGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDbConnected: boolean;
}

export const SupabaseGuideModal: React.FC<SupabaseGuideModalProps> = ({
  isOpen,
  onClose,
  isDbConnected,
}) => {
  const [activeTab, setActiveTab] = useState<'supabase' | 'vercel' | 'sql'>('supabase');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const sqlSample = `-- 1. รันสคริปต์นี้ใน Supabase SQL Editor
CREATE TABLE IF NOT EXISTS public.customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.bills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_phone VARCHAR(20) NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    billing_month VARCHAR(50) NOT NULL,
    amount NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    due_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'unpaid',
    paid_at TIMESTAMPTZ,
    note TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS & Security
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read customers" ON public.customers FOR SELECT USING (true);
CREATE POLICY "Allow public insert customers" ON public.customers FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read bills" ON public.bills FOR SELECT USING (true);
CREATE POLICY "Allow public insert bills" ON public.bills FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update bills" ON public.bills FOR UPDATE USING (true);
CREATE POLICY "Allow public delete bills" ON public.bills FOR DELETE USING (true);

-- ข้อมูลตัวอย่าง 1-2 รายการ
INSERT INTO public.customers (phone, name) VALUES
('0812345678', 'สมชาย ใจดี'),
('0898765432', 'วิภาดา มีสุข')
ON CONFLICT (phone) DO NOTHING;

INSERT INTO public.bills (customer_phone, customer_name, billing_month, amount, due_date, status, paid_at, note) VALUES
('0812345678', 'สมชาย ใจดี', 'มกราคม 2569', 650.00, '2026-01-25', 'paid', '2026-01-22 14:15:00+07', 'ชำระผ่านพร้อมเพย์'),
('0812345678', 'สมชาย ใจดี', 'กุมภาพันธ์ 2569', 720.00, '2026-02-25', 'paid', '2026-02-20 10:40:00+07', 'ชำระผ่านบัตรเครดิต'),
('0812345678', 'สมชาย ใจดี', 'มีนาคม 2569', 680.00, '2026-03-25', 'unpaid', NULL, 'เกินกำหนดชำระ'),
('0812345678', 'สมชาย ใจดี', 'เมษายน 2569', 650.00, '2026-04-25', 'unpaid', NULL, 'รอบบิลล่าสุด'),
('0898765432', 'วิภาดา มีสุข', 'มีนาคม 2569', 499.00, '2026-03-20', 'paid', '2026-03-18 16:30:00+07', 'ชำระผ่าน Mobile Banking'),
('0898765432', 'วิภาดา มีสุข', 'เมษายน 2569', 499.00, '2026-04-20', 'paid', '2026-04-19 11:20:00+07', 'ชำระผ่าน Mobile Banking');`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(sqlSample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden animate-in fade-in-50 zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base">คู่มือการเชื่อมต่อ Supabase & Deploy Vercel</h3>
              <p className="text-xs text-slate-400">
                สถานะปัจจุบัน:{' '}
                {isDbConnected ? (
                  <span className="text-emerald-400 font-semibold">เชื่อมต่อ Supabase แล้ว</span>
                ) : (
                  <span className="text-amber-400 font-semibold">Demo Mode (รันในเบราว์เซอร์ได้ทันที)</span>
                )}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-2">
          <button
            onClick={() => setActiveTab('supabase')}
            className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'supabase'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Cloud className="w-4 h-4" />
            <span>1. ตั้งค่า Supabase</span>
          </button>
          <button
            onClick={() => setActiveTab('sql')}
            className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'sql'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>2. SQL Schema</span>
          </button>
          <button
            onClick={() => setActiveTab('vercel')}
            className={`pb-3 px-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'vercel'
                ? 'border-blue-600 text-blue-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>3. Deploy บน Vercel</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[65vh] overflow-y-auto text-sm text-slate-700 space-y-4">
          {activeTab === 'supabase' && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                <h4 className="font-bold text-emerald-900 text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  ขั้นตอนเชื่อมต่อฐานข้อมูล Supabase
                </h4>
                <p className="text-xs text-emerald-800 mt-1">
                  เว็บนี้ออกแบบให้ทำงานได้ทั้งแบบ Demo (โดยไม่ต้องต่อ DB ก็ใช้งานได้ทันที) และเมื่อเชื่อมต่อ Supabase ข้อมูลจะซิงค์ขึ้น Cloud ทันที!
                </p>
              </div>

              <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-600">
                <li>
                  ไปที่{' '}
                  <a
                    href="https://supabase.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-600 font-semibold underline"
                  >
                    Supabase.com
                  </a>{' '}
                  และสร้างโปรเจกต์ใหม่ (New Project)
                </li>
                <li>
                  เปิดเมนู <span className="font-semibold text-slate-800">SQL Editor</span> ในแดชบอร์ด Supabase
                </li>
                <li>
                  คัดลอกคำสั่ง SQL จากแท็บ <span className="font-semibold text-indigo-600">SQL Schema</span> ไปวางแล้วกดปุ่ม <span className="font-bold text-emerald-700">Run</span>
                </li>
                <li>
                  ไปที่เมนู <span className="font-semibold text-slate-800">Project Settings</span> &gt; <span className="font-semibold text-slate-800">API</span> แล้วคัดลอก:
                  <ul className="list-disc pl-5 mt-1 space-y-0.5 text-xs font-mono text-slate-700">
                    <li>Project URL</li>
                    <li>anon / public Key</li>
                  </ul>
                </li>
                <li>
                  สร้างไฟล์ <code className="bg-slate-100 px-1 py-0.5 rounded text-indigo-600 font-mono">.env.local</code> ในโฟลเดอร์โปรเจกต์:
                  <pre className="mt-2 p-3 bg-slate-900 text-slate-200 rounded-lg text-xs font-mono overflow-x-auto">
                    NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co{'\n'}
                    NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
                  </pre>
                </li>
              </ol>
            </div>
          )}

          {activeTab === 'sql' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">
                  ไฟล์ <code className="font-mono text-indigo-600">supabase-schema.sql</code> (สร้างตารางและใส่ตัวอย่าง 1-2 รายการ)
                </span>
                <button
                  onClick={copyToClipboard}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600">คัดลอกแล้ว!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>คัดลอก SQL</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="p-4 bg-slate-900 text-emerald-400 rounded-xl text-xs font-mono overflow-x-auto max-h-[300px]">
                {sqlSample}
              </pre>
            </div>
          )}

          {activeTab === 'vercel' && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <h4 className="font-bold text-blue-900 text-sm flex items-center gap-2">
                  <Globe className="w-4 h-4 text-blue-600" />
                  วิธี Deploy ขึ้น Vercel ด้วย Git Push
                </h4>
                <p className="text-xs text-blue-800 mt-1">
                  Next.js ถูกพัฒนาโดย Vercel รองรับการกด Deploy จาก Git Repository ได้อย่างสมบูรณ์แบบ 100%
                </p>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600">
                <div className="space-y-1">
                  <span className="font-semibold text-slate-800">ขั้นตอนที่ 1: Push โค้ดขึ้น GitHub</span>
                  <pre className="p-3 bg-slate-900 text-slate-200 rounded-lg text-xs font-mono">
                    git add .{'\n'}
                    git commit -m &quot;feat: bill check and debt tracking system&quot;{'\n'}
                    git remote add origin https://github.com/YOUR_USERNAME/billnumber.git{'\n'}
                    git branch -M main{'\n'}
                    git push -u origin main
                  </pre>
                </div>

                <div className="space-y-1">
                  <span className="font-semibold text-slate-800">ขั้นตอนที่ 2: นำเข้าโปรเจกต์บน Vercel</span>
                  <p className="text-xs text-slate-600">
                    1. ล็อกอินเข้าสู่ <a href="https://vercel.com" target="_blank" rel="noreferrer" className="text-blue-600 underline font-medium">Vercel.com</a><br />
                    2. คลิก <span className="font-semibold">Add New...</span> &gt; <span className="font-semibold">Project</span><br />
                    3. เลือก GitHub Repository ของโปรเจกต์นี้ แล้วกด <span className="font-semibold">Import</span>
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="font-semibold text-slate-800">ขั้นตอนที่ 3: ตั้งค่า Environment Variables บน Vercel</span>
                  <p className="text-xs text-slate-600">
                    ในหน้าตั้งค่าก่อน Deploy หัวข้อ <span className="font-semibold text-slate-800">Environment Variables</span> ให้เพิ่ม:
                  </p>
                  <ul className="list-disc pl-5 text-xs font-mono space-y-0.5 text-slate-700">
                    <li><span className="font-bold">NEXT_PUBLIC_SUPABASE_URL</span> = (URL จาก Supabase)</li>
                    <li><span className="font-bold">NEXT_PUBLIC_SUPABASE_ANON_KEY</span> = (Anon Key จาก Supabase)</li>
                  </ul>
                  <p className="text-xs text-slate-500 mt-1">
                    จากนั้นกดปุ่ม <span className="font-bold text-blue-600">Deploy</span> เป็นอันเสร็จสิ้น เว็บไซต์พร้อมใช้งานทันที!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
          >
            ปิดหน้าต่างนี้
          </button>
        </div>
      </div>
    </div>
  );
};
