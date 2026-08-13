'use client';

import React, { useState } from 'react';
import { downloadPassPng } from '@/lib/export-engine';
import { shareToX } from '@/lib/share-x';
import { PassData } from '@/types/pass';
import confetti from 'canvas-confetti';
import { Stamp, Download, Link as LinkIcon, Check } from 'lucide-react';

interface ActionToolbarProps {
  passData: PassData;
  svgRef: React.RefObject<SVGSVGElement | null>;
  onTriggerStamp: () => void;
  onOpenPublishModal?: () => void;
}

export const ActionToolbar: React.FC<ActionToolbarProps> = ({
  passData,
  svgRef,
  onTriggerStamp,
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showXGuidance, setShowXGuidance] = useState(false);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#ffe600', '#ff3b68', '#00ffcc', '#ffffff'],
      });
    } catch (e) {
      // ignore
    }
  };

  const handleGenerateOfficial = () => {
    onTriggerStamp();
    triggerConfetti();
  };

  const handleDownloadPng = async () => {
    if (!svgRef.current) return;
    setIsExporting(true);
    try {
      await downloadPassPng(svgRef.current, `HH-Goa-2026-Passport-${passData.publicPassId}.png`);
      triggerConfetti();
    } catch (err) {
      alert('Failed to generate high-resolution PNG export.');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePostOnX = async () => {
    let imageBlob: Blob | undefined;
    let imageBase64: string | undefined;
    
    if (svgRef.current) {
      try {
        const { exportSvgToCanvas } = await import('@/lib/export-engine');
        const res = await exportSvgToCanvas(svgRef.current, 2);
        imageBlob = res.blob;

        // Convert blob to base64 for API upload
        imageBase64 = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(res.blob);
        });
      } catch (e) {
        // ignore
      }
    }

    const userName = passData.fullName.trim() || 'Harish';
    const passId = passData.publicPassId || 'HH-GOA-2782';

    // Upload to local JSON/PNG API store before sharing
    try {
      await fetch('/api/passes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          publicPassId: passId,
          fullName: passData.fullName || 'Harish',
          role: passData.role,
          builderTitle: passData.builderTitle,
          shippingStatus: passData.shippingStatus,
          techStack: passData.techStack,
          xHandle: passData.xHandle,
          location: passData.location,
          photoUrl: passData.photoUrl,
          cropPos: passData.cropPos,
          imageBase64,
        }),
      });
    } catch (e) {
      // ignore
    }

    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://hhgoa-own-id-card.vercel.app';
    const shareUrl = `${origin}/pass/${passId}`;

    const tweetText = `🌴 Goa, but in builder mode.
Just got my Hacker Goa House Builder Card 👀🔥 👤 ${userName}
Ready to build, ship & connect with amazing builders in Goa. 🚀🌊
Get yours: ${shareUrl}
#FrameInGoa #HHGoa2026`;

    const shareRes = await shareToX({
      title: 'HH Goa 2026 Builder Card',
      text: tweetText,
      imageBlob,
    });

    if (shareRes.method === 'x-intent') {
      setShowXGuidance(true);
      setTimeout(() => setShowXGuidance(false), 8000);
    }
  };

  const handleCopyLink = () => {
    const url = 'https://hhgoa-own-id-card.vercel.app';
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  return (
    <div className="space-y-4 max-w-2xl mx-auto px-2">
      {/* Primary Generator CTA Button */}
      <button
        onClick={handleGenerateOfficial}
        className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#ff3b68] via-[#ffe600] to-[#ff3b68] text-[#0a231a] font-extrabold text-base sm:text-lg tracking-wider uppercase shadow-xl hover:shadow-[#ffe600]/20 transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 border border-white/30 cursor-pointer"
      >
        <Stamp className="w-5 h-5 text-[#0a231a]" />
        GENERATE OFFICIAL STAMP
      </button>

      {/* Main Action Grid - Equal Height & Single Line Alignment */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Share on X */}
        <button
          onClick={handlePostOnX}
          className="w-full h-12 px-4 rounded-xl bg-black hover:bg-zinc-900 border border-[#ffe600]/40 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all hover:border-[#ffe600] active:scale-[0.99] whitespace-nowrap cursor-pointer"
        >
          <svg className="w-4 h-4 fill-current text-white flex-shrink-0" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          <span>Share on X</span>
          <span className="text-[#ffe600] font-mono text-xs font-bold">#FrameInGoa</span>
        </button>

        {/* Download Ultra HD PNG */}
        <button
          onClick={handleDownloadPng}
          disabled={isExporting}
          className="w-full h-12 px-4 rounded-xl bg-[#ffe600] hover:bg-[#ffd700] text-[#0a231a] font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.99] disabled:opacity-50 whitespace-nowrap cursor-pointer"
        >
          <Download className="w-4 h-4 flex-shrink-0" />
          <span>{isExporting ? 'Exporting...' : 'Download Ultra HD PNG'}</span>
        </button>
      </div>

      {/* Copy Share Link */}
      <div className="flex items-center justify-center pt-1">
        <button
          onClick={handleCopyLink}
          className="px-4 py-2 rounded-lg bg-[#0c3827] hover:bg-[#0f382a] border border-[#ffe600]/30 text-emerald-200 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
        >
          {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <LinkIcon className="w-4 h-4 text-[#ffe600]" />}
          {copiedLink ? 'Link Copied!' : 'Copy Share Link'}
        </button>
      </div>

      {/* Desktop X Intent Guidance Notice */}
      {showXGuidance && (
        <div className="p-3 bg-zinc-900 border border-[#ffe600]/50 rounded-xl text-xs text-emerald-200 font-mono space-y-1 animate-fade-in">
          <p className="font-bold text-[#ffe600] flex items-center gap-1">
            💡 Desktop X Notice:
          </p>
          <p>
            X opened with your customized post text & <span className="text-[#ff3b68]">#FrameInGoa #HHGoa2026</span>.
            Please attach your downloaded card PNG image directly to your post!
          </p>
        </div>
      )}
    </div>
  );
};
