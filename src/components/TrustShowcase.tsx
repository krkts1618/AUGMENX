import React, { useEffect, useRef, useState } from 'react';

const partners = [
  { name: 'NovaTech Systems', logo: 'NVA' },
  { name: 'Quantum Grid', logo: 'QGRD' },
  { name: 'HyperFlow Industries', logo: 'HYPF' },
  { name: 'Orion Dynamics', logo: 'ORN' },
  { name: 'Vertex Intelligence', logo: 'VTX' },
  { name: 'Polaris Cloud', logo: 'PLRS' },
];

export const TrustShowcase: React.FC = () => {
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
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative py-16 border-t border-[#114C5A]/10 bg-gradient-to-b from-[#172B36] to-[#114C5A]/5 px-6"
      aria-label="Trusted partners"
    >
      <div 
        className={`max-w-7xl mx-auto flex flex-col items-center gap-8 transition-all duration-1000 ease-out transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <span className="text-[10px] font-mono tracking-[0.25em] font-semibold text-brand-arctic-powder/40 uppercase">
          Trusted by Innovative Technology Leaders
        </span>
        
        <div className="w-full grid grid-cols-2 md:grid-cols-6 gap-6 items-center justify-items-center">
          {partners.map((partner, idx) => (
            <div 
              key={partner.name}
              className="flex items-center gap-2 group cursor-default transition-all duration-300 hover:scale-[1.02]"
              style={{ transitionDelay: `${idx * 75}ms` }}
            >
              <div 
                className="w-10 h-10 rounded-lg glass-panel flex items-center justify-center border-brand-nocturnal-expedition/30 transition-all duration-500 group-hover:border-brand-mystic-mint/40 group-hover:shadow-[0_0_15px_rgba(9,232,226,0.15)]"
              >
                {/* Monochromatic geometric SVGs for fictional companies */}
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-[2] stroke-brand-arctic-powder/50 group-hover:stroke-brand-mystic-mint transition-colors duration-300">
                  {idx === 0 && <polygon points="12,2 22,22 2,22" />}
                  {idx === 1 && <rect x="3" y="3" width="18" height="18" rx="2" />}
                  {idx === 2 && <circle cx="12" cy="12" r="9" />}
                  {idx === 3 && <path d="M12,2 L2,12 L12,22 L22,12 Z" />}
                  {idx === 4 && <path d="M12,2 L22,8 L22,16 L12,22 L2,16 L2,8 Z" />}
                  {idx === 5 && <path d="M4,15 C4,10 8,6 12,6 C16,6 20,10 20,15 Z" />}
                </svg>
              </div>
              <span className="text-xs font-mono text-brand-arctic-powder/55 group-hover:text-brand-arctic-powder transition-colors duration-300 tracking-wide font-medium">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default TrustShowcase;
