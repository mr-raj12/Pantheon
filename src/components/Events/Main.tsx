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
    <>
      {/* Tech-themed background inspired by PantheonHomepage */}
      <div className="min-h-screen fixed inset-0 -z-20 bg-gradient-to-br from-[#101625] via-[#1B1828] to-[#111117]" />
      <div
        ref={containerRef}
        className="min-h-screen text-[#F6F1E2] relative z-10 overflow-x-hidden"
      >
        <div className="relative min-h-screen py-24 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
          <ScrollProgress />

          {/* Tech grid overlay */}
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.07] pointer-events-none z-0" />
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none z-0"
            style={{
              backgroundSize: "40px 40px",
              backgroundImage: `
                linear-gradient(to right, rgba(77, 144, 255, 0.1) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(77, 144, 255, 0.1) 1px, transparent 1px)
              `,
            }}
          />

          {/* Circuit paths - with scroll animation classes */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-20">
            <div className="circuit-path absolute top-[20%] right-[5%] w-[300px] h-[2px] bg-gradient-to-r from-transparent via-[#4D90FF] to-transparent"></div>
            <div className="circuit-path absolute top-[40%] left-[10%] w-[2px] h-[200px] bg-gradient-to-b from-transparent via-[#4D90FF] to-transparent"></div>
            <div className="circuit-path absolute bottom-[30%] right-[15%] w-[150px] h-[2px] bg-gradient-to-r from-transparent via-[#9D2F6A] to-transparent"></div>
            <div className="circuit-path absolute top-[60%] left-[20%] w-[100px] h-[2px] bg-gradient-to-r from-[#9D2F6A] to-transparent"></div>
            <div className="circuit-path absolute bottom-[10%] left-[30%] w-[200px] h-[2px] bg-gradient-to-r from-[#4D90FF] to-transparent"></div>
            <div className="circuit-path absolute top-[80%] right-[25%] w-[2px] h-[150px] bg-gradient-to-b from-transparent via-[#9D2F6A] to-transparent"></div>
          </div>

          {/* Enhanced tech-themed gradient blob */}
          <div
            ref={gradientRef}
            className="w-[500px] absolute h-[500px] md:w-[850px] md:h-[850px] left-1/2 -translate-x-1/2"
            style={{
              borderRadius: "60% 40% 50% 50% / 40% 50% 60% 50%",
              background: `
                radial-gradient(circle at 30% 30%, var(--c1, #4D90FF), var(--c2, #9D2F6A), var(--c3, #101625)),
                linear-gradient(135deg, rgba(77, 144, 255, 0.1) 25%, transparent 25%),
                linear-gradient(225deg, rgba(77, 144, 255, 0.1) 25%, transparent 25%),
                linear-gradient(45deg, rgba(77, 144, 255, 0.1) 25%, transparent 25%),
                linear-gradient(315deg, rgba(77, 144, 255, 0.1) 25%, transparent 25%)
              `,
              backgroundSize:
                "100% 100%, 50px 50px, 50px 50px, 50px 50px, 50px 50px",
              filter: "blur(70px) saturate(1.5)",
              boxShadow:
                "0 0 100px rgba(77, 144, 255, 0.4), 0 0 150px rgba(157, 47, 106, 0.3)",
            }}
          />

          {/* Tech-themed Header */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-4 mb-10 relative z-10"
          >
            <div className="inline-block mb-2">
              <div className="flex items-center justify-center gap-2 mb-1">
                <div className="h-[2px] w-8 bg-gradient-to-r from-transparent to-[#4D90FF]"></div>
                <span className="text-[#4D90FF] text-sm font-mono tracking-wider">
                  PANTHEON 2K25
                </span>
                <div className="h-[2px] w-8 bg-gradient-to-l from-transparent to-[#4D90FF]"></div>
              </div>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-2 sm:mb-6 relative">
              <span className="relative mx-2 bg-gradient-to-br from-[#4D90FF] via-[#ff6b9d] to-[#9D2F6A] bg-clip-text text-transparent drop-shadow-xl">
                {"<EVENTS />"}
                <span className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] w-full bg-[#4D90FF]/30"></span>
              </span>
            </h1>

            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#4D90FF]/50"></div>
              <p className="text-[#4D90FF]/80 text-lg font-light tracking-wide">
                <span className="font-mono text-sm tracking-wider">{"<"}</span>{" "}
                Explore cutting-edge competitions & showcases{" "}
                <span className="font-mono text-sm tracking-wider">{">"}</span>
              </p>
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#4D90FF]/50"></div>
            </div>
          </motion.div>

          {/* Tech-inspired Tab Navigation */}
          <div className="flex justify-center mb-10">
            <motion.div
              className="bg-[#101625]/80 backdrop-blur-xl rounded-xl border border-[#4D90FF]/20 shadow-lg flex relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                boxShadow:
                  "0 8px 32px -8px rgba(77, 144, 255, 0.2), 0 0 0 1px rgba(77, 144, 255, 0.05) inset",
              }}
            >
              {/* Tech circuit decorative elements */}
              <div className="absolute top-0 left-1/4 h-[1px] w-1/2 bg-gradient-to-r from-transparent via-[#4D90FF]/30 to-transparent"></div>
              <div className="absolute bottom-0 left-1/4 h-[1px] w-1/2 bg-gradient-to-r from-transparent via-[#4D90FF]/30 to-transparent"></div>

              {["day", "night"].map((tab) => (
                <motion.div
                  key={tab}
                  layout
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="relative w-full"
                >
                  <Button
                    variant={activeTab === tab ? "default" : "ghost"}
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-xl cursor-pointer text-base font-medium md:px-8 py-3 ease-in-out transition-all duration-400 ${
                      activeTab === tab
                        ? "text-[#ffffff] font-mono tracking-wide"
                        : "text-[#4D90FF]/70 hover:text-[#4D90FF] font-mono tracking-wide"
                    }`}
                  >
                    {tab === "day" ? "[ DAY_EVENTS ]" : "[ NIGHT_EVENTS ]"}
                    {activeTab === tab && (
                      <motion.div
                        layoutId="day&night-Event-tab"
                        className="absolute cursor-pointer -z-10 inset-0 rounded-xl bg-gradient-to-r from-[#4D90FF] to-[#9D2F6A] shadow-md"
                        style={{
                          boxShadow: "0 0 20px rgba(77, 144, 255, 0.6)",
                        }}
                        initial={{ opacity: 0, filter: "blur(16px)" }}
                        animate={{ opacity: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, filter: "blur(16px)" }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                          duration: 0.5,
                        }}
                      />
                    )}
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Filters for Day Events */}
          <AnimatePresence mode="wait">
            {activeTab === "day" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mb-12"
              >
                <div className="flex flex-wrap justify-center items-center gap-6">
                  {/* Tech-themed Day Selector */}
                  <div className="bg-[#101625]/80 justify-center backdrop-blur-xl p-3 rounded-2xl border border-[#4D90FF]/20 flex flex-wrap items-center gap-4 shadow-lg relative overflow-hidden">
                    {/* Circuit decorative elements */}
                    <div className="absolute top-0 left-0 h-full w-[1px] bg-gradient-to-b from-transparent via-[#4D90FF]/20 to-transparent"></div>
                    <div className="absolute top-0 right-0 h-full w-[1px] bg-gradient-to-b from-transparent via-[#4D90FF]/20 to-transparent"></div>
                    <div className="absolute top-[20%] left-0 h-[1px] w-[20px] bg-[#4D90FF]/30"></div>
                    <div className="absolute bottom-[20%] right-0 h-[1px] w-[20px] bg-[#4D90FF]/30"></div>

                    {/* Day Selection Tabs */}
                    <div className="flex  bg-[#0C111E]/80 rounded-xl p-1 gap-1">
                      {[1, 2, 3].map((day) => (
                        <Button
                          key={day}
                          variant={selectedDay === day ? "default" : "ghost"}
                          onClick={() => setSelectedDay(day)}
                          className={`rounded-lg cursor-pointer relative px-4 py-2 transition-all duration-300 ${
                            selectedDay === day
                              ? "text-[#f76699] font-mono"
                              : "text-[#4D90FF]/70 hover:text-[#4D90FF] font-mono"
                          }`}
                        >
                          <Calendar className="w-4 h-4 mr-1" />
                          DAY_{day}
                          {selectedDay === day && (
                            <motion.div
                              layoutId="day-tab"
                              className="absolute cursor-pointer -z-10 inset-0 rounded-lg bg-gradient-to-r from-[#4D90FF] to-[#9D2F6A]"
                              style={{
                                boxShadow: "0 0 15px rgba(77, 144, 255, 0.5)",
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

                    {/* Tech-themed Category Selector */}
                    <Select
                      value={selectedCategory}
                      onValueChange={setSelectedCategory}
                    >
                      <SelectTrigger
                        className="w-44 bg-[#0C111E]/80 backdrop-blur-xl border-[#4D90FF]/20 hover:border-[#4D90FF]/50 transition-all duration-300 rounded-lg px-4 py-2 text-[#4D90FF] font-mono text-sm"
                        style={{
                          boxShadow: "0 4px 12px -4px rgba(77, 144, 255, 0.2)",
                        }}
                      >
                        <SelectValue placeholder="SELECT_CATEGORY" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#0C111E] border border-[#4D90FF]/20 font-mono">
                        <SelectItem value="All Categories">
                          ALL_CATEGORIES
                        </SelectItem>
                        <SelectItem value="Flagship">FLAGSHIP</SelectItem>
                        <SelectItem value="Formal">FORMAL</SelectItem>
                        <SelectItem value="Informal">INFORMAL</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Tech-themed Club Selector */}
                    <Select
                      value={selectedClub}
                      onValueChange={setSelectedClub}
                    >
                      <SelectTrigger
                        className="w-44 bg-[#0C111E]/80 backdrop-blur-xl border-[#4D90FF]/20 hover:border-[#4D90FF]/50 transition-all duration-300 rounded-lg px-4 py-2 text-[#4D90FF] font-mono text-sm"
                        style={{
                          boxShadow: "0 4px 12px -4px rgba(77, 144, 255, 0.2)",
                        }}
                      >
                        <SelectValue placeholder="SELECT_CLUB" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#0C111E] border border-[#4D90FF]/20 font-mono">
                        <SelectItem value="All Clubs">ALL_CLUBS</SelectItem>
                        {clubs.map((club) => (
                          <SelectItem key={club} value={club}>
                            {club.toUpperCase()}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tech-themed Event Cards Grid with Optimized Animations */}
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === "day" ? (
              <motion.div
                key="day"
                layout
                layoutId="events-content"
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
                        delay: Math.min(0.1 * index, 0.6), // Cap maximum delay at 0.6s
                      },
                    }}
                    exit={{ opacity: 0, y: -10 }}
                    // Using transform instead of filter for better performance
                    style={{ willChange: "transform, opacity" }}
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
                initial={{ opacity: 0, filter: "blur(10px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(10px)" }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="px-4 relative z-10"
                style={{ willChange: "opacity, filter" }}
              >
                <NightEvents />
              </motion.div>
            )}
          </AnimatePresence>
          {/* <ChatbotPopup /> */}
        </div>
      </div>
    </>
  );
}
