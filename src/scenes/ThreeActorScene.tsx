import type {SceneProps, ThreeActorSceneData} from '../types';
import type {Theme} from '../types';
import {Eyebrow, SceneFrame} from './layout';

const Actor = ({name, theme, primary = false}: {name: string; theme: Required<Theme>; primary?: boolean}) => (
  <div
    style={{
      width: primary ? 310 : 270,
      height: primary ? 310 : 270,
      borderRadius: '50%',
      backgroundColor: primary ? theme.primaryColor : theme.secondaryColor,
      color: primary ? theme.secondaryColor : theme.textColor,
      border: `4px solid ${theme.primaryColor}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: 28,
      fontSize: primary ? 48 : 42,
      lineHeight: 1.05,
      fontWeight: 900,
      boxShadow: `0 22px 70px ${theme.primaryColor}33`
    }}
  >
    {name}
  </div>
);

export const ThreeActorScene = ({
  centerActor,
  leftActor,
  rightActor,
  connectionLabels,
  theme,
  durationInFrames
}: SceneProps<ThreeActorSceneData['props']>) => (
  <SceneFrame durationInFrames={durationInFrames} theme={theme}>
    <div style={{width: '100%'}}>
      <Eyebrow theme={theme}>Actors</Eyebrow>
      <div style={{position: 'relative', height: 610, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <Actor name={leftActor} theme={theme} />
        <Actor name={centerActor} theme={theme} primary />
        <Actor name={rightActor} theme={theme} />
        <div style={{position: 'absolute', left: 290, right: 890, top: 290, height: 5, backgroundColor: theme.primaryColor}} />
        <div style={{position: 'absolute', left: 890, right: 290, top: 290, height: 5, backgroundColor: theme.primaryColor}} />
        {connectionLabels.slice(0, 2).map((label, index) => (
          <div
            key={label}
            style={{
              position: 'absolute',
              left: index === 0 ? 330 : 1010,
              top: 210,
              width: 300,
              color: theme.primaryColor,
              fontSize: 34,
              fontWeight: 850,
              textAlign: 'center'
            }}
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  </SceneFrame>
);
