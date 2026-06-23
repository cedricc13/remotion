import type {LoopSceneData, SceneProps} from '../types';
import {Eyebrow, SceneFrame} from './layout';

export const LoopScene = ({
  title,
  nodes,
  arrows,
  theme,
  durationInFrames
}: SceneProps<LoopSceneData['props']>) => {
  const centerX = 740;
  const centerY = 330;
  const radius = 250;

  return (
    <SceneFrame durationInFrames={durationInFrames} theme={theme}>
      <div style={{width: '100%'}}>
        <Eyebrow theme={theme}>System loop</Eyebrow>
        <h2 style={{fontSize: 76, margin: '0 0 28px', letterSpacing: 0}}>{title}</h2>
        <div style={{position: 'relative', height: 620}}>
          <div style={{position: 'absolute', left: centerX - radius, top: centerY - radius, width: radius * 2, height: radius * 2, borderRadius: '50%', border: `8px dashed ${theme.primaryColor}`}} />
          {nodes.map((node, index) => {
            const angle = (Math.PI * 2 * index) / nodes.length - Math.PI / 2;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            return (
              <div
                key={node}
                style={{
                  position: 'absolute',
                  left: x - 135,
                  top: y - 70,
                  width: 270,
                  minHeight: 140,
                  borderRadius: 8,
                  backgroundColor: theme.secondaryColor,
                  border: `3px solid ${theme.primaryColor}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: 18,
                  fontSize: 35,
                  lineHeight: 1.05,
                  fontWeight: 850
                }}
              >
                {node}
              </div>
            );
          })}
          {arrows.map((arrow, index) => (
            <div key={`${arrow}-${index}`} style={{position: 'absolute', left: 1040, top: 180 + index * 92, color: theme.primaryColor, fontSize: 34, fontWeight: 800}}>
              → {arrow}
            </div>
          ))}
        </div>
      </div>
    </SceneFrame>
  );
};
