'use client';

import React from 'react';
import { PassFormat } from '@/types/pass';
import { CreditCard, Sparkles } from 'lucide-react';

interface FormatSelectorProps {
  currentFormat: PassFormat;
  onSelectFormat?: (format: PassFormat) => void;
}

export const FormatSelector: React.FC<FormatSelectorProps> = () => {
  return (
    <div className="max-w-xl mx-auto px-4 my-6">
      <div className="p-5 rounded-2xl border bg-[#0f382a] border-[#ffe600] text-white shadow-xl shadow-[#ffe600]/10 flex items-center justify-between relative overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-[#ffe600] text-[#052e1b]">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black text-lg text-white uppercase tracking-wider">HACKER HOUSE GOA BUILDER PASS</h3>
              <Sparkles className="w-4 h-4 text-[#ffe600]" />
            </div>
            <p className="text-xs text-emerald-200/80 mt-0.5">Official VIP Diplomatic Pass • 1080×1440 Portrait</p>
          </div>
        </div>
        <span className="font-mono text-xs px-3 py-1 rounded-full bg-black/60 text-[#ffe600] border border-[#ffe600]/40 font-extrabold hidden sm:inline-block">
          1080×1440
        </span>
        <div className="h-1.5 w-full bg-[#ffe600] absolute bottom-0 left-0" />
      </div>
    </div>
  );
};
