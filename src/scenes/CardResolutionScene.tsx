import {interpolate, useCurrentFrame} from 'remotion';
import {CameraController} from '../motion/CameraController';
import {CardStackAnimation} from '../motion/CardStackAnimation';
import type {CardResolutionSceneData, SceneProps} from '../types';
import {MotionSceneFrame} from './motionLayout';

export const CardResolutionScene = ({
  message,
  cards,
  finalMessage,
  brandLabel,
  theme,
  durationInFrames
}: SceneProps<CardResolutionSceneData['props']>) => {
  const frame = useCurrentFrame();
  const finalReveal = interpolate(frame, [82, 122], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <MotionSceneFrame theme={theme} durationInFrames={durationInFrames}>
      <CameraController durationInFrames={durationInFrames} startScale={1.02} endScale={1} panX={18} panY={-18}>
        <div style={{position: 'absolute', left: 118, top: 110, zIndex: 4}}>
          <h1 style={{margin: 0, fontSize: 108, lineHeight: 0.96, letterSpacing: 0, maxWidth: 760}}>
            {message}
          </h1>
        </div>
        <div style={{position: 'absolute', right: 320, top: 230}}>
          <CardStackAnimation theme={theme} cards={cards} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 500,
            bottom: 124,
            width: 920,
            padding: '42px 54px',
            borderRadius: 8,
            backgroundColor: theme.primaryColor,
            color: theme.secondaryColor,
            opacity: finalReveal,
            transform: `translateY(${(1 - finalReveal) * 40}px) scale(${0.94 + finalReveal * 0.06})`,
            boxShadow: `0 34px 140px ${theme.primaryColor}44`
          }}
        >
          <div style={{fontSize: 30, fontWeight: 950, color: theme.accentColor, textTransform: 'uppercase'}}>
            {brandLabel}
          </div>
          <div style={{fontSize: 64, lineHeight: 1, fontWeight: 950, marginTop: 12}}>
            {finalMessage}
          </div>
        </div>
      </CameraController>
    </MotionSceneFrame>
  );
};
