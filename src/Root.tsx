import React from 'react';
import { Composition } from 'remotion';
import { StatCard30 } from './compositions/StatCard30';
import { STATS } from './data/stats';
import { loadFont } from '@remotion/google-fonts/Inter';

loadFont('normal', {
  weights: ['300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {STATS.map((data, i) => (
        <Composition
          key={i}
          id={`StatCard-${i + 1}`}
          component={StatCard30}
          durationInFrames={1500}
          fps={50}
          width={1080}
          height={1080}
          defaultProps={data}
        />
      ))}
    </>
  );
};
