'use client';

import React, { forwardRef } from 'react';
import { PassData } from '@/types/pass';
import { HolographicFoil } from './HolographicFoil';
import { SecurityGuilloche } from './SecurityGuilloche';
import { OfficialStamp } from './OfficialStamp';
import { QrCodeSvg } from './QrCodeSvg';
import { calculateClearance } from '@/lib/pass-id';

interface CanonicalSvgRendererProps {
  passData: PassData;
  mouseX?: number;
  mouseY?: number;
  showStampAnimation?: boolean;
}

export const CanonicalSvgRenderer = forwardRef<SVGSVGElement, CanonicalSvgRendererProps>(
  ({ passData, mouseX = 0, mouseY = 0, showStampAnimation = false }, ref) => {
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
    const clearance = calculateClearance(builderTitle || 'Terminal Wizard');

    // Display Fallback Text (shows guidance text when user hasn't typed yet)
    const displayName = fullName.trim() ? fullName.toUpperCase() : 'YOUR NAME HERE';
    const displayRole = role.trim() ? role.toUpperCase() : 'BUILDER ROLE';
    const displayTitle = builderTitle.trim() ? builderTitle : 'Terminal Wizard';
    const displayShipping = shippingStatus.trim() ? shippingStatus : 'Building the Future';
    const displayXHandle = xHandle.trim() ? xHandle.replace('@', '') : 'x_handle';
    const displayLocation = location.trim() ? location : 'Goa, India';
    const displayTechStack = techStack.trim() ? techStack : 'React.js, TypeScript, Rust';

    const item1 = beachBagItems[0] || 'Coconut 🥥';
    const item2 = beachBagItems[1] || 'VS Code </>';
    const item3 = beachBagItems[2] || 'Lo-Fi Beats 🎧';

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

          <clipPath id="photo-circle-pfp">
            <circle cx="540" cy="510" r="220" />
          </clipPath>

          <clipPath id="photo-circle-id">
            <circle cx="540" cy="440" r="210" />
          </clipPath>

          <clipPath id="stub-photo-clip-2">
            <circle cx="270" cy="270" r="110" />
          </clipPath>

          <linearGradient id="gold-foil-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffe600" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#997a15" />
          </linearGradient>

          <linearGradient id="sunset-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff4b72" />
            <stop offset="50%" stopColor="#ff8c00" />
            <stop offset="100%" stopColor="#ffe600" />
          </linearGradient>
        </defs>

        {/* ------------------------------------------------------------------- */}
        {/* FORMAT 1: BOARDING PASS TICKET (1080x566) - Cloudinary Template     */}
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
            <SecurityGuilloche width={1080} height={566} color="#0c3827" idSuffix="ticket-enhanced" />

            {/* Circular Photo Window */}
            {photoUrl ? (
              <g clipPath="url(#stub-photo-clip-2)">
                <image
                  href={photoUrl}
                  x="160"
                  y="160"
                  width="220"
                  height="220"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX * 0.5}, ${cropOffsetY * 0.5}) scale(${cropScale})`}
                  style={{ transformOrigin: '270px 270px' }}
                />
              </g>
            ) : (
              <g clipPath="url(#stub-photo-clip-2)">
                <rect x="160" y="160" width="220" height="220" fill="#0c3827" />
                <text x="270" y="260" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="13" fontWeight="700">
                  NO PHOTO UPLOADED
                </text>
                <text x="270" y="285" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="10">
                  Upload photo in studio
                </text>
              </g>
            )}

            {/* Left Photo Name & Title Overlay */}
            <rect x="120" y="405" width="300" height="60" rx="12" fill="#071b14" fillOpacity="0.9" stroke="url(#gold-foil-grad)" strokeWidth="2" />
            <text x="270" y="435" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="20" fontWeight="800">
              {displayName}
            </text>
            <text x="270" y="456" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="12" fontWeight="700">
              ✦ {displayTitle.toUpperCase()} ✦
            </text>

            {/* Right Ticket Stub Text Overlays */}
            <g transform="translate(480, 0)">
              {/* Passenger Fields */}
              <g transform="translate(20, 105)">
                {/* PASSENGER NAME */}
                <text x="0" y="38" fill="#071b14" className="font-sans" fontSize="22" fontWeight="800">
                  {displayName}
                </text>

                {/* ROLE & STACK */}
                <text x="0" y="98" fill="#071b14" className="font-sans" fontSize="15" fontWeight="700">
                  {displayRole}, {displayLocation}
                </text>

                {/* TWITTER / X */}
                <text x="260" y="98" fill="#071b14" className="font-sans" fontSize="15" fontWeight="700">
                  @{displayXHandle}
                </text>

                {/* CURRENTLY SHIPPING */}
                <text x="0" y="152" fill="#ff3b68" className="font-serif" fontSize="18" fontWeight="800">
                  {displayShipping}
                </text>
              </g>

              {/* Dynamic QR Code */}
              <g transform="translate(20, 335)">
                <QrCodeSvg value={passUrl} size={110} x={0} y={0} />

                {/* Builder Title & Beach Bag Checklist Overlay */}
                <g transform="translate(140, 0)">
                  <rect x="0" y="0" width="220" height="110" rx="10" fill="#ffffff" fillOpacity="0.9" stroke="#071b14" strokeWidth="1" />
                  <rect x="10" y="8" width="200" height="24" rx="6" fill="#071b14" />
                  <text x="110" y="24" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="11" fontWeight="800">
                    ⚡ {displayTitle}
                  </text>

                  <circle cx="25" cy="46" r="5" fill="#ff3b68" />
                  <text x="36" y="50" fill="#071b14" className="font-mono" fontSize="10" fontWeight="700">
                    {item1}
                  </text>

                  <circle cx="25" cy="66" r="5" fill="#ff3b68" />
                  <text x="36" y="70" fill="#071b14" className="font-mono" fontSize="10" fontWeight="700">
                    {item2}
                  </text>

                  <circle cx="25" cy="86" r="5" fill="#ff3b68" />
                  <text x="36" y="90" fill="#071b14" className="font-mono" fontSize="10" fontWeight="700">
                    {item3}
                  </text>
                </g>
              </g>
            </g>

            {/* Official Rubber Stamp Physics */}
            <OfficialStamp x={960} y={150} rotation={-8} scale={0.8} isAnimated={showStampAnimation} />

            {/* Holographic Shader Overlay */}
            <HolographicFoil width={1080} height={566} mouseX={mouseX} mouseY={mouseY} idSuffix="ticket-holo" />
          </g>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* FORMAT 2: PROFILE FRAME (PFP-FRAME 1080x1440) - Cloudinary Template */}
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
            <SecurityGuilloche width={1080} height={1440} color="#ffe600" idSuffix="pfp-enhanced" />

            {/* Center Photo Window */}
            {photoUrl ? (
              <g clipPath="url(#photo-circle-pfp)">
                <image
                  href={photoUrl}
                  x="320"
                  y="290"
                  width="440"
                  height="440"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX}, ${cropOffsetY}) scale(${cropScale})`}
                  style={{ transformOrigin: '540px 510px' }}
                />
              </g>
            ) : (
              <g clipPath="url(#photo-circle-pfp)">
                <rect x="320" y="290" width="440" height="440" fill="#0c3827" />
                <text x="540" y="500" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="22" fontWeight="700">
                  NO PHOTO UPLOADED
                </text>
                <text x="540" y="535" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="16">
                  Upload photo in studio
                </text>
              </g>
            )}

            {/* Dynamic Name & Title Overlay Container */}
            <g transform="translate(240, 930)">
              <rect x="0" y="0" width="600" height="110" rx="18" fill="#071b14" fillOpacity="0.92" stroke="url(#gold-foil-grad)" strokeWidth="3" />
              <text x="300" y="55" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="36" fontWeight="800" letterSpacing="3">
                {displayName}
              </text>
              <text x="300" y="90" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="18" fontWeight="700" letterSpacing="3">
                ✦ {displayTitle.toUpperCase()} ✦
              </text>
            </g>

            {/* Official Stamp Physics */}
            <OfficialStamp x={900} y={160} rotation={-10} scale={0.9} isAnimated={showStampAnimation} />

            {/* Holographic Foil Shader Overlay */}
            <HolographicFoil width={1080} height={1440} mouseX={mouseX} mouseY={mouseY} idSuffix="pfp-enhanced" />
          </g>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* FORMAT 3: VIP BUILDER ID CARD (1080x1440) - Cloudinary Template    */}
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
            <SecurityGuilloche width={1080} height={1440} color="#0c3827" idSuffix="builder-enhanced" />

            {/* Center Photo Window */}
            {photoUrl ? (
              <g clipPath="url(#photo-circle-id)">
                <image
                  href={photoUrl}
                  x="330"
                  y="230"
                  width="420"
                  height="420"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX}, ${cropOffsetY}) scale(${cropScale})`}
                  style={{ transformOrigin: '540px 440px' }}
                />
              </g>
            ) : (
              <g clipPath="url(#photo-circle-id)">
                <rect x="330" y="230" width="420" height="420" fill="#0c3827" />
                <text x="540" y="430" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="22" fontWeight="700">
                  NO PHOTO UPLOADED
                </text>
                <text x="540" y="465" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="16">
                  Upload photo in studio
                </text>
              </g>
            )}

            {/* Dynamic Name Container */}
            <rect x="240" y="690" width="600" height="75" rx="16" fill="#071b14" fillOpacity="0.9" stroke="url(#gold-foil-grad)" strokeWidth="3" />
            <text x="540" y="740" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="36" fontWeight="800" letterSpacing="3">
              {displayName}
            </text>

            {/* Role Sub-Pill */}
            <rect x="340" y="780" width="400" height="44" rx="22" fill="#ffe600" stroke="#071b14" strokeWidth="2" />
            <text x="540" y="808" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="18" fontWeight="800" letterSpacing="2">
              ⚡ {displayRole} ⚡
            </text>

            {/* 3 Dynamic Stats Grid Overlay Boxes */}
            <g transform="translate(80, 850)">
              {/* Box 1: Builder Class */}
              <rect x="0" y="0" width="290" height="160" rx="14" fill="#ffffff" fillOpacity="0.85" stroke="#0c3827" strokeWidth="1.5" />
              <text x="145" y="32" textAnchor="middle" fill="#ff3b68" className="font-mono" fontSize="13" fontWeight="700">✦ BUILDER CLASS ✦</text>
              <text x="145" y="80" textAnchor="middle" fill="#071b14" className="font-serif" fontSize="22" fontWeight="800">{displayTitle}</text>
              <text x="145" y="125" textAnchor="middle" fill="#0c3827" className="font-mono" fontSize="11" fontWeight="700">CLEARANCE: {clearance}</text>

              {/* Box 2: Currently Shipping */}
              <rect x="315" y="0" width="290" height="160" rx="14" fill="#ffffff" fillOpacity="0.85" stroke="#0c3827" strokeWidth="1.5" />
              <text x="460" y="32" textAnchor="middle" fill="#ff3b68" className="font-mono" fontSize="13" fontWeight="700">✦ CURRENTLY SHIPPING ✦</text>
              <text x="460" y="80" textAnchor="middle" fill="#ff3b68" className="font-serif" fontSize="20" fontWeight="800">{displayShipping}</text>
              <text x="460" y="125" textAnchor="middle" fill="#0c3827" className="font-mono" fontSize="11" fontWeight="700">STATUS: SHIPPING ACTIVE</text>

              {/* Box 3: Passport Metadata */}
              <rect x="630" y="0" width="290" height="160" rx="14" fill="#ffffff" fillOpacity="0.85" stroke="#0c3827" strokeWidth="1.5" />
              <text x="775" y="32" textAnchor="middle" fill="#ff3b68" className="font-mono" fontSize="13" fontWeight="700">✦ PASSPORT METADATA ✦</text>
              <text x="775" y="70" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="15" fontWeight="700">@{displayXHandle}</text>
              <text x="775" y="102" textAnchor="middle" fill="#0c3827" className="font-sans" fontSize="13" fontWeight="600">{displayLocation}</text>
              <text x="775" y="130" textAnchor="middle" fill="#0c3827" className="font-mono" fontSize="11" opacity="0.85">[{displayTechStack.slice(0, 24)}]</text>
            </g>

            {/* Bottom Row: Dynamic QR Code & Builder Bag */}
            <g transform="translate(80, 1030)">
              {/* Dynamic QR Code */}
              <QrCodeSvg value={passUrl} size={150} x={0} y={0} />

              {/* Builder Bag Box */}
              <g transform="translate(200, 0)">
                <rect x="0" y="0" width="440" height="160" rx="14" fill="#ffffff" fillOpacity="0.85" stroke="#0c3827" strokeWidth="1.5" />
                <text x="220" y="28" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="13" fontWeight="800">✦ BUILDER BAG ✦</text>
                <g transform="translate(40, 42)">
                  <text x="0" y="20" fill="#071b14" className="font-mono" fontSize="13" fontWeight="700">• {item1}</text>
                  <text x="0" y="52" fill="#071b14" className="font-mono" fontSize="13" fontWeight="700">• {item2}</text>
                  <text x="0" y="84" fill="#071b14" className="font-mono" fontSize="13" fontWeight="700">• {item3}</text>
                </g>
              </g>
            </g>

            {/* Passport ID Text Overlay */}
            <g transform="translate(80, 1230)">
              <text x="170" y="55" fill="#071b14" className="font-mono" fontSize="24" fontWeight="800">
                PASSPORT ID: {publicPassId}
              </text>
            </g>

            {/* Official Rubber Stamp Physics */}
            <OfficialStamp x={150} y={150} rotation={-14} scale={0.8} isAnimated={showStampAnimation} />

            {/* Holographic Shader Overlay */}
            <HolographicFoil width={1080} height={1440} mouseX={mouseX} mouseY={mouseY} idSuffix="builder-holo" />
          </g>
        )}
      </svg>
    );
  }
);

CanonicalSvgRenderer.displayName = 'CanonicalSvgRenderer';
