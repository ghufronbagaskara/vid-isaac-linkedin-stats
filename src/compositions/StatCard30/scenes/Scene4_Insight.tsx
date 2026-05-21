import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../../../lib/brand';
import { SceneWrapper } from '../../../components/SceneWrapper';
import { WordReveal } from '../../../components/WordReveal';
import type { StatCardData } from '../../../data/stats';

type Props = Pick<StatCardData, 'insightText'>;

export const Scene4_Insight: React.FC<Props> = ({ insightText }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fRatio = fps / 30;
  // Scene 4 duration: 10s = 500 frames at 50fps
  const DURATION = 500 * (fps / 50);

  const lines = insightText.split('\n');

  return (
    <SceneWrapper durationInFrames={DURATION}>
      <AbsoluteFill className="flex flex-col items-center justify-center px-[120px] text-center">

        <div className="mb-8">
          <span
            style={{
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: '0.14em',
              color: BRAND.colors.muted,
              textTransform: 'uppercase',
            }}
          >
            Isaac Munandar
          </span>
        </div>

        <div className="flex flex-col gap-6">
          {lines.map((line, li) => (
            <div key={li}>
              <WordReveal
                text={line}
                startFrame={Math.round((10 + li * 45) * fRatio)}
                stagger={Math.round(6 * fRatio)}
                style={{
                  fontSize: 72,
                  fontWeight: li === 0 ? 400 : 800,
                  letterSpacing: '-0.02em',
                  color: li === 0 ? BRAND.colors.softWhite : BRAND.colors.white,
                  lineHeight: 1.2,
                  justifyContent: 'center',
                }}
              />
            </div>
          ))}
        </div>

      </AbsoluteFill>
    </SceneWrapper>
  );
};
