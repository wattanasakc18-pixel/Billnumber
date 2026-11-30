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
      <div className="max-w-4xl mx-auto px-4 py-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 shrink-0">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-slate-900 tracking-tight">
                  BillCheck
                </span>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60 whitespace-nowrap">
                  ระบบตรวจสอบบิล
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                ระบบตรวจสอบยอดหนี้และประวัติการชำระค่าบริการ
              </p>
            </div>
          </div>

          {/* Segmented Switcher (Clean, Official Look) */}
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl border border-slate-200/80 sm:w-auto w-full">
            <button
              onClick={() => onViewChange('user')}
              className={`flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'user'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-4 h-4" />
              <span>สำหรับลูกค้า</span>
            </button>

            <button
              onClick={() => onViewChange('admin')}
              className={`flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'admin'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>ผู้ดูแลระบบ (Admin)</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
