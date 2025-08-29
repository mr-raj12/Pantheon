"use client";
import { useParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Eventsday } from "@/components/Events/data";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import gsap from "gsap";
import {
  MapPin,
  Clock,
  Calendar,
  Star,
  Code,
  Cpu,
  Award,
  Terminal,
} from "lucide-react";
import RouteLayout from "@/components/Layout/RouteLayout";
import Lenis from "lenis";
import { ScrollProgress } from "@/components/magicui/scroll-progress";

// Define proper types for the event and user
interface EventType {
  id: number;
  name: string;
  imgURL: string;
  club: string;
  category: string;
  venue: string;
  time: string;
  day: number;
  prize?: string;
  description: string;
  rules?: string[];
  judgement_criteria?: string[];
  contact?: string[];
  theme?: string;
}
export default function EventDetailPage() {
  const lenisRef = useRef<Lenis | null>(null);
  const { id } = useParams();
  const [event, setEvent] = useState<EventType | null>(null);
  const router = useRouter();

  // Refs for animations
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const circuitLineRef = useRef<HTMLDivElement>(null);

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

      // Handle resize events
      const onResize = () => {
        setTimeout(() => {
          lenis.resize();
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

  // Tech-themed animation effects
  useEffect(() => {
    if (!event) return;

    const container = containerRef.current;
    const image = imageRef.current;
    const circuitLine = circuitLineRef.current;

    if (container && image && circuitLine) {
      // Animate circuit line
      gsap.fromTo(
        circuitLine,
        { width: "0%" },
        { width: "100%", duration: 2, ease: "power3.inOut" }
      );

      // Subtle glow animation for the image
      gsap.to(image, {
        boxShadow:
          "0 0 25px rgba(77, 144, 255, 0.7), 0 0 40px rgba(157, 47, 106, 0.3)",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    return () => {
      if (container) gsap.killTweensOf(container);
      if (image) gsap.killTweensOf(image);
      if (circuitLine) gsap.killTweensOf(circuitLine);
    };
  }, [event]);

  useEffect(() => {
    if (id) {
      const parsedId = Array.isArray(id)
        ? parseInt(id[0])
        : parseInt(id as string);
      const foundEvent = Eventsday.find((event) => event.id === parsedId);
      setEvent((foundEvent as EventType) || null);
    }
  }, [id]);

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#101625] via-[#1B1828] to-[#111117] text-[#F6F1E2] p-6 flex justify-center items-center">
        <div className="bg-[#0C111E]/80 backdrop-blur-xl p-8 rounded-lg border border-[#4D90FF]/30 text-center">
          <Terminal className="w-12 h-12 mb-4 mx-auto text-[#4D90FF]" />
          <h2 className="text-xl font-mono text-[#4D90FF]">
            {"// EVENT_NOT_FOUND"}
          </h2>
          <p className="mt-2 text-[#F6F1E2]/70">
            The requested event could not be located
          </p>
          <button
            onClick={() => router.push("/events")}
            className="mt-6 px-6 py-2 bg-[#0C111E] border border-[#4D90FF]/40 text-[#4D90FF] rounded-md hover:bg-[#4D90FF]/10 transition-all duration-300"
          >
            Return to Events
          </button>
        </div>
      </div>
    );
  }

  return (
    <RouteLayout>
      <ScrollProgress /> {/* Scroll progress indicator */}
      <div
        ref={containerRef}
        className="min-h-screen bg-gradient-to-br from-[#101625] via-[#1B1828] to-[#111117] text-[#F6F1E2] p-6 flex justify-center py-20 relative overflow-hidden"
      >
        {/* Tech grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundSize: "30px 30px",
            backgroundImage: `
            linear-gradient(to right, rgba(77, 144, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(77, 144, 255, 0.1) 1px, transparent 1px)
          `,
          }}
        />

        {/* Circuit paths */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-20">
          <div className="absolute top-[15%] right-[5%] w-[200px] h-[1px] bg-gradient-to-r from-transparent via-[#4D90FF] to-transparent"></div>
          <div className="absolute top-[25%] left-[10%] w-[1px] h-[150px] bg-gradient-to-b from-transparent via-[#4D90FF] to-transparent"></div>
          <div className="absolute bottom-[20%] right-[15%] w-[100px] h-[1px] bg-gradient-to-r from-transparent via-[#9D2F6A] to-transparent"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl w-full bg-[#0C111E]/80 backdrop-blur-xl p-8 rounded-2xl border border-[#4D90FF]/20 flex flex-col gap-8 relative"
        >
          {/* Tech frame corners */}
          <div className="absolute top-0 left-0 w-[20px] h-[1px] bg-[#4D90FF]/70"></div>
          <div className="absolute top-0 left-0 h-[20px] w-[1px] bg-[#4D90FF]/70"></div>
          <div className="absolute bottom-0 right-0 w-[20px] h-[1px] bg-[#4D90FF]/70"></div>
          <div className="absolute bottom-0 right-0 h-[20px] w-[1px] bg-[#4D90FF]/70"></div>

          {/* Close Button */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="self-end p-2 cursor-pointer text-[#4D90FF] hover:text-[#4D90FF]/80 transition-colors"
            onClick={() => router.push("/events")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </motion.div>

          {/* Tech-themed header */}
          <div className="mb-4 relative">
            <div className="inline-block">
              <div className="flex items-center justify-start gap-2 mb-1">
                <div className="h-[1px] w-6 bg-gradient-to-r from-transparent to-[#4D90FF]"></div>
                <span className="text-[#4D90FF] text-sm font-mono tracking-wider">
                  EVENT_DETAILS
                </span>
              </div>
            </div>

            <div
              ref={circuitLineRef}
              className="h-[1px] bg-gradient-to-r from-[#4D90FF] via-[#9D2F6A] to-[#4D90FF]/20 w-full mb-6 mt-1"
            ></div>
          </div>

          {/* Upper Side */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Left: Image */}
            <motion.div
              ref={imageRef}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative w-80 h-96 rounded-xl overflow-hidden border border-[#4D90FF]/20 group bg-[#080D16]"
            >
              <Image
                src={event.imgURL}
                alt={event.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101625] via-transparent opacity-60" />

              {/* Tech frame */}
              <div className="absolute top-0 left-0 w-[15px] h-[1px] bg-[#4D90FF]/70"></div>
              <div className="absolute top-0 left-0 h-[15px] w-[1px] bg-[#4D90FF]/70"></div>
              <div className="absolute bottom-0 right-0 w-[15px] h-[1px] bg-[#4D90FF]/70"></div>
              <div className="absolute bottom-0 right-0 h-[15px] w-[1px] bg-[#4D90FF]/70"></div>
            </motion.div>

            {/* Right: Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 space-y-6"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-[1px] w-12 bg-gradient-to-r from-[#4D90FF] to-transparent"></div>
                  <span className="text-[#4D90FF]/70 text-xs font-mono">
                    #{event.id}
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#4D90FF] to-[#9D2F6A]">
                  {event.name}
                </h1>
              </div>

              <div className="grid gap-4 text-[#F6F1E2]/70">
                <div className="flex items-center gap-3 bg-[#080D16]/80 p-3 rounded-lg backdrop-blur-sm border border-[#4D90FF]/10">
                  <Calendar className="w-5 h-5 text-[#4D90FF]" />
                  <span className="font-mono">
                    Club: <span className="text-[#F6F1E2]">{event.club}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-[#080D16]/80 p-3 rounded-lg backdrop-blur-sm border border-[#4D90FF]/10">
                  <Star className="w-5 h-5 text-[#4D90FF]" />
                  <span className="font-mono">
                    Category:{" "}
                    <span className="text-[#F6F1E2]">{event.category}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-[#080D16]/80 p-3 rounded-lg backdrop-blur-sm border border-[#4D90FF]/10">
                  <MapPin className="w-5 h-5 text-[#4D90FF]" />
                  <span className="font-mono">
                    Venue: <span className="text-[#F6F1E2]">{event.venue}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-[#080D16]/80 p-3 rounded-lg backdrop-blur-sm border border-[#4D90FF]/10">
                  <Clock className="w-5 h-5 text-[#4D90FF]" />
                  <span className="font-mono">
                    Time: <span className="text-[#F6F1E2]">{event.time}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-[#080D16]/80 p-3 rounded-lg backdrop-blur-sm border border-[#4D90FF]/10">
                  <Cpu className="w-5 h-5 text-[#4D90FF]" />
                  <span className="font-mono">
                    Day: <span className="text-[#F6F1E2]">{event.day}</span>
                  </span>
                </div>
              </div>

              {/* Register Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-6 py-4 bg-gradient-to-r from-[#4D90FF] to-[#9D2F6A] text-[#F6F1E2] font-mono tracking-wide rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#4D90FF]/20 border border-[#4D90FF]/20 mt-4"
                onClick={() => {
                  // Handle registration logic here
                }}
              >
                {"// REGISTER_NOW"}
              </motion.button>
            </motion.div>
          </div>

          {/* Bottom Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            {/* Prize */}
            {event.prize && (
              <div className="p-6 rounded-xl bg-gradient-to-br from-[#4D90FF]/5 to-transparent border border-[#4D90FF]/20 relative">
                <div className="absolute top-0 left-0 w-[15px] h-[1px] bg-[#4D90FF]/70"></div>
                <div className="absolute top-0 left-0 h-[15px] w-[1px] bg-[#4D90FF]/70"></div>

                <div className="flex items-center gap-2 mb-3">
                  <Award className="w-5 h-5 text-[#4D90FF]" />
                  <h3 className="text-2xl font-mono text-[#4D90FF]">
                    Prize Pool
                  </h3>
                </div>
                <p className="text-xl text-[#F6F1E2]/70 ml-7">{event.prize}</p>
              </div>
            )}

            {/* Description */}
            <div className="p-6 rounded-xl bg-[#080D16]/80 backdrop-blur-sm border border-[#4D90FF]/10 relative">
              <div className="absolute top-0 left-0 w-[15px] h-[1px] bg-[#4D90FF]/70"></div>
              <div className="absolute top-0 left-0 h-[15px] w-[1px] bg-[#4D90FF]/70"></div>

              <div className="flex items-center gap-2 mb-4">
                <Code className="w-5 h-5 text-[#4D90FF]" />
                <h3 className="text-2xl font-mono text-[#4D90FF]">
                  About the Event
                </h3>
              </div>
              <div className="relative">
                <div className="absolute left-0 top-0 w-[2px] h-full bg-gradient-to-b from-[#4D90FF]/50 via-[#9D2F6A]/30 to-transparent"></div>
                <p className="text-lg text-[#F6F1E2]/90 whitespace-pre-line leading-relaxed ml-7">
                  {event.description}
                </p>
              </div>
            </div>

            {/* Rules */}
            {event.rules && event.rules.length > 0 && (
              <div className="p-6 rounded-xl bg-[#080D16]/80 backdrop-blur-sm border border-[#4D90FF]/10 relative">
                <div className="absolute top-0 left-0 w-[15px] h-[1px] bg-[#4D90FF]/70"></div>
                <div className="absolute top-0 left-0 h-[15px] w-[1px] bg-[#4D90FF]/70"></div>

                <div className="flex items-center gap-2 mb-4">
                  <Terminal className="w-5 h-5 text-[#4D90FF]" />
                  <h3 className="text-2xl font-mono text-[#4D90FF]">
                    {"// RULES_AND_REGULATIONS"}
                  </h3>
                </div>

                <ul className="list-none space-y-4 ml-2">
                  {event.rules.map((rule: string, index: number) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-4 text-lg text-[#F6F1E2]/90"
                    >
                      <span className="text-[#4D90FF] font-mono w-6 text-right">
                        {(index + 1).toString().padStart(2, "0")}.
                      </span>
                      <span>{rule}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {/* Judgement Criteria */}
            {event.judgement_criteria &&
              event.judgement_criteria.length > 0 && (
                <div className="p-6 rounded-xl bg-[#080D16]/80 backdrop-blur-sm border border-[#4D90FF]/10 relative">
                  <div className="absolute top-0 left-0 w-[15px] h-[1px] bg-[#4D90FF]/70"></div>
                  <div className="absolute top-0 left-0 h-[15px] w-[1px] bg-[#4D90FF]/70"></div>

                  <div className="flex items-center gap-2 mb-4">
                    <Award className="w-5 h-5 text-[#4D90FF]" />
                    <h3 className="text-2xl font-mono text-[#4D90FF]">
                      {"// JUDGEMENT_CRITERIA"}
                    </h3>
                  </div>

                  <ul className="list-none space-y-4 ml-2">
                    {event.judgement_criteria.map(
                      (criteria: string, index: number) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start gap-4 text-lg text-[#F6F1E2]/90"
                        >
                          <span className="text-[#4D90FF] font-mono w-6 text-right">
                            {(index + 1).toString().padStart(2, "0")}.
                          </span>
                          <span>{criteria}</span>
                        </motion.li>
                      )
                    )}
                  </ul>
                </div>
              )}

            {/* Contact Information */}
            {event.contact && event.contact.length > 0 && (
              <div className="p-6 rounded-xl bg-[#080D16]/80 backdrop-blur-sm border border-[#4D90FF]/10 relative">
                <div className="absolute top-0 left-0 w-[15px] h-[1px] bg-[#4D90FF]/70"></div>
                <div className="absolute top-0 left-0 h-[15px] w-[1px] bg-[#4D90FF]/70"></div>

                <div className="flex items-center gap-2 mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-[#4D90FF]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <h3 className="text-2xl font-mono text-[#4D90FF]">
                    {"// CONTACT_INFO"}
                  </h3>
                </div>

                <ul className="space-y-3 ml-7">
                  {event.contact.map((contact: string, index: number) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-lg text-[#F6F1E2]/90 font-mono"
                    >
                      {contact}
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech grid decoration */}
            <div
              className="absolute bottom-6 right-6 w-1/4 h-24 opacity-10 pointer-events-none"
              style={{
                backgroundSize: "20px 20px",
                backgroundImage: `
                linear-gradient(to right, rgba(77, 144, 255, 0.3) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(77, 144, 255, 0.3) 1px, transparent 1px)
              `,
              }}
            ></div>
          </motion.div>
        </motion.div>
      </div>
    </RouteLayout>
  );
}
