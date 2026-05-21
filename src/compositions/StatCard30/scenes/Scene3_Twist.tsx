import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { BRAND } from '../../../lib/brand';
import { SceneWrapper } from '../../../components/SceneWrapper';
import { WordReveal } from '../../../components/WordReveal';
import type { StatCardData } from '../../../data/stats';

type Props = Pick<StatCardData, 'twistText' | 'twistBoxesTotal' | 'twistBoxesActive'>;

export const Scene3_Twist: React.FC<Props> = ({
  twistText, twistBoxesTotal, twistBoxesActive,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fRatio = fps / 30;
  // Scene 3 duration: 6s = 300 frames at 50fps
  const DURATION = 300 * (fps / 50);

  const boxes = Array.from({ length: twistBoxesTotal });

  return (
    <SceneWrapper durationInFrames={DURATION}>
      <AbsoluteFill className="flex flex-col items-center justify-center px-[120px] text-center">

        <WordReveal
          text={twistText}
          startFrame={Math.round(5 * fRatio)}
          stagger={Math.round(4 * fRatio)}
          style={{
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: BRAND.colors.white,
            lineHeight: 1.1,
            justifyContent: 'center',
            marginBottom: 60,
          }}
        />

        <div className="flex flex-wrap justify-center gap-6" style={{ maxWidth: 800 }}>
          {boxes.map((_, i) => {
            // Boxes pop in staggered
            const popIn = spring({
              frame: Math.max(0, frame - Math.round((20 + i * 2) * fRatio)),
              fps,
              config: { damping: 14, stiffness: 80 },
            });

            // At frame 60, the non-active boxes turn red/dark
            const isSurvivor = i < twistBoxesActive;
            const twistStart = Math.round(70 * fRatio);
            
            const twistProgress = spring({
              frame: Math.max(0, frame - twistStart - Math.round(i * 1.5 * fRatio)),
              fps,
              config: { damping: 16, stiffness: 60 },
            });

            // Color interpolation: All start as 'primary', non-survivors turn to 'danger' or dark
            const bgColor = isSurvivor
              ? BRAND.colors.primary
              : twistProgress > 0.5 ? BRAND.colors.danger : BRAND.colors.primary;

            const scale = interpolate(popIn, [0, 1], [0, 1]) * (isSurvivor ? 1 : interpolate(twistProgress, [0, 1], [1, 0.85]));
            const opacity = isSurvivor ? 1 : interpolate(twistProgress, [0, 1], [1, 0.3]);

            return (
              <div
                key={i}
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 20,
                  backgroundColor: bgColor,
                  transform: `scale(${scale})`,
                  opacity,
                  boxShadow: isSurvivor ? `0 0 30px ${BRAND.colors.primary}80` : 'none',
                }}
              />
            );
          })}
        </div>

      </AbsoluteFill>
    </SceneWrapper>
  );
};
