import React from 'react';
import MagneticButton from './MagneticButton';
import ScrollReveal from './ScrollReveal';

export const CTASection: React.FC = () => {
  return (
    <section 
      id="contact"
      className="relative py-28 px-6 text-center max-w-7xl mx-auto overflow-hidden border-t border-[#114C5A]/15 bg-gradient-to-b from-[#172B36] to-[#114C5A]/10"
      aria-labelledby="cta-heading"
    >
      {/* Immersive animated gradient glows & particles specifically inside CTA */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[50%] h-[50%] rounded-full radial-glow-teal opacity-20 blur-[90px] animate-slow-drift" style={{ animationDuration: '18s' }} />
        <div className="absolute bottom-[10%] right-[10%] w-[45%] h-[45%] rounded-full radial-glow-saffron opacity-[0.08] blur-[80px] animate-slow-drift" style={{ animationDuration: '24s', animationDelay: '-4s' }} />
        <div className="absolute top-[40%] left-[35%] w-[30%] h-[30%] rounded-full radial-glow-gold opacity-[0.05] blur-[70px] animate-slow-drift" style={{ animationDuration: '16s', animationDelay: '-8s' }} />
        
        {/* Subtle grid pattern overlay restricted to CTA */}
        <div className="absolute inset-0 grid-bg opacity-[0.12]" />
      </div>

      <ScrollReveal className="max-w-3xl mx-auto flex flex-col items-center gap-8 relative z-10">
        <span className="text-[10px] font-mono tracking-[0.25em] font-semibold text-brand-mystic-mint uppercase">
          CENTRAL NEURAL ORCHESTRATOR
        </span>
        
        <h2 
          id="cta-heading" 
          className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight text-brand-arctic-powder"
        >
          Transform Your Enterprise Operations Through Autonomy
        </h2>
        
        <p className="text-sm sm:text-base text-brand-arctic-powder/75 leading-relaxed max-w-xl">
          Coordinate distributed agents, integrate legacy datasets, and scale secure workflows with military-grade safety in under 50ms.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-1 w-full sm:w-auto mt-2">
          <MagneticButton
            type="button"
            className="w-full sm:w-auto px-8 py-4 font-semibold text-[#172B36] bg-brand-forsythia rounded-xl shadow-lg hover:bg-brand-deep-saffron transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group flex items-center justify-center gap-3 border border-brand-forsythia/20"
            style={{ boxShadow: '0 0 20px rgba(255, 200, 1, 0.25)' }}
          >
            <span className="relative z-10">Start Orchestrating Free</span>
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </MagneticButton>
          
          <MagneticButton
            type="button"
            className="w-full sm:w-auto px-8 py-4 font-medium text-brand-arctic-powder hover:text-brand-forsythia rounded-xl border border-brand-arctic-powder/10 hover:border-brand-forsythia/30 bg-brand-nocturnal-expedition/10 hover:bg-brand-nocturnal-expedition/20 transition-all duration-300 flex items-center justify-center gap-2 group hover:scale-[1.01]"
          >
            <span>Schedule Customized Demo</span>
            <span className="text-brand-arctic-powder/40 group-hover:text-brand-forsythia transition-colors duration-300 font-mono">-&gt;</span>
          </MagneticButton>
        </div>
      </ScrollReveal>
    </section>
  );
};
export default CTASection;
