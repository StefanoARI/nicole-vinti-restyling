import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E7] text-[#1C130C]">
      <ScrollProgress />
      <Header />
      <main id="main-content" className="flex-1 pt-[68px] sm:pt-[76px]">
        {children}
      </main>
      <Footer />
    </div>
  );
}
