'use client';

import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

interface StudioHeroProps {
  onNavigateToStudio?: () => void;
}

export const StudioHero: React.FC<StudioHeroProps> = ({ onNavigateToStudio }) => {
  return (
    <section className="relative overflow-hidden bg-[#052e1b] min-h-[85vh] flex flex-col justify-between py-12 px-4 sm:px-8 border-b border-[#ffe600]/20 select-none">
      {/* Background Blended Vector Illustration Landscape (Matching Image 2) */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none flex items-end justify-center overflow-hidden">
        <svg
          viewBox="0 0 1400 600"
          className="w-full h-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="hero-sun-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffe600" />
              <stop offset="100%" stopColor="#ff8c00" />
            </linearGradient>
            <linearGradient id="hero-sky-fade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#052e1b" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#074428" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#052e1b" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* Sky Gradient Overlay */}
          <rect width="1400" height="600" fill="url(#hero-sky-fade)" />

          {/* Golden Ocean Sunset Sun */}
          <circle cx="700" cy="220" r="140" fill="url(#hero-sun-grad)" />
          {/* Sun Rays */}
          <g stroke="#ffe600" strokeWidth="4" opacity="0.6">
            <line x1="700" y1="50" x2="700" y2="20" />
            <line x1="560" y1="100" x2="530" y2="80" />
            <line x1="840" y1="100" x2="870" y2="80" />
            <line x1="480" y1="220" x2="450" y2="220" />
            <line x1="920" y1="220" x2="950" y2="220" />
          </g>

          {/* Sea & Waves */}
          <path d="M 0 320 Q 350 300, 700 320 T 1400 320 L 1400 600 L 0 600 Z" fill="#073d24" opacity="0.8" />
          <path d="M 0 360 Q 350 340, 700 360 T 1400 360 L 1400 600 L 0 600 Z" fill="#0a4d2e" opacity="0.9" />

          {/* White Sand Beach */}
          <path d="M 0 420 Q 700 390, 1400 420 L 1400 600 L 0 600 Z" fill="#f5f0df" opacity="0.2" />

          {/* Palm Trees Left */}
          <g transform="translate(100, 180)">
            <path d="M 60 280 C 40 180, 80 80, 120 0" stroke="#052e1b" strokeWidth="16" fill="none" />
            <path d="M 120 0 Q 40 -30, -20 20" stroke="#0c5a35" strokeWidth="8" fill="none" />
            <path d="M 120 0 Q 180 -40, 240 10" stroke="#0c5a35" strokeWidth="8" fill="none" />
            <path d="M 120 0 Q 80 -60, 40 -100" stroke="#ffe600" strokeWidth="6" fill="none" />
          </g>

          {/* Palm Trees Right */}
          <g transform="translate(1100, 180)">
            <path d="M 140 280 C 160 180, 120 80, 80 0" stroke="#052e1b" strokeWidth="16" fill="none" />
            <path d="M 80 0 Q 160 -30, 220 20" stroke="#0c5a35" strokeWidth="8" fill="none" />
            <path d="M 80 0 Q -10 -40, -70 10" stroke="#0c5a35" strokeWidth="8" fill="none" />
            <path d="M 80 0 Q 120 -60, 160 -100" stroke="#ffe600" strokeWidth="6" fill="none" />
          </g>

          {/* Beach Hut Shack */}
          <g transform="translate(880, 360)">
            <rect x="0" y="40" width="130" height="90" fill="#052e1b" stroke="#ffe600" strokeWidth="3" />
            <path d="M -10 40 L 65 0 L 140 40 Z" fill="#ff3b68" />
            <rect x="20" y="10" width="90" height="24" rx="4" fill="#ff3b68" />
            <text x="65" y="27" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontSize="12" fontWeight="bold">GOA BEACH</text>
          </g>
        </svg>
      </div>

      {/* Main Landing Title Content (Matching Image 1 Exact Typography) */}
      <div className="relative z-10 max-w-6xl mx-auto text-center space-y-6 my-auto pt-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ffe600]/10 border border-[#ffe600]/40 text-[#ffe600] font-mono text-xs sm:text-sm font-extrabold uppercase tracking-widest">
          <Sparkles className="w-4 h-4 text-[#ff3b68]" />
          <span>OFFICIAL BUILDER PASSPORT STUDIO</span>
        </div>

        {/* GIANT HACKER HOUSE GOA BRANDING */}
        <div className="relative inline-block my-4">
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-extrabold tracking-tight text-[#ffe600] font-serif uppercase leading-none drop-shadow-2xl">
            HACKER <span className="inline-block relative px-2">HOUSE</span>
          </h1>

          {/* Glowing Pink Devanagari Goa Overlay */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transform rotate-[-6deg]">
            <span className="text-5xl sm:text-7xl md:text-8xl font-black text-[#ff3b68] font-serif drop-shadow-[0_4px_25px_rgba(255,59,104,0.9)] stroke-text">
              गोवा
            </span>
          </div>
        </div>

        {/* Date & Location Banner */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 font-mono text-sm sm:text-base text-emerald-200/90 tracking-wider">
          <span className="text-white font-bold">GOA, INDIA</span>
          <span className="text-[#ff3b68] font-bold">•</span>
          <span className="text-[#ffe600] font-bold">28 – 31 OCT 2026</span>
          <span className="text-[#ff3b68] font-bold">•</span>
          <span className="text-white font-bold">2:47 PM STUDIO</span>
        </div>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-emerald-100/80 font-serif italic pt-2">
          "Build in Goa, ship from paradise. Personalize your official holographic diplomatic pass & profile frame."
        </p>

        {/* CTA Button to Scroll to Generator Studio */}
        <div className="pt-6">
          <button
            onClick={() => {
              if (onNavigateToStudio) {
                onNavigateToStudio();
              } else {
                const el = document.getElementById('studio');
                el?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#ff3b68] via-[#ffe600] to-[#ff3b68] text-[#052e1b] font-black text-base sm:text-lg tracking-widest uppercase shadow-2xl hover:shadow-[#ffe600]/40 transition-all transform hover:scale-105 active:scale-95 inline-flex items-center gap-3 border-2 border-white/20"
          >
            <span>APPLY & GENERATE PASSPORT</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </div>

      {/* Footer Tagline Line */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex items-center justify-between font-mono text-xs text-emerald-300/60 pt-8 border-t border-[#ffe600]/15">
        <span>GOA, INDIA • 28 - 31 OCT 2026</span>
        <span className="text-[#ffe600] font-bold">#FrameInGoa</span>
        <span>2:47 PM STUDIO</span>
      </div>
    </section>
  );
};
