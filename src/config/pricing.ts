export interface PlanConfig {
  id: string;
  name: string;
  baseRateMonthly: number;
  badge?: string;
  features: {
    agents: string;
    workflows: string;
    apis: string;
    storage: string;
    team: string;
    security: string;
    analytics: string;
    support: string;
  };
}

export interface CurrencyConfig {
  code: string;
  symbol: string;
  multiplier: number;
  tariffCoefficient: number;
}

export const plans: PlanConfig[] = [
  {
    id: 'starter',
    name: 'Starter',
    baseRateMonthly: 49,
    features: {
      agents: '5 Active AI Agents',
      workflows: '10,000 Workflows / mo',
      apis: '100,000 API Requests / mo',
      storage: '10 GB Cloud Storage',
      team: 'Up to 3 Team Members',
      security: 'Basic TLS Security',
      analytics: 'Standard Performance Analytics',
      support: 'Standard Email Support'
    }
  },
  {
    id: 'growth',
    name: 'Growth',
    baseRateMonthly: 129,
    badge: 'MOST POPULAR',
    features: {
      agents: '20 Active AI Agents',
      workflows: '50,000 Workflows / mo',
      apis: '500,000 API Requests / mo',
      storage: '50 GB Cloud Storage',
      team: 'Up to 10 Team Members',
      security: 'Advanced Audit Monitoring',
      analytics: 'Detailed Workflow Telemetry',
      support: 'Priority Email & Chat Support'
    }
  },
  {
    id: 'business',
    name: 'Business',
    baseRateMonthly: 299,
    features: {
      agents: '100 Active AI Agents',
      workflows: '250,000 Workflows / mo',
      apis: '2,000,000 API Requests / mo',
      storage: '250 GB Cloud Storage',
      team: 'Unlimited Team Members',
      security: 'Full SOC2 Compliance Guard',
      analytics: 'Real-Time Predictive Models',
      support: '24/7 Priority Hotline Support'
    }
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    baseRateMonthly: 899,
    features: {
      agents: 'Unlimited AI Agents',
      workflows: 'Unlimited Workflows',
      apis: 'Unlimited API Requests',
      storage: '1 TB Dedicated Storage',
      team: 'Unlimited Team Members',
      security: 'Custom Compliance & Vaults',
      analytics: 'Custom LLM Performance Models',
      support: 'Dedicated TAM + SLA Support'
    }
  }
];

export const currencies: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', multiplier: 1.0, tariffCoefficient: 1.0 },
  { code: 'INR', symbol: '₹', multiplier: 80.0, tariffCoefficient: 0.85 },
  { code: 'EUR', symbol: '€', multiplier: 0.92, tariffCoefficient: 0.95 }
];

export const ANNUAL_DISCOUNT = 0.8;
