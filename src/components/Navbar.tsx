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
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-lg text-slate-900 tracking-tight flex items-center gap-2">
                BillCheck
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                  ระบบตรวจสอบบิล
                </span>
              </span>
              <p className="text-xs text-slate-500 hidden sm:block">
                ตรวจสอบยอดหนี้และประวัติการชำระบิล
              </p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Supabase status badge */}
            <button
              onClick={onOpenGuide}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                isDbConnected
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
              }`}
              title="คลิกเพื่อดูคู่มือตั้งค่า Supabase และ Deploy Vercel"
            >
              <Database className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {isDbConnected ? 'Supabase Connected' : 'Demo Mode (ข้อมูลตัวอย่าง)'}
              </span>
              <span className="md:hidden">
                {isDbConnected ? 'Supabase' : 'Demo'}
              </span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </button>

            {/* Role Switcher Tabs */}
            <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200">
              <button
                onClick={() => onViewChange('user')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                  currentView === 'user'
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <User className="w-4 h-4" />
                <span>สำหรับลูกค้า (User)</span>
              </button>

              <button
                onClick={() => onViewChange('admin')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                  currentView === 'admin'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>จัดการบิล (Admin)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
