'use client';

import React from 'react';
import GlitchText from '@/components/jsrepo/TextAnimations';

const HackQuestHero = () => {
  return (
    <div className="relative min-h-screen">
      {/* Background Space Animation - Fixed position to avoid scroll interference */}
      <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <iframe
          src="/space/index.html"
          title="HackQuest Space Background"
          className="w-full h-full border-none"
          style={{ 
            pointerEvents: 'none',
            transform: 'scale(1.1)',
            filter: 'brightness(0.4) contrast(1.2)'
          }}
        />
      </div>
      
    {/* Hero Content Overlay */}
    <div className="relative z-10 flex items-center justify-center min-h-screen">
      <div className="text-center px-6 max-w-4xl mx-auto">
        {/* Main Title */}
        <div className="mb-4">
        <h1 
          className="text-6xl md:text-8xl font-light mb-8 tracking-wider"
          style={{
            fontFamily: '"Martian Mono", monospace',
            // color: '#ffffff',
            // textShadow: '0 0 30px rgba(255, 255, 255, 0.1)'
          }}
        >
          <GlitchText
            speed={1}
            enableShadows={false}
            enableOnHover={false}
            className="text-6xl md:text-8xl  "
          >
            HACKQUEST
          </GlitchText>
        </h1>
        
        <div 
          className="text-lg mt-20 md:text-xl text-white/60 font-light tracking-widest"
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
        <div className="mb-24">
        <button
          className="px-8 py-4 text-sm font-light text-white border border-white/20 rounded-none transition-all duration-500 hover:border-white/40 hover:bg-white/5"
          style={{
            fontFamily: '"Martian Mono", monospace',
            letterSpacing: '0.2em'
          }}
        >
          REGISTER
        </button>
        </div>

        {/* Minimal Stats */}
        <div className="flex justify-center gap-16 text-center">
        <div>
          <div 
            className="text-2xl font-light mb-2 text-white/80"
            style={{ fontFamily: '"Martian Mono", monospace' }}
          >
            48H
          </div>
        </div>
        <div>
          <div 
            className="text-2xl font-light mb-2 text-white/80"
            style={{ fontFamily: '"Martian Mono", monospace' }}
          >
            500+
          </div>
        </div>
        <div>
          <div 
            className="text-2xl font-light mb-2 text-white/80"
            style={{ fontFamily: '"Martian Mono", monospace' }}
          >
            ₹1L+
          </div>
        </div>
        </div>
      </div>
    </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center text-gray-400">
          <div 
            className="text-sm mb-2"
            style={{ fontFamily: '"Martian Mono", monospace' }}
          >
            SCROLL TO EXPLORE
          </div>
          <div className="w-px h-12 bg-gradient-to-b from-gray-400 to-transparent animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default HackQuestHero;
