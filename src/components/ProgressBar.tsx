import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { BRAND } from '../lib/brand';

type ColorKey = 'primary' | 'warn' | 'danger' | 'success';

const COLOR_MAP: Record<ColorKey, string> = {
  primary: BRAND.colors.primary,
  warn:    BRAND.colors.warn,
  danger:  BRAND.colors.danger,
  success: BRAND.colors.success,
};

interface Props {
  targetPercent: number;
  startFrame?: number;
  color?: ColorKey;
  trackColor?: string;
  height?: number;
  totalWidth?: number;
  label?: string;
  showValue?: boolean;
}

export const ProgressBar: React.FC<Props> = ({
  targetPercent,
  startFrame = 0,
  color = 'primary',
  trackColor,
  height = 12,
  totalWidth = 800,
  label,
  showValue = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 20, stiffness: 55 },
  });

  const currentWidth = interpolate(progress, [0, 1], [0, (targetPercent / 100) * totalWidth]);
  const barColor = COLOR_MAP[color];
  const track = trackColor ?? `${barColor}25`;

  const labelOpacity = interpolate(frame, [startFrame, startFrame + Math.round(15 * (fps / 30))], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width: totalWidth }}>
      {label && (
        <div
          className="flex items-center justify-between mb-3"
          style={{ opacity: labelOpacity }}
        >
          <span style={{ color: BRAND.colors.muted, fontSize: 22, fontWeight: 500 }}>
            {label}
          </span>
          {showValue && (
            <span style={{ color: barColor, fontSize: 24, fontWeight: 700 }}>
              {Math.round(progress * targetPercent)}%
            </span>
          )}
        </div>
      )}
      <div
        style={{
          width: totalWidth,
          height,
          backgroundColor: track,
          borderRadius: height,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: currentWidth,
            height,
            borderRadius: height,
            background: `linear-gradient(90deg, ${barColor}CC, ${barColor})`,
            boxShadow: `0 0 16px ${barColor}60`,
            transition: 'none',
          }}
        />
      </div>
    </div>
  );
};
