import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { sceneOpacity } from '../lib/animations';

interface Props {
  durationInFrames: number;
  children: React.ReactNode;
  className?: string;
}

export const SceneWrapper: React.FC<Props> = ({ durationInFrames, children, className }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = sceneOpacity(frame, durationInFrames, fps);

  return (
    <AbsoluteFill
      className={className}
      style={{ opacity }}
    >
      {children}
    </AbsoluteFill>
  );
};
