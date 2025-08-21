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

    // Counter trigger logic
    useEffect(() => {
      const checkVisibility = () => {
        if (!sectionRef.current) return false;
        const el = sectionRef.current;
        const computedStyle = window.getComputedStyle(el);
        const opacity = parseFloat(computedStyle.opacity);
        const visibility = computedStyle.visibility;
        return opacity > 0.3 && visibility !== 'hidden';
      };

      const initialDelay = setTimeout(() => {
        if (checkVisibility()) {
          setIsVisible(true);
          return;
        }

        const interval = setInterval(() => {
          if (checkVisibility()) {
            setIsVisible(true);
            clearInterval(interval);
          }
        }, 100);

        const timeout = setTimeout(() => {
          clearInterval(interval);
        }, 10000);

        return () => {
          clearInterval(interval);
          clearTimeout(timeout);
        };
      }, 2000);

      return () => {
        clearTimeout(initialDelay);
      };
    }, []);

    return (
      <div
        ref={(node) => {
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
        className="
          absolute inset-0
          w-screen h-screen
          flex justify-center items-center
          overflow-hidden
          -z-[1] opacity-0
        "
      >
        <section
  className="
    text-[#F6F1E2]
    w-full h-full
    max-w-7xl
    px-6 sm:px-10 md:px-14 lg:px-16 xl:px-20
    py-16 sm:py-24 md:py-32 lg:py-40 xl:py-48
    grid grid-cols-1 md:grid-cols-2
    gap-6 sm:gap-10 lg:gap-14
    items-center
    box-border
  "
>


          {/* Left Text Section */}
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase mb-3 leading-snug">
              About Pantheon
            </h2>
            <div className="w-12 sm:w-14 lg:w-16 h-2 bg-[#EFCA4E] mb-5"></div>

            <p className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
              Pantheon is the annual science and technology festival of Birla
              Institute of Technology, Mesra. It&apos;s a platform for students
              to showcase their technical skills and creativity through various
              events and workshops. The festival theme often revolves around{" "}
              <span className="font-semibold">
                Science and Technology for Societal Development
              </span>
              .
            </p>

            <p className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed mt-3">
              With electrifying performances, thrilling competitions,
              cutting-edge exhibitions, and unforgettable experiences, we invite
              you to be part of <span className="font-bold">Pantheon 2025</span>{" "}
              – where innovation meets celebration.
            </p>

            <div className="mt-6">
              <a
                href="/gta6"
                className="
                  inline-block
                  bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a]
                  text-white
                  px-5 sm:px-7 md:px-8 lg:px-10
                  py-2.5 sm:py-3.5 md:py-4
                  rounded-full
                  text-sm sm:text-lg md:text-xl font-semibold
                  hover:scale-105 transition-transform duration-300 shadow-lg
                "
              >
                Experience Pantheon 2025 ✨
              </a>
            </div>
          </div>

          {/* Right Stats Section */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="
                  bg-[#F6F1E2] text-black
                  p-4 sm:p-6
                  rounded-lg
                  border-2 border-[#EFCA4E]
                  shadow-lg
                  flex flex-col items-center justify-center text-center
                "
              >
                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-black">
                  {isVisible ? <Counter target={stat.value} /> : '0'}+
                </h3>
                <p className="text-xs sm:text-sm md:text-base lg:text-lg font-medium mt-2 text-black">
                  {stat.label}
                </p>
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

AboutSection.displayName = "AboutSection";

export default AboutSection;
