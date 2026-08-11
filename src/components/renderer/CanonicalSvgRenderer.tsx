'use client';

import React, { forwardRef } from 'react';
import { PassData } from '@/types/pass';
import { HolographicFoil } from './HolographicFoil';
import { QrCodeSvg } from './QrCodeSvg';

interface CanonicalSvgRendererProps {
  passData: PassData;
  mouseX?: number;
  mouseY?: number;
  showStampAnimation?: boolean;
}

export const CanonicalSvgRenderer = forwardRef<SVGSVGElement, CanonicalSvgRendererProps>(
  ({ passData, mouseX = 0, mouseY = 0 }, ref) => {
    const {
      format,
      fullName = '',
      role = '',
      builderTitle = '',
      shippingStatus = '',
      publicPassId = 'HH26-7757GOA',
      photoUrl,
      cropPos,
      xHandle = '',
      location = '',
      techStack = '',
      beachBagItems = [],
    } = passData;

    const passUrl = `https://hhgoa.com/pass/${publicPassId}`;

    const displayName = fullName.trim() ? fullName.toUpperCase() : '';
    const displayRole = role.trim() ? role.toUpperCase() : '';
    const displayTitle = builderTitle.trim() ? builderTitle : '';
    const displayShipping = shippingStatus.trim() ? shippingStatus : '';
    const displayXHandle = xHandle.trim() ? `@${xHandle.replace('@', '')}` : '';
    const displayLocation = location.trim() ? location : '';
    const displayTechStack = techStack.trim() ? techStack : '';

    const item1 = beachBagItems[0] || '';
    const item2 = beachBagItems[1] || '';
    const item3 = beachBagItems[2] || '';

    // Compute Crop Image Transform
    const cropScale = cropPos?.zoom || 1;
    const cropOffsetX = ((cropPos?.x || 0) / 100) * 200;
    const cropOffsetY = ((cropPos?.y || 0) / 100) * 200;

    // Dimensions per format
    let width = 1080;
    let height = 1440;
    if (format === 'boarding-pass') {
      width = 1080;
      height = 566;
    }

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

          {/* Precise Circle Clips for Template Background Alignment */}
          <clipPath id="photo-circle-pfp">
            <circle cx="540" cy="525" r="240" />
          </clipPath>

          <clipPath id="photo-circle-id">
            <circle cx="540" cy="465" r="220" />
          </clipPath>

          <clipPath id="stub-photo-clip-2">
            <circle cx="270" cy="285" r="125" />
          </clipPath>
        </defs>

        {/* ------------------------------------------------------------------- */}
        {/* FORMAT 1: BOARDING PASS TICKET (1080x566)                           */}
        {/* ------------------------------------------------------------------- */}
        {format === 'boarding-pass' && (
          <g>
            {/* Cloudinary Base Template Image */}
            <image
              href="https://res.cloudinary.com/jpvad0av/image/upload/v1786484676/boardingpass.png"
              width="1080"
              height="566"
              preserveAspectRatio="xMidYMid slice"
            />

            {/* Circular Photo Window (Aligned to template circle cx=270, cy=285) */}
            {photoUrl ? (
              <g clipPath="url(#stub-photo-clip-2)">
                <image
                  href={photoUrl}
                  x="145"
                  y="160"
                  width="250"
                  height="250"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX * 0.5}, ${cropOffsetY * 0.5}) scale(${cropScale})`}
                  style={{ transformOrigin: '270px 285px' }}
                />
              </g>
            ) : (
              <g clipPath="url(#stub-photo-clip-2)">
                <rect x="145" y="160" width="250" height="250" fill="#0c3827" />
                <text x="270" y="275" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="13" fontWeight="700">
                  NO PHOTO UPLOADED
                </text>
                <text x="270" y="298" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="10">
                  Upload photo in studio
                </text>
              </g>
            )}

            {/* Left Photo Name & Title Overlay */}
            {displayName && (
              <text x="270" y="440" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="20" fontWeight="800">
                {displayName}
              </text>
            )}
            {displayTitle && (
              <text x="270" y="462" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="12" fontWeight="700">
                ✦ {displayTitle.toUpperCase()} ✦
              </text>
            )}

            {/* Right Ticket Stub Text Overlays */}
            <g transform="translate(480, 0)">
              {/* PASSENGER NAME */}
              {displayName && (
                <text x="20" y="143" fill="#071b14" className="font-sans" fontSize="22" fontWeight="800">
                  {displayName}
                </text>
              )}

              {/* ROLE & LOCATION */}
              {(displayRole || displayLocation) && (
                <text x="20" y="203" fill="#071b14" className="font-sans" fontSize="15" fontWeight="700">
                  {displayRole}{displayLocation ? `, ${displayLocation}` : ''}
                </text>
              )}

              {/* TWITTER / X */}
              {displayXHandle && (
                <text x="280" y="203" fill="#071b14" className="font-sans" fontSize="15" fontWeight="700">
                  {displayXHandle}
                </text>
              )}

              {/* CURRENTLY SHIPPING */}
              {displayShipping && (
                <text x="20" y="257" fill="#ff3b68" className="font-serif" fontSize="18" fontWeight="800">
                  {displayShipping}
                </text>
              )}

              {/* Dynamic QR Code */}
              <g transform="translate(20, 335)">
                <QrCodeSvg value={passUrl} size={110} x={0} y={0} />

                {/* Builder Title & Items Checklist Overlay */}
                <g transform="translate(140, 0)">
                  {displayTitle && (
                    <text x="110" y="24" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="11" fontWeight="800">
                      ⚡ {displayTitle}
                    </text>
                  )}
                  {item1 && (
                    <text x="36" y="50" fill="#071b14" className="font-mono" fontSize="10" fontWeight="700">
                      {item1}
                    </text>
                  )}
                  {item2 && (
                    <text x="36" y="70" fill="#071b14" className="font-mono" fontSize="10" fontWeight="700">
                      {item2}
                    </text>
                  )}
                  {item3 && (
                    <text x="36" y="90" fill="#071b14" className="font-mono" fontSize="10" fontWeight="700">
                      {item3}
                    </text>
                  )}
                </g>
              </g>
            </g>

            {/* Holographic Shader Overlay */}
            <HolographicFoil width={1080} height={566} mouseX={mouseX} mouseY={mouseY} idSuffix="ticket-holo" />
          </g>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* FORMAT 2: PROFILE FRAME (PFP-FRAME 1080x1440)                       */}
        {/* ------------------------------------------------------------------- */}
        {format === 'pfp-frame' && (
          <g>
            {/* Cloudinary Base Template Image */}
            <image
              href="https://res.cloudinary.com/jpvad0av/image/upload/v1786484742/profile_frame.png"
              width="1080"
              height="1440"
              preserveAspectRatio="xMidYMid slice"
            />

            {/* Center Photo Window (Aligned to template circle cx=540, cy=525) */}
            {photoUrl ? (
              <g clipPath="url(#photo-circle-pfp)">
                <image
                  href={photoUrl}
                  x="300"
                  y="285"
                  width="480"
                  height="480"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX}, ${cropOffsetY}) scale(${cropScale})`}
                  style={{ transformOrigin: '540px 525px' }}
                />
              </g>
            ) : (
              <g clipPath="url(#photo-circle-pfp)">
                <rect x="300" y="285" width="480" height="480" fill="#0c3827" />
                <text x="540" y="515" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="22" fontWeight="700">
                  NO PHOTO UPLOADED
                </text>
                <text x="540" y="550" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="16">
                  Upload photo in studio
                </text>
              </g>
            )}

            {/* Dynamic Name & Title Overlay directly on template plate */}
            <g transform="translate(240, 930)">
              {displayName && (
                <text x="300" y="55" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="38" fontWeight="800" letterSpacing="3">
                  {displayName}
                </text>
              )}
              {displayTitle && (
                <text x="300" y="90" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="18" fontWeight="700" letterSpacing="3">
                  ✦ {displayTitle.toUpperCase()} ✦
                </text>
              )}
            </g>

            {/* Holographic Foil Shader Overlay */}
            <HolographicFoil width={1080} height={1440} mouseX={mouseX} mouseY={mouseY} idSuffix="pfp-enhanced" />
          </g>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* FORMAT 3: VIP BUILDER ID CARD (1080x1440)                           */}
        {/* ------------------------------------------------------------------- */}
        {format === 'builder-id' && (
          <g>
            {/* Cloudinary Base Template Image */}
            <image
              href="https://res.cloudinary.com/jpvad0av/image/upload/v1786484758/vip_builder_pass.png"
              width="1080"
              height="1440"
              preserveAspectRatio="xMidYMid slice"
            />

            {/* Center Photo Window (Aligned to template circle cx=540, cy=465) */}
            {photoUrl ? (
              <g clipPath="url(#photo-circle-id)">
                <image
                  href={photoUrl}
                  x="320"
                  y="245"
                  width="440"
                  height="440"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX}, ${cropOffsetY}) scale(${cropScale})`}
                  style={{ transformOrigin: '540px 465px' }}
                />
              </g>
            ) : (
              <g clipPath="url(#photo-circle-id)">
                <rect x="320" y="245" width="440" height="440" fill="#0c3827" />
                <text x="540" y="455" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="22" fontWeight="700">
                  NO PHOTO UPLOADED
                </text>
                <text x="540" y="490" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="16">
                  Upload photo in studio
                </text>
              </g>
            )}

            {/* Dynamic Name Container Overlay */}
            {displayName && (
              <text x="540" y="740" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="36" fontWeight="800" letterSpacing="3">
                {displayName}
              </text>
            )}

            {/* Role Sub-Pill Overlay */}
            {displayRole && (
              <text x="540" y="808" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="18" fontWeight="800" letterSpacing="2">
                ⚡ {displayRole} ⚡
              </text>
            )}

            {/* 3 Dynamic Stats Grid Overlay */}
            <g transform="translate(80, 850)">
              {/* Box 1: Builder Class */}
              {displayTitle && (
                <text x="145" y="80" textAnchor="middle" fill="#071b14" className="font-serif" fontSize="22" fontWeight="800">
                  {displayTitle}
                </text>
              )}

              {/* Box 2: Currently Shipping */}
              {displayShipping && (
                <text x="460" y="80" textAnchor="middle" fill="#ff3b68" className="font-serif" fontSize="20" fontWeight="800">
                  {displayShipping}
                </text>
              )}

              {/* Box 3: Passport Metadata */}
              {displayXHandle && (
                <text x="775" y="70" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="15" fontWeight="700">
                  {displayXHandle}
                </text>
              )}
              {displayLocation && (
                <text x="775" y="102" textAnchor="middle" fill="#0c3827" className="font-sans" fontSize="13" fontWeight="600">
                  {displayLocation}
                </text>
              )}
              {displayTechStack && (
                <text x="775" y="130" textAnchor="middle" fill="#0c3827" className="font-mono" fontSize="11" opacity="0.85">
                  [{displayTechStack.slice(0, 22)}]
                </text>
              )}
            </g>

            {/* Bottom Row: Dynamic QR Code & Builder Bag */}
            <g transform="translate(80, 1030)">
              <QrCodeSvg value={passUrl} size={150} x={0} y={0} />

              <g transform="translate(240, 42)">
                {item1 && (
                  <text x="0" y="20" fill="#071b14" className="font-mono" fontSize="13" fontWeight="700">
                    • {item1}
                  </text>
                )}
                {item2 && (
                  <text x="0" y="52" fill="#071b14" className="font-mono" fontSize="13" fontWeight="700">
                    • {item2}
                  </text>
                )}
                {item3 && (
                  <text x="0" y="84" fill="#071b14" className="font-mono" fontSize="13" fontWeight="700">
                    • {item3}
                  </text>
                )}
              </g>
            </g>

            {/* Passport ID Text Overlay */}
            <g transform="translate(80, 1230)">
              <text x="170" y="55" fill="#071b14" className="font-mono" fontSize="24" fontWeight="800">
                PASSPORT ID: {publicPassId}
              </text>
            </g>

            {/* Holographic Shader Overlay */}
            <HolographicFoil width={1080} height={1440} mouseX={mouseX} mouseY={mouseY} idSuffix="builder-holo" />
          </g>
        )}
      </svg>
    );
  }
);

CanonicalSvgRenderer.displayName = 'CanonicalSvgRenderer';
