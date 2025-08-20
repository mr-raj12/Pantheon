'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';
import Link from 'next/link';
import { useSession, signIn } from 'next-auth/react';


interface NavigationProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onToggle: () => void;
}

export default function Navigation({ isOpen , setIsOpen , onToggle }: NavigationProps) {
  const { data: session } = useSession();
  const navOverlayRef = useRef<HTMLDivElement>(null);
  const navContentRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLUListElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  const imageWrapperRef = useRef<HTMLDivElement>(null);

  const tl = useRef<gsap.core.Timeline | null>(null);

  const defaultImage = "/pantheon_logo_purple.png";
  const [imageSrc, setImageSrc] = useState('');

  const menuItems = [
    { name: 'HACKQUEST', href: '/hackquest', img: "/hackathon.jpeg" },
    { name: 'EVENTS', href: '/events', img: "/events.jpg" },
    { name: 'GALLERY', href: '/gallery', img: "/gallery.webp" },
    // { name: 'GTA6 EXPERIENCE', href: '/gta6', img: "/pantheon_hero.webp" },
    // { name: 'TEAM', href: '/team', img: "/team.webp" },
    { name: 'SPONSORS', href: '/sponsors', img: "/sponsor.jpg" },
    { name: 'LEADERBOARD', href: '/leaderboard', img: "/dev.webp" },
  ];

  const navItems = [
    { name: session ? `HI,${session?.user?.name}` : 'SIGN IN', href: session ? '/' : '/auth/signin', img: "/events.jpg", type: 'cta' },
    { name: 'DEVS', href: '#hackquest', img: "/hackathon.jpeg", type: 'link' },
    { name: 'CONTACT US', href: '#contact', img: "/gallery.webp", type: 'link' },
    { name: 'TEAM', href: '#team', img: "/team.webp", type: 'link' },
  ];

  // Animation setup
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

  useGSAP(() => {
    if (isOpen) {
      tl.current?.play();
    } else {
      tl.current?.reverse();
    }
  }, [isOpen]);

  // Hover image animation
  const handleMouseEnter = (imgSrc: string) => {
    if (imgSrc === imageSrc) return;

    gsap.to(imageWrapperRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: 'power3.inOut',
      onComplete: () => {
        setImageSrc(imgSrc);
        gsap.set(imageWrapperRef.current, { x: 10, opacity: 0 });
        gsap.to(imageWrapperRef.current, {
          x: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
        });
      },
    });
  };

  const handleMouseLeave = () => {
    if (imageSrc === defaultImage) return;

    gsap.to(imageWrapperRef.current, {
      opacity: 0,
      duration: 0.4,
      ease: 'power3.inOut',
      onComplete: () => {
        setTimeout(() => {
          setImageSrc('');
          gsap.set(imageWrapperRef.current, { opacity: 0 });
          gsap.to(imageWrapperRef.current, {
            opacity: 1,
            duration: 0.5,
            ease: 'power3.out',
          });
        }, 80);
      },
    });
  };

  // Hamburger animation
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
        <div
        className="fixed top-[30px] left-[30px] z-[1001] bg-transparent border-none cursor-pointer p-2.5 gap-1.5 md:top-5 md:right-5"
        onClick={() => {setIsOpen(false) }}
        >
          <Link href="/">
            <Image
              src="/pantheon_logo_purple.png"
              alt='Pantheon logo'
              
              width={40}
              height={40}
            />
          </Link>
        </div>
        <button
          ref={hamburgerRef}
          onClick={onToggle}
          className="flex w-full justify-around "
        >
        <div
        className="fixed top-[40px] right-[30px] z-[1001] bg-transparent border-none cursor-pointer p-2.5 flex flex-col gap-1.5 md:top-5 md:right-5"
        >
          <span className="w-[30px] h-[3px] bg-white"></span>
          <span className="w-[30px] h-[3px] bg-white"></span>
          <span className="w-[30px] h-[3px] bg-white"></span>
        </div>
      </button>

      {/* Navigation Overlay */}
      <div
        ref={navOverlayRef}
        className={`fixed top-0 right-0 w-screen h-screen bg-black/90 backdrop-blur-[10px] z-[1000] transition-opacity duration-600 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
      >
        <div ref={navContentRef} className="flex w-full h-full relative flex-col md:flex-row">

          {/* Left side - Image with radial gradient */}
          {/* Left side - Image with GTA VI style vignette radial gradient */}
          <div className="flex-none md:flex-[0_0_50%] flex items-center justify-center relative overflow-hidden h-[35%] md:h-full">
            {/* Enhanced Circular Gradient Background */}
            <div
              className="absolute inset-0"
              style={{
                background: `
                radial-gradient(
                circle at 50% 50%,
                rgba(200, 160, 90, 0.8) 0%,    /* dark golden center */
                rgba(200, 160, 90, 0.6) 20%,   /* golden mid */
                rgba(180, 50, 60, 0.6) 40%,    /* deep crimson */
                rgba(120, 35, 85, 0.6) 60%,    /* dark magenta */
                rgba(30, 25, 60, 0) 100%       /* fade to near-black edges */
              )`
              }}
            ></div>

            {/* Image Preview */}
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
                  <div className="w-full h-full flex justify-center items-center">
                    <Image
                      src={defaultImage}
                      alt="Preview"
                      width={300}
                      height={400}
                      priority
                      className="object-cover brightness-[1.2] contrast-[1.1]"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>


          {/* Right side - Menu Items */}
          <div className="flex-1 flex flex-col px-10 md:px-20 bg-slate-800">
            {/* Top nav bar */}
            <div className="flex justify-evenly px-10 h-40 items-center py-8 border-b border-slate-700/50">
              {/* Links */}
              <div className="flex gap-8 items-center">
                {navItems.filter(item => item.type === 'link').map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    onClick={()=> setIsOpen(!isOpen) }
                    className="group relative text-slate-300 text-sm md:text-base font-light tracking-[1.5px] uppercase hover:text-white transition-all duration-300 ease-out"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gradient-to-r from-amber-400 to-amber-200 group-hover:w-full transition-all duration-300 ease-out"></span>
                  </a>
                ))}
              </div>

              {/* CTA */}
              <div className="flex items-center">
                {session ? (
                  <a href="/team" className="group relative rounded-full font-semibold text-sm tracking-wide shadow-lg hover:shadow-xl transform transition-all duration-300 ease-out before:absolute before:inset-0 before:rounded-full before:bg-black/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 overflow-hidden flex items-center gap-1 bg-gradient-to-r from-amber-400/80 via-amber-300/80 to-yellow-400/80 text-slate-900 shadow-amber-500/20 hover:shadow-amber-500/30 hover:scale-105 px-1 py-1">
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
                        <svg className="w-4 h-4 text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="text-sm text-slate-900 font-semibold">
                        {(session.user?.name?.split(' ')[0]) || session.user?.email}
                      </span>
                    </div>
                    <svg className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                ) : (
                  <button onClick={() => signIn("google", { callbackUrl: "/" })} className="group relative rounded-full font-semibold text-sm tracking-wide shadow-lg hover:shadow-xl transform transition-all duration-300 ease-out before:absolute before:inset-0 before:rounded-full before:bg-black/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 overflow-hidden flex items-center gap-1 bg-gradient-to-r from-amber-400/80 via-amber-300/80 to-yellow-400/80 text-slate-900 shadow-amber-500/20 hover:shadow-amber-500/30 hover:scale-105 px-1 py-1">
                    <div className="w-8 h-8 bg-gradient-to-br from-slate-400 to-slate-600 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-slate-600">Guest</span>
                      <span className="text-xs text-slate-900 font-semibold">SIGN IN</span>
                    </div>
                    <svg className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Menu items */}
            <div className="flex-1 flex flex-col items-center justify-center">
              <ul ref={menuItemsRef} className="flex flex-col w-full max-w-sm pl-5 md:pl-[60px]">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <a
                      onMouseEnter={() => handleMouseEnter(item.img)}
                      onMouseLeave={handleMouseLeave}
                      href={item.href}
                      className="relative text-white text-[1.8rem] md:text-[2.5rem] font-light tracking-[2px] md:tracking-[4px] uppercase block py-[15px] hover:text-amber-200 transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-amber-200 after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                      style={{ fontFamily: '"pricedown", sans-serif' }}
                    >
                      {item.name}
                    </a>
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