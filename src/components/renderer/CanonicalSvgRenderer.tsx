'use client';

import React, { forwardRef } from 'react';
import { PassData } from '@/types/pass';
import { HolographicFoil } from './HolographicFoil';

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
      photoUrl,
      cropPos,
      xHandle = '',
      location = '',
      techStack = '',
      beachBagItems = [],
    } = passData;

    const displayName = fullName.trim() ? fullName.toUpperCase() : '';
    const displayRole = role.trim() ? role : '';
    const displayTitle = builderTitle.trim() ? builderTitle : '';
    const displayShipping = shippingStatus.trim() ? shippingStatus : '';
    const displayXHandle = xHandle.trim() ? `@${xHandle.replace('@', '')}` : '';
    const displayLocation = location.trim() ? location : '';
    const displayTechStack = techStack.trim() ? techStack : '';

    // Compute Crop Image Transform
    const cropScale = cropPos?.zoom || 1;
    const cropOffsetX = ((cropPos?.x || 0) / 100) * 140;
    const cropOffsetY = ((cropPos?.y || 0) / 100) * 140;

    // Native Dimensions of card.png: 1536 x 1024
    const width = 1536;
    const height = 1024;

    // Exact circular photo frame position on card.png:
    // Center: (1075, 780), Radius: 130
    const photoCx = 1075;
    const photoCy = 780;
    const photoR = 130;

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

          {/* Precise Photo ClipPath matching the card.png circular frame */}
          <clipPath id="photo-clip-card">
            <circle cx={photoCx} cy={photoCy} r={photoR} />
          </clipPath>
        </defs>

        {/* ------------------------------------------------------------------- */}
        {/* CARD TEMPLATE (1536 x 1024)                                         */}
        {/* ------------------------------------------------------------------- */}
        <g id="card-template">
          {/* Background Card Template Image */}
          <image
            href="https://res.cloudinary.com/jpvad0av/image/upload/v1786553006/card.png"
            width="1536"
            height="1024"
            preserveAspectRatio="none"
          />

          {/* Photo Area — precisely aligned to the circular frame on the card */}
          <g id="photo-area" className="cursor-pointer" onClick={onTriggerPhotoUpload}>
            {photoUrl ? (
              <image
                id="user-photo"
                href={photoUrl}
                x={photoCx - photoR}
                y={photoCy - photoR}
                width={photoR * 2}
                height={photoR * 2}
                clipPath="url(#photo-clip-card)"
                preserveAspectRatio="xMidYMid slice"
                transform={`translate(${cropOffsetX}, ${cropOffsetY}) scale(${cropScale})`}
                style={{ transformOrigin: `${photoCx}px ${photoCy}px` }}
              />
            ) : (
              <g clipPath="url(#photo-clip-card)" className="cursor-pointer">
                <rect x={photoCx - photoR} y={photoCy - photoR} width={photoR * 2} height={photoR * 2} fill="#1a3a2a" opacity="0.85" />
                <text x={photoCx} y={photoCy - 10} textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="18" fontWeight="700">
                  TAP TO UPLOAD
                </text>
                <text x={photoCx} y={photoCy + 18} textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="14" opacity="0.8">
                  Your photo here
                </text>
              </g>
            )}

            {/* Upload Photo Badge below the circular frame */}
            <g id="upload-badge" transform={`translate(${photoCx}, ${photoCy + photoR + 20})`}>
              <rect x="-75" y="-16" width="150" height="32" rx="16" fill="#ffe600" stroke="#052e1b" strokeWidth="2" />
              <text x="0" y="5" textAnchor="middle" fill="#052e1b" className="font-mono" fontSize="13" fontWeight="800">
                📷 UPLOAD PIC
              </text>
            </g>
          </g>

          {/* ---- Dynamic Text Fields aligned to the card's form areas ---- */}

          {/* NAME field — next to the person icon, row 1 */}
          {displayName && (
            <text id="field-name" x="270" y="340" fill="#1a1a1a" className="font-sans" fontSize="22" fontWeight="700">
              {displayName}
            </text>
          )}

          {/* TEAM NAME field — row 2 */}
          {displayShipping && (
            <text id="field-team" x="270" y="405" fill="#1a1a1a" className="font-sans" fontSize="22" fontWeight="700">
              {displayShipping}
            </text>
          )}

          {/* ROLE field — row 3 */}
          {displayRole && (
            <text id="field-role" x="245" y="470" fill="#1a1a1a" className="font-sans" fontSize="22" fontWeight="700">
              {displayRole}
            </text>
          )}

          {/* STACK field — row 4 */}
          {displayTechStack && (
            <text id="field-stack" x="255" y="532" fill="#1a1a1a" className="font-sans" fontSize="22" fontWeight="700">
              {displayTechStack.slice(0, 30)}
            </text>
          )}

          {/* FOCUS AREA / DOMAIN field — row 5 */}
          {displayTitle && (
            <text id="field-focus" x="310" y="597" fill="#1a1a1a" className="font-sans" fontSize="22" fontWeight="700">
              {displayTitle}
            </text>
          )}

          {/* X (TWITTER) field — bottom social row */}
          {displayXHandle && (
            <text id="field-twitter" x="400" y="730" fill="#ffe600" className="font-mono" fontSize="16" fontWeight="700">
              {displayXHandle}
            </text>
          )}

          {/* LOCATION / EMAIL field */}
          {displayLocation && (
            <text id="field-email" x="680" y="730" fill="#ffe600" className="font-mono" fontSize="16" fontWeight="700">
              {displayLocation}
            </text>
          )}

          {/* Holographic Foil Overlay */}
          <HolographicFoil width={1536} height={1024} mouseX={mouseX} mouseY={mouseY} idSuffix="card-holo" />
        </g>
      </svg>
    );
  }
);

CanonicalSvgRenderer.displayName = 'CanonicalSvgRenderer';
