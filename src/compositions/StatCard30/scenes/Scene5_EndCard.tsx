import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { interpolate, spring } from 'remotion';
import { BRAND } from '../../../lib/brand';
import { SceneWrapper } from '../../../components/SceneWrapper';
import { fastFadeIn, snapUp } from '../../../lib/animations';

interface Props {
  ctaText: string;
}

export const Scene5_EndCard: React.FC<Props> = ({ ctaText }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fRatio = fps / 30;
  // Scene 5 duration: 8s = 400 frames at 50fps
  const DURATION = 400 * (fps / 50);

  const brandScale = spring({
    frame: Math.max(0, frame - Math.round(5 * fRatio)),
    fps,
    config: { damping: 14, stiffness: 90 },
    from: 0.5,
    to: 1,
  });
  
  const brandOpacity = fastFadeIn(frame, Math.round(5 * fRatio), 5);
  const { opacity: ctaOpacity, translateY: ctaY } = snapUp(frame, fps, Math.round(25 * fRatio), 60);

  return (
    <SceneWrapper durationInFrames={DURATION}>
      <AbsoluteFill className="flex flex-col items-center justify-center text-center px-[120px]">

        <div
          style={{
            opacity: brandOpacity,
            transform: `scale(${brandScale})`,
            marginBottom: 60,
          }}
        >
          <p
            style={{
              fontSize: 100,
              fontWeight: 900,
              letterSpacing: '0.08em',
              color: BRAND.colors.white,
              textTransform: 'uppercase',
            }}
          >
            MAXY AI
          </p>
          <p
            style={{
              fontSize: 28,
              fontWeight: 500,
              letterSpacing: '0.18em',
              color: BRAND.colors.primary,
              textTransform: 'uppercase',
              marginTop: 10,
            }}
          >
            {BRAND.tagline}
          </p>
        </div>

        <div
          style={{
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: BRAND.colors.primary,
              borderRadius: 24,
              padding: '24px 48px',
              boxShadow: `0 20px 40px ${BRAND.colors.primary}60`,
            }}
          >
            <p
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: BRAND.colors.white,
                letterSpacing: '0.02em',
              }}
            >
              {ctaText}
            </p>
          </div>
        </div>

      </AbsoluteFill>
    </SceneWrapper>
  );
};
