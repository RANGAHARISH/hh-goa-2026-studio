'use client';

import React, { useState, useEffect, useRef } from 'react';
import { PassData, PassFormat, CropPosition } from '@/types/pass';
import { generatePassId } from '@/lib/pass-id';
import { StudioHeader } from '@/components/studio/StudioHeader';
import { StudioHero } from '@/components/studio/StudioHero';
import { FormatSelector } from '@/components/studio/FormatSelector';
import { PhotoCropper } from '@/components/studio/PhotoCropper';
import { PassForm } from '@/components/studio/PassForm';
import { StudioPreview } from '@/components/studio/StudioPreview';
import { HypeModal } from '@/components/studio/HypeModal';
import { PublishPassModal } from '@/components/studio/PublishPassModal';

const INITIAL_PASS_DATA: PassData = {
  publicPassId: 'HHGOA-2026-7757',
  format: 'builder-id',
  fullName: '',
  role: '',
  builderTitle: '',
  shippingStatus: '',
  xHandle: '',
  linkedin: '',
  github: '',
  instagram: '',
  email: '',
  website: '',
  location: '',
  techStack: '',
  beachBagItems: [],
  photoUrl: '',
  cropPos: { x: 0, y: 0, zoom: 1 },
  isGenerated: false,
  issuedAt: '28-31 OCT 2026',
  rarityTier: 'LEGENDARY',
  securityClearance: 'BUILDER',
  teamMembers: [],
};

export default function PassStudioPage() {
  const [viewMode, setViewMode] = useState<'landing' | 'studio'>('landing');
  const [passData, setPassData] = useState<PassData>(INITIAL_PASS_DATA);
  const [isHypeModalOpen, setIsHypeModalOpen] = useState(false);
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [showStampAnimation, setShowStampAnimation] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const handleOpenStudio = () => {
    setViewMode('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToLanding = () => {
    setViewMode('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Restore draft state from localStorage or initialize fresh client pass ID
  useEffect(() => {
    try {
      const saved = localStorage.getItem('hh_goa_pass_draft');
      if (saved) {
        const parsed = JSON.parse(saved);
        setPassData((prev) => ({ ...prev, ...parsed, format: 'builder-id' }));
      } else {
        setPassData((prev) => ({ ...prev, publicPassId: generatePassId() }));
      }
    } catch (e) {
      setPassData((prev) => ({ ...prev, publicPassId: generatePassId() }));
    }
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    try {
      const { photoUrl, ...rest } = passData;
      localStorage.setItem('hh_goa_pass_draft', JSON.stringify(rest));
    } catch (e) {
      // ignore
    }
  }, [passData]);

  const handleUpdateField = (key: keyof PassData, value: any) => {
    setPassData((prev) => ({ ...prev, [key]: value }));
  };

  const handleFormatSelect = (format: PassFormat) => {
    setPassData((prev) => ({ ...prev, format }));
  };

  const handleTriggerStamp = () => {
    setShowStampAnimation(true);
    setTimeout(() => setShowStampAnimation(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#071b14] text-white flex flex-col font-sans selection:bg-[#ffe600] selection:text-[#0a231a]">
      {/* Header Bar */}
      <StudioHeader
        onOpenHypeModal={() => setIsHypeModalOpen(true)}
        viewMode={viewMode}
        onBackToLanding={handleBackToLanding}
      />

      {/* View 1: 100% Fullscreen Landing Page */}
      {viewMode === 'landing' ? (
        <StudioHero onNavigateToStudio={handleOpenStudio} />
      ) : (
        /* View 2: Card Generator Studio */
        <div className="flex-1 flex flex-col animate-fade-in">
          {/* Format Badge Banner */}
          <FormatSelector currentFormat={passData.format} onSelectFormat={handleFormatSelect} />

          {/* Main Studio Two-Column Grid */}
          <main className="max-w-7xl mx-auto px-4 py-6 w-full flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Form Controls & Photo Upload (7 cols on desktop) */}
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                <PhotoCropper
                  photoUrl={passData.photoUrl}
                  cropPos={passData.cropPos}
                  onChangePhoto={(url) => handleUpdateField('photoUrl', url)}
                  onChangeCrop={(crop) => handleUpdateField('cropPos', crop)}
                />

                <PassForm passData={passData} onChangeField={handleUpdateField} />
              </div>

              {/* Right Column: Live Ultra-HD Preview & Toolbar (5 cols on desktop, top on mobile) */}
              <div className="lg:col-span-5 order-1 lg:order-2">
                <StudioPreview
                  passData={passData}
                  svgRef={svgRef}
                  showStampAnimation={showStampAnimation}
                  onTriggerStamp={handleTriggerStamp}
                  onOpenPublishModal={() => setIsPublishModalOpen(true)}
                  onTriggerPhotoUpload={() => document.getElementById('hidden-photo-input')?.click()}
                />
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer className="border-t border-[#ffe600]/15 bg-[#0a231a] py-6 px-4 text-center text-xs font-mono text-emerald-200/60 space-y-1">
            <p>HACKER HOUSE GOA 2026 • HOLOGRAPHIC DIPLOMATIC PASSPORT STUDIO</p>
            <p className="text-[#ffe600]">Build in Goa, ship from paradise. #FrameInGoa</p>
          </footer>
        </div>
      )}

      {/* Modals */}
      <HypeModal isOpen={isHypeModalOpen} onClose={() => setIsHypeModalOpen(false)} />
      <PublishPassModal
        isOpen={isPublishModalOpen}
        passData={passData}
        onClose={() => setIsPublishModalOpen(false)}
        onPublishedSuccess={(url) => {
          setIsPublishModalOpen(false);
          alert(`Pass successfully published! Verification URL:\n${url}`);
        }}
      />
    </div>
  );
}
