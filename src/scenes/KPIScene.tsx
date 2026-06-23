import type {KPISceneData, SceneProps} from '../types';
import {Eyebrow, SceneFrame, SupportingText} from './layout';

export const KPIScene = ({
  label,
  value,
  description,
  theme,
  durationInFrames
}: SceneProps<KPISceneData['props']>) => (
  <SceneFrame durationInFrames={durationInFrames} theme={theme}>
    <div style={{textAlign: 'center'}}>
      <Eyebrow theme={theme}>{label}</Eyebrow>
      <div
        style={{
          fontSize: 190,
          lineHeight: 0.95,
          fontWeight: 950,
          letterSpacing: 0,
          color: theme.primaryColor
        }}
      >
        {value}
      </div>
      <SupportingText theme={theme}>{description}</SupportingText>
    </div>
  </SceneFrame>
);
