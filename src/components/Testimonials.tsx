import React, { useState, useEffect, useRef } from 'react';
import { reviews } from '../config/testimonials';
import ScrollReveal from './ScrollReveal';

export const Testimonials: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % reviews.length);
    }, 5000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    if (!isHovered) {
      startTimer();
    } else {
      stopTimer();
    }
    return () => stopTimer();
  }, [isHovered]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id="resources"
      className="relative py-24 px-6 max-w-4xl mx-auto overflow-hidden group"
      aria-label="Client testimonials"
    >
      {/* Background adapted lighting */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full blur-[80px] opacity-15 pointer-events-none transition-all duration-1000 ease-out" 
        style={{
          background: activeSlide === 0 
            ? 'radial-gradient(circle, #09E8E2 0%, transparent 70%)' 
            : activeSlide === 1 
            ? 'radial-gradient(circle, #FFC801 0%, transparent 70%)' 
            : 'radial-gradient(circle, #FF9932 0%, transparent 70%)'
        }}
      />

      <ScrollReveal className="flex flex-col items-center gap-12 text-center relative z-10">
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] font-mono tracking-[0.25em] font-semibold text-brand-mystic-mint uppercase">
            ENTERPRISE VALIDATION
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-arctic-powder">
            Proven Outcomes at Scale
          </h2>
        </div>
 
        {/* Testimonials Slider Track Wrapper (Removed px padding to prevent bleeding) */}
        <div className="relative w-full overflow-hidden rounded-2xl glass-panel border-brand-nocturnal-expedition/40 py-10 md:py-14 shadow-2xl animate-shimmer text-left">
          <div 
            className="flex transition-transform duration-500 ease-out w-full"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {reviews.map((review) => {
              const isActive = activeSlide === review.id;
              return (
                <div 
                  key={review.id}
                  className={`w-full shrink-0 flex flex-col gap-6 text-left select-none px-8 md:px-14 transition-all duration-700 ${
                    isActive ? 'opacity-100 scale-100' : 'opacity-20 scale-95 blur-[1px]'
                  }`}
                >
                  {/* Testimonial Quote */}
                  <blockquote className="text-base sm:text-lg text-brand-arctic-powder/90 font-medium italic leading-relaxed">
                    "{review.quote}"
                  </blockquote>
 
                  {/* Author Credentials & Fictional Logo */}
                  <div className="flex items-center justify-between border-t border-brand-nocturnal-expedition/20 pt-6 mt-2">
                    <div className="flex items-center gap-4">
                      {/* Styled Avatar circle */}
                      <div className="w-12 h-12 rounded-full bg-brand-nocturnal-expedition/30 border border-brand-mystic-mint/20 flex items-center justify-center font-mono font-bold text-brand-mystic-mint text-lg">
                        {review.avatarChar}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-brand-arctic-powder">{review.name}</div>
                        <div className="text-xs text-brand-arctic-powder/45 font-medium mt-0.5">{review.role}</div>
                      </div>
                    </div>
 
                    {/* Partner Fictional Logo Brand */}
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#114C5A]/10 border border-brand-nocturnal-expedition/30 flex items-center justify-center font-mono font-black text-xs text-brand-forsythia">
                        {review.logoChar}
                      </div>
                      <span className="text-xs font-mono text-brand-arctic-powder/40 font-semibold uppercase tracking-wider hidden sm:inline">
                        {review.org}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
 
          {/* Carousel Navigation buttons (visible on slider hover) */}
          <div className="absolute right-4 bottom-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
            <button
              onClick={handlePrev}
              type="button"
              className="w-8 h-8 rounded-lg border border-brand-nocturnal-expedition/40 hover:border-brand-mystic-mint/30 bg-[#172B36]/60 hover:bg-[#172B36] flex items-center justify-center text-brand-arctic-powder/60 hover:text-brand-mystic-mint transition-colors duration-300"
              aria-label="Previous testimonial"
            >
              &#9666;
            </button>
            <button
              onClick={handleNext}
              type="button"
              className="w-8 h-8 rounded-lg border border-brand-nocturnal-expedition/40 hover:border-brand-mystic-mint/30 bg-[#172B36]/60 hover:bg-[#172B36] flex items-center justify-center text-brand-arctic-powder/60 hover:text-brand-mystic-mint transition-colors duration-300"
              aria-label="Next testimonial"
            >
              &#9656;
            </button>
          </div>
 
          {/* Slide Indicator Dots */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-4 flex items-center gap-1.5 z-10">
            {reviews.map((review) => (
              <button
                key={review.id}
                onClick={() => setActiveSlide(review.id)}
                type="button"
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === review.id ? 'bg-brand-mystic-mint w-4' : 'bg-brand-nocturnal-expedition/40'
                }`}
                aria-label={`Go to slide ${review.id + 1}`}
                aria-current={activeSlide === review.id ? 'true' : 'false'}
              />
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
export default Testimonials;
