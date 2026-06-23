import {CameraController} from '../motion/CameraController';
import {FlowArrows} from '../motion/FlowArrows';
import {MetricCounter} from '../motion/MetricCounter';
import type {EconomicLoopSceneData, SceneProps} from '../types';
import {GlassPanel, MotionSceneFrame, MotionTextBlock} from './motionLayout';

export const EconomicLoopScene = ({
  title,
  subtitle,
  actors,
  flows,
  metricLabel,
  metricValue,
  metricSuffix,
  theme,
  durationInFrames
}: SceneProps<EconomicLoopSceneData['props']>) => (
  <MotionSceneFrame theme={theme} durationInFrames={durationInFrames}>
    <CameraController durationInFrames={durationInFrames} startScale={1.03} endScale={1.06} panX={-22} panY={-10}>
      <div style={{position: 'absolute', left: 118, top: 118}}>
        <MotionTextBlock eyebrow="Economic loop" title={title} subtitle={subtitle} theme={theme} maxWidth={780} />
      </div>
      <div style={{position: 'absolute', right: 130, top: 180, width: 760, height: 560}}>
        {actors.slice(0, 3).map((actor, index) => {
          const positions = [
            [285, 20],
            [35, 350],
            [540, 350]
          ];
          const [left, top] = positions[index];
          return (
            <div
              key={actor}
              style={{
                position: 'absolute',
                left,
                top,
                width: 190,
                height: 150,
                borderRadius: 8,
                backgroundColor: index === 0 ? theme.primaryColor : theme.surfaceColor,
                color: index === 0 ? theme.secondaryColor : theme.textColor,
                border: `3px solid ${theme.primaryColor}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: 20,
                fontSize: 28,
                lineHeight: 1.05,
                fontWeight: 950,
                boxShadow: `0 24px 80px ${theme.primaryColor}32`
              }}
            >
              {actor}
            </div>
          );
        })}
        <svg width={760} height={560} style={{position: 'absolute', inset: 0}}>
          <path d="M 380 170 C 170 220, 115 300, 130 350" fill="none" stroke={theme.accentColor} strokeWidth={7} strokeLinecap="round" strokeDasharray="16 18" />
          <path d="M 220 420 C 360 535, 510 530, 585 420" fill="none" stroke={theme.primaryColor} strokeWidth={7} strokeLinecap="round" strokeDasharray="16 18" />
          <path d="M 625 350 C 650 250, 560 205, 475 170" fill="none" stroke={theme.accentColor} strokeWidth={7} strokeLinecap="round" strokeDasharray="16 18" />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 132, bottom: 140}}>
        <GlassPanel theme={theme}>
          <div style={{padding: 34}}>
            <FlowArrows theme={theme} labels={flows} width={820} />
          </div>
        </GlassPanel>
      </div>
      <div style={{position: 'absolute', right: 180, bottom: 108}}>
        <MetricCounter theme={theme} label={metricLabel} value={metricValue} suffix={metricSuffix} />
      </div>
    </CameraController>
  </MotionSceneFrame>
);
