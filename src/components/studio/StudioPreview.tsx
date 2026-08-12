'use client';

import React, { useRef, useState } from 'react';
import { PassData } from '@/types/pass';
import { CanonicalSvgRenderer } from '../renderer/CanonicalSvgRenderer';
import { ActionToolbar } from './ActionToolbar';
import { Sparkles, Maximize2 } from 'lucide-react';

interface StudioPreviewProps {
  passData: PassData;
  svgRef: React.RefObject<SVGSVGElement | null>;
  showStampAnimation: boolean;
  onTriggerStamp: () => void;
  onOpenPublishModal: () => void;
  onTriggerPhotoUpload?: () => void;
}

export const StudioPreview: React.FC<StudioPreviewProps> = ({
  passData,
  svgRef,
  showStampAnimation,
  onTriggerStamp,
  onOpenPublishModal,
  onTriggerPhotoUpload,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => setMousePos({ x: 0, y: 0 });

  return (
    <div className="space-y-4 lg:sticky lg:top-20">
      {/* Live Ultra-HD Header */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <h3 className="font-extrabold text-white text-sm uppercase tracking-wider font-mono flex items-center gap-1.5">
            LIVE ULTRA-HD PREVIEW
          </h3>
        </div>
        <span className="text-xs font-mono text-[#ffe600] bg-[#ffe600]/10 border border-[#ffe600]/30 px-2.5 py-0.5 rounded-full font-bold">
          1536×1024 CARD
        </span>
      </div>

      {/* Card Preview Container with Holographic Tilt Effect */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative bg-[#071b14] border-2 border-[#ffe600]/30 rounded-2xl p-3 sm:p-4 shadow-2xl transition-transform duration-200 ease-out"
        style={{
          transform: `perspective(1000px) rotateX(${-mousePos.y * 6}deg) rotateY(${mousePos.x * 6}deg)`,
        }}
      >
        <CanonicalSvgRenderer
          ref={svgRef}
          passData={passData}
          mouseX={mousePos.x}
          mouseY={mouseY(mousePos)}
          showStampAnimation={showStampAnimation}
          onTriggerPhotoUpload={onTriggerPhotoUpload}
        />
      </div>

      {/* Actions Toolbar */}
      <ActionToolbar
        passData={passData}
        svgRef={svgRef}
        onTriggerStamp={onTriggerStamp}
        onOpenPublishModal={onOpenPublishModal}
      />
    </div>
  );
};

function mouseY(mousePos: { x: number; y: number }): number {
  return mousePos.y;
}
