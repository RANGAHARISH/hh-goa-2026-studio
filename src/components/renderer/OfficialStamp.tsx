import React from 'react';

interface OfficialStampProps {
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  isAnimated?: boolean;
}

export const OfficialStamp: React.FC<OfficialStampProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotation = -12,
  isAnimated = false,
}) => {
  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}
      className={`official-stamp ${isAnimated ? 'animate-stamp-slam' : ''}`}
    >
      <defs>
        <filter id="worn-edge" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      <g filter="url(#worn-edge)">
        {/* Outer Oval Rubber Stamp Line */}
        <ellipse
          cx="0"
          cy="0"
          rx="110"
          ry="65"
          fill="none"
          stroke="#ff3b68"
          strokeWidth="3.5"
          strokeDasharray="40 2 20 2"
          opacity="0.88"
        />
        <ellipse
          cx="0"
          cy="0"
          rx="104"
          ry="59"
          fill="none"
          stroke="#ff3b68"
          strokeWidth="1.2"
          opacity="0.8"
        />

        {/* Text Curving or Stamp Text */}
        <text
          x="0"
          y="-25"
          textAnchor="middle"
          fill="#ff3b68"
          fontSize="14"
          fontWeight="900"
          fontFamily="monospace"
          letterSpacing="3"
          opacity="0.9"
        >
          GOA LANDING
        </text>

        <line x1="-80" y1="-12" x2="80" y2="-12" stroke="#ff3b68" strokeWidth="1.5" opacity="0.8" />

        <text
          x="0"
          y="8"
          textAnchor="middle"
          fill="#ff3b68"
          fontSize="18"
          fontWeight="900"
          fontFamily="sans-serif"
          letterSpacing="2"
          opacity="0.95"
        >
          VERIFIED BUILDER
        </text>

        <line x1="-80" y1="18" x2="80" y2="18" stroke="#ff3b68" strokeWidth="1.5" opacity="0.8" />

        <text
          x="0"
          y="38"
          textAnchor="middle"
          fill="#ff3b68"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
          letterSpacing="2"
          opacity="0.85"
        >
          HH GOA • 28-31 OCT 2026
        </text>
      </g>
    </g>
  );
};
