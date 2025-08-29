"use client";

import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Marquee from "react-fast-marquee";
import Image from "next/image";

const sponsors = [
  { text: "Jharkhand Tourism - Title Sponsor", image: "/sponsors/JharkhandTourism.png" },
  { text: "CMPDI", image: "/sponsors/Cmpdi.png" },
  { text: "SBI - Banking Partner", image: "/sponsors/SBI.png" },
  { text: "RedBull", image: "/sponsors/Red-Bull.png" },
  { text: "Nestle", image: "/sponsors/Nestle.png" },
  { text: "Frostive", image: "/sponsors/Frostive.png" },
];

const Sponsors = () => {
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    AOS.init({ once: false, duration: 500, easing: "ease-in-out" });

    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024); // lg breakpoint
    };

    handleResize(); // check on mount
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="h-full text-white overflow-hidden">
      <div className="relative py-12 sm:py-16 lg:py-20 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-center mb-12 sm:mb-16 lg:mb-20">
          <span
            style={{ fontFamily: "'Pricedown', cursive" }}
            className="bg-clip-text text-transparent bg-gradient-to-r from-[#FFD685] via-[#F74D52] to-[#912A69]"
          >
            Past Sponsors
          </span>
        </h2>

        {/* First Row Marquee */}
        <Marquee
          direction="left"
          gradient={false}
          speed={60}
          pauseOnHover={true}
          className="mb-12 marquee-wrapper overflow-visible"
        >
          {sponsors.map((sponsor, index) => (
            <div
              key={`row1-${index}`}
              className={`sponsor-card flex-none relative group transition-transform duration-300 mx-4
                ${isLargeScreen ? "w-64 h-64 sm:w-72 sm:h-72" : "w-36 h-36 sm:w-44 sm:h-44"}
              `}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#FFD685]/20 via-[#F74D52]/20 to-[#912A69]/20 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300"></div>
              <div
                className={`w-full h-full flex flex-col items-center justify-center backdrop-blur-xl rounded-xl p-2 sm:p-4
                  border border-[#FFD685]/10 group-hover:border-[#FFD685]/50 shadow-lg group-hover:shadow-[0_0_20px_#FFD685] transition-all duration-300
                `}
              >
                <Image
                  src={sponsor.image}
                  alt={sponsor.text}
                  width={isLargeScreen ? 220 : 160}
                  height={isLargeScreen ? 220 : 160}
                  className="object-contain mb-2 sm:mb-3 drop-shadow-xl w-[80%] h-[80%]"
                  draggable={false}
                />
                <p className="text-center text-[#F6F1E2] font-semibold text-xs sm:text-sm md:text-base line-clamp-2">
                  {sponsor.text}
                </p>
              </div>
            </div>
          ))}
        </Marquee>

        {/* Second Row Marquee (only on small screens) */}
        {!isLargeScreen && (
          <Marquee
            direction="right"
            gradient={false}
            speed={50}
            pauseOnHover={true}
            className="marquee-wrapper"
          >
            {sponsors.map((sponsor, index) => (
              <div
                key={`row2-${index}`}
                className="sponsor-card flex-none w-36 h-36 sm:w-44 sm:h-44 relative group transition-all duration-300 mx-3"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#FFD685]/20 via-[#F74D52]/20 to-[#912A69]/20 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300"></div>
                <div className="w-full h-full flex flex-col items-center justify-center backdrop-blur-xl rounded-xl p-4 sm:p-6 border border-[#FFD685]/10 group-hover:border-[#FFD685]/50 shadow-lg group-hover:shadow-[0_0_20px_#FFD685] transition-all duration-300">
                  <Image
                    src={sponsor.image}
                    alt={sponsor.text}
                    width={160}
                    height={160}
                    className="w-[70%] h-[70%] object-contain mb-3 drop-shadow-xl"
                  />
                  <p className="text-center text-[#F6F1E2] font-semibold text-xs sm:text-sm md:text-base line-clamp-2">
                    {sponsor.text}
                  </p>
                </div>
              </div>
            ))}
          </Marquee>
        )}
      </div>
    </div>
  );
};

export default Sponsors;
