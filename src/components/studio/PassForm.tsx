'use client';

import React from 'react';
import { PassData } from '@/types/pass';
import {
  BUILDER_TITLES,
  SHIPPING_STATUSES,
  getRandomTitle,
  getRandomShipping,
  generatePassId,
} from '@/lib/pass-id';
import { User, Sparkles, RefreshCw, Dices } from 'lucide-react';

interface PassFormProps {
  passData: PassData;
  onChangeField: (key: keyof PassData, value: any) => void;
}

export const PassForm: React.FC<PassFormProps> = ({ passData, onChangeField }) => {

  return (
    <div className="bg-[#071b14] border border-[#ffe600]/20 rounded-2xl p-4 sm:p-5 space-y-6">
      <div className="flex items-center justify-between border-b border-[#ffe600]/15 pb-3">
        <h3 className="font-extrabold text-white text-base flex items-center gap-2">
          <User className="w-5 h-5 text-[#ffe600]" />
          2. PERSONAL DETAILS & BUILDER IDENTITY
        </h3>
        <button
          onClick={() => {
            onChangeField('builderTitle', getRandomTitle());
            onChangeField('shippingStatus', getRandomShipping());
            onChangeField('publicPassId', generatePassId());
          }}
          className="flex items-center gap-1 text-xs font-mono text-[#ffe600] bg-[#ffe600]/10 hover:bg-[#ffe600]/20 px-2.5 py-1 rounded-lg border border-[#ffe600]/30 transition-all"
        >
          <Dices className="w-3.5 h-3.5" /> Randomize Persona
        </button>
      </div>

      {/* Main Required Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-mono text-[#ffe600] uppercase mb-1 font-bold">
            FULL NAME *
          </label>
          <input
            type="text"
            value={passData.fullName}
            onChange={(e) => onChangeField('fullName', e.target.value)}
            placeholder="e.g. Satoshi Nakamoto"
            className="w-full bg-[#0c3827] border border-[#ffe600]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-emerald-400/40 text-sm focus:outline-none focus:border-[#ffe600] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-[#ffe600] uppercase mb-1 font-bold">
            STACK / PRIMARY ROLE *
          </label>
          <input
            type="text"
            value={passData.role}
            onChange={(e) => onChangeField('role', e.target.value)}
            placeholder="e.g. Full Stack Developer"
            className="w-full bg-[#0c3827] border border-[#ffe600]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-emerald-400/40 text-sm focus:outline-none focus:border-[#ffe600] transition-colors"
          />
        </div>
      </div>

      {/* Builder Title Chips Selection */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-mono text-[#ffe600] uppercase font-bold">
            BUILDER CLASS TITLE
          </label>
          <button
            onClick={() => onChangeField('builderTitle', getRandomTitle())}
            className="text-[11px] font-mono text-[#ff3b68] hover:underline flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" /> Spin title
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {BUILDER_TITLES.map((title) => (
            <button
              key={title}
              type="button"
              onClick={() => onChangeField('builderTitle', title)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                passData.builderTitle === title
                  ? 'bg-[#ffe600] text-[#0a231a] border-[#ffe600] font-bold shadow-md scale-105'
                  : 'bg-[#0c3827]/70 text-emerald-200/80 border-[#ffe600]/20 hover:border-[#ffe600]/50'
              }`}
            >
              {title}
            </button>
          ))}
        </div>
      </div>

      {/* Currently Shipping Chips Selection */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-mono text-[#ffe600] uppercase font-bold">
            CURRENTLY SHIPPING
          </label>
          <button
            onClick={() => onChangeField('shippingStatus', getRandomShipping())}
            className="text-[11px] font-mono text-[#ff3b68] hover:underline flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" /> Spin status
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {SHIPPING_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => onChangeField('shippingStatus', status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                passData.shippingStatus === status
                  ? 'bg-[#ff3b68] text-white border-[#ff3b68] font-bold shadow-md scale-105'
                  : 'bg-[#0c3827]/70 text-emerald-200/80 border-[#ffe600]/20 hover:border-[#ffe600]/50'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Optional Social Handles */}
      <div className="space-y-3 pt-2 border-t border-[#ffe600]/15">
        <label className="block text-xs font-mono text-[#ffe600] uppercase font-bold">
          OPTIONAL SOCIAL HANDLES & METADATA
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <span className="text-[11px] font-mono text-emerald-300/70 block mb-1">TWITTER / X</span>
            <input
              type="text"
              value={passData.xHandle}
              onChange={(e) => onChangeField('xHandle', e.target.value)}
              placeholder="e.g. username"
              className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
            />
          </div>
          <div>
            <span className="text-[11px] font-mono text-emerald-300/70 block mb-1">LOCATION</span>
            <input
              type="text"
              value={passData.location}
              onChange={(e) => onChangeField('location', e.target.value)}
              placeholder="e.g. Bengaluru, India"
              className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
            />
          </div>
          <div>
            <span className="text-[11px] font-mono text-emerald-300/70 block mb-1">GITHUB</span>
            <input
              type="text"
              value={passData.github}
              onChange={(e) => onChangeField('github', e.target.value)}
              placeholder="e.g. github-user"
              className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
            />
          </div>
          <div>
            <span className="text-[11px] font-mono text-emerald-300/70 block mb-1">TECH STACK</span>
            <input
              type="text"
              value={passData.techStack}
              onChange={(e) => onChangeField('techStack', e.target.value)}
              placeholder="e.g. React.js, TypeScript, Rust"
              className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
            />
          </div>
          <div className="sm:col-span-2">
            <span className="text-[11px] font-mono text-emerald-300/70 block mb-1">BEACH BAG ITEMS (COMMA SEPARATED)</span>
            <input
              type="text"
              value={passData.beachBagItems ? passData.beachBagItems.join(', ') : 'Coconut, VS Code, Lo-Fi Beats'}
              onChange={(e) => onChangeField('beachBagItems', e.target.value.split(',').map(s => s.trim()))}
              placeholder="e.g. Coconut, VS Code, Lo-Fi Beats"
              className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
