import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto px-4 py-4 text-center text-xs text-slate-500">
      <div className="max-w-4xl mx-auto liquid-glass-subtle rounded-full px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2 shadow-xs border border-white/60">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" />
          <span className="font-bold text-slate-800">BillCheck</span>
          <span className="hidden sm:inline text-slate-500">— ระบบตรวจสอบบิลและยอดหนี้ชำระค่าบริการ</span>
          <span className="sm:hidden text-[11px] text-slate-500">— ระบบตรวจสอบบิล</span>
        </div>
        <div className="text-[11px] sm:text-xs text-slate-400 font-medium">
          <span>© 2026 สงวนลิขสิทธิ์</span>
        </div>
      </div>
    </footer>
  );
};
