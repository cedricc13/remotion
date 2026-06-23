import {CameraController} from '../motion/CameraController';
import {RouteAnimation} from '../motion/RouteAnimation';
import {TimelineAnimator} from '../motion/TimelineAnimator';
import type {RouteJourneySceneData, SceneProps} from '../types';
import {MotionSceneFrame, MotionTextBlock} from './motionLayout';

export const RouteJourneyScene = ({
  title,
  subtitle,
  startLabel,
  endLabel,
  vehicleLabel,
  checkpoints,
  theme,
  durationInFrames
}: SceneProps<RouteJourneySceneData['props']>) => (
  <MotionSceneFrame theme={theme} durationInFrames={durationInFrames}>
    <CameraController durationInFrames={durationInFrames} startScale={1.02} endScale={1.08} panX={-16} panY={20}>
      <div style={{position: 'absolute', left: 118, top: 104}}>
        <MotionTextBlock eyebrow="Live route" title={title} subtitle={subtitle} theme={theme} maxWidth={780} />
      </div>
      <div style={{position: 'absolute', right: 80, top: 310}}>
        <RouteAnimation
          theme={theme}
          startLabel={startLabel}
          endLabel={endLabel}
          vehicleLabel={vehicleLabel}
          checkpoints={checkpoints.slice(0, 3)}
        />
      </div>
      <div style={{position: 'absolute', left: 210, bottom: 98}}>
        <TimelineAnimator theme={theme} events={['Request', 'Match', 'Pickup', 'Arrive']} />
      </div>
    </CameraController>
  </MotionSceneFrame>
);
