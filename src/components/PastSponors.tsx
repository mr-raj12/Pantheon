"use client";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import React from "react";
import Image from "next/image";
// import { LampContainer } from "./lamp";

const sponsors = [
  { text: "Jharkhand Tourism - Title Sponsor", image: "/sponsors/JharkhandTourism.png" },
  { text: "CMPDI", image: "/sponsors/Cmpdi.png" },
  { text: "SBI - Banking Partner", image: "/sponsors/SBI.png" },
  { text: "RedBull", image: "/sponsors/Red-Bull.png" },
  { text: "Nestle", image: "/sponsors/Nestle.png" },
  { text: "Frostive", image: "/sponsors/Frostive.png" },
];

// Duplicate list for marquee
const infiniteSponsors = [...sponsors, ...sponsors];

const Sponsors = () => {
  useEffect(() => {
    AOS.init({ once: false, duration: 500, easing: "ease-in-out" });
  }, []);

  return (
    <div className="min-h-screen text-white overflow-hidden">
      <div className="relative py-12 sm:py-16 lg:py-20 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Heading */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-center mb-12 sm:mb-16 lg:mb-20">
          <span
            style={{ fontFamily: "pricedown" }}
            className="bg-clip-text text-transparent bg-gradient-to-r from-[#FFD685] via-[#F74D52] to-[#912A69]"
          >
            Past Sponsors
          </span>
        </h2>

        {/* Sponsors - Two Rows */}
        <div className="w-full flex flex-col gap-12">
          
          {/* First Row: left → right */}
          <div className="overflow-hidden w-full">
            <div className="flex space-x-6 sm:space-x-8 w-max items-center animate-scroll-right">
              {[...Array(2)].map((_, i) => (
                <React.Fragment key={i}>
                  {infiniteSponsors.map((sponsor, index) => (
                    <div
                      key={`${sponsor.text}-${index}-row1-${i}`}
                      className="sponsor-card flex-none w-36 h-36 sm:w-44 sm:h-44 lg:w-56 lg:h-56 relative group transition-all duration-300 hover:scale-105"
                    >
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#FFD685]/20 via-[#F74D52]/20 to-[#912A69]/20 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300"></div>
                      
                      {/* Card */}
                      <div className="w-full h-full flex flex-col items-center justify-center 
                                      backdrop-blur-xl rounded-xl p-4 sm:p-6 
                                      border border-[#FFD685]/10 group-hover:border-[#FFD685]/50 
                                      shadow-lg group-hover:shadow-[0_0_20px_#FFD685]
                                      transition-all duration-300">
                        <Image 
                          src={sponsor.image} 
                          alt={sponsor.text} 
                          width={160} height={160} 
                          className="w-[70%] h-[70%] object-contain mb-3 drop-shadow-xl" 
                        />
                        <p className="text-center text-[#F6F1E2] font-semibold text-xs sm:text-sm md:text-base line-clamp-2">
                          {sponsor.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Second Row: right → left */}
          <div className="overflow-hidden w-full">
            <div className="flex space-x-6 sm:space-x-8 w-max items-center animate-scroll-left">
              {[...Array(2)].map((_, i) => (
                <React.Fragment key={i}>
                  {infiniteSponsors.map((sponsor, index) => (
                    <div
                      key={`${sponsor.text}-${index}-row2-${i}`}
                      className="sponsor-card flex-none w-36 h-36 sm:w-44 sm:h-44 lg:w-56 lg:h-56 relative group transition-all duration-300 hover:scale-105"
                    >
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#FFD685]/20 via-[#F74D52]/20 to-[#912A69]/20 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300"></div>
                      
                      {/* Card */}
                      <div className="w-full h-full flex flex-col items-center justify-center 
                                      backdrop-blur-xl rounded-xl p-4 sm:p-6 
                                      border border-[#FFD685]/10 group-hover:border-[#FFD685]/50 
                                      shadow-lg group-hover:shadow-[0_0_20px_#FFD685]
                                      transition-all duration-300">
                        <Image 
                          src={sponsor.image} 
                          alt={sponsor.text} 
                          width={160} height={160} 
                          className="w-[70%] h-[70%] object-contain mb-3 drop-shadow-xl" 
                        />
                        <p className="text-center text-[#F6F1E2] font-semibold text-xs sm:text-sm md:text-base line-clamp-2">
                          {sponsor.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Sponsors;
