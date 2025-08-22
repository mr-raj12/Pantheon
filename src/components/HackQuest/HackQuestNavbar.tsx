'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const HackQuestNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);

  const toggleNavigation = () => {
    setIsNavOpen(prev => !prev);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'HOME', href: '#hero' },
    { label: 'ABOUT', href: '#about' },
    { label: 'PRIZES', href: '#prizes' },
    { label: 'TIMELINE', href: '#timeline' },
    { label: 'TRACKS', href: '#tracks' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Handle section navigation with smooth scroll
    if (href.startsWith('#')) {
      e.preventDefault();
      e.stopPropagation(); // Prevent event bubbling
      
      const targetId = href.substring(1);
      
      // Wait a bit for any animations to settle
      setTimeout(() => {
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          // Use scrollIntoView with more specific options
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
            inline: 'nearest'
          });
          
          // Update URL hash after scroll
          setTimeout(() => {
            window.history.replaceState(null, '', href);
          }, 100);
        }
      }, 50);
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/20 backdrop-blur-md border-b border-gray-800/30' 
          : 'bg-transparent'
      }`}
      style={{ fontFamily: 'var(--hackquest-font-primary)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4 sm:py-6">
          
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3 group">
            <div 
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{
                // background: 'linear-gradient(135deg, #00f8f1 0%, #ffbd1e 50%, #fe848f 100%)',
                // boxShadow: '0 0 20px rgba(0, 248, 241, 0.3)'
              }}
            >
              <Image
              src="/pantheon_logo_purple.png"
              alt="Pantheon logo"
              width={40}
              height={40}
            />
              {/* <svg 
                className="w-4 h-4 sm:w-6 sm:h-6 text-black font-bold" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M12 2L2 7L12 12L22 7L12 2Z"/>
                <path d="M2 17L12 22L22 17"/>
                <path d="M2 12L12 17L22 12"/>
              </svg> */}
            </div>
            <div>
              <div 
                className="text-base sm:text-lg font-bold"
                style={{
                  background: 'linear-gradient(135deg, #fff9cb 0%, #00f8f1 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                HACKQUEST
              </div>
              <div className="text-xs text-gray-400 -mt-1 hidden sm:block">
                PANTHEON 2025
              </div>
            </div>
          </Link>

          {/* Desktop Navigation (centered) */}
          <div className="hidden lg:flex flex-1 items-center justify-center space-x-6 xl:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium relative group"
              >
                {item.label}
                <span 
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00f8f1] to-[#ffbd1e] transition-all duration-300 group-hover:w-full"
                />
              </Link>
            ))}
          </div>

          {/* CTA Button - Hidden on mobile, visible on larger screens */}
          <div className="hidden lg:flex">
            <button
              className="px-4 xl:px-6 py-2 text-xs xl:text-sm font-bold text-black rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg whitespace-nowrap"
              style={{
                background: 'linear-gradient(135deg, #fff9cb 0%, #ffbd1e 100%)',
                boxShadow: '0 0 15px rgba(255, 249, 203, 0.3)'
              }}
            >
              REGISTER SOON
            </button>
          </div>

          {/* Mobile menu button */}
          {/* abhi k liye comoment kiye h  */}
          {/* <div className="lg:hidden">
            <button
              onClick={toggleNavigation}
              className="text-gray-300 hover:text-white transition-colors duration-300 p-2 flex flex-col gap-1 relative"
              aria-label={isNavOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
            >
              <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${isNavOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
              <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${isNavOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-5 h-0.5 bg-current transition-all duration-300 ${isNavOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
            </button>
          </div> */}
        </div>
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
      
      {/* Mobile Navigation Menu - Enhanced for HackQuest */}
      {isNavOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/95 backdrop-blur-md z-40 pt-20">
          <div className="flex flex-col items-center justify-center h-full space-y-8 px-6">
            {navItems.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  handleNavClick(e, item.href);
                  setIsNavOpen(false);
                }}
                className="text-xl sm:text-2xl font-medium text-gray-300 hover:text-white transition-colors duration-300 relative group"
                style={{
                  fontFamily: 'var(--hackquest-font-primary)',
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {item.label}
                <span 
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00f8f1] to-[#ffbd1e] transition-all duration-300 group-hover:w-full"
                />
              </Link>
            ))}
            
            {/* Mobile CTA Button */}
            <button
              className="mt-8 px-6 py-3 text-sm font-bold text-black rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #fff9cb 0%, #ffbd1e 100%)',
                boxShadow: '0 0 15px rgba(255, 249, 203, 0.3)',
                fontFamily: 'var(--hackquest-font-primary)'
              }}
            >
              REGISTER SOON
            </button>
          </div>
          
          {/* Close button overlay */}
          <button
            onClick={() => setIsNavOpen(false)}
            className="absolute top-6 right-6 text-white/60 hover:text-white text-3xl"
            aria-label="Close Menu"
          >
            ×
          </button>
        </div>
      )}
    </nav>
  );
};

export default HackQuestNavbar;