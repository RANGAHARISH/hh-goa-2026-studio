'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { CanonicalSvgRenderer } from '@/components/renderer/CanonicalSvgRenderer';
import { PassData } from '@/types/pass';

interface PublicPassClientProps {
  id: string;
  initialPassData: PassData;
}

export const PublicPassClient: React.FC<PublicPassClientProps> = ({ id, initialPassData }) => {
  return (
    <div className="min-h-screen bg-[#071b14] text-white flex flex-col items-center justify-center p-4 font-sans">
      <div className="max-w-xl w-full bg-[#0a231a] border border-[#ffe600]/30 rounded-3xl p-6 shadow-2xl space-y-6">
        {/* Verification Status Header */}
        <div className="flex items-center justify-between border-b border-[#ffe600]/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400/40 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-black text-white font-mono">OFFICIAL PASS VERIFIED</h1>
              <p className="text-xs font-mono text-[#ffe600]">BUILDER GOVERNMENT OF GOA</p>
            </div>
          </div>
          <span className="font-mono text-xs text-white bg-[#ff3b68] px-2.5 py-1 rounded-full font-bold">
            #{id}
          </span>
        </div>

        {/* Pass Graphic Card Preview */}
        <div className="rounded-2xl overflow-hidden shadow-xl border border-[#ffe600]/30">
          <CanonicalSvgRenderer passData={initialPassData} showStampAnimation={true} />
        </div>

        {/* Call to Action to Create Own Pass */}
        <div className="text-center pt-2 space-y-3">
          <p className="text-xs font-mono text-emerald-200">
            Build in Goa, ship from paradise. Create your official HH Goa 2026 Builder Passport now!
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#ffe600] text-[#0a231a] font-extrabold text-sm uppercase tracking-wider hover:bg-[#ffd700] transition-all shadow-lg cursor-pointer"
          >
            Create Your Goa Frame & Passport <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
