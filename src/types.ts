export type Theme = {
  primaryColor: string;
  secondaryColor: string;
  accentColor?: string;
  backgroundColor?: string;
  textColor?: string;
  mutedColor?: string;
  gradientFrom?: string;
  gradientTo?: string;
  surfaceColor?: string;
  gridColor?: string;
  fontFamily?: string;
  mode?: 'dark' | 'light';
};

export type BaseScene<TType extends string, TProps> = {
  type: TType;
  durationInFrames?: number;
  props: TProps;
};

export type TitleSceneData = BaseScene<'title', {
  title: string;
  subtitle: string;
  icon: string;
}>;

export type ProblemSceneData = BaseScene<'problem', {
  title: string;
  description: string;
  icon: string;
  highlightText: string;
}>;

export type ProcessFlowSceneData = BaseScene<'process', {
  title: string;
  steps: string[];
}>;

export type ThreeActorSceneData = BaseScene<'actors', {
  centerActor: string;
  leftActor: string;
  rightActor: string;
  connectionLabels: string[];
}>;

export type MapRouteSceneData = BaseScene<'map', {
  startLabel: string;
  endLabel: string;
  routeLabel: string;
}>;

export type BeforeAfterSceneData = BaseScene<'comparison', {
  beforeTitle: string;
  beforeDescription: string;
  afterTitle: string;
  afterDescription: string;
}>;

export type ValuePropSceneData = BaseScene<'value', {
  title: string;
  items: string[];
}>;

export type KPISceneData = BaseScene<'kpi', {
  label: string;
  value: string;
  description: string;
}>;

export type LoopSceneData = BaseScene<'loop', {
  title: string;
  nodes: string[];
  arrows: string[];
}>;

export type ClosingSceneData = BaseScene<'closing', {
  summary: string;
  takeaway: string;
  CTA: string;
}>;

export type MarketplaceSceneData = BaseScene<'marketplace', {
  title: string;
  subtitle: string;
  demandLabel: string;
  supplyLabel: string;
  platformLabel: string;
  matchLabels: string[];
  metricLabel: string;
  metricValue: number;
  metricSuffix: string;
}>;

export type RouteJourneySceneData = BaseScene<'routeJourney', {
  title: string;
  subtitle: string;
  startLabel: string;
  endLabel: string;
  vehicleLabel: string;
  checkpoints: string[];
}>;

export type DataFlowSceneData = BaseScene<'dataFlow', {
  title: string;
  subtitle: string;
  sourceLabel: string;
  processorLabel: string;
  destinationLabel: string;
  packets: string[];
  metricLabel: string;
  metricValue: number;
}>;

export type SystemArchitectureSceneData = BaseScene<'systemArchitecture', {
  title: string;
  subtitle: string;
  services: string[];
  focusLabel: string;
}>;

export type EconomicLoopSceneData = BaseScene<'economicLoop', {
  title: string;
  subtitle: string;
  actors: string[];
  flows: string[];
  metricLabel: string;
  metricValue: number;
  metricSuffix: string;
}>;

export type LocalProblemSceneData = BaseScene<'localProblem', {
  message: string;
  subjectIcon: string;
  inactiveIcons: string[];
  environmentLabel: string;
}>;

export type TapToMatchSceneData = BaseScene<'tapToMatch', {
  message: string;
  deviceLabel: string;
  tapLabel: string;
  optionIcons: string[];
  selectedLabel: string;
}>;

export type LiveRouteSceneData = BaseScene<'liveRoute', {
  message: string;
  startLabel: string;
  endLabel: string;
  vehicleLabel: string;
  checkpoints: string[];
}>;

export type CardResolutionSceneData = BaseScene<'cardResolution', {
  message: string;
  cards: string[];
  finalMessage: string;
  brandLabel: string;
}>;

export type StoryboardScene =
  | TitleSceneData
  | ProblemSceneData
  | ProcessFlowSceneData
  | ThreeActorSceneData
  | MapRouteSceneData
  | BeforeAfterSceneData
  | ValuePropSceneData
  | KPISceneData
  | LoopSceneData
  | ClosingSceneData
  | MarketplaceSceneData
  | RouteJourneySceneData
  | DataFlowSceneData
  | SystemArchitectureSceneData
  | EconomicLoopSceneData
  | LocalProblemSceneData
  | TapToMatchSceneData
  | LiveRouteSceneData
  | CardResolutionSceneData;

export type Storyboard = {
  title: string;
  theme: Theme;
  scenes: StoryboardScene[];
};

export type SceneProps<TProps> = TProps & {
  theme: Required<Theme>;
  durationInFrames: number;
};
