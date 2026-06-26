import React, { useEffect, useRef, useState } from 'react';

interface MetricItem {
  label: string;
  suffix: string;
  targetValue: number;
  decimals: number;
  format: (val: number, decimals: number) => string;
}

const metrics: MetricItem[] = [
  { 
    label: 'Workflows Executed Daily', 
    suffix: 'M+', 
    targetValue: 15.2, 
    decimals: 1,
    format: (val, dec) => val.toFixed(dec)
  },
  { 
    label: 'Enterprise Partners', 
    suffix: 'K+', 
    targetValue: 4.8, 
    decimals: 1,
    format: (val, dec) => val.toFixed(dec)
  },
  { 
    label: 'Processed Event Queries', 
    suffix: 'B+', 
    targetValue: 890, 
    decimals: 0,
    format: (val, dec) => val.toFixed(dec)
  },
  { 
    label: 'Avg Processing Latency', 
    suffix: 'ms', 
    targetValue: 12, 
    decimals: 0,
    format: (val, dec) => val.toFixed(dec)
  },
  { 
    label: 'Platform Uptime SLA', 
    suffix: '%', 
    targetValue: 99.999, 
    decimals: 3,
    format: (val, dec) => val.toFixed(dec)
  },
  { 
    label: 'Global Node Clusters', 
    suffix: '', 
    targetValue: 642, 
    decimals: 0,
    format: (val, dec) => val.toFixed(dec)
  },
];

export const LiveMetrics: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [values, setValues] = useState<number[]>(metrics.map(() => 0));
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

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds animation
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Cubic ease-out curve
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      const currentValues = metrics.map((metric) => {
        return metric.targetValue * easeProgress;
      });

      setValues(currentValues);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setValues(metrics.map(m => m.targetValue));
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible]);

  return (
    <section 
      ref={containerRef}
      id="solutions"
      className="relative py-24 px-6 max-w-7xl mx-auto overflow-hidden"
      aria-label="Platform metrics"
    >
      {/* Background soft lighting */}
      <div className="absolute top-[30%] left-[20%] w-[350px] h-[350px] rounded-full radial-glow-teal opacity-20 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] rounded-full radial-glow-mint opacity-10 blur-[80px] pointer-events-none" />

      <div className="flex flex-col items-center gap-12 text-center relative z-10">
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] font-mono tracking-[0.25em] font-semibold text-brand-mystic-mint uppercase">
            LIVE METRIC INFRASTRUCTURE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-arctic-powder">
            Scale That Drives Enterprise Autonomy
          </h2>
          <p className="text-sm text-brand-arctic-powder/60 max-w-lg mt-2 leading-relaxed">
            Real-time telemetry measuring processing volume, execution latency, and cluster state across the global AugMenX neural node array.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {metrics.map((metric, idx) => (
            <div 
              key={metric.label}
              className="group rounded-2xl glass-panel glass-panel-glow border-brand-nocturnal-expedition/30 p-8 flex flex-col justify-between items-start text-left cursor-default hover:border-brand-mystic-mint/30 hover:scale-[1.01] transition-all duration-300"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <span className="text-[10px] font-mono tracking-wider font-semibold text-brand-arctic-powder/45 uppercase mb-6 block">
                METRIC_INDEX // 0{idx + 1}
              </span>
              
              <div className="flex flex-col mb-4">
                <span className="text-4xl sm:text-5xl font-extrabold font-mono tracking-tight text-brand-arctic-powder group-hover:text-brand-mystic-mint transition-colors duration-300">
                  {metric.format(values[idx], metric.decimals)}
                  <span className="text-brand-forsythia font-sans font-medium text-2xl sm:text-3xl ml-1">
                    {metric.suffix}
                  </span>
                </span>
                <span className="text-xs font-semibold text-brand-arctic-powder/75 mt-3 group-hover:text-brand-arctic-powder transition-colors duration-300">
                  {metric.label}
                </span>
              </div>

              {/* Glowing visual pulse footer inside cards */}
              <div className="w-full h-[1px] bg-brand-nocturnal-expedition/30 group-hover:bg-brand-mystic-mint/30 relative overflow-hidden mt-4">
                <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-transparent via-brand-mystic-mint to-transparent -translate-x-full group-hover:animate-dash-flow" style={{ animationDuration: '1.5s' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default LiveMetrics;
