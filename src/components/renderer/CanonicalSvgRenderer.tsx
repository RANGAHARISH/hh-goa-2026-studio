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
const FOCUS_X = 490; // Shifted right so it starts AFTER "FOCUS AREA / DOMAIN" label

// Text field Y baselines (aligned perfectly with each printed row line):
const NAME_Y = 360;
const TEAM_Y = 430;
const ROLE_Y = 515;
const STACK_Y = 585;
const FOCUS_Y = 655;

// Bottom social bar
const SOCIAL_Y = 750;
const TWITTER_X = 385;
const EMAIL_X = 660;

export const CanonicalSvgRenderer = forwardRef<SVGSVGElement, CanonicalSvgRendererProps>(
  ({ passData, mouseX = 0, mouseY = 0, showStampAnimation = false, onTriggerPhotoUpload }, ref) => {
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
        className="w-full h-auto drop-shadow-2xl select-none rounded-xl overflow-hidden relative"
        style={{ backgroundColor: '#071b14' }}
      >
        <defs>
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Space+Mono:wght@400;700&display=swap');
            .val { font-family: 'Inter', system-ui, sans-serif; fill: #1a0800; }
            .val-social { font-family: 'Space Mono', monospace; fill: #ffe600; }
            @keyframes stampSlam {
              0% { transform: scale(2.5) rotate(-35deg); opacity: 0; }
              70% { transform: scale(0.95) rotate(-10deg); opacity: 1; }
              100% { transform: scale(1) rotate(-12deg); opacity: 1; }
            }
            .animate-stamp-slam {
              transform-origin: 1370px 840px;
              animation: stampSlam 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
            }
          `}</style>

          {/* Precise Clip mask for circular photo frame */}
          <clipPath id="photo-clip">
            <circle cx={PHOTO_CX} cy={PHOTO_CY} r={PHOTO_R} />
          </clipPath>
        </defs>

        {/* ===== LAYER 1: Background Template Image (1-to-1 viewBox mapping) ===== */}
        <image
          href="https://res.cloudinary.com/jpvad0av/image/upload/v1786553006/card.png"
          x="0" y="0" width={W} height={H}
          preserveAspectRatio="none"
        />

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

        {/* 5. FOCUS AREA / DOMAIN value (starts after "FOCUS AREA / DOMAIN" label) */}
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

        {/* ===== LAYER 4: PERMANENT STAMP BESIDE PROFILE PHOTO ===== */}
        {showStampAnimation && (
          <g id="official-verified-stamp" className="animate-stamp-slam">
            <g transform="translate(1370, 840) rotate(-12)">
              {/* Outer Circular Double Stamp Ring */}
              <circle cx="0" cy="0" r="115" fill="none" stroke="#ff3b68" strokeWidth="7" opacity="0.95" />
              <circle cx="0" cy="0" r="105" fill="none" stroke="#ffe600" strokeWidth="3" strokeDasharray="7 4" opacity="0.9" />
              
              {/* Inner Stamp Fill Backdrop */}
              <circle cx="0" cy="0" r="100" fill="#071b14" opacity="0.92" />

              {/* Verified Star Badge */}
              <path
                d="M 0 -55 L 12 -30 L 38 -30 L 17 -14 L 25 12 L 0 -6 L -25 12 L -17 -14 L -38 -30 L -12 -30 Z"
                fill="#ffe600"
              />

              {/* Stamp Text */}
              <text x="0" y="-8" textAnchor="middle" fill="#ffffff" fontFamily="'Inter', sans-serif" fontSize="17" fontWeight="900" letterSpacing="1.5">
                VERIFIED
              </text>
              <text x="0" y="16" textAnchor="middle" fill="#ffe600" fontFamily="'Space Mono', monospace" fontSize="18" fontWeight="800" letterSpacing="1">
                BUILDER 2026
              </text>
              <text x="0" y="38" textAnchor="middle" fill="#ff3b68" fontFamily="'Inter', sans-serif" fontSize="14" fontWeight="800" letterSpacing="2">
                ★ OFFICIAL PASS ★
              </text>
            </g>
          </g>
        )}

        {/* ===== LAYER 5: Holographic Foil ===== */}
        <HolographicFoil width={W} height={H} mouseX={mouseX} mouseY={mouseY} idSuffix="card-holo" />
      </svg>
    );
  }
);

CanonicalSvgRenderer.displayName = 'CanonicalSvgRenderer';
