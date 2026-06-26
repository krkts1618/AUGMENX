import React, { useEffect, useRef, useState } from 'react';

interface Milestone {
  id: number;
  title: string;
  desc: string;
  step: string;
}

const milestones: Milestone[] = [
  {
    id: 0,
    title: 'Connect Data Sources',
    desc: 'Establish encrypted pipeline integrations across database nodes, SaaS gateways, and server arrays.',
    step: 'PHASE_01'
  },
  {
    id: 1,
    title: 'Analyze Enterprise Information',
    desc: 'Map structural flows, evaluate query behaviors, and compile records into contextual tensor formats.',
    step: 'PHASE_02'
  },
  {
    id: 2,
    title: 'Train Intelligent Agents',
    desc: 'Deploy custom neural networks specialized in decision logic validation and parameter synthesis.',
    step: 'PHASE_03'
  },
  {
    id: 3,
    title: 'Deploy Autonomous Workflows',
    desc: 'Assemble decentralized action pathways reacting instantly to operational signals without human lag.',
    step: 'PHASE_04'
  },
  {
    id: 4,
    title: 'Monitor Live Operations',
    desc: 'Supervise runtime workloads, query latencies, and security scanning sweeps in a unified telemetry view.',
    step: 'PHASE_05'
  },
  {
    id: 5,
    title: 'Generate Predictive Insights',
    desc: 'Evaluate demand curves, forecast workload limits, and flag database lock hazards before they happen.',
    step: 'PHASE_06'
  },
  {
    id: 6,
    title: 'Continuously Optimize Performance',
    desc: 'Feed runtime anomalies and processing outcomes back into the agent training loop for automated logic tuning.',
    step: 'PHASE_07'
  }
];

export const ArchitectureTimeline: React.FC = () => {
  // Track which milestones have been revealed
  const [revealedIds, setRevealedIds] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = Number(entry.target.getAttribute('data-id'));
            setRevealedIds((prev) => {
              if (prev.includes(id)) return prev;
              return [...prev, id].sort((a, b) => a - b);
            });
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={containerRef}
      id="developers"
      className="relative py-24 px-6 max-w-7xl mx-auto overflow-hidden"
      aria-label="Platform Architecture Timeline"
    >
      <div className="flex flex-col items-center gap-3 text-center mb-20">
        <span className="text-[10px] font-mono tracking-[0.25em] font-semibold text-brand-forsythia uppercase">
          AUTOMATION LIFECYCLE
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-arctic-powder">
          Lifecycle of Intelligent Autonomy
        </h2>
        <p className="text-sm text-brand-arctic-powder/60 max-w-lg mt-2 leading-relaxed">
          From integration to auto-tuning, observe the chronological orchestration layers executing behind the scenes.
        </p>
      </div>

      <div className="relative w-full max-w-3xl mx-auto flex flex-col gap-12">
        {/* The Central Connecting Timeline Line */}
        <div 
          className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-brand-nocturnal-expedition/20"
          aria-hidden="true"
        >
          {/* Glowing progressive track line segment */}
          <div 
            className="absolute top-0 w-full bg-gradient-to-b from-brand-mystic-mint via-brand-forsythia to-brand-deep-saffron transition-all duration-1000 ease-out"
            style={{ 
              height: `${(revealedIds.length / milestones.length) * 100}%`,
              boxShadow: '0 0 10px rgba(9,232,226,0.3)'
            }}
          />

          {/* Traveling particle dot (renders if active) */}
          {revealedIds.length > 0 && (
            <div 
              className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-brand-mystic-mint transition-all duration-700 ease-out animate-pulse"
              style={{
                top: `${((revealedIds[revealedIds.length - 1] + 1) / milestones.length) * 100 - 5}%`,
                boxShadow: '0 0 12px #09E8E2'
              }}
            />
          )}
        </div>

        {/* Milestone Cards */}
        {milestones.map((milestone, idx) => {
          const isRevealed = revealedIds.includes(milestone.id);
          const isEven = idx % 2 === 0;
          return (
            <div
              key={milestone.id}
              data-id={milestone.id}
              ref={(el) => { cardRefs.current[idx] = el; }}
              className={`relative flex flex-col md:flex-row w-full items-start md:items-center ${
                isEven ? 'md:justify-start' : 'md:justify-end'
              }`}
            >
              {/* Timeline dot anchor */}
              <div 
                className={`absolute left-[20px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full border-2 bg-[#172B36] z-10 transition-all duration-500 ${
                  isRevealed 
                    ? 'border-brand-mystic-mint scale-125 shadow-[0_0_10px_rgba(9,232,226,0.5)]' 
                    : 'border-brand-nocturnal-expedition scale-100'
                }`}
              />

              {/* Card Container */}
              <div 
                className={`w-[calc(100%-48px)] ml-12 md:ml-0 md:w-[45%] rounded-2xl glass-panel border p-6 flex flex-col gap-3 text-left transition-all duration-1000 ease-out transform ${
                  isRevealed 
                    ? 'opacity-100 translate-y-0 translate-x-0 border-brand-nocturnal-expedition/60' 
                    : `opacity-0 translate-y-8 border-brand-nocturnal-expedition/20 ${
                        isEven ? 'md:-translate-x-8' : 'md:translate-x-8'
                      }`
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-brand-forsythia tracking-widest font-semibold">
                    {milestone.step}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-nocturnal-expedition/30" />
                </div>
                
                <h3 className="text-base font-bold text-brand-arctic-powder">
                  {milestone.title}
                </h3>
                
                <p className="text-xs text-brand-arctic-powder/60 leading-relaxed">
                  {milestone.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
export default ArchitectureTimeline;
