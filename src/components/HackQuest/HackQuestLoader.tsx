'use client';

import { useEffect, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import GlitchText from '@/components/jsrepo/GlitchText';

interface HackQuestLoaderProps {
  onLoadingComplete: () => void;
}

export default function HackQuestLoader({ onLoadingComplete }: HackQuestLoaderProps) {
  const [currentText, setCurrentText] = useState('INITIALIZING...');
  const [progress, setProgress] = useState(0);

  const loadingTexts = [
    'INITIALIZING...',
    'LOADING HACKQUEST...',
    'CONNECTING TO MATRIX...',
    'REALITY BREACH DETECTED...',
    'SYSTEM READY'
  ];

  useGSAP(() => {
    const tl = gsap.timeline();

    // Animate progress bar
    tl.to('.progress-bar', {
      width: '100%',
      duration: 3,
      ease: 'power2.inOut',
      onUpdate: function() {
        setProgress(Math.round(this.progress() * 100));
      }
    });

    // Animate loader exit
    tl.to('.loader-container', {
      opacity: 0,
      scale: 0.8,
      duration: 0.8,
      ease: 'power3.inOut',
      onComplete: onLoadingComplete
    }, '+=0.5');

    return () => {
      tl.kill();
    };
  }, [onLoadingComplete]);

  // Change text periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText(prev => {
        const currentIndex = loadingTexts.indexOf(prev);
        const nextIndex = (currentIndex + 1) % loadingTexts.length;
        return loadingTexts[nextIndex];
      });
    }, 600);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader-container fixed inset-0 bg-black z-[9999] flex flex-col items-center justify-center">
      {/* Background Matrix Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />
      
      {/* Glitch Text */}
      <div className="relative z-10 mb-12">
        <GlitchText 
          speed={0.3}
          enableShadows={true}
          enableOnHover={false}
          className="text-4xl md:text-6xl font-bold text-center"
        >
          {currentText}
        </GlitchText>
      </div>

      {/* Progress Bar Container */}
      <div className="relative w-80 md:w-96 h-2 bg-gray-800 rounded-full overflow-hidden mb-4">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-cyan-600/30 animate-pulse" />
        
        {/* Progress Bar */}
        <div 
          className="progress-bar absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full shadow-lg"
          style={{ 
            width: '0%',
            boxShadow: '0 0 20px rgba(168, 85, 247, 0.5)'
          }}
        />
        
        {/* Glowing Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-cyan-400/20 rounded-full blur-sm" />
      </div>

      {/* Progress Text */}
      <div className="text-gray-400 text-sm font-mono">
        {progress}% COMPLETE
      </div>

      {/* Animated Circuit Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent animate-pulse" />
        <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent animate-pulse delay-1000" />
        <div className="absolute left-1/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-purple-500/30 to-transparent animate-pulse delay-500" />
        <div className="absolute right-1/4 top-0 w-px h-full bg-gradient-to-b from-transparent via-cyan-500/30 to-transparent animate-pulse delay-1500" />
      </div>

      {/* Corner Elements */}
      <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-purple-500 opacity-50" />
      <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-cyan-500 opacity-50" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-cyan-500 opacity-50" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-purple-500 opacity-50" />
    </div>
  );
}
