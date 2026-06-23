import type {ClosingSceneData, SceneProps} from '../types';
import {BigTitle, Eyebrow, Panel, SceneFrame, SupportingText} from './layout';

export const ClosingScene = ({
  summary,
  takeaway,
  CTA,
  theme,
  durationInFrames
}: SceneProps<ClosingSceneData['props']>) => (
  <SceneFrame durationInFrames={durationInFrames} theme={theme}>
    <div style={{width: '100%', textAlign: 'center'}}>
      <Eyebrow theme={theme}>Summary</Eyebrow>
      <BigTitle>{summary}</BigTitle>
      <SupportingText theme={theme}>{takeaway}</SupportingText>
      <div style={{marginTop: 48}}>
        <Panel theme={theme}>
          <div style={{fontSize: 46, fontWeight: 900, color: theme.primaryColor}}>{CTA}</div>
        </Panel>
      </div>
    </div>
  </SceneFrame>
);
