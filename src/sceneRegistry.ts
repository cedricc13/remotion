import {BeforeAfterScene} from './scenes/BeforeAfterScene';
import {CardResolutionScene} from './scenes/CardResolutionScene';
import {ClosingScene} from './scenes/ClosingScene';
import {DataFlowScene} from './scenes/DataFlowScene';
import {EconomicLoopScene} from './scenes/EconomicLoopScene';
import {KPIScene} from './scenes/KPIScene';
import {LiveRouteScene} from './scenes/LiveRouteScene';
import {LocalProblemScene} from './scenes/LocalProblemScene';
import {LoopScene} from './scenes/LoopScene';
import {MapRouteScene} from './scenes/MapRouteScene';
import {MarketplaceScene} from './scenes/MarketplaceScene';
import {ProblemScene} from './scenes/ProblemScene';
import {ProcessFlowScene} from './scenes/ProcessFlowScene';
import {RouteJourneyScene} from './scenes/RouteJourneyScene';
import {SystemArchitectureScene} from './scenes/SystemArchitectureScene';
import {TapToMatchScene} from './scenes/TapToMatchScene';
import {ThreeActorScene} from './scenes/ThreeActorScene';
import {TitleScene} from './scenes/TitleScene';
import {ValuePropScene} from './scenes/ValuePropScene';
import type {SceneProps, StoryboardScene} from './types';
import type React from 'react';

type Registry = {
  [Scene in StoryboardScene as Scene['type']]: React.ComponentType<
    SceneProps<Scene['props']>
  >;
};

export const sceneRegistry: Registry = {
  title: TitleScene,
  problem: ProblemScene,
  process: ProcessFlowScene,
  actors: ThreeActorScene,
  map: MapRouteScene,
  comparison: BeforeAfterScene,
  value: ValuePropScene,
  kpi: KPIScene,
  loop: LoopScene,
  closing: ClosingScene,
  marketplace: MarketplaceScene,
  routeJourney: RouteJourneyScene,
  dataFlow: DataFlowScene,
  systemArchitecture: SystemArchitectureScene,
  economicLoop: EconomicLoopScene,
  localProblem: LocalProblemScene,
  tapToMatch: TapToMatchScene,
  liveRoute: LiveRouteScene,
  cardResolution: CardResolutionScene
};
