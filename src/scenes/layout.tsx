import {AbsoluteFill} from 'remotion';
import {panel, sceneBase, useSceneProgress} from '../styles/sceneStyles';
import type {Theme} from '../types';
import type React from 'react';

type SceneFrameProps = {
  children: React.ReactNode;
  durationInFrames: number;
  theme: Required<Theme>;
  align?: 'center' | 'split';
};

export const SceneFrame = ({children, durationInFrames, theme, align = 'center'}: SceneFrameProps) => {
  const {opacity, lift} = useSceneProgress(durationInFrames);

  return (
    <AbsoluteFill
      style={{
        ...sceneBase(theme),
        padding: 96,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 60,
          border: `2px solid ${theme.primaryColor}22`
        }}
      />
      <div
        style={{
          width: '100%',
          maxWidth: 1500,
          display: align === 'split' ? 'grid' : 'flex',
          gridTemplateColumns: '1fr 1fr',
          gap: 72,
          alignItems: 'center',
          justifyContent: 'center',
          opacity,
          transform: `translateY(${lift}px)`
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

export const Eyebrow = ({children, theme}: {children: React.ReactNode; theme: Required<Theme>}) => (
  <div
    style={{
      color: theme.primaryColor,
      fontSize: 34,
      fontWeight: 800,
      letterSpacing: 0,
      marginBottom: 24,
      textTransform: 'uppercase'
    }}
  >
    {children}
  </div>
);

export const BigTitle = ({children}: {children: React.ReactNode}) => (
  <h1
    style={{
      fontSize: 104,
      lineHeight: 1.02,
      margin: 0,
      fontWeight: 900,
      letterSpacing: 0
    }}
  >
    {children}
  </h1>
);

export const SupportingText = ({children, theme}: {children: React.ReactNode; theme: Required<Theme>}) => (
  <p
    style={{
      color: theme.mutedColor,
      fontSize: 42,
      lineHeight: 1.25,
      margin: '28px 0 0',
      maxWidth: 1040
    }}
  >
    {children}
  </p>
);

export const Panel = ({children, theme}: {children: React.ReactNode; theme: Required<Theme>}) => (
  <div
    style={{
      ...panel(theme),
      borderRadius: 8,
      padding: 46
    }}
  >
    {children}
  </div>
);

export const IconBubble = ({icon, theme}: {icon: string; theme: Required<Theme>}) => (
  <div
    style={{
      width: 190,
      height: 190,
      borderRadius: 95,
      backgroundColor: theme.primaryColor,
      color: theme.secondaryColor,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 88,
      fontWeight: 900,
      boxShadow: `0 24px 60px ${theme.primaryColor}55`
    }}
  >
    {icon}
  </div>
);
