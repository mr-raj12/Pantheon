'use client';

import React, { useState, useEffect } from 'react';
import { forwardRef } from 'react';
import Image from 'next/image';
import Navigation from '../Navigation/Navigation';
import { LoadingSpinner } from '../LoadingPage';
import type { SectionProps } from '@/types';

const EventsSection = forwardRef<HTMLElement, SectionProps>(
  ({ id = 'events', className = '' }, ref) => {
    const [isLoading, setIsLoading] = useState(true);
    const [imageError, setImageError] = useState(false);
    const [isNavOpen, setIsNavOpen] = useState(false);

    const toggleNavigation = () => {
      setIsNavOpen(!isNavOpen);
    };

    useEffect(() => {
      // Simulate loading time for smooth experience
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 300);
      
      return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-[#1c1829] via-[#1b1828] to-[#111117] flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      );
    }
    return (
      <section
        id={id}
        ref={ref}
        className={`min-h-screen w-full relative flex items-center justify-center bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117] ${className}`}
      >
        <Navigation isOpen={isNavOpen} onToggle={toggleNavigation} />
        
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          {!imageError && (
            <Image
              src="/events.jpg"
              alt=""
              fill
              className="object-cover"
              priority={false}
              onError={() => setImageError(true)}
            />
          )}
        </div>
        
        {/* Content */}
        <div className="relative z-10 text-center px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto">
          {/* Main Title Section */}
          <div className="mb-12 lg:mb-16">
            <h2 
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold uppercase tracking-wider mb-6 lg:mb-8"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 50%, rgb(255,213,133) 0%, rgb(247,77,82) 30%, rgb(145,42,105) 60%, rgba(32,31,66,0.8) 90%)`,
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Events
            </h2>
            <div className="w-24 sm:w-32 lg:w-40 h-1 bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] mx-auto"></div>
          </div>
          
          {/* Coming Soon Section */}
          <div className="space-y-8 lg:space-y-12">
            <h3 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-wide leading-tight"
              style={{
                backgroundImage: `linear-gradient(135deg, #ffb0c4 0%, #ff6b9d 50%, #9d2f6a 100%)`,
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Coming Soon
            </h3>
            
            <div className="max-w-4xl mx-auto space-y-6">
              <p className="text-[#ffb0c4] text-lg sm:text-xl md:text-2xl lg:text-3xl leading-relaxed opacity-90">
                Exciting technical events, workshops, and competitions are being prepared.
              </p>
              <p className="text-[#ffb0c4] text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed opacity-75">
                Stay tuned for updates on our innovative challenges and learning opportunities.
              </p>
            </div>
            
            {/* Decorative elements */}
            <div className="flex justify-center items-center gap-3 sm:gap-4 lg:gap-6 mt-12 lg:mt-16">
              {[1, 2, 3].map((dot) => (
                <div
                  key={dot}
                  className="w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 rounded-full bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] animate-pulse"
                  style={{ animationDelay: `${dot * 0.5}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }
);

EventsSection.displayName = 'EventsSection';

export default EventsSection;
