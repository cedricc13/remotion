import {CameraController} from '../motion/CameraController';
import {MiniMap} from '../motion/MiniMap';
import type {LocalProblemSceneData, SceneProps} from '../types';
import {MotionSceneFrame} from './motionLayout';

export const LocalProblemScene = ({
  message,
  subjectIcon,
  inactiveIcons,
  environmentLabel,
  theme,
  durationInFrames
}: SceneProps<LocalProblemSceneData['props']>) => (
  <MotionSceneFrame theme={theme} durationInFrames={durationInFrames}>
    <CameraController durationInFrames={durationInFrames} startScale={1.12} endScale={1.02} panX={18} panY={12}>
      <div style={{position: 'absolute', left: 120, top: 128, zIndex: 3}}>
        <div style={{color: theme.accentColor, fontSize: 26, fontWeight: 950, textTransform: 'uppercase'}}>
          {environmentLabel}
        </div>
        <h1 style={{margin: '18px 0 0', fontSize: 118, lineHeight: 0.93, letterSpacing: 0, maxWidth: 760}}>
          {message}
        </h1>
      </div>
      <div style={{position: 'absolute', right: 120, top: 260}}>
        <MiniMap theme={theme} subjectIcon={subjectIcon} inactiveIcons={inactiveIcons} />
      </div>
    </CameraController>
  </MotionSceneFrame>
);
