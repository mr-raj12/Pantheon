'use client';

import { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './Navigation/Navigation';
import ShinyLoader from './Loader/Loader';
import HeroSection from './Homepage/HeroSection';
import AboutSection from './Homepage/AboutSection';
import ScrollIndicator from './Homepage/ScrollIndicator';
import ErrorBoundary from './ErrorBoundary';
import Footer from './Homepage/Footer';

// GTA sections with videos
import './sections/gta6.css';
import GTAHero from './sections/Hero';
import FirstVideo from './sections/FirstVideo';
import Jason from './sections/Jason';
import SecondVideo from './sections/SecondVideo';
import Lucia from './sections/Lucia';
import PostCard from './sections/PostCard';
import Final from './sections/Final';
import Outro from './sections/Outro';
import Sponsors from './PastSponors';
import CircularSlider from './CircularSlider';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface PantheonHomepageProps {
  className?: string;
}

export default function PantheonHomepage({ className = '' }: PantheonHomepageProps) {
  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Loader timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const heroMainContainerRef = useRef<HTMLDivElement>(null);
  const heroMainLogoRef = useRef<HTMLDivElement>(null);
  const heroMainImageRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroTextLogoRef = useRef<HTMLDivElement>(null);
  const hero1ContainerRef = useRef<HTMLDivElement>(null);
  const hero2ContainerRef = useRef<HTMLDivElement>(null);
  // Add sponsors ref
  const sponsorsContainerRef = useRef<HTMLDivElement>(null);
  // Add circular slider ref
  const circularSliderRef = useRef<HTMLDivElement>(null);

  const toggleNavigation = () => {
    setIsNavOpen(prev => !prev);
  };

  useGSAP(() => {
    if (isLoading) return;

    try {
      // Check if refs are available
      if (!heroMainContainerRef.current || !overlayRef.current || !containerRef.current) {
        setError('Animation elements not found');
        return;
      }

      // First step
      gsap.from(heroMainContainerRef.current, {
        scale: 1.45,
        duration: 2.8,
        ease: 'power3.out',
      });

      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        onComplete: () => {
          document.body.style.overflow = 'visible';
          document.body.style.overflowX = 'hidden';
          gsap.to(containerRef.current, {
            filter: 'brightness(1)',
            duration: 4.5,
            ease: 'power1.inOut',
          });
        },
      });

      gsap.fromTo(
        containerRef.current,
        {
          opacity: 0.7,
          filter: 'brightness(0.5) saturate(0.8)',
        },
        {
          opacity: 1,
          filter: 'brightness(1) saturate(1)',
          duration: 4,
          ease: 'power2.out',
        }
      );

      // Scroll Indicator bounce
      const bounceTimeline = gsap.timeline({ repeat: -1, yoyo: true });
      bounceTimeline.to(scrollIndicatorRef.current, {
        y: 0,
        opacity: 0.6,
        duration: 2.8,
        ease: 'power1.inOut',
      });

      // Function to check if page scrolled to bottom
    function checkScrollBottom() {
  const scrollTop = window.scrollY || window.pageYOffset;
  const windowHeight = window.innerHeight;
  const docHeight = document.documentElement.scrollHeight;

  if (scrollTop + windowHeight >= docHeight - 600) {
    // Fade out scrollIndicator, then hide it and pause the timeline
    gsap.to(scrollIndicatorRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: 'power1.out',
      onComplete: () => {
        gsap.set(scrollIndicatorRef.current, { display: 'none' });
      },
    });
    bounceTimeline.pause();
  } else {
    // Show element first then fade in
    gsap.set(scrollIndicatorRef.current, { display: 'block' });
    gsap.to(scrollIndicatorRef.current, {
      opacity: 0.6,
      duration: 0.5,
      ease: 'power1.in',
    });
    if (bounceTimeline.paused()) bounceTimeline.resume();
  }
}


    // Attach scroll listener
    window.addEventListener('scroll', checkScrollBottom);

    // Initial check on mount
    checkScrollBottom();

    
      // Scroll animations
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          scrub: 2,
          pin: true,
          start: 'top top',
          end: '+=6000', // Extended for sponsors section and circular slider
        },
      });

      tl.set(heroMainContainerRef.current, { scale: 1 });
      tl.to(heroMainContainerRef.current, { scale: 1.2, duration: 1 });

      tl.to(heroMainLogoRef.current, { opacity: 0, duration: 0.5 }, '<');
      tl.to(heroMainImageRef.current, { opacity: 0, duration: 0.9, ease: 'power2.out' }, '<+=0.5');
      tl.to(heroMainContainerRef.current, { backgroundSize: '40vh', duration: 1.5 }, '<+=0.2');

      tl.fromTo(
        heroTextRef.current,
        {
          backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)`,
        },
        {
          backgroundImage: `radial-gradient(circle at 50% 3.9575vh, rgb(255,213,133) 0vh, rgb(247,77,82) 50.011vh, rgb(145,42,105) 90.0183vh, rgba(32,31,66,0) 140.599vh)`,
          duration: 3,
        },
        '<1.2'
      );

      tl.fromTo(
        heroTextLogoRef.current,
        {
          opacity: 0,
          maskImage: `radial-gradient(circle at 50% 145.835%, rgb(0,0,0) 36.11%, rgba(0,0,0,0) 68.055%)`,
        },
        {
          opacity: 1,
          maskImage: `radial-gradient(circle at 50% 105.594%, rgb(0,0,0) 62.9372%, rgba(0,0,0,0) 81.4686%)`,
          duration: 3,
        },
        '<0.2'
      );

      tl.set(heroMainContainerRef.current, { opacity: 0 });
      tl.to(hero1ContainerRef.current, { scale: 0.85, duration: 3 }, '<-=3');

      tl.set(
        hero1ContainerRef.current,
        {
          maskImage: `radial-gradient(circle at 50% 16.1137vh, rgb(0,0,0) 96.1949vh, rgba(0,0,0,0) 112.065vh)`,
        },
        '<+=2.1'
      );

      tl.to(
        hero1ContainerRef.current,
        {
          maskImage: `radial-gradient(circle at 50% -40vh, rgb(0,0,0) 0vh, rgba(0,0,0,0) 80vh)`,
          duration: 2,
        },
        '<+=0.2'
      );

      tl.to(heroTextLogoRef.current, { opacity: 0, duration: 2 }, '<1.5');
      tl.set(hero1ContainerRef.current, { opacity: 0 });
      tl.set(hero2ContainerRef.current, { visibility: 'visible' });

      tl.to(hero2ContainerRef.current, { opacity: 1, duration: 3 }, '<+=0.2');

      tl.fromTo(
        hero2ContainerRef.current,
        {
          scale: 1,
          maskImage: `linear-gradient(to top, rgb(0,0,0) 85%, rgba(0,0,0,0) 100%)`,
          backgroundImage: `radial-gradient(circle at 50% 200vh,
            rgba(255,214,135,0) 0,
            rgba(157,47,106,0.1) 90vh,
            rgba(157,47,106,0.2) 120vh,
            rgba(32,31,66,0) 150vh)`,
        },
        {
          scale: 1,
          maskImage: `linear-gradient(to top, rgb(0,0,0) 85%, rgba(0,0,0,0) 100%)`,
          backgroundImage: `radial-gradient(circle at 50% 3.95vh,
            rgba(255,213,133,0.25) 0vh,
            rgba(247,77,82,0.25) 50vh,
            rgba(145,42,105,0.3) 90vh,
            rgba(32,31,66,0) 140vh)`,
          duration: 3,
        },
        '<1.2'
      );

      // Transition from About to Sponsors
      tl.to(
        hero2ContainerRef.current,
        {
          scale: 0.8,
          opacity: 0,
          maskImage: `linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)`,
          duration: 2,
        },
        '+=1'
      );

      // Show sponsors section
      if (sponsorsContainerRef.current) {
        tl.set(sponsorsContainerRef.current, { visibility: 'visible', opacity: 0 });

        tl.fromTo(
          sponsorsContainerRef.current,
          {
            opacity: 0,
            scale: 0.9,
            y: 100,
            filter: 'brightness(0.3) saturate(0.5)',
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            filter: 'brightness(1) saturate(1)',
            duration: 3,
            ease: 'power2.out',
          },
          '<+=0.5'
        );

        // Animate sponsors cards with stagger effect
        // const sponsorCards = sponsorsContainerRef.current.querySelectorAll('.sponsor-card');
        // if (sponsorCards.length > 0) {
        //   tl.fromTo(
        //     sponsorCards,
        //     {
        //       y: 0,
        //       opacity: 0,
        //       scale: 0.8,
        //     },
        //     {
        //       y: 0,
        //       opacity: 1,
        //       scale: 1,
        //       duration: 1.5,
        //       stagger: 0.2,
        //       ease: 'back.out(1.7)',
        //     },
        //     '<+=1'
        //   );
        // }

        // Transition from Sponsors to Circular Slider
        tl.to(
          sponsorsContainerRef.current,
          {
            scale: 0.8,
            opacity: 0,
            y: -100,
            duration: 2,
          },
          '+=2'
        );
      }

      // Show circular slider section
      if (circularSliderRef.current) {
        tl.set(circularSliderRef.current, { visibility: 'visible', opacity: 0 });

        tl.fromTo(
          circularSliderRef.current,
          {
            opacity: 0,
            scale: 0.9,
            y: 100,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 3,
            ease: 'power2.out',
          },
          '<+=0.5'
        );
      }

      // Return cleanup function to remove listener and kill timelines
    return () => {
      window.removeEventListener('scroll', checkScrollBottom);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      bounceTimeline.kill();
    };

    } catch (error) {
      console.error('GSAP Animation Error:', error);
      setError('Animation failed to load');
    }
  }, [isLoading, error]);

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1c1829] via-[#1b1828] to-[#111117] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-[#ff6b9d] mb-4">Something went wrong</h2>
          <p className="text-[#ffb0c4] mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] text-white px-6 py-2 rounded-full"
          >
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <main
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#000000ff',
          height: '100vh',
          width: '100vw',
        }}
      >
        <ShinyLoader src="/pantheon_logo_purple.png" size={150} />
      </main>
    );
  }

  return (
    <ErrorBoundary>
      <div className={className}>
        <Navigation isOpen={isNavOpen} setIsOpen={setIsNavOpen} onToggle={toggleNavigation} />

        <div
          ref={containerRef}
          className="min-h-screen relative bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117]"
          style={{ filter: 'brightness(1.4)' }}
        >
          <div ref={overlayRef} className="fixed inset-0 bg-black z-[1] pointer-events-none" />

          <HeroSection
            heroMainContainerRef={heroMainContainerRef}
            heroMainLogoRef={heroMainLogoRef}
            heroMainImageRef={heroMainImageRef}
            heroTextRef={heroTextRef}
            heroTextLogoRef={heroTextLogoRef}
            hero1ContainerRef={hero1ContainerRef}
          />

          <AboutSection hero2ContainerRef={hero2ContainerRef} />

          <ScrollIndicator scrollIndicatorRef={scrollIndicatorRef} />
          {/* Sponsors section with ref and initially hidden */}
          <div
            ref={sponsorsContainerRef}
            className="absolute top-4 w-full min-h-screen flex items-center justify-center"
            style={{ visibility: 'hidden', opacity: 0 }}
          >
            <Sponsors />
          </div>

          {/* Circular Slider section */}
          <div
            ref={circularSliderRef}
            className="absolute top-4 w-full min-h-screen"
            style={{ visibility: 'hidden', opacity: 0 }}
          >
            <CircularSlider />
          </div>

          {/* <div className='py-20' ></div> */}

        </div>
          <Footer />

        {/* GTA sections with Jason and Lucia videos */}
        {/* <div className="gta-sections-wrapper relative z-0">
          {/* <GTAHero /> 
          <FirstVideo />
          <Jason />
          <SecondVideo />
          <Lucia />
          <PostCard />
          <Final />
          <Outro />
        </div> */}

      </div>
    </ErrorBoundary>
  );
}