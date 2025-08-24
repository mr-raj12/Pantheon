'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const HackQuestNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNavigation = () => setIsNavOpen(prev => !prev);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock page scroll when the mobile menu is open
  useEffect(() => {
    const { style } = document.body;
    const prev = style.overflow;
    style.overflow = isNavOpen ? 'hidden' : prev || '';
    return () => { style.overflow = prev; };
  }, [isNavOpen]);

  const navItems = [
    { label: 'HOME', href: '#hero' },
    { label: 'ABOUT', href: '#about' },
    { label: 'PRIZES', href: '#prizes' },
    { label: 'TIMELINE', href: '#timeline' },
    { label: 'TRACKS', href: '#hackquestPS' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      e.stopPropagation();
      const targetId = href.slice(1);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
          setTimeout(() => window.history.replaceState(null, '', href), 100);
        }
      }, 50);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 hackquest-page ${
          isNavOpen
            ? 'bg-black backdrop-blur-md border-b border-gray-800/30'
            : isScrolled
              ? 'bg-black/20 backdrop-blur-md border-b border-gray-800/30'
              : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            {/* Logo/Brand */}
            <div className="flex items-center space-x-3">
              {/* Pantheon Logo */}
              {/* Pantheon Logo */}
              <Link href="/" className="group">
                <Image
                  src="/pantheon/pantheon_Emblem_White.png"
                  alt="Pantheon logo"
                  width={40}
                  height={40}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
              </Link>

              {/* Separator Line */}
              <div className="w-px h-8 bg-gradient-to-b from-white to-gray-300"></div>

              {/* HackQuest Logo */}
              <Link href="/hackquest" className="flex items-center space-x-3 group">
                <Image
                  src="/hackquestlogo.PNG"
                  alt="Hackquest logo"
                  width={50}
                  height={50}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
                <div>
                  <div
                    className="hackquest-text-lg font-bold"
                    style={{
                      background: 'linear-gradient(135deg, #fff9cb 0%, #00f8f1 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    HACKQUEST
                  </div>
                  <div className="text-xs text-gray-400 -mt-1">PANTHEON 2025</div>
                </div>
              </Link>
            </div>

            {/* Desktop nav */}
            <div className="hidden md:flex flex-1 items-center justify-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="hackquest-nav-item text-gray-300 hover:text-white transition-colors duration-300 text-sm font-medium relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00f8f1] to-[#ffbd1e] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hackquest-responsive-hide-mobile">
              <a
                href="https://unstop.com/p/hackquest25-pantheon-techfest25-bit-mesra-ranchi-1544437"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 text-sm font-bold text-black rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #fff9cb 0%, #ffbd1e 100%)',
                  boxShadow: '0 0 15px rgba(255, 249, 203, 0.3)',
                }}
              >
                Register
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleNavigation}
                className="text-gray-300 hover:text-white transition-colors duration-300 p-2 flex flex-col gap-1"
                aria-label="Open Navigation Menu"
              >
                <span className="w-5 h-0.5 bg-current transition-all duration-300"></span>
                <span className="w-5 h-0.5 bg-current transition-all duration-300"></span>
                <span className="w-5 h-0.5 bg-current transition-all duration-300"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Glitch border */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, #00f8f1 20%, #ffbd1e 40%, #fe848f 60%, #00f8f1 80%, transparent 100%)',
            opacity: isScrolled || isNavOpen ? 0.5 : 0,
            transition: 'opacity 0.3s ease',
          }}
        />
      </nav>

      {/* MOBILE OVERLAY OUTSIDE NAV (highest z-index) */}
      {isNavOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md pt-20">
          {/* Close button */}
          <button
            onClick={() => setIsNavOpen(false)}
            className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors duration-300"
            aria-label="Close Navigation Menu"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="flex flex-col items-center justify-center h-full space-y-8">
            {[
              { label: 'HOME', href: '#hero' },
              { label: 'ABOUT', href: '#about' },
              { label: 'PRIZES', href: '#prizes' },
              { label: 'TIMELINE', href: '#timeline' },
              { label: 'TRACKS', href: '#tracks' },
              { label: 'FAQ', href: '#faq' },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  handleNavClick(e, item.href);
                  setIsNavOpen(false);
                }}
                className="text-2xl font-medium text-gray-200 hover:text-white transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default HackQuestNavbar;