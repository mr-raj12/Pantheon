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

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState("day");
  const gradientRef = useRef(null);
  const [selectedDay, setSelectedDay] = useState<number>(() => {
    if (typeof window !== "undefined") {
      return Number(localStorage.getItem("selectedDay")) || 1;
    }
    return 1; // Fallback for SSR
  });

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

  useEffect(() => {
    const blobRef = gradientRef.current;

    // Initial zoom-in
    gsap.fromTo(
      blobRef,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 2.5, ease: "power3.out" }
    );

    gsap.to(blobRef, {
      borderRadius: "40% 60% 65% 35% / 40% 35% 65% 60%",
      duration: 6,
      ease: "sine.inOut",
    });

    gsap.to(blobRef, {
      opacity: 0.5,
      filter: "blur(80px) saturate(1.2)",
      "--c1": "#ff6b9d", // highlight pink
      "--c2": "#6a2f5f", // deep purple
      "--c3": "#19172c", // dark background merge
      duration: 8,
      ease: "sine.inOut",
    });
  }, []);

  //  Memoized Filtering
  const filteredDayEvents = useMemo(() => {
    return dayEvents.filter(
      (event) =>
        event.day === selectedDay &&
        (selectedCategory === "All Categories" ||
          event.category === selectedCategory) &&
        (selectedClub === "All Clubs" || event.club === selectedClub)
    );
  }, [dayEvents, selectedDay, selectedCategory, selectedClub]);

  return (
    <>
      {/* PantheonHomepage-inspired background */}
      <div className="min-h-screen fixed inset-0 -z-20 bg-gradient-to-br from-[#1c1829] via-[#1b1828]  to-[#111117]" />
      <div
        className="min-h-screen text-[#F6F1E2] relative z-10 overflow-x-hidden"
        style={{ background: "none" }}
      >
        <div className="relative min-h-screen py-24 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
          <ScrollProgress />
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.07] pointer-events-none z-0" />

          {/* NOTE: Add here radial gradient blob... */}

          <div
            ref={gradientRef}
            className="w-[500px] absolute h-[500px] md:w-[850px] md:h-[850px] left-1/2 -translate-x-1/2"
            style={{
              borderRadius: "50%",
              background: `radial-gradient(circle at 30% 30%, var(--c1, #ff9a9e), var(--c2, #7928ca), var(--c3, #1b1828))`,
              filter: "blur(60px) saturate(1.1)",
              boxShadow: "0 0 100px rgba(157,47,106,0.4)",
            }}
          />

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-4 mb-6 relative z-10"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-2 sm:mb-8">
              <span className="bg-gradient-to-br from-[#ffd685] via-[#ff6b9d] to-[#9d2f6a] bg-clip-text text-transparent drop-shadow-xl">
                Pantheon{" "}
                <span className="underline underline-offset-8 decoration-4 decoration-[#ff6b9d]">
                  Events
                </span>
              </span>
            </h1>
            <p className="text-[#ffd685]/80 text-lg">
              Discover amazing events and performances
            </p>
          </motion.div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <motion.div
              className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 shadow-lg flex"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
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
                    className={`rounded-xl cursor-pointer text-base font-medium px-8 py-3 ease-in-out transition-all duration-400 ${
                      activeTab === tab
                        ? "text-[#19172c]"
                        : "text-[#ffd685]/70 hover:text-[#ffd685]"
                    }`}
                  >
                    {tab === "day" ? "Day Events" : "Night Events"}
                    {activeTab === tab && (
                      <motion.div
                        layoutId="day&night-Event-tab"
                        className="absolute cursor-pointer -z-10 inset-0 rounded-xl bg-gradient-to-r from-[#ffd685] to-[#ff6b9d] text-[#19172c] shadow-md"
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
                  {/* Day Selector */}
                  <div className="bg-white/5 backdrop-blur-xl p-2 rounded-2xl border border-white/10 flex flex-wrap items-center gap-4 shadow-lg">
                    {/* Day Selection Tabs */}
                    <div className="flex bg-white/5 rounded-xl p-1 gap-1">
                      {[1, 2, 3].map((day) => (
                        <Button
                          key={day}
                          variant={selectedDay === day ? "default" : "ghost"}
                          onClick={() => setSelectedDay(day)}
                          className={`rounded-lg cursor-pointer relative px-4 py-2 transition-all duration-300 ${
                            selectedDay === day
                              ? "text-[#19172c]"
                              : "text-[#ffd685]/70 hover:text-[#ffd685]"
                          }`}
                        >
                          <Calendar className="w-4 h-4 mr-1" />
                          Day {day}
                          {selectedDay === day && (
                            <motion.div
                              layoutId="day-tab"
                              className="absolute cursor-pointer -z-10 inset-0 rounded-lg bg-gradient-to-r from-[#ffd685] to-[#ff6b9d] text-[#19172c] shadow-md"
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
                    <Select
                      value={selectedCategory}
                      onValueChange={setSelectedCategory}
                    >
                      <SelectTrigger className="w-44 bg-white/5 backdrop-blur-xl border-white/10 hover:border-[#ff6b9d]/30 transition-all duration-300 rounded-lg px-4 py-2 text-[#ff6b9d]">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#19172c] border border-white/10">
                        <SelectItem value="All Categories">
                          All Categories
                        </SelectItem>
                        <SelectItem value="Flagship">Flagship</SelectItem>
                        <SelectItem value="Formal">Formal</SelectItem>
                        <SelectItem value="Informal">Informal</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Club Selector */}
                    <Select
                      value={selectedClub}
                      onValueChange={setSelectedClub}
                    >
                      <SelectTrigger className="w-44 bg-white/5 backdrop-blur-xl border-white/10 hover:border-[#ffd685]/30 transition-all duration-300 rounded-lg px-4 py-2 text-[#ffd685]">
                        <SelectValue placeholder="Club" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#19172c] border border-white/10">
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
              </motion.div>
            )}
          </AnimatePresence>

          {/* Event Cards */}
          <AnimatePresence mode="sync">
            {activeTab === "day" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 relative z-10"
              >
                {filteredDayEvents.map((event, index) => (
                  <EventCard
                    className=""
                    key={event.id}
                    event={event}
                    index={index}
                  />
                ))}
              </motion.div>
            )}

            {/* Night Events */}
          </AnimatePresence>
          {activeTab === "night" && <NightEvents />}
          {/* <ChatbotPopup /> */}
        </div>
      </div>
    </>
  );
}
