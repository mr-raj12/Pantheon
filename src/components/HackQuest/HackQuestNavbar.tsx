'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const HackQuestNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'HOME', href: '/' },
    { label: 'ABOUT', href: '#about' },
    { label: 'TRACKS', href: '#tracks' },
    { label: 'PRIZES', href: '#prizes' },
    { label: 'SCHEDULE', href: '#schedule' },
    { label: 'SPONSORS', href: '#sponsors' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/90 backdrop-blur-md border-b border-gray-800/50' 
          : 'bg-transparent'
      }`}
      style={{ fontFamily: '"Martian Mono", monospace' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{
                background: 'linear-gradient(135deg, #00f8f1 0%, #ffbd1e 50%, #fe848f 100%)',
                boxShadow: '0 0 20px rgba(0, 248, 241, 0.3)'
              }}
            >
              <svg 
                className="w-6 h-6 text-black font-bold" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M12 2L2 7L12 12L22 7L12 2Z"/>
                <path d="M2 17L12 22L22 17"/>
                <path d="M2 12L12 17L22 12"/>
              </svg>
            </div>
            <div>
              <div 
                className="text-lg font-bold"
                style={{
                  background: 'linear-gradient(135deg, #fff9cb 0%, #00f8f1 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                HACKQUEST
              </div>
              <div className="text-xs text-gray-400 -mt-1">
                PANTHEON 2025
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium relative group"
              >
                {item.label}
                <span 
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00f8f1] to-[#ffbd1e] transition-all duration-300 group-hover:w-full"
                />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              className="px-6 py-2 text-sm font-bold text-black rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #fff9cb 0%, #ffbd1e 100%)',
                boxShadow: '0 0 15px rgba(255, 249, 203, 0.3)'
              }}
            >
              REGISTER NOW
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white transition-colors duration-300 p-2"
            >
              <svg 
                className="w-6 h-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div 
            className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md border-b border-gray-800/50"
            style={{ fontFamily: '"Martian Mono", monospace' }}
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium py-2"
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile CTA Button */}
              <div className="pt-4 border-t border-gray-800/50">
                <button
                  className="w-full px-6 py-3 text-sm font-bold text-black rounded-lg transition-all duration-300 hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #fff9cb 0%, #ffbd1e 100%)',
                    boxShadow: '0 0 15px rgba(255, 249, 203, 0.3)'
                  }}
                >
                  REGISTER NOW
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Glitch Effect Border */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, #00f8f1 20%, #ffbd1e 40%, #fe848f 60%, #00f8f1 80%, transparent 100%)',
          opacity: isScrolled ? 0.5 : 0,
          transition: 'opacity 0.3s ease'
        }}
      />
    </nav>
  );
};

export default HackQuestNavbar;
