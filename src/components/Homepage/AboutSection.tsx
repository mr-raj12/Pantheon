'use client';

import { forwardRef, Ref, useEffect, useRef, useState } from 'react';

interface AboutSectionProps {
  hero2ContainerRef: Ref<HTMLDivElement>;
}

const AboutSection = forwardRef<HTMLDivElement, AboutSectionProps>(
  ({ hero2ContainerRef }, ref) => {
    const stats = [
      { value: 20, label: 'Years of Legacy' },
      { value: 10000, label: 'Footfall' },
      { value: 5000, label: 'Registrations' },
      { value: 100000, label: 'Social Media Impressions' },
    ];

    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    // Trigger counters when the section becomes visible
    useEffect(() => {
      const checkVisibility = () => {
        if (!sectionRef.current) return false;
        
        const el = sectionRef.current;
        const computedStyle = window.getComputedStyle(el);
        const opacity = parseFloat(computedStyle.opacity);
        const visibility = computedStyle.visibility;
        
        // Debug logging
        // console.log('AboutSection visibility check:', { opacity, visibility, isVisible });
        
        // Check if the element is visible (opacity > 0 and visibility is not hidden)
        if (opacity > 0.3 && visibility !== 'hidden') {
          return true;
        }
        return false;
      };

      // Add a delay to account for GSAP animation timing
      const initialDelay = setTimeout(() => {
        // Check immediately after delay
        if (checkVisibility()) {
          // console.log('AboutSection visible after delay');
          setIsVisible(true);
          return;
        }

        // Set up interval to check visibility
        const interval = setInterval(() => {
          if (checkVisibility()) {
            // console.log('AboutSection became visible');
            setIsVisible(true);
            clearInterval(interval);
          }
        }, 100);

        // Cleanup interval after 10 seconds to prevent memory leaks
        const timeout = setTimeout(() => {
          // console.log('AboutSection visibility check timeout');
          clearInterval(interval);
        }, 10000);

        return () => {
          clearInterval(interval);
          clearTimeout(timeout);
        };
      }, 2000); // 2 second delay to account for GSAP animation

      return () => {
        clearTimeout(initialDelay);
      };
    }, []);

    return (
      <div
        ref={(node) => {
          // Handle both refs
          if (typeof hero2ContainerRef === 'function') {
            hero2ContainerRef(node);
          } else if (hero2ContainerRef) {
            hero2ContainerRef.current = node;
          }
          if (typeof ref === 'function') {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
          sectionRef.current = node;
        }}
        id="about-section"
        className="absolute inset-0 flex justify-center -z-[1] items-center h-screen opacity-0"
        style={{}}
      >
        <section className="text-[#F6F1E2] px-6 py-24 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left Text Section */}
          <div>
            <h2 
              className="text-4xl font-extrabold uppercase mb-4"
              style={{
                // WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                // backgroundImage: 'radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)',
              }}
            >
              About Pantheon
            </h2>
            <div className="w-16 h-2 bg-[#EFCA4E] mb-6"></div>
            <p 
              className="text-lg leading-relaxed"
              style={{
                // WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                // backgroundImage: 'radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)',
              }}
            >
              Pantheon is the annual science and technology festival of Birla
              Institute of Technology, Mesra. It&apos;s a platform for students
              to showcase their technical skills and creativity through various
              events and workshops. The festival theme often revolves around{' '}
              <span className="font-semibold">
                Science and Technology for Societal Development
              </span>
              .
            </p>
            <p 
              className="text-lg leading-relaxed mt-4"
              style={{
                // WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                // backgroundImage: 'radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)',
              }}
            >
              With electrifying performances, thrilling competitions,
              cutting-edge exhibitions, and unforgettable experiences, we invite
              you to be part of <span className="font-bold">Pantheon 2025</span>{' '}
              – where innovation meets celebration.
            </p>

            <div className="mt-8">
              <a
                href="/gta6"
                className="inline-block bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] text-white px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg  "
              >
                Experience Pantheon 2025 ✨
              </a>
            </div>
          </div>

          {/* Right Stats Section */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-[#F6F1E2] text-black p-6 rounded-lg border-2 border-[#EFCA4E] shadow-lg flex flex-col items-center justify-center text-center"
              >
                <h3 className="text-3xl font-bold text-black">
                  {isVisible ? <Counter target={stat.value} /> : '0'}+
                </h3>
                <p className="text-lg font-medium mt-2 text-black">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }
);

function Counter({ target }: { target: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= target) {
          clearInterval(interval);
          return target;
        }
        return prev + Math.ceil(target / 100);
      });
    }, 20);

    return () => clearInterval(interval);
  }, [target]);

  return <span>{count.toLocaleString()}</span>;
}

AboutSection.displayName = 'AboutSection';

export default AboutSection;

const COLORS = {
  backgroundDark: "#111117",
  backgroundDarker: "#1e1e2e",
  textBase: "#EAEAEA",
  textMuted: "#D1D5DB",
  white: "#FFFFFF",
  gold: "#FFD685",
  yellow: "#EFCA4E",
  red: "#F74D52",
  pink: "#ff6b9d",
  rose: "#9d2f6a",
  purple: "#912A69",
};

