export interface FeatureItem {
  id: number;
  title: string;
  shortDesc: string;
  longDesc: string;
  iconName: string;
  badge: string;
  gridSpan: string;
}

export const features: FeatureItem[] = [
  {
    id: 0,
    title: 'AI Workflow Automation',
    shortDesc: 'Coordinate neural processes across legacy nodes.',
    longDesc: 'AugMenX deploys localized neural models to handle contextual decisions across multi-app pipelines, reducing human touch-points to zero.',
    iconName: 'arrow-path',
    badge: 'FLAGSHIP ENGINE',
    gridSpan: 'lg:col-span-8 md:col-span-2'
  },
  {
    id: 1,
    title: 'Autonomous AI Agents',
    shortDesc: 'Self-correcting agent clusters communicating in real time.',
    longDesc: 'Multi-agent environments execute continuous logic validation, automatically correcting task errors by negotiating parameters over a private mesh.',
    iconName: 'cog-8-tooth',
    badge: 'AUTONOMOUS',
    gridSpan: 'lg:col-span-4 md:col-span-2'
  },
  {
    id: 2,
    title: 'Enterprise Data Pipelines',
    shortDesc: 'Liquified flow lanes syncing transactional records.',
    longDesc: 'Stream and parse millions of records per second with zero locking. Data maps directly into tensor representations for real-time analytics.',
    iconName: 'cube-16-solid',
    badge: 'DATA SCALE',
    gridSpan: 'lg:col-span-4 md:col-span-2'
  },
  {
    id: 3,
    title: 'Predictive Analytics',
    shortDesc: 'Forecast system workloads and database scale limits.',
    longDesc: 'Continuous training loops forecast demand cycles, infrastructure scale requirements, and database locking limits up to 72 hours in advance.',
    iconName: 'arrow-trending-up',
    badge: 'INTELLIGENCE',
    gridSpan: 'lg:col-span-4 md:col-span-2'
  },
  {
    id: 4,
    title: 'API Orchestration',
    shortDesc: 'Consolidate multiple endpoints into single streams.',
    longDesc: 'Generate secure, auto-documenting gateway streams that orchestrate data fetch-cycles across REST, GraphQL, and gRPC endpoints.',
    iconName: 'link-solid',
    badge: 'INTEGRATIONS',
    gridSpan: 'lg:col-span-4 md:col-span-2'
  },
  {
    id: 5,
    title: 'Security & Compliance',
    shortDesc: 'Autonomous monitoring detecting threat profiles.',
    longDesc: 'Continuous scanning algorithms map API execution patterns to flag anomalies, enforce SOC2 controls, and block data leakage instantly.',
    iconName: 'chevron-up-solid',
    badge: 'COMPLIANCE',
    gridSpan: 'lg:col-span-4 md:col-span-2'
  },
  {
    id: 6,
    title: 'Infrastructure Telemetry',
    shortDesc: 'Real-time dashboard charting cluster states.',
    longDesc: 'Monitor hardware execution pools, database latencies, and network packet speeds across global cloud regions with microsecond resolution.',
    iconName: 'chart-pie',
    badge: 'TELEMETRY',
    gridSpan: 'lg:col-span-8 md:col-span-2'
  },
  {
    id: 7,
    title: 'Intelligent Team Workspace',
    shortDesc: 'Collaborative canvases sharing active neural context.',
    longDesc: 'Enable engineering teams to review workflow diagrams, manage agent capabilities, and deploy pipeline configurations on a synchronized shared canvas.',
    iconName: 'search',
    badge: 'COLLABORATIVE',
    gridSpan: 'lg:col-span-12 md:col-span-4'
  }
];
export default features;
