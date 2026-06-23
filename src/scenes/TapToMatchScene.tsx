import {CameraController} from '../motion/CameraController';
import {MatchSelector} from '../motion/MatchSelector';
import {TapPulse} from '../motion/TapPulse';
import type {SceneProps, TapToMatchSceneData} from '../types';
import {MotionSceneFrame} from './motionLayout';

export const TapToMatchScene = ({
  message,
  deviceLabel,
  tapLabel,
  optionIcons,
  selectedLabel,
  theme,
  durationInFrames
}: SceneProps<TapToMatchSceneData['props']>) => (
  <MotionSceneFrame theme={theme} durationInFrames={durationInFrames}>
    <CameraController durationInFrames={durationInFrames} startScale={1.02} endScale={1.08} panX={-26} panY={8}>
      <div style={{position: 'absolute', left: 120, top: 128, zIndex: 4}}>
        <h1 style={{margin: 0, fontSize: 104, lineHeight: 0.96, letterSpacing: 0, maxWidth: 780}}>
          {message}
        </h1>
      </div>
      <div style={{position: 'absolute', left: 210, bottom: 126}}>
        <TapPulse theme={theme} label={tapLabel || deviceLabel} />
      </div>
      <div style={{position: 'absolute', right: 180, top: 258}}>
        <MatchSelector theme={theme} optionIcons={optionIcons} selectedLabel={selectedLabel} />
      </div>
    </CameraController>
  </MotionSceneFrame>
);
