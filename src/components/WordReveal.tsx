import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { snapUp } from '../lib/animations';

interface Props {
  text: string;
  startFrame?: number;
  stagger?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const WordReveal: React.FC<Props> = ({
  text,
  startFrame = 0,
  stagger = 3,
  className,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(' ');

  return (
    <span
      className={className}
      style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25em', ...style }}
    >
      {words.map((word, i) => {
        const wStart = startFrame + i * stagger;
        const { opacity, translateY } = snapUp(frame, fps, wStart, 40);
        return (
          <span
            key={i}
            style={{
              opacity,
              transform: `translateY(${translateY}px)`,
              display: 'inline-block',
            }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
};
