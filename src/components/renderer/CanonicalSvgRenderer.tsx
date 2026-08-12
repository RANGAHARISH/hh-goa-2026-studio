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

// =====================================================
// EXACT pixel positions measured from card.png (1536x1024)
// =====================================================
// Photo circle (decorative red/white zigzag border in bottom-right):
const PHOTO_CX = 1148;
const PHOTO_CY = 770;
const PHOTO_R = 145;

// Form field value positions — right after each label on the dotted line
// Row 1 (NAME): icon+label at ~195px, dotted line baseline ~345
const NAME_X = 260;
const NAME_Y = 345;

// Row 2 (TEAM NAME): icon+label at ~290px, dotted line baseline ~415
const TEAM_X = 330;
const TEAM_Y = 415;

// Row 3 (ROLE): icon+label at ~195px, dotted line baseline ~485
const ROLE_X = 260;
const ROLE_Y = 485;

// Row 4 (STACK): icon+label at ~205px, dotted line baseline ~555
const STACK_X = 260;
const STACK_Y = 555;

// Row 5 (FOCUS AREA / DOMAIN): icon+label at ~355px, dotted line baseline ~625
const FOCUS_X = 400;
const FOCUS_Y = 625;

// Bottom social bar
const SOCIAL_Y = 745;
const TWITTER_X = 385;
const EMAIL_X = 660;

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
    } = passData;

    // Compute Crop Image Transform
    const cropScale = cropPos?.zoom || 1;
    const cropOffsetX = ((cropPos?.x || 0) / 100) * PHOTO_R;
    const cropOffsetY = ((cropPos?.y || 0) / 100) * PHOTO_R;

    const W = 1536;
    const H = 1024;

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto drop-shadow-2xl select-none rounded-xl overflow-hidden"
        style={{ backgroundColor: '#071b14' }}
      >
        <defs>
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Space+Mono:wght@400;700&display=swap');
            .val { font-family: 'Inter', system-ui, sans-serif; fill: #1a0800; }
            .val-social { font-family: 'Space Mono', monospace; fill: #ffe600; }
          `}</style>

          {/* Clip mask for circular photo frame */}
          <clipPath id="photo-clip">
            <circle cx={PHOTO_CX} cy={PHOTO_CY} r={PHOTO_R} />
          </clipPath>
        </defs>

        {/* ===== LAYER 1: Card Template Background ===== */}
        <image
          href="https://res.cloudinary.com/jpvad0av/image/upload/v1786553006/card.png"
          x="0" y="0" width={W} height={H}
          preserveAspectRatio="xMidYMid slice"
        />

        {/* ===== LAYER 2: Dynamic Text Values on Dotted Lines ===== */}

        {/* NAME value */}
        {fullName.trim() && (
          <text x={NAME_X} y={NAME_Y} className="val" fontSize="24" fontWeight="700">
            {fullName}
          </text>
        )}

        {/* TEAM NAME value */}
        {shippingStatus.trim() && (
          <text x={TEAM_X} y={TEAM_Y} className="val" fontSize="22" fontWeight="700">
            {shippingStatus}
          </text>
        )}

        {/* ROLE value */}
        {role.trim() && (
          <text x={ROLE_X} y={ROLE_Y} className="val" fontSize="22" fontWeight="700">
            {role}
          </text>
        )}

        {/* STACK value */}
        {techStack.trim() && (
          <text x={STACK_X} y={STACK_Y} className="val" fontSize="22" fontWeight="700">
            {techStack.length > 28 ? techStack.slice(0, 28) + '…' : techStack}
          </text>
        )}

        {/* FOCUS AREA / DOMAIN value */}
        {builderTitle.trim() && (
          <text x={FOCUS_X} y={FOCUS_Y} className="val" fontSize="22" fontWeight="700">
            {builderTitle}
          </text>
        )}

        {/* X (TWITTER) handle */}
        {xHandle.trim() && (
          <text x={TWITTER_X} y={SOCIAL_Y} className="val-social" fontSize="16" fontWeight="700">
            @{xHandle.replace('@', '')}
          </text>
        )}

        {/* EMAIL */}
        {location.trim() && (
          <text x={EMAIL_X} y={SOCIAL_Y} className="val-social" fontSize="16" fontWeight="700">
            {location}
          </text>
        )}

        {/* ===== LAYER 3: Photo in Circular Frame ===== */}
        <g id="photo-area" style={{ cursor: 'pointer' }} onClick={onTriggerPhotoUpload}>
          {photoUrl ? (
            <image
              href={photoUrl}
              x={PHOTO_CX - PHOTO_R}
              y={PHOTO_CY - PHOTO_R}
              width={PHOTO_R * 2}
              height={PHOTO_R * 2}
              clipPath="url(#photo-clip)"
              preserveAspectRatio="xMidYMid slice"
              transform={`translate(${cropOffsetX}, ${cropOffsetY}) scale(${cropScale})`}
              style={{ transformOrigin: `${PHOTO_CX}px ${PHOTO_CY}px` }}
            />
          ) : (
            <g clipPath="url(#photo-clip)" style={{ cursor: 'pointer' }}>
              <rect x={PHOTO_CX - PHOTO_R} y={PHOTO_CY - PHOTO_R} width={PHOTO_R * 2} height={PHOTO_R * 2} fill="#1a3a2a" opacity="0.8" />
              <text x={PHOTO_CX} y={PHOTO_CY - 6} textAnchor="middle" fill="#ffe600" fontFamily="'Space Mono', monospace" fontSize="16" fontWeight="700">
                TAP TO UPLOAD
              </text>
              <text x={PHOTO_CX} y={PHOTO_CY + 18} textAnchor="middle" fill="#fff" fontFamily="'Inter', sans-serif" fontSize="13" opacity="0.8">
                Your photo here
              </text>
            </g>
          )}
        </g>

        {/* ===== LAYER 4: Holographic Foil ===== */}
        <HolographicFoil width={W} height={H} mouseX={mouseX} mouseY={mouseY} idSuffix="card-holo" />
      </svg>
    );
  }
);

CanonicalSvgRenderer.displayName = 'CanonicalSvgRenderer';
