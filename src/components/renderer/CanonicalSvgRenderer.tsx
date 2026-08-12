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
    } = passData;

    const displayName = fullName.trim() ? fullName.toUpperCase() : '';
    const displayTeamName = shippingStatus.trim() ? shippingStatus : '';
    const displayRole = role.trim() ? role : '';
    const displayStack = techStack.trim() ? techStack : '';
    const displayFocus = builderTitle.trim() ? builderTitle : '';
    const displayXHandle = xHandle.trim() ? `@${xHandle.replace('@', '')}` : '';
    const displayEmail = location.trim() ? location : '';

    // Compute Crop Image Transform
    const cropScale = cropPos?.zoom || 1;
    const cropOffsetX = ((cropPos?.x || 0) / 100) * 130;
    const cropOffsetY = ((cropPos?.y || 0) / 100) * 130;

    // Native Dimensions of card.png: 1536 x 1024
    const width = 1536;
    const height = 1024;

    // =====================================================
    // EXACT circular photo frame position on card.png
    // The decorative red/gold bordered circle in bottom-right
    // Measured from the card template image:
    // Center: (1080, 775), Radius: 120
    // =====================================================
    const photoCx = 1080;
    const photoCy = 775;
    const photoR = 120;

    // =====================================================
    // TEXT FIELD POSITIONS — measured from the card.png
    // Each row has an icon + label, then a dotted line area
    // The text values go ON TOP of those dotted lines
    // =====================================================
    // Row positions (x is where the dotted line starts, y is baseline)
    const fieldX = 220;      // x position after the icon+label
    const nameY = 295;       // NAME row baseline
    const teamY = 360;       // TEAM NAME row baseline
    const roleY = 425;       // ROLE row baseline
    const stackY = 490;      // STACK row baseline
    const focusY = 560;      // FOCUS AREA / DOMAIN row baseline

    // Bottom social bar positions
    const socialY1 = 735;    // X (TWITTER) / EMAIL row
    const socialX1 = 395;    // X handle position (after icon)
    const socialX2 = 630;    // EMAIL position (after icon)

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

        {/* Background Card Template Image */}
        <image
          href="https://res.cloudinary.com/jpvad0av/image/upload/v1786553006/card.png"
          width={width}
          height={height}
          preserveAspectRatio="none"
        />

        {/* ======== DYNAMIC TEXT FIELDS ON DOTTED LINES ======== */}

        {/* 1. NAME — on the dotted line after "NAME" label */}
        {displayName && (
          <text
            x={fieldX}
            y={nameY}
            fill="#1a0a00"
            className="font-sans"
            fontSize="24"
            fontWeight="800"
            letterSpacing="1"
          >
            {displayName}
          </text>
        )}

        {/* 2. TEAM NAME — on the dotted line after "TEAM NAME" label */}
        {displayTeamName && (
          <text
            x={fieldX + 60}
            y={teamY}
            fill="#1a0a00"
            className="font-sans"
            fontSize="22"
            fontWeight="700"
          >
            {displayTeamName}
          </text>
        )}

        {/* 3. ROLE — on the dotted line after "ROLE" label */}
        {displayRole && (
          <text
            x={fieldX}
            y={roleY}
            fill="#1a0a00"
            className="font-sans"
            fontSize="22"
            fontWeight="700"
          >
            {displayRole}
          </text>
        )}

        {/* 4. STACK — on the dotted line after "STACK" label */}
        {displayStack && (
          <text
            x={fieldX + 20}
            y={stackY}
            fill="#1a0a00"
            className="font-sans"
            fontSize="22"
            fontWeight="700"
          >
            {displayStack.slice(0, 30)}
          </text>
        )}

        {/* 5. FOCUS AREA / DOMAIN — on the dotted line after label */}
        {displayFocus && (
          <text
            x={fieldX + 140}
            y={focusY}
            fill="#1a0a00"
            className="font-sans"
            fontSize="22"
            fontWeight="700"
          >
            {displayFocus}
          </text>
        )}

        {/* ======== BOTTOM SOCIAL BAR ======== */}

        {/* X (TWITTER) handle */}
        {displayXHandle && (
          <text
            x={socialX1}
            y={socialY1}
            fill="#ffe600"
            className="font-mono"
            fontSize="17"
            fontWeight="700"
          >
            {displayXHandle}
          </text>
        )}

        {/* EMAIL */}
        {displayEmail && (
          <text
            x={socialX2}
            y={socialY1}
            fill="#ffe600"
            className="font-mono"
            fontSize="17"
            fontWeight="700"
          >
            {displayEmail}
          </text>
        )}

        {/* ======== PHOTO AREA ======== */}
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
              <rect
                x={photoCx - photoR}
                y={photoCy - photoR}
                width={photoR * 2}
                height={photoR * 2}
                fill="#1a3a2a"
                opacity="0.85"
              />
              <text x={photoCx} y={photoCy - 8} textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="16" fontWeight="700">
                TAP TO UPLOAD
              </text>
              <text x={photoCx} y={photoCy + 16} textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="13" opacity="0.8">
                Your photo here
              </text>
            </g>
          )}

          {/* Upload Photo Badge below the circular frame */}
          <g id="upload-badge" transform={`translate(${photoCx}, ${photoCy + photoR + 18})`}>
            <rect x="-65" y="-14" width="130" height="28" rx="14" fill="#ffe600" stroke="#052e1b" strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fill="#052e1b" className="font-mono" fontSize="12" fontWeight="800">
              📷 UPLOAD PIC
            </text>
          </g>
        </g>

        {/* Holographic Foil Overlay */}
        <HolographicFoil width={width} height={height} mouseX={mouseX} mouseY={mouseY} idSuffix="card-holo" />
      </svg>
    );
  }
);

CanonicalSvgRenderer.displayName = 'CanonicalSvgRenderer';
