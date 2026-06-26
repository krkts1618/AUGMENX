import React, { useState, useEffect, useRef } from 'react';
import MagneticButton from './MagneticButton';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Staggered loading states
  const [loadStep, setLoadStep] = useState(0);
  
  // Real-time counter states for the dashboard
  const [stats, setStats] = useState({
    execCount: 4892210,
    confidence: 99.82,
    latency: 14,
    health: 100
  });

  // Logs for the console panel
  const [logs, setLogs] = useState<string[]>([
    'INIT // Neural agent pipeline loaded.',
    'RESOLVE // Route optimized: nodes A4 to G9.',
    'OK // Authentication handshake successful.',
  ]);

  // Parallax tracking variables with LERP
  const mouseRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseRef.current.targetX = x;
    mouseRef.current.targetY = y;
  };

  const handleMouseLeave = () => {
    mouseRef.current.targetX = 0;
    mouseRef.current.targetY = 0;
  };

  useEffect(() => {
    let animationFrameId: number;

    const updateParallax = () => {
      const { targetX, targetY, currentX, currentY } = mouseRef.current;
      
      // Easing linear interpolation
      const nextX = currentX + (targetX - currentX) * 0.08;
      const nextY = currentY + (targetY - currentY) * 0.08;

      mouseRef.current.currentX = nextX;
      mouseRef.current.currentY = nextY;

      // Rotate dashboard board
      const board = document.getElementById('hero-dashboard-board');
      if (board) {
        board.style.transform = `rotateY(${nextX * 12}deg) rotateX(${nextY * -12}deg) translateZ(10px)`;
      }

      // Parallax widgets at different relative depths
      const widgetA = document.getElementById('hero-widget-a');
      if (widgetA) {
        widgetA.style.transform = `translate3d(${nextX * -25}px, ${nextY * -25}px, 40px)`;
      }

      const widgetB = document.getElementById('hero-widget-b');
      if (widgetB) {
        widgetB.style.transform = `translate3d(${nextX * 30}px, ${nextY * 30}px, 60px)`;
      }

      const widgetC = document.getElementById('hero-widget-c');
      if (widgetC) {
        widgetC.style.transform = `translate3d(${nextX * -15}px, ${nextY * 15}px, 30px)`;
      }

      const widgetD = document.getElementById('hero-widget-d');
      if (widgetD) {
        widgetD.style.transform = `translate3d(${nextX * 18}px, ${nextY * -18}px, 50px)`;
      }

      // Gently move background glows
      const glowA = document.getElementById('hero-glow-a');
      if (glowA) {
        glowA.style.transform = `translate3d(${nextX * 35}px, ${nextY * 35}px, 0)`;
      }

      const glowB = document.getElementById('hero-glow-b');
      if (glowB) {
        glowB.style.transform = `translate3d(${nextX * -25}px, ${nextY * -25}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(updateParallax);
    };

    animationFrameId = requestAnimationFrame(updateParallax);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    // 500ms staggered loading sequence
    const timers = [
      setTimeout(() => setLoadStep(1), 50),   // Logo & Background
      setTimeout(() => setLoadStep(2), 150),  // Navigation & Headline
      setTimeout(() => setLoadStep(3), 250),  // Body & CTA buttons
      setTimeout(() => setLoadStep(4), 350),  // Floating Cards
      setTimeout(() => setLoadStep(5), 450),  // Full interaction active
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    // Simulate real-time dashboard activity
    const statsInterval = setInterval(() => {
      setStats(prev => ({
        execCount: prev.execCount + Math.floor(Math.random() * 3) + 1,
        confidence: Number((99.7 + Math.random() * 0.25).toFixed(2)),
        latency: Math.floor(12 + Math.random() * 5),
        health: Math.random() > 0.98 ? 99 : 100
      }));
    }, 1500);

    const logInterval = setInterval(() => {
      const operations = [
        'BATCH // Compiled 48 inputs into tensor format.',
        'SYNC // Node DB replica synchronization complete.',
        'DECIDE // Automated action triggered for service [Billing].',
        'CLEAN // Token limits validated. Cache refreshed.',
        'SECURE // Cryptographic signature checked on pipeline #099A.',
      ];
      const randomOp = operations[Math.floor(Math.random() * operations.length)];
      setLogs(prev => [randomOp, prev[0], prev[1]].slice(0, 3));
    }, 3000);

    return () => {
      clearInterval(statsInterval);
      clearInterval(logInterval);
    };
  }, []);

  return (
    <section 
      ref={containerRef}
      id="platform"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen pt-28 pb-20 px-6 flex flex-col justify-center max-w-7xl mx-auto overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background Decorative Radial Gradient Overlay specifically for Hero */}
      <div id="hero-glow-a" className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full radial-glow-mint opacity-20 blur-[100px] pointer-events-none transition-transform duration-75 ease-out" />
      <div id="hero-glow-b" className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] rounded-full radial-glow-gold opacity-10 blur-[90px] pointer-events-none transition-transform duration-75 ease-out" />


      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Column: Value Proposition */}
        <div 
          className={`lg:col-span-6 flex flex-col items-start text-left transition-all duration-700 ease-out transform ${
            loadStep >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Futuristic Micro-Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border-brand-nocturnal-expedition/30 mb-6 group">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-mystic-mint opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-mystic-mint"></span>
            </span>
            <span className="text-[11px] font-mono tracking-wider font-semibold text-brand-arctic-powder/70 group-hover:text-brand-mystic-mint transition-colors duration-300">
              AUGMENX v2.4 PLATFORM ACTIVE
            </span>
          </div>

          {/* Single H1 on the page */}
          <h1 
            id="hero-heading" 
            className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.1] text-brand-arctic-powder"
          >
            Orchestrate AI <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-forsythia via-brand-deep-saffron to-brand-mystic-mint">
              Workflows at Scale
            </span>
          </h1>

          <p 
            className={`mt-6 text-base sm:text-lg text-brand-arctic-powder/75 leading-relaxed max-w-xl transition-all duration-700 delay-100 ease-out ${
              loadStep >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            The premium orchestration engine built to automate enterprise decision pipelines. Integrates secure neural execution networks, real-time analytics, and decentralized machine autonomy in less than 50ms.
          </p>

          {/* CTA Buttons */}
          <div 
            className={`mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-1 w-full sm:w-auto transition-all duration-700 delay-200 ease-out ${
              loadStep >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <MagneticButton
              type="button"
              className="relative px-8 py-4 font-semibold text-[#172B36] bg-brand-forsythia rounded-xl overflow-hidden shadow-lg group flex items-center justify-center gap-3 border border-brand-forsythia/20 w-full sm:w-auto hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              style={{ 
                boxShadow: '0 0 20px rgba(255, 200, 1, 0.25)' 
              }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-brand-forsythia to-brand-deep-saffron opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out" />
              <span className="relative z-10">Start Automating Free</span>
              <svg className="relative z-10 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </MagneticButton>
            
            <MagneticButton
              type="button"
              className="px-8 py-4 font-medium text-brand-arctic-powder hover:text-brand-forsythia rounded-xl border border-brand-arctic-powder/10 hover:border-brand-forsythia/30 bg-brand-nocturnal-expedition/10 hover:bg-brand-nocturnal-expedition/20 flex items-center justify-center gap-2 group w-full sm:w-auto hover:scale-[1.01] transition-all duration-300"
            >
              <span>Schedule Live Demo</span>
              <span className="text-brand-arctic-powder/40 group-hover:text-brand-forsythia transition-colors duration-300 font-mono">-&gt;</span>
            </MagneticButton>
          </div>

          {/* Trust indicators */}
          <div 
            className={`mt-12 pt-8 border-t border-brand-nocturnal-expedition/20 flex flex-col gap-4 w-full transition-all duration-700 delay-300 ease-out ${
              loadStep >= 3 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-arctic-powder/40 font-semibold">
              TRUSTED BY ENGINEERING TEAMS AT
            </span>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 opacity-50">
              <span className="text-xs font-bold font-mono tracking-tighter text-[#F1F6F4]">VERTEX.AI</span>
              <span className="text-xs font-bold tracking-widest text-[#F1F6F4]">NEXUS_SYS</span>
              <span className="text-xs font-bold italic tracking-wide text-[#F1F6F4]">KRYPTON</span>
              <span className="text-xs font-bold tracking-tight text-[#F1F6F4]">CORE_LOGIC</span>
            </div>
          </div>

        </div>

        {/* Right Column: AI Operations Dashboard (Parallax + Staggered Float) */}
        <div 
          className="lg:col-span-6 relative w-full h-[500px] lg:h-[540px] flex items-center justify-center"
          style={{ perspective: 1200 }}
        >
          {/* Dashboard Canvas Wrapper (Parallax rotates on mouse move) - constrained size to keep elements aligned */}
          <div
            className={`w-[85%] max-w-[420px] xl:max-w-[460px] h-[360px] relative transition-all duration-75 ease-out ${
              loadStep >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            style={{
              transformStyle: 'preserve-3d'
            }}
          >
            
            {/* 1. Main Background Board (Base) */}
            <div 
              id="hero-dashboard-board"
              className="w-full h-full rounded-2xl glass-panel glass-panel-glow border-brand-nocturnal-expedition/40 flex flex-col justify-between overflow-hidden shadow-2xl animate-shimmer transition-transform duration-75 ease-out"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Header */}
              <div className="h-10 border-b border-brand-nocturnal-expedition/40 px-4 flex items-center justify-between bg-[#114C5A]/10">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-deep-saffron" />
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-forsythia" />
                  <div className="w-2.5 h-2.5 rounded-full bg-brand-mystic-mint animate-pulse" />
                </div>
                <span className="text-[10px] font-mono text-brand-arctic-powder/40 tracking-wider">
                  SECURE LAYER // WORKFLOW_ACTIVE
                </span>
                <span className="w-2 h-2 rounded-full bg-brand-mystic-mint" />
              </div>

              {/* Central Graph Area */}
              <div className="flex-1 relative p-4 bg-[#172B36]/40 flex items-center justify-center">
                {/* SVG Node Pipeline */}
                <svg className="w-full h-[160px]" viewBox="0 0 400 180">
                  {/* Glowing connecting paths */}
                  <path 
                    d="M 40,90 Q 110,30 180,90 T 320,90" 
                    fill="none" 
                    stroke="rgba(9, 232, 226, 0.15)" 
                    strokeWidth="3" 
                  />
                  <path 
                    d="M 40,90 Q 110,150 180,90 T 320,90" 
                    fill="none" 
                    stroke="rgba(255, 200, 1, 0.15)" 
                    strokeWidth="3" 
                  />
                  
                  {/* Flowing packet dots */}
                  <circle r="4" fill="#09E8E2" style={{ filter: 'drop-shadow(0 0 6px #09E8E2)' }}>
                    <animateMotion dur="4s" repeatCount="indefinite" path="M 40,90 Q 110,30 180,90 T 320,90" />
                  </circle>
                  <circle r="4" fill="#FFC801" style={{ filter: 'drop-shadow(0 0 6px #FFC801)' }}>
                    <animateMotion dur="5s" repeatCount="indefinite" path="M 40,90 Q 110,150 180,90 T 320,90" begin="2s" />
                  </circle>

                  {/* SVG Nodes */}
                  <g transform="translate(40,90)">
                    <circle r="12" fill="#172B36" stroke="#114C5A" strokeWidth="2" />
                    <circle r="5" fill="#09E8E2" />
                    <text x="-25" y="-18" fill="rgba(241, 246, 244, 0.5)" fontSize="9" fontFamily="JetBrains Mono">INPUT</text>
                  </g>
                  
                  <g transform="translate(180,90)">
                    <circle r="16" fill="#172B36" stroke="#FFC801" strokeWidth="2" className="animate-pulse" />
                    {/* Inner spinning gear */}
                    <path d="M-6,-2 L-6,2 L-2,6 L2,6 L6,2 L6,-2 L2,-6 L-2,-6 Z" fill="none" stroke="#FFC801" strokeWidth="1.5" className="origin-center animate-spin" style={{ animationDuration: '6s' }} />
                    <text x="-15" y="-22" fill="rgba(241, 246, 244, 0.5)" fontSize="9" fontFamily="JetBrains Mono">AGENT.CORE</text>
                  </g>

                  <g transform="translate(320,90)">
                    <circle r="12" fill="#172B36" stroke="#FF9932" strokeWidth="2" />
                    <circle r="5" fill="#FF9932" />
                    <text x="-18" y="-18" fill="rgba(241, 246, 244, 0.5)" fontSize="9" fontFamily="JetBrains Mono">OUTPUT</text>
                  </g>
                </svg>
              </div>

              {/* Live terminal/metrics footer */}
              <div className="h-[75px] border-t border-brand-nocturnal-expedition/30 p-2.5 bg-[#114C5A]/10 font-mono text-[9px] text-brand-mystic-mint/80 flex flex-col justify-between">
                {logs.map((log, idx) => (
                  <div key={idx} className={`flex items-center justify-between ${idx === 0 ? 'text-brand-arctic-powder' : 'text-brand-arctic-powder/40'}`}>
                    <span className="truncate">{log}</span>
                    <span className="text-[8px] opacity-60">[{new Date().toLocaleTimeString().split(' ')[0]}]</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Floating Card A: Confidence Score (Top Left, relative z-translate) */}
            <div 
              id="hero-widget-a"
              className={`absolute -top-[25px] -left-[25px] w-[140px] h-[90px] rounded-xl glass-panel border-brand-mystic-mint/20 p-2.5 shadow-lg transition-transform duration-75 ease-out animate-float ${
                loadStep >= 4 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{ transform: 'translateZ(40px)' }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8px] font-mono text-brand-arctic-powder/55 uppercase tracking-wide">Confidence</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-mystic-mint animate-pulse" />
              </div>
              <div className="text-lg font-bold font-mono text-brand-mystic-mint">
                {stats.confidence}%
              </div>
              <div className="w-full bg-[#172B36]/80 h-[3px] rounded-full mt-2 overflow-hidden">
                <div 
                  className="bg-brand-mystic-mint h-full rounded-full transition-all duration-500" 
                  style={{ width: `${stats.confidence}%` }} 
                />
              </div>
              <div className="text-[7px] font-mono text-brand-arctic-powder/35 mt-1">
                Real-time validation
              </div>
            </div>

            {/* 3. Floating Card B: Latency Tracker (Bottom Right, relative z-translate) */}
            <div 
              id="hero-widget-b"
              className={`absolute -bottom-[20px] -right-[25px] w-[150px] h-[95px] rounded-xl glass-panel border-brand-forsythia/20 p-2.5 shadow-lg transition-transform duration-75 ease-out animate-float-delayed ${
                loadStep >= 4 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{ transform: 'translateZ(60px)' }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[8px] font-mono text-brand-arctic-powder/55 uppercase tracking-wide">Avg Latency</span>
                <svg className="w-3 h-3 text-brand-forsythia" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="text-xl font-extrabold font-mono text-brand-forsythia flex items-baseline gap-1">
                {stats.latency} <span className="text-[10px] font-sans text-brand-arctic-powder/40 font-normal">ms</span>
              </div>
              {/* Mini sparkline chart */}
              <div className="flex items-end gap-1 h-5 mt-1.5 opacity-65">
                <div className="w-full bg-[#114C5A] h-[30%] rounded-sm" />
                <div className="w-full bg-[#114C5A] h-[45%] rounded-sm" />
                <div className="w-full bg-[#114C5A] h-[25%] rounded-sm" />
                <div className="w-full bg-brand-forsythia h-[65%] rounded-sm animate-pulse" />
                <div className="w-full bg-[#114C5A] h-[55%] rounded-sm" />
                <div className="w-full bg-[#114C5A] h-[40%] rounded-sm" />
                <div className="w-full bg-brand-forsythia h-[35%] rounded-sm" />
              </div>
            </div>

            {/* 4. Floating Card C: Active Pipeline Scale (Top Right, relative z-translate) */}
            <div 
              id="hero-widget-c"
              className={`absolute -top-[15px] -right-[15px] w-[120px] rounded-lg glass-panel border-brand-deep-saffron/20 p-2 shadow-md transition-transform duration-75 ease-out animate-float-slow ${
                loadStep >= 4 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{ transform: 'translateZ(30px)' }}
            >
              <div className="text-[8px] font-mono text-brand-arctic-powder/40 uppercase tracking-widest">Exec Count</div>
              <div className="text-xs font-bold font-mono text-brand-deep-saffron mt-0.5">
                {stats.execCount.toLocaleString()}
              </div>
            </div>

            {/* 5. Floating Badge: Active Security Mode (Bottom Left, relative z-translate) */}
            <div 
              id="hero-widget-d"
              className={`absolute bottom-[25px] -left-[20px] px-2.5 py-1 rounded-full glass-panel border-brand-mystic-mint/30 shadow-md flex items-center gap-1.5 transition-transform duration-75 ease-out ${
                loadStep >= 4 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{ transform: 'translateZ(50px)' }}
            >
              <span className="w-1 h-1 rounded-full bg-brand-mystic-mint animate-ping" />
              <span className="text-[8px] font-mono tracking-wider font-semibold text-brand-arctic-powder/80">TLS SECURE</span>
            </div>

          </div>
        </div>

      </div>

      {/* Hero bottom transition indicator (encourages scrolling) */}
      <div 
        className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-1000 delay-500 ${
          loadStep >= 3 ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="text-[10px] font-mono text-brand-arctic-powder/30 tracking-widest uppercase">
          Explore Platform Architecture
        </span>
        <div className="w-[1.5px] h-10 bg-gradient-to-b from-brand-mystic-mint via-brand-nocturnal-expedition to-transparent relative overflow-hidden">
          {/* Scroll down animated light beam */}
          <div className="absolute top-0 left-0 right-0 h-4 bg-brand-mystic-mint animate-bounce" style={{ animationDuration: '2s' }} />
        </div>
      </div>
    </section>
  );
};
export default Hero;
