'use client';

import { useRef, useState, useEffect, Suspense, lazy } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HackQuestNavbar, HackQuestHero } from '@/components/HackQuest';
import HackQuestLoader from '@/components/HackQuest/HackQuestLoader';
import '@/styles/hackquest.css';
import RouteLayout from '@/components/Layout/RouteLayout';
import ComingSoonPageWithImage from "@/components/ComingSoon/ComingSoonPageWithImage";

// Lazy load heavy components
const HackQuestAbout = lazy(() => import('@/components/HackQuest').then(module => ({ default: module.HackQuestAbout })));
const HackQuestPrizes = lazy(() => import('@/components/HackQuest').then(module => ({ default: module.HackQuestPrizes })));
const HackQuestPS = lazy(() => import('@/components/HackQuest').then(module => ({ default: module.HackQuestPS })));
const HackQuestTracks = lazy(() => import('@/components/HackQuest').then(module => ({ default: module.HackQuestTracks })));
const HackQuestFAQ = lazy(() => import('@/components/HackQuest').then(module => ({ default: module.HackQuestFAQ })));
const TimelineSection = lazy(() => import('@/components/Routes section/TimelineSection'));

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HackQuestPage() {
  const [isLoading, setIsLoading] = useState(false); // Default to false
  const [showSections, setShowSections] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    document.body.style.overflow = 'visible';
    // Delay showing sections to reduce initial load
    setTimeout(() => setShowSections(true), 300);
  };

  useEffect(() => {
    // Check if user has visited HackQuest page in this session
    const hasVisitedInSession = sessionStorage.getItem('hackquest-visited');
    
    if (!hasVisitedInSession) {
      // First time in this session - show loader
      setIsLoading(true);
      document.body.style.overflow = 'hidden';
      // Mark as visited in this session
      sessionStorage.setItem('hackquest-visited', 'true');
    } else {
      // Already visited in this session - skip loader
      setIsLoading(false);
      setShowSections(true);
    }

    // Add keyboard shortcut to reset loader (for testing)
    // Press Ctrl + Shift + R to reset loader
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'R') {
        sessionStorage.removeItem('hackquest-visited');
        window.location.reload();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.body.style.overflow = 'visible';
      // Cleanup ScrollTrigger instances
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [isLoading]);

  // Minimal and optimized GSAP animations
  useGSAP(() => {
    if (isLoading || !showSections) return;

    // Simple fade-in for sections
    const sections = document.querySelectorAll('.hackquest-section');
    
    sections.forEach((section) => {
      gsap.fromTo(section, 
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true // Only animate once
          }
        }
      );
    });

  }, [isLoading, showSections]);

  // Show loader if still loading
  if (isLoading) {
    return <HackQuestLoader onLoadingComplete={handleLoadingComplete} />;
  }
  
  return (
    // <div 
    //   ref={containerRef}
    //   className="hackquest-container  relative" 
    //   style={{ overflowY: 'auto', minHeight: '100vh' }} 
    //   data-page="hackquest"
    // >
    //   {/* Background Space Animation - Optimized */}
    //   <div className="fixed inset-0 w-screen h-screen overflow-hidden pointer-events-none z-0">
    //     <iframe
    //       src="/space/index.html"
    //       title="HackQuest Space Background"
    //       className="w-full h-full border-none"
    //       style={{
    //         pointerEvents: 'none',
    //         width: '200vw',
    //         height: '120vh',
    //         objectFit: 'cover',
    //         transform: 'scale(1.8)',
    //         transformOrigin: 'center center',
    //         position: 'absolute',
    //         top: '-10%',
    //         left: '-50%',
    //         filter: 'brightness(0.4) contrast(1.2)'
    //       }}
    //       loading="lazy"
    //     />
    //   </div>

    //   {/* All content with relative z-index to appear above background */}
    //   <div className="relative z-10">
    //     {/* HackQuest Navbar */}
    //     <div className="hackquest-navbar">
    //       <HackQuestNavbar />
    //     </div>
        
    //     {/* Hero Section - Loads immediately */}
    //     <div className="hackquest-section">
    //       <HackQuestHero />
    //     </div>

    //     {/* Other sections - Lazy loaded after initial phase */}
    //     {showSections && (
    //       <>
    //         <div className="hackquest-section">
    //           <Suspense fallback={<div className="h-20 bg-transparent" />}>
    //             <HackQuestAbout />
    //           </Suspense>
    //         </div>

    //         <div className="hackquest-section">
    //           <Suspense fallback={<div className="h-20 bg-transparent" />}>
    //             <HackQuestPrizes />
    //           </Suspense>
    //         </div>

    //         <div className="hackquest-section">
    //           <Suspense fallback={<div className="h-20 bg-transparent" />}>
    //             <TimelineSection />
    //           </Suspense>
    //         </div>

    //         <div className="hackquest-section">
    //           <Suspense fallback={<div className="h-20 bg-transparent" />}>
    //             <HackQuestPS />
    //           </Suspense>
    //         </div>

    //         <div className="hackquest-section">
    //           <Suspense fallback={<div className="h-20 bg-transparent" />}>
    //             <HackQuestTracks />
    //           </Suspense>
    //         </div>

    //         <div className="hackquest-section">
    //           <Suspense fallback={<div className="h-20 bg-transparent" />}>
    //             <HackQuestFAQ />
    //           </Suspense>
    //         </div>
    //       </>
    //     )}
    //   </div>
    // </div>

    <RouteLayout>
      <ComingSoonPageWithImage />
    </RouteLayout>
  );
}
