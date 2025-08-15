// 'use client';

// import { useRef, useState, useEffect } from 'react';
// import { useGSAP } from '@gsap/react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import Navigation from './Navigation';
// import ShinyLoader from './Loader/Loader'; // your SVG shiny loader component

// if (typeof window !== 'undefined') {
//   gsap.registerPlugin(ScrollTrigger);
// }

// export default function PantheonHomepage() {
//   const [isNavOpen, setIsNavOpen] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);

//   // Loader timeout
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 3000); // 3s loader
//     return () => clearTimeout(timer);
//   }, []);

//   const containerRef = useRef(null);
//   const overlayRef = useRef(null);
//   const heroMainContainerRef = useRef(null);
//   const heroMainLogoRef = useRef(null);
//   const heroMainImageRef = useRef(null);
//   const scrollIndicatorRef = useRef(null);
//   const heroTextRef = useRef(null);
//   const heroTextLogoRef = useRef(null);
//   const hero1ContainerRef = useRef(null);
//   const hero2ContainerRef = useRef(null);

//   const toggleNavigation = () => {
//     setIsNavOpen(!isNavOpen);
//   };

//   useGSAP(() => {
//     if (isLoading) return; 

//     // First step
//     gsap.from(heroMainContainerRef.current, {
//       scale: 1.45,
//       duration: 2.8,
//       ease: "power3.out",
//     });

//     gsap.to(overlayRef.current, {
//       opacity: 0,
//       duration:0.8,
//       ease: "power3.out",
//       onComplete: () => {
//         document.body.style.overflow = "visible";
//         document.body.style.overflowX = "hidden";
//         gsap.to(containerRef.current, {
//           filter: "brightness(1)",
//           duration: 4.5,
//           ease: "power1.inOut"
//         });
//       },
//     });

//     gsap.fromTo(
//       containerRef.current,
//       { 
//         opacity: 0.7, 
//         filter: "brightness(0.5) saturate(0.8)" 
//       },
//       { 
//         opacity: 1, 
//         filter: "brightness(1) saturate(1)", 
//         duration: 4, 
//         ease: "power2.out"
//       }
//     );

//     // Scroll Indicator
//     const bounceTimeline = gsap.timeline({ repeat: -1, yoyo: true });
//     bounceTimeline.to(scrollIndicatorRef.current, {
//       y: 0,
//       opacity: 0.6,
//       duration: 2.8,
//       ease: "power1.inOut",
//     });

//     // Scroll animations
//     const tl = gsap.timeline({
//       scrollTrigger: {
//         trigger: containerRef.current,
//         scrub: 2,
//         pin: true,
//         start: "top top",
//         end: "+=2000",
//       },
//     });

//     tl.set(heroMainContainerRef.current, { scale: 1 });
//     tl.to(heroMainContainerRef.current, { scale: 1.5, duration: 1 });

//     tl.to(heroMainLogoRef.current, { opacity: 0, duration: 0.5 }, "<");
//     tl.to(heroMainImageRef.current, { opacity: 0, duration: 0.9, ease: "power2.out" }, "<+=0.5");
//     tl.to(heroMainContainerRef.current, { backgroundSize: "28vh", duration: 1.5 }, "<+=0.2");

//     tl.fromTo(
//       heroTextRef.current,
//       {
//         backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)`,
//       },
//       {
//         backgroundImage: `radial-gradient(circle at 50% 3.9575vh, rgb(255,213,133) 0vh, rgb(247,77,82) 50.011vh, rgb(145,42,105) 90.0183vh, rgba(32,31,66,0) 140.599vh)`,
//         duration: 3,
//       },
//       "<1.2"
//     );

//     tl.fromTo(
//       heroTextLogoRef.current,
//       {
//         opacity: 0,
//         maskImage: `radial-gradient(circle at 50% 145.835%, rgb(0,0,0) 36.11%, rgba(0,0,0,0) 68.055%)`,
//       },
//       {
//         opacity: 1,
//         maskImage: `radial-gradient(circle at 50% 105.594%, rgb(0,0,0) 62.9372%, rgba(0,0,0,0) 81.4686%)`,
//         duration: 3,
//       },
//       "<0.2"
//     );

//     tl.set(heroMainContainerRef.current, { opacity: 0 });
//     tl.to(hero1ContainerRef.current, { scale: 0.85, duration: 3 }, "<-=3");

//     tl.set(
//       hero1ContainerRef.current,
//       {
//         maskImage: `radial-gradient(circle at 50% 16.1137vh, rgb(0,0,0) 96.1949vh, rgba(0,0,0,0) 112.065vh)`,
//       },
//       "<+=2.1"
//     );

//     tl.to(
//       hero1ContainerRef.current,
//       {
//         maskImage: `radial-gradient(circle at 50% -40vh, rgb(0,0,0) 0vh, rgba(0,0,0,0) 80vh)`,
//         duration: 2,
//       },
//       "<+=0.2"
//     );

//     tl.to(heroTextLogoRef.current, { opacity: 0, duration: 2 }, "<1.5");
//     tl.set(hero1ContainerRef.current, { opacity: 0 });
//     tl.set(hero2ContainerRef.current, { visibility: "visible" });

//     tl.to(hero2ContainerRef.current, { opacity: 1, duration: 3 }, "<+=0.2");

//     tl.fromTo(
//       hero2ContainerRef.current,
//       {
//         backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)`,
//       },
//       {
//         backgroundImage: `radial-gradient(circle at 50% 3.9575vh, rgb(255,213,133) 0vh, rgb(247,77,82) 50.011vh, rgb(145,42,105) 90.0183vh, rgba(32,31,66,0) 140.599vh)`,
//         duration: 3,
//       },
//       "<1.2"
//     );

//     return () => {
//       ScrollTrigger.getAll().forEach(trigger => trigger.kill());
//       bounceTimeline.kill();
//     };
//   }, [isLoading]); // only start GSAP after loading finishes

//   // Loader screen
//   if (isLoading) {
//     return (
//       <main
//         style={{
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           background: "#000000ff",
//           height: "100vh",
//           width: "100vw",
//         }}
//       >
//         <ShinyLoader src="/pantheon_logo_purple.png" size={150} />
//       </main>
//     );
//   }

//   return (
//     <div>
//       {/* Navigation */}
//       <Navigation isOpen={isNavOpen} onToggle={toggleNavigation} />

//       <div
//         ref={containerRef}
//         className="min-h-screen relative bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117]"
//         style={{ filter: "brightness(1.4)" }}
//       >
//         <div ref={overlayRef} className="fixed inset-0 bg-black z-[1] pointer-events-none" />
//         <div ref={hero1ContainerRef} className="w-full h-screen relative">
//           <div
//             ref={heroMainContainerRef}
//             className="w-full h-screen relative transform scale-100 bg-no-repeat bg-center bg-origin-content pb-[200px]"
//             style={{
//               backgroundImage: "url('/logo_white.svg')",
//               backgroundSize: "1000vh",
//               backgroundPosition: "50% 41.7%"
//             }}
//           >
//             <div
//               ref={heroMainImageRef}
//               className="w-full h-screen absolute inset-0 flex"
//             >
//               {["/Copy of DSC_1826.jpg", "/_MG_0017.jpg", "/_DSC0044.jpg", "/_MG_2177.jpg"].map((src, i) => (
//                 <div key={i} className="relative flex-1 overflow-hidden group">
//                   <img
//                     src={src}
//                     alt={`Hero ${i}`}
//                     className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 brightness-25 group-hover:brightness-100"
//                     draggable={false}
//                   />
//                 </div>
//               ))}
//             </div>

//             {/* Two side-by-side logo images */}
//             <div
//               ref={heroMainLogoRef}
//               className="w-full h-screen absolute inset-0 z-[1] flex items-center justify-center gap-6 pointer-events-none"
//             >
//               <img
//                 src="/pantheon_logo_purple.png"
//                 alt="Pantheon Emblem"
//                 className="h-[20vh] object-contain"
//                 draggable={false}
//               />
//               <img
//                 src="/logo_white.svg"
//                 alt="Pantheon Logo"
//                 className="h-[20vh] object-contain"
//                 draggable={false}
//               />
//             </div>
//           </div>

//           {/* Section 2 */}
//           <div className="w-full h-screen absolute inset-0 -z-[1] bg-transparent flex flex-col justify-center items-center gap-16">
//             <div
//               ref={heroTextLogoRef}
//               className="flex items-center justify-center bg-no-repeat bg-center bg-origin-content"
//               style={{
//                 backgroundImage: "url('/pantheon_logo_purple.png')",
//                 backgroundPosition: "50% 41.7%",
//                 backgroundSize: "28vh",
//                 width: "100%",
//                 height: "40vh",
//               }}
//             />
//             <div>
//               <h3
//                 ref={heroTextRef}
//                 className="text-[#ffb0c4] text-center uppercase text-7xl lg:text-8xl leading-[0.9] w-full"
//                 style={{
//                   backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)`,
//                   WebkitTextFillColor: "transparent",
//                   backgroundClip: "text",
//                   height: "40vh",
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                 }}
//               >
//                 Sep 5 - 7<br />2025
//               </h3>
//             </div>
//           </div>
//         </div>

//         {/* About Section */}
//         <div
//           ref={hero2ContainerRef}
//           className="absolute inset-0 flex justify-center items-center h-screen opacity-0 invisible"
//           style={{
//             backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)`,
//             WebkitTextFillColor: 'transparent',
//             backgroundClip: 'text'
//           }}
//         >
//           <div className="flex flex-col gap-6 text-left max-w-[900px] w-full [padding-left:40px!important] [padding-right:40px!important] md:px-12">
//             <h3 className="font-extrabold leading-[1.1] text-[56px] md:text-[79px]">
//               Tradition to Technology
//             </h3>
//             <p className="leading-tight text-[24px] md:text-[36px]">
//               Pantheon is the annual science and technology festival of Birla Institute of Technology, Mesra. It&apos;s a platform for students to showcase their technical skills and creativity through various events and workshops. The festival theme often revolves around{" "}Science and Technology for Societal Development.
//             </p>
//           </div>
//         </div>

//         {/* Scroll Indicator */}
//         <div
//           ref={scrollIndicatorRef}
//           className="absolute bottom-[10%] lg:bottom-[30px] left-1/2 transform -translate-x-1/2 w-[34px] h-[14px] z-10"
//         >
//           <svg width="34" height="14" viewBox="0 0 34 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" className="text-[#ffb0c4] w-full h-full">
//             <path
//               fillRule="evenodd"
//               clipRule="evenodd"
//               d="M33.5609 1.54346C34.0381 2.5875 33.6881 3.87821 32.7791 4.42633L17.0387 13.9181L1.48663 4.42115C0.580153 3.86761 0.235986 2.57483 0.717909 1.53365C1.19983 0.492464 2.32535 0.097152 3.23182 0.650692L17.0497 9.08858L31.051 0.64551C31.96 0.0973872 33.0837 0.499411 33.5609 1.54346Z"
//               fill="currentColor"
//             />
//           </svg>
//         </div>
//       </div>
//     </div>
//   );
// }



'use client';

import { useRef, useState, useEffect, RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './Navigation/Navigation';
import ShinyLoader from './Loader/Loader';
import HeroSection from './Homepage/HeroSection';
import AboutSection from './Homepage/AboutSection';
import ScrollIndicator from './Homepage/ScrollIndicator';
import Footer from './Homepage/Footer'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PantheonHomepage() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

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

  const toggleNavigation = () => {
    setIsNavOpen(prev => !prev);
  };

  useGSAP(() => {
    if (isLoading) return;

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

    // Scroll animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        scrub: 2,
        pin: true,
        start: 'top top',
        end: '+=2000',
      },
    });

    tl.set(heroMainContainerRef.current, { scale: 1.25 });
    tl.to(heroMainContainerRef.current, { scale: 1, duration: 1 });

    tl.to(heroMainLogoRef.current, { opacity: 0, duration: 0.5 }, '<');
    tl.to(heroMainImageRef.current, { opacity: 0, duration: 0.9, ease: 'power2.out' }, '<+=0.5');
    tl.to(heroMainContainerRef.current, { backgroundSize: '28vh', duration: 1.5 }, '<+=0.2');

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
        backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)`,
      },
      {
        backgroundImage: `radial-gradient(circle at 50% 3.9575vh, rgb(255,213,133) 0vh, rgb(247,77,82) 50.011vh, rgb(145,42,105) 90.0183vh, rgba(32,31,66,0) 140.599vh)`,
        duration: 3,
      },
      '<1.2'
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      bounceTimeline.kill();
    };
  }, [isLoading]);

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
    <div>
      <Navigation isOpen={isNavOpen} onToggle={toggleNavigation} />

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

      </div>
      <Footer />

      <ScrollIndicator scrollIndicatorRef={scrollIndicatorRef} />
    </div>
  );
}
