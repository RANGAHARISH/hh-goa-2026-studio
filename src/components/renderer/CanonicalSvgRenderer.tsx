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

    // ViewBox Dimensions matching exact 3 SVG specification options:
    // MODE 1: Boarding Pass -> 1080 x 566
    // MODE 2: PFP Frame -> 1080 x 1080
    // MODE 3: VIP Builder ID -> 1080 x 1440
    let width = 1080;
    let height = 1440;
    if (format === 'boarding-pass') {
      width = 1080;
      height = 566;
    } else if (format === 'pfp-frame') {
      width = 1080;
      height = 1080;
    } else if (format === 'builder-id') {
      width = 1080;
      height = 1440;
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

          {/* Exact Photo ClipPaths for the 3 modes */}
          <clipPath id="photo-clip-boarding">
            <circle cx="270" cy="285" r="125" />
          </clipPath>

          <clipPath id="photo-clip-pfp">
            <circle cx="540" cy="540" r="230" />
          </clipPath>

          <clipPath id="photo-clip-id">
            <circle cx="540" cy="380" r="180" />
          </clipPath>
        </defs>

        {/* ------------------------------------------------------------------- */}
        {/* MODE 1: BOARDING PASS (1080 x 566)                                  */}
        {/* ------------------------------------------------------------------- */}
        {format === 'boarding-pass' && (
          <g id="boarding-pass-template">
            {/* SVG Design Template */}
            <image
              href="https://res.cloudinary.com/jpvad0av/image/upload/v1786516212/boardingpass.svg"
              width="1080"
              height="566"
              preserveAspectRatio="none"
            />

            {/* Photo Area inside SVG Group with clipPath */}
            <g id="photo-area">
              {photoUrl ? (
                <image
                  id="user-photo"
                  href={photoUrl}
                  x="145"
                  y="160"
                  width="250"
                  height="250"
                  clipPath="url(#photo-clip-boarding)"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX * 0.5}, ${cropOffsetY * 0.5}) scale(${cropScale})`}
                  style={{ transformOrigin: '270px 285px' }}
                />
              ) : (
                <g clipPath="url(#photo-clip-boarding)">
                  <rect x="145" y="160" width="250" height="250" fill="#0c3827" />
                  <text x="270" y="275" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="13" fontWeight="700">
                    NO PHOTO UPLOADED
                  </text>
                  <text x="270" y="298" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="10">
                    Upload photo in studio
                  </text>
                </g>
              )}
            </g>

            {/* Left Photo Name & Title Overlay */}
            <text id="field-name-left" x="270" y="440" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="20" fontWeight="800">
              {displayName}
            </text>
            <text id="field-title-left" x="270" y="462" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="12" fontWeight="700">
              ✦ {displayTitle.toUpperCase()} ✦
            </text>

            {/* Right Ticket Stub Dynamic Fields */}
            <g id="stub-fields" transform="translate(480, 0)">
              <text id="field-passenger-name" x="20" y="143" fill="#071b14" className="font-sans" fontSize="22" fontWeight="800">
                {displayName}
              </text>
              <text id="field-role-location" x="20" y="203" fill="#071b14" className="font-sans" fontSize="15" fontWeight="700">
                {displayRole}, {displayLocation}
              </text>
              <text id="field-twitter" x="280" y="203" fill="#071b14" className="font-sans" fontSize="15" fontWeight="700">
                {displayXHandle}
              </text>
              <text id="field-currently-shipping" x="20" y="257" fill="#ff3b68" className="font-serif" fontSize="18" fontWeight="800">
                {displayShipping}
              </text>

              {/* Dynamic QR Code Area */}
              <g id="qr-area" transform="translate(20, 335)">
                <QrCodeSvg value={passUrl} size={110} x={0} y={0} />

                {/* Items Checklist Overlay */}
                <g id="checklist-area" transform="translate(140, 0)">
                  <text id="field-builder-title" x="110" y="24" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="11" fontWeight="800">
                    ⚡ {displayTitle}
                  </text>
                  <text id="field-item-1" x="36" y="50" fill="#071b14" className="font-mono" fontSize="10" fontWeight="700">
                    • {item1}
                  </text>
                  <text id="field-item-2" x="36" y="70" fill="#071b14" className="font-mono" fontSize="10" fontWeight="700">
                    • {item2}
                  </text>
                  <text id="field-item-3" x="36" y="90" fill="#071b14" className="font-mono" fontSize="10" fontWeight="700">
                    • {item3}
                  </text>
                </g>
              </g>
            </g>

            {/* Holographic Foil Overlay */}
            <HolographicFoil width={1080} height={566} mouseX={mouseX} mouseY={mouseY} idSuffix="ticket-holo" />
          </g>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* MODE 2: PFP FRAME (1080 x 1080 Square Design)                        */}
        {/* ------------------------------------------------------------------- */}
        {format === 'pfp-frame' && (
          <g id="pfp-frame-template">
            {/* SVG Design Template */}
            <image
              href="https://res.cloudinary.com/jpvad0av/image/upload/v1786516197/profile_frame.svg"
              width="1080"
              height="1080"
              preserveAspectRatio="none"
            />

            {/* Photo Area inside SVG Group with clipPath */}
            <g id="photo-area">
              {photoUrl ? (
                <image
                  id="user-photo"
                  href={photoUrl}
                  x="310"
                  y="310"
                  width="460"
                  height="460"
                  clipPath="url(#photo-clip-pfp)"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX}, ${cropOffsetY}) scale(${cropScale})`}
                  style={{ transformOrigin: '540px 540px' }}
                />
              ) : (
                <g clipPath="url(#photo-clip-pfp)">
                  <rect x="310" y="310" width="460" height="460" fill="#0c3827" />
                  <text x="540" y="525" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="22" fontWeight="700">
                    NO PHOTO UPLOADED
                  </text>
                  <text x="540" y="560" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="16">
                    Upload photo in studio
                  </text>
                </g>
              )}
            </g>

            {/* Dynamic Name & Title Overlay */}
            <g id="pfp-text-area" transform="translate(0, 830)">
              <text id="field-name-pfp" x="540" y="60" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="38" fontWeight="800" letterSpacing="3">
                {displayName}
              </text>
              <text id="field-title-pfp" x="540" y="95" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="18" fontWeight="700" letterSpacing="3">
                ✦ {displayTitle.toUpperCase()} ✦
              </text>
            </g>

            {/* Holographic Foil Overlay */}
            <HolographicFoil width={1080} height={1080} mouseX={mouseX} mouseY={mouseY} idSuffix="pfp-holo" />
          </g>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* MODE 3: BUILDER ID / VIP PASS (1080 x 1440 Portrait Design)         */}
        {/* ------------------------------------------------------------------- */}
        {format === 'builder-id' && (
          <g id="builder-id-template">
            {/* SVG Design Template */}
            <image
              href="https://res.cloudinary.com/jpvad0av/image/upload/v1786516199/vip_builder_pass.svg"
              width="1080"
              height="1440"
              preserveAspectRatio="none"
            />

            {/* Photo Area inside SVG Group with clipPath */}
            <g id="photo-area">
              {photoUrl ? (
                <image
                  id="user-photo"
                  href={photoUrl}
                  x="360"
                  y="200"
                  width="360"
                  height="360"
                  clipPath="url(#photo-clip-id)"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX}, ${cropOffsetY}) scale(${cropScale})`}
                  style={{ transformOrigin: '540px 380px' }}
                />
              ) : (
                <g clipPath="url(#photo-clip-id)">
                  <rect x="360" y="200" width="360" height="360" fill="#0c3827" />
                  <text x="540" y="370" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="20" fontWeight="700">
                    NO PHOTO UPLOADED
                  </text>
                  <text x="540" y="405" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="15">
                    Upload photo in studio
                  </text>
                </g>
              )}
            </g>

            {/* Dynamic Name Banner Overlay */}
            <text id="field-name-id" x="540" y="650" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="34" fontWeight="800" letterSpacing="3">
              {displayName}
            </text>

            {/* Role Sub-Pill Overlay */}
            <text id="field-role-id" x="540" y="710" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="18" fontWeight="800" letterSpacing="2">
              ⚡ {displayRole} ⚡
            </text>

            {/* 3 Dynamic Stats Grid Overlay */}
            <g id="stats-grid">
              <text id="field-builder-class" x="220" y="825" textAnchor="middle" fill="#071b14" className="font-serif" fontSize="20" fontWeight="800">
                {displayTitle}
              </text>
              <text id="field-currently-shipping" x="540" y="825" textAnchor="middle" fill="#ff3b68" className="font-serif" fontSize="18" fontWeight="800">
                {displayShipping}
              </text>
              <text id="field-twitter-handle" x="860" y="805" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="14" fontWeight="700">
                {displayXHandle}
              </text>
              <text id="field-location" x="860" y="835" textAnchor="middle" fill="#0c3827" className="font-sans" fontSize="13" fontWeight="600">
                {displayLocation}
              </text>
              <text id="field-tech-stack" x="860" y="860" textAnchor="middle" fill="#0c3827" className="font-mono" fontSize="11" opacity="0.85">
                [{displayTechStack.slice(0, 20)}]
              </text>
            </g>

            {/* Bottom Row: Dynamic QR Code & Builder Bag */}
            <g id="bottom-row">
              <g id="qr-area" transform="translate(100, 950)">
                <QrCodeSvg value={passUrl} size={150} x={0} y={0} />
              </g>

              <g id="bag-items" transform="translate(420, 965)">
                <text id="field-bag-1" x="0" y="20" fill="#071b14" className="font-mono" fontSize="14" fontWeight="700">
                  • {item1}
                </text>
                <text id="field-bag-2" x="0" y="52" fill="#071b14" className="font-mono" fontSize="14" fontWeight="700">
                  • {item2}
                </text>
                <text id="field-bag-3" x="0" y="84" fill="#071b14" className="font-mono" fontSize="14" fontWeight="700">
                  • {item3}
                </text>
              </g>
            </g>

            {/* Passport ID Text Overlay */}
            <text id="field-pass-id" x="220" y="1175" fill="#071b14" className="font-mono" fontSize="22" fontWeight="800">
              PASSPORT ID: {publicPassId}
            </text>

            {/* Holographic Foil Overlay */}
            <HolographicFoil width={1080} height={1440} mouseX={mouseX} mouseY={mouseY} idSuffix="builder-holo" />
          </g>
        )}
      </svg>
    );
  }
);

CanonicalSvgRenderer.displayName = 'CanonicalSvgRenderer';
