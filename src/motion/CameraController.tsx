import {interpolate, useCurrentFrame} from 'remotion';
import type React from 'react';

type Props = {
  children: React.ReactNode;
  durationInFrames: number;
  startScale?: number;
  endScale?: number;
  panX?: number;
  panY?: number;
};

export const CameraController = ({
  children,
  durationInFrames,
  startScale = 1.04,
  endScale = 1,
  panX = 0,
  panY = 0
}: Props) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [startScale, endScale], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
  const x = interpolate(frame, [0, durationInFrames], [panX, -panX], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
  const y = interpolate(frame, [0, durationInFrames], [panY, -panY], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
        transformOrigin: 'center center'
      }}
    >
      {children}
    </div>
  );
};
