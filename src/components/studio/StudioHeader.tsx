'use client';

import React from 'react';
import { Flame, ArrowDown } from 'lucide-react';

interface StudioHeaderProps {
  onOpenHypeModal: () => void;
  onNavigateToStudio: () => void;
}

export const StudioHeader: React.FC<StudioHeaderProps> = ({ onOpenHypeModal, onNavigateToStudio }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#052e1b]/95 backdrop-blur-md border-b border-[#ffe600]/20 text-white px-4 lg:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Top Left Logo: 2:47PM STUDIO */}
        <div className="flex items-center gap-2">
          <div className="font-extrabold text-[#ffe600] font-mono text-xl sm:text-2xl tracking-tighter flex items-center gap-1">
            <span>2:47PM</span>
            <span className="text-white text-xs sm:text-sm font-sans tracking-widest block uppercase font-bold">STUDIO</span>
          </div>
        </div>

        {/* Top Right Action Buttons: CHECK HYPE & APPLY */}
        <div className="flex items-center gap-4 sm:gap-6">
          <button
            onClick={onOpenHypeModal}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-mono font-bold text-white hover:text-[#ffe600] tracking-wider uppercase transition-colors"
          >
            <Flame className="w-4 h-4 text-[#ff3b68] animate-pulse" />
            <span>CHECK HYPE</span>
          </button>

          <button
            onClick={onNavigateToStudio}
            className="px-5 py-2 rounded-lg bg-[#ffe600] hover:bg-[#ffd700] text-[#052e1b] font-black text-xs sm:text-sm tracking-widest uppercase shadow-lg hover:shadow-[#ffe600]/30 transition-all border-2 border-[#052e1b] flex items-center gap-1 transform hover:scale-105 active:scale-95"
          >
            <span>APPLY & GENERATE</span>
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
