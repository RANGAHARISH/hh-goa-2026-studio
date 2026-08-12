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
      format = 'boarding-pass',
      fullName = '',
      role = '',
      builderTitle = '',
      shippingStatus = '',
      publicPassId = 'HHGOA-2026-7757',
      photoUrl,
      cropPos,
      xHandle = '',
      instagram = '',
      linkedin = '',
      github = '',
      email = '',
      website = '',
      location = '',
      techStack = '',
      beachBagItems = [],
    } = passData;

    const passUrl = `https://hhgoa.com/pass?id=${publicPassId}`;

    const displayName = fullName.trim() ? fullName.toUpperCase() : 'PRAVEEN KUMAR';
    const displayTeam = techStack.trim() ? techStack.toUpperCase() : 'OPERON AGENCY';
    const displayRole = role.trim() ? role.toUpperCase() : 'FOUNDER / FULL-STACK DEV';
    const displayStack = builderTitle.trim() ? builderTitle.toUpperCase() : 'NEXT.JS, DOGRAH, N8N';
    const displayFocus = shippingStatus.trim() ? shippingStatus.toUpperCase() : 'VOICE AI FOR SMBS';
    
    const displayXHandle = xHandle.trim() ? `@${xHandle.replace('@', '')}` : '@handle (X)';
    const displayInsta = instagram.trim() ? `@${instagram.replace('@', '')}` : '@handle (IG)';
    const displayLinkedin = linkedin.trim() ? linkedin : 'LinkedIn';
    const displayGithub = github.trim() ? github : 'GitHub';
    const displayEmail = email.trim() ? email : 'praveen@operon.agency';
    const displayWebsite = website.trim() ? website : 'operon.agency';

    const item1 = beachBagItems[0] || 'Coconut';
    const item2 = beachBagItems[1] || 'VS Code';
    const item3 = beachBagItems[2] || 'Lo-Fi Beats';

    // Compute Crop Image Transform
    const cropScale = cropPos?.zoom || 1;
    const cropOffsetX = ((cropPos?.x || 0) / 100) * 200;
    const cropOffsetY = ((cropPos?.y || 0) / 100) * 200;

    const isBoardingPass = format === 'boarding-pass';
    const width = isBoardingPass ? 1536 : 1080;
    const height = isBoardingPass ? 1024 : 1440;

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto drop-shadow-2xl select-none rounded-xl overflow-hidden"
        style={{ backgroundColor: '#0e1712' }}
      >
        <defs>
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Fraunces:ital,opsz,wght@0,9..144,700;1,9..144,400&family=Inter:wght@400;600;800&family=Space+Mono:wght@400;700&display=swap');
            .font-courier { font-family: 'Courier Prime', 'Courier New', monospace; }
            .font-serif { font-family: 'Fraunces', Georgia, serif; }
            .font-mono { font-family: 'Space Mono', monospace; }
            .font-sans { font-family: 'Inter', system-ui, sans-serif; }
          `}</style>

          {/* Photo ClipPaths */}
          <clipPath id="photo-clip-boarding">
            <circle cx="280" cy="380" r="160" />
          </clipPath>

          <clipPath id="photo-clip-id">
            <circle cx="540" cy="380" r="180" />
          </clipPath>
        </defs>

        {/* ------------------------------------------------------------------- */}
        {/* MODE 1: BOARDING PASS EDITOR CARD (1536 x 1024 Landscape Design)    */}
        {/* ------------------------------------------------------------------- */}
        {isBoardingPass && (
          <g id="boarding-pass-template">
            {/* Background SVG / Frame */}
            <image
              href="https://res.cloudinary.com/jpvad0av/image/upload/v1786516196/boarding_pass.svg"
              width="1536"
              height="1024"
              preserveAspectRatio="none"
            />

            {/* Photo Area inside SVG Group */}
            <g id="photo-area">
              {photoUrl ? (
                <image
                  id="user-photo"
                  href={photoUrl}
                  x="120"
                  y="220"
                  width="320"
                  height="320"
                  clipPath="url(#photo-clip-boarding)"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX}, ${cropOffsetY}) scale(${cropScale})`}
                  style={{ transformOrigin: '280px 380px' }}
                />
              ) : (
                <g clipPath="url(#photo-clip-boarding)">
                  <rect x="120" y="220" width="320" height="320" fill="#142019" />
                  <text x="280" y="370" textAnchor="middle" fill="#d9a441" className="font-courier" fontSize="18" fontWeight="700">
                    📷 UPLOAD PHOTO
                  </text>
                </g>
              )}
            </g>

            {/* Boarding Pass Header Text */}
            <text x="500" y="160" fill="#d9a441" className="font-courier" fontSize="28" fontWeight="700" letterSpacing="2">
              HACKER HOUSE GOA - BOARDING PASS
            </text>
            <text x="500" y="200" fill="#e8265f" className="font-courier" fontSize="18" fontWeight="700">
              PASSPORT ID: {publicPassId}
            </text>

            {/* Details Grid (Name, Team, Role, Stack, Focus) */}
            <g transform="translate(500, 260)">
              {/* Name */}
              <text x="0" y="30" fill="#9fb0a4" className="font-courier" fontSize="15" fontWeight="700">NAME</text>
              <text x="0" y="60" fill="#f2e2c0" className="font-courier" fontSize="24" fontWeight="700">{displayName}</text>

              {/* Team Name */}
              <text x="450" y="30" fill="#9fb0a4" className="font-courier" fontSize="15" fontWeight="700">TEAM NAME</text>
              <text x="450" y="60" fill="#f2e2c0" className="font-courier" fontSize="22" fontWeight="700">{displayTeam}</text>

              {/* Role */}
              <text x="0" y="120" fill="#9fb0a4" className="font-courier" fontSize="15" fontWeight="700">ROLE</text>
              <text x="0" y="150" fill="#f2e2c0" className="font-courier" fontSize="20" fontWeight="700">{displayRole}</text>

              {/* Stack */}
              <text x="450" y="120" fill="#9fb0a4" className="font-courier" fontSize="15" fontWeight="700">STACK</text>
              <text x="450" y="150" fill="#d9a441" className="font-courier" fontSize="20" fontWeight="700">{displayStack}</text>

              {/* Focus Area / Domain */}
              <text x="0" y="210" fill="#9fb0a4" className="font-courier" fontSize="15" fontWeight="700">FOCUS AREA / DOMAIN</text>
              <text x="0" y="240" fill="#e8265f" className="font-courier" fontSize="22" fontWeight="700">{displayFocus}</text>

              {/* Socials & Contact */}
              <text x="0" y="300" fill="#9fb0a4" className="font-courier" fontSize="15" fontWeight="700">SOCIALS & CONTACT</text>
              <text x="0" y="335" fill="#f2e2c0" className="font-courier" fontSize="16">X: {displayXHandle}  •  IG: {displayInsta}</text>
              <text x="0" y="365" fill="#f2e2c0" className="font-courier" fontSize="16">LN: {displayLinkedin}  •  GH: {displayGithub}</text>
              <text x="0" y="395" fill="#f2e2c0" className="font-courier" fontSize="16">MAIL: {displayEmail}  •  WEB: {displayWebsite}</text>
            </g>

            {/* QR Code Area */}
            <g id="boarding-qr" transform="translate(1260, 680)">
              <QrCodeSvg value={passUrl} size={180} x={0} y={0} />
            </g>

            {/* Holographic Foil Overlay */}
            <HolographicFoil width={1536} height={1024} mouseX={mouseX} mouseY={mouseY} idSuffix="boarding-holo" />
          </g>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* MODE 2: BUILDER ID / VIP PASS (1080 x 1440 Portrait Design)         */}
        {/* ------------------------------------------------------------------- */}
        {!isBoardingPass && (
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
                {displayStack}
              </text>
              <text id="field-currently-shipping" x="540" y="825" textAnchor="middle" fill="#ff3b68" className="font-serif" fontSize="18" fontWeight="800">
                {displayFocus}
              </text>
              <text id="field-twitter-handle" x="860" y="805" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="14" fontWeight="700">
                {displayXHandle}
              </text>
              <text id="field-location" x="860" y="835" textAnchor="middle" fill="#0c3827" className="font-sans" fontSize="13" fontWeight="600">
                {displayLocation}
              </text>
              <text id="field-tech-stack" x="860" y="860" textAnchor="middle" fill="#0c3827" className="font-mono" fontSize="11" opacity="0.85">
                [{displayTeam.slice(0, 20)}]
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
