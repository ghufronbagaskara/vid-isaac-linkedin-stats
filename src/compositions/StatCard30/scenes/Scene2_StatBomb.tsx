import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../../../lib/brand';
import { SceneWrapper } from '../../../components/SceneWrapper';
import { AnimatedNumber } from '../../../components/AnimatedNumber';
import { WordReveal } from '../../../components/WordReveal';
import { smashIn } from '../../../lib/animations';
import type { StatCardData } from '../../../data/stats';

type Props = Pick<StatCardData, 'statBombValue' | 'statBombSymbol' | 'statBombLabel'>;

export const Scene2_StatBomb: React.FC<Props> = ({
  statBombValue, statBombSymbol, statBombLabel,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fRatio = fps / 30;
  // Scene 2 duration: 4s = 200 frames at 50fps
  const DURATION = 200 * (fps / 50);

  // Smash in the number at frame 5
  const numAnim = smashIn(frame, fps, Math.round(5 * fRatio));

  return (
    <SceneWrapper durationInFrames={DURATION}>
      <AbsoluteFill className="flex flex-col items-center justify-center px-[120px] text-center">

        <div
          className="flex items-end justify-center mb-6"
          style={{
            opacity: numAnim.opacity,
            transform: `scale(${numAnim.scale})`,
            lineHeight: 1,
          }}
        >
          <span
            style={{
              fontSize: 280,
              fontWeight: 900,
              letterSpacing: '-0.05em',
              color: BRAND.colors.white,
              textShadow: `0 0 100px ${BRAND.colors.primary}`,
            }}
          >
            <AnimatedNumber
              target={statBombValue}
              startFrame={Math.round(5 * fRatio)}
              springConfig={{ damping: 12, stiffness: 100 }}
            />
          </span>
          <span
            style={{
              fontSize: 120,
              fontWeight: 800,
              color: BRAND.colors.accent,
              marginBottom: 40,
              marginLeft: 10,
            }}
          >
            {statBombSymbol}
          </span>
        </div>

        <WordReveal
          text={statBombLabel}
          startFrame={Math.round(35 * fRatio)} // Micro-pause before label appears
          stagger={Math.round(3 * fRatio)}
          style={{
            fontSize: 54,
            fontWeight: 700,
            color: BRAND.colors.muted,
            lineHeight: 1.2,
            justifyContent: 'center',
          }}
        />

      </AbsoluteFill>
    </SceneWrapper>
  );
};
