'use client';

import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrCodeSvgProps {
  value: string;
  size?: number;
  x?: number;
  y?: number;
  darkColor?: string;
  lightColor?: string;
}

export const QrCodeSvg: React.FC<QrCodeSvgProps> = ({
  value,
  size = 120,
  x = 0,
  y = 0,
  darkColor = '#0a231a',
  lightColor = '#f7f4e9',
}) => {
  const [svgPaths, setSvgPaths] = useState<string>('');

  useEffect(() => {
    let isMounted = true;
    QRCode.toString(
      value || 'https://hhgoa.com',
      {
        type: 'svg',
        margin: 1,
        color: {
          dark: darkColor,
          light: lightColor,
        },
      },
      (err, svgString) => {
        if (!err && svgString && isMounted) {
          // Extract inner paths from generated SVG string
          const pathMatches = svgString.match(/<path[^>]*\/>/g);
          if (pathMatches) {
            setSvgPaths(pathMatches.join(''));
          }
        }
      }
    );
    return () => {
      isMounted = false;
    };
  }, [value, darkColor, lightColor]);

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Background Container for Quiet Zone & Contrast */}
      <rect width={size} height={size} fill={lightColor} rx="6" stroke="#d4af37" strokeWidth="1.5" />
      {/* Dynamic QR SVG Paths */}
      <g
        transform={`scale(${size / 100})`}
        dangerouslySetInnerHTML={{ __html: svgPaths }}
      />
    </g>
  );
};
