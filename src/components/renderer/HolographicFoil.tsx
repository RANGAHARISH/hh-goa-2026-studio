'use client';

import React from 'react';

interface HolographicFoilProps {
  mouseX?: number; // -1 to 1
  mouseY?: number; // -1 to 1
  width: number;
  height: number;
  idSuffix?: string;
}

export const HolographicFoil: React.FC<HolographicFoilProps> = ({
  mouseX = 0,
  mouseY = 0,
  width,
  height,
  idSuffix = 'default',
}) => {
  const angle = Math.round(135 + mouseX * 45 + mouseY * 45);
  const opacity = 0.35 + Math.abs(mouseX) * 0.15;

  return (
    <g className="holographic-foil-layer pointer-events-none">
      <defs>
        <linearGradient
          id={`holo-grad-${idSuffix}`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
          gradientTransform={`rotate(${angle})`}
        >
          <stop offset="0%" stopColor="#ffd700" stopOpacity="0.4" />
          <stop offset="20%" stopColor="#00ffcc" stopOpacity="0.5" />
          <stop offset="40%" stopColor="#ff00cc" stopOpacity="0.5" />
          <stop offset="60%" stopColor="#00e5ff" stopOpacity="0.4" />
          <stop offset="80%" stopColor="#ffe600" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ff4b72" stopOpacity="0.4" />
        </linearGradient>

        <pattern
          id={`holo-foil-pattern-${idSuffix}`}
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${mouseX * 20})`}
        >
          <path d="M 0 20 Q 10 0, 20 20 T 40 20" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
          <path d="M 0 35 Q 10 15, 20 35 T 40 35" fill="none" stroke="rgba(255,215,0,0.15)" strokeWidth="0.8" />
        </pattern>
      </defs>

      {/* Iridescent Foil Overlay */}
      <rect
        width={width}
        height={height}
        fill={`url(#holo-grad-${idSuffix})`}
        opacity={opacity}
        style={{ mixBlendMode: 'color-dodge' }}
      />

      {/* Metallic Line Pattern Texture */}
      <rect
        width={width}
        height={height}
        fill={`url(#holo-foil-pattern-${idSuffix})`}
        opacity="0.6"
        style={{ mixBlendMode: 'overlay' }}
      />
    </g>
  );
};
