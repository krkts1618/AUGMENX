import React from 'react';

export const BackgroundEffects: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-50 w-full h-full overflow-hidden bg-[#172B36] pointer-events-none">
      {/* 1. Base Grid Layer */}
      <div className="absolute inset-0 w-full h-full grid-bg opacity-[0.25]" />

      {/* 2. Large Ambient Radial Glows (Slow drifting & pulsing via CSS transforms) */}
      <div 
        className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full radial-glow-teal opacity-40 blur-[80px] animate-slow-drift" 
        style={{ animationDuration: '25s' }}
      />
      <div 
        className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full radial-glow-teal opacity-30 blur-[100px] animate-slow-drift" 
        style={{ animationDuration: '30s', animationDelay: '-5s' }}
      />

      {/* 3. Accent Glows (Mystic Mint, Forsythia, Deep Saffron) */}
      <div 
        className="absolute top-[20%] right-[10%] w-[35%] h-[35%] rounded-full radial-glow-mint opacity-20 blur-[90px] animate-slow-drift"
        style={{ animationDuration: '22s', animationDelay: '-8s' }}
      />
      <div 
        className="absolute bottom-[20%] left-[15%] w-[30%] h-[30%] rounded-full radial-glow-saffron opacity-[0.12] blur-[80px] animate-slow-drift"
        style={{ animationDuration: '28s', animationDelay: '-12s' }}
      />
      <div 
        className="absolute top-[50%] left-[40%] w-[25%] h-[25%] rounded-full radial-glow-gold opacity-[0.08] blur-[70px] animate-slow-drift"
        style={{ animationDuration: '18s', animationDelay: '-3s' }}
      />

      {/* 4. Tiny pulsing background intersections/stars */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-[15%] left-[25%] w-1 h-1 rounded-full bg-brand-mystic-mint animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-[35%] left-[75%] w-[1.5px] h-[1.5px] rounded-full bg-brand-forsythia animate-pulse-glow" style={{ animationDelay: '1.2s' }} />
        <div className="absolute top-[65%] left-[15%] w-1 h-1 rounded-full bg-brand-deep-saffron animate-pulse-glow" style={{ animationDelay: '2.5s' }} />
        <div className="absolute top-[80%] left-[60%] w-1 h-1 rounded-full bg-brand-mystic-mint animate-pulse-glow" style={{ animationDelay: '1.8s' }} />
      </div>
    </div>
  );
};
export default BackgroundEffects;
