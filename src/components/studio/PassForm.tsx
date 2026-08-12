'use client';

import React from 'react';
import { PassData } from '@/types/pass';
import { BUILDER_TITLES, getRandomTitle, getRandomShipping, generatePassId } from '@/lib/pass-id';
import { User, RefreshCw, Dices } from 'lucide-react';

interface PassFormProps {
  passData: PassData;
  onChangeField: (key: keyof PassData, value: any) => void;
}

export const PassForm: React.FC<PassFormProps> = ({ passData, onChangeField }) => {
  return (
    <div className="bg-[#071b14] border border-[#ffe600]/20 rounded-2xl p-4 sm:p-5 space-y-5">
      <div className="flex items-center justify-between border-b border-[#ffe600]/15 pb-3">
        <h3 className="font-extrabold text-white text-base flex items-center gap-2">
          <User className="w-5 h-5 text-[#ffe600]" />
          FILL YOUR BUILDER CARD DETAILS
        </h3>
        <button
          type="button"
          onClick={() => {
            onChangeField('builderTitle', getRandomTitle());
            onChangeField('shippingStatus', getRandomShipping());
            onChangeField('publicPassId', generatePassId());
          }}
          className="flex items-center gap-1 text-xs font-mono text-[#ffe600] bg-[#ffe600]/10 hover:bg-[#ffe600]/20 px-2.5 py-1 rounded-lg border border-[#ffe600]/30 transition-all cursor-pointer"
        >
          <Dices className="w-3.5 h-3.5" /> Randomize
        </button>
      </div>

      {/* Question 1: NAME */}
      <div>
        <label className="block text-xs font-mono text-[#ffe600] uppercase mb-1 font-bold">
          1. NAME *
        </label>
        <input
          type="text"
          value={passData.fullName}
          onChange={(e) => onChangeField('fullName', e.target.value)}
          placeholder="e.g. Aarav Sharma"
          className="w-full bg-[#0c3827] border border-[#ffe600]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-emerald-400/40 text-sm focus:outline-none focus:border-[#ffe600] transition-colors"
        />
      </div>

      {/* Question 2: TEAM NAME */}
      <div>
        <label className="block text-xs font-mono text-[#ffe600] uppercase mb-1 font-bold flex items-center justify-between">
          <span>2. TEAM NAME</span>
          <button
            type="button"
            onClick={() => onChangeField('shippingStatus', getRandomShipping())}
            className="text-[10px] font-mono text-[#ff3b68] hover:underline flex items-center gap-1 lowercase cursor-pointer"
          >
            <RefreshCw className="w-2.5 h-2.5" /> spin
          </button>
        </label>
        <input
          type="text"
          value={passData.shippingStatus}
          onChange={(e) => onChangeField('shippingStatus', e.target.value)}
          placeholder="e.g. SolSurfers"
          className="w-full bg-[#0c3827] border border-[#ffe600]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-emerald-400/40 text-sm focus:outline-none focus:border-[#ffe600] transition-colors"
        />
      </div>

      {/* Question 3: ROLE */}
      <div>
        <label className="block text-xs font-mono text-[#ffe600] uppercase mb-1 font-bold">
          3. ROLE *
        </label>
        <input
          type="text"
          value={passData.role}
          onChange={(e) => onChangeField('role', e.target.value)}
          placeholder="e.g. Protocol Architect"
          className="w-full bg-[#0c3827] border border-[#ffe600]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-emerald-400/40 text-sm focus:outline-none focus:border-[#ffe600] transition-colors"
        />
      </div>

      {/* Question 4: STACK */}
      <div>
        <label className="block text-xs font-mono text-[#ffe600] uppercase mb-1 font-bold">
          4. STACK
        </label>
        <input
          type="text"
          value={passData.techStack}
          onChange={(e) => onChangeField('techStack', e.target.value)}
          placeholder="e.g. Next.js, Solana, Rust"
          className="w-full bg-[#0c3827] border border-[#ffe600]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-emerald-400/40 text-sm focus:outline-none focus:border-[#ffe600] transition-colors"
        />
      </div>

      {/* Question 5: FOCUS AREA / DOMAIN */}
      <div>
        <label className="block text-xs font-mono text-[#ffe600] uppercase mb-1 font-bold flex items-center justify-between">
          <span>5. FOCUS AREA / DOMAIN</span>
          <button
            type="button"
            onClick={() => onChangeField('builderTitle', getRandomTitle())}
            className="text-[10px] font-mono text-[#ff3b68] hover:underline flex items-center gap-1 lowercase cursor-pointer"
          >
            <RefreshCw className="w-2.5 h-2.5" /> spin
          </button>
        </label>
        <input
          type="text"
          value={passData.builderTitle}
          onChange={(e) => onChangeField('builderTitle', e.target.value)}
          placeholder="e.g. AI Agents & Infra"
          className="w-full bg-[#0c3827] border border-[#ffe600]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-emerald-400/40 text-sm focus:outline-none focus:border-[#ffe600] transition-colors"
        />
      </div>

      {/* Focus Area Chip Suggestions */}
      <div className="flex flex-wrap gap-1.5 pt-1">
        {BUILDER_TITLES.map((title) => (
          <button
            key={title}
            type="button"
            onClick={() => onChangeField('builderTitle', title)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all border cursor-pointer ${
              passData.builderTitle === title
                ? 'bg-[#ffe600] text-[#0a231a] border-[#ffe600] font-bold'
                : 'bg-[#0c3827]/70 text-emerald-200/80 border-[#ffe600]/20 hover:border-[#ffe600]/50'
            }`}
          >
            {title}
          </button>
        ))}
      </div>

      {/* Social Links Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#ffe600]/15">
        <div>
          <span className="text-[11px] font-mono text-[#ffe600] block mb-1 font-bold uppercase">6. X (TWITTER)</span>
          <input
            type="text"
            value={passData.xHandle}
            onChange={(e) => onChangeField('xHandle', e.target.value)}
            placeholder="e.g. @aarav_builds"
            className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
          />
        </div>
        <div>
          <span className="text-[11px] font-mono text-[#ffe600] block mb-1 font-bold uppercase">7. EMAIL</span>
          <input
            type="text"
            value={passData.location}
            onChange={(e) => onChangeField('location', e.target.value)}
            placeholder="e.g. aarav@hackerhouse.dev"
            className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
          />
        </div>
      </div>
    </div>
  );
};
