'use client';

import React from 'react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer 
      id='contact' 
      className="min-h-48 text-gray-300 py-12 px-6 flex justify-center relative overflow-hidden "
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
      {/* Subtle background glow */}
      <div className="absolute inset-0 opacity-3">
        <div 
          className="w-full h-full"
          style={{
            background: 'radial-gradient(ellipse at center, #fff9cb 0%, transparent 80%)',
            filter: 'blur(120px)'
          }}
        />
      </div>

      <div className="w-full max-w-6xl mx-auto flex flex-col justify-center items-center relative z-10 text-center space-y-10">
        
        {/* Explore - Logo - Contact Row */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          
          {/* Pantheon Logo Section → FIRST on mobile */}
          <div className="flex flex-col items-center gap-4 justify-self-center w-full max-w-xs order-1 md:order-2">
            <div className="w-24 h-24 relative">
              <Image 
                src="/pantheon/pantheon_Emblem_White.png" 
                alt="Pantheon Emblem" 
                fill
                className="object-contain opacity-90"
                sizes="64px"
                priority
              />
            </div>
            <div className="h-12 relative w-56">
              <Image 
                src="/pantheon/logo_white.svg" 
                alt="Pantheon" 
                fill
                className="object-contain opacity-90"
                style={{ filter: 'brightness(1.1)' }}
                sizes="160px"
              />
            </div>
            <p 
              className="text-sm tracking-wide"
              style={{ color: '#ffb0c4', fontFamily: '"Round", sans-serif' }}
            >
              5<sup>th</sup> – 7<sup>th</sup> September
            </p>
          </div>

          {/* Explore Section → SECOND on mobile */}
          <div className="flex flex-col gap-4 justify-self-center text-center md:text-left w-full max-w-xs order-2 md:order-1">
            <h4 
              className="font-bold text-xl"
              style={{ 
                color: '#fff9cb',
                fontFamily: '"Round Bold", sans-serif'
              }}
            >
              EXPLORE
            </h4>
            <div className="flex flex-col gap-2 text-lg">
              <a href="/hackquest" className="text-gray-400 hover:text-[#fff9cb] transition-colors duration-300">HackQuest</a>
              <a href="/events" className="text-gray-400 hover:text-[#fff9cb] transition-colors duration-300">Events</a>
              <a href="/gallery" className="text-gray-400 hover:text-[#fff9cb] transition-colors duration-300">Gallery</a>
              <a href="/sponsors" className="text-gray-400 hover:text-[#fff9cb] transition-colors duration-300">Sponsors</a>
              
            </div>
          </div>

          {/* Contact Section → THIRD on mobile */}
          <div className="flex flex-col gap-4 justify-self-center text-center md:text-right w-full max-w-xs order-3 md:order-3">
            <div 
              className="font-bold text-xl"
              style={{ 
                color: '#fff9cb',
                fontFamily: '"Round Bold", sans-serif'
              }}
            >
              CONTACT US
            </div>
            <div className="flex flex-col gap-2 text-lg">
              <p 
              className="text-gray-300 font-medium"
              style={{ color: '#ffb0c4' }}
              >
              Mrityunjay Raj
              </p>
              <a 
              href="tel:+917970797810" 
              className="text-gray-400 hover:text-[#fff9cb] transition-colors duration-300"
              >
              +91 9471828932
              </a>
              <p 
              className="text-gray-300 font-medium"
              style={{ color: '#ffb0c4' }}
              >
              Rishav Kamal
              </p>
              <a 
              href="tel:+919876543210" 
              className="text-gray-400 hover:text-[#fff9cb] transition-colors duration-300"
              >
              +91 7667993009
              </a>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex gap-4">
          {/* Instagram */}
          <a 
            href="https://www.instagram.com/pantheon_techfest/" 
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group"
            style={{
              background: 'rgba(255, 249, 203, 0.1)',
              border: '1px solid rgba(255, 176, 196, 0.25)'
            }}
          >
            <svg 
              className="w-5 h-5 text-gray-400 group-hover:text-[#fff9cb] transition-colors duration-300" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          
          {/* Facebook */}
          <a 
            href="https://www.facebook.com/bitmesra.pantheon/" 
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group"
            style={{
              background: 'rgba(255, 249, 203, 0.1)',
              border: '1px solid rgba(255, 176, 196, 0.25)'
            }}
          >
            <svg 
              className="w-5 h-5 text-gray-400 group-hover:text-[#fff9cb] transition-colors duration-300" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a 
            href="https://pantheon25.com/privacy" 
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group"
            style={{
              background: 'rgba(255, 249, 203, 0.1)',
              border: '1px solid rgba(255, 176, 196, 0.25)'
            }}
            aria-label="Privacy Policy"
          >
            {/* Privacy Icon (Lock) */}
            <svg 
              className="w-5 h-5 text-gray-400 group-hover:text-[#fff9cb] transition-colors duration-300" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M17 8V7a5 5 0 0 0-10 0v1a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-7a3 3 0 0 0-3-3zm-8-1a3 3 0 0 1 6 0v1H9V7zm10 11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7zm-5-3a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/>
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <div className="pt-4">
          <p 
            className="text-xs text-gray-500"
            style={{ fontFamily: '"Round", sans-serif' }}
          >
            © {new Date().getFullYear()} PANTHEON • BIT MESRA
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
