'use client';

import React, { forwardRef } from 'react';
import { PassData } from '@/types/pass';
import { HolographicFoil } from './HolographicFoil';
import { QrCodeSvg } from './QrCodeSvg';
import { Camera } from 'lucide-react';

interface CanonicalSvgRendererProps {
  passData: PassData;
  mouseX?: number;
  mouseY?: number;
  showStampAnimation?: boolean;
  onTriggerPhotoUpload?: () => void;
}

export const CanonicalSvgRenderer = forwardRef<SVGSVGElement, CanonicalSvgRendererProps>(
  ({ passData, mouseX = 0, mouseY = 0, onTriggerPhotoUpload }, ref) => {
    const {
      fullName = '',
      role = '',
      builderTitle = '',
      shippingStatus = '',
      publicPassId = 'HHGOA-2026-7757',
      photoUrl,
      cropPos,
      xHandle = '',
      location = '',
      techStack = '',
      beachBagItems = [],
    } = passData;

    const passUrl = `https://hhgoa.com/pass?id=${publicPassId}`;

    const displayName = fullName.trim() ? fullName.toUpperCase() : 'YOUR NAME';
    const displayRole = role.trim() ? role.toUpperCase() : 'YOUR ROLE';
    const displayTitle = builderTitle.trim() ? builderTitle : 'YOUR TITLE';
    const displayShipping = shippingStatus.trim() ? shippingStatus : 'a beach-ready API';
    const displayXHandle = xHandle.trim() ? `@${xHandle.replace('@', '')}` : '@YOURHANDLE';
    const displayLocation = location.trim() ? location : 'Goa, India';
    const displayTechStack = techStack.trim() ? techStack : 'React.js, TypeScript, Rust';

    const item1 = beachBagItems[0] || 'Coconut';
    const item2 = beachBagItems[1] || 'VS Code';
    const item3 = beachBagItems[2] || 'Lo-Fi Beats';

    // Compute Crop Image Transform
    const cropScale = cropPos?.zoom || 1;
    const cropOffsetX = ((cropPos?.x || 0) / 100) * 200;
    const cropOffsetY = ((cropPos?.y || 0) / 100) * 200;

    // Native Dimensions of card.png: 1536 x 1024
    const width = 1536;
    const height = 1024;

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto drop-shadow-2xl select-none rounded-xl overflow-hidden"
        style={{ backgroundColor: '#071b14' }}
      >
        <defs>
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,700;1,9..144,400&family=Inter:wght@400;600;800&family=Space+Mono:wght@400;700&display=swap');
            .font-serif { font-family: 'Fraunces', Georgia, serif; }
            .font-mono { font-family: 'Space Mono', monospace; }
            .font-sans { font-family: 'Inter', system-ui, sans-serif; }
          `}</style>

          {/* Precise Photo ClipPath for card.png circular frame (cx=490, cy=460, r=210) */}
          <clipPath id="photo-clip-card">
            <circle cx="490" cy="460" r="210" />
          </clipPath>
        </defs>

        {/* ------------------------------------------------------------------- */}
        {/* NEW CLOUDINARY CARD TEMPLATE (1536 x 1024)                          */}
        {/* ------------------------------------------------------------------- */}
        <g id="card-template">
          {/* Background Card Template Image */}
          <image
            href="https://res.cloudinary.com/jpvad0av/image/upload/v1786553006/card.png"
            width="1536"
            height="1024"
            preserveAspectRatio="none"
          />

          {/* Photo Area inside SVG Group with clipPath */}
          <g id="photo-area" className="cursor-pointer" onClick={onTriggerPhotoUpload}>
            {photoUrl ? (
              <image
                id="user-photo"
                href={photoUrl}
                x="280"
                y="250"
                width="420"
                height="420"
                clipPath="url(#photo-clip-card)"
                preserveAspectRatio="xMidYMin slice"
                transform={`translate(${cropOffsetX}, ${cropOffsetY}) scale(${cropScale})`}
                style={{ transformOrigin: '490px 460px' }}
              />
            ) : (
              <g clipPath="url(#photo-clip-card)">
                <rect x="280" y="250" width="420" height="420" fill="#0c3827" />
                <text x="490" y="445" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="24" fontWeight="700">
                  NO PHOTO UPLOADED
                </text>
                <text x="490" y="485" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="18">
                  Click to upload photo
                </text>
              </g>
            )}

            {/* Direct Upload Photo Button Badge on Frame */}
            <g id="upload-badge" transform="translate(490, 640)">
              <rect x="-90" y="-22" width="180" height="44" rx="22" fill="#ffe600" stroke="#052e1b" strokeWidth="3" />
              <text x="0" y="6" textAnchor="middle" fill="#052e1b" className="font-mono" fontSize="15" fontWeight="800">
                📷 UPLOAD PHOTO
              </text>
            </g>
          </g>

          {/* Dynamic Name Banner Overlay */}
          <text id="field-name" x="490" y="740" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="36" fontWeight="800" letterSpacing="2">
            {displayName}
          </text>

          {/* Role Sub-Pill Overlay */}
          <text id="field-role" x="490" y="795" textAnchor="middle" fill="#052e1b" className="font-mono" fontSize="20" fontWeight="800" letterSpacing="2">
            ⚡ {displayRole} ⚡
          </text>

          {/* Right Side Stats Column Overlay */}
          <g id="right-column-stats">
            {/* Builder Class Title */}
            <text id="field-builder-title" x="1080" y="320" fill="#052e1b" className="font-serif" fontSize="24" fontWeight="800">
              {displayTitle}
            </text>

            {/* Currently Shipping */}
            <text id="field-currently-shipping" x="1080" y="420" fill="#ff3b68" className="font-serif" fontSize="22" fontWeight="800">
              {displayShipping}
            </text>

            {/* X Handle & Location */}
            <text id="field-twitter-handle" x="1080" y="520" fill="#052e1b" className="font-mono" fontSize="18" fontWeight="700">
              {displayXHandle}
            </text>
            <text id="field-location" x="1080" y="560" fill="#0c3827" className="font-sans" fontSize="16" fontWeight="600">
              {displayLocation}
            </text>
            <text id="field-tech-stack" x="1080" y="600" fill="#0c3827" className="font-mono" fontSize="14" opacity="0.9">
              [{displayTechStack.slice(0, 24)}]
            </text>

            {/* Beach Bag Items Checklist */}
            <g id="bag-items-checklist" transform="translate(1080, 680)">
              <text id="field-bag-1" x="0" y="24" fill="#052e1b" className="font-mono" fontSize="16" fontWeight="700">
                • {item1}
              </text>
              <text id="field-bag-2" x="0" y="56" fill="#052e1b" className="font-mono" fontSize="16" fontWeight="700">
                • {item2}
              </text>
              <text id="field-bag-3" x="0" y="88" fill="#052e1b" className="font-mono" fontSize="16" fontWeight="700">
                • {item3}
              </text>
            </g>
          </g>

          {/* Passport ID Text Overlay */}
          <text id="field-pass-id" x="490" y="880" textAnchor="middle" fill="#052e1b" className="font-mono" fontSize="22" fontWeight="800">
            PASSPORT ID: {publicPassId}
          </text>

          {/* Dynamic QR Code Area */}
          <g id="qr-area" transform="translate(1260, 720)">
            <QrCodeSvg value={passUrl} size={170} x={0} y={0} />
          </g>

          {/* Holographic Foil Overlay */}
          <HolographicFoil width={1536} height={1024} mouseX={mouseX} mouseY={mouseY} idSuffix="card-holo" />
        </g>
      </svg>
    );
  }
);

CanonicalSvgRenderer.displayName = 'CanonicalSvgRenderer';
