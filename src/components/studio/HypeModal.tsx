'use client';

import React from 'react';
import { Flame, X } from 'lucide-react';

interface HypeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HypeModal: React.FC<HypeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none">
      <div className="bg-[#052e1b] border-2 border-[#ffe600] rounded-3xl p-4 sm:p-6 max-w-3xl w-full text-white shadow-2xl relative space-y-4 overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-emerald-400 hover:text-white rounded-full bg-black/60 border border-[#ffe600]/40 transition-all hover:scale-110"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 pr-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff3b68] to-[#ffe600] flex items-center justify-center text-[#052e1b]">
            <Flame className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-serif text-white tracking-wide">
              HACKER HOUSE GOA 2026 PRE-HYPE
            </h2>
            <p className="text-xs font-mono text-[#ffe600]">OFFICIAL TEASER VIDEO • BUILD IN GOA</p>
          </div>
        </div>

        {/* Cloudinary Prehype Video Player Container */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-[#ffe600]/30 shadow-2xl">
          <video
            src="https://res.cloudinary.com/jpvad0av/video/upload/v1786528838/Prehype_video.mp4"
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain"
          >
            Your browser does not support HTML5 video playback.
          </video>
        </div>

        {/* Bottom Tagline & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#ffe600]/20 font-mono text-xs text-emerald-200/80">
          <span>🔥 PRE-HYPE TEASER</span>
          <span className="text-[#ffe600] font-bold">#FrameInGoa</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#ffe600] text-[#052e1b] font-bold font-sans hover:bg-[#ffd700] transition-all"
          >
            Close & Start Generating
          </button>
        </div>
      </div>
    </div>
  );
};
