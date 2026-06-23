import {interpolate, useCurrentFrame} from 'remotion';
import type {Theme} from '../types';

export const useSceneProgress = (durationInFrames: number) => {
  const frame = useCurrentFrame();
  const entrance = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
  const exit = interpolate(frame, [durationInFrames - 20, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return {
    frame,
    entrance,
    opacity: Math.min(entrance, exit),
    lift: interpolate(entrance, [0, 1], [28, 0])
  };
};

export const sceneBase = (theme: Required<Theme>) => ({
  background: `linear-gradient(135deg, ${theme.backgroundColor} 0%, ${theme.secondaryColor} 100%)`,
  color: theme.textColor,
  fontFamily: theme.fontFamily
});

export const panel = (theme: Required<Theme>) => ({
  backgroundColor: theme.mode === 'dark' ? 'rgba(15, 23, 42, 0.72)' : 'rgba(255, 255, 255, 0.82)',
  border: `3px solid ${theme.primaryColor}`,
  boxShadow: `0 24px 80px ${theme.primaryColor}22`
});
