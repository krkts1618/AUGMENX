import React, { useState } from 'react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setStatus('error');
      setErrorMsg('Email address is required.');
      return;
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    // Success simulation
    setStatus('success');
    setErrorMsg('');
    setEmail('');
    setTimeout(() => {
      setStatus('idle');
    }, 5000);
  };

  const footerGroups = [
    {
      title: 'Platform',
      links: [
        { name: 'Workflow Engine', href: '#engine' },
        { name: 'Autonomous Agents', href: '#agents' },
        { name: 'API Gateway', href: '#gateway' },
        { name: 'Global Telemetry', href: '#telemetry' }
      ]
    },
    {
      title: 'Solutions',
      links: [
        { name: 'Financial Operations', href: '#finops' },
        { name: 'Supply Chain Analytics', href: '#supply' },
        { name: 'SaaS Cloud Automation', href: '#cloud' },
        { name: 'Security Auditing', href: '#secaud' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Product Roadmap', href: '#roadmap' },
        { name: 'Whitepapers', href: '#whitepapers' },
        { name: 'Customer Stories', href: '#stories' },
        { name: 'System Status', href: '#status' }
      ]
    },
    {
      title: 'Developers',
      links: [
        { name: 'API Reference', href: '#docs' },
        { name: 'Node SDKs', href: '#sdk' },
        { name: 'CLI Reference', href: '#cli' },
        { name: 'GitHub Integration', href: '#git' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About AugMenX', href: '#about' },
        { name: 'Security Standards', href: '#standards' },
        { name: 'Press & Media', href: '#press' },
        { name: 'Careers // Hiring', href: '#careers' }
      ]
    }
  ];

  return (
    <footer className="relative bg-[#172B36] border-t border-[#114C5A]/15 pt-20 pb-10 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-brand-nocturnal-expedition/20">
        
        {/* Brand Information & Newsletter Column */}
        <div className="lg:col-span-4 flex flex-col items-start text-left gap-6">
          <a href="#" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-forsythia rounded-md">
            <svg viewBox="0 0 40 40" className="w-8 h-8 fill-none stroke-[2] stroke-brand-mystic-mint">
              <polygon points="20,2 37,12 37,28 20,38 3,28 3,12" stroke="#114C5A" />
              <polygon points="20,10 30,20 20,30 10,20" stroke="#FFC801" />
              <circle cx="20" cy="20" r="3" fill="#09E8E2" />
            </svg>
            <span className="text-base font-bold font-mono tracking-wider text-brand-arctic-powder">
              AUG<span className="text-brand-forsythia font-sans font-black">MEN</span><span className="text-brand-mystic-mint font-mono font-medium">X</span>
            </span>
          </a>
          <p className="text-xs text-brand-arctic-powder/55 leading-relaxed max-w-xs">
            Orchestrating secure neural pipelines, active agent networks, and autonomous database workflows for large-scale enterprise automation.
          </p>

          {/* Newsletter Form */}
          <form onSubmit={handleSubscribe} className="w-full max-w-xs flex flex-col gap-2 mt-2">
            <label htmlFor="newsletter-email" className="text-[9px] font-mono tracking-wider font-semibold text-brand-arctic-powder/40 uppercase">
              SUBSCRIBE TO ENGINEERING TELEMETRY
            </label>
            <div className="relative flex items-center">
              <input
                id="newsletter-email"
                type="text"
                placeholder="developer@enterprise.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                className={`w-full px-4 py-3 rounded-xl bg-brand-nocturnal-expedition/20 border text-xs text-brand-arctic-powder focus:outline-none focus:ring-1 transition-all duration-300 ${
                  status === 'error' 
                    ? 'border-brand-deep-saffron focus:ring-brand-deep-saffron' 
                    : status === 'success'
                    ? 'border-brand-mystic-mint focus:ring-brand-mystic-mint'
                    : 'border-brand-nocturnal-expedition/40 focus:border-brand-mystic-mint focus:ring-brand-mystic-mint'
                }`}
                aria-invalid={status === 'error'}
                aria-describedby={status === 'error' ? 'newsletter-error' : undefined}
              />
              <button
                type="submit"
                className="absolute right-1.5 px-3 py-1.5 rounded-lg bg-brand-nocturnal-expedition/60 border border-brand-nocturnal-expedition hover:border-brand-mystic-mint/30 text-[10px] font-mono text-brand-arctic-powder hover:text-brand-mystic-mint transition-all duration-300 font-bold"
              >
                JOIN
              </button>
            </div>

            {/* Form Validation Feedback Messages */}
            {status === 'error' && (
              <span id="newsletter-error" className="text-[10px] font-mono text-brand-deep-saffron text-left font-medium animate-fade-in">
                {errorMsg}
              </span>
            )}
            {status === 'success' && (
              <span className="text-[10px] font-mono text-brand-mystic-mint text-left font-semibold animate-fade-in">
                Subscription established. Welcome to the core stream.
              </span>
            )}
          </form>
        </div>

        {/* Navigation Link Groups */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-5 gap-8 justify-items-start">
          {footerGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-4 text-left">
              <h4 className="text-[10px] font-mono tracking-widest font-semibold text-brand-arctic-powder/40 uppercase">
                {group.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-xs text-brand-arctic-powder/60 hover:text-brand-mystic-mint transition-colors duration-300 font-medium tracking-wide"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Legal & Compliance Area */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 font-mono text-[9px] text-brand-arctic-powder/30">
        <div>
          &copy; {new Date().getFullYear()} AugMenX Inc. All rights reserved. // SECURE DISTRIBUTED COMPUTE
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a href="#privacy" className="hover:text-brand-mystic-mint transition-colors duration-300">Privacy Policy</a>
          <a href="#terms" className="hover:text-brand-mystic-mint transition-colors duration-300">Terms of Service</a>
          <a href="#cookies" className="hover:text-brand-mystic-mint transition-colors duration-300">Cookie Preferences</a>
          <a href="#accessibility" className="hover:text-brand-mystic-mint transition-colors duration-300">Accessibility Statement</a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
