'use client';

import React from 'react';
import Link from 'next/link';
import { Terminal, TypingAnimation } from '@/components/magicui/terminal';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e] flex items-center justify-center px-3 sm:px-6 lg:px-8 py-8 overflow-x-hidden">
      {/* Animated background particles - Responsive sizing */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-32 h-32 xs:w-48 xs:h-48 sm:w-60 sm:h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-cyan-500/10 rounded-full blur-3xl top-5 left-5 sm:top-10 sm:left-10 animate-pulse"></div>
        <div className="absolute w-32 h-32 xs:w-48 xs:h-48 sm:w-60 sm:h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-pink-500/10 rounded-full blur-3xl bottom-5 right-5 sm:bottom-10 sm:right-10 animate-pulse delay-1000"></div>
        <div className="absolute w-24 h-24 xs:w-36 xs:h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-yellow-500/10 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 text-center w-full max-w-xs xs:max-w-sm sm:max-w-lg md:max-w-2xl lg:max-w-4xl xl:max-w-5xl mx-auto overflow-x-hidden">
        {/* Main 404 Title - Enhanced responsive sizing */}
        <div className="mb-6 xs:mb-8 sm:mb-10 md:mb-12">
          <h1 
            className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black mb-3 xs:mb-4 sm:mb-4 md:mb-6 relative animate-glitch leading-none xs:leading-tight"
            style={{
              fontFamily: '"Martian Mono", monospace',
              background: 'linear-gradient(135deg, #ff006e 0%, #00f5ff 50%, #ffbe0b 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 15px rgba(255, 0, 110, 0.3)) drop-shadow(0 0 25px rgba(0, 245, 255, 0.2))'
            }}
          >
            404
          </h1>
          <h2 
            className="text-sm xs:text-base sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-white/90 mb-3 xs:mb-4 sm:mb-4 md:mb-6"
            style={{ 
              fontFamily: '"Martian Mono", monospace',
              textShadow: '0 0 8px rgba(255, 255, 255, 0.3)'
            }}
          >
            PAGE NOT FOUND
          </h2>
          <p 
            className="text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl text-cyan-300 font-medium px-2"
            style={{ 
              fontFamily: '"Martian Mono", monospace',
              textShadow: '0 0 6px rgba(0, 245, 255, 0.5)'
            }}
          >
            This page has ventured beyond the digital frontier
          </p>
        </div>

        {/* Terminal Error Simulation - Enhanced responsive design */}
        <div className="mb-6 xs:mb-8 sm:mb-10 md:mb-12 flex justify-center px-1 xs:px-2 sm:px-4">
          <Terminal 
            className="shadow-2xl border border-red-500 bg-black/90 text-white w-full max-w-[280px] xs:max-w-[320px] sm:max-w-md md:max-w-lg lg:max-w-2xl text-[9px] xs:text-[10px] sm:text-xs md:text-sm overflow-hidden"
            sequence={true}
            startOnView={true}
          >
            <TypingAnimation duration={30} className="text-red-400 terminal-line">
              {`pantheon@server:~$ ERROR: Route not found`}
            </TypingAnimation>
            <TypingAnimation duration={25} className="text-yellow-400 terminal-line">
              {`pantheon@server:~$ Status: 404 - Page does not exist`}
            </TypingAnimation>
            <TypingAnimation duration={35} className="text-cyan-400 terminal-line">
              {`pantheon@server:~$ Searching alternate dimensions...`}
            </TypingAnimation>
          </Terminal>
        </div>

        {/* Main CTA Button - Enhanced responsive sizing */}
        <div className="mb-4 xs:mb-6 sm:mb-8">
          <Link href="/">
            <button
              className="px-4 py-2 xs:px-5 xs:py-3 sm:px-6 sm:py-3 md:px-8 md:py-4 lg:px-10 lg:py-5 rounded-md sm:rounded-lg font-bold text-black transition-all duration-300 hover:scale-105 active:scale-95 text-xs xs:text-sm sm:text-base md:text-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-50"
              style={{
                background: 'linear-gradient(135deg, #ffbe0b 0%, #00f5ff 100%)',
                fontFamily: '"Martian Mono", monospace',
                boxShadow: '0 4px 15px rgba(255, 190, 11, 0.3), 0 0 10px rgba(0, 245, 255, 0.2)',
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)'
              }}
            >
              RETURN HOME
            </button>
          </Link>
        </div>

        {/* Fun message - Enhanced responsive text */}
        <p 
          className="text-white/60 text-[10px] xs:text-xs sm:text-sm md:text-base px-2 sm:px-4"
          style={{ fontFamily: '"Martian Mono", monospace' }}
        >
          Lost in cyberspace? Don&apos;t worry, even the best hackers get lost sometimes! 🚀
        </p>
      </div>

      {/* Custom CSS for animations and extra small screens */}
      <style jsx global>{`
        /* Prevent all horizontal scrolling */
        body, html {
          overflow-x: hidden;
        }
        
        @keyframes glitch {
          0% { transform: translate(0) skew(0deg); }
          20% { transform: translate(-2px, 2px) skew(1deg); }
          40% { transform: translate(-1px, -1px) skew(-0.5deg); }
          60% { transform: translate(2px, 1px) skew(0.5deg); }
          80% { transform: translate(1px, -2px) skew(-1deg); }
          100% { transform: translate(0) skew(0deg); }
        }

        .animate-glitch {
          animation: glitch 2s infinite;
        }

        .animate-glitch:hover {
          animation: glitch 0.3s infinite;
        }

        /* Terminal line styling for proper wrapping */
        .terminal-line {
          display: block;
          text-align: center;
          white-space: pre-wrap;
          word-break: break-word;
          overflow-wrap: break-word;
          line-height: 1.5;
        }

        /* Override Terminal component's pre and code styling */
        .terminal-line pre,
        .terminal-line code {
          white-space: pre-wrap !important;
          word-break: break-word !important;
          overflow: visible !important;
        }

        /* Extra small screen optimizations */
        @media (max-width: 475px) {
          .animate-glitch {
            animation-duration: 3s;
          }
        }

        /* Terminal text optimization for small screens */
        @media (max-width: 320px) {
          .text-\\[9px\\] {
            font-size: 7px;
          }
          .text-\\[10px\\] {
            font-size: 8px;
          }
          
          .terminal-line {
            font-size: 7px !important;
            line-height: 1.4;
          }
        }

        /* Force text wrapping on all small screens */
        @media (max-width: 640px) {
          .terminal-line {
            word-break: break-word;
            white-space: pre-wrap !important;
          }
        }

        /* Custom breakpoint for very small devices */
        @media (max-width: 380px) {
          .relative.z-10 {
            padding: 0 0.5rem;
          }
          
          .terminal-line {
            word-break: break-all;
            hyphens: auto;
            font-size: 8px !important;
          }
        }

        /* Ensure proper text scaling on very large screens */
        @media (min-width: 1536px) {
          .relative.z-10 {
            max-width: 90rem;
          }
        }

        /* High DPI displays optimization */
        @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
          .animate-glitch {
            transform: translateZ(0);
            backface-visibility: hidden;
          }
        }
      `}</style>
    </div>
  );
}