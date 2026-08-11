import React from 'react';
import { Sparkles, MapPin, Calendar, Hash } from 'lucide-react';

export const StudioHero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#0a231a] via-[#0f382a] to-[#0a231a] text-white py-10 px-4 sm:px-6 lg:px-8 border-b border-[#ffe600]/15">
      {/* Subtle Background Geometry */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffe600_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-5xl mx-auto text-center relative z-10 space-y-4">
        {/* Event Date & Location Pill */}
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#071b14] stroke-[#ffe600] border border-[#ffe600]/30 text-xs sm:text-sm font-mono text-[#ffe600] shadow-inner">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#ff3b68]" /> 28–31 OCT 2026
          </span>
          <span className="text-[#ffe600]/40">•</span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#ff3b68]" /> GOA, INDIA
          </span>
          <span className="text-[#ffe600]/40">•</span>
          <span className="flex items-center gap-1 font-bold text-[#ff3b68]">
            <Hash className="w-3.5 h-3.5" /> FrameInGoa
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white drop-shadow-md">
          GET YOUR GOA <span className="text-[#ffe600]">FRAME</span> <span className="text-[#ff3b68]">गोवा</span>
        </h1>

        {/* Tagline & Subtext */}
        <p className="max-w-2xl mx-auto text-base sm:text-xl text-emerald-100/90 font-sans leading-relaxed">
          Upload your photo. Personalize your builder identity. Mint your collectible holographic diplomatic pass & ship from paradise.
        </p>

        {/* Core Tagline Badge */}
        <div className="inline-block px-4 py-1 rounded bg-[#ff3b68]/20 border border-[#ff3b68]/40 text-[#ff3b68] text-xs font-mono font-bold tracking-widest uppercase">
          "Build in Goa, ship from paradise."
        </div>
      </div>
    </div>
  );
};
