'use client';

import React from 'react';
import { PassFormat } from '@/types/pass';
import { Ticket, UserCheck, CreditCard } from 'lucide-react';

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
      desc: 'Vintage flight ticket pass with seat stub & barcode',
      icon: Ticket,
    },
    {
      id: 'pfp-frame',
      label: 'Profile Frame',
      ratio: '1080×1440',
      desc: 'Square avatar frame with Goan arch ornament',
      icon: UserCheck,
    },
    {
      id: 'builder-id',
      label: 'VIP Builder ID',
      ratio: '1080×1440',
      desc: 'Festival VIP badge with lanyard & hologram seal',
      icon: CreditCard,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto px-4 my-6">
      {formats.map((fmt) => {
        const Icon = fmt.icon;
        const isActive = currentFormat === fmt.id;
        return (
          <button
            key={fmt.id}
            onClick={() => onSelectFormat(fmt.id)}
            className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
              isActive
                ? 'bg-[#0f382a] border-[#ffe600] text-white shadow-lg shadow-[#ffe600]/10 scale-[1.02]'
                : 'bg-[#071b14]/70 border-[#ffe600]/20 text-emerald-200/70 hover:border-[#ffe600]/50 hover:bg-[#071b14]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg ${isActive ? 'bg-[#ffe600] text-[#0a231a]' : 'bg-[#0c3827] text-[#ffe600]'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-black/40 text-[#ffe600]">
                  {fmt.ratio}
                </span>
              </div>
              <h3 className="font-extrabold text-sm sm:text-base text-white">{fmt.label}</h3>
              <p className="text-xs text-emerald-200/70 mt-1 line-clamp-2">{fmt.desc}</p>
            </div>
            {isActive && (
              <div className="h-1 w-full bg-[#ffe600] absolute bottom-0 left-0 rounded-b-xl" />
            )}
          </button>
        );
      })}
    </div>
  );
};
