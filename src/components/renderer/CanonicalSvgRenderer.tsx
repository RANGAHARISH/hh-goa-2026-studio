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

    // ViewBox Dimensions matching the new SVG templates
    let width = 1086;
    let height = 1448;
    if (format === 'boarding-pass') {
      width = 1733;
      height = 907;
    } else if (format === 'builder-id') {
      width = 1254;
      height = 1254;
    } else if (format === 'pfp-frame') {
      width = 1086;
      height = 1448;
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
            <circle cx="543" cy="527" r="240" />
          </clipPath>

          <clipPath id="photo-circle-id">
            <circle cx="627" cy="410" r="195" />
          </clipPath>

          <clipPath id="stub-photo-clip-2">
            <circle cx="433" cy="456" r="200" />
          </clipPath>
        </defs>

        {/* ------------------------------------------------------------------- */}
        {/* FORMAT 1: BOARDING PASS TICKET (1733x907) - boardingpass.svg       */}
        {/* ------------------------------------------------------------------- */}
        {format === 'boarding-pass' && (
          <g>
            {/* Cloudinary Base SVG Template Image */}
            <image
              href="https://res.cloudinary.com/jpvad0av/image/upload/v1786516212/boardingpass.svg"
              width="1733"
              height="907"
              preserveAspectRatio="xMidYMid slice"
            />

            {/* Circular Photo Window (Aligned to template circle cx=433, cy=456, r=200) */}
            {photoUrl ? (
              <g clipPath="url(#stub-photo-clip-2)">
                <image
                  href={photoUrl}
                  x="233"
                  y="256"
                  width="400"
                  height="400"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX * 0.8}, ${cropOffsetY * 0.8}) scale(${cropScale})`}
                  style={{ transformOrigin: '433px 456px' }}
                />
              </g>
            ) : (
              <g clipPath="url(#stub-photo-clip-2)">
                <rect x="233" y="256" width="400" height="400" fill="#0c3827" />
                <text x="433" y="440" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="20" fontWeight="700">
                  NO PHOTO UPLOADED
                </text>
                <text x="433" y="475" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="16">
                  Upload photo in studio
                </text>
              </g>
            )}

            {/* Left Photo Name & Title Overlay */}
            {displayName && (
              <text x="433" y="705" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="32" fontWeight="800">
                {displayName}
              </text>
            )}
            {displayTitle && (
              <text x="433" y="740" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="18" fontWeight="700">
                ✦ {displayTitle.toUpperCase()} ✦
              </text>
            )}

            {/* Right Ticket Stub Text Overlays */}
            <g transform="translate(0, 0)">
              {/* PASSENGER NAME */}
              {displayName && (
                <text x="800" y="230" fill="#071b14" className="font-sans" fontSize="36" fontWeight="800">
                  {displayName}
                </text>
              )}

              {/* ROLE & LOCATION */}
              {(displayRole || displayLocation) && (
                <text x="800" y="325" fill="#071b14" className="font-sans" fontSize="24" fontWeight="700">
                  {displayRole}{displayLocation ? `, ${displayLocation}` : ''}
                </text>
              )}

              {/* TWITTER / X */}
              {displayXHandle && (
                <text x="1220" y="325" fill="#071b14" className="font-sans" fontSize="24" fontWeight="700">
                  {displayXHandle}
                </text>
              )}

              {/* CURRENTLY SHIPPING */}
              {displayShipping && (
                <text x="800" y="415" fill="#ff3b68" className="font-serif" fontSize="28" fontWeight="800">
                  {displayShipping}
                </text>
              )}

              {/* Dynamic QR Code */}
              <g transform="translate(800, 535)">
                <QrCodeSvg value={passUrl} size={170} x={0} y={0} />

                {/* Builder Title & Items Checklist Overlay */}
                <g transform="translate(220, 0)">
                  {displayTitle && (
                    <text x="110" y="35" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="18" fontWeight="800">
                      ⚡ {displayTitle}
                    </text>
                  )}
                  {item1 && (
                    <text x="36" y="80" fill="#071b14" className="font-mono" fontSize="16" fontWeight="700">
                      • {item1}
                    </text>
                  )}
                  {item2 && (
                    <text x="36" y="115" fill="#071b14" className="font-mono" fontSize="16" fontWeight="700">
                      • {item2}
                    </text>
                  )}
                  {item3 && (
                    <text x="36" y="150" fill="#071b14" className="font-mono" fontSize="16" fontWeight="700">
                      • {item3}
                    </text>
                  )}
                </g>
              </g>
            </g>

            {/* Holographic Shader Overlay */}
            <HolographicFoil width={1733} height={907} mouseX={mouseX} mouseY={mouseY} idSuffix="ticket-holo" />
          </g>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* FORMAT 2: PROFILE FRAME (1086x1448) - profile_frame.svg            */}
        {/* ------------------------------------------------------------------- */}
        {format === 'pfp-frame' && (
          <g>
            {/* Cloudinary Base SVG Template Image */}
            <image
              href="https://res.cloudinary.com/jpvad0av/image/upload/v1786516197/profile_frame.svg"
              width="1086"
              height="1448"
              preserveAspectRatio="xMidYMid slice"
            />

            {/* Center Photo Window (Aligned to template circle cx=543, cy=527, r=240) */}
            {photoUrl ? (
              <g clipPath="url(#photo-circle-pfp)">
                <image
                  href={photoUrl}
                  x="303"
                  y="287"
                  width="480"
                  height="480"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX}, ${cropOffsetY}) scale(${cropScale})`}
                  style={{ transformOrigin: '543px 527px' }}
                />
              </g>
            ) : (
              <g clipPath="url(#photo-circle-pfp)">
                <rect x="303" y="287" width="480" height="480" fill="#0c3827" />
                <text x="543" y="515" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="22" fontWeight="700">
                  NO PHOTO UPLOADED
                </text>
                <text x="543" y="550" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="16">
                  Upload photo in studio
                </text>
              </g>
            )}

            {/* Dynamic Name & Title Overlay directly on template plate */}
            <g transform="translate(0, 930)">
              {displayName && (
                <text x="543" y="60" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="38" fontWeight="800" letterSpacing="3">
                  {displayName}
                </text>
              )}
              {displayTitle && (
                <text x="543" y="95" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="18" fontWeight="700" letterSpacing="3">
                  ✦ {displayTitle.toUpperCase()} ✦
                </text>
              )}
            </g>

            {/* Holographic Foil Shader Overlay */}
            <HolographicFoil width={1086} height={1448} mouseX={mouseX} mouseY={mouseY} idSuffix="pfp-enhanced" />
          </g>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* FORMAT 3: VIP BUILDER ID CARD (1254x1254) - vip_builder_pass.svg    */}
        {/* ------------------------------------------------------------------- */}
        {format === 'builder-id' && (
          <g>
            {/* Cloudinary Base SVG Template Image */}
            <image
              href="https://res.cloudinary.com/jpvad0av/image/upload/v1786516199/vip_builder_pass.svg"
              width="1254"
              height="1254"
              preserveAspectRatio="xMidYMid slice"
            />

            {/* Center Photo Window (Aligned to template circle cx=627, cy=410, r=195) */}
            {photoUrl ? (
              <g clipPath="url(#photo-circle-id)">
                <image
                  href={photoUrl}
                  x="432"
                  y="215"
                  width="390"
                  height="390"
                  preserveAspectRatio="xMidYMin slice"
                  transform={`translate(${cropOffsetX}, ${cropOffsetY}) scale(${cropScale})`}
                  style={{ transformOrigin: '627px 410px' }}
                />
              </g>
            ) : (
              <g clipPath="url(#photo-circle-id)">
                <rect x="432" y="215" width="390" height="390" fill="#0c3827" />
                <text x="627" y="400" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="22" fontWeight="700">
                  NO PHOTO UPLOADED
                </text>
                <text x="627" y="435" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="16">
                  Upload photo in studio
                </text>
              </g>
            )}

            {/* Dynamic Name Banner Overlay */}
            {displayName && (
              <text x="627" y="650" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="34" fontWeight="800" letterSpacing="3">
                {displayName}
              </text>
            )}

            {/* Role Sub-Pill Overlay */}
            {displayRole && (
              <text x="627" y="710" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="18" fontWeight="800" letterSpacing="2">
                ⚡ {displayRole} ⚡
              </text>
            )}

            {/* 3 Dynamic Stats Grid Overlay */}
            <g transform="translate(0, 0)">
              {/* Box 1: Builder Class */}
              {displayTitle && (
                <text x="260" y="825" textAnchor="middle" fill="#071b14" className="font-serif" fontSize="22" fontWeight="800">
                  {displayTitle}
                </text>
              )}

              {/* Box 2: Currently Shipping */}
              {displayShipping && (
                <text x="627" y="825" textAnchor="middle" fill="#ff3b68" className="font-serif" fontSize="20" fontWeight="800">
                  {displayShipping}
                </text>
              )}

              {/* Box 3: Passport Metadata */}
              {displayXHandle && (
                <text x="990" y="805" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="15" fontWeight="700">
                  {displayXHandle}
                </text>
              )}
              {displayLocation && (
                <text x="990" y="835" textAnchor="middle" fill="#0c3827" className="font-sans" fontSize="13" fontWeight="600">
                  {displayLocation}
                </text>
              )}
              {displayTechStack && (
                <text x="990" y="860" textAnchor="middle" fill="#0c3827" className="font-mono" fontSize="11" opacity="0.85">
                  [{displayTechStack.slice(0, 22)}]
                </text>
              )}
            </g>

            {/* Bottom Row: Dynamic QR Code & Builder Bag */}
            <g transform="translate(0, 0)">
              <g transform="translate(140, 950)">
                <QrCodeSvg value={passUrl} size={150} x={0} y={0} />
              </g>

              <g transform="translate(480, 965)">
                {item1 && (
                  <text x="0" y="20" fill="#071b14" className="font-mono" fontSize="14" fontWeight="700">
                    • {item1}
                  </text>
                )}
                {item2 && (
                  <text x="0" y="52" fill="#071b14" className="font-mono" fontSize="14" fontWeight="700">
                    • {item2}
                  </text>
                )}
                {item3 && (
                  <text x="0" y="84" fill="#071b14" className="font-mono" fontSize="14" fontWeight="700">
                    • {item3}
                  </text>
                )}
              </g>
            </g>

            {/* Passport ID Text Overlay */}
            <text x="280" y="1175" fill="#071b14" className="font-mono" fontSize="22" fontWeight="800">
              PASSPORT ID: {publicPassId}
            </text>

            {/* Holographic Shader Overlay */}
            <HolographicFoil width={1254} height={1254} mouseX={mouseX} mouseY={mouseY} idSuffix="builder-holo" />
          </g>
        )}
      </svg>
    );
  }
);

CanonicalSvgRenderer.displayName = 'CanonicalSvgRenderer';
