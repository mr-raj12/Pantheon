'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';
import Link from 'next/link';
import { useSession, signIn } from 'next-auth/react';
import Link from 'next/link';

interface NavigationProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Navigation({ isOpen, onToggle }: NavigationProps) {
  const { data: session } = useSession();
  const navOverlayRef = useRef<HTMLDivElement>(null);
  const navContentRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLUListElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  // separate refs for animation layers
  const imageWrapperRef = useRef<HTMLDivElement>(null);

  const tl = useRef<gsap.core.Timeline | null>(null);

  const defaultImage = "/pantheon_logo_purple.png";
  const [imageSrc, setImageSrc] = useState('');

  const menuItems = [
    { name: 'EVENTS', href: '/events', img: "/events.jpg" },
    { name: 'HACKQUEST', href: '/hackquest', img: "/hackathon.jpeg" },
    { name: 'GALLERY', href: '/gallery', img: "/gallery.webp" },
    { name: 'TEAM', href: '/team', img: "/team.webp" },
    { name: 'SPONSORS', href: '/sponsors', img: "/sponsor.jpg" },
    { name: 'DEVS', href: '/devs', img: "/dev.webp" },
  ];

  const navItems = [
    { name: 'SIGN IN', href: '/auth/signin', img: "/events.jpg", type: 'cta' },
    { name: 'DEVS', href: '/devs', img: "/dev.webp", type: 'link' },
    { name: 'CONTACT US', href: '/team', img: "/team.webp", type: 'link' },
    { name: session ?`HI,${session?.user?.name}` : 'SIGN IN', href: session ? '/dashboard' : '/auth/signin', img: "/events.jpg", type: 'cta' },
    { name: 'DEVS', href: '#hackquest', img: "/hackathon.jpeg", type: 'link' },
    { name: 'CONTACT US', href: '#gallery', img: "/gallery.webp", type: 'link' },
    { name: 'TEAM', href: '#team', img: "/team.webp", type: 'link' },
  ];



  // Main navigation animation
  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true });

    gsap.set(navOverlayRef.current, { x: '100%' });
    gsap.set(previewRef.current, { x: -100, opacity: 0 });
    gsap.set(menuItemsRef.current?.children || [], { x: 100, opacity: 0 });

    tl.current
      .to(navOverlayRef.current, { x: '0%', duration: 0.6, ease: 'power3.inOut' })
      .to(previewRef.current, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .to(menuItemsRef.current?.children || [], { x: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power3.out' }, '-=0.2');
    return () => {
      tl.current?.kill();
    };
  }, []);

  // Open / close nav
  useGSAP(() => {
    if (isOpen) {
      tl.current?.play();
    } else {
      tl.current?.reverse();
    }
  }, [isOpen]);

  // GTA 6 style hover animation
  const handleMouseEnter = (imgSrc: string) => {
    if (imgSrc === imageSrc) return; // avoid re-animating same image

    // Fade + slide out
    gsap.to(imageWrapperRef.current, {
      // x: -50,
      opacity: 0,
      // scale: 0.95,
      duration: 0.5,
      ease: 'power3.inOut',
      onComplete: () => {
        setImageSrc(imgSrc);
        // Reset position off-screen right and faded
        gsap.set(imageWrapperRef.current, { x: 10, opacity: 0 });
        // Fade + slide in
        gsap.to(imageWrapperRef.current, {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: 'power3.out',
        });
      },
    });
  };

  const handleMouseLeave = () => {
    if (imageSrc === defaultImage) return;

    // Fade + slide out first
    gsap.to(imageWrapperRef.current, {
      // x: -50,
      opacity: 0,
      scale: 1,
      duration: 0.4,
      ease: 'power3.inOut',
      onComplete: () => {
        // Add a tiny delay before changing the image (smooth swap)
        setTimeout(() => {
          setImageSrc(''); // change after fade-out
          // Reset position off-screen right and faded
          gsap.set(imageWrapperRef.current, { opacity: 0, scale: 1 });
          // Fade + slide in the default image
          gsap.to(imageWrapperRef.current, {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: 'power3.out',
          });
        }, 80); // 80ms feels natural
      },
    });
  };



  // Hamburger icon animation
  useGSAP(() => {
    const lines = hamburgerRef.current?.querySelectorAll('span');
    if (!lines) return;

    if (isOpen) {
      gsap.to(lines[0], { rotation: 45, y: 8, duration: 0.3, ease: 'power2.out' });
      gsap.to(lines[1], { opacity: 0, duration: 0.3, ease: 'power2.out' });
      gsap.to(lines[2], { rotation: -45, y: -8, duration: 0.3, ease: 'power2.out' });
    } else {
      gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3, ease: 'power2.out' });
      gsap.to(lines[1], { opacity: 1, duration: 0.3, ease: 'power2.out' });
      gsap.to(lines[2], { rotation: 0, y: 0, duration: 0.3, ease: 'power2.out' });
    }
  }, [isOpen]);

  return (
    <>
      {/* Hamburger Button */}
      <button
        ref={hamburgerRef}
        onClick={onToggle}
        className="fixed top-[30px] right-[30px] z-[1001] bg-transparent border-none cursor-pointer p-2.5 flex flex-col gap-1.5 md:top-5 md:right-5"
      >
        <span className="w-[30px] h-[3px] bg-white"></span>
        <span className="w-[30px] h-[3px] bg-white"></span>
        <span className="w-[30px] h-[3px] bg-white"></span>
      </button>

      {/* Navigation Overlay */}
      <div
        ref={navOverlayRef}
        className={`fixed top-0 right-0 w-screen h-screen bg-black/90 backdrop-blur-[10px] z-[1000] transition-opacity duration-600 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
      >
        <div ref={navContentRef} className="flex w-full h-full relative flex-col md:flex-row">

          {/* Left side - Image */}
          <div className="flex-none md:flex-[0_0_50%] flex items-center justify-center bg-gradient-to-br from-slate-600 via-slate-700 to-slate-600 relative overflow-hidden h-[35%] md:h-full">
            <div ref={previewRef} className="flex items-center justify-center relative z-[2] w-full h-full">
              <div ref={imageWrapperRef} className="w-full h-full relative">
                {imageSrc && (
                  <Image
                    src={imageSrc}
                    alt="Preview"
                    fill
                    priority
                    className="object-cover brightness-[1.2] contrast-[1.1]"
                  />
                )}
                {!imageSrc && (
                  <div className='w-full h-full flex justify-center items-center ' >
                    <Image
                      src={defaultImage}
                      alt="Preview"
                      width={300}
                      height={400}
                      priority
                      className="object-cover brightness-[1.2] contrast-[1.1] "
                    />

                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right side - Menu Items */}
          <div className="flex-1 flex flex-col px-10 md:px-20 bg-slate-800">
            {/* Top navigation bar */}
            <nav className="flex justify-evenly px-10 h-40  items-center py-8 border-b border-slate-700/50">
              {/* Left side nav items */}
              <div className="flex gap-8 items-center">
                {navItems.filter(item => item.type === 'link').map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className="group relative text-slate-300 text-sm md:text-base font-light tracking-[1.5px] uppercase 
                               hover:text-white transition-all duration-300 ease-out"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gradient-to-r from-amber-400 to-amber-200 
                                   group-hover:w-full transition-all duration-300 ease-out"></span>
                  </Link>
                ))}
              </div>

              {/* Right side CTA */}
              <div className="flex items-center">
                {/* Merged Authentication Button/User Display */}
                {session ? (
                  <a
                    href="/dashboard"
                    className="group relative rounded-full font-semibold text-sm tracking-wide 
                               shadow-lg hover:shadow-xl transform transition-all duration-300 ease-out
                               before:absolute before:inset-0 before:rounded-full before:bg-black/20 
                               before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300
                               overflow-hidden flex items-center gap-1 bg-gradient-to-r from-amber-400/80 via-amber-300/80 to-yellow-400/80 text-slate-900 shadow-amber-500/20 hover:shadow-amber-500/30 hover:scale-105 px-1 py-1"
                  >
                    {/* User Avatar */}
                    <div className="relative">
                      {session.user?.image ? (
                        <Image
                          src={session.user.image}
                          alt={session.user.name || 'User'}
                          width={32}
                          height={32}
                          className="rounded-full border-2 border-green-400"
                        />
                      ) : (
                        <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-yellow-400 rounded-full flex items-center justify-center">
                          <svg 
                            className="w-4 h-4 text-slate-900" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                          >
                            <path 
                              strokeLinecap="round" 
                              strokeLinejoin="round" 
                              strokeWidth={2} 
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                            />
                          </svg>
                        </div>
                      )}
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse border-2 border-slate-800"></div>
                    </div>
                    
                    {/* User Info */}
                    <div className="flex flex-col">
                      <span className="text-sm text-slate-900 font-semibold">
                        {(session.user?.name?.split(' ')[0]) || session.user?.email}
                      </span>
                    </div>
                    
                    {/* Arrow Icon */}
                    <svg 
                      className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-300" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                ) : (
                  <button
                    onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
                    className="group relative rounded-full font-semibold text-sm tracking-wide 
                               shadow-lg hover:shadow-xl transform transition-all duration-300 ease-out
                               before:absolute before:inset-0 before:rounded-full before:bg-black/20 
                               before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300
                               overflow-hidden flex items-center gap-1 bg-gradient-to-r from-amber-400/80 via-amber-300/80 to-yellow-400/80 text-slate-900 shadow-amber-500/20 hover:shadow-amber-500/30 hover:scale-105 px-1 py-1"
                  >
                    {/* Guest Icon */}
                    <div className="w-8 h-8 bg-gradient-to-br from-slate-400 to-slate-600 rounded-full flex items-center justify-center">
                      <svg 
                        className="w-4 h-4 text-slate-200" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                        />
                      </svg>
                    </div>
                    
                    {/* Sign In Text */}
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-slate-600">Guest</span>
                      <span className="text-xs text-slate-900 font-semibold">SIGN IN</span>
                    </div>
                    
                    {/* Arrow Icon */}
                    <svg 
                      className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-300" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </div>
            </nav>

            {/* Menu items list */}
            <div className="flex-1 flex flex-col items-center justify-center">
              <h2 id="nav-heading" className="sr-only">Main Navigation</h2>
              <ul
                ref={menuItemsRef}
                className="flex flex-col w-full max-w-sm pl-5 md:pl-[60px]"
                role="list"
              >
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      onMouseEnter={() => handleMouseEnter(item.img)}
                      onMouseLeave={handleMouseLeave}
                      href={item.href}
                      className="relative text-white text-[1.8rem] md:text-[2.5rem] font-light tracking-[2px] md:tracking-[4px] uppercase block py-[15px] hover:text-amber-200 transition-colors duration-300
                      after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-amber-200 
                      after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                      style={{ fontFamily: '"pricedown", sans-serif' }}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}