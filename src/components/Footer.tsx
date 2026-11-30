import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white/70 py-4 text-center text-xs text-slate-500">
      <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-blue-600" />
          <span className="font-semibold text-slate-700">BillCheck</span>
          <span>— ระบบตรวจสอบบิลและยอดหนี้ชำระค่าบริการ</span>
        </div>
        <div className="text-slate-400">
          <span>© 2026 สงวนลิขสิทธิ์</span>
        </div>
      </div>
    </footer>
  );
};
