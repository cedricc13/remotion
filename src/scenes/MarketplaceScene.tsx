import {CameraController} from '../motion/CameraController';
import {ConnectionNetwork} from '../motion/ConnectionNetwork';
import {MetricCounter} from '../motion/MetricCounter';
import type {MarketplaceSceneData, SceneProps} from '../types';
import {MotionSceneFrame, MotionTextBlock} from './motionLayout';

export const MarketplaceScene = ({
  title,
  subtitle,
  demandLabel,
  supplyLabel,
  platformLabel,
  matchLabels,
  metricLabel,
  metricValue,
  metricSuffix,
  theme,
  durationInFrames
}: SceneProps<MarketplaceSceneData['props']>) => {
  const nodes = [
    {id: 'platform', label: platformLabel, x: 590, y: 320, kind: 'primary' as const},
    {id: 'd1', label: demandLabel, x: 190, y: 165, kind: 'demand' as const},
    {id: 'd2', label: 'Rider nearby', x: 160, y: 470, kind: 'demand' as const},
    {id: 's1', label: supplyLabel, x: 990, y: 160, kind: 'supply' as const},
    {id: 's2', label: 'Driver online', x: 1030, y: 470, kind: 'supply' as const}
  ];
  const connections = [
    {from: 'd1', to: 'platform', label: matchLabels[0]},
    {from: 's1', to: 'platform', label: matchLabels[1]},
    {from: 'd2', to: 'platform', label: matchLabels[2]},
    {from: 'platform', to: 's2', label: matchLabels[3]}
  ];

  return (
    <MotionSceneFrame theme={theme} durationInFrames={durationInFrames}>
      <CameraController durationInFrames={durationInFrames} panX={24} panY={-12}>
        <div style={{position: 'absolute', left: 118, top: 122}}>
          <MotionTextBlock eyebrow="Marketplace engine" title={title} subtitle={subtitle} theme={theme} maxWidth={620} />
        </div>
        <div style={{position: 'absolute', right: -10, top: 220}}>
          <ConnectionNetwork theme={theme} nodes={nodes} connections={connections} />
        </div>
        <div style={{position: 'absolute', left: 124, bottom: 118}}>
          <MetricCounter theme={theme} label={metricLabel} value={metricValue} suffix={metricSuffix} />
        </div>
      </CameraController>
    </MotionSceneFrame>
  );
};
