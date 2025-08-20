'use client';

import { useRef, useEffect } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from './SplitSlideshow.module.css';

export default function SplitSlideshow() {
  const sliderLeftRef = useRef<Slider | null>(null);
  const sliderRightRef = useRef<Slider | null>(null);
  const sliderTextRef = useRef<Slider | null>(null);

  const leftSlides = [
    { src: "/Glimp1.jpg", text: "Innovation" },
    { src: "/Glimp2.jpg", text: "Challenge" },
    { src: "/Glimp3.jpg", text: "Inspire" },
    { src: "/Glimp4.jpg", text: "Design" },
    { src: "/gallery/Glimp4-1.jpg", text: "Creativity" },
    { src: "/gallery/Glimp4-2.jpg", text: "Vision" },
    { src: "/gallery/Glimp4-3.jpg", text: "Techie" },
    { src: "/gallery/Glimp3-1.jpg", text: "Culture" },
    { src: "/gallery/Glimp3-2.jpg", text: "Engineering" },
    { src: "/gallery/Glimp3-3.jpg", text: "Future" },

  ];

  const rightSlides = [
    { src: "/gallery/Glimp1-1.jpg", text: "Sky" },
    { src: "/gallery/Glimp1-2.jpg", text: "Ocean" },
    { src: "/gallery/Glimp1-3.jpg", text: "Forest" },
    { src: "/gallery/Glimp1-4.jpg", text: "Valley" },
    { src: "/gallery/Glimp2-1.jpg", text: "Valley" },
    { src: "/gallery/Glimp2-2.jpg", text: "Valley" },
    { src: "/gallery/Glimp2-3.jpg", text: "Valley" },
    { src: "/gallery/Glimp2-4.jpg", text: "Valley" },
    { src: "/_MG_2177.jpg", text: "Valley" },
    { src: "/_DSC0044.jpg", text: "Valley" },
  ];

  const settingsLeft = {
    vertical: true,
    arrows: false,
    infinite: true,
    speed: 1000,
    cssEase: 'cubic-bezier(0.7, 0, 0.3, 1)',
    beforeChange: (current: number, next: number) => {
      if (!sliderRightRef.current || !sliderTextRef.current) return;

      // Sync right slider in opposite direction
      const oppositeIndex = rightSlides.length - 1 - next;
      sliderRightRef.current.slickGoTo(oppositeIndex);

      // Sync text with left slider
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

  // Mouse wheel scroll
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!sliderLeftRef.current) return;
      e.preventDefault();
      if (e.deltaY > 0) {
        sliderLeftRef.current.slickNext();
      } else {
        sliderLeftRef.current.slickPrev();
      }
    };
    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <div className={styles.splitSlideshow}>
      {/* Left Slider */}
      <div className={`${styles.slideshow} ${styles.slideshowLeft}`}>
        <Slider ref={sliderLeftRef} {...settingsLeft}>
          {leftSlides.map((slide, i) => (
            <div key={i} className={styles.item}>
              <Image src={slide.src} alt={slide.text} fill style={{ objectFit: 'cover' }} />
            </div>
          ))}
        </Slider>
      </div>

      {/* Right Slider */}
      <div className={`${styles.slideshow} ${styles.slideshowRight}`}>
        <Slider ref={sliderRightRef} {...settingsRight}>
          {rightSlides.map((slide, i) => (
            <div key={i} className={styles.item}>
              <Image src={slide.src} alt={slide.text} fill style={{ objectFit: 'cover' }} />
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
