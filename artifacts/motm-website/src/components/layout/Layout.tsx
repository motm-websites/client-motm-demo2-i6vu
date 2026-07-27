import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';
import { CursorGlow } from '@/components/ui/CursorGlow';
import { PopupForm } from '@/components/forms/PopupForm';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="relative min-h-[100dvh] flex flex-col selection:bg-[var(--accent-cyan)] selection:text-[#050B16]">
      <ScrollProgressBar />
      <CursorGlow />
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        {children}
      </main>
      <Footer />
      <PopupForm />
    </div>
  );
}
