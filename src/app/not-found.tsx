'use client';

import React from 'react';
import Link from 'next/link';
import { Terminal, TypingAnimation } from '@/components/magicui/terminal';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e] flex items-center justify-center px-4">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl top-20 left-20 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-pink-500/10 rounded-full blur-3xl bottom-20 right-20 animate-pulse delay-1000"></div>
        <div className="absolute w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Main 404 Title */}
        <div className="mb-12">
          <h1 
            className="text-8xl md:text-9xl font-black mb-4 glitch-text"
            style={{
              fontFamily: '"Martian Mono", monospace',
              background: 'linear-gradient(135deg, #ff006e 0%, #00f5ff 50%, #ffbe0b 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 30px rgba(255, 0, 110, 0.3))',
              animation: 'glitch 2s infinite'
            }}
          >
            404
          </h1>
          <h2 
            className="text-3xl md:text-4xl font-bold text-white/90 mb-6"
            style={{ 
              fontFamily: '"Martian Mono", monospace',
              textShadow: '0 0 20px rgba(255, 255, 255, 0.3)'
            }}
          >
            PAGE NOT FOUND
          </h2>
          <p 
            className="text-xl text-cyan-300 font-medium"
            style={{ 
              fontFamily: '"Martian Mono", monospace',
              textShadow: '0 0 10px rgba(0, 245, 255, 0.5)'
            }}
          >
            This page has ventured beyond the digital frontier
          </p>
        </div>

        {/* Terminal Error Simulation */}
        <div className="mb-12 flex justify-center">
          <Terminal 
            className="shadow-2xl border-2 border-red-500 bg-black/90 text-white max-w-2xl w-full"
            sequence={true}
            startOnView={true}
          >
            <TypingAnimation duration={30} className="text-red-400">
              {`pantheon@server:~$ ERROR: Route not found`}
            </TypingAnimation>
            <TypingAnimation duration={25} className="text-yellow-400">
              {`pantheon@server:~$ Status: 404 - Page does not exist`}
            </TypingAnimation>
            <TypingAnimation duration={35} className="text-cyan-400">
              {`pantheon@server:~$ Searching alternate dimensions...`}
            </TypingAnimation>
             
          </Terminal>
        </div>

        {/* Main CTA Button */}
        <Link href="/">
          <button
            className="px-12 py-5 text-xl font-black text-black rounded-2xl transition-all duration-300 hover:scale-110 hover:shadow-2xl transform"
            style={{
              background: 'linear-gradient(135deg, #ffbe0b 0%, #00f5ff 100%)',
              fontFamily: '"Martian Mono", monospace',
              boxShadow: '0 10px 40px rgba(255, 190, 11, 0.4), 0 0 20px rgba(0, 245, 255, 0.3)',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
            }}
          >
            RETURN HOME
          </button>
        </Link>

        {/* Fun message */}
        <p 
          className="mt-8 text-white/60 text-sm"
          style={{ fontFamily: '"Martian Mono", monospace' }}
        >
          Lost in cyberspace? Don&apos;t worry, even the best hackers get lost sometimes! 🚀
        </p>
      </div>

      {/* Custom CSS for glitch effect */}
      <style jsx>{`
        @keyframes glitch {
          0% { transform: translateX(0); }
          20% { transform: translateX(-2px); }
          40% { transform: translateX(2px); }
          60% { transform: translateX(-2px); }
          80% { transform: translateX(2px); }
          100% { transform: translateX(0); }
        }
        .glitch-text {
          position: relative;
        }
        .glitch-text::before,
        .glitch-text::after {
          content: '404';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #ff006e 0%, #00f5ff 50%, #ffbe0b 100%);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .glitch-text::before {
          animation: glitch 2s infinite;
          clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
          transform: translateX(-2px);
          filter: hue-rotate(90deg);
        }
        .glitch-text::after {
          animation: glitch 3s infinite reverse;
          clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
          transform: translateX(2px);
          filter: hue-rotate(180deg);
        }
      `}</style>
    </div>
  );
}
