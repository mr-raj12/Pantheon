'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './Navigation';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PantheonHomepage() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const containerRef = useRef(null);
  const overlayRef = useRef(null);
  const heroMainContainerRef = useRef(null);
  const heroMainLogoRef = useRef(null);
  const heroMainImageRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const heroTextRef = useRef(null);
  const heroTextLogoRef = useRef(null);
  const hero1ContainerRef = useRef(null);
  const hero2ContainerRef = useRef(null);

  const toggleNavigation = () => {
    setIsNavOpen(!isNavOpen);
  };

  useGSAP(() => {
    // First step
    gsap.from(heroMainContainerRef.current, {
      scale: 1.45,
      duration: 2.8,
      ease: "power3.out",
    });

    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 2.8,
      ease: "power3.out",
      onComplete: () => {
        document.body.style.overflow = "visible";
        document.body.style.overflowX = "hidden";
      },
    });

    // Scroll Indicator
    const bounceTimeline = gsap.timeline({
      repeat: -1,
      yoyo: true,
    });

    bounceTimeline.to(scrollIndicatorRef.current, {
      y: 0,
      opacity: 0.6,
      duration: 0.8,
      ease: "power1.inOut",
    });

    // Create a timeline for better control
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        scrub: 2,
        pin: true,
        start: "top top",
        end: "+=2000",
      },
    });

    // Need to ensure that the scale is like this otherwise some flicks happens
    tl.set(heroMainContainerRef.current, {
      scale: 1.25,
    });

    tl.to(heroMainContainerRef.current, {
      scale: 1,
      duration: 1,
    });

    tl.to(
      heroMainLogoRef.current,
      {
        opacity: 0,
        duration: 0.5,
      },
      "<" // starts at the same time of previous animation
    );

    tl.to(
      heroMainImageRef.current,
      {
        opacity: 0,
        duration: 0.9,
      },
      "<+=0.5"
    );

    tl.to(
      heroMainContainerRef.current,
      {
        backgroundSize: "28vh",
        duration: 1.5,
      },
      "<+=0.2"
    );

    tl.fromTo(
      heroTextRef.current,
      {
        backgroundImage: `radial-gradient(
              circle at 50% 200vh,
              rgba(255, 214, 135, 0) 0,
              rgba(157, 47, 106, 0.5) 90vh,
              rgba(157, 47, 106, 0.8) 120vh,
              rgba(32, 31, 66, 0) 150vh
            )`,
      },
      {
        backgroundImage: `radial-gradient(circle at 50% 3.9575vh, rgb(255, 213, 133) 0vh,
         rgb(247, 77, 82) 50.011vh,
          rgb(145, 42, 105) 90.0183vh,
           rgba(32, 31, 66, 0) 140.599vh)`,
        duration: 3,
      },
      "<1.2" // starts 1.2 seconds before the previous animation
    );

    // logo purple
    tl.fromTo(
      heroTextLogoRef.current,
      {
        opacity: 0,
        maskImage: `radial-gradient(circle at 50% 145.835%, rgb(0, 0, 0) 36.11%, rgba(0, 0, 0, 0) 68.055%)`,
      },
      {
        opacity: 1,
        maskImage: `radial-gradient(
        circle at 50% 105.594%,
        rgb(0, 0, 0) 62.9372%,
        rgba(0, 0, 0, 0) 81.4686%
      )`,
        duration: 3,
      },
      "<0.2"
    );

    tl.set(heroMainContainerRef.current, { opacity: 0 });

    tl.to(hero1ContainerRef.current, { scale: 0.85, duration: 3 }, "<-=3");

    tl.set(
      hero1ContainerRef.current,
      {
        maskImage: `radial-gradient(circle at 50% 16.1137vh, rgb(0, 0, 0) 96.1949vh, rgba(0, 0, 0, 0) 112.065vh)`,
      },
      "<+=2.1"
    );

    tl.to(
      hero1ContainerRef.current,
      {
        maskImage: `radial-gradient(circle at 50% -40vh, rgb(0, 0, 0) 0vh, rgba(0, 0, 0, 0) 80vh)`,
        duration: 2,
      },
      "<+=0.2" // Start 0.2 seconds after the mask is set
    );

    tl.to(
      heroTextLogoRef.current,
      {
        opacity: 0,
        duration: 2,
      },
      "<1.5"
    );

    tl.set(hero1ContainerRef.current, { opacity: 0 });
    tl.set(hero2ContainerRef.current, { visibility: "visible" });

    tl.to(hero2ContainerRef.current, { opacity: 1, duration: 3 }, "<+=0.2");

    tl.fromTo(
      hero2ContainerRef.current,
      {
        backgroundImage: `radial-gradient(
              circle at 50% 200vh,
              rgba(255, 214, 135, 0) 0,
              rgba(157, 47, 106, 0.5) 90vh,
              rgba(157, 47, 106, 0.8) 120vh,
              rgba(32, 31, 66, 0) 150vh
            )`,
      },
      {
        backgroundImage: `radial-gradient(circle at 50% 3.9575vh, rgb(255, 213, 133) 0vh,
         rgb(247, 77, 82) 50.011vh,
          rgb(145, 42, 105) 90.0183vh,
           rgba(32, 31, 66, 0) 140.599vh)`,
        duration: 3,
      },
      "<1.2" // starts 1.2 seconds before the previous animation
    );

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      bounceTimeline.kill();
    };
  }, []);

  return (
    <div>
      {/* Navigation */}
      <Navigation isOpen={isNavOpen} onToggle={toggleNavigation} />

      <div
        ref={containerRef}
        className="min-h-screen relative bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117]"
      >
        <div
          ref={overlayRef}
          className="fixed inset-0 bg-black z-[1] pointer-events-none"
        />
        <div
          ref={hero1ContainerRef}
          className="w-full h-screen relative"
        >
          <div
            ref={heroMainContainerRef}
            className="w-full h-screen relative transform scale-125 bg-no-repeat bg-center bg-origin-content pb-[200px]"
            style={{
              backgroundImage: "url('/logo_white.svg')",
              backgroundSize: "1000vh",
              backgroundPosition: "50% 41.7%"
            }}
          >
            <img
              ref={heroMainImageRef}
              className="w-full h-screen absolute inset-0 object-cover"
              draggable={false}
              src="/pantheon_hero.webp"
              alt="pantheon hero"
            />
            <img
              ref={heroMainLogoRef}
              className="w-full h-screen absolute inset-0 z-[1] object-cover"
              draggable={false}
              src="/pantheon_logo_cut.webp"
              alt="pantheon logo"
            />
          </div>
          {/* Section 2 */}
          <div
            className="w-full h-screen absolute inset-0 -z-[1] bg-transparent flex flex-col justify-center items-center gap-16"
          >
            <div
              ref={heroTextLogoRef}
              className="flex items-center justify-center bg-no-repeat bg-center bg-origin-content"
              style={{
                backgroundImage: "url('/pantheon_logo_purple.png')",
                backgroundPosition: "50% 41.7%",
                backgroundSize: "28vh",
                width: "100%",
                height: "40vh", // logo gets 40% of screen height
              }}
            />
            <div>
            <h3
              ref={heroTextRef}
              className="text-[#ffb0c4] text-center uppercase text-7xl lg:text-8xl leading-[0.9] w-full"
              style={{
                backgroundImage: `radial-gradient(
                  circle at 50% 200vh,
                  rgba(255, 214, 135, 0) 0,
                  rgba(157, 47, 106, 0.5) 90vh,
                  rgba(157, 47, 106, 0.8) 120vh,
                  rgba(32, 31, 66, 0) 150vh
                )`,
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                height: "40vh", // text also gets 40% of screen height
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              Sep 5 - 7<br />
              2025
            </h3>

            </div>
          </div>

        </div>
        <div
          ref={hero2ContainerRef}
          className="w-full h-screen absolute inset-0 opacity-0 object-cover flex flex-col gap-8 justify-center items-start text-left px-8 lg:px-0 lg:max-w-[60%] lg:mx-auto invisible text-3xl lg:text-6xl"
          style={{
            backgroundImage: `radial-gradient(
              circle at 50% 200vh,
              rgba(255, 214, 135, 0) 0,
              rgba(157, 47, 106, 0.5) 90vh,
              rgba(157, 47, 106, 0.8) 120vh,
              rgba(32, 31, 66, 0) 150vh
            )`,
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          <h3 className="text-4xl lg:text-6xl">Tradition to Technology</h3>
          <p className="max-w-[90%] text-base lg:text-2xl">Experience the convergence of ancient wisdom and cutting-edge innovation.</p>
        </div>
        {/* Scroll Indicator */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-[10%] lg:bottom-[30px] left-1/2 transform -translate-x-1/2 w-[34px] h-[14px] z-10"
        >
          <svg
            width="34"
            height="14"
            viewBox="0 0 34 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
            className="text-[#ffb0c4] w-full h-full"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M33.5609 1.54346C34.0381 2.5875 33.6881 3.87821 32.7791 4.42633L17.0387 13.9181L1.48663 4.42115C0.580153 3.86761 0.235986 2.57483 0.717909 1.53365C1.19983 0.492464 2.32535 0.097152 3.23182 0.650692L17.0497 9.08858L31.051 0.64551C31.96 0.0973872 33.0837 0.499411 33.5609 1.54346Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
