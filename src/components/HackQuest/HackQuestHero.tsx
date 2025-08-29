'use client';

import React, { useRef, useEffect } from 'react';
import GlitchText from '@/components/jsrepo/TextAnimations';

const HackQuestHero = () => {
  return (
    <section id="hero" className="relative min-h-screen hackquest-page">      
      {/* Hero Content Overlay */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-center px-6 max-w-4xl mx-auto hackquest-container">
          {/* Main Title */}
          <div className="mb-4">
            <h1 
              className="hackquest-hero-title text-6xl md:text-8xl font-light mb-8 tracking-wider"
            >
              <GlitchText
                speed={1}
                enableShadows={false}
                enableOnHover={false}
                className="text-6xl md:text-8xl glitch-text"
                data-text="HACKQUEST"
              >
                HACKQUEST
              </GlitchText>
            </h1>
            
            <div 
              className="hackquest-hero-subtitle text-lg mt-20 md:text-xl text-white/60 font-light tracking-widest"
            >
              PANTHEON 2025
            </div>
          </div>

          {/* Description */}
          <div className="mb-20">
            <p 
              className="hackquest-text-lg md:hackquest-text-xl text-white/50 leading-loose max-w-2xl mx-auto font-light"
            >
              Innovation meets infinity
            </p>
            
            <p 
              className="hackquest-text-lg md:hackquest-text-xl text-white/50 leading-loose max-w-2xl mx-auto font-light"
            >
              6-7th September 2025 | BIT Mesra, Ranchi
            </p>
            
          </div>

          {/* Single CTA */}
          <div className="mb-12">
            <a
            href="https://unstop.com/p/hackquest25-pantheon-techfest25-bit-mesra-ranchi-1544437"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 text-base font-bold text-black rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-xl"
            style={{
              background: 'linear-gradient(135deg, #fff9cb 0%, #ffbd1e 100%)',
              boxShadow: '0 0 20px rgba(255, 249, 203, 0.4)',
            }}
          >
            Register
          </a>
          </div>

          {/* Minimal Stats */}
          <div className="hackquest-hero-stats flex justify-center gap-16 text-center">
            <div className="flex flex-col items-center hackquest-float">
              <div 
                className="hackquest-text-2xl font-light text-white/80"
              >
                24H
              </div>
            </div>
            <div className="flex flex-col items-center hackquest-float" style={{ animationDelay: '0.5s' }}>
              <div 
                className="hackquest-text-2xl font-light text-white/80"
              >
                500+
              </div>
            </div>
            <div className="flex flex-col items-center hackquest-float" style={{ animationDelay: '1s' }}>
              <div 
                className="hackquest-text-2xl font-light text-white/80"
              >
                ₹1L+
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hackquest-scroll-indicator absolute bottom-4 md:bottom-2 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center text-gray-400">
          <div 
            className="text-sm mb-2"
          >
            SCROLL TO EXPLORE
          </div>
          <div className="w-px h-12 bg-gradient-to-b from-gray-400 to-transparent hackquest-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HackQuestHero;
