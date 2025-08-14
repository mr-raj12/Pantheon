'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Navigation from './Navigation';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PantheonHomepage() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const heroMainContainerRef = useRef<HTMLDivElement>(null);
  const heroMainLogoRef = useRef<HTMLImageElement>(null);
  const heroMainImageRef = useRef<HTMLImageElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLHeadingElement>(null);
  const heroTextLogoRef = useRef<HTMLDivElement>(null);
  const hero1ContainerRef = useRef<HTMLDivElement>(null);
  const hero2ContainerRef = useRef<HTMLDivElement>(null);

  const toggleNavigation = () => {
    setIsNavOpen(!isNavOpen);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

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
      y: 20,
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
    <div 
      ref={containerRef}
      className="pantheon-container"
    >
      {/* Navigation */}
      <Navigation isOpen={isNavOpen} onToggle={toggleNavigation} />
      
      <div 
        ref={overlayRef}
        className="pantheon-overlay"
      />
      <div 
        ref={hero1ContainerRef}
        className="pantheon-hero-1-container"
      >
        <div 
          ref={heroMainContainerRef}
          className="pantheon-hero-main-container"
        >
          <Image
            ref={heroMainLogoRef}
            className="pantheon-hero-main-logo"
            draggable={false}
            src="/pantheon_logo_cut.webp"
            alt="pantheon logo"
            width={1920}
            height={1080}
            priority
          />
          <Image
            ref={heroMainImageRef}
            className="pantheon-hero-main-image"
            draggable={false}
            src="/pantheon_hero.webp"
            alt="pantheon hero"
            width={1920}
            height={1080}
            priority
          />
        </div>
        <div className="pantheon-hero-text-logo-container">
          <div 
            ref={heroTextLogoRef}
            className="pantheon-hero-text-logo"
          />
          <div>
            <h3 
              ref={heroTextRef}
              className="pantheon-hero-text"
            >
              Sep 5 - 7<br />
              2025
            </h3>
          </div>
        </div>
      </div>
      <div 
        ref={hero2ContainerRef}
        className="pantheon-hero-2-container"
      >
        <h3>Tradition to Technology</h3>
      </div>
      {/* Scroll Indicator */}
      <div 
        ref={scrollIndicatorRef}
        className="pantheon-scroll-indicator"
      >
        <svg
          width="34"
          height="14"
          viewBox="0 0 34 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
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
  );
}
