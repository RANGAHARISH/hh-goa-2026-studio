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
          BOARDING PASS & PASSPORT DETAILS
        </h3>
        <button
          type="button"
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

      {/* Row 1: Name & Team Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-mono text-[#ffe600] uppercase mb-1 font-bold">
            NAME *
          </label>
          <input
            type="text"
            value={passData.fullName}
            onChange={(e) => onChangeField('fullName', e.target.value)}
            placeholder="e.g. Praveen Kumar"
            className="w-full bg-[#0c3827] border border-[#ffe600]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-emerald-400/40 text-sm focus:outline-none focus:border-[#ffe600] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-[#ffe600] uppercase mb-1 font-bold">
            TEAM NAME
          </label>
          <input
            type="text"
            value={passData.techStack}
            onChange={(e) => onChangeField('techStack', e.target.value)}
            placeholder="e.g. Operon Agency"
            className="w-full bg-[#0c3827] border border-[#ffe600]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-emerald-400/40 text-sm focus:outline-none focus:border-[#ffe600] transition-colors"
          />
        </div>
      </div>

      {/* Row 2: Role & Stack */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-mono text-[#ffe600] uppercase mb-1 font-bold">
            ROLE
          </label>
          <input
            type="text"
            value={passData.role}
            onChange={(e) => onChangeField('role', e.target.value)}
            placeholder="e.g. Founder / Full-Stack Dev"
            className="w-full bg-[#0c3827] border border-[#ffe600]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-emerald-400/40 text-sm focus:outline-none focus:border-[#ffe600] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-[#ffe600] uppercase mb-1 font-bold">
            STACK
          </label>
          <input
            type="text"
            value={passData.builderTitle}
            onChange={(e) => onChangeField('builderTitle', e.target.value)}
            placeholder="e.g. Next.js, Dograh, n8n"
            className="w-full bg-[#0c3827] border border-[#ffe600]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-emerald-400/40 text-sm focus:outline-none focus:border-[#ffe600] transition-colors"
          />
        </div>
      </div>

      {/* Row 3: Focus Area / Domain */}
      <div>
        <label className="block text-xs font-mono text-[#ffe600] uppercase mb-1 font-bold flex items-center justify-between">
          <span>FOCUS AREA / DOMAIN</span>
          <button
            type="button"
            onClick={() => onChangeField('shippingStatus', getRandomShipping())}
            className="text-[10px] font-mono text-[#ff3b68] hover:underline flex items-center gap-1 lowercase"
          >
            <RefreshCw className="w-2.5 h-2.5" /> spin
          </button>
        </label>
        <input
          type="text"
          value={passData.shippingStatus}
          onChange={(e) => onChangeField('shippingStatus', e.target.value)}
          placeholder="e.g. Voice AI for SMBs"
          className="w-full bg-[#0c3827] border border-[#ffe600]/30 rounded-xl px-3.5 py-2.5 text-white placeholder-emerald-400/40 text-sm focus:outline-none focus:border-[#ffe600] transition-colors"
        />
      </div>

      {/* Row 4 & 5: Socials & Contact Fields (X, IG, LinkedIn, GitHub, Email, Website) */}
      <div className="space-y-3 pt-2 border-t border-[#ffe600]/15">
        <span className="block text-xs font-mono text-[#ffe600] uppercase font-bold">SOCIALS & CONTACT</span>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={passData.xHandle}
            onChange={(e) => onChangeField('xHandle', e.target.value)}
            placeholder="@handle (X / Twitter)"
            className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
          />
          <input
            type="text"
            value={passData.instagram}
            onChange={(e) => onChangeField('instagram', e.target.value)}
            placeholder="@handle (Instagram)"
            className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={passData.linkedin}
            onChange={(e) => onChangeField('linkedin', e.target.value)}
            placeholder="LinkedIn URL / Handle"
            className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
          />
          <input
            type="text"
            value={passData.github}
            onChange={(e) => onChangeField('github', e.target.value)}
            placeholder="GitHub Username"
            className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="email"
            value={passData.email}
            onChange={(e) => onChangeField('email', e.target.value)}
            placeholder="Email Address"
            className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
          />
          <input
            type="text"
            value={passData.website}
            onChange={(e) => onChangeField('website', e.target.value)}
            placeholder="Portfolio / Website"
            className="w-full bg-[#0c3827] border border-[#ffe600]/20 rounded-xl px-3 py-2 text-white placeholder-emerald-400/40 text-xs focus:outline-none focus:border-[#ffe600]"
          />
        </div>
      </div>
    </div>
  );
};
