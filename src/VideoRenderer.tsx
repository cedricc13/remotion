import {AbsoluteFill, Sequence} from 'remotion';
import {sceneRegistry} from './sceneRegistry';
import {resolveTheme} from './theme';
import type {Storyboard, StoryboardScene} from './types';
import type React from 'react';

const DEFAULT_SCENE_DURATION = 150;

type Props = {
  storyboard: Storyboard;
};

const renderScene = (scene: StoryboardScene, durationInFrames: number, theme: ReturnType<typeof resolveTheme>) => {
  const SceneComponent = sceneRegistry[scene.type] as React.ComponentType<Record<string, unknown>>;

  if (!SceneComponent) {
    throw new Error(`Unknown scene type: ${scene.type}`);
  }

  return (
    <SceneComponent {...scene.props} theme={theme} durationInFrames={durationInFrames} />
  );
};

export const VideoRenderer = ({storyboard}: Props) => {
  const theme = resolveTheme(storyboard.theme);
  let cursor = 0;

  return (
    <AbsoluteFill style={{backgroundColor: theme.backgroundColor, fontFamily: theme.fontFamily}}>
      {storyboard.scenes.map((scene, index) => {
        const durationInFrames = scene.durationInFrames ?? DEFAULT_SCENE_DURATION;
        const from = cursor;
        cursor += durationInFrames;

        return (
          <Sequence
            key={`${scene.type}-${index}`}
            from={from}
            durationInFrames={durationInFrames}
          >
            {renderScene(scene, durationInFrames, theme)}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
