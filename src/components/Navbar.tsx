import React, { useState, useEffect, useRef } from 'react';
import MagneticButton from './MagneticButton';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Scroll Spy state
  const [activeSection, setActiveSection] = useState('');

  // Logo Clicks state (5 clicks in 3 seconds triggers Developer Mode modal)
  const [logoClicks, setLogoClicks] = useState<number[]>([]);
  const [isDevModalOpen, setIsDevModalOpen] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { name: 'Platform', href: '#platform' },
    { name: 'Features', href: '#features' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Developers', href: '#developers' },
    { name: 'Resources', href: '#resources' },
    { name: 'Contact', href: '#contact' },
  ];

  // 1. Scroll Spy logic
  useEffect(() => {
    const handleScroll = () => {
      // Toggle nav background glassmorphism
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check which section is in view
      const scrollPosition = window.scrollY + 120; // offset for nav height
      const sections = navLinks.map(link => document.querySelector(link.href));
      
      let currentSection = '';
      sections.forEach((sec) => {
        if (!sec) return;
        const top = (sec as HTMLElement).offsetTop;
        const height = (sec as HTMLElement).offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          currentSection = sec.id;
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Logo Clicks logic for easter egg
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const now = Date.now();
    const cleanClicks = [...logoClicks, now].filter(t => now - t < 3000);
    setLogoClicks(cleanClicks);

    if (cleanClicks.length >= 5) {
      setIsDevModalOpen(true);
      setLogoClicks([]); // reset
    }
  };

  // Keyboard accessibility: Close dev modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDevModalOpen(false);
      }
    };
    if (isDevModalOpen) {
      document.addEventListener('keydown', handleKeyDown);
      modalRef.current?.focus();
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isDevModalOpen]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isScrolled 
          ? 'glass-nav py-3 shadow-lg' 
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between" aria-label="Global Navigation">
        {/* Left Side: Logo (Click 5 times for Easter Egg) */}
        <a 
          href="#" 
          onClick={handleLogoClick}
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-forsythia rounded-md"
          aria-label="AugMenX Home - Click five times quickly to open diagnostic core"
        >
          <div className="relative w-9 h-9 flex items-center justify-between">
            <svg 
              viewBox="0 0 40 40" 
              className="w-full h-full fill-none stroke-[2] transition-transform duration-500 group-hover:rotate-90"
              style={{ filter: 'drop-shadow(0 0 4px rgba(9, 232, 226, 0.4))' }}
            >
              <polygon 
                points="20,2 37,12 37,28 20,38 3,28 3,12" 
                stroke="#114C5A" 
                className="transition-colors duration-300 group-hover:stroke-brand-mystic-mint"
              />
              <polygon 
                points="20,10 30,20 20,30 10,20" 
                stroke="#FFC801" 
                className="transition-colors duration-300 group-hover:stroke-brand-deep-saffron"
              />
              <circle 
                cx="20" 
                cy="20" 
                r="3" 
                fill="#09E8E2" 
                className="animate-pulse" 
              />
            </svg>
          </div>
          <span 
            className="text-lg font-bold font-mono tracking-wider text-[#F1F6F4] group-hover:text-brand-mystic-mint transition-colors duration-300"
          >
            AUG<span className="text-brand-forsythia font-sans font-extrabold">MEN</span><span className="text-brand-mystic-mint font-mono font-normal">X</span>
          </span>
        </a>

        {/* Center: Links (Hidden on mobile) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isLinkActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative text-sm font-medium tracking-wide transition-all duration-300 group py-1 ${
                  isLinkActive ? 'text-brand-mystic-mint font-bold' : 'text-[#F1F6F4]/75 hover:text-[#F1F6F4]'
                }`}
              >
                <span className="block transform group-hover:-translate-y-[2px] transition-transform duration-300">
                  {link.name}
                </span>
                {/* Premium underline slide effect */}
                <span 
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-brand-mystic-mint to-brand-forsythia transition-all duration-300 ${
                    isLinkActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} 
                />
              </a>
            );
          })}
        </div>

        {/* Right: Actions */}
        <div className="hidden md:flex items-center gap-1">
          <MagneticButton
            type="button"
            className="px-4 py-2 text-sm font-medium text-[#F1F6F4]/90 hover:text-brand-forsythia border border-[#F1F6F4]/10 hover:border-brand-forsythia/30 rounded-lg transition-all duration-300 bg-[#114C5A]/10 hover:bg-[#114C5A]/20"
          >
            Book Demo
          </MagneticButton>
          <MagneticButton
            type="button"
            className="px-5 py-2 text-sm font-medium text-[#172B36] bg-brand-forsythia hover:bg-brand-deep-saffron rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] border border-transparent hover:border-brand-forsythia/20"
          >
            Start Free
          </MagneticButton>
        </div>

        {/* Mobile menu trigger */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            type="button"
            className="p-2 text-[#F1F6F4] hover:text-brand-mystic-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mystic-mint rounded-lg transition-colors duration-300"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between items-end">
              <span 
                className={`h-[2px] bg-current transition-all duration-300 rounded-full ${
                  isMobileMenuOpen ? 'w-6 rotate-45 translate-y-[9px]' : 'w-6'
                }`} 
              />
              <span 
                className={`h-[2px] bg-current transition-all duration-300 rounded-full ${
                  isMobileMenuOpen ? 'opacity-0 w-0' : 'w-4'
                }`} 
              />
              <span 
                className={`h-[2px] bg-current transition-all duration-300 rounded-full ${
                  isMobileMenuOpen ? 'w-6 -rotate-45 -translate-y-[9px]' : 'w-5'
                }`} 
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        id="mobile-navigation"
        className={`fixed inset-x-0 top-[61px] bottom-0 z-40 bg-[#172B36]/98 backdrop-blur-2xl border-t border-brand-nocturnal-expedition/30 md:hidden transition-all duration-500 ease-in-out ${
          isMobileMenuOpen 
            ? 'opacity-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full px-6 py-8 justify-between">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => {
              const isLinkActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-lg font-mono py-2 border-b border-brand-nocturnal-expedition/10 flex items-center justify-between group ${
                    isLinkActive ? 'text-brand-mystic-mint font-bold' : 'text-[#F1F6F4]/90 hover:text-brand-mystic-mint'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className="text-brand-forsythia opacity-0 group-hover:opacity-100 transition-opacity duration-300">&rarr;</span>
                </a>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 mb-16">
            <button 
              type="button"
              className="w-full py-3.5 text-center font-medium border border-[#F1F6F4]/10 hover:border-brand-forsythia/30 rounded-xl bg-[#114C5A]/10 text-[#F1F6F4] hover:text-brand-forsythia transition-all duration-300"
            >
              Book Demo
            </button>
            <button 
              type="button"
              className="w-full py-3.5 text-center font-semibold bg-brand-forsythia text-[#172B36] rounded-xl shadow-lg hover:bg-brand-deep-saffron transition-all duration-300"
            >
              Start Free
            </button>
          </div>
        </div>
      </div>

      {/* 🚀 HIDDEN EASTER EGG: DEVELOPER SYSTEM TERMINAL DIAGNOSTICS MODAL */}
      {isDevModalOpen && (
        <div 
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dev-modal-title"
        >
          <div 
            ref={modalRef}
            tabIndex={-1}
            className="w-full max-w-xl rounded-2xl glass-panel border-brand-mystic-mint/30 shadow-[0_0_50px_rgba(9,232,226,0.2)] p-6 bg-[#030307]/90 font-mono text-xs text-brand-mystic-mint relative focus:outline-none overflow-hidden"
          >
            {/* Header Terminal Controls */}
            <div className="flex items-center justify-between border-b border-brand-nocturnal-expedition/30 pb-3 mb-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-deep-saffron" />
                <span className="w-2.5 h-2.5 rounded-full bg-brand-forsythia" />
                <span className="w-2.5 h-2.5 rounded-full bg-brand-mystic-mint animate-pulse" />
                <span className="text-[10px] text-brand-arctic-powder/40 ml-2">diagnostic_core_shell.sh</span>
              </div>
              <button
                onClick={() => setIsDevModalOpen(false)}
                type="button"
                className="px-2 py-1 rounded border border-brand-mystic-mint/30 text-[9px] hover:bg-brand-mystic-mint/10 text-brand-mystic-mint font-bold transition-all duration-300 focus:ring-1 focus:ring-brand-mystic-mint"
                aria-label="Close terminal diagnostic"
              >
                ESC // CLOSE
              </button>
            </div>

            {/* Terminal Specs Body */}
            <div className="flex flex-col gap-3 text-left">
              <div className="text-brand-forsythia text-sm font-bold flex items-center gap-2">
                <span>🤖</span>
                <span id="dev-modal-title">AUGMENX SYSTEM STATUS DIAGNOSTICS</span>
              </div>
              
              <div className="h-[1px] bg-brand-nocturnal-expedition/30 my-1" />

              <div className="grid grid-cols-3 gap-y-2 text-brand-arctic-powder/75">
                <span className="text-brand-arctic-powder/35">AI Core Status:</span>
                <span className="col-span-2 text-brand-mystic-mint font-bold">[ READY ]</span>

                <span className="text-brand-arctic-powder/35">Version:</span>
                <span className="col-span-2">2.4.0-stable</span>

                <span className="text-brand-arctic-powder/35">Engine State:</span>
                <span className="col-span-2 text-brand-forsythia font-semibold">STABLE // HIGH-AVAILABILITY</span>

                <span className="text-brand-arctic-powder/35">Active AI Agents:</span>
                <span className="col-span-2 text-brand-mystic-mint">14 Nodes Running</span>

                <span className="text-brand-arctic-powder/35">Uptime:</span>
                <span className="col-span-2">498.42 hrs (99.999% SLA SLA)</span>

                <span className="text-brand-arctic-powder/35">Neural Latency:</span>
                <span className="col-span-2">12ms (average batch load)</span>

                <span className="text-brand-arctic-powder/35">System Health:</span>
                <span className="col-span-2 text-[#4ade80]">100% SECURE</span>
              </div>

              <div className="h-[1px] bg-brand-nocturnal-expedition/30 my-1" />

              <div className="text-[10px] text-brand-arctic-powder/40 leading-relaxed font-mono">
                $ init_tensor_negotiator<br />
                <span className="text-brand-mystic-mint/60">&gt; Authenticating cryptographic keys... OK.</span><br />
                <span className="text-brand-mystic-mint/60">&gt; Exposing localhost pipelines... Active.</span><br />
                <span className="text-brand-forsythia/60">&gt; Warning: purchasing power regional tariff active.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
export default Navbar;
