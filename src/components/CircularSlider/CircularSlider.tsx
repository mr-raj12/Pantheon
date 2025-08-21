'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import './CircularSlider.scss';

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
  roles: string;
  image: string;
  link: string;
}

interface CircularSliderProps {
  slides?: SlideData[];
}

const defaultSlides: SlideData[] = [
  {
    id: 1,
    title: "Tech Innovation",
    roles: "Development / Design",
    image: "/Glimp1.jpg",
    link: "#"
  },
  {
    id: 2,
    title: "Creative Workshop",
    roles: "Workshop / Learning",
    image: "/Glimp2.jpg",
    link: "#"
  },
  {
    id: 3,
    title: "Gaming Arena",
    roles: "Competition / Gaming",
    image: "/Glimp3.jpg",
    link: "#"
  },
  {
    id: 4,
    title: "Cultural Events",
    roles: "Performance / Arts",
    image: "/Glimp4.jpg",
    link: "#"
  }
];

export default function CircularSlider({ slides = defaultSlides }: CircularSliderProps) {
  const wheelRef = useRef<HTMLUListElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Function to update active slide based on current rotation
  const updateActiveSlide = () => {
    if (!wheelRef.current) return;
    
    const currentRotation = gsap.getProperty(wheelRef.current, "rotation") as number;
    
    // Normalize rotation to 0-360 range
    const normalizedRotation = ((currentRotation % 360) + 360) % 360;
    
    // Calculate which slide should be active (at the bottom/center)
    // Each slide is 90 degrees apart, and we want the bottom position (270 degrees from top)
    const degreesPerSlide = 360 / slides.length;
    let newActiveIndex = Math.round((360 - normalizedRotation) / degreesPerSlide) % slides.length;
    
    if (newActiveIndex !== activeIndex) {
      setActiveIndex(newActiveIndex);
      
      // Update classes
      const wheelItems = wheelRef.current?.querySelectorAll('li');
      wheelItems?.forEach((item, index) => {
        if (index === newActiveIndex) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    }
  };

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

      // Disable draggable to prevent conflicts with smooth gestures
      // const wheel = Draggable.create("#wheel", {
      //   type: "rotation", 
      //   throwProps: true,
      //   snap: function(endValue: number) {
      //     return Math.round(endValue / 90) * 90;
      //   },
      //   trigger: wheelRef.current,
      //   onDrag: function() {
      //     dragActive();
      //   },
      //   onThrowComplete: function() {
      //     dragActive();
      //   },
      //   onPress: function() {
      //     // Prevent default behavior
      //   }
      // });

      // Add smooth gesture-based navigation for trackpad and touch
      const containerElement = containerRef.current;
      if (containerElement) {
        let isTransitioning = false;
        let accumulatedDelta = 0;
        const threshold = 50; // Sensitivity threshold
        
        // For touch devices
        let touchStartX = 0;
        let touchStartY = 0;
        let isTouching = false;

        // Trackpad/Mouse wheel handler (2-finger swipe on laptop)
        const handleWheel = (e: WheelEvent) => {
          e.preventDefault();
          
          if (isTransitioning) return;

          // Accumulate wheel delta for smoother detection
          accumulatedDelta += e.deltaX || e.deltaY;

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
          const deltaX = Math.abs(currentX - touchStartX);
          
          // Prevent page scrolling for horizontal swipes
          if (deltaX > 10) {
            e.preventDefault();
          }
        };

        const handleTouchEnd = (e: TouchEvent) => {
          if (!isTouching || isTransitioning) return;
          
          const touchEndX = e.changedTouches[0]?.clientX || touchStartX;
          const touchEndY = e.changedTouches[0]?.clientY || touchStartY;
          
          const deltaX = touchEndX - touchStartX;
          const deltaY = touchEndY - touchStartY;

          // Only trigger if horizontal movement is greater than vertical
          if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
            e.preventDefault();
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

        // Add event listeners
        containerElement.addEventListener('wheel', handleWheel, { passive: false });
        containerElement.addEventListener('touchstart', handleTouchStart, { passive: true });
        containerElement.addEventListener('touchmove', handleTouchMove, { passive: false });
        containerElement.addEventListener('touchend', handleTouchEnd, { passive: false });

        // Cleanup events
        const cleanup = () => {
          containerElement.removeEventListener('wheel', handleWheel);
          containerElement.removeEventListener('touchstart', handleTouchStart);
          containerElement.removeEventListener('touchmove', handleTouchMove);
          containerElement.removeEventListener('touchend', handleTouchEnd);
        };

        return cleanup;
      }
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
      style={{ touchAction: 'manipulation' }}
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
                  <h1 className="title">{slide.title}</h1>
                  <hr className="small" />
                  <h6 className="roles">{slide.roles}</h6>
                  <a href={slide.link} className="button">View Project</a>
                </div>
                <img src={slide.image} alt={slide.title} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
