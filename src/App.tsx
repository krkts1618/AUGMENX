import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BackgroundEffects from './components/BackgroundEffects';
import TrustShowcase from './components/TrustShowcase';
import LiveMetrics from './components/LiveMetrics';
import ProblemIntro from './components/ProblemIntro';
import BentoAccordion from './components/BentoAccordion';
import WorkflowVisualization from './components/WorkflowVisualization';
import ArchitectureTimeline from './components/ArchitectureTimeline';
import PricingEngine from './components/PricingEngine';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import './App.css';

export const App: React.FC = () => {
  const [showLoader, setShowLoader] = useState(true);
  const [fadeLoader, setFadeLoader] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    // 500ms critical loading sequence
    const fadeTimer = setTimeout(() => {
      setFadeLoader(true);
    }, 380);

    const removeTimer = setTimeout(() => {
      setShowLoader(false);
    }, 500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  // Track scroll progress for the fixed indicator bar
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollPercent((window.scrollY / docHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hidden Easter Egg: DevTools Welcome Message
  useEffect(() => {
    console.log(
      '%c🤖 Welcome to AugMenX Core Systems %c\n\nThank you for exploring our enterprise AI automation platform codebase.\nWe compile secure neural workflows, execute multi-agent negotiations, and coordinate gRPC cluster streams at sub-50ms latency.\n\nInterested in crafting premium frontend orchestration engines? Our engineering team is hiring!\n\nVersion: v2.4.0-stable\nEngine Uptime: ' + Math.floor(Math.random() * 100 + 400) + ' hrs\nConnection Signature: ' + Math.random().toString(36).substr(2, 9).toUpperCase() + '\n\n',
      'color: #09E8E2; font-family: monospace; font-size: 16px; font-weight: bold; text-shadow: 0 0 6px rgba(9, 232, 226, 0.4)',
      'color: #F1F6F4; font-family: sans-serif; font-size: 12px; line-height: 1.6;'
    );
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-brand-mystic-mint/30 selection:text-brand-mystic-mint bg-[#172B36] text-[#F1F6F4] overflow-x-hidden">
      
      {/* Scroll Progress Indicator Bar */}
      <div 
        className="fixed top-0 left-0 h-[2px] bg-[#FFC801] z-[110] transition-all duration-75 ease-out pointer-events-none" 
        style={{ 
          width: `${scrollPercent}%`, 
          boxShadow: '0 1px 8px rgba(255, 200, 1, 0.4)' 
        }}
        aria-hidden="true"
      />

      {/* 500ms Critical Loading Sequence */}
      {showLoader && (
        <div 
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#172B36] transition-opacity duration-300 ease-out ${
            fadeLoader ? 'opacity-0' : 'opacity-100'
          }`}
          aria-hidden="true"
        >
          {/* Logo container with radial expand background */}
          <div className="relative flex flex-col items-center gap-6">
            {/* Radial glow expands beneath */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#09E8E2]/25 rounded-full blur-[60px] animate-pulse" />
            
            {/* Minimal Geometric Logo */}
            <svg 
              viewBox="0 0 40 40" 
              className="w-16 h-16 fill-none stroke-[2] animate-bounce"
              style={{ animationDuration: '1.2s' }}
            >
              <polygon points="20,2 37,12 37,28 20,38 3,28 3,12" stroke="#114C5A" />
              <polygon points="20,10 30,20 20,30 10,20" stroke="#FFC801" />
              <circle cx="20" cy="20" r="3" fill="#09E8E2" />
            </svg>
            
            {/* Branding Name */}
            <div className="font-mono text-xl tracking-[0.25em] font-bold text-[#F1F6F4]">
              AUG<span className="text-brand-forsythia font-sans font-black">MEN</span><span className="text-brand-mystic-mint font-mono font-medium">X</span>
            </div>
            
            <div className="text-[10px] font-mono tracking-widest text-[#09E8E2] uppercase opacity-75">
              Initializing Secure Neural Network...
            </div>
          </div>
        </div>
      )}

      {/* Global Background Layer Systems */}
      <BackgroundEffects />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Structural Flow */}
      <main id="main-content" className="relative w-full">
        {/* Section 1: Hero Centerpiece */}
        <Hero />

        {/* Section 2: Trust Credibility Showcase */}
        <TrustShowcase />

        {/* Section 3: Live Telemetry Metrics */}
        <LiveMetrics />

        {/* Section 4: Problem Statement & SVG Network Transition */}
        <ProblemIntro />

        {/* Section 5: Bento Capabilities Grid (Accordion on Mobile) */}
        <BentoAccordion />

        {/* Section 6: Large Workflow Node Pipeline Diagram */}
        <WorkflowVisualization />

        {/* Section 7: Process Lifecycle Architecture Timeline */}
        <ArchitectureTimeline />

        {/* Section 8: Pricing Matrix Calculations Engine */}
        <PricingEngine />

        {/* Section 9: Fictional Testimonials Carousel */}
        <Testimonials />

        {/* Section 10: Immersive Closing Call To Action */}
        <CTASection />
      </main>

      {/* Footer Navigation & newsletter validation */}
      <Footer />
    </div>
  );
};

export default App;
