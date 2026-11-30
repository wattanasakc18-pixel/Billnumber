'use client';

import React from 'react';
import { ShieldCheck, User, Receipt } from 'lucide-react';

interface NavbarProps {
  currentView: 'user' | 'admin';
  onViewChange: (view: 'user' | 'admin') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onViewChange,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
      <div className="max-w-4xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 shrink-0">
              <Receipt className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-bold text-base sm:text-lg text-slate-900 tracking-tight">
                  BillCheck
                </span>
                <span className="text-[10px] sm:text-[11px] font-medium px-1.5 sm:px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60 whitespace-nowrap">
                  ระบบตรวจสอบบิล
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                ระบบตรวจสอบยอดหนี้และประวัติการชำระค่าบริการ
              </p>
            </div>
          </div>

          {/* Segmented Switcher */}
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl border border-slate-200/80 sm:w-auto w-full">
            <button
              onClick={() => onViewChange('user')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 py-1.5 sm:py-2 px-2 sm:px-4 rounded-lg text-[11px] sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'user'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>สำหรับลูกค้า</span>
            </button>

            <button
              onClick={() => onViewChange('admin')}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 py-1.5 sm:py-2 px-2 sm:px-4 rounded-lg text-[11px] sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'admin'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>ผู้ดูแลระบบ</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
