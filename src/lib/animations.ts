import { interpolate, spring } from 'remotion';

export type SpringConfig = {
  damping?: number;
  stiffness?: number;
  mass?: number;
};

// Extremely snappy and hard spring
export const kineticSpringConfig = { damping: 12, stiffness: 120, mass: 0.5 };

export function smashIn(
  frame: number,
  fps: number,
  startFrame = 0,
  scaleFrom = 3,
  config: SpringConfig = kineticSpringConfig
) {
  const f = Math.max(0, frame - startFrame);
  const s = spring({ frame: f, fps, config });
  const opacity = interpolate(f, [0, 5], [0, 1], { extrapolateRight: 'clamp' });
  const scale = interpolate(s, [0, 1], [scaleFrom, 1]);
  return { opacity, scale };
}

export function kineticWipe(
  frame: number,
  fps: number,
  startFrame = 0,
  config: SpringConfig = kineticSpringConfig
) {
  const f = Math.max(0, frame - startFrame);
  const s = spring({ frame: f, fps, config });
  const widthPercent = interpolate(s, [0, 1], [0, 100]);
  return widthPercent;
}

export function fastFadeIn(
  frame: number,
  startFrame = 0,
  duration = 8
): number {
  return interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

// Just keep the scene wrapper logic standard, but very fast fade
export function sceneOpacity(frame: number, durationInFrames: number, fps: number): number {
  const enter = fastFadeIn(frame, 0, 5);
  const exitDuration = 8;
  const exitStart = durationInFrames - exitDuration;
  const exit = interpolate(frame, [exitStart, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return Math.min(enter, exit);
}

export function countTo(
  frame: number,
  fps: number,
  target: number,
  startFrame = 0,
  config: SpringConfig = kineticSpringConfig
): number {
  const s = spring({ frame: Math.max(0, frame - startFrame), fps, config });
  return interpolate(s, [0, 1], [0, target]);
}

// Snap up from bottom quickly
export function snapUp(
  frame: number,
  fps: number,
  startFrame = 0,
  distance = 50,
  config: SpringConfig = kineticSpringConfig
) {
  const f = Math.max(0, frame - startFrame);
  const s = spring({ frame: f, fps, config });
  const opacity = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const translateY = interpolate(s, [0, 1], [distance, 0]);
  return { opacity, translateY };
}
