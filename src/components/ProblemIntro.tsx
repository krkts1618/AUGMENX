import React, { useEffect, useRef, useState } from 'react';

export const ProblemIntro: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative py-24 px-6 border-y border-[#114C5A]/10 bg-gradient-to-b from-[#114C5A]/5 to-[#172B36] max-w-7xl mx-auto overflow-hidden"
      aria-label="Problem statement"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Copy: Enterprise Bottlenecks */}
        <div 
          className={`lg:col-span-6 flex flex-col items-start text-left transition-all duration-1000 ease-out transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-[10px] font-mono tracking-[0.25em] font-semibold text-brand-deep-saffron uppercase mb-3">
            THE ENTERPRISE GAP
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-arctic-powder leading-tight">
            The Cost of Siloed Systems and Fragmented Automation
          </h2>
          <p className="mt-6 text-sm sm:text-base text-brand-arctic-powder/75 leading-relaxed">
            Modern enterprises run on hundreds of disconnected APIs, isolated database instances, and repetitive manual check-loops. This fragmentation leads to operational lag, critical decision delays, and escalating security complexity.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            <div className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-brand-deep-saffron/10 flex items-center justify-center text-brand-deep-saffron font-bold text-xs shrink-0">!</div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-arctic-powder">API & Database Silos</h3>
                <p className="text-xs text-brand-arctic-powder/55 mt-1">Information trapped in legacy endpoints and disconnected cloud segments.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-brand-deep-saffron/10 flex items-center justify-center text-brand-deep-saffron font-bold text-xs shrink-0">!</div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-arctic-powder">Manual Action Lag</h3>
                <p className="text-xs text-brand-arctic-powder/55 mt-1">Repetitive humans-in-the-loop verifying simple operations across screens.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-brand-deep-saffron/10 flex items-center justify-center text-brand-deep-saffron font-bold text-xs shrink-0">!</div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-arctic-powder">Operational Risk</h3>
                <p className="text-xs text-brand-arctic-powder/55 mt-1">Inconsistent workflow logic resulting in compliance breaches and latency.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-brand-deep-saffron/10 flex items-center justify-center text-brand-deep-saffron font-bold text-xs shrink-0">!</div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-brand-arctic-powder">Complexity Scale</h3>
                <p className="text-xs text-brand-arctic-powder/55 mt-1">Fragmented automation pipelines become fragile and impossible to audit.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Graphic: SVG Node Reorganization */}
        <div className="lg:col-span-6 relative w-full h-[360px] flex items-center justify-center">
          <div className="w-full max-w-[460px] h-full rounded-2xl glass-panel border-brand-nocturnal-expedition/30 relative overflow-hidden bg-[#172B36]/60 p-6 flex flex-col justify-between">
            {/* Header telemetry info */}
            <div className="flex items-center justify-between text-[8px] font-mono text-brand-arctic-powder/35 border-b border-brand-nocturnal-expedition/20 pb-3">
              <span>VISUALIZER // INTEGRATION_STATE</span>
              <span className={isVisible ? 'text-brand-mystic-mint' : 'text-brand-deep-saffron'}>
                {isVisible ? 'OPTIMIZED_SYSTEM // ONLINE' : 'DISCONNECTED // ANALYZING'}
              </span>
            </div>

            {/* Central SVG transformation visualizer */}
            <div className="flex-1 flex items-center justify-center relative">
              <svg className="w-full h-[240px]" viewBox="0 0 400 240">
                {/* 1. Broken connections (Orange/Red dashed, fading out if visible) */}
                <g className={`transition-opacity duration-1000 ${isVisible ? 'opacity-25' : 'opacity-100'}`}>
                  {/* Fragmented nodes */}
                  <line x1="50" y1="60" x2="130" y2="40" stroke="#FF9932" strokeWidth="1.5" strokeDasharray="4 4" />
                  <line x1="130" y1="40" x2="210" y2="70" stroke="#FF9932" strokeWidth="1.5" strokeDasharray="4 4" />
                  <line x1="90" y1="160" x2="160" y2="180" stroke="#FF9932" strokeWidth="1.5" strokeDasharray="4 4" />
                  <line x1="280" y1="50" x2="340" y2="120" stroke="#FF9932" strokeWidth="1.5" strokeDasharray="4 4" />
                  <line x1="290" y1="180" x2="350" y2="140" stroke="#FF9932" strokeWidth="1.5" strokeDasharray="4 4" />
                </g>

                {/* 2. Structured, unified paths (Mint green, draws dynamically on visibility) */}
                {isVisible && (
                  <g>
                    {/* Glowing path lines */}
                    <path d="M 50,60 C 120,40 180,180 200,120 S 280,50 350,140" fill="none" stroke="rgba(9, 232, 226, 0.4)" strokeWidth="2.5" className="animate-draw-line" />
                    <path d="M 90,160 C 130,40 210,70 200,120 S 290,180 340,120" fill="none" stroke="rgba(9, 232, 226, 0.3)" strokeWidth="2" className="animate-draw-line" style={{ animationDelay: '0.4s' }} />
                    <path d="M 130,40 C 200,120 160,180 200,120 S 350,140 290,180" fill="none" stroke="rgba(255, 200, 1, 0.35)" strokeWidth="2" className="animate-draw-line" style={{ animationDelay: '0.8s' }} />

                    {/* Flowing nodes data packets */}
                    <circle r="3.5" fill="#09E8E2" style={{ filter: 'drop-shadow(0 0 4px #09E8E2)' }}>
                      <animateMotion dur="3.5s" repeatCount="indefinite" path="M 50,60 C 120,40 180,180 200,120 S 280,50 350,140" />
                    </circle>
                    <circle r="3" fill="#FFC801" style={{ filter: 'drop-shadow(0 0 4px #FFC801)' }}>
                      <animateMotion dur="4.2s" repeatCount="indefinite" path="M 90,160 C 130,40 210,70 200,120 S 290,180 340,120" begin="1s" />
                    </circle>
                  </g>
                )}

                {/* 3. The Nodes themselves */}
                {/* Input node A */}
                <g transform="translate(50,60)">
                  <circle r="8" fill="#172B36" stroke={isVisible ? '#09E8E2' : '#FF9932'} strokeWidth="2" />
                  <circle r="3" fill={isVisible ? '#09E8E2' : '#FF9932'} />
                  <text x="12" y="3" fill="rgba(241, 246, 244, 0.4)" fontSize="7" fontFamily="JetBrains Mono">SYS_A</text>
                </g>

                {/* Input node B */}
                <g transform="translate(90,160)">
                  <circle r="8" fill="#172B36" stroke={isVisible ? '#09E8E2' : '#FF9932'} strokeWidth="2" />
                  <circle r="3" fill={isVisible ? '#09E8E2' : '#FF9932'} />
                  <text x="12" y="3" fill="rgba(241, 246, 244, 0.4)" fontSize="7" fontFamily="JetBrains Mono">API_B</text>
                </g>

                {/* Middle connector/handshake */}
                <g transform="translate(200,120)">
                  <circle r="14" fill="#172B36" stroke={isVisible ? '#FFC801' : '#114C5A'} strokeWidth="2.5" className={isVisible ? 'animate-pulse' : ''} />
                  <polygon points="200,120" className={isVisible ? 'fill-brand-mystic-mint' : 'fill-none'} />
                  {/* Interlocking gear/star symbol inside central node */}
                  <circle r="4" fill={isVisible ? '#FFC801' : '#114C5A'} />
                  <text x="-25" y="-18" fill="rgba(241, 246, 244, 0.4)" fontSize="8" fontFamily="JetBrains Mono">AUGMENX.CORE</text>
                </g>

                {/* Output Node C */}
                <g transform="translate(340,120)">
                  <circle r="8" fill="#172B36" stroke={isVisible ? '#09E8E2' : '#FF9932'} strokeWidth="2" />
                  <circle r="3" fill={isVisible ? '#09E8E2' : '#FF9932'} />
                  <text x="-40" y="3" fill="rgba(241, 246, 244, 0.4)" fontSize="7" fontFamily="JetBrains Mono">FLOW_OUT</text>
                </g>
              </svg>
            </div>

            {/* Bottom operational status */}
            <div className="flex items-center justify-between text-[8px] font-mono text-brand-arctic-powder/35 border-t border-brand-nocturnal-expedition/20 pt-3">
              <span>ACTIVE_CONNECTIONS // {isVisible ? '14/14' : '02/14'}</span>
              <span>EFFICIENCY // {isVisible ? '99.8%' : '24.1%'}</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
export default ProblemIntro;
