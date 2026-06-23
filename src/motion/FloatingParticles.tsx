import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import type {Theme} from '../types';

type Props = {
  theme: Required<Theme>;
  count?: number;
};

const particles = Array.from({length: 28}, (_, index) => ({
  x: (index * 137) % 1840,
  y: (index * 223) % 980,
  size: 5 + (index % 5) * 3,
  delay: index * 9,
  depth: 0.35 + (index % 6) * 0.12
}));

export const FloatingParticles = ({theme, count = 22}: Props) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {particles.slice(0, count).map((particle, index) => {
        const loop = ((frame + particle.delay) % 210) / 210;
        const x = particle.x + Math.sin(loop * Math.PI * 2) * 42 * particle.depth;
        const y = particle.y + Math.cos(loop * Math.PI * 2) * 34 * particle.depth;
        const alpha = interpolate(particle.depth, [0.35, 0.95], [0.2, 0.62]);

        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: particle.size,
              height: particle.size,
              borderRadius: particle.size,
              backgroundColor: index % 3 === 0 ? theme.accentColor : theme.primaryColor,
              opacity: alpha,
              filter: `blur(${index % 4 === 0 ? 1.2 : 0}px)`
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
