'use client';

import React from 'react';
import { Sparkles, Flame, ShieldCheck, Ticket } from 'lucide-react';

interface StudioHeaderProps {
  onOpenHypeModal: () => void;
}

export const StudioHeader: React.FC<StudioHeaderProps> = ({ onOpenHypeModal }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#071b14]/90 backdrop-blur-md border-b border-[#ffe600]/20 text-white px-4 lg:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rx-lg bg-gradient-to-tr from-[#ffe600] to-[#ff3b68] text-[#0a231a] flex items-center justify-center font-black text-xl shadow-lg rounded-lg">
            HH
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-wide text-lg text-white">Frame In Goa</span>
              <span className="bg-[#ff3b68] text-white text-[10px] font-mono px-1.5 py-0.5 rounded font-bold">2026</span>
            </div>
            <p className="text-xs text-[#ffe600]/80 font-mono hidden sm:block">
              HOLOGRAPHIC BUILDER PASSPORT STUDIO
            </p>
          </div>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={onOpenHypeModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ffe600]/10 hover:bg-[#ffe600]/20 border border-[#ffe600]/40 text-[#ffe600] font-mono text-xs sm:text-sm font-semibold transition-all hover:scale-105 active:scale-95"
          >
            <Flame className="w-4 h-4 text-[#ff3b68] animate-pulse" />
            <span>Check Hype</span>
          </button>

          <a
            href="https://hhgoa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#ffe600] text-[#0a231a] font-bold text-xs sm:text-sm hover:bg-[#ffd700] transition-all shadow-md hover:shadow-[#ffe600]/20"
          >
            <Ticket className="w-4 h-4" />
            <span>HHGOA.COM</span>
          </a>
        </div>
      </div>
    </header>
  );
};
