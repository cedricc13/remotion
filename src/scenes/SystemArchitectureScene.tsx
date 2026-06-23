import {CameraController} from '../motion/CameraController';
import {ConnectionNetwork} from '../motion/ConnectionNetwork';
import {FloatingIcons} from '../motion/FloatingIcons';
import type {SceneProps, SystemArchitectureSceneData} from '../types';
import {MotionSceneFrame, MotionTextBlock} from './motionLayout';

export const SystemArchitectureScene = ({
  title,
  subtitle,
  services,
  focusLabel,
  theme,
  durationInFrames
}: SceneProps<SystemArchitectureSceneData['props']>) => {
  const nodes = [
    {id: 'core', label: focusLabel, x: 590, y: 320, kind: 'primary' as const},
    {id: 'svc0', label: services[0] ?? 'Client app', x: 230, y: 160},
    {id: 'svc1', label: services[1] ?? 'Pricing', x: 940, y: 150},
    {id: 'svc2', label: services[2] ?? 'Routing', x: 250, y: 500},
    {id: 'svc3', label: services[3] ?? 'Payments', x: 950, y: 500}
  ];

  return (
    <MotionSceneFrame theme={theme} durationInFrames={durationInFrames}>
      <CameraController durationInFrames={durationInFrames} startScale={1.08} endScale={1.01} panX={18} panY={-18}>
        <div style={{position: 'absolute', left: 118, top: 122, zIndex: 3}}>
          <MotionTextBlock eyebrow="System architecture" title={title} subtitle={subtitle} theme={theme} maxWidth={680} />
        </div>
        <div style={{position: 'absolute', right: -10, top: 210}}>
          <ConnectionNetwork
            theme={theme}
            nodes={nodes}
            connections={[
              {from: 'svc0', to: 'core', label: 'request'},
              {from: 'svc1', to: 'core', label: 'price'},
              {from: 'svc2', to: 'core', label: 'route'},
              {from: 'core', to: 'svc3', label: 'settle'}
            ]}
          />
        </div>
        <div style={{position: 'absolute', left: 120, bottom: 32, opacity: 0.34, zIndex: 1}}>
          <FloatingIcons theme={theme} icons={['GPS', 'ETA', 'PAY', 'ID', 'API', 'MAP']} />
        </div>
      </CameraController>
    </MotionSceneFrame>
  );
};
