import type {ProblemSceneData, SceneProps} from '../types';
import {BigTitle, Eyebrow, IconBubble, Panel, SceneFrame, SupportingText} from './layout';

export const ProblemScene = ({
  title,
  description,
  icon,
  highlightText,
  theme,
  durationInFrames
}: SceneProps<ProblemSceneData['props']>) => (
  <SceneFrame durationInFrames={durationInFrames} theme={theme} align="split">
    <div>
      <Eyebrow theme={theme}>The problem</Eyebrow>
      <BigTitle>{title}</BigTitle>
      <SupportingText theme={theme}>{description}</SupportingText>
    </div>
    <Panel theme={theme}>
      <IconBubble icon={icon} theme={theme} />
      <div
        style={{
          color: theme.textColor,
          fontSize: 54,
          lineHeight: 1.12,
          fontWeight: 850,
          marginTop: 36
        }}
      >
        {highlightText}
      </div>
    </Panel>
  </SceneFrame>
);
