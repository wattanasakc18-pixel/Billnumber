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
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3 pb-2">
      <div className="max-w-4xl mx-auto liquid-glass rounded-full px-3.5 sm:px-5 py-2 glass-specular-rim transition-all duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-sky-500 flex items-center justify-center text-white shadow-md shadow-blue-500/25 shrink-0 border border-white/40">
              <Receipt className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight">
                  BillCheck
                </span>
                <span className="text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-700 border border-blue-400/20 whitespace-nowrap backdrop-blur-xs">
                  ระบบตรวจสอบบิล
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                ระบบตรวจสอบยอดหนี้และประวัติการชำระค่าบริการ
              </p>
            </div>
          </div>

          {/* iOS 26 Liquid Glass Segmented Pill Switcher with Sliding Indicator */}
          <div className="relative grid grid-cols-2 p-1 bg-slate-200/50 backdrop-blur-md rounded-full border border-white/60 shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)] sm:w-auto w-full overflow-hidden">
            {/* Sliding Pill Indicator */}
            <div
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-white shadow-[0_4px_16px_rgba(15,23,42,0.1),0_1px_3px_rgba(15,23,42,0.06)] border border-white/90 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                currentView === 'user' ? 'left-1' : 'left-[calc(50%)]'
              }`}
            />

            <button
              onClick={() => onViewChange('user')}
              className={`relative z-10 flex items-center justify-center gap-1.5 py-1.5 sm:py-2 px-3 sm:px-4 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-[0.96] ${
                currentView === 'user'
                  ? 'text-blue-700'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>สำหรับลูกค้า</span>
            </button>

            <button
              onClick={() => onViewChange('admin')}
              className={`relative z-10 flex items-center justify-center gap-1.5 py-1.5 sm:py-2 px-3 sm:px-4 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-[0.96] ${
                currentView === 'admin'
                  ? 'text-indigo-700'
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
