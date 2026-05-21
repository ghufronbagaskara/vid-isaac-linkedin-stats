import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

interface Props {
  x: number;
  y: number;
  size?: number;
  color?: string;
  opacity?: number;
  phaseOffset?: number;
}

export const GlowOrb: React.FC<Props> = ({
  x, y, size = 500, color = '#2563EB', opacity = 0.25, phaseOffset = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fRatio = fps / 30;

  const pulse = Math.sin((frame + phaseOffset * fRatio) / (120 * fRatio) * Math.PI);
  const currentOpacity = opacity + pulse * 0.06;
  const drift = Math.sin((frame + phaseOffset * fRatio) / (200 * fRatio) * Math.PI) * 40;

  return (
    <div
      style={{
        position: 'absolute',
        left: x - size / 2,
        top: y - size / 2 + drift,
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}50 0%, ${color}20 40%, transparent 70%)`,
        opacity: currentOpacity,
        pointerEvents: 'none',
      }}
    />
  );
};
