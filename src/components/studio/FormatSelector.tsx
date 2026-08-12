'use client';

import React from 'react';
import { PassFormat } from '@/types/pass';
import { Ticket, CreditCard } from 'lucide-react';

interface FormatSelectorProps {
  currentFormat: PassFormat;
  onSelectFormat: (format: PassFormat) => void;
}

export const FormatSelector: React.FC<FormatSelectorProps> = ({ currentFormat, onSelectFormat }) => {
  const formats: { id: PassFormat; label: string; ratio: string; desc: string; icon: React.ElementType }[] = [
    {
      id: 'boarding-pass',
      label: 'Boarding Pass',
      ratio: '1080×566',
      desc: 'Official Hacker House Goa flight-ticket style boarding pass',
      icon: Ticket,
    },
    {
      id: 'builder-id',
      label: 'VIP Builder ID',
      ratio: '1080×1440',
      desc: 'Festival VIP diplomatic pass with lanyard & hologram seal',
      icon: CreditCard,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto px-4 my-6">
      {formats.map((fmt) => {
        const Icon = fmt.icon;
        const isActive = currentFormat === fmt.id;
        return (
          <button
            key={fmt.id}
            onClick={() => onSelectFormat(fmt.id)}
            className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
              isActive
                ? 'bg-[#0f382a] border-[#ffe600] text-white shadow-xl shadow-[#ffe600]/10 scale-[1.02]'
                : 'bg-[#071b14]/70 border-[#ffe600]/20 text-emerald-200/70 hover:border-[#ffe600]/50 hover:bg-[#071b14]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2.5 rounded-xl ${isActive ? 'bg-[#ffe600] text-[#0a231a]' : 'bg-[#0c3827] text-[#ffe600]'}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-black/50 text-[#ffe600] border border-[#ffe600]/30 font-bold">
                  {fmt.ratio}
                </span>
              </div>
              <h3 className="font-black text-base sm:text-lg text-white">{fmt.label}</h3>
              <p className="text-xs text-emerald-200/70 mt-1">{fmt.desc}</p>
            </div>
            {isActive && (
              <div className="h-1.5 w-full bg-[#ffe600] absolute bottom-0 left-0 rounded-b-2xl" />
            )}
          </button>
        );
      })}
    </div>
  );
};
