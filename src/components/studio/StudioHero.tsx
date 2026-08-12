'use client';

import React from 'react';
import { ArrowDown, Sparkles, Ticket } from 'lucide-react';

interface StudioHeroProps {
  onNavigateToStudio?: () => void;
}

export const StudioHero: React.FC<StudioHeroProps> = ({ onNavigateToStudio }) => {
  const handleGenerateClick = () => {
    if (onNavigateToStudio) {
      onNavigateToStudio();
    } else {
      const el = document.getElementById('studio');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#052e1b] min-h-[75vh] flex flex-col justify-between py-8 px-4 sm:px-8 border-b border-[#ffe600]/20 select-none">
      {/* Dull Blended Goa Beach Vector Background Image (Image 2) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="https://res.cloudinary.com/jpvad0av/image/upload/v1786528038/Screenshot_2026-08-12_151421.png"
          alt="Goa Beach Sunset Background"
          className="w-full h-full object-cover opacity-30 mix-blend-overlay filter brightness-75 contrast-125 scale-105"
        />
        {/* Dark Green Gradient Fade Overlay for Dull Background Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#052e1b]/80 via-[#052e1b]/60 to-[#052e1b]" />
      </div>

      {/* Main Foreground Content (Image 1 Title with Top Header Strip Cropped Out) */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-4 my-auto pt-2">
        {/* Foreground Hacker House Title Image with Top Header Bar Removed via Clip-Path */}
        <div className="relative inline-block w-full max-w-4xl mx-auto overflow-hidden">
          <img
            src="https://res.cloudinary.com/jpvad0av/image/upload/v1786528063/Screenshot_2026-08-12_143554.png"
            alt="Hacker House Goa 2026"
            className="w-full h-auto object-contain drop-shadow-[0_15px_40px_rgba(0,0,0,0.9)] transition-transform duration-300 hover:scale-[1.01] -mt-[14%] clip-top-header"
            style={{
              clipPath: 'inset(18% 0 0 0)',
            }}
          />
        </div>

        {/* Action Buttons Row under Hero */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="https://hacker-house-goa-2026.devfolio.co/?ref=932e66e3d1"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-xl bg-[#ffe600] hover:bg-[#ffd700] text-[#052e1b] font-black text-base sm:text-lg tracking-widest uppercase shadow-xl hover:shadow-[#ffe600]/30 transition-all border border-[#ffe600]/60 inline-flex items-center gap-2 transform hover:scale-105 active:scale-95"
          >
            <Ticket className="w-5 h-5 text-[#052e1b]" />
            <span>APPLY FOR HH GOA</span>
          </a>

          <button
            onClick={handleGenerateClick}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#ff3b68] via-[#ffe600] to-[#ff3b68] text-[#052e1b] font-black text-base sm:text-lg tracking-widest uppercase shadow-xl hover:shadow-[#ff3b68]/40 transition-all border-2 border-white/20 inline-flex items-center gap-2 transform hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-5 h-5 text-[#052e1b]" />
            <span>GENERATE BUILDER PASS</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </div>

      {/* Footer Tagline Line */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex items-center justify-between font-mono text-xs text-emerald-300/70 pt-6 border-t border-[#ffe600]/15">
        <span>GOA, INDIA • 28 - 31 OCT 2026</span>
        <span className="text-[#ffe600] font-bold">#FrameInGoa</span>
        <span>2:47 PM STUDIO</span>
      </div>
    </section>
  );
};
