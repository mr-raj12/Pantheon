'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Image from 'next/image';

interface NavigationProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Navigation({ isOpen, onToggle }: NavigationProps) {
  const navOverlayRef = useRef<HTMLDivElement>(null);
  const navContentRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLUListElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  const menuItems = [
    { name: 'SIGN IN', href: '#signin' },
    { name: 'EVENTS', href: '#events' },
    { name: 'HACKQUEST', href: '#hackquest' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'CONTACT US', href: '#contact' }
  ];

  useEffect(() => {
    const tl = gsap.timeline({ paused: true });
    
    // Set initial states
    gsap.set(navOverlayRef.current, {
      x: '100%'
    });
    
    gsap.set(logoRef.current, {
      x: -100,
      opacity: 0
    });
    
    gsap.set(menuItemsRef.current?.children || [], {
      x: 100,
      opacity: 0
    });

    // Animation timeline
    tl.to(navOverlayRef.current, {
      x: '0%',
      duration: 0.6,
      ease: 'power3.inOut'
    })
    .to(logoRef.current, {
      x: 0,
      opacity: 1,
      duration: 0.5,
      ease: 'power3.out'
    }, '-=0.3')
    .to(menuItemsRef.current?.children || [], {
      x: 0,
      opacity: 1,
      duration: 0.4,
      stagger: 0.1,
      ease: 'power3.out'
    }, '-=0.2');

    if (isOpen) {
      tl.play();
    } else {
      tl.reverse();
    }

    return () => {
      tl.kill();
    };
  }, [isOpen]);

  // Hamburger animation
  useEffect(() => {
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
        className="pantheon-hamburger-btn"
        aria-label="Toggle navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Navigation Overlay */}
      <div 
        ref={navOverlayRef}
        className={`pantheon-nav-overlay ${isOpen ? 'active' : ''}`}
      >
        <div 
          ref={navContentRef}
          className="pantheon-nav-content"
        >
          {/* Left side - Logo */}
          <div className="pantheon-nav-left">
            <div ref={logoRef} className="pantheon-nav-logo">
              <Image
                src="/pantheon_logo_purple.png"
                alt="Pantheon Logo"
                width={300}
                height={300}
                priority
                className="pantheon-logo-image"
              />
            </div>
          </div>

          {/* Right side - Menu Items */}
          <div className="pantheon-nav-right">
            <ul ref={menuItemsRef} className="pantheon-nav-menu">
              {menuItems.map((item, index) => (
                <li key={index} className="pantheon-nav-item">
                  <a 
                    href={item.href}
                    className="pantheon-nav-link"
                    onClick={(e) => {
                      e.preventDefault();
                      onToggle();
                      // Handle navigation here
                    }}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
