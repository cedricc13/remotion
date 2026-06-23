import {interpolate, useCurrentFrame} from 'remotion';
import type {MapRouteSceneData, SceneProps} from '../types';
import {Eyebrow, SceneFrame} from './layout';

export const MapRouteScene = ({
  startLabel,
  endLabel,
  routeLabel,
  theme,
  durationInFrames
}: SceneProps<MapRouteSceneData['props']>) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [20, durationInFrames - 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <SceneFrame durationInFrames={durationInFrames} theme={theme}>
      <div style={{width: '100%'}}>
        <Eyebrow theme={theme}>Route</Eyebrow>
        <div style={{height: 560, position: 'relative', border: `3px solid ${theme.primaryColor}`, borderRadius: 8, backgroundColor: theme.secondaryColor, overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${theme.primaryColor}18 2px, transparent 2px), linear-gradient(90deg, ${theme.primaryColor}18 2px, transparent 2px)`, backgroundSize: '120px 120px'}} />
          <div style={{position: 'absolute', left: 180, top: 260, width: 1180, height: 8, backgroundColor: `${theme.primaryColor}33`}} />
          <div style={{position: 'absolute', left: 180, top: 260, width: 1180 * progress, height: 8, backgroundColor: theme.primaryColor}} />
          <div style={{position: 'absolute', left: 135 + 1180 * progress, top: 217, width: 94, height: 94, borderRadius: 47, backgroundColor: theme.accentColor, border: `6px solid ${theme.backgroundColor}`}} />
          {[
            {label: startLabel, left: 150},
            {label: endLabel, left: 1300}
          ].map(({label, left}) => (
            <div key={label} style={{position: 'absolute', left, top: 325, fontSize: 38, fontWeight: 850, color: theme.textColor}}>
              {label}
            </div>
          ))}
          <div style={{position: 'absolute', left: 540, top: 150, fontSize: 58, fontWeight: 900, color: theme.primaryColor}}>
            {routeLabel}
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};
