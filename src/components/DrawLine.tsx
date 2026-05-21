import React from 'react';
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';

interface Props {
  startFrame?: number;
  width?: number;
  height?: number;
  color?: string;
  vertical?: boolean;
}

export const DrawLine: React.FC<Props> = ({
  startFrame = 0,
  width = 920,
  height = 1,
  color = '#2563EB',
  vertical = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 20, stiffness: 55 },
  });

  if (vertical) {
    const currentHeight = progress * height;
    return (
      <svg width="2" height={height} style={{ overflow: 'visible' }}>
        <line
          x1="1" y1="0" x2="1" y2={currentHeight}
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg width={width} height="2" style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor={color} stopOpacity="1" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <line
        x1="0" y1="1" x2={progress * width} y2="1"
        stroke="url(#lineGrad)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};
