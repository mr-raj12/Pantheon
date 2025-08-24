'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import './CircularSlider.scss';
import Image from 'next/image';

// Register GSAP plugins
let Draggable: any;
if (typeof window !== 'undefined') {
  import('gsap/Draggable').then((DraggableModule) => {
    Draggable = DraggableModule.Draggable;
    gsap.registerPlugin(Draggable);
  });
}

export interface SlideData {
  id: number;
  title: string;
  image: string;
}

interface CircularSliderProps {
  slides?: SlideData[];
}

const defaultSlides: SlideData[] = [
  {
    id: 1,
    title: "DAY 3",
    image: "/gallery/closing.jpg",
  },
  {
    id: 2,
    title: "DAY 2",
    image: "/gallery/Glimp3.jpg",
  },
  {
    id: 3,
    title: "DAY 1",
    image: "/gallery/Glimp1.jpg",
  },
  {
    id: 4,
    title: "DAY 0",
    image: "/gallery/Glimp2.jpg",
  }
];

export default function CircularSlider({ slides = defaultSlides }: CircularSliderProps) {
  const wheelRef = useRef<HTMLUListElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const titlesRef = useRef<(HTMLHeadingElement | null)[]>([]);

  // Function to update active slide based on current rotation
  const updateActiveSlide = () => {
    if (!wheelRef.current) return;

    const currentRotation = gsap.getProperty(wheelRef.current, "rotation") as number;
    const normalizedRotation = ((currentRotation % 360) + 360) % 360;
    const degreesPerSlide = 360 / slides.length;

    // 🔧 safer index math (prevents DAY 0 bug after 360°)
    let newActiveIndex = Math.round((360 - normalizedRotation) / degreesPerSlide);
    newActiveIndex = ((newActiveIndex % slides.length) + slides.length) % slides.length;

    // Titles fade
    gsap.to(titlesRef.current, { opacity: 0, duration: 0.3 });
    if (titlesRef.current[newActiveIndex]) {
      gsap.fromTo(
        titlesRef.current[newActiveIndex],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );
    }

    // Images brighten/dim
    const wheelItems = wheelRef.current?.querySelectorAll("li");
    wheelItems?.forEach((item, index) => {
      const img = item.querySelector("img");
      if (!img) return;

      if (index === newActiveIndex) {
        gsap.fromTo(
          img,
          { filter: "brightness(0.6) contrast(1)", scale: 1 },
          { filter: "brightness(1.1) contrast(1.1)", scale: 1.05, duration: 0.6, ease: "power2.out" }
        );
      } else {
        gsap.to(img, {
          filter: "brightness(0.6) contrast(1)",
          scale: 1,
          duration: 0.6,
          ease: "power2.out"
        });
      }
    });

    setActiveIndex(newActiveIndex);
  };

  useEffect(() => {
    // Hide all titles
    gsap.to(titlesRef.current, { opacity: 0, duration: 0.3 });

    if (titlesRef.current[activeIndex]) {
      gsap.fromTo(
        titlesRef.current[activeIndex],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );
    }
  }, [activeIndex]);

  useEffect(() => {
    if (!wheelRef.current) return;

    // Initialize the first slide as active
    const wheelItems = wheelRef.current?.querySelectorAll('li');
    wheelItems?.forEach((item, index) => {
      if (index === 0) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Initialize gesture support
    const initGestures = () => {
      if (!wheelRef.current) return;

      // Attach events to the slider wheel itself, not the container
      const sliderElement = wheelRef.current;

      let isTransitioning = false;
      let accumulatedDelta = 0;
      const threshold = 50; // Sensitivity threshold

      // For touch devices
      let touchStartX = 0;
      let touchStartY = 0;
      let isTouching = false;

      // Trackpad/Mouse wheel handler (2-finger swipe on laptop)
      const handleWheel = (e: WheelEvent) => {
        // Allow vertical scrolling of the page
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          // This is primarily vertical scrolling, don't interfere
          return;
        }

        // Only prevent horizontal scrolling for slider navigation
        e.preventDefault();
        e.stopPropagation();

        if (isTransitioning) return;

        // Accumulate wheel delta for smoother detection (only horizontal)
        accumulatedDelta += e.deltaX;

        // Check if we've reached the threshold
        if (Math.abs(accumulatedDelta) > threshold) {
          isTransitioning = true;

          if (accumulatedDelta > 0) {
            // Swipe left / scroll right - next slide
            nextSlide();
          } else {
            // Swipe right / scroll left - previous slide
            prevSlide();
          }

          // Reset
          accumulatedDelta = 0;

          // Allow next transition after animation completes
          setTimeout(() => {
            isTransitioning = false;
          }, 600); // Match animation duration
        }

        // Reset accumulated delta if no movement for a while
        setTimeout(() => {
          if (!isTransitioning) {
            accumulatedDelta = 0;
          }
        }, 200);
      };

      // Touch handlers for mobile
      const handleTouchStart = (e: TouchEvent) => {
        if (e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          isTouching = true;
        }
      };

      const handleTouchMove = (e: TouchEvent) => {
        if (!isTouching || e.touches.length !== 1) return;

        const currentX = e.touches[0].clientX;
        const currentY = e.touches[0].clientY;
        const deltaX = Math.abs(currentX - touchStartX);
        const deltaY = Math.abs(currentY - touchStartY);

        // Only prevent page scrolling for horizontal swipes when horizontal movement is dominant
        if (deltaX > deltaY && deltaX > 10) {
          e.preventDefault();
          e.stopPropagation();
        }
      };

      const handleTouchEnd = (e: TouchEvent) => {
        if (!isTouching || isTransitioning) return;

        const touchEndX = e.changedTouches[0]?.clientX || touchStartX;
        const touchEndY = e.changedTouches[0]?.clientY || touchStartY;

        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;

        // Only trigger if horizontal movement is significantly greater than vertical
        // Increased threshold to be more selective about horizontal swipes
        if (Math.abs(deltaX) > Math.abs(deltaY) * 1.5 && Math.abs(deltaX) > 80) {
          e.preventDefault();
          e.stopPropagation();
          isTransitioning = true;

          if (deltaX > 0) {
            // Swipe right - previous slide
            prevSlide();
          } else {
            // Swipe left - next slide  
            nextSlide();
          }

          // Allow next transition after animation
          setTimeout(() => {
            isTransitioning = false;
          }, 600);
        }

        isTouching = false;
      };

      // Add event listeners to the slider element specifically
      sliderElement.addEventListener('wheel', handleWheel, { passive: false });
      sliderElement.addEventListener('touchstart', handleTouchStart, { passive: true });
      sliderElement.addEventListener('touchmove', handleTouchMove, { passive: false });
      sliderElement.addEventListener('touchend', handleTouchEnd, { passive: false });

      // Cleanup events
      const cleanup = () => {
        sliderElement.removeEventListener('wheel', handleWheel);
        sliderElement.removeEventListener('touchstart', handleTouchStart);
        sliderElement.removeEventListener('touchmove', handleTouchMove);
        sliderElement.removeEventListener('touchend', handleTouchEnd);
      };

      return cleanup;
    };

    // Initialize gestures
    initGestures();

    // Cleanup
    return () => {
      // Cleanup handled within initGestures
    };
  }, [slides]);

  // Rotate to specific slide with smooth animation
  const rotateTo = (degrees: number, callback?: () => void) => {
    if (!wheelRef.current) return;

    const currentRotation = gsap.getProperty(wheelRef.current, "rotation") as number;
    const newRotation = currentRotation + degrees;

    gsap.to(wheelRef.current, {
      rotation: newRotation,
      duration: 0.6,
      ease: "power2.out",
      onUpdate: () => {
        updateActiveSlide();
      },
      onComplete: () => {
        updateActiveSlide();
        if (callback) callback();
      }
    });
  };

  const nextSlide = () => {
    const degreePerSlide = 360 / slides.length;
    rotateTo(degreePerSlide);
  };

  const prevSlide = () => {
    const degreePerSlide = 360 / slides.length;
    rotateTo(-degreePerSlide);
  };


  return (
    <div
      className="circular-slider-container"
      ref={containerRef}
      onWheel={(e) => {
        // If it's primarily vertical scrolling, allow it to continue to the page
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          // Don't preventDefault, let it bubble up for page scrolling
          return;
        }
      }}
    >
      {/* SVG Mask */}
      <svg className="svg-mask" width="1200px" height="600px" viewBox="0 0 1200 600">
        <defs>
          <clipPath id="quarterMask">
            <path d="M299.001,26.649L0,325.65c330.267,330.268,865.736,330.268,1196.004,0L897.003,26.649
              C731.868,191.784,464.136,191.784,299.001,26.649z"/>
          </clipPath>
        </defs>
      </svg>

      {/* Header */}
      <div className="header"></div>

      {/* Content */}
      <div className="content">
        <ul className="featured-slider" id="wheel" ref={wheelRef}>
          {slides.map((slide, index) => (
            <li key={slide.id} className={index === activeIndex ? 'active' : ''}>
              <div className="image">
                <div className="details">
                  <h1
                    className="title"
                    ref={(el) => {
                      if (el) {
                        (titlesRef.current[index] = el);
                      }
                    }}
                  >
                    {slide.title}
                  </h1>
                  <hr className="small" />
                </div>
                <Image
                  src={slide.image}
                  alt={slide.title}
                  width={600}        // Replace with appropriate width
                  height={400}       // Replace with appropriate height
                  layout="responsive" // Optional: use this for responsive images
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
