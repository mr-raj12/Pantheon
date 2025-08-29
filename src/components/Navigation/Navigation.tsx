'use client';

import { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';
import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';

interface NavigationProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onToggle: () => void;
}

function useDropdownPosition(ref: React.RefObject<HTMLDivElement>) {
  const [position, setPosition] = useState<"right" | "left">("right");

  useEffect(() => {
    if (!ref.current) return;

    const dropdownRect = ref.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;

    const overflowRight = dropdownRect.right > viewportWidth;
    if (overflowRight) {
      setPosition("left");
    } else {
      setPosition("right");
    }
  }, [ref]);

  return position;
}


export default function Navigation({ isOpen, setIsOpen, onToggle }: NavigationProps) {
  const { data: session } = useSession();
  const navOverlayRef = useRef<HTMLDivElement>(null);
  const navContentRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLUListElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const userDropdownRef = useRef<HTMLDivElement>(null);
  const mobileUserDropdownRef = useRef<HTMLDivElement>(null);
  const mobileLogoRef = useRef<HTMLDivElement>(null);

  const tl = useRef<gsap.core.Timeline | null>(null);
  const defaultImage = "/pantheon/pantheon_Emblem_White.png";
  const [imageSrc, setImageSrc] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [showTermsPopup, setShowTermsPopup] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);


  const dropdownPosition = useDropdownPosition(userDropdownRef);


  const menuItems = [
    { name: 'HACKQUEST', href: '/hackquest', img: "/nav-hover-images/hack.png" },
    { name: 'EVENTS', href: '/events', img: "/nav-hover-images/event.png" },
    { name: 'GALLERY', href: '/gallery', img: "/nav-hover-images/galleryImg.jpg" },
    { name: 'SPONSORS', href: '/sponsors', img: "/sponsors/sponsorImg.png" },
    { name: 'LEADERBOARD', href: '/leaderboard', img: "/nav-hover-images/Leaderboard.png" },
  ];

  const navItems = [
    { name: session ? `HI,${session?.user?.name}` : 'SIGN IN', href: session ? '/' : '/auth/signin', img: "/events.jpg", type: 'cta' },
    { name: 'DEVS', href: '/devs', img: "/hackathon.jpeg", type: 'link' },
    { name: 'CONTACT US', href: '#contact', img: "/gallery.webp", type: 'link' },
    { name: 'TEAM', href: '/team', img: "/team.webp", type: 'link' },
  ];

  // Animation setup
  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true });

    gsap.set(navOverlayRef.current, { x: '100%' });
    gsap.set(previewRef.current, { x: -100, opacity: 0 });
    gsap.set(menuItemsRef.current?.children || [], { y: 50, opacity: 0 });
    gsap.set(mobileLogoRef.current, { opacity: 0, scale: 0.8 });

    tl.current
      .to(navOverlayRef.current, { x: '0%', duration: 0.6, ease: 'power3.inOut' })
      .to(previewRef.current, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .to(mobileLogoRef.current, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, '-=0.3')
      .to(menuItemsRef.current?.children || [], { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power3.out' }, '-=0.2');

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

  //   useGSAP(() => {
  //   if (!userDropdownRef.current) return;

  //   if (isOpen) {
  //     gsap.fromTo(
  //       userDropdownRef.current,
  //       { opacity: 0, scale: 0.9 },
  //       { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }
  //     );
  //   } else {
  //     gsap.to(userDropdownRef.current, {
  //       opacity: 0,
  //       scale: 0.9,
  //       duration: 0.3,
  //       ease: "power3.in",
  //     });
  //   }
  // }, [isOpen]);

  // useGSAP(() => {
  //   if (isOpen) {
  //     tl.current?.play();
  //   } else {
  //     tl.current?.reverse();
  //   }
  // }, [isOpen]);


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

  // Close dropdown if click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
      if (mobileUserDropdownRef.current && !mobileUserDropdownRef.current.contains(e.target as Node)) {
        setMobileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Hamburger Button */}
      {/* Top Left (Mobile Only) */}
      <div className="fixed top-[30px] left-[20px] z-[1001] ">
        {!isOpen ? (
          // Show Logo when nav is closed
          <Link href="/">
            <Image
              src="/pantheon/pantheon_Emblem_White.png"
              alt="Pantheon logo"
              width={40}
              height={40}
            />
          </Link>
        ) : (
          <div className="flex items-center gap-2 relative ml-8 mt-10 lg:hidden " ref={mobileUserDropdownRef}>
            {session ? (
              <div className="relative">
                {/* User Button */}
                <button
                  onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                  className="flex items-center gap-2 bg-gradient-to-r from-amber-400/80 via-amber-300/80 to-yellow-400/80 px-2 py-1 rounded-full shadow hover:scale-105 transition-transform"
                >
                  <Image
                    src={session.user?.image || "/default-user.png"}
                    alt={session.user?.name || "User"}
                    width={32}
                    height={32}
                    className="rounded-full border-2 border-green-400"
                  />
                  {/* <span className="text-sm font-semibold">
                        {session.user?.name?.split(" ")[0] || session.user?.email}
                      </span> */}
                  <svg
                    className={`w-4 h-4 transform transition-transform duration-300 ${mobileDropdownOpen ? "rotate-180" : ""
                      }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {mobileDropdownOpen && (
                  <div className="absolute left-0 mt-2 w-40 bg-slate-800 border border-slate-700 rounded-lg shadow-lg z-50">
                    <button
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className="w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-slate-700 rounded-t-lg"
                    >
                      Logout
                    </button>
                    <a
                      href="/profile"
                      className="block px-4 py-2 text-sm text-slate-200 hover:bg-slate-700"
                    >
                      Profile
                    </a>
                    <a
                      href="/settings"
                      className="block px-4 py-2 text-sm text-slate-200 hover:bg-slate-700 rounded-b-lg"
                    >
                      Settings
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <button
                // onClick={() => signIn("google", { callbackUrl: "/" })}
                onClick={() => setShowTermsPopup(true)}
                className="group relative rounded-full font-semibold text-sm tracking-wide shadow-lg hover:shadow-xl transform transition-all duration-300 ease-out before:absolute before:inset-0 before:rounded-full before:bg-black/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 overflow-hidden flex items-center gap-1 bg-gradient-to-r from-amber-400/80 via-amber-300/80 to-yellow-400/80 text-slate-900 shadow-amber-500/20 hover:shadow-amber-500/30 hover:scale-105 px-1 py-1"
              >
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7-7" />
                </svg>
              </button>
            )}
          </div>
        )}
      </div>


      <button
        ref={hamburgerRef}
        onClick={onToggle}
        className="flex w-full justify-around"
      >
        <div
          className="fixed top-[30px] right-[30px] z-[1001] bg-transparent border-none cursor-pointer p-2.5 flex flex-col gap-1.5 md:top-5 md:right-5"
        >
          <span className="w-8 h-[3px] bg-white transition-all duration-300"></span>
          <span className="w-8 h-[3px] bg-white transition-all duration-300"></span>
          <span className="w-8 h-[3px] bg-white transition-all duration-300"></span>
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
          <div className="hidden flex-none md:flex-[0_0_50%] lg:flex items-center justify-center relative overflow-hidden h-[35%] md:h-full">
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(
                  circle at 50% 50%,
                  rgba(200, 160, 90, 0.8) 0%,
                  rgba(200, 160, 90, 0.6) 20%,
                  rgba(180, 50, 60, 0.6) 40%,
                  rgba(120, 35, 85, 0.6) 60%,
                  rgba(30, 25, 60, 0) 100%
                )`
              }}
            ></div>

            <div ref={previewRef} className="flex items-center justify-center relative z-[2] w-full h-full">
              <div ref={imageWrapperRef} className="w-full h-full relative">
                {imageSrc ? (
                  <Image
                    src={imageSrc}
                    alt="Preview"
                    fill
                    priority
                    className="object-cover brightness-[1.2] contrast-[1.1]"
                  />
                ) : (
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
          <div className="flex-1 flex flex-col px-10 md:px-20 lg:bg-slate-800">

            {/* Mobile Background Logo (only visible on mobile) */}
            <div
              ref={mobileLogoRef}
              className="absolute inset-0 flex items-center justify-center md:hidden pointer-events-none"
            >
              <div className="relative w-72 h-72 opacity-10">
                <Image
                  src={defaultImage}
                  alt="Background logo"
                  fill
                  className="object-contain"
                />
              </div>
              {/* Additional gradient overlay for mobile */}
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(
                    circle at center,
                    rgba(200, 160, 90, 0.1) 0%,
                    rgba(180, 50, 60, 0.1) 40%,
                    rgba(30, 25, 60, 0) 70%
                  )`
                }}
              ></div>
            </div>

            {/* Top nav bar */}
            <div
              className="
    flex flex-col md:flex-row
    justify-center md:justify-between
    items-center
    px-4 sm:px-10 lg:px-6 
    py-4 sm:py-6
    pb-24 sm:pb-24
    mt-32 md:mt-20
    relative z-10
    gap-6 md:gap-4
    `border-b border-slate-700/70`
  "
            >

              {/* Links */}
              <div className="flex flex-row flex-nowrap gap-6 sm:gap-10 lg:gap-4 justify-center lg:justify-start items-center w-full lg:w-auto">
                {navItems.filter(item => item.type === 'link').map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    onClick={() => setIsOpen(!isOpen)}
                    className="group relative text-slate-300 text-sm md:text-base lg:text-lg font-light tracking-[1.5px] uppercase hover:text-white transition-all duration-300 ease-out px-2"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gradient-to-r from-amber-400 to-amber-200 group-hover:w-full transition-all duration-300 ease-out"></span>
                  </a>
                ))}
              </div>

              {/* CTA / User Button */}
              <div className=" hidden lg:flex items-center gap-2 relative " ref={userDropdownRef}>
                {session ? (
                  <div className="relative">
                    {/* User Button */}
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className="flex items-center gap-2 bg-gradient-to-r from-amber-400/80 via-amber-300/80 to-yellow-400/80 px-2 py-1 rounded-full shadow hover:scale-105 transition-transform"
                    >
                      <Image
                        src={session.user?.image || "/default-user.png"}
                        alt={session.user?.name || "User"}
                        width={32}
                        height={32}
                        className="rounded-full border-2 border-green-400"
                      />
                      <span className="text-sm font-semibold">
                        {session.user?.name?.split(" ")[0] || session.user?.email}
                      </span>
                      <svg
                        className={`w-4 h-4 transform transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""
                          }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Dropdown Menu */}
                    {dropdownOpen && (
                      <div className="absolute right-0 mt-2 w-40 bg-slate-800 border border-slate-700 rounded-lg shadow-lg z-50">
                        <button
                          onClick={() => signOut({ callbackUrl: "/" })}
                          className="w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-slate-700 rounded-t-lg"
                        >
                          Logout
                        </button>
                        <a
                          href="/profile"
                          className="block px-4 py-2 text-sm text-slate-200 hover:bg-slate-700"
                        >
                          Profile
                        </a>
                        <a
                          href="/settings"
                          className="block px-4 py-2 text-sm text-slate-200 hover:bg-slate-700 rounded-b-lg"
                        >
                          Settings
                        </a>
                      </div>
                    )}


                  </div>
                ) : (
                  <button
                    // onClick={() => signIn("google", { callbackUrl: "/" })}
                    onClick={() => setShowTermsPopup(true)}
                    className="group relative rounded-full font-semibold text-sm tracking-wide shadow-lg hover:shadow-xl transform transition-all duration-300 ease-out before:absolute before:inset-0 before:rounded-full before:bg-black/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 overflow-hidden flex items-center gap-1 bg-gradient-to-r from-amber-400/80 via-amber-300/80 to-yellow-400/80 text-slate-900 shadow-amber-500/20 hover:shadow-amber-500/30 hover:scale-105 px-1 py-1"
                  >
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
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7-7" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Menu items */}
            <div className="flex-1 flex flex-col items-center justify-start relative z-10">
              <ul ref={menuItemsRef} className="flex flex-col w-full items-center max-w-sm pl-2 sm:pl-5 md:pl-[60px]">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <a
                      onMouseEnter={() => handleMouseEnter(item.img)}
                      onMouseLeave={handleMouseLeave}
                      href={item.href}
                      className="relative text-white text-[2.5rem] sm:text-[1.8rem] md:text-[2.5rem] font-light tracking-[2px] sm:tracking-[2px] md:tracking-[4px] uppercase block py-[10px] sm:py-[15px] hover:text-amber-200 transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-amber-200 after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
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
        {showTermsPopup && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-[2000]">
            <div className="bg-slate-900 text-slate-200 rounded-lg shadow-lg w-[90%] max-w-md p-6 relative">
              {/* Close Button */}
              <button
                onClick={() => setShowTermsPopup(false)}
                className="absolute top-2 right-2 text-slate-400 hover:text-white text-lg"
              >
                ✕
              </button>

              <h2 className="text-lg font-bold mb-4">Terms & Conditions</h2>
              <p className="text-sm mb-4">
                Please read and accept our{" "}
                <Link href="/termsAndCondition" className="text-amber-400 underline">
                  Terms & Conditions
                </Link>{" "}
                before signing in.
              </p>

              {/* Checkbox */}
              <label className="flex items-center gap-2 mb-4">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="w-4 h-4"
                />
                <span>I agree to the Terms & Conditions</span>
              </label>

              {/* Sign In */}
              <button
                onClick={() => {
                  if (acceptedTerms) {
                    signIn("google", { callbackUrl: "/" });
                    setShowTermsPopup(false);
                  }
                }}
                disabled={!acceptedTerms}
                className={`w-full py-2 rounded-md font-semibold transition ${acceptedTerms
                    ? "bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 text-slate-900 hover:scale-105"
                    : "bg-slate-700 text-slate-500 cursor-not-allowed"
                  }`}
              >
                Sign In
              </button>
            </div>
          </div>
        )}
      </div>


    </>
  );
}