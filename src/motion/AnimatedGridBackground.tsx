import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import type {Theme} from '../types';

type Props = {
  theme: Required<Theme>;
  density?: number;
  opacity?: number;
};

export const AnimatedGridBackground = ({theme, density = 92, opacity = 1}: Props) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame % 180, [0, 180], [0, density]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${theme.gradientFrom} 0%, ${theme.backgroundColor} 45%, ${theme.gradientTo} 100%)`,
        overflow: 'hidden'
      }}
    >
      <AbsoluteFill
        style={{
          opacity,
          transform: `translate3d(${-drift}px, ${drift * 0.42}px, 0) scale(1.08)`,
          backgroundImage: `
            linear-gradient(${theme.gridColor} 1px, transparent 1px),
            linear-gradient(90deg, ${theme.gridColor} 1px, transparent 1px)
          `,
          backgroundSize: `${density}px ${density}px`
        }}
      />
      <AbsoluteFill
        style={{
          opacity: 0.5,
          transform: `translate3d(${drift * 0.35}px, ${-drift * 0.25}px, 0) scale(1.12)`,
          backgroundImage: `
            linear-gradient(${theme.primaryColor}14 2px, transparent 2px),
            linear-gradient(90deg, ${theme.primaryColor}14 2px, transparent 2px)
          `,
          backgroundSize: `${density * 2}px ${density * 2}px`
        }}
      />
    </AbsoluteFill>
  );
};
