"use client";

import { useRef, forwardRef } from "react";
import Image from "next/image";

interface HeroSectionProps {
  heroMainContainerRef: React.RefObject<HTMLDivElement|null>;
  heroMainLogoRef: React.RefObject<HTMLDivElement|null>;
  heroMainImageRef: React.RefObject<HTMLDivElement|null>;
  heroTextRef: React.RefObject<HTMLHeadingElement|null>;
  heroTextLogoRef: React.RefObject<HTMLDivElement|null>;
  hero1ContainerRef: React.RefObject<HTMLDivElement|null>;
}

const HeroSection = forwardRef<HTMLDivElement, HeroSectionProps>(
  (
    {
      heroMainContainerRef,
      heroMainLogoRef,
      heroMainImageRef,
      heroTextRef,
      heroTextLogoRef,
      hero1ContainerRef,
    },
    ref
  ) => {
    return (
      <div ref={hero1ContainerRef} id="hero" className="w-full h-screen relative">
        <div
          ref={heroMainContainerRef}
          className="w-full h-screen relative transform scale-100 bg-no-repeat bg-center bg-origin-content pb-[200px]"
          style={{
            backgroundImage: "url('/logo_white.svg')",
            backgroundSize: "1000vh",
            backgroundPosition: "50% 60%",
          }}
        >
          <div
            ref={heroMainImageRef}
            className="w-full h-screen absolute inset-0 flex"
          >
            {[
              "/Copy of DSC_1826.jpg",
              "/_MG_0017.jpg",
              "/_DSC0044.jpg",
              "/_MG_2177.jpg",
            ].map((src, i) => (
              <div key={i} className="relative flex-1 overflow-hidden group">
                <Image
                  src={src}
                  alt={`Hero ${i}`}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-105 brightness-25 group-hover:brightness-100"
                  draggable={false}
                />
              </div>
            ))}
          </div>

          {/* Two side-by-side logo images */}
          <div
            ref={heroMainLogoRef}
            className="w-full h-screen absolute inset-0 z-[1] flex items-center justify-center gap-6 pointer-events-none"
          >
            {/* <Image
              src="/pantheon_logo_purple.png"
              alt="Pantheon Emblem"
              width={200}
              height={200}
              className="h-[20vh] pb-14 w-auto object-contain"
              draggable={false}
            /> */}
            <Image
              src="/logo_white.svg"
              alt="Pantheon Logo"
              width={200}
              height={200}
              className="h-[20vh] w-auto object-contain"
              draggable={false}
            />
          </div>
        </div>

        {/* Section 2 */}
        <div className="w-full h-screen absolute inset-0 -z-[1] bg-transparent flex flex-col justify-between items-center gap-16">
          <div
            ref={heroTextLogoRef}
            className="flex items-center justify-center bg-no-repeat bg-center bg-origin-"
            style={{
              backgroundImage: "url('/pantheon_logo_purple.png')",
              backgroundPosition: "50% 41.7%",
              backgroundSize: "28vh",
              width: "100%",
              height: "40vh",
            }}
          />
          <div>
            <h3
              ref={heroTextRef}
              className="text-[#ffb0c4] text-center capitalize text-7xl lg:text-8xl leading-[0.9] w-full"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)`,
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                height: "40vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily : "pricedown"
              }}
            >
              TRADITION TO
              <br />
              TECHNOLOGY
            </h3>
          </div>
        </div>
      </div>
    );
  }
);

HeroSection.displayName = "HeroSection";

export default HeroSection;
