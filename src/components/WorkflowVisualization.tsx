import React, { useEffect, useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';

export const WorkflowVisualization: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Trigger staggered activation sequence
          setTimeout(() => setActiveStep(1), 100);  // Step 1: External Inputs
          setTimeout(() => setActiveStep(2), 900);  // Step 2: Neural Core Engine
          setTimeout(() => setActiveStep(3), 1800); // Step 3: Outputs / Automation
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative py-24 px-6 border-t border-[#114C5A]/10 bg-gradient-to-b from-[#172B36] to-[#114C5A]/5 max-w-7xl mx-auto overflow-hidden"
      aria-labelledby="workflow-heading"
    >
      <div className="flex flex-col items-center gap-3 text-center mb-16">
        <span className="text-[10px] font-mono tracking-[0.25em] font-semibold text-brand-mystic-mint uppercase">
          DATA ORCHESTRATION ARCHITECTURE
        </span>
        <h2 id="workflow-heading" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-arctic-powder">
          End-to-End Information Orchestration
        </h2>
        <p className="text-sm text-brand-arctic-powder/60 max-w-lg mt-2 leading-relaxed">
          Watch how incoming database queries and API payloads traverse the secure neural engine to drive automated decisions.
        </p>
      </div>

      {/* Main Horizontal SVG Diagram (Scroll-triggered stages) wrapped in ScrollReveal */}
      <ScrollReveal className="w-full overflow-x-auto pb-6 scrollbar-thin">
        <div className="min-w-[900px] w-full h-[320px] relative flex items-center justify-center rounded-2xl glass-panel p-4 animate-shimmer">
          <svg className="w-full h-full max-w-[1000px]" viewBox="0 0 1000 320">
            {/* SVG Nodes & Paths remain inside */}
            {/* BACKGROUND CONNECTION PATHS */}
            {/* Step 1 Paths (Inputs -> Core) */}
            <path 
              d="M 120,70 Q 300,100 450,160" 
              fill="none" 
              stroke={activeStep >= 2 ? 'rgba(9, 232, 226, 0.4)' : 'rgba(17, 76, 90, 0.1)'} 
              strokeWidth="2" 
              className={activeStep >= 2 ? 'animate-draw-line' : ''} 
            />
            <path 
              d="M 120,70 Q 300,100 450,160" 
              fill="none" 
              stroke="rgba(9, 232, 226, 0.5)" 
              strokeWidth="1.5" 
              className="animate-dash-flow" 
              opacity={activeStep >= 2 ? 0.7 : 0}
            />

            <path 
              d="M 120,160 Q 300,160 450,160" 
              fill="none" 
              stroke={activeStep >= 2 ? 'rgba(9, 232, 226, 0.4)' : 'rgba(17, 76, 90, 0.1)'} 
              strokeWidth="2" 
              className={activeStep >= 2 ? 'animate-draw-line' : ''} 
            />
            <path 
              d="M 120,160 Q 300,160 450,160" 
              fill="none" 
              stroke="rgba(9, 232, 226, 0.5)" 
              strokeWidth="1.5" 
              className="animate-dash-flow" 
              opacity={activeStep >= 2 ? 0.7 : 0}
            />

            <path 
              d="M 120,250 Q 300,220 450,160" 
              fill="none" 
              stroke={activeStep >= 2 ? 'rgba(9, 232, 226, 0.4)' : 'rgba(17, 76, 90, 0.1)'} 
              strokeWidth="2" 
              className={activeStep >= 2 ? 'animate-draw-line' : ''} 
            />
            <path 
              d="M 120,250 Q 300,220 450,160" 
              fill="none" 
              stroke="rgba(9, 232, 226, 0.5)" 
              strokeWidth="1.5" 
              className="animate-dash-flow" 
              opacity={activeStep >= 2 ? 0.7 : 0}
            />

            {/* Step 2 Paths (Core -> Outputs) */}
            <path 
              d="M 550,160 Q 700,100 880,70" 
              fill="none" 
              stroke={activeStep >= 3 ? 'rgba(255, 200, 1, 0.4)' : 'rgba(17, 76, 90, 0.1)'} 
              strokeWidth="2" 
              className={activeStep >= 3 ? 'animate-draw-line' : ''} 
            />
            <path 
              d="M 550,160 Q 700,100 880,70" 
              fill="none" 
              stroke="rgba(255, 200, 1, 0.5)" 
              strokeWidth="1.5" 
              className="animate-dash-flow" 
              opacity={activeStep >= 3 ? 0.7 : 0}
            />

            <path 
              d="M 550,160 Q 700,160 880,160" 
              fill="none" 
              stroke={activeStep >= 3 ? 'rgba(255, 200, 1, 0.4)' : 'rgba(17, 76, 90, 0.1)'} 
              strokeWidth="2" 
              className={activeStep >= 3 ? 'animate-draw-line' : ''} 
            />
            <path 
              d="M 550,160 Q 700,160 880,160" 
              fill="none" 
              stroke="rgba(255, 200, 1, 0.5)" 
              strokeWidth="1.5" 
              className="animate-dash-flow" 
              opacity={activeStep >= 3 ? 0.7 : 0}
            />

            <path 
              d="M 550,160 Q 700,220 880,250" 
              fill="none" 
              stroke={activeStep >= 3 ? 'rgba(255, 200, 1, 0.4)' : 'rgba(17, 76, 90, 0.1)'} 
              strokeWidth="2" 
              className={activeStep >= 3 ? 'animate-draw-line' : ''} 
            />
            <path 
              d="M 550,160 Q 700,220 880,250" 
              fill="none" 
              stroke="rgba(255, 200, 1, 0.5)" 
              strokeWidth="1.5" 
              className="animate-dash-flow" 
              opacity={activeStep >= 3 ? 0.7 : 0}
            />

            {/* RUNNING DATA PACKETS */}
            {activeStep >= 2 && (
              <g>
                <circle r="3.5" fill="#09E8E2" style={{ filter: 'drop-shadow(0 0 5px #09E8E2)' }}>
                  <animateMotion dur="2.8s" repeatCount="indefinite" path="M 120,70 Q 300,100 450,160" />
                </circle>
                <circle r="3.5" fill="#09E8E2" style={{ filter: 'drop-shadow(0 0 5px #09E8E2)' }}>
                  <animateMotion dur="2.2s" repeatCount="indefinite" path="M 120,160 Q 300,160 450,160" begin="0.5s" />
                </circle>
                <circle r="3.5" fill="#09E8E2" style={{ filter: 'drop-shadow(0 0 5px #09E8E2)' }}>
                  <animateMotion dur="3.1s" repeatCount="indefinite" path="M 120,250 Q 300,220 450,160" begin="1s" />
                </circle>
              </g>
            )}

            {activeStep >= 3 && (
              <g>
                <circle r="3.5" fill="#FFC801" style={{ filter: 'drop-shadow(0 0 5px #FFC801)' }}>
                  <animateMotion dur="2.5s" repeatCount="indefinite" path="M 550,160 Q 700,100 880,70" />
                </circle>
                <circle r="3.5" fill="#FF9932" style={{ filter: 'drop-shadow(0 0 5px #FF9932)' }}>
                  <animateMotion dur="3s" repeatCount="indefinite" path="M 550,160 Q 700,160 880,160" begin="0.7s" />
                </circle>
                <circle r="3.5" fill="#FFC801" style={{ filter: 'drop-shadow(0 0 5px #FFC801)' }}>
                  <animateMotion dur="2.1s" repeatCount="indefinite" path="M 550,160 Q 700,220 880,250" begin="1.2s" />
                </circle>
              </g>
            )}

            {/* STAGE 1: ENTERPRISE INPUT NODES (Left Column) */}
            <g transform="translate(120,70)" className="group cursor-default">
              <circle r="22" fill="#172B36" stroke={activeStep >= 1 ? '#09E8E2' : '#114C5A'} strokeWidth="2.5" />
              {/* Database symbol */}
              <path d="M-8,-6 C-8,-3 8,-3 8,-6 C8,-9 -8,-9 -8,-6 Z M-8,-1 L8,-1 M-8,4 L8,4 M-8,-6 V4 C-8,7 8,7 8,4 V-6" stroke={activeStep >= 1 ? '#09E8E2' : '#F1F6F4'} strokeWidth="1.5" fill="none" opacity={activeStep >= 1 ? 1 : 0.4} />
              <text x="32" y="4" fill={activeStep >= 1 ? '#F1F6F4' : '#F1F6F4/30'} fontSize="10" fontFamily="JetBrains Mono" className="font-semibold transition-colors duration-300">DATABASES</text>
            </g>

            <g transform="translate(120,160)">
              <circle r="22" fill="#172B36" stroke={activeStep >= 1 ? '#09E8E2' : '#114C5A'} strokeWidth="2.5" />
              {/* API cloud symbol */}
              <path d="M-8,3 A4,4 0 0 1 -4,-4 A5,5 0 0 1 4,-4 A4,4 0 0 1 8,3 Z" stroke={activeStep >= 1 ? '#09E8E2' : '#F1F6F4'} strokeWidth="1.5" fill="none" opacity={activeStep >= 1 ? 1 : 0.4} />
              <text x="32" y="4" fill={activeStep >= 1 ? '#F1F6F4' : '#F1F6F4/30'} fontSize="10" fontFamily="JetBrains Mono" className="font-semibold transition-colors duration-300">ENTERPRISE APIs</text>
            </g>

            <g transform="translate(120,250)">
              <circle r="22" fill="#172B36" stroke={activeStep >= 1 ? '#09E8E2' : '#114C5A'} strokeWidth="2.5" />
              {/* Files symbol */}
              <path d="M-6,-8 H2 L8,-2 V8 H-6 Z M2,-8 V-2 H8" stroke={activeStep >= 1 ? '#09E8E2' : '#F1F6F4'} strokeWidth="1.5" fill="none" opacity={activeStep >= 1 ? 1 : 0.4} />
              <text x="32" y="4" fill={activeStep >= 1 ? '#F1F6F4' : '#F1F6F4/30'} fontSize="10" fontFamily="JetBrains Mono" className="font-semibold transition-colors duration-300">CLOUD STORAGE</text>
            </g>

            {/* STAGE 2: CENTRAL NEURAL ENGINE (Center Panel) */}
            <g transform="translate(500,160)">
              {/* Outer glowing track */}
              <circle r="52" fill="none" stroke={activeStep >= 2 ? '#09E8E2' : '#114C5A'} strokeWidth="1.5" strokeDasharray="10 6" className={activeStep >= 2 ? 'animate-spin' : ''} style={{ animationDuration: '10s' }} />
              <circle r="42" fill="#172B36" stroke={activeStep >= 2 ? '#FFC801' : '#114C5A'} strokeWidth="3" className={activeStep >= 2 ? 'animate-pulse' : ''} />
              {/* Interconnected neural layers representation */}
              <circle cx="-12" cy="-12" r="5" fill="#09E8E2" opacity={activeStep >= 2 ? 1 : 0.3} />
              <circle cx="12" cy="-12" r="5" fill="#FFC801" opacity={activeStep >= 2 ? 1 : 0.3} />
              <circle cx="-12" cy="12" r="5" fill="#FFC801" opacity={activeStep >= 2 ? 1 : 0.3} />
              <circle cx="12" cy="12" r="5" fill="#FF9932" opacity={activeStep >= 2 ? 1 : 0.3} />
              <line x1="-12" y1="-12" x2="12" y2="-12" stroke="rgba(241, 246, 244, 0.2)" strokeWidth="1" />
              <line x1="-12" y1="12" x2="12" y2="12" stroke="rgba(241, 246, 244, 0.2)" strokeWidth="1" />
              <line x1="-12" y1="-12" x2="-12" y2="12" stroke="rgba(241, 246, 244, 0.2)" strokeWidth="1" />
              <line x1="12" y1="-12" x2="12" y2="12" stroke="rgba(241, 246, 244, 0.2)" strokeWidth="1" />
              <line x1="-12" y1="-12" x2="12" y2="12" stroke="rgba(241, 246, 244, 0.3)" strokeWidth="1" />
              <text x="0" y="32" textAnchor="middle" fill={activeStep >= 2 ? '#FFC801' : '#F1F6F4/30'} fontSize="9" fontFamily="JetBrains Mono" className="font-bold tracking-widest">AUGMENX.ENGINE</text>
            </g>

            {/* STAGE 3: OUTPUT AUTOMATIONS (Right Column) */}
            <g transform="translate(880,70)">
              <circle r="22" fill="#172B36" stroke={activeStep >= 3 ? '#FFC801' : '#114C5A'} strokeWidth="2.5" />
              {/* Lightning workflow bolt */}
              <path d="M-2,-9 L-8,1 H-3 L-5,9 L5,-1 H0 Z" stroke={activeStep >= 3 ? '#FFC801' : '#F1F6F4'} strokeWidth="1.5" fill="none" opacity={activeStep >= 3 ? 1 : 0.4} />
              <text x="-135" y="4" textAnchor="end" fill={activeStep >= 3 ? '#F1F6F4' : '#F1F6F4/30'} fontSize="10" fontFamily="JetBrains Mono" className="font-semibold transition-colors duration-300">AUTO WORKFLOWS</text>
            </g>

            <g transform="translate(880,160)">
              <circle r="22" fill="#172B36" stroke={activeStep >= 3 ? '#FFC801' : '#114C5A'} strokeWidth="2.5" />
              {/* Flowchart trend chart */}
              <path d="M-8,6 L-2,-4 L3,1 L8,-8" stroke={activeStep >= 3 ? '#FFC801' : '#F1F6F4'} strokeWidth="1.5" fill="none" opacity={activeStep >= 3 ? 1 : 0.4} />
              <text x="-135" y="4" textAnchor="end" fill={activeStep >= 3 ? '#F1F6F4' : '#F1F6F4/30'} fontSize="10" fontFamily="JetBrains Mono" className="font-semibold transition-colors duration-300">PREDICTIVE ACTION</text>
            </g>

            <g transform="translate(880,250)">
              <circle r="22" fill="#172B36" stroke={activeStep >= 3 ? '#FFC801' : '#114C5A'} strokeWidth="2.5" />
              {/* Slack/App alert notification */}
              <path d="M-8,-4 A4,4 0 0 1 8,-4 V4 H-8 Z" stroke={activeStep >= 3 ? '#FFC801' : '#F1F6F4'} strokeWidth="1.5" fill="none" opacity={activeStep >= 3 ? 1 : 0.4} />
              <text x="-135" y="4" textAnchor="end" fill={activeStep >= 3 ? '#F1F6F4' : '#F1F6F4/30'} fontSize="10" fontFamily="JetBrains Mono" className="font-semibold transition-colors duration-300">COLLABORATION INFRA</text>
            </g>
          </svg>
        </div>
      </ScrollReveal>
    </section>
  );
};
export default WorkflowVisualization;
