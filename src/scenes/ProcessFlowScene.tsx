import {interpolate, useCurrentFrame} from 'remotion';
import type {ProcessFlowSceneData, SceneProps} from '../types';
import {Eyebrow, SceneFrame} from './layout';

export const ProcessFlowScene = ({
  title,
  steps,
  theme,
  durationInFrames
}: SceneProps<ProcessFlowSceneData['props']>) => {
  const frame = useCurrentFrame();

  return (
    <SceneFrame durationInFrames={durationInFrames} theme={theme}>
      <div style={{width: '100%'}}>
        <Eyebrow theme={theme}>Process flow</Eyebrow>
        <h2 style={{fontSize: 82, lineHeight: 1.05, margin: '0 0 64px', letterSpacing: 0}}>
          {title}
        </h2>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18}}>
          {steps.map((step, index) => {
            const progress = interpolate(frame, [index * 14, index * 14 + 18], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp'
            });

            return (
              <div key={step} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: progress}}>
                <div
                  style={{
                    width: 205,
                    minHeight: 190,
                    borderRadius: 8,
                    backgroundColor: theme.secondaryColor,
                    border: `3px solid ${theme.primaryColor}`,
                    padding: 22,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    fontSize: 34,
                    lineHeight: 1.12,
                    fontWeight: 800,
                    boxShadow: `0 20px 50px ${theme.primaryColor}22`
                  }}
                >
                  {step}
                </div>
                {index < steps.length - 1 ? (
                  <div style={{width: 42, color: theme.primaryColor, fontSize: 54, fontWeight: 900}}>→</div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};
