'use client';

import React from 'react';
import { ShieldCheck, User, Receipt, Database, ExternalLink } from 'lucide-react';

interface NavbarProps {
  currentView: 'user' | 'admin';
  onViewChange: (view: 'user' | 'admin') => void;
  isDbConnected: boolean;
  onOpenGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onViewChange,
  isDbConnected,
  onOpenGuide,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
      <div className="max-w-4xl mx-auto px-4 py-2.5 sm:py-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          {/* Row 1: Logo + Status Badge */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 shrink-0">
                <Receipt className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-slate-900 tracking-tight">
                  BillCheck
                </span>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60 whitespace-nowrap">
                  ระบบบิล
                </span>
              </div>
            </div>

            {/* Supabase status badge */}
            <button
              onClick={onOpenGuide}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer shrink-0 ${
                isDbConnected
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
              }`}
              title="คลิกเพื่อดูคู่มือตั้งค่า Supabase และ Deploy Vercel"
            >
              <Database className="w-3.5 h-3.5" />
              <span>{isDbConnected ? 'Supabase Connected' : 'Demo Mode'}</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </button>
          </div>

          {/* Row 2 on mobile / Right on desktop: Segmented Switcher */}
          <div className="grid grid-cols-2 p-1 bg-slate-100/90 rounded-xl border border-slate-200/80 sm:w-auto w-full">
            <button
              onClick={() => onViewChange('user')}
              className={`flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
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
              className={`flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                currentView === 'admin'
                  ? 'bg-white text-indigo-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>แอดมิน (Admin)</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
