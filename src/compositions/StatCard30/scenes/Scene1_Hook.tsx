import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../../../lib/brand';
import { SceneWrapper } from '../../../components/SceneWrapper';
import { WordReveal } from '../../../components/WordReveal';
import type { StatCardData } from '../../../data/stats';

type Props = Pick<StatCardData, 'hookText'>;

export const Scene1_Hook: React.FC<Props> = ({ hookText }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fRatio = fps / 30;
  // Scene 1 duration: 2s = 100 frames at 50fps
  const DURATION = 100 * (fps / 50);

  return (
    <SceneWrapper durationInFrames={DURATION}>
      <AbsoluteFill className="flex flex-col items-center justify-center px-[100px] text-center">
        <WordReveal
          text={hookText}
          startFrame={5}
          stagger={Math.round(4 * fRatio)}
          style={{
            fontSize: 100,
            fontWeight: 900,
            letterSpacing: '-0.04em',
            color: BRAND.colors.white,
            lineHeight: 1.1,
            justifyContent: 'center',
          }}
        />
      </AbsoluteFill>
    </SceneWrapper>
  );
};
