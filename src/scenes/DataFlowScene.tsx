import {CameraController} from '../motion/CameraController';
import {CardStackAnimation} from '../motion/CardStackAnimation';
import {FlowArrows} from '../motion/FlowArrows';
import {MetricCounter} from '../motion/MetricCounter';
import type {DataFlowSceneData, SceneProps} from '../types';
import {GlassPanel, MotionSceneFrame, MotionTextBlock} from './motionLayout';

export const DataFlowScene = ({
  title,
  subtitle,
  sourceLabel,
  processorLabel,
  destinationLabel,
  packets,
  metricLabel,
  metricValue,
  theme,
  durationInFrames
}: SceneProps<DataFlowSceneData['props']>) => (
  <MotionSceneFrame theme={theme} durationInFrames={durationInFrames}>
    <CameraController durationInFrames={durationInFrames} panX={20} panY={18}>
      <div style={{position: 'absolute', left: 118, top: 118}}>
        <MotionTextBlock eyebrow="Data flow" title={title} subtitle={subtitle} theme={theme} />
      </div>
      <div style={{position: 'absolute', right: 120, top: 138}}>
        <CardStackAnimation theme={theme} cards={[sourceLabel, processorLabel, destinationLabel]} />
      </div>
      <div style={{position: 'absolute', left: 132, bottom: 178}}>
        <GlassPanel theme={theme}>
          <div style={{padding: 34}}>
            <FlowArrows theme={theme} labels={packets} />
          </div>
        </GlassPanel>
      </div>
      <div style={{position: 'absolute', right: 170, bottom: 128}}>
        <MetricCounter theme={theme} label={metricLabel} value={metricValue} suffix="ms" />
      </div>
    </CameraController>
  </MotionSceneFrame>
);
