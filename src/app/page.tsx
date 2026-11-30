'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { UserView } from '@/components/UserView';
import { AdminView } from '@/components/AdminView';
import { SupabaseGuideModal } from '@/components/SupabaseGuideModal';
import { Footer } from '@/components/Footer';
import { isSupabaseConfigured } from '@/lib/supabase';

export default function HomePage() {
  const [currentView, setCurrentView] = useState<'user' | 'admin'>('user');
  const [isDbConnected, setIsDbConnected] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  useEffect(() => {
    setIsDbConnected(isSupabaseConfigured());
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 via-slate-50/80 to-blue-50/20">
      {/* Navigation Header with View Switcher */}
      <Navbar
        currentView={currentView}
        onViewChange={setCurrentView}
        isDbConnected={isDbConnected}
        onOpenGuide={() => setIsGuideOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8 max-w-6xl w-full mx-auto pb-12">
        {currentView === 'user' ? <UserView /> : <AdminView />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Supabase & Vercel deployment modal */}
      <SupabaseGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        isDbConnected={isDbConnected}
      />
    </div>
  );
}
