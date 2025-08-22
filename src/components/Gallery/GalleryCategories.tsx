'use client';

import { useRef, useEffect, useState } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from './SplitSlideshow.module.css';

export default function SplitSlideshow() {
  const sliderLeftRef = useRef<Slider | null>(null);
  const sliderRightRef = useRef<Slider | null>(null);
  const sliderTextRef = useRef<Slider | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const leftSlides = [
    { src: "/Glimp1.jpg", text: "Innovation" },
    { src: "/gallery/challenge1.jpg", text: "Challenge" },
    { src: "/Glimp3.jpg", text: "Inspire" },
    { src: "/Glimp4.jpg", text: "Design" },
    { src: "/gallery/creativity1.jpg", text: "Creativity" },
    { src: "/gallery/Glimp4-2.jpg", text: "Vision" },
    { src: "/gallery/Glimp4-3.jpg", text: "Techie" },
    { src: "/gallery/culutre1.jpg", text: "Culture" },
    { src: "/gallery/engineering1.jpg", text: "Engineering" },
    { src: "/gallery/Glimp2-1.jpg", text: "Future" },
  ];

  const rightSlides = [
    { src: "/gallery/Glimp3.jpg", text: "Sky" },
    { src: "/gallery/Glimp1-2.jpg", text: "Ocean" },
    { src: "/gallery/culture2.jpg", text: "Culture" },
    { src: "/gallery/techie2.jpg", text: "Techie" },
    { src: "/gallery/vision2.jpg", text: "Vision" },
    { src: "/gallery/creativity3.jpg", text: "Creativity" },
    { src: "/gallery/Glimp2-2.jpg", text: "Valley" },
    { src: "/gallery/Glimp2-3.jpg", text: "Valley" },
    { src: "/gallery/Glimp2-4.jpg", text: "Valley" },
    { src: "/hero-sec-img/_MG_2177.jpg", text: "Valley" },
    { src: "/gallery/_DSC0044.jpg", text: "Valley" },
  ];

  const settingsLeft = {
    vertical: true,
    arrows: false,
    infinite: true,
    speed: 1000,
    cssEase: 'cubic-bezier(0.7, 0, 0.3, 1)',
    beforeChange: (current: number, next: number) => {
      if (!sliderRightRef.current || !sliderTextRef.current) return;

      const oppositeIndex = rightSlides.length - 1 - next;
      sliderRightRef.current.slickGoTo(oppositeIndex);
      sliderTextRef.current.slickGoTo(next);
    }
  };

  const settingsRight = {
    swipe: false,
    vertical: true,
    arrows: false,
    infinite: true,
    speed: 1000,
    cssEase: 'cubic-bezier(0.7, 0, 0.3, 1)',
    initialSlide: rightSlides.length - 1,
  };

  const settingsText = {
    swipe: false,
    vertical: true,
    arrows: false,
    infinite: true,
    speed: 1000,
    cssEase: 'cubic-bezier(0.7, 0, 0.3, 1)',
  };

  useEffect(() => {
    // Check if mobile on mount and resize
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleWheel = (e: WheelEvent) => {
      if (!sliderLeftRef.current) return;
      e.preventDefault();
      if (e.deltaY > 0) {
        sliderLeftRef.current.slickNext();
      } else {
        sliderLeftRef.current.slickPrev();
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!sliderLeftRef.current) return;
      const touchEndY = e.changedTouches[0].clientY;
      const deltaY = touchStartY - touchEndY;

      if (Math.abs(deltaY) > 50) { // threshold to avoid small accidental swipes
        if (deltaY > 0) {
          sliderLeftRef.current.slickNext(); // swipe up → next
        } else {
          sliderLeftRef.current.slickPrev(); // swipe down → prev
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <div className={styles.splitSlideshow}>
      {/* Left Slider */}
      <div className={`${styles.slideshow} ${styles.slideshowLeft}`}>
        <Slider ref={sliderLeftRef} {...settingsLeft}>
          {leftSlides.map((slide, i) => (
            <div key={i} className={styles.item}>
              <Image 
                src={slide.src} 
                alt={slide.text} 
                fill 
                style={{ 
                  objectFit: 'cover',
                  objectPosition: 'center'
                }} 
              />
            </div>
          ))}
        </Slider>
      </div>

      {/* Right Slider */}
      <div className={`${styles.slideshow} ${styles.slideshowRight}`}>
        <Slider ref={sliderRightRef} {...settingsRight}>
          {rightSlides.map((slide, i) => (
            <div key={i} className={styles.item}>
              <Image 
                src={slide.src} 
                alt={slide.text} 
                fill 
                style={{ 
                  objectFit: 'cover',
                  objectPosition: 'center'
                }} 
              />
            </div>
          ))}
        </Slider>
      </div>

      {/* Text Slider */}
      <div className={styles.slideshowText}>
        <Slider ref={sliderTextRef} {...settingsText}>
          {leftSlides.map((slide, i) => (
            <div key={i} className={styles.textItem}>{slide.text}</div>
          ))}
        </Slider>
      </div>
    </div>
  );
}