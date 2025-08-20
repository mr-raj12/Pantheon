'use client';

import React from 'react';

const GTA6Footer = () => {
  return (
    <footer className="relative bg-black border-t border-purple-900/30 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-pink-900/20"></div>
      
      {/* Neon grid overlay */}
      <div className="absolute inset-0 opacity-10" 
           style={{
             backgroundImage: `
               linear-gradient(rgba(147, 51, 234, 0.3) 1px, transparent 1px),
               linear-gradient(90deg, rgba(147, 51, 234, 0.3) 1px, transparent 1px)
             `,
             backgroundSize: '50px 50px'
           }}>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Left Section - Pantheon Branding */}
          <div className="flex flex-col col-span-2 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/25">
                <img src="/pantheon_logo_purple.png" alt="Pantheon" className="w-12 h-12" />
              </div>
              <div>
                <h3 className="text-purple-400 font-bold text-2xl tracking-wider uppercase">
                  Pantheon 2025
                </h3>
                <p className="text-pink-400 text-sm font-medium">BIT Mesra</p>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed max-w-md text-lg">
              Experience the future of technology at Pantheon 2025. Where innovation meets competition, 
              and tomorrow's leaders are forged through cutting-edge challenges and workshops.
            </p>
            
            {/* Event Details */}
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="text-purple-300 font-semibold">September 5-7, 2025</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></div>
                <span className="text-pink-300">Ranchi, Jharkhand</span>
              </div>
            </div>
            
            {/* Social Links with GTA6 style */}
            <div className="flex gap-4">
              <a href="#" className="group relative w-12 h-12 bg-gray-900/80 hover:bg-purple-600/30 border border-purple-500/30 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/25">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors relative z-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              
              <a href="#" className="group relative w-12 h-12 bg-gray-900/80 hover:bg-purple-600/30 border border-purple-500/30 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/25">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors relative z-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              <a href="#" className="group relative w-12 h-12 bg-gray-900/80 hover:bg-purple-600/30 border border-purple-500/30 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/25">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors relative z-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.749.1.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.986C24.007 5.367 18.641.001.012.001z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-purple-400 font-bold text-xl mb-4 uppercase tracking-wider">Navigation</h4>
            <div className="space-y-3">
              <a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 block text-lg hover:translate-x-2">
                → Technical Events
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 block text-lg hover:translate-x-2">
                → Workshops
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 block text-lg hover:translate-x-2">
                → Hackathons
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 block text-lg hover:translate-x-2">
                → Competitions
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 block text-lg hover:translate-x-2">
                → Gallery
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 block text-lg hover:translate-x-2">
                → Contact
              </a>
            </div>
          </div>

          {/* Registration & Contact */}
          <div className="flex flex-col gap-6">
            <h4 className="text-pink-400 font-bold text-xl mb-4 uppercase tracking-wider">Join Us</h4>
            
            <div className="space-y-4">
              <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-6 py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-purple-500/25 uppercase tracking-wide">
                Register Starting Soon
              </button>
              
              <button className="w-full border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105">
                Virtual Campus Tour
              </button>
            </div>
            
            <div className="space-y-2">
              <p className="text-gray-400 text-sm">Event Coordinators:</p>
              <div className="space-y-1">
                <p className="text-purple-300 font-medium">Student Council</p>
                <p className="text-pink-300 font-medium">Technical Clubs</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Copyright with neon styling */}
        <div className="border-t border-purple-900/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()} Birla Institute of Technology, Mesra. All rights reserved.
              </p>
              <div className="hidden md:flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="text-purple-400 text-xs uppercase tracking-wider">Live</span>
              </div>
            </div>
            
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-purple-400 transition-colors duration-300 uppercase tracking-wide">Privacy</a>
              <a href="#" className="hover:text-purple-400 transition-colors duration-300 uppercase tracking-wide">Terms</a>
              <a href="#" className="hover:text-purple-400 transition-colors duration-300 uppercase tracking-wide">Support</a>
            </div>
          </div>
          
          {/* Extra tech branding */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-xs uppercase tracking-wider">
              Powered by Innovation • Driven by Excellence • BIT Mesra
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default GTA6Footer;
