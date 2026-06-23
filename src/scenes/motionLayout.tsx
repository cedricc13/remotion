import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {AnimatedGridBackground} from '../motion/AnimatedGridBackground';
import {FloatingParticles} from '../motion/FloatingParticles';
import type {Theme} from '../types';
import type React from 'react';

type Props = {
  theme: Required<Theme>;
  durationInFrames: number;
  children: React.ReactNode;
};

export const MotionSceneFrame = ({theme, durationInFrames, children}: Props) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 24, durationInFrames - 18, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <AbsoluteFill style={{backgroundColor: theme.backgroundColor, color: theme.textColor, overflow: 'hidden'}}>
      <AnimatedGridBackground theme={theme} />
      <FloatingParticles theme={theme} count={24} />
      <AbsoluteFill style={{opacity}}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const MotionTextBlock = ({
  eyebrow,
  title,
  subtitle,
  theme,
  maxWidth = 760
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  theme: Required<Theme>;
  maxWidth?: number;
}) => (
  <div style={{maxWidth}}>
    <div
      style={{
        color: theme.accentColor,
        fontSize: 24,
        fontWeight: 950,
        textTransform: 'uppercase',
        marginBottom: 18,
        letterSpacing: 0
      }}
    >
      {eyebrow}
    </div>
    <h1
      style={{
        margin: 0,
        color: theme.textColor,
        fontSize: 82,
        lineHeight: 0.98,
        fontWeight: 950,
        letterSpacing: 0
      }}
    >
      {title}
    </h1>
    <p
      style={{
        margin: '26px 0 0',
        color: theme.mutedColor,
        fontSize: 32,
        lineHeight: 1.22,
        fontWeight: 650
      }}
    >
      {subtitle}
    </p>
  </div>
);

export const GlassPanel = ({children, theme}: {children: React.ReactNode; theme: Required<Theme>}) => (
  <div
    style={{
      borderRadius: 8,
      backgroundColor: theme.surfaceColor,
      border: `1px solid ${theme.primaryColor}44`,
      boxShadow: `0 32px 120px ${theme.primaryColor}24`,
      backdropFilter: 'blur(18px)'
    }}
  >
    {children}
  </div>
);
