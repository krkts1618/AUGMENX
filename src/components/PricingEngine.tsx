import React, { useState, useEffect, useRef } from 'react';
import { plans, currencies, ANNUAL_DISCOUNT } from '../config/pricing';
import type { CurrencyConfig } from '../config/pricing';
import ScrollReveal from './ScrollReveal';

export const PricingEngine: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyConfig>(currencies[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [revealedFeatures, setRevealedFeatures] = useState<boolean>(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const pricingSectionRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // IntersectionObserver to sequentially trigger feature checks reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealedFeatures(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (pricingSectionRef.current) {
      observer.observe(pricingSectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Dynamically calculate individual tier rates
  const calculatePrice = (baseRate: number) => {
    let rate = baseRate;
    if (billingCycle === 'annual') {
      rate = baseRate * ANNUAL_DISCOUNT;
    }
    // Multiply by currency rate and regional PPP tariff coefficient
    const calculated = rate * selectedCurrency.multiplier * selectedCurrency.tariffCoefficient;
    return Math.round(calculated);
  };

  const calculateAnnualTotal = (baseRate: number) => {
    const total = baseRate * 12 * ANNUAL_DISCOUNT * selectedCurrency.multiplier * selectedCurrency.tariffCoefficient;
    return Math.round(total);
  };

  const calculateSavings = (baseRate: number) => {
    const monthlyTotal = baseRate * 12 * selectedCurrency.multiplier * selectedCurrency.tariffCoefficient;
    const annualTotal = baseRate * 12 * ANNUAL_DISCOUNT * selectedCurrency.multiplier * selectedCurrency.tariffCoefficient;
    return Math.round(monthlyTotal - annualTotal);
  };

  return (
    <section 
      ref={pricingSectionRef}
      id="pricing" 
      className="relative py-24 px-6 border-t border-[#114C5A]/15 bg-gradient-to-b from-[#114C5A]/5 to-[#172B36] max-w-7xl mx-auto overflow-hidden"
      aria-labelledby="pricing-heading"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-[20%] right-[-10%] w-[380px] h-[380px] rounded-full radial-glow-gold opacity-10 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] rounded-full radial-glow-teal opacity-25 blur-[100px] pointer-events-none" />

      <div className="flex flex-col items-center gap-12 relative z-10">
        
        {/* Header content */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-[10px] font-mono tracking-[0.25em] font-semibold text-brand-forsythia uppercase">
            FLEXIBLE SCALE TARIFFS
          </span>
          <h2 id="pricing-heading" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-arctic-powder">
            Transparent Pricing Built For Growth
          </h2>
          <p className="text-sm text-brand-arctic-powder/60 max-w-lg mt-2 leading-relaxed">
            Select the processing capacity and SLA response limits tailored to your enterprise systems. No hidden costs.
          </p>
        </div>

        {/* Pricing Controls: Billing Selector & Currency Selector */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* 1. Gliding Segmented Control for Billing Cycle */}
          <div className="relative p-1 bg-brand-nocturnal-expedition/30 border border-brand-nocturnal-expedition/40 rounded-xl flex items-center w-[280px]">
            {/* Sliding backdrop indicator */}
            <div 
              className={`absolute top-1 bottom-1 w-[136px] bg-brand-nocturnal-expedition/90 border border-brand-mystic-mint/15 rounded-lg shadow-md transition-all duration-300 ease-out ${
                billingCycle === 'annual' ? 'translate-x-[137px]' : 'translate-x-0'
              }`}
            />
            <button
              onClick={() => setBillingCycle('monthly')}
              type="button"
              className={`w-1/2 py-2 text-xs font-semibold z-10 transition-colors duration-300 ${
                billingCycle === 'monthly' ? 'text-brand-mystic-mint' : 'text-brand-arctic-powder/55 hover:text-brand-arctic-powder'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              type="button"
              className={`w-1/2 py-2 text-xs font-semibold z-10 transition-colors duration-300 flex items-center justify-center gap-1.5 ${
                billingCycle === 'annual' ? 'text-brand-mystic-mint' : 'text-brand-arctic-powder/55 hover:text-brand-arctic-powder'
              }`}
            >
              Annual Billing
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-forsythia text-[#172B36] font-bold font-sans">
                -20%
              </span>
            </button>
          </div>

          {/* 2. Glassmorphism Dropdown for Currencies */}
          <div ref={dropdownRef} className="relative w-[120px]">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  setDropdownOpen(true);
                }
              }}
              type="button"
              className="w-full px-4 py-3 rounded-xl glass-panel border-brand-nocturnal-expedition/40 flex items-center justify-between text-xs font-bold text-brand-arctic-powder hover:border-brand-mystic-mint/30 hover:shadow-[0_0_10px_rgba(9,232,226,0.1)] transition-all duration-300"
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
            >
              <span>{selectedCurrency.code}</span>
              <span className="text-[9px] opacity-50">&nbsp;&#9662;</span>
            </button>

            {dropdownOpen && (
              <ul 
                className="absolute left-0 right-0 mt-1.5 z-20 rounded-xl glass-panel border-brand-nocturnal-expedition/40 shadow-xl overflow-hidden animate-fade-in"
                role="listbox"
              >
                {currencies.map((curr) => (
                  <li key={curr.code}>
                    <button
                      onClick={() => {
                        setSelectedCurrency(curr);
                        setDropdownOpen(false);
                      }}
                      type="button"
                      className={`w-full px-4 py-2.5 text-left text-xs font-medium transition-colors duration-300 flex items-center justify-between ${
                        selectedCurrency.code === curr.code 
                          ? 'bg-brand-mystic-mint/15 text-brand-mystic-mint font-bold' 
                          : 'hover:bg-brand-nocturnal-expedition/30 text-brand-arctic-powder/75'
                      }`}
                    >
                      <span>{curr.code}</span>
                      <span className="opacity-55">({curr.symbol})</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Pricing Cards Grid wrapped in ScrollReveal */}
        <ScrollReveal className="w-full">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-4">
            {plans.map((plan) => {
              const calculatedPrice = calculatePrice(plan.baseRateMonthly);
              const isRecommended = plan.id === 'growth';

              return (
                <div
                  key={plan.id}
                  className={`group rounded-2xl p-8 flex flex-col justify-between items-stretch gap-6 relative transition-all duration-300 hover:-translate-y-1.5 animate-shimmer ${
                    isRecommended 
                      ? 'animated-gradient-border shadow-[0_12px_40px_-10px_rgba(255,200,1,0.15)]' 
                      : 'glass-panel border border-brand-nocturnal-expedition/30 hover:border-brand-nocturnal-expedition/60 hover:shadow-lg'
                  }`}
                >
                  {/* Visual Accent Badge for Growth */}
                  {isRecommended && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-brand-forsythia to-brand-deep-saffron text-[9px] font-black font-sans tracking-wider text-[#172B36] uppercase shadow-md z-10">
                      {plan.badge}
                    </span>
                  )}

                  {/* Upper card area */}
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-sm font-mono tracking-wider font-semibold text-brand-arctic-powder/50 uppercase">
                      {plan.name}
                    </h3>
                    
                    <div className="min-h-[110px] flex flex-col justify-end">
                      {/* Dynamic animating pricing displays */}
                      <div className="flex items-baseline gap-1 mt-4 h-[60px] items-center">
                        <span 
                          key={`${selectedCurrency.code}-${billingCycle}`}
                          className="text-4xl sm:text-5xl font-extrabold font-mono tracking-tight text-brand-arctic-powder inline-block animate-fade-in-up"
                        >
                          {selectedCurrency.symbol}{calculatedPrice.toLocaleString()}
                        </span>
                        <span className="text-xs font-sans text-brand-arctic-powder/45">/mo</span>
                      </div>

                      <div className="min-h-[35px] flex flex-col justify-center">
                        {billingCycle === 'annual' ? (
                          <div className="flex flex-col">
                            <span className="text-[10px] font-mono text-brand-mystic-mint leading-tight">
                              Billed {selectedCurrency.symbol}{calculateAnnualTotal(plan.baseRateMonthly).toLocaleString()}/yr
                            </span>
                            <span className="text-[9px] font-sans text-brand-forsythia font-bold leading-tight mt-0.5">
                              Save {selectedCurrency.symbol}{calculateSavings(plan.baseRateMonthly).toLocaleString()}/yr
                            </span>
                          </div>
                        ) : (
                          <span className="text-[10px] font-mono text-brand-arctic-powder/25 leading-tight">
                            Billed monthly
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Feature categories */}
                  <div className="w-full border-t border-brand-nocturnal-expedition/20 pt-6 flex flex-col gap-4">
                    {Object.entries(plan.features).map(([key, val], fIdx) => (
                      <div 
                        key={key} 
                        className={`flex items-center gap-3 transition-opacity duration-700 ${
                          revealedFeatures ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{ transitionDelay: `${fIdx * 50}ms` }}
                      >
                        {/* Custom SVG Checkmark */}
                        <svg 
                          viewBox="0 0 24 24" 
                          className={`w-4 h-4 fill-none stroke-[2.5] shrink-0 transition-transform duration-500 ${
                            revealedFeatures ? 'scale-100 rotate-0' : 'scale-0 -rotate-45'
                          }`}
                          style={{ stroke: isRecommended ? '#FFC801' : '#09E8E2' }}
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span className="text-xs text-brand-arctic-powder/75 tracking-wide leading-tight">
                          {val}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Call-to-action button */}
                  <button
                    type="button"
                    className={`w-full py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 active:scale-[0.98] ${
                      isRecommended 
                        ? 'bg-brand-forsythia text-[#172B36] hover:bg-brand-deep-saffron shadow-lg hover:shadow-brand-forsythia/10' 
                        : 'border border-brand-arctic-powder/10 hover:border-brand-mystic-mint/30 bg-brand-nocturnal-expedition/10 hover:bg-[#114C5A]/10 text-brand-arctic-powder hover:text-brand-mystic-mint'
                    }`}
                  >
                    Configure {plan.name}
                  </button>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
export default PricingEngine;
