import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { countTo } from '../lib/animations';

interface Props {
  target: number;
  decimals?: number;
  startFrame?: number;
  springConfig?: { damping?: number; stiffness?: number; mass?: number };
}

export const AnimatedNumber: React.FC<Props> = ({
  target,
  decimals = 0,
  startFrame = 0,
  springConfig,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const value = countTo(frame, fps, target, startFrame, springConfig);
  return <>{decimals > 0 ? value.toFixed(decimals) : Math.round(value)}</>;
};
