import React from 'react';

interface SecurityGuillocheProps {
  width: number;
  height: number;
  color?: string;
  idSuffix?: string;
}

export const SecurityGuilloche: React.FC<SecurityGuillocheProps> = ({
  width,
  height,
  color = '#0c3827',
  idSuffix = 'default',
}) => {
  return (
    <g className="security-guilloche-layer pointer-events-none" opacity="0.45">
      <defs>
        {/* Rosette Petal Pattern */}
        <pattern
          id={`guilloche-rosette-${idSuffix}`}
          width="60"
          height="60"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 30 0 C 45 20, 45 40, 30 60 C 15 40, 15 20, 30 0 Z"
            fill="none"
            stroke={color}
            strokeWidth="0.5"
            strokeOpacity="0.25"
          />
          <path
            d="M 0 30 C 20 45, 40 45, 60 30 C 40 15, 20 15, 0 30 Z"
            fill="none"
            stroke={color}
            strokeWidth="0.5"
            strokeOpacity="0.25"
          />
          <circle cx="30" cy="30" r="12" fill="none" stroke={color} strokeWidth="0.4" strokeDasharray="1 2" />
        </pattern>
      </defs>

      {/* Background Rosette Stipple Grid */}
      <rect width={width} height={height} fill={`url(#guilloche-rosette-${idSuffix})`} />

      {/* Security Border Lines */}
      <rect
        x="12"
        y="12"
        width={width - 24}
        height={height - 24}
        fill="none"
        stroke={color}
        strokeWidth="1.2"
        strokeOpacity="0.5"
      />
      <rect
        x="16"
        y="16"
        width={width - 32}
        height={height - 32}
        fill="none"
        stroke={color}
        strokeWidth="0.6"
        strokeDasharray="4 2"
        strokeOpacity="0.4"
      />

      {/* Corner Registration Crosshairs */}
      <g stroke={color} strokeWidth="0.8" opacity="0.6">
        {/* Top Left */}
        <line x1="6" y1="20" x2="24" y2="20" />
        <line x1="20" y1="6" x2="20" y2="24" />
        <circle cx="20" cy="20" r="4" fill="none" />
        {/* Top Right */}
        <line x1={width - 24} y1="20" x2={width - 6} y2="20" />
        <line x1={width - 20} y1="6" x2={width - 20} y2="24" />
        <circle cx={width - 20} cy="20" r="4" fill="none" />
        {/* Bottom Left */}
        <line x1="6" y1={height - 20} x2="24" y2={height - 20} />
        <line x1="20" y1={height - 24} x2="20" y2={height - 6} />
        <circle cx="20" cy={height - 20} r="4" fill="none" />
        {/* Bottom Right */}
        <line x1={width - 24} y1={height - 20} x2={width - 6} y2={height - 20} />
        <line x1={width - 20} y1={height - 24} x2={width - 20} y2={height - 6} />
        <circle cx={width - 20} cy={height - 20} r="4" fill="none" />
      </g>
    </g>
  );
};
