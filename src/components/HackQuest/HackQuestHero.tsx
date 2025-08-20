'use client';

import React, { useRef, useEffect } from 'react';
import {GlitchText} from '@/components/jsrepo/TextAnimations';

const HackQuestHero = () => {
  return (
    <section id="hero" className=" relative min-h-screen">      
      {/* Hero Content Overlay */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-center px-6 max-w-4xl mx-auto">
          {/* Main Title */}
          <div className="mb-4">
            <h1 
              className="hackquest-hero-title text-6xl md:text-8xl font-light mb-8 tracking-wider"
              style={{
                fontFamily: '"Martian Mono", monospace',
              }}
            >
              <GlitchText
                speed={1}
                enableShadows={false}
                enableOnHover={false}
                className="text-6xl md:text-8xl glitch-text"
              >
                HACKQUEST
              </GlitchText>
            </h1>
            
            <div 
              className="hackquest-hero-subtitle text-lg mt-20 md:text-xl text-white/60 font-light tracking-widest"
              style={{ 
                fontFamily: '"Martian Mono", monospace'
              }}
            >
              PANTHEON 2025 • SEP 5-7
            </div>
          </div>

          {/* Description */}
          <div className="mb-20">
            <p 
              className="text-lg md:text-xl text-white/50 leading-loose max-w-2xl mx-auto font-light"
              style={{ 
                fontFamily: '"Martian Mono", monospace'
              }}
            >
              Innovation meets infinity
            </p>
          </div>

          {/* Single CTA */}
          <div className="mb-12">
            <button
              className="hackquest-hero-cta hackquest-btn-enhanced px-8 py-4 text-sm font-light text-white border border-white/20 rounded-none transition-all duration-500 hover:border-white/40 hover:bg-white/5 hover:shadow-lg hover:shadow-white/10"
              style={{
                fontFamily: '"Martian Mono", monospace',
                letterSpacing: '0.2em'
              }}
            >
              REGISTERATION STARTING SOON
            </button>
          </div>

          {/* Minimal Stats */}
          <div className="hackquest-hero-stats flex justify-center gap-16 text-center">
            <div className="flex flex-col items-center hackquest-float">
              <div 
                className="text-2xl font-light text-white/80"
                style={{ fontFamily: '"Martian Mono", monospace' }}
              >
                24H
              </div>
            </div>
            <div className="flex flex-col items-center hackquest-float" style={{ animationDelay: '0.5s' }}>
              <div 
                className="text-2xl font-light text-white/80"
                style={{ fontFamily: '"Martian Mono", monospace' }}
              >
                500+
              </div>
            </div>
            <div className="flex flex-col items-center hackquest-float" style={{ animationDelay: '1s' }}>
              <div 
                className="text-2xl font-light text-white/80"
                style={{ fontFamily: '"Martian Mono", monospace' }}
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
            style={{ fontFamily: '"Martian Mono", monospace' }}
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
