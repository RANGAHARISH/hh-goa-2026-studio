'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Flame, X, RefreshCw, Zap, PartyPopper } from 'lucide-react';

interface HypeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GOA_BUILDER_PUNS = [
  "Zero-dependency chaos on Vagator Beach! 🌴⚡",
  "Deploying microservices straight to the Arabian Sea! 🌊💻",
  "Cold brews, hot fixes, and chai-fueled commits! ☕🔥",
  "Terminal surfers catching the highest bandwith waves! 🏄‍♂️🚀",
  "Fictional builder government stamp of approval granted! 📜✨",
  "Shipping production code before the sunset cocktail hour! 🍹🌅",
  "Caching rad vibes & invalidating beach deadlines! ⚡🌴",
];

export const HypeModal: React.FC<HypeModalProps> = ({ isOpen, onClose }) => {
  const [hypeLevel, setHypeLevel] = useState(88);
  const [punIndex, setPunIndex] = useState(0);

  if (!isOpen) return null;

  const handleSpinHype = () => {
    const nextLevel = Math.min(100, Math.max(70, Math.floor(Math.random() * 30) + 75));
    setHypeLevel(nextLevel);
    setPunIndex((prev) => (prev + 1) % GOA_BUILDER_PUNS.length);

    try {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.5 },
      });
    } catch (e) {}
  };

  const getHypeBadge = () => {
    if (hypeLevel >= 95) return { text: '🔥 FULL SEND OVERDRIVE', color: 'text-red-400 bg-red-950/80 border-red-500' };
    if (hypeLevel >= 85) return { text: '🚀 WARP SPEED SHIPPING', color: 'text-[#ffe600] bg-yellow-950/80 border-[#ffe600]' };
    return { text: '🌴 TROPICAL CHILL & BUILD', color: 'text-emerald-400 bg-emerald-950/80 border-emerald-500' };
  };

  const badge = getHypeBadge();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#071b14] border-2 border-[#ffe600] rounded-3xl p-6 max-w-md w-full text-white shadow-2xl relative space-y-5">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-emerald-400 hover:text-white rounded-full bg-[#0c3827]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#ff3b68] to-[#ffe600] flex items-center justify-center text-[#0a231a]">
            <Flame className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-2xl font-black font-serif text-white">CHECK THE HYPE</h2>
            <p className="text-xs font-mono text-[#ffe600]">HH GOA 2026 OFFICIAL HYPE METER</p>
          </div>
        </div>

        {/* Animated Gauge Bar */}
        <div className="space-y-2 bg-[#0c3827] p-4 rounded-2xl border border-[#ffe600]/20">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-emerald-300">HYPE INTENSITY</span>
            <span className="text-[#ffe600] font-bold text-base">{hypeLevel}%</span>
          </div>
          <div className="h-4 w-full bg-black/60 rounded-full overflow-hidden p-0.5 border border-[#ffe600]/30">
            <div
              className="h-full bg-gradient-to-r from-[#ffe600] via-[#ff3b68] to-[#00ffcc] rounded-full transition-all duration-500"
              style={{ width: `${hypeLevel}%` }}
            />
          </div>
          <div className="text-center pt-1">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-mono font-bold border ${badge.color}`}>
              {badge.text}
            </span>
          </div>
        </div>

        {/* Pun Generator Box */}
        <div className="bg-[#0f382a] p-4 rounded-2xl border border-emerald-500/30 text-center space-y-2">
          <span className="text-[10px] font-mono text-[#ffe600] tracking-widest uppercase">
            ✦ GOAN BUILDER PROVERB ✦
          </span>
          <p className="font-serif italic text-base text-emerald-100 leading-snug">
            "{GOA_BUILDER_PUNS[punIndex]}"
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={handleSpinHype}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#ffe600] to-[#ff3b68] text-[#0a231a] font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg"
        >
          <PartyPopper className="w-5 h-5" /> BOOST HYPE LEVEL!
        </button>
      </div>
    </div>
  );
};
