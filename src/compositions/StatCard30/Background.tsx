import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../../lib/brand';
import { GlowOrb } from '../../components/GlowOrb';

const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  x:     ((i * 137 + 31) % 1000) / 1000 * 1080,
  baseY: ((i * 251 + 79) % 1000) / 1000 * 1080,
  size:  1.5 + (i % 3) * 0.5,
  speed: 0.25 + (i % 7) * 0.05,
  phase: i * 0.8,
  opacity: 0.08 + (i % 5) * 0.04,
}));

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fRatio = fps / 30;

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.colors.bg, overflow: 'hidden' }}>

      <GlowOrb x={-80}  y={200}  size={700} color={BRAND.colors.primary} opacity={0.22} phaseOffset={0}   />
      <GlowOrb x={1200} y={800}  size={600} color={BRAND.colors.primary} opacity={0.18} phaseOffset={120} />
      <GlowOrb x={540}  y={1100} size={500} color="#4F46E5"              opacity={0.12} phaseOffset={60}  />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(${BRAND.colors.border} 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          opacity: 0.5,
        }}
      />

      {PARTICLES.map((p, i) => {
        const y = ((p.baseY - (frame / fRatio) * p.speed) % 1080 + 1080) % 1080;
        const breathe = Math.sin((frame / fRatio) / 50 + p.phase) * 0.5 + 0.5;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: p.x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: BRAND.colors.accent,
              opacity: p.opacity + breathe * 0.06,
            }}
          />
        );
      })}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)',
        }}
      />

    </AbsoluteFill>
  );
};
