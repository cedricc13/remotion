import {CameraController} from '../motion/CameraController';
import {RouteAnimation} from '../motion/RouteAnimation';
import type {LiveRouteSceneData, SceneProps} from '../types';
import {MotionSceneFrame} from './motionLayout';

export const LiveRouteScene = ({
  message,
  startLabel,
  endLabel,
  vehicleLabel,
  checkpoints,
  theme,
  durationInFrames
}: SceneProps<LiveRouteSceneData['props']>) => (
  <MotionSceneFrame theme={theme} durationInFrames={durationInFrames}>
    <CameraController durationInFrames={durationInFrames} startScale={1.05} endScale={1.13} panX={-42} panY={24}>
      <div style={{position: 'absolute', left: 118, top: 100, zIndex: 3}}>
        <h1 style={{margin: 0, fontSize: 106, lineHeight: 0.96, letterSpacing: 0}}>
          {message}
        </h1>
      </div>
      <div style={{position: 'absolute', left: 330, top: 300}}>
        <RouteAnimation
          theme={theme}
          startLabel={startLabel}
          endLabel={endLabel}
          vehicleLabel={vehicleLabel}
          checkpoints={checkpoints}
        />
      </div>
    </CameraController>
  </MotionSceneFrame>
);
