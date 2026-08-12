'use client';

import React from 'react';
import { Flame, Ticket, Sparkles } from 'lucide-react';

interface StudioHeaderProps {
  onOpenHypeModal: () => void;
  onNavigateToStudio: () => void;
}

export const StudioHeader: React.FC<StudioHeaderProps> = ({ onOpenHypeModal, onNavigateToStudio }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#052e1b]/95 backdrop-blur-md border-b border-[#ffe600]/20 text-white px-4 lg:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Top Left Logo: 2:47PM STUDIO */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="font-extrabold text-[#ffe600] font-mono text-xl sm:text-2xl tracking-tighter flex items-center gap-1">
            <span>2:47PM</span>
            <span className="text-white text-xs sm:text-sm font-sans tracking-widest block uppercase font-bold">STUDIO</span>
          </div>
        </div>

        {/* Top Right Action Buttons: CHECK HYPE, APPLY (Separate), GENERATE (Separate) */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Check Hype Button */}
          <button
            onClick={onOpenHypeModal}
            className="hidden sm:flex items-center gap-1.5 text-xs sm:text-sm font-mono font-bold text-white hover:text-[#ffe600] tracking-wider uppercase transition-colors"
          >
            <Flame className="w-4 h-4 text-[#ff3b68] animate-pulse" />
            <span>CHECK HYPE</span>
          </button>

          {/* Separate APPLY Button */}
          <a
            href="https://hacker-house-goa-2026.devfolio.co/?ref=932e66e3d1"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 sm:px-5 py-2 rounded-lg bg-[#ffe600] hover:bg-[#ffd700] text-[#052e1b] font-black text-xs sm:text-sm tracking-widest uppercase shadow-md hover:shadow-[#ffe600]/30 transition-all border border-[#ffe600]/60 flex items-center gap-1.5 transform hover:scale-105 active:scale-95"
          >
            <Ticket className="w-3.5 h-3.5 text-[#052e1b]" />
            <span>APPLY</span>
          </a>

          {/* Separate GENERATE Button */}
          <button
            onClick={onNavigateToStudio}
            className="px-4 sm:px-5 py-2 rounded-lg bg-gradient-to-r from-[#ff3b68] via-[#ffe600] to-[#ff3b68] text-[#052e1b] font-black text-xs sm:text-sm tracking-widest uppercase shadow-md hover:shadow-[#ff3b68]/30 transition-all border border-white/30 flex items-center gap-1.5 transform hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#052e1b]" />
            <span>GENERATE</span>
          </button>
        </div>
      </div>
    </header>
  );
};
