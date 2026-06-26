import React, { useState, useEffect } from 'react';
import { features } from '../config/features';
import ScrollReveal from './ScrollReveal';

export const BentoAccordion: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  // Spotlight mouse tracker
  const handleMouseMoveSpotlight = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  // Stats fluctuate for visualizations
  const [chartData, setChartData] = useState<number[]>([30, 45, 35, 60, 50, 75, 70]);
  const [infraMetrics, setInfraMetrics] = useState({ cpu: 42, ram: 68 });
  const [securityScan, setSecurityScan] = useState({ threatsBlocked: 849, state: 'SECURE' });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Ambient chart fluctuations
    const interval = setInterval(() => {
      setChartData(prev => [...prev.slice(1), Math.floor(30 + Math.random() * 50)]);
      setInfraMetrics({
        cpu: Math.floor(38 + Math.random() * 12),
        ram: Math.floor(65 + Math.random() * 5)
      });
      if (Math.random() > 0.95) {
        setSecurityScan(prev => ({
          threatsBlocked: prev.threatsBlocked + 1,
          state: 'THREAT_BLOCKED'
        }));
        setTimeout(() => {
          setSecurityScan(prev => ({ ...prev, state: 'SECURE' }));
        }, 1500);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Icon mapping helper (custom SVG replicas of user assets)
  const renderIcon = (name: string, isActive: boolean) => {
    const strokeColor = isActive ? '#09E8E2' : '#F1F6F4';
    return (
      <svg
        viewBox="0 0 24 24"
        className={`w-6 h-6 fill-none stroke-[2] transition-all duration-300 ${
          isActive ? 'rotate-[15deg] scale-110' : 'group-hover:rotate-[15deg]'
        }`}
        style={{ stroke: strokeColor }}
      >
        {name === 'arrow-path' && (
          <path d="M20 12A8 8 0 0 1 7.5 18.3M4 12A8 8 0 0 1 16.5 5.7M20 7V3h-4M4 17v4h4" />
        )}
        {name === 'cog-8-tooth' && (
          <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 0v2m-3-5H7m8 0h2m-6 3-1.5 1.5M13.5 10.5 15 9m-4.5 0L9 7.5m4.5 6 1.5 1.5" />
        )}
        {name === 'cube-16-solid' && (
          <path d="M12 2L2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5" />
        )}
        {name === 'arrow-trending-up' && (
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        )}
        {name === 'link-solid' && (
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71m-2.5 5.06-1.71 1.71a5 5 0 0 0 7.07 7.07l3-3a5 5 0 0 0-.54-7.54" />
        )}
        {name === 'chevron-up-solid' && (
          <path d="M12 22V8m0 0L5 15m7-7 7 7" />
        )}
        {name === 'chart-pie' && (
          <path d="M21.21 15.89A10 10 0 1 1 8 2.83M22 12A10 10 0 0 0 12 2v10z" />
        )}
        {name === 'search' && (
          <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        )}
      </svg>
    );
  };

  // Renders the specific mini visualization inside each feature card
  const renderVisualization = (id: number, isActive: boolean) => {
    switch (id) {
      case 0: // AI Workflow Automation node graph
        return (
          <div className="w-full h-[120px] relative flex items-center justify-center bg-[#172B36]/30 rounded-lg overflow-hidden border border-brand-nocturnal-expedition/20">
            <svg className="w-full h-full p-2" viewBox="0 0 300 100">
              <path d="M 40,50 Q 150,15 260,50" fill="none" stroke={isActive ? '#09E8E2' : 'rgba(241, 246, 244, 0.1)'} strokeWidth="2" />
              <path d="M 40,50 Q 150,85 260,50" fill="none" stroke="rgba(241, 246, 244, 0.1)" strokeWidth="1.5" />
              <circle r="3" fill="#09E8E2">
                <animateMotion dur="3s" repeatCount="indefinite" path="M 40,50 Q 150,15 260,50" />
              </circle>
              <circle cx="40" cy="50" r="5" fill="#114C5A" stroke="#09E8E2" strokeWidth="1.5" />
              <circle cx="150" cy="30" r="6" fill="#114C5A" stroke="#FFC801" strokeWidth="1.5" className="animate-pulse" />
              <circle cx="260" cy="50" r="5" fill="#114C5A" stroke="#FF9932" strokeWidth="1.5" />
            </svg>
          </div>
        );

      case 1: // Autonomous Agents signaling
        return (
          <div className="w-full h-[120px] relative flex items-center justify-center bg-[#172B36]/30 rounded-lg overflow-hidden border border-brand-nocturnal-expedition/20">
            <div className="flex gap-4 items-center">
              <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-[10px] font-mono ${isActive ? 'border-brand-mystic-mint text-brand-mystic-mint' : 'border-brand-nocturnal-expedition text-brand-arctic-powder/40'}`}>
                A1
              </div>
              <div className="w-12 h-[1px] bg-brand-nocturnal-expedition/50 relative overflow-hidden">
                <div className={`h-full bg-brand-forsythia w-1/2 absolute ${isActive ? 'animate-bounce' : 'w-2 bg-transparent'}`} style={{ animationDuration: '1s' }} />
              </div>
              <div className="w-8 h-8 rounded-full border border-brand-forsythia text-brand-forsythia flex items-center justify-center text-[10px] font-mono animate-pulse">
                A2
              </div>
            </div>
          </div>
        );

      case 2: // Enterprise Data Pipelines liquid channels
        return (
          <div className="w-full h-[120px] relative bg-[#172B36]/30 rounded-lg overflow-hidden border border-brand-nocturnal-expedition/20 flex flex-col justify-around p-3">
            {[1, 2, 3].map((num) => (
              <div key={num} className="w-full flex items-center gap-2">
                <span className="text-[8px] font-mono text-brand-arctic-powder/30">L{num}</span>
                <div className="flex-1 h-[4px] bg-[#172B36] rounded-full overflow-hidden">
                  <div 
                    className="bg-brand-mystic-mint h-full rounded-full transition-all duration-1000"
                    style={{ 
                      width: isActive ? `${40 + num * 15}%` : '20%', 
                      opacity: isActive ? 1 : 0.4 
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        );

      case 3: // Predictive Analytics sparklines
        return (
          <div className="w-full h-[120px] relative bg-[#172B36]/30 rounded-lg overflow-hidden border border-brand-nocturnal-expedition/20 p-2.5 flex items-end gap-1">
            {chartData.map((val, idx) => (
              <div 
                key={idx}
                className="w-full bg-[#114C5A] rounded-sm transition-all duration-500 hover:bg-brand-mystic-mint"
                style={{ 
                  height: `${val}%`,
                  backgroundColor: isActive && idx === 6 ? '#09E8E2' : undefined 
                }}
              />
            ))}
          </div>
        );

      case 4: // API Orchestration ping endpoint requests
        return (
          <div className="w-full h-[120px] relative bg-[#172B36]/30 rounded-lg overflow-hidden border border-brand-nocturnal-expedition/20 p-3 font-mono text-[9px] flex flex-col gap-1.5 justify-center">
            <div className="flex justify-between items-center text-brand-mystic-mint">
              <span>GET /users</span>
              <span className="text-[8px] px-1 bg-brand-mystic-mint/10 rounded">200 OK</span>
            </div>
            <div className="flex justify-between items-center text-brand-forsythia/70">
              <span>POST /tensor/optimize</span>
              <span className={`text-[8px] px-1 bg-brand-forsythia/10 rounded ${isActive ? 'animate-pulse' : ''}`}>12ms</span>
            </div>
          </div>
        );

      case 5: // Security Monitoring shield scanning radar
        return (
          <div className="w-full h-[120px] relative bg-[#172B36]/30 rounded-lg overflow-hidden border border-brand-nocturnal-expedition/20 flex items-center justify-center">
            <div className="relative w-16 h-16 rounded-full border border-brand-nocturnal-expedition/40 flex items-center justify-center overflow-hidden">
              {/* Radar sweep */}
              <div className={`absolute inset-0 bg-gradient-to-r from-brand-mystic-mint/10 to-transparent origin-center rounded-full ${isActive ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
              {/* Shield element */}
              <svg viewBox="0 0 24 24" className={`w-8 h-8 fill-none stroke-[1.5] ${securityScan.state === 'THREAT_BLOCKED' ? 'stroke-brand-deep-saffron animate-bounce' : 'stroke-brand-mystic-mint'}`}>
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
          </div>
        );

      case 6: // Infrastructure Telemetry live gauges
        return (
          <div className="w-full h-[120px] relative bg-[#172B36]/30 rounded-lg overflow-hidden border border-brand-nocturnal-expedition/20 p-4 flex justify-around items-center">
            <div className="flex flex-col items-center">
              <div className="text-xl font-bold font-mono text-brand-arctic-powder">{infraMetrics.cpu}%</div>
              <div className="text-[8px] font-mono text-brand-arctic-powder/30 uppercase mt-1">CPU Pool</div>
            </div>
            <div className="w-[1px] h-10 bg-brand-nocturnal-expedition/20" />
            <div className="flex flex-col items-center">
              <div className="text-xl font-bold font-mono text-brand-mystic-mint">{infraMetrics.ram}%</div>
              <div className="text-[8px] font-mono text-brand-mystic-mint/50 uppercase mt-1">RAM Cache</div>
            </div>
          </div>
        );

      case 7: // Collaboration shared canvas cursors
        return (
          <div className="w-full h-[120px] relative bg-[#172B36]/30 rounded-lg overflow-hidden border border-brand-nocturnal-expedition/20 p-2">
            {/* Visual shared board nodes */}
            <div className="absolute top-[25%] left-[20%] p-1 bg-brand-nocturnal-expedition/20 border border-brand-nocturnal-expedition/30 rounded text-[8px] font-mono">
              agent.sys
            </div>
            <div className="absolute top-[50%] left-[55%] p-1 bg-brand-nocturnal-expedition/20 border border-brand-nocturnal-expedition/30 rounded text-[8px] font-mono">
              validator.py
            </div>

            {/* Synchronized cursors */}
            <div 
              className="absolute top-[35%] left-[30%] flex items-center gap-1.5 transition-all duration-1000"
              style={{ transform: isActive ? 'translate(20px, 10px)' : 'translate(0, 0)' }}
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-brand-mystic-mint stroke-none"><path d="M2 2l20 10-10 2-10 8z" /></svg>
              <span className="text-[7px] font-mono px-1 bg-brand-mystic-mint text-[#172B36] rounded font-bold">Ravi_K</span>
            </div>
            
            <div 
              className="absolute top-[55%] left-[68%] flex items-center gap-1.5 transition-all duration-1000"
              style={{ transform: isActive ? 'translate(-25px, -15px)' : 'translate(0, 0)' }}
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-brand-forsythia stroke-none"><path d="M2 2l20 10-10 2-10 8z" /></svg>
              <span className="text-[7px] font-mono px-1 bg-brand-forsythia text-[#172B36] rounded font-bold">Alex_M</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section 
      id="features" 
      className="relative py-24 px-6 max-w-7xl mx-auto overflow-hidden"
      aria-labelledby="features-heading"
    >
      <ScrollReveal>
      <div className="flex flex-col items-center gap-3 text-center mb-16">
        <span className="text-[10px] font-mono tracking-[0.25em] font-semibold text-brand-mystic-mint uppercase">
          CAPABILITIES ARCHITECTURE
        </span>
        <h2 id="features-heading" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-arctic-powder">
          Built For Mission-Critical Automations
        </h2>
        <p className="text-sm text-brand-arctic-powder/60 max-w-lg mt-2 leading-relaxed">
          Explore the modular, high-availability components driving decentralization, security, and real-time scaling within the AugMenX engine.
        </p>
      </div>

      {/* Desktop Bento Grid Layout */}
      {!isMobile ? (
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6 w-full">
          {features.map((item) => {
            const isActive = activeIndex === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveIndex(item.id)}
                onMouseMove={handleMouseMoveSpotlight}
                className={`group rounded-2xl glass-panel border p-6 flex flex-col justify-between items-stretch gap-6 cursor-default transition-all duration-300 bento-spotlight animate-shimmer ${item.gridSpan} ${
                  isActive 
                    ? 'border-brand-mystic-mint/40 bg-brand-nocturnal-expedition/30 shadow-[0_10px_35px_-10px_rgba(9,232,226,0.15)] -translate-y-1.5' 
                    : 'border-brand-nocturnal-expedition/30 hover:border-brand-nocturnal-expedition/60 hover:-translate-y-1'
                }`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Upper row: Icon & Badge */}
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-xl transition-colors duration-300 ${isActive ? 'bg-brand-mystic-mint/10' : 'bg-brand-nocturnal-expedition/20'}`}>
                    {renderIcon(item.iconName, isActive)}
                  </div>
                  <span className={`text-[8px] font-mono px-2 py-0.5 rounded border ${
                    isActive 
                      ? 'border-brand-mystic-mint/30 text-brand-mystic-mint bg-brand-mystic-mint/5' 
                      : 'border-brand-nocturnal-expedition/40 text-brand-arctic-powder/35'
                  }`}>
                    {item.badge}
                  </span>
                </div>

                {/* Central Animation Area */}
                {renderVisualization(item.id, isActive)}

                {/* Lower info copywriting */}
                <div className="flex flex-col gap-2">
                  <h3 className={`text-base font-bold transition-colors duration-300 ${isActive ? 'text-brand-mystic-mint' : 'text-brand-arctic-powder'}`}>
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-arctic-powder/60 leading-relaxed font-normal">
                    {item.shortDesc}
                  </p>
                  
                  {/* Detailed paragraph expands slowly on hover/active state */}
                  <div 
                    className={`grid transition-all duration-300 ease-out overflow-hidden text-[11px] text-brand-arctic-powder/45 leading-relaxed ${
                      isActive ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      {item.longDesc}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Mobile Accordion Layout */
        <div className="w-full flex flex-col gap-4">
          {features.map((item) => {
            const isActive = activeIndex === item.id;
            return (
              <div 
                key={item.id}
                className={`rounded-2xl glass-panel border overflow-hidden transition-all duration-300 ${
                  isActive ? 'border-brand-mystic-mint/40 bg-brand-nocturnal-expedition/30' : 'border-brand-nocturnal-expedition/30'
                }`}
              >
                {/* Header accordion trigger */}
                <button
                  onClick={() => setActiveIndex(isActive ? -1 : item.id)}
                  type="button"
                  className="w-full p-5 flex items-center justify-between text-left focus:outline-none"
                  aria-expanded={isActive}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${isActive ? 'bg-brand-mystic-mint/10' : 'bg-[#114C5A]/10'}`}>
                      {renderIcon(item.iconName, isActive)}
                    </div>
                    <div>
                      <h3 className={`text-sm font-bold ${isActive ? 'text-brand-mystic-mint' : 'text-brand-arctic-powder'}`}>
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-brand-arctic-powder/45 mt-0.5 truncate max-w-[200px]">
                        {item.shortDesc}
                      </p>
                    </div>
                  </div>

                  <span className={`text-brand-arctic-powder/30 transform transition-transform duration-300 ${isActive ? 'rotate-180 text-brand-mystic-mint' : ''}`}>
                    &#9662;
                  </span>
                </button>

                {/* Expandable panel content */}
                <div 
                  className={`grid transition-all duration-500 ease-in-out ${
                    isActive ? 'grid-rows-[1fr] opacity-100 border-t border-brand-nocturnal-expedition/20' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-5 flex flex-col gap-5">
                      <p className="text-xs text-brand-arctic-powder/60 leading-relaxed">
                        {item.longDesc}
                      </p>
                      
                      {/* Active demonstration graphic */}
                      <div className="p-1">
                        {renderVisualization(item.id, isActive)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      </ScrollReveal>
    </section>
  );
};
export default BentoAccordion;
