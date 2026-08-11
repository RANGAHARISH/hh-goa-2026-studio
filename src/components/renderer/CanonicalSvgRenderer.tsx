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
      fullName = 'MADHAVAN SINGH',
      role = 'FULL STACK DEVELOPER',
      builderTitle = 'Terminal Wizard',
      shippingStatus = 'Building the Future',
      publicPassId = 'HH26-7757GOA',
      photoUrl,
      cropPos,
      xHandle = 'madhavan_goa',
      location = 'Goa, India',
      techStack = 'React.js, TypeScript, Rust',
      beachBagItems = ['Coconut', 'VS Code', 'Lo-Fi Beats'],
    } = passData;

    const passUrl = `https://hhgoa.com/pass/${publicPassId}`;
    const clearance = calculateClearance(builderTitle);

    // Compute Crop Image Transform
    const cropScale = cropPos.zoom;
    const cropOffsetX = (cropPos.x / 100) * 200;
    const cropOffsetY = (cropPos.y / 100) * 200;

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

          <linearGradient id="passport-cream-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fdfbf4" />
            <stop offset="50%" stopColor="#f5f0df" />
            <stop offset="100%" stopColor="#e9e2cc" />
          </linearGradient>

          <linearGradient id="dark-green-card" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f382a" />
            <stop offset="100%" stopColor="#061912" />
          </linearGradient>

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
        {/* FORMAT 1: BOARDING PASS TICKET (1080x566) - Matching Image 1       */}
        {/* ------------------------------------------------------------------- */}
        {format === 'boarding-pass' && (
          <g>
            {/* Background Base */}
            <rect width="1080" height="566" fill="url(#passport-cream-bg)" />
            <SecurityGuilloche width={1080} height={566} color="#0c3827" idSuffix="ticket-enhanced" />

            {/* Left Section (Dark Green) */}
            <rect x="0" y="0" width="460" height="566" fill="url(#dark-green-card)" />
            <line x1="460" y1="0" x2="460" y2="566" stroke="#ffe600" strokeWidth="4" strokeDasharray="8 6" />

            {/* Left Header Logo */}
            <g transform="translate(30, 30)">
              <text x="0" y="20" fill="#ffffff" className="font-serif" fontSize="24" fontWeight="800">
                HACKER <tspan fill="#ffe600">HOUSE</tspan>
              </text>
              <text x="0" y="42" fill="#ffe600" className="font-mono" fontSize="20" fontWeight="800">
                GOA 2026
              </text>
              <text x="240" y="32" fill="#ffe600" className="font-serif" fontStyle="italic" fontSize="14">
                Build in Goa, Ship from paradise.
              </text>
            </g>

            {/* Left Script Motto */}
            <text x="30" y="160" fill="#ffffff" opacity="0.6" className="font-serif" fontStyle="italic" fontSize="16">
              Same People,
            </text>
            <text x="30" y="185" fill="#ffffff" opacity="0.6" className="font-serif" fontStyle="italic" fontSize="16">
              Bigger Dreams,
            </text>
            <text x="30" y="210" fill="#ffffff" opacity="0.6" className="font-serif" fontStyle="italic" fontSize="16">
              Better Future
            </text>

            {/* Left Circular Photo Window */}
            <circle cx="270" cy="270" r="118" fill="none" stroke="url(#gold-foil-grad)" strokeWidth="6" />
            <circle cx="270" cy="270" r="112" fill="none" stroke="#ff3b68" strokeWidth="2" strokeDasharray="4 2" />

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

            {/* Stamp on Left Photo */}
            <OfficialStamp x={90} y={430} rotation={-12} scale={0.7} isAnimated={showStampAnimation} />

            {/* Name Container on Left */}
            <rect x="120" y="405" width="300" height="60" rx="12" fill="#071b14" stroke="url(#gold-foil-grad)" strokeWidth="2" />
            <text x="270" y="435" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="22" fontWeight="800">
              {fullName.toUpperCase()}
            </text>
            <text x="270" y="456" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="12" fontWeight="700">
              ✦ {builderTitle.toUpperCase()} ✦
            </text>

            {/* Left 5-Icon Bar */}
            <g transform="translate(20, 520)">
              <text x="40" y="0" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="10">🔨 BUILD</text>
              <text x="120" y="0" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="10">👥 CONNECT</text>
              <text x="200" y="0" textAnchor="middle" fill="#ff3b68" className="font-mono" fontSize="10">&lt;/&gt; INNOVATE</text>
              <text x="280" y="0" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="10">🧭 EXPLORE</text>
              <text x="370" y="0" textAnchor="middle" fill="#ff3b68" className="font-mono" fontSize="10">🧡 GOA FOREVER</text>
            </g>

            {/* ---------------- RIGHT TICKET SECTION ---------------- */}
            <g transform="translate(480, 0)">
              {/* Header Titles */}
              <text x="20" y="45" fill="#071b14" className="font-serif" fontSize="34" fontWeight="800">
                HACKER HOUSE <tspan fill="#ff3b68">गोवा</tspan>
              </text>
              <text x="20" y="70" fill="#0c3827" className="font-mono" fontSize="12" fontWeight="700" letterSpacing="1">
                GOA (GOI) • OCT 28-31, 2026 • HACK • BUILD • SHIP • TOGETHER
              </text>
              <line x1="20" y1="85" x2="570" y2="85" stroke="#071b14" strokeWidth="1.5" />

              {/* Passenger Fields */}
              <g transform="translate(20, 105)">
                <text x="0" y="15" fill="#0c3827" className="font-mono" fontSize="11" opacity="0.7">PASSENGER</text>
                <text x="0" y="38" fill="#071b14" className="font-sans" fontSize="22" fontWeight="800">{fullName}</text>

                <text x="260" y="15" fill="#0c3827" className="font-mono" fontSize="11" opacity="0.7">GATE / SEAT</text>
                <text x="260" y="38" fill="#071b14" className="font-sans" fontSize="22" fontWeight="800">GOA-247 • VIP</text>

                <text x="0" y="75" fill="#0c3827" className="font-mono" fontSize="11" opacity="0.7">ROLE & STACK</text>
                <text x="0" y="98" fill="#071b14" className="font-sans" fontSize="16" fontWeight="700">{role}, {location}</text>

                <text x="260" y="75" fill="#0c3827" className="font-mono" fontSize="11" opacity="0.7">TWITTER / X</text>
                <text x="260" y="98" fill="#071b14" className="font-sans" fontSize="16" fontWeight="700">@{xHandle.replace('@', '')}</text>

                <text x="0" y="130" fill="#0c3827" className="font-mono" fontSize="11" opacity="0.7">CURRENTLY SHIPPING</text>
                <text x="0" y="152" fill="#ff3b68" className="font-serif" fontSize="18" fontWeight="800">{shippingStatus}</text>
              </g>

              {/* Right Stamp */}
              <OfficialStamp x={480} y={150} rotation={-8} scale={0.8} isAnimated={showStampAnimation} />

              {/* Middle Barcode Strip */}
              <g transform="translate(20, 275)">
                <rect x="0" y="0" width="550" height="45" fill="#071b14" rx="4" />
                <rect x="6" y="5" width="538" height="35" fill="#ffffff" />
                <g fill="#071b14">
                  {Array.from({ length: 44 }).map((_, i) => (
                    <rect key={i} x={12 + i * 12} y={8} width={i % 3 === 0 ? 6 : i % 2 === 0 ? 3 : 1.5} height={29} />
                  ))}
                </g>
              </g>

              {/* Bottom Section: QR Code, Checklist, Beach Art */}
              <g transform="translate(20, 335)">
                {/* QR Code */}
                <QrCodeSvg value={passUrl} size={110} x={0} y={0} />

                {/* Builder Title Checklist Box */}
                <g transform="translate(140, 0)">
                  <rect x="0" y="0" width="220" height="110" rx="10" fill="#ffffff" fillOpacity="0.8" stroke="#071b14" strokeWidth="1" />
                  <rect x="10" y="8" width="200" height="24" rx="6" fill="#071b14" />
                  <text x="110" y="24" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="11" fontWeight="800">⚡ {builderTitle}</text>

                  <circle cx="25" cy="46" r="5" fill="none" stroke="#071b14" strokeWidth="1.5" />
                  <text x="36" y="50" fill="#071b14" className="font-mono" fontSize="10">{beachBagItems[0] || 'Coconut'}</text>

                  <circle cx="25" cy="66" r="5" fill="none" stroke="#071b14" strokeWidth="1.5" />
                  <text x="36" y="70" fill="#071b14" className="font-mono" fontSize="10">{beachBagItems[1] || 'VS Code'}</text>

                  <circle cx="25" cy="86" r="5" fill="none" stroke="#071b14" strokeWidth="1.5" />
                  <text x="36" y="90" fill="#071b14" className="font-mono" fontSize="10">{beachBagItems[2] || 'Lo-Fi Beats'}</text>
                </g>

                {/* Sunset Beach Box */}
                <g transform="translate(380, 0)">
                  <rect x="0" y="0" width="170" height="110" rx="10" fill="#071b14" />
                  <circle cx="85" cy="55" r="35" fill="url(#sunset-grad)" />
                  <text x="85" y="100" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="11" fontWeight="700">INDIA • GOA</text>
                </g>
              </g>

              {/* Holographic Security MRZ Strip at Bottom */}
              <g transform="translate(0, 475)">
                <rect x="0" y="0" width="580" height="70" fill="url(#gold-foil-grad)" />
                <HolographicFoil width={580} height={70} mouseX={mouseX} mouseY={mouseY} idSuffix="mrz" />
                <text x="290" y="30" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="15" fontWeight="800" letterSpacing="3">
                  HHGOA2026&lt;&lt;&lt;&lt;247&lt;&lt;&lt;&lt;MADHAVAN&lt;SINGH&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
                </text>
                <text x="290" y="55" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="15" fontWeight="800" letterSpacing="3">
                  GOA2026&lt;&lt;&lt;&lt;BUILDINGINPARADISE&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
                </text>
              </g>
            </g>
          </g>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* FORMAT 2: PROFILE FRAME (PFP-FRAME 1080x1440) - Matching Image 2    */}
        {/* ------------------------------------------------------------------- */}
        {format === 'pfp-frame' && (
          <g>
            {/* Background Base */}
            <rect width="1080" height="1440" fill="url(#dark-green-card)" />
            <SecurityGuilloche width={1080} height={1440} color="#ffe600" idSuffix="pfp-enhanced" />

            {/* Outer Decorative Gold Frame */}
            <rect x="20" y="20" width="1040" height="1400" rx="30" fill="none" stroke="url(#gold-foil-grad)" strokeWidth="6" />
            <rect x="28" y="28" width="1024" height="1384" rx="24" fill="none" stroke="#ffe600" strokeWidth="1.5" strokeDasharray="6 3" opacity="0.6" />

            {/* Top Live Preview Tag */}
            <g transform="translate(40, 45)">
              <circle cx="12" cy="12" r="6" fill="#00ffcc" className="animate-pulse" />
              <text x="26" y="16" fill="#ffffff" className="font-mono" fontSize="14" fontWeight="700" letterSpacing="2">
                LIVE ULTRA-HD PREVIEW
              </text>
              <rect x="880" y="-4" width="120" height="30" rx="8" fill="#ffe600" fillOpacity="0.2" stroke="#ffe600" strokeWidth="1" />
              <text x="940" y="16" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="13" fontWeight="700">
                PFP-FRAME
              </text>
            </g>

            {/* Top Left Circular Seal: BUILD IN GOA SHIP FROM PARADISE */}
            <g transform="translate(150, 160)">
              <circle cx="0" cy="0" r="75" fill="#071b14" stroke="url(#gold-foil-grad)" strokeWidth="3" />
              <circle cx="0" cy="0" r="68" fill="none" stroke="#ffe600" strokeWidth="1" strokeDasharray="4 2" />
              <text x="0" y="-10" textAnchor="middle" fontSize="32">🌴</text>
              <text x="0" y="28" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="11" fontWeight="700" letterSpacing="1">
                BUILD IN GOA
              </text>
              <text x="0" y="44" textAnchor="middle" fill="#ffffff" className="font-mono" fontSize="9" letterSpacing="1">
                SHIP FROM PARADISE
              </text>
            </g>

            {/* Top Center Title Banner */}
            <text x="540" y="145" textAnchor="middle" fill="#fdfbf4" className="font-serif" fontSize="58" fontWeight="800" letterSpacing="6">
              HACKER
            </text>
            <text x="540" y="205" textAnchor="middle" fill="#ff3b68" className="font-serif" fontSize="48" fontWeight="800" letterSpacing="4">
              गोवा
            </text>
            <text x="540" y="245" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="28" fontWeight="800" letterSpacing="4">
              ⚡ 2026 ⚡
            </text>

            {/* Top Right Stamp: GOA LANDING VERIFIED BUILDER */}
            <OfficialStamp x={900} y={160} rotation={-10} scale={0.9} isAnimated={showStampAnimation} />

            {/* Left Background Art: Tropical Sunset Ocean with Sailboat */}
            <g transform="translate(60, 360)">
              <path d="M 0 100 Q 80 20, 140 120" stroke="#00ffcc" strokeWidth="3" fill="none" opacity="0.4" />
              <path d="M 10 120 Q 90 40, 150 140" stroke="#ffe600" strokeWidth="2" fill="none" opacity="0.3" />
              <circle cx="70" cy="220" r="60" fill="url(#sunset-grad)" opacity="0.8" />
              <path d="M 60 215 L 75 190 L 75 215 Z" fill="#071b14" />
              <path d="M 50 220 Q 70 218, 90 220" stroke="#071b14" strokeWidth="3" fill="none" />
            </g>

            {/* Right Background Art: Surfboard Signpost & Surfboard */}
            <g transform="translate(840, 370)">
              <rect x="75" y="0" width="10" height="260" fill="#997a15" rx="3" />
              <path d="M 30 40 L 120 40 L 140 55 L 120 70 L 30 70 Z" fill="#ffe600" />
              <text x="80" y="60" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="16" fontWeight="800">BUILD</text>
              <path d="M 130 90 L 40 90 L 20 105 L 40 120 L 130 120 Z" fill="#ff3b68" />
              <text x="80" y="110" textAnchor="middle" fill="#ffffff" className="font-mono" fontSize="16" fontWeight="800">SHIP</text>
              <path d="M 30 140 L 120 140 L 140 155 L 120 170 L 30 170 Z" fill="#0c3827" stroke="#ffe600" strokeWidth="2" />
              <text x="80" y="160" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="15" fontWeight="800">REPEAT</text>
              <ellipse cx="140" cy="200" rx="22" ry="70" fill="#ff3b68" transform="rotate(15 140 200)" stroke="#ffe600" strokeWidth="2" />
            </g>

            {/* Center Photo Window */}
            <circle cx="540" cy="510" r="234" fill="none" stroke="url(#gold-foil-grad)" strokeWidth="10" />
            <circle cx="540" cy="510" r="224" fill="none" stroke="#ff3b68" strokeWidth="3" strokeDasharray="8 4" />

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

            {/* Holographic Foil Shader Overlay */}
            <HolographicFoil width={1080} height={1440} mouseX={mouseX} mouseY={mouseY} idSuffix="pfp-enhanced" />

            {/* Bottom-Left Stamp Sticker */}
            <g transform="translate(170, 830) rotate(-12)">
              <rect x="-110" y="-35" width="220" height="70" rx="10" fill="#ff3b68" fillOpacity="0.25" stroke="#ff3b68" strokeWidth="3" strokeDasharray="6 3" />
              <text x="0" y="-10" textAnchor="middle" fill="#ff3b68" className="font-mono" fontSize="12" fontWeight="700">✦ GOA LANDING ✦</text>
              <text x="0" y="15" textAnchor="middle" fill="#ff3b68" className="font-sans" fontSize="18" fontWeight="900">VERIFIED BUILDER</text>
            </g>

            {/* Name Container */}
            <g transform="translate(240, 930)">
              <rect x="0" y="0" width="600" height="110" rx="18" fill="url(#dark-green-card)" stroke="url(#gold-foil-grad)" strokeWidth="3" />
              <text x="300" y="55" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="38" fontWeight="800" letterSpacing="3">
                {fullName.toUpperCase()}
              </text>
              <text x="300" y="90" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="18" fontWeight="700" letterSpacing="3">
                ✦ {builderTitle.toUpperCase()} ✦
              </text>
            </g>

            {/* Bottom 5-Icon Bar */}
            <g transform="translate(80, 1110)">
              <rect x="0" y="0" width="920" height="170" rx="18" fill="#071b14" stroke="url(#gold-foil-grad)" strokeWidth="2" />
              <line x1="184" y1="20" x2="184" y2="150" stroke="#ffe600" strokeWidth="1" opacity="0.3" strokeDasharray="4 2" />
              <line x1="368" y1="20" x2="368" y2="150" stroke="#ffe600" strokeWidth="1" opacity="0.3" strokeDasharray="4 2" />
              <line x1="552" y1="20" x2="552" y2="150" stroke="#ffe600" strokeWidth="1" opacity="0.3" strokeDasharray="4 2" />
              <line x1="736" y1="20" x2="736" y2="150" stroke="#ffe600" strokeWidth="1" opacity="0.3" strokeDasharray="4 2" />

              {/* Col 1 */}
              <g transform="translate(92, 50)">
                <text x="0" y="0" textAnchor="middle" fontSize="36">🔨</text>
                <text x="0" y="45" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="13" fontWeight="700">BUILD</text>
                <text x="0" y="65" textAnchor="middle" fill="#ffffff" className="font-mono" fontSize="11" opacity="0.8">THE FUTURE</text>
              </g>
              {/* Col 2 */}
              <g transform="translate(276, 50)">
                <text x="0" y="0" textAnchor="middle" fill="#ff3b68" className="font-mono" fontSize="32" fontWeight="800">&lt;/&gt;</text>
                <text x="0" y="45" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="13" fontWeight="700">INNOVATE</text>
                <text x="0" y="65" textAnchor="middle" fill="#ffffff" className="font-mono" fontSize="11" opacity="0.8">FEARLESSLY</text>
              </g>
              {/* Col 3 */}
              <g transform="translate(460, 50)">
                <text x="0" y="0" textAnchor="middle" fontSize="36">🧭</text>
                <text x="0" y="45" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="13" fontWeight="700">EXPLORE</text>
                <text x="0" y="65" textAnchor="middle" fill="#ffffff" className="font-mono" fontSize="11" opacity="0.8">POSSIBILITIES</text>
              </g>
              {/* Col 4 */}
              <g transform="translate(644, 50)">
                <text x="0" y="0" textAnchor="middle" fontSize="36">👥</text>
                <text x="0" y="45" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="13" fontWeight="700">CONNECT</text>
                <text x="0" y="65" textAnchor="middle" fill="#ffffff" className="font-mono" fontSize="11" opacity="0.8">GLOBALLY</text>
              </g>
              {/* Col 5 */}
              <g transform="translate(828, 50)">
                <text x="0" y="0" textAnchor="middle" fontSize="36">🧡</text>
                <text x="0" y="45" textAnchor="middle" fill="#ff3b68" className="font-mono" fontSize="13" fontWeight="700">GOA</text>
                <text x="0" y="65" textAnchor="middle" fill="#ffffff" className="font-mono" fontSize="11" opacity="0.8">FOREVER</text>
              </g>
            </g>

            {/* Bottom Footer Line */}
            <text x="540" y="1370" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="18" fontWeight="800" letterSpacing="4">
              🌴 ✦ BUILD IN GOA, SHIP FROM PARADISE ✦ 🌴
            </text>
          </g>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* FORMAT 3: VIP BUILDER ID CARD (1080x1440) - Matching Image 3        */}
        {/* ------------------------------------------------------------------- */}
        {format === 'builder-id' && (
          <g>
            {/* Background Base */}
            <rect width="1080" height="1440" fill="url(#passport-cream-bg)" />
            <SecurityGuilloche width={1080} height={1440} color="#0c3827" idSuffix="builder-enhanced" />

            {/* Header Outer Container */}
            <rect x="0" y="0" width="1080" height="135" fill="url(#dark-green-card)" />
            <rect x="0" y="131" width="1080" height="4" fill="url(#gold-foil-grad)" />

            <text x="540" y="45" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="15" letterSpacing="6" fontWeight="700">
              ✦ BUILDER GOVERNMENT OF GOA ✦ DIPLOMATIC PASSPORT ✦
            </text>
            <text x="540" y="95" textAnchor="middle" fill="#ffffff" className="font-serif" fontSize="42" fontWeight="800" letterSpacing="3">
              HACKER HOUSE GOA 2026 <tspan fill="#ff3b68">गोवा</tspan>
            </text>

            {/* Date Pill Banner */}
            <rect x="200" y="150" width="680" height="40" rx="20" fill="#071b14" stroke="#ffe600" strokeWidth="1.5" />
            <text x="540" y="176" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="14" fontWeight="700" letterSpacing="2">
              DATES: 28–31 OCT 2026 • GOA, INDIA • #FRAMEINGOA
            </text>

            {/* Top Stamp (Left) & Gold Seal (Right) */}
            <OfficialStamp x={150} y={150} rotation={-14} scale={0.8} isAnimated={showStampAnimation} />
            <g transform="translate(930, 140)">
              <circle cx="0" cy="0" r="55" fill="#071b14" stroke="url(#gold-foil-grad)" strokeWidth="3" />
              <text x="0" y="-8" textAnchor="middle" fontSize="24">🌴</text>
              <text x="0" y="18" textAnchor="middle" fill="#ffe600" className="font-mono" fontSize="9" fontWeight="700">BUILD IN GOA</text>
              <text x="0" y="30" textAnchor="middle" fill="#ffffff" className="font-mono" fontSize="8">SHIP FROM PARADISE</text>
            </g>

            {/* Left Sunset Art & Right Cottage Art */}
            <g transform="translate(60, 240)">
              <circle cx="90" cy="180" r="70" fill="url(#sunset-grad)" opacity="0.85" />
              <path d="M 80 175 L 95 150 L 95 175 Z" fill="#071b14" />
              <path d="M 70 180 Q 90 178, 110 180" stroke="#071b14" strokeWidth="3" fill="none" />
            </g>
            <g transform="translate(820, 260)">
              {/* Goan House */}
              <rect x="40" y="80" width="120" height="130" fill="#ff3b68" stroke="#071b14" strokeWidth="3" />
              <path d="M 30 80 L 100 20 L 170 80 Z" fill="#0c3827" />
              {/* Yellow Sticker: LET'S BUILD! */}
              <g transform="translate(20, 30) rotate(10)">
                <rect x="0" y="0" width="110" height="40" rx="8" fill="#ffe600" stroke="#071b14" strokeWidth="2" />
                <text x="55" y="25" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="13" fontWeight="900">LET'S BUILD!</text>
              </g>
              {/* Pink Scooter */}
              <ellipse cx="140" cy="200" rx="16" ry="16" fill="#ff3b68" stroke="#071b14" strokeWidth="2" />
            </g>

            {/* Center Photo Window */}
            <circle cx="540" cy="440" r="224" fill="none" stroke="url(#gold-foil-grad)" strokeWidth="8" />
            <circle cx="540" cy="440" r="214" fill="none" stroke="#ff3b68" strokeWidth="3" strokeDasharray="6 3" />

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

            {/* Name Container */}
            <rect x="240" y="690" width="600" height="75" rx="16" fill="url(#dark-green-card)" stroke="url(#gold-foil-grad)" strokeWidth="3" />
            <text x="540" y="740" textAnchor="middle" fill="#ffffff" className="font-sans" fontSize="36" fontWeight="800" letterSpacing="3">
              {fullName.toUpperCase()}
            </text>

            {/* Role Sub-Pill */}
            <rect x="340" y="780" width="400" height="44" rx="22" fill="#ffe600" stroke="#071b14" strokeWidth="2" />
            <text x="540" y="808" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="18" fontWeight="800" letterSpacing="2">
              ⚡ {role.toUpperCase()} ⚡
            </text>

            {/* 3 Stats Grid Boxes */}
            <g transform="translate(80, 850)">
              {/* Box 1: Builder Class */}
              <rect x="0" y="0" width="290" height="160" rx="14" fill="#ffffff" fillOpacity="0.75" stroke="#0c3827" strokeWidth="1.5" />
              <text x="145" y="32" textAnchor="middle" fill="#ff3b68" className="font-mono" fontSize="13" fontWeight="700">✦ BUILDER CLASS ✦</text>
              <text x="145" y="80" textAnchor="middle" fill="#071b14" className="font-serif" fontSize="24" fontWeight="800">{builderTitle}</text>
              <text x="145" y="125" textAnchor="middle" fill="#0c3827" className="font-mono" fontSize="11">CLEARANCE: {clearance}</text>

              {/* Box 2: Currently Shipping */}
              <rect x="315" y="0" width="290" height="160" rx="14" fill="#ffffff" fillOpacity="0.75" stroke="#0c3827" strokeWidth="1.5" />
              <text x="460" y="32" textAnchor="middle" fill="#ff3b68" className="font-mono" fontSize="13" fontWeight="700">✦ CURRENTLY SHIPPING ✦</text>
              <text x="460" y="80" textAnchor="middle" fill="#ff3b68" className="font-serif" fontSize="22" fontWeight="800">{shippingStatus}</text>
              <text x="460" y="125" textAnchor="middle" fill="#0c3827" className="font-mono" fontSize="11">STATUS: SHIPPING ACTIVE</text>

              {/* Box 3: Passport Metadata */}
              <rect x="630" y="0" width="290" height="160" rx="14" fill="#ffffff" fillOpacity="0.75" stroke="#0c3827" strokeWidth="1.5" />
              <text x="775" y="32" textAnchor="middle" fill="#ff3b68" className="font-mono" fontSize="13" fontWeight="700">✦ PASSPORT METADATA ✦</text>
              <text x="775" y="70" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="15" fontWeight="700">@{xHandle.replace('@', '')}</text>
              <text x="775" y="102" textAnchor="middle" fill="#0c3827" className="font-sans" fontSize="13">{location}</text>
              <text x="775" y="130" textAnchor="middle" fill="#0c3827" className="font-mono" fontSize="11" opacity="0.85">[{techStack.slice(0, 24)}]</text>
            </g>

            {/* Bottom Section: QR Code, Builder Bag, and Barcode */}
            <g transform="translate(80, 1030)">
              {/* QR Code */}
              <QrCodeSvg value={passUrl} size={150} x={0} y={0} />
              <text x="75" y="172" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="9" fontWeight="700">
                SCAN • SHARE • BE PART OF THE STORY
              </text>

              {/* Builder Bag Box */}
              <g transform="translate(200, 0)">
                <rect x="0" y="0" width="440" height="160" rx="14" fill="#ffffff" fillOpacity="0.7" stroke="#0c3827" strokeWidth="1.5" />
                <text x="220" y="28" textAnchor="middle" fill="#071b14" className="font-mono" fontSize="13" fontWeight="800">✦ BUILDER BAG ✦</text>
                <g transform="translate(60, 42)">
                  <text x="0" y="20" fontSize="20">🥥</text>
                  <text x="35" y="20" fill="#071b14" className="font-mono" fontSize="13" fontWeight="700">{beachBagItems[0] || 'Coconut'}</text>

                  <text x="0" y="52" fill="#ff3b68" className="font-mono" fontSize="18" fontWeight="800">&lt;/&gt;</text>
                  <text x="35" y="52" fill="#071b14" className="font-mono" fontSize="13" fontWeight="700">{beachBagItems[1] || 'VS Code'}</text>

                  <text x="0" y="84" fontSize="20">🎧</text>
                  <text x="35" y="84" fill="#071b14" className="font-mono" fontSize="13" fontWeight="700">{beachBagItems[2] || 'Lo-Fi Beats'}</text>
                </g>
              </g>

              {/* Motto Box */}
              <g transform="translate(660, 0)">
                <rect x="0" y="0" width="260" height="160" rx="14" fill="#ffffff" fillOpacity="0.7" stroke="#0c3827" strokeWidth="1.5" />
                <text x="130" y="55" textAnchor="middle" fill="#071b14" className="font-serif" fontSize="18" fontWeight="800">BUILDERS</text>
                <text x="130" y="85" textAnchor="middle" fill="#071b14" className="font-serif" fontSize="18" fontWeight="800">CREATE A</text>
                <text x="130" y="115" textAnchor="middle" fill="#ff3b68" className="font-serif" fontSize="18" fontWeight="800">BRIGHTER TOMORROW</text>
              </g>
            </g>

            {/* Bottom Barcode Container */}
            <g transform="translate(80, 1230)">
              <rect x="0" y="0" width="920" height="160" rx="16" fill="#fdfbf4" stroke="#071b14" strokeWidth="2" />
              {/* Palm Box on Left */}
              <rect x="15" y="15" width="130" height="130" rx="10" fill="#071b14" />
              <text x="80" y="90" textAnchor="middle" fontSize="60">🌴</text>

              {/* ID Metadata */}
              <text x="170" y="55" fill="#071b14" className="font-mono" fontSize="24" fontWeight="800">
                PASSPORT ID: {publicPassId}
              </text>
              <text x="170" y="90" fill="#0c3827" className="font-mono" fontSize="16" fontWeight="700">
                ISSUED: GOA (GOI) • STATUS: VERIFIED
              </text>

              {/* High Density Barcode */}
              <g transform="translate(560, 25)">
                <rect x="0" y="0" width="340" height="110" fill="#071b14" rx="6" />
                <rect x="8" y="8" width="324" height="94" fill="#ffffff" />
                <g fill="#071b14">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <rect key={i} x={15 + i * 9.5} y={15} width={i % 3 === 0 ? 5 : i % 2 === 0 ? 3 : 1.5} height={80} />
                  ))}
                </g>
              </g>
            </g>
          </g>
        )}
      </svg>
    );
  }
);

CanonicalSvgRenderer.displayName = 'CanonicalSvgRenderer';
