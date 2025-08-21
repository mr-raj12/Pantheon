'use client';

import React, { useRef, useEffect } from 'react';
import {GlitchText} from '@/components/jsrepo/TextAnimations';

const HackQuestHero = () => {
  return (
    <section id="hero" className="relative min-h-screen">      
      {/* Hero Content Overlay */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-center px-4 sm:px-6 max-w-4xl mx-auto">
          {/* Main Title */}
          <div className="mb-4">
            <h1 
              className="hackquest-hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light mb-6 sm:mb-8 tracking-wider"
              style={{
                fontFamily: '"Fira Code", "JetBrains Mono", "Source Code Pro", monospace',
              }}
            >
              <GlitchText
                speed={1}
                enableShadows={false}
                enableOnHover={false}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl glitch-text"
              >
                HACKQUEST
              </GlitchText>
            </h1>
            
            <div 
              className="hackquest-hero-subtitle text-xs sm:text-sm md:text-lg lg:text-xl mt-8 sm:mt-12 md:mt-20 text-white/60 font-light tracking-widest"
              style={{ 
                fontFamily: '"Fira Code", "JetBrains Mono", "Source Code Pro", monospace'
              }}
            >
              PANTHEON 2025 • SEP 5-7
            </div>
          </div>

          {/* Description */}
          <div className="mb-12 sm:mb-16 md:mb-20">
            <p 
              className="text-sm sm:text-base md:text-lg lg:text-xl text-white/50 leading-loose max-w-2xl mx-auto font-light px-4"
              style={{ 
                fontFamily: '"Fira Code", "JetBrains Mono", "Source Code Pro", monospace'
              }}
            >
              Innovation meets infinity
            </p>
          </div>

          {/* Single CTA */}
          <div className="mb-8 sm:mb-12">
            <button
              className="hackquest-hero-cta hackquest-btn-enhanced px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-xs sm:text-sm font-light text-white border border-white/20 rounded-none transition-all duration-500 hover:border-white/40 hover:bg-white/5 hover:shadow-lg hover:shadow-white/10"
              style={{
                fontFamily: '"Fira Code", "JetBrains Mono", "Source Code Pro", monospace',
                letterSpacing: '0.1em'
              }}
            >
              <span className="hidden sm:inline">REGISTRATION STARTING SOON</span>
              <span className="sm:hidden">REGISTER SOON</span>
            </button>
          </div>

          {/* Minimal Stats */}
          <div className="hackquest-hero-stats flex flex-wrap justify-center gap-8 sm:gap-12 md:gap-16 text-center">
            <div className="flex flex-col items-center hackquest-float min-w-0">
              <div 
                className="text-xl sm:text-2xl font-light text-white/80"
                style={{ fontFamily: '"Fira Code", "JetBrains Mono", "Source Code Pro", monospace' }}
              >
                24H
              </div>
            </div>
            <div className="flex flex-col items-center hackquest-float min-w-0" style={{ animationDelay: '0.5s' }}>
              <div 
                className="text-xl sm:text-2xl font-light text-white/80"
                style={{ fontFamily: '"Fira Code", "JetBrains Mono", "Source Code Pro", monospace' }}
              >
                500+
              </div>
            </div>
            <div className="flex flex-col items-center hackquest-float min-w-0" style={{ animationDelay: '1s' }}>
              <div 
                className="text-xl sm:text-2xl font-light text-white/80"
                style={{ fontFamily: '"Fira Code", "JetBrains Mono", "Source Code Pro", monospace' }}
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
            className="text-xs sm:text-sm mb-2"
            style={{ fontFamily: '"Fira Code", "JetBrains Mono", "Source Code Pro", monospace' }}
          >
            SCROLL TO EXPLORE
          </div>
          <div className="w-px h-8 sm:h-12 bg-gradient-to-b from-gray-400 to-transparent hackquest-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HackQuestHero;
