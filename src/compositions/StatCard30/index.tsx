import React from 'react';
import { AbsoluteFill, Series, useVideoConfig } from 'remotion';
import { Background } from './Background';
import { Scene1_Hook }      from './scenes/Scene1_Hook';
import { Scene2_StatBomb }  from './scenes/Scene2_StatBomb';
import { Scene3_Twist }     from './scenes/Scene3_Twist';
import { Scene4_Insight }   from './scenes/Scene4_Insight';
import { Scene5_EndCard }   from './scenes/Scene5_EndCard';
import type { StatCardData } from '../../data/stats';

export const StatCard30: React.FC<StatCardData> = (props) => {
  const { fps } = useVideoConfig();
  const fRatio = fps / 50; // Reference is now 50fps directly

  return (
    <AbsoluteFill>
      <Background />

      <Series>
        {/* Scene 1: Hook (2s) */}
        <Series.Sequence durationInFrames={Math.round(100 * fRatio)}>
          <Scene1_Hook hookText={props.hookText} />
        </Series.Sequence>

        {/* Scene 2: Stat Bomb (4s) */}
        <Series.Sequence durationInFrames={Math.round(200 * fRatio)}>
          <Scene2_StatBomb
            statBombValue={props.statBombValue}
            statBombSymbol={props.statBombSymbol}
            statBombLabel={props.statBombLabel}
          />
        </Series.Sequence>

        {/* Scene 3: Twist (6s) */}
        <Series.Sequence durationInFrames={Math.round(300 * fRatio)}>
          <Scene3_Twist
            twistText={props.twistText}
            twistBoxesTotal={props.twistBoxesTotal}
            twistBoxesActive={props.twistBoxesActive}
          />
        </Series.Sequence>

        {/* Scene 4: Insight (10s) */}
        <Series.Sequence durationInFrames={Math.round(500 * fRatio)}>
          <Scene4_Insight insightText={props.insightText} />
        </Series.Sequence>

        {/* Scene 5: End Card (8s) */}
        <Series.Sequence durationInFrames={Math.round(400 * fRatio)}>
          <Scene5_EndCard ctaText={props.ctaText} />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
