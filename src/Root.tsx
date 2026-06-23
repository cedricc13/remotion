import {Composition} from 'remotion';
import type {Storyboard} from './types';
import {VideoRenderer} from './VideoRenderer';
import uber from './storyboards/uber.json';

const FPS = 30;
const WIDTH = 1920;
const HEIGHT = 1080;
const DEFAULT_SCENE_DURATION = 150;

const storyboards = [
  ['Uber', uber as Storyboard]
] as const satisfies readonly (readonly [string, Storyboard])[];

const getDuration = (storyboard: Storyboard) =>
  storyboard.scenes.reduce(
    (total, scene) => total + (scene.durationInFrames ?? DEFAULT_SCENE_DURATION),
    0
  );

export const RemotionRoot = () => (
  <>
    {storyboards.map(([id, storyboard]) => (
      <Composition
        key={id}
        id={id}
        component={VideoRenderer}
        durationInFrames={getDuration(storyboard)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{storyboard}}
      />
    ))}
  </>
);
