"use client";

import { forwardRef } from "react";
import Image from "next/image";

interface HeroSectionProps {
  heroMainContainerRef?: React.RefObject<HTMLDivElement>;
  heroMainLogoRef?: React.RefObject<HTMLDivElement>;
  heroMainImageRef?: React.RefObject<HTMLDivElement>;
  heroTextRef?: React.RefObject<HTMLHeadingElement>;
  heroTextLogoRef?: React.RefObject<HTMLDivElement>;
  hero1ContainerRef?: React.RefObject<HTMLDivElement>;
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
      <div
        ref={hero1ContainerRef ?? ref}
        id="hero"
        className="w-full h-screen relative"
      >
        {/* Main Container */}
        <div
          ref={heroMainContainerRef}
          className="w-full h-screen relative transform scale-100 bg-no-repeat bg-center pb-[200px] "
          style={{
            backgroundImage: "url('/pantheon/pantheon_without_date.svg')",
            backgroundSize: "1000vh", // 🔹 responsive fix
            // backgroundPosition: "center",
          }}
        >
          {/* Background Image Grid */}
          <div
            ref={heroMainImageRef}
            className="w-full h-full absolute inset-0 flex flex-col md:flex-row"
          >
            {[
              "/hero-sec-img/_MG_0017.jpg",
              "/hero-sec-img/Copy of DSC_1826.jpg",
              "/gallery/_DSC0044.jpg",
              "/hero-sec-img/_MG_2177.jpg",
            ].map((src, i) => (
              <div
                key={i}
                className="
                relative
                flex-1
                overflow-hidden
                group
                w-full
                h-[25vh]           // Mobile: 25% of viewport height per image (stacked)
                md:h-full          // Desktop: full height for each column image
                max-h-[40vh]       // Cap image height on mobile
                md:max-h-none
              "
              >
                <Image
                  src={src}
                  alt={`Hero ${i}`}
                  fill
                  priority={i === 0}
                  sizes="
          (max-width: 768px) 90vw,    // Mobile: image can use full width
          (max-width: 1200px) 45vw,    // Tablet: half the width
          25vw                         // Desktop: quarter the width
        "
                  className="
          object-cover
          transition-all duration-700
          group-hover:scale-105
          brightness-30
          group-hover:brightness-100
        "
                  draggable={false}
                />
              </div>
            ))}
          </div>

          {/* Logo in Center */}
          <div
            ref={heroMainLogoRef}
            className="absolute inset-0 z-[1] flex items-center justify-center gap-4 md:gap-6 pointer-events-none px-8"
          >
            <Image
              src="/pantheon/pantheon_without_date.svg"
              alt="Pantheon Logo"
              width={180}
              height={180}
              className="max-h-[15vh] md:max-h-[20vh] w-auto object-contain  "
              draggable={false}
            />
          </div>
        </div>

        {/* Section 2 */}
        <div className="w-full h-screen absolute inset-0 -z-[1] bg-transparent flex flex-col justify-evenly items-center gap-10 md:gap-16">
          {/* Purple Logo BG */}
          <div
            ref={heroTextLogoRef}
            className="flex items-center justify-center"
            style={{
              backgroundImage: "url('/pantheon/pantheon_Emblem_White.png')",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundSize: "20vh",
              width: "100%",
              height: "30vh",
            }}
          />

          {/* Text */}
          <div className="px-4">
            <h3
              ref={heroTextRef}
              className="text-[#ffb0c4] text-center capitalize text-6xl sm:text-7xl md:text-8xl lg:text-10xl leading-tight w-full"

              // className="text-[#ffb0c4] text-center capitalize text-6xl sm:text-7xl md:text-8xl lg:text-6xl leading-tight w-full"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "PriceDown",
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
