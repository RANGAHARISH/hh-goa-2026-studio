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
// EXACT pixel positions for card.png (1536x1024 native coordinates)
// =====================================================
// Photo circle center and radius inside the printed red/white zigzag ring:
const PHOTO_CX = 1148;
const PHOTO_CY = 785;
const PHOTO_R = 145;

// Text field X coordinates (placed right on the dotted line AFTER each label):
const NAME_X = 290;
const TEAM_X = 350;
const ROLE_X = 290;
const STACK_X = 290;

// Text field Y baselines (aligned perfectly with each printed row line):
const NAME_Y = 360;
const TEAM_Y = 430;
const ROLE_Y = 515;
const STACK_Y = 585;

// Bottom social bar (user input positions)
const SOCIAL_Y = 745;
const TWITTER_X = 245;
const EMAIL_X = 520;

export const CanonicalSvgRenderer = forwardRef<SVGSVGElement, CanonicalSvgRendererProps>(
  ({ passData, mouseX = 0, mouseY = 0, onTriggerPhotoUpload }, ref) => {
    const {
      fullName = '',
      role = '',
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

          {/* Precise Clip mask for circular photo frame */}
          <clipPath id="photo-clip">
            <circle cx={PHOTO_CX} cy={PHOTO_CY} r={PHOTO_R} />
          </clipPath>
        </defs>

        {/* ===== LAYER 1: Background Template Image ===== */}
        <image
          href="https://res.cloudinary.com/jpvad0av/image/upload/v1786553006/card.png"
          x="0" y="0" width={W} height={H}
          preserveAspectRatio="none"
        />

        {/* ===== COVER PATCHES: Erase Unused Printed Text from Background Image ===== */}

        {/* Erase printed FOCUS AREA / DOMAIN row from parchment background */}
        <rect x="120" y="605" width="460" height="55" fill="#f2e4c2" />

        {/* Erase unused social labels (INSTAGRAM, LINKEDIN, GITHUB) */}
        <rect x="210" y="765" width="220" height="115" fill="#071b14" />

        {/* Erase unused WEBSITE / PORTFOLIO label */}
        <rect x="480" y="765" width="260" height="115" fill="#071b14" />

        {/* ===== LAYER 2: Dynamic Text Values on Dotted Lines ===== */}

        {/* 1. NAME value */}
        {fullName.trim() && (
          <text x={NAME_X} y={NAME_Y} className="val" fontSize="24" fontWeight="700">
            {fullName}
          </text>
        )}

        {/* 2. TEAM NAME value */}
        {shippingStatus.trim() && (
          <text x={TEAM_X} y={TEAM_Y} className="val" fontSize="22" fontWeight="700">
            {shippingStatus}
          </text>
        )}

        {/* 3. ROLE value */}
        {role.trim() && (
          <text x={ROLE_X} y={ROLE_Y} className="val" fontSize="22" fontWeight="700">
            {role}
          </text>
        )}

        {/* 4. STACK value */}
        {techStack.trim() && (
          <text x={STACK_X} y={STACK_Y} className="val" fontSize="22" fontWeight="700">
            {techStack.length > 28 ? techStack.slice(0, 28) + '…' : techStack}
          </text>
        )}

        {/* X (TWITTER) USERNAME replacing printed label */}
        {xHandle.trim() && (
          <g id="x-social-replaced">
            {/* Erase printed X (TWITTER) text */}
            <rect x="240" y="725" width="130" height="30" fill="#071b14" />
            <text x={TWITTER_X} y={SOCIAL_Y} className="val-social" fontSize="16" fontWeight="700">
              @{xHandle.replace('@', '')}
            </text>
          </g>
        )}

        {/* EMAIL replacing printed label */}
        {location.trim() && (
          <g id="email-replaced">
            {/* Erase printed EMAIL text */}
            <rect x="420" y="725" width="120" height="30" fill="#071b14" />
            <text x={EMAIL_X} y={SOCIAL_Y} className="val-social" fontSize="16" fontWeight="700">
              {location}
            </text>
          </g>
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
              <rect x={PHOTO_CX - PHOTO_R} y={PHOTO_CY - PHOTO_R} width={PHOTO_R * 2} height={PHOTO_R * 2} fill="#1a3a2a" opacity="0.85" />
              <text x={PHOTO_CX} y={PHOTO_CY - 6} textAnchor="middle" fill="#ffe600" fontFamily="'Space Mono', monospace" fontSize="16" fontWeight="700">
                TAP TO UPLOAD
              </text>
              <text x={PHOTO_CX} y={PHOTO_CY + 18} textAnchor="middle" fill="#fff" fontFamily="'Inter', sans-serif" fontSize="13" opacity="0.8">
                Select image to upload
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
