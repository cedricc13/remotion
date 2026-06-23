import type {BeforeAfterSceneData, SceneProps} from '../types';
import {Eyebrow, Panel, SceneFrame, SupportingText} from './layout';

export const BeforeAfterScene = ({
  beforeTitle,
  beforeDescription,
  afterTitle,
  afterDescription,
  theme,
  durationInFrames
}: SceneProps<BeforeAfterSceneData['props']>) => (
  <SceneFrame durationInFrames={durationInFrames} theme={theme}>
    <div style={{width: '100%'}}>
      <Eyebrow theme={theme}>Before and after</Eyebrow>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44}}>
        <Panel theme={theme}>
          <h2 style={{fontSize: 72, lineHeight: 1.05, margin: 0, letterSpacing: 0}}>{beforeTitle}</h2>
          <SupportingText theme={theme}>{beforeDescription}</SupportingText>
        </Panel>
        <Panel theme={theme}>
          <h2 style={{fontSize: 72, lineHeight: 1.05, margin: 0, color: theme.primaryColor, letterSpacing: 0}}>{afterTitle}</h2>
          <SupportingText theme={theme}>{afterDescription}</SupportingText>
        </Panel>
      </div>
    </div>
  </SceneFrame>
);
