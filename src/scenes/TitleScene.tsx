import type {SceneProps, TitleSceneData} from '../types';
import {BigTitle, IconBubble, SceneFrame, SupportingText} from './layout';

export const TitleScene = ({
  title,
  subtitle,
  icon,
  theme,
  durationInFrames
}: SceneProps<TitleSceneData['props']>) => (
  <SceneFrame durationInFrames={durationInFrames} theme={theme} align="split">
    <div>
      <BigTitle>{title}</BigTitle>
      <SupportingText theme={theme}>{subtitle}</SupportingText>
    </div>
    <div style={{display: 'flex', justifyContent: 'center'}}>
      <IconBubble icon={icon} theme={theme} />
    </div>
  </SceneFrame>
);
