'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { UserView } from '@/components/UserView';
import { AdminView } from '@/components/AdminView';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const [currentView, setCurrentView] = useState<'user' | 'admin'>('user');

  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      {/* Navigation Header with View Switcher */}
      <Navbar
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      {/* Main Content Area */}
      <main className="flex-1 px-4 max-w-4xl w-full mx-auto pb-12">
        {currentView === 'user' ? <UserView /> : <AdminView />}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
