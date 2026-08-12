'use client';

import React from 'react';
import { Flame, Ticket } from 'lucide-react';

interface StudioHeaderProps {
  onOpenHypeModal: () => void;
  onNavigateToStudio?: () => void;
}

export const StudioHeader: React.FC<StudioHeaderProps> = ({ onOpenHypeModal }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#052e1b]/95 backdrop-blur-md border-b border-[#ffe600]/20 text-white px-4 lg:px-8 py-2.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Top Left Logo: Exact 2:47PM STUDIO Yellow Stencil Image */}
        <div
          className="flex items-center cursor-pointer py-1"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="2:47PM STUDIO"
        >
          <img
            src="/logo_247pm.png"
            alt="2:47PM STUDIO Logo"
            className="h-10 sm:h-12 w-auto object-contain transition-transform hover:scale-105 filter drop-shadow-md"
          />
        </div>

        {/* Top Right Action Buttons: CHECK HYPE and APPLY */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Check Hype Button */}
          <button
            onClick={onOpenHypeModal}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-mono font-bold text-white hover:text-[#ffe600] tracking-wider uppercase transition-colors"
          >
            <Flame className="w-4 h-4 text-[#ff3b68] animate-pulse" />
            <span>CHECK HYPE</span>
          </button>

          {/* APPLY Button */}
          <a
            href="https://hacker-house-goa-2026.devfolio.co/?ref=932e66e3d1"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-lg bg-[#ffe600] hover:bg-[#ffd700] text-[#052e1b] font-black text-xs sm:text-sm tracking-widest uppercase shadow-md hover:shadow-[#ffe600]/30 transition-all border border-[#ffe600]/60 flex items-center gap-1.5 transform hover:scale-105 active:scale-95"
          >
            <Ticket className="w-4 h-4 text-[#052e1b]" />
            <span>APPLY</span>
          </a>
        </div>
      </div>
    </header>
  );
};
