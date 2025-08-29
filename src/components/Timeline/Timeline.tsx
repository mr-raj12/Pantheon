'use client';

import React, { useEffect, useRef, useState } from 'react';
import './Timeline.css';

interface TimelineEvent {
  id: number;
  year: string;
  title: string;
  description: string;
  position: number; // 0 to 100 percentage
  delay: number; // Animation delay in seconds
}

export type { TimelineEvent };

const timelineEvents: TimelineEvent[] = [
  {
    id: 1,
    year: "2020",
    title: "Pantheon Begins",
    description: "First edition of Pantheon tech fest at BIT Mesra",
    position: 15,
    delay: 1
  },
  {
    id: 2,
    year: "2021",
    title: "Virtual Success",
    description: "Successfully conducted virtual edition during pandemic",
    position: 25,
    delay: 2
  },
  {
    id: 3,
    year: "2022",
    title: "Hybrid Format",
    description: "Introduced hybrid participation model",
    position: 40,
    delay: 3
  },
  {
    id: 4,
    year: "2023",
    title: "International Reach",
    description: "First international participants from 15+ countries",
    position: 55,
    delay: 4
  },
  {
    id: 5,
    year: "2024",
    title: "Record Breaking",
    description: "Highest participation with 10,000+ students",
    position: 70,
    delay: 5
  },
  {
    id: 6,
    year: "2025",
    title: "Future Forward",
    description: "AI & Web3 tracks launched",
    position: 85,
    delay: 6
  }
];

const Timeline: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<HTMLDivElement>(null);
  const [animationKey, setAnimationKey] = useState(0);

  const startAnimation = () => {
    setAnimationKey(prev => prev + 1); // Force re-render to restart animation
    
    // Reset car position
    if (carRef.current) {
      carRef.current.style.left = '0%';
      carRef.current.classList.remove('car-moving');
      
      // Trigger reflow to reset animation
      void carRef.current.offsetHeight;
      
      // Start car animation
      setTimeout(() => {
        if (carRef.current) {
          carRef.current.classList.add('car-moving');
        }
      }, 100);
    }

    // Reset all event points
    const eventElements = document.querySelectorAll('.timeline-event');
    eventElements.forEach(element => {
      element.classList.remove('visible');
    });

    // Show events with delays
    timelineEvents.forEach((event) => {
      setTimeout(() => {
        const eventElement = document.querySelector(`[data-event-id="${event.id}"]`);
        if (eventElement) {
          eventElement.classList.add('visible');
        }
      }, event.delay * 1000);
    });
  };

  const resetAnimation = () => {
    // Reset car
    if (carRef.current) {
      carRef.current.classList.remove('car-moving');
      carRef.current.style.left = '0%';
    }

    // Reset all events
    const eventElements = document.querySelectorAll('.timeline-event');
    eventElements.forEach(element => {
      element.classList.remove('visible');
    });
  };

  useEffect(() => {
    const currentTimelineRef = timelineRef.current;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Start animation when timeline comes into view
            setTimeout(() => startAnimation(), 500);
          } else {
            // Reset when out of view
            resetAnimation();
          }
        });
      },
      {
        threshold: 0.3, // Trigger when 30% of the timeline is visible
        rootMargin: '-100px 0px -100px 0px' // Add some margin for better timing
      }
    );

    if (currentTimelineRef) {
      observer.observe(currentTimelineRef);
    }

    return () => {
      if (currentTimelineRef) {
        observer.unobserve(currentTimelineRef);
      }
    };
  }, []);

  return (
    <section ref={timelineRef} className="timeline-section">
      <div className="timeline-container">
        <h2 className="timeline-title">PANTHEON JOURNEY</h2>
        
        <div className="timeline-track" key={animationKey}>
          {/* The purple path with growing effect */}
          <div ref={pathRef} className="timeline-path">
            <div className="timeline-path-fill"></div>
          </div>
          
          {/* The moving car */}
          <div 
            ref={carRef}
            className="car-container"
          >
            <img 
              src="https://www.svgrepo.com/show/503783/car.svg" 
              alt="Car"
              className="car-icon"
            />
            {/* Car trail effect */}
            <div className="car-trail"></div>
          </div>
          
          {/* Timeline events */}
          {timelineEvents.map((event) => (
            <div
              key={event.id}
              data-event-id={event.id}
              className="timeline-event"
              style={{
                left: `${event.position}%`
              }}
            >
              <div className="event-pin">📍</div>
              <div className="event-content">
                <div className="event-year">{event.year}</div>
                <div className="event-title">{event.title}</div>
                <div className="event-description">{event.description}</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="timeline-restart-hint">
          <p>Scroll away and back to restart the animation</p>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
