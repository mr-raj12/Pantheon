'use client';

import React from 'react';
import { 
  TypingAnimation, 
  FadeInText, 
  SlideInText, 
  GlitchText, 
  WaveText, 
  MatrixText, 
  GradientText, 
  ScrambleText 
} from '@/components/jsrepo/TextAnimations';

const TextAnimationsDemo = () => {
  return (
    <div className="p-8 space-y-12 bg-black text-white min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: '"Martian Mono", monospace' }}>
          <GradientText 
            text="TEXT ANIMATIONS DEMO"
            gradients={['#fff9cb', '#00f8f1', '#ffbd1e', '#fe848f']}
            className="text-6xl"
          />
        </h1>
      </div>

      {/* Typing Animation */}
      <div className="border border-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-[#fff9cb]">Typing Animation</h2>
        <TypingAnimation 
          text="Welcome to HackQuest 2025 - Where Innovation Meets Infinity!"
          speed={80}
          className="text-xl text-gray-300"
          style={{ fontFamily: '"Martian Mono", monospace' }}
        />
      </div>

      {/* Matrix Animation */}
      <div className="border border-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-[#fff9cb]">Matrix Style</h2>
        <MatrixText 
          text="ENTER THE MATRIX"
          className="text-3xl font-bold"
        />
      </div>

      {/* Glitch Animation */}
      <div className="border border-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-[#fff9cb]">Glitch Effect</h2>
        <GlitchText 
          text="SYSTEM ERROR - REALITY GLITCH DETECTED"
          className="text-2xl font-bold text-red-400"
        />
      </div>

      {/* Scramble Animation */}
      <div className="border border-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-[#fff9cb]">Scramble Effect</h2>
        <ScrambleText 
          text="DECRYPTING DATA..."
          speed={60}
          className="text-xl text-[#00f8f1] font-mono"
        />
      </div>

      {/* Wave Animation */}
      <div className="border border-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-[#fff9cb]">Wave Animation</h2>
        <WaveText 
          text="HACKQUEST"
          speed={200}
          className="text-4xl font-bold text-[#ffbd1e]"
        />
      </div>

      {/* Slide In Animations */}
      <div className="border border-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-[#fff9cb]">Slide Animations</h2>
        <div className="space-y-4">
          <SlideInText 
            text="← Sliding from Left"
            direction="left"
            delay={0}
            className="block text-lg text-gray-300"
          />
          <SlideInText 
            text="Sliding from Right →"
            direction="right"
            delay={200}
            className="block text-lg text-gray-300"
          />
          <SlideInText 
            text="↑ Sliding from Down"
            direction="down"
            delay={400}
            className="block text-lg text-gray-300"
          />
        </div>
      </div>

      {/* Fade In Animation */}
      <div className="border border-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-[#fff9cb]">Fade In Animation</h2>
        <div className="space-y-2">
          <FadeInText 
            text="Loading mission parameters..."
            delay={0}
            className="block text-lg text-gray-300"
          />
          <FadeInText 
            text="Initializing quantum processors..."
            delay={1000}
            className="block text-lg text-gray-300"
          />
          <FadeInText 
            text="Ready for HackQuest launch! 🚀"
            delay={2000}
            className="block text-lg text-[#fe848f]"
          />
        </div>
      </div>

      {/* Usage Examples for HackQuest */}
      <div className="border border-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-[#fff9cb]">HackQuest Integration Examples</h2>
        <div className="space-y-6">
          
          {/* Hero Title Example */}
          <div>
            <h3 className="text-lg font-semibold mb-2 text-gray-400">Hero Title:</h3>
            <MatrixText 
              text="HACKQUEST 2025"
              className="text-4xl font-bold"
            />
          </div>

          {/* Subtitle Example */}
          <div>
            <h3 className="text-lg font-semibold mb-2 text-gray-400">Subtitle:</h3>
            <TypingAnimation 
              text="Enter the digital frontier where innovation meets infinity"
              speed={50}
              className="text-xl text-gray-300"
            />
          </div>

          {/* Stats Animation */}
          <div>
            <h3 className="text-lg font-semibold mb-2 text-gray-400">Stats:</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <ScrambleText 
                  text="48"
                  className="text-3xl font-bold text-[#fff9cb]"
                />
                <div className="text-sm text-gray-400">HOURS</div>
              </div>
              <div className="text-center">
                <ScrambleText 
                  text="500+"
                  className="text-3xl font-bold text-[#ffbd1e]"
                />
                <div className="text-sm text-gray-400">PARTICIPANTS</div>
              </div>
              <div className="text-center">
                <ScrambleText 
                  text="₹1L+"
                  className="text-3xl font-bold text-[#00f8f1]"
                />
                <div className="text-sm text-gray-400">PRIZES</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextAnimationsDemo;
