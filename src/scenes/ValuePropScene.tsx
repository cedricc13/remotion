import {interpolate, useCurrentFrame} from 'remotion';
import type {SceneProps, ValuePropSceneData} from '../types';
import {Eyebrow, SceneFrame} from './layout';

export const ValuePropScene = ({
  title,
  items,
  theme,
  durationInFrames
}: SceneProps<ValuePropSceneData['props']>) => {
  const frame = useCurrentFrame();

  return (
    <SceneFrame durationInFrames={durationInFrames} theme={theme}>
      <div style={{width: '100%'}}>
        <Eyebrow theme={theme}>Value</Eyebrow>
        <h2 style={{fontSize: 82, lineHeight: 1.04, margin: '0 0 54px', letterSpacing: 0}}>{title}</h2>
        <div style={{display: 'grid', gridTemplateColumns: `repeat(${Math.min(items.length, 3)}, 1fr)`, gap: 28}}>
          {items.map((item, index) => {
            const opacity = interpolate(frame, [index * 12, index * 12 + 18], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp'
            });
            return (
              <div
                key={item}
                style={{
                  minHeight: 190,
                  borderRadius: 8,
                  backgroundColor: theme.secondaryColor,
                  border: `3px solid ${theme.primaryColor}`,
                  padding: 34,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  fontSize: 44,
                  lineHeight: 1.1,
                  fontWeight: 850,
                  opacity,
                  color: theme.textColor
                }}
              >
                {item}
              </div>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};
