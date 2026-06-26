export interface Testimonial {
  id: number;
  name: string;
  role: string;
  org: string;
  quote: string;
  avatarChar: string;
  logoChar: string;
}

export const reviews: Testimonial[] = [
  {
    id: 0,
    name: 'Sarah Chen',
    role: 'VP of Infrastructure',
    org: 'NovaTech Systems',
    quote: 'By routing our backend workloads through the AugMenX decentralized neural core, our database execution latency fell from 180ms to just 12ms. That translated to an immediate 35% decrease in operational server overhead.',
    avatarChar: 'S',
    logoChar: 'N'
  },
  {
    id: 1,
    name: 'Marcus Vance',
    role: 'Director of Platform Security',
    org: 'Quantum Grid',
    quote: 'Our automated compliance audits used to require constant human check-loops across isolated APIs. Deploying AugMenX autonomous security agents resolved this, enforcing strict SOC2 boundaries with zero downtime.',
    avatarChar: 'M',
    logoChar: 'Q'
  },
  {
    id: 2,
    name: 'Elena Rostova',
    role: 'Chief Product Officer',
    org: 'Orion Dynamics',
    quote: 'Implementing the AugMenX workflow dashboard unified our CRM and ERP pipelines. Real-time decision execution speeds increased by 400%, letting our systems auto-scale without fragile scripts.',
    avatarChar: 'E',
    logoChar: 'O'
  }
];
export default reviews;
