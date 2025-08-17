'use client';

import React from 'react';

const Footer = () => {
  return (
    <footer 
      id='contact' 
      className="min-h-80 text-gray-300 py-12 px-6 border-t border-gray-800/30 flex justify-center relative overflow-hidden"
      style={{
        background: `linear-gradient(
          223.17deg,
          rgb(28, 24, 41) 0%,
          rgb(27, 24, 40) 8.61%,
          rgb(25, 23, 36) 17.21%,
          rgb(22, 21, 32) 25.82%,
          rgb(20, 19, 28) 34.42%,
          rgb(18, 18, 24) 43.03%,
          rgb(17, 17, 23) 51.63%
        )`,
        fontFamily: '"Round", sans-serif'
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            background: 'radial-gradient(ellipse at center, #fff9cb 0%, transparent 70%)',
            filter: 'blur(100px)'
          }}
        />
      </div>

      <div className="w-10/12 max-w-7xl mx-auto flex flex-col justify-evenly relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 my-auto">
          
          {/* Left Section - Logo & Description */}
          <div className="flex flex-col col-span-2 gap-6">
            <div className="flex items-center gap-4">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #1e2a52 0%, #6e4b91 100%)'
                }}
              >
                <svg 
                  viewBox="0 0 24 24" 
                  className="w-8 h-8 text-white fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2L3 7L12 12L21 7L12 2Z"/>
                  <path d="M3 17L12 22L21 17"/>
                  <path d="M3 12L12 17L21 12"/>
                </svg>
              </div>
              <div>
                <h3 
                  className="font-bold text-xl"
                  style={{ 
                    color: '#fff9cb',
                    fontFamily: '"Round Bold", sans-serif'
                  }}
                >
                  PANTHEON 2025
                </h3>
                <p className="text-sm" style={{ color: '#ffb0c4' }}>
                  Birla Institute of Technology, Mesra
                </p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Experience the ultimate fusion of tradition and technology at Pantheon 2025. 
              Join us for an immersive journey through innovation, creativity, and 
              cutting-edge technological advancement at BIT Mesra.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                style={{
                  background: 'rgba(255, 249, 203, 0.1)',
                  border: '1px solid rgba(255, 176, 196, 0.3)'
                }}
              >
                <svg className="w-5 h-5 text-gray-400 group-hover:text-[#fff9cb] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                style={{
                  background: 'rgba(255, 249, 203, 0.1)',
                  border: '1px solid rgba(255, 176, 196, 0.3)'
                }}
              >
                <svg className="w-5 h-5 text-gray-400 group-hover:text-[#fff9cb] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>

              <a 
                href="#" 
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                style={{
                  background: 'rgba(255, 249, 203, 0.1)',
                  border: '1px solid rgba(255, 176, 196, 0.3)'
                }}
              >
                <svg className="w-5 h-5 text-gray-400 group-hover:text-[#fff9cb] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 3.95-.36.1-.74.15-1.13.15-.27 0-.54-.03-.8-.08.54 1.69 2.11 2.95 4 2.98-1.46 1.16-3.31 1.84-5.33 1.84-.35 0-.69-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Middle Section - Quick Links */}
          <div className="flex flex-col col-span-1 gap-4">
            <h4 
              className="font-semibold text-lg mb-2"
              style={{ 
                color: '#fff9cb',
                fontFamily: '"Round Bold", sans-serif'
              }}
            >
              EXPLORE PANTHEON
            </h4>
            <div className="space-y-3">
              <a href="#" className="text-gray-400 hover:text-[#fff9cb] transition-colors duration-300 block font-medium">
                About Pantheon
              </a>
              <a href="#" className="text-gray-400 hover:text-[#fff9cb] transition-colors duration-300 block font-medium">
                Events & Workshops
              </a>
              <a href="#" className="text-gray-400 hover:text-[#fff9cb] transition-colors duration-300 block font-medium">
                Tech Workshops
              </a>
              <a href="#" className="text-gray-400 hover:text-[#fff9cb] transition-colors duration-300 block font-medium">
                Mission Schedule
              </a>
              <a href="/gallery" className="text-gray-400 hover:text-[#fff9cb] transition-colors duration-300 block font-medium">
                Vice Gallery
              </a>
              <a href="/gta6" className="text-gray-400 hover:text-[#fff9cb] transition-colors duration-300 block font-medium">
                GTA Experience
              </a>
            </div>
          </div>

          {/* Right Section - Contact & Support */}
          <div className="flex flex-col col-span-1 gap-6">
            <div>
              <h4 
                className="font-semibold text-lg mb-4"
                style={{ 
                  color: '#fff9cb',
                  fontFamily: '"Round Bold", sans-serif'
                }}
              >
                NEED BACKUP?
              </h4>
              <p className="text-gray-400 mb-4">Connect with our crew</p>
              
              <button 
                className="text-black px-6 py-3 rounded-full font-bold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl w-full"
                style={{
                  background: 'linear-gradient(135deg, #fff9cb 0%, #ffb0c4 100%)',
                  fontFamily: '"Round Bold", sans-serif'
                }}
              >
                JOIN THE MISSION
              </button>
            </div>
            
            <div
              className="p-4 rounded-lg"
              style={{
                background: 'rgba(255, 249, 203, 0.05)',
                border: '1px solid rgba(255, 176, 196, 0.2)'
              }}
            >
              <p className="text-gray-400 text-sm mb-2">Lead Developer:</p>
              <p 
                className="font-bold"
                style={{ 
                  color: '#fff9cb',
                  fontFamily: '"Round Bold", sans-serif'
                }}
              >
                Mrityunjay Raj
              </p>
              <p className="text-xs mt-1" style={{ color: '#ffb0c4' }}>
                Code Architect
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section - Copyright */}
        <div className="border-t pt-8" style={{ borderColor: 'rgba(255, 176, 196, 0.2)' }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} PANTHEON 2025. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-[#fff9cb] transition-colors duration-300 font-medium">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#fff9cb] transition-colors duration-300 font-medium">
                Terms of Service
              </a>
              <a href="#" className="hover:text-[#fff9cb] transition-colors duration-300 font-medium">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
