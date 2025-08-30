'use client';

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Glimpse images for floating background
const glimpseImages = [
  "/gallery/Glimp1-1.jpg",
  "/gallery/Glimp2-2.jpg",
  "/gallery/Glimp3-3.jpg",
  "/gallery/Glimp4-1.jpg",
  "/gallery/creativity1.jpg",
  "/gallery/creativity2.jpg",
  "/gallery/engineering1.jpg",
  "/gallery/techie2.jpg",
  "/gallery/challenge1.jpg",
  "/gallery/culture2.jpg",
  "/gallery/vision2.jpg",
  "/gallery/closing.jpg"
];

const Timeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Parallax effect for floating glimpse images
      gsap.utils.toArray('.glimpse-bg').forEach((img: any, index) => {
        gsap.to(img, {
          yPercent: -30 * (index % 3 + 1),
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="w-full min-h-screen relative overflow-hidden bg-transparent"
    >
      {/* Floating Glimpse Images */}
      <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 2 }}>
        {glimpseImages.map((image, index) => (
          <div
            key={`glimpse-${index}`}
            className="glimpse-bg absolute opacity-40"
            style={{
              left: `${(index * 15) % 85}%`,
              top: `${(index * 20) % 80}%`,
              width: '200px',
              height: '150px',
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '12px',
              transform: `rotate(${(index * 3) % 30 - 15}deg)`,
              filter: 'blur(1px) brightness(1.2)',
              animation: `float ${6 + (index % 3) * 2}s ease-in-out infinite`,
              animationDelay: `${(index % 4) * 0.5}s`
            }}
          />
        ))}
        
        {/* Floating Clouds */}
        {[1, 2, 3, 4, 5].map((cloud, index) => (
          <div
            key={`cloud-${cloud}`}
            className="absolute opacity-40"
            style={{
              left: `${(index * 25) % 100}%`,
              top: `${10 + (index * 20) % 70}%`,
              width: `${120 + (index * 30)}px`,
              height: `${60 + (index * 15)}px`,
              background: `
                radial-gradient(ellipse 50px 25px at 50px 25px, rgba(255, 255, 255, 0.7) 0%, transparent 50%),
                radial-gradient(ellipse 30px 15px at 30px 15px, rgba(255, 255, 255, 0.5) 0%, transparent 50%),
                radial-gradient(ellipse 40px 20px at 80px 20px, rgba(255, 255, 255, 0.6) 0%, transparent 50%)
              `,
              borderRadius: '100px',
              animation: `cloudFloat ${8 + (index * 2)}s ease-in-out infinite`,
              animationDelay: `${index * 1.5}s`,
              filter: 'blur(2px)'
            }}
          />
        ))}
      </div>

      {/* Original Airplane Animation Iframe */}
      <div className="relative z-10">
        <iframe
          src="/timeline-aeroplane/index.html"
          className="w-full h-screen border-0"
          title="Pantheon Timeline - Airplane Animation"
          loading="lazy"
          style={{
            minHeight: '100vh',
            border: 'none',
            overflow: 'hidden',
            backgroundColor: 'transparent'
          }}
          sandbox="allow-scripts allow-same-origin"
        />
      </div>

      {/* CSS for floating animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(var(--rotate-start)); 
          }
          33% { 
            transform: translateY(-8px) rotate(calc(var(--rotate-start) + 2deg)); 
          }
          66% { 
            transform: translateY(8px) rotate(calc(var(--rotate-start) - 2deg)); 
          }
        }
        
        @keyframes cloudFloat {
          0%, 100% { 
            transform: translateX(0px) translateY(0px); 
          }
          25% { 
            transform: translateX(10px) translateY(-5px); 
          }
          50% { 
            transform: translateX(-5px) translateY(-10px); 
          }
          75% { 
            transform: translateX(-10px) translateY(5px); 
          }
        }
        
        .glimpse-bg:nth-child(odd) {
          --rotate-start: -10deg;
        }
        
        .glimpse-bg:nth-child(even) {
          --rotate-start: 10deg;
        }
      `}</style>
    </section>
  );
};

export default Timeline;
