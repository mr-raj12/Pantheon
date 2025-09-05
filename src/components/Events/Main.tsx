"use client";
import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eventsday, clubs, Eventsnight } from "./data";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "lucide-react";
import EventCard from "./EventCard";
// import ChatbotPopup from "@/components/chatbot/chatbot-popup";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import NightEvents from "@/components/landing/night-events";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState("day");
  const gradientRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedDay, setSelectedDay] = useState<number>(() => {
    if (typeof window !== "undefined") {
      return Number(localStorage.getItem("selectedDay")) || 1;
    }
    return 1; // Fallback for SSR
  });

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    // Initialize Lenis smooth scrolling
    if (typeof window !== "undefined") {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential ease-out
        wheelMultiplier: 1,
        touchMultiplier: 2,
        smoothWheel: true,
      });

      // Store lenis instance in ref for later use
      lenisRef.current = lenis;

      // Integrate with GSAP's ticker for better performance
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      // Update ScrollTrigger whenever Lenis updates
      lenis.on("scroll", ScrollTrigger.update);

      // Handle resize events
      const onResize = () => {
        setTimeout(() => {
          lenis.resize();
          ScrollTrigger.refresh();
        }, 150);
      };

      window.addEventListener("resize", onResize);

      return () => {
        // Cleanup
        gsap.ticker.remove((time) => {
          lenis.raf(time * 1000);
        });
        window.removeEventListener("resize", onResize);
        lenis.destroy();
      };
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("selectedDay", selectedDay.toString());
  }, [selectedDay]);

  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedClub, setSelectedClub] = useState("All Clubs");

  type EventType = {
    id: number;
    name: string;
    description: string;
    photo: string;
  };

  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);
  const [dayEvents] = useState(Eventsday);
  const [nightEvents] = useState(Eventsnight);

  // Set initial selected event for night events
  useEffect(() => {
    if (activeTab === "night" && nightEvents.length > 0 && !selectedEvent) {
      setSelectedEvent(nightEvents[0]);
    }
  }, [activeTab, nightEvents, selectedEvent]);

  // Tech-themed animation effects with performance optimizations
  useEffect(() => {
    const blobRef = gradientRef.current;
    const header = headerRef.current;
    const container = containerRef.current;

    if (!blobRef || !container || !header) return;

    // Create tech-themed gradient with digital circuit-like patterns
    gsap.fromTo(
      blobRef,
      {
        scale: 0.6,
        opacity: 0,
        rotate: -15,
      },
      {
        scale: 1,
        opacity: 0.9,
        rotate: 0,
        duration: 2.5,
        ease: "power3.out",
      }
    );

    // Animate the blob shape to look like a tech circuit
    gsap.to(blobRef, {
      borderRadius: "60% 40% 65% 35% / 40% 60% 35% 60%",
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Tech-themed color animation
    gsap.to(blobRef, {
      opacity: 0.75,
      filter: "blur(80px) saturate(1.4)",
      "--c1": "#4D90FF", // tech blue
      "--c2": "#9D2F6A", // pantheon signature purple
      "--c3": "#101625", // deep tech background
      duration: 10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Create floating grid lines and tech particles (using CSS variables)
    gsap.set(blobRef, {
      "--grid-opacity": 0.2,
      "--grid-size": "20px",
    });

    // Create scroll-triggered animations for circuit paths
    const circuitPaths = document.querySelectorAll(".circuit-path");
    circuitPaths.forEach((path, index) => {
      gsap.fromTo(
        path,
        {
          width: "0%",
          opacity: 0,
        },
        {
          width: "100%",
          opacity: 0.2,
          duration: 1.5,
          delay: index * 0.2,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: path,
            start: "top bottom-=100",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Parallax effect for the header
    gsap.to(header, {
      y: (i, el) => -el.offsetHeight * 0.1,
      ease: "none",
      scrollTrigger: {
        trigger: header,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Animation cleanup
    return () => {
      gsap.killTweensOf([blobRef, header, ...circuitPaths]);
      if (ScrollTrigger.getAll().length > 0) {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      }
    };
  }, []);

  //  Optimized Memoized Filtering
  const filteredDayEvents = useMemo(() => {
    // First filter by day which is the most restrictive filter
    const dayFiltered = dayEvents.filter((event) => event.day === selectedDay);

    // Then apply category and club filters only if needed
    if (selectedCategory === "All Categories" && selectedClub === "All Clubs") {
      return dayFiltered;
    }

    return dayFiltered.filter(
      (event) =>
        (selectedCategory === "All Categories" ||
          event.category === selectedCategory) &&
        (selectedClub === "All Clubs" || event.club === selectedClub)
    );
  }, [dayEvents, selectedDay, selectedCategory, selectedClub]);

  return (
    <div 
      suppressHydrationWarning
      className="min-h-screen relative overflow-hidden text-[#F6F1E2]"
      style={{
        background: `
          radial-gradient(circle at 20% 30%, 
            rgba(255,213,133,0.12) 0%, 
            rgba(247,77,82,0.08) 35%, 
            rgba(145,42,105,0.1) 70%, 
            rgba(32,31,66,1) 100%)
        `,
      }}
    >
      {/* Pantheon Background Logo */}
      <div 
        className="absolute inset-0 opacity-5 bg-no-repeat bg-center"
        style={{
          backgroundImage: "url('/pantheon/pantheon_Emblem_White.png')",
          backgroundSize: "800px",
        }}
      />
      
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" 
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,213,133,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,213,133,0.4) 1px, transparent 1px),
            linear-gradient(rgba(145,42,105,0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(145,42,105,0.2) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px, 60px 60px, 120px 120px, 120px 120px'
        }} 
        />
      </div>

      {/* Floating Orbs */}
      <motion.div
        className="absolute top-20 left-[10%] w-32 h-32 rounded-full blur-xl opacity-30"
        style={{
          background: 'radial-gradient(circle, #FFD587 0%, transparent 70%)'
        }}
        animate={{
          y: [-20, 20, -20],
          x: [-10, 10, -10],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-40 right-[15%] w-24 h-24 rounded-full blur-xl opacity-25"
        style={{
          background: 'radial-gradient(circle, #9D2F6A 0%, transparent 70%)'
        }}
        animate={{
          y: [20, -20, 20],
          x: [10, -10, 10],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        <ScrollProgress />

        <div className="py-24 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            ref={headerRef}
            className="text-center space-y-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 
              className="text-5xl md:text-7xl font-['pricedown'] text-transparent bg-clip-text tracking-wider mb-4"
              style={{
                background: 'radial-gradient(circle at center, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                fontFamily: "PriceDown",
              }}
            >
              &lt; EVENTS /&gt;
            </h1>
            <p className="text-[#F6F1E2]/80 text-lg font-['Blinker'] tracking-wide">
              Explore cutting-edge competitions & showcases
            </p>
            <motion.div
              className="relative backdrop-blur-xl border border-[#FFD587]/20 rounded-xl px-6 py-3 mt-4 max-w-md mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              style={{
              boxShadow: '0 0 20px rgba(255,213,133,0.1)',
              background: 'linear-gradient(135deg, rgba(255,77,82,0.1) 0%, rgba(157,47,106,0.1) 100%)',
              }}
            >
              {/* Corner Decorations */}
              <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-red-500/60" />
              <div className="absolute top-2 right-2 w-4 h-4 border-r border-t border-red-500/60" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-l border-b border-red-500/60" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-red-500/60" />
              
              <p className="text-red-500 text-base font-['Blinker'] tracking-wide">
              Note: Day scholars are not allowed to attend night events.
              </p>
            </motion.div>
          </motion.div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <motion.div
              className="relative backdrop-blur-xl bg-black/30 border border-[#FFD587]/20 rounded-2xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                boxShadow: `
                  0 0 60px rgba(255,213,133,0.1),
                  0 0 120px rgba(145,42,105,0.05),
                  inset 0 1px 0 rgba(255,213,133,0.1)
                `,
              }}
            >
              {/* Corner Decorations */}
              {/* <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#FFD587]/60" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-[#9D2F6A]/60" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-[#FFD587]/60" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#9D2F6A]/60" /> */}

              <div className="flex p-2">
                {["day", "night"].map((tab) => (
                  <motion.div
                    key={tab}
                    layout
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="relative"
                  >
                    <Button
                      variant={activeTab === tab ? "default" : "ghost"}
                      onClick={() => setActiveTab(tab)}
                      className={`px-8 py-3 rounded-xl text-base font-['Blinker'] tracking-wide transition-all duration-300 ${
                        activeTab === tab
                          ? "text-[#F6F1E2] shadow-lg"
                          : "text-[#FFD587]/70 hover:text-[#FFD587]"
                      }`}
                    >
                      {tab === "day" ? "Day Events" : "Night Events"}
                      {activeTab === tab && (
                        <motion.div
                          layoutId="event-tab-indicator"
                          className="absolute inset-0 rounded-xl"
                          style={{
                            // background: 'linear-gradient(135deg, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                            boxShadow: '0 0 20px rgba(255,213,133,0.3)',
                          }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                        />
                      )}
                    </Button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Filters for Day Events */}
          <AnimatePresence mode="wait">
            {activeTab === "day" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="mb-12"
              >
                <div className="flex justify-center">
                  <div className="relative backdrop-blur-xl bg-black/30 border border-[#FFD587]/20 rounded-2xl overflow-hidden shadow-2xl p-6"
                    style={{
                      boxShadow: `
                        0 0 60px rgba(255,213,133,0.1),
                        0 0 120px rgba(145,42,105,0.05),
                        inset 0 1px 0 rgba(255,213,133,0.1)
                      `,
                    }}
                  >
                    {/* Corner Decorations */}
                    <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-[#FFD587]/40" />
                    <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-[#9D2F6A]/40" />
                    <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-[#FFD587]/40" />
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-[#9D2F6A]/40" />

                    <div className="flex flex-wrap justify-center items-center gap-6">
                      {/* Day Selection */}
                      <div className="flex bg-black/40 rounded-xl p-1 gap-1">
                        {[1, 2, 3].map((day) => (
                          <Button
                            key={day}
                            variant={selectedDay === day ? "default" : "ghost"}
                            onClick={() => setSelectedDay(day)}
                            className={`px-4 py-2 rounded-lg text-sm font-['Blinker'] tracking-wide transition-all duration-300 relative ${
                              selectedDay === day
                                ? "text-[#F6F1E2] shadow-lg"
                                : "text-[#FFD587]/70 hover:text-[#FFD587]"
                            }`}
                          >
                            <Calendar className="w-4 h-4 mr-2" />
                            Day {day}
                            {selectedDay === day && (
                              <motion.div
                                layoutId="day-indicator"
                                className="absolute inset-0 rounded-lg -z-10 "
                                style={{
                                  background: 'linear-gradient(135deg, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                                }}
                                transition={{
                                  type: "spring",
                                  stiffness: 400,
                                  damping: 30,
                                }}
                              />
                            )}
                          </Button>
                        ))}
                      </div>

                      {/* Category Selector */}
                      <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger className="w-48 bg-black/40 border-[#FFD587]/20 hover:border-[#FFD587]/50 transition-all duration-300 rounded-lg text-[#F6F1E2] font-['Blinker']">
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                        <SelectContent className="bg-black/90 border-[#FFD587]/20 text-[#F6F1E2] font-['Blinker']">
                          <SelectItem value="All Categories">All Categories</SelectItem>
                          <SelectItem value="Flagship">Flagship</SelectItem>
                          <SelectItem value="FORMAL">Formal</SelectItem>
                          <SelectItem value="INFORMAL">Informal</SelectItem>
                        </SelectContent>
                      </Select>

                      {/* Club Selector */}
                      <Select value={selectedClub} onValueChange={setSelectedClub}>
                        <SelectTrigger className="w-48 bg-black/40 border-[#FFD587]/20 hover:border-[#FFD587]/50 transition-all duration-300 rounded-lg text-[#F6F1E2] font-['Blinker']">
                          <SelectValue placeholder="Select Club" />
                        </SelectTrigger>
                        <SelectContent className="bg-black/90 border-[#FFD587]/20 text-[#F6F1E2] font-['Blinker'] max-h-[300px] sm:max-h-[250px] overflow-y-auto scrollbar-thin scrollbar-thumb-[#FFD587]/30 scrollbar-track-transparent overscroll-contain">
                          <SelectItem value="All Clubs">All Clubs</SelectItem>
                          {clubs.map((club) => (
                            <SelectItem key={club} value={club}>
                              {club}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Event Cards Grid */}
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === "day" ? (
              <motion.div
                key="day"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 relative z-10"
              >
                {filteredDayEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.5,
                        delay: Math.min(0.1 * index, 0.6),
                      },
                    }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <EventCard
                      event={event}
                      index={index}
                      className={undefined}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="night"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="px-4 relative z-10"
              >
                <NightEvents />
              </motion.div>
            )}
          </AnimatePresence>
          {/* <ChatbotPopup /> */}
        </div>
      </div>
    </div>
  );
}
