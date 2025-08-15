'use client';

import { forwardRef, useState } from 'react';
import Image from 'next/image';
import Navigation from '../Navigation/Navigation';

interface SponsorsSectionProps {
  id?: string;
}

const SponsorsSection = forwardRef<HTMLElement, SponsorsSectionProps>(
  ({ id = 'sponsors' }, ref) => {
    const [isNavOpen, setIsNavOpen] = useState<boolean>(false);

    const toggleNavigation = () => {
      setIsNavOpen(prev => !prev);
    };

    return (
      <section
        id={id}
        ref={ref}
        className="min-h-screen w-full relative flex items-center justify-center bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117]"
      >
        <Navigation isOpen={isNavOpen} onToggle={toggleNavigation} />
        
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/sponsor.jpg"
            alt=""
            fill
            className="object-cover"
            priority={false}
          />
        </div>
        
        {/* Content */}
        <div className="relative z-10 text-center px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto">
          {/* Coming Soon Text */}
          <div className="space-y-8 sm:space-y-10 md:space-y-12 lg:space-y-16">
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-wide leading-tight"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 50%, rgb(255,213,133) 0%, rgb(247,77,82) 30%, rgb(145,42,105) 60%, rgba(32,31,66,0.8) 90%)`,
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Sponsors
            </h1>

            <div className="w-16 sm:w-20 lg:w-24 h-0.5 sm:h-1 bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] mx-auto"></div>

            <p
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-wide leading-relaxed"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 50%, rgb(255,213,133) 0%, rgb(247,77,82) 30%, rgb(145,42,105) 60%, rgba(32,31,66,0.8) 90%)`,
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Coming Soon
            </p>
            
            <div className="space-y-6 sm:space-y-8 md:space-y-10">
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/80 leading-relaxed max-w-4xl mx-auto">
                Our valued partners and sponsors for Pantheon 2025
              </p>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-2 h-2 bg-[#ff6b9d] rounded-full opacity-60 animate-pulse"></div>
          <div className="absolute top-1/3 right-16 w-3 h-3 bg-[#9d2f6a] rounded-full opacity-40 animate-pulse delay-700"></div>
          <div className="absolute bottom-20 left-1/4 w-2 h-2 bg-[#ff6b9d] rounded-full opacity-50 animate-pulse delay-1000"></div>
          <div className="absolute bottom-32 right-10 w-3 h-3 bg-[#9d2f6a] rounded-full opacity-30 animate-pulse delay-500"></div>
        </div>
      </section>
    );
  }
);

SponsorsSection.displayName = 'SponsorsSection';

export default SponsorsSection;
