import React from 'react';
import { ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white/50 py-6 text-center text-xs text-slate-500">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-blue-600" />
          <span className="font-semibold text-slate-700">BillCheck System</span>
          <span>— ระบบตรวจสอบบิลและยอดหนี้ชำระ</span>
        </div>
        <div className="text-slate-400">
          <span>รองรับ Next.js, Vercel & Supabase Database</span>
        </div>
      </div>
    </footer>
  );
};
