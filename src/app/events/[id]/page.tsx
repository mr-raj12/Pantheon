"use client";
import { redirect, useParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Eventsday } from "@/components/Events/data";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useSession } from "next-auth/react";
import {
  MapPin,
  Clock,
  Calendar,
  Star,
  Code,
  Cpu,
  Award,
  Terminal,
  CheckCircle,
} from "lucide-react";
import RouteLayout from "@/components/Layout/RouteLayout";
import Lenis from "lenis";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import EventRegistrationModal from "@/components/Events/EventRegistrationModal";
import { checkRegistrationStatus } from "@/services/eventServices/registerEventService";
import { byUserTeam } from "@/services/teamServices/byUserService";

// EVENT TYPE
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
  min?: number;
  max?: number;
}

export default function EventDetailPage() {
  const lenisRef = useRef<Lenis | null>(null);
  const { id } = useParams();
  const [event, setEvent] = useState<EventType | null>(null);
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [checkingRegistration, setCheckingRegistration] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();

  // Refs for animations
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const circuitLineRef = useRef<HTMLDivElement>(null);

  // Lenis for smooth scrolling
  useEffect(() => {
    if (typeof window !== "undefined") {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        wheelMultiplier: 1,
        touchMultiplier: 2,
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      const onResize = () => {
        setTimeout(() => {
          lenis.resize();
        }, 150);
      };
      window.addEventListener("resize", onResize);
      return () => {
        gsap.ticker.remove((time) => {
          lenis.raf(time * 1000);
        });
        window.removeEventListener("resize", onResize);
        lenis.destroy();
      };
    }
  }, []);

  // Circuit/Glow Animations
  useEffect(() => {
    if (!event) return;
    const container = containerRef.current;
    const image = imageRef.current;
    const circuitLine = circuitLineRef.current;
    if (container && image && circuitLine) {
      gsap.fromTo(
        circuitLine,
        { width: "0%" },
        { width: "100%", duration: 2, ease: "power3.inOut" }
      );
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

  // Set Event from id
  useEffect(() => {
    if (id) {
      const parsedId = Array.isArray(id)
        ? parseInt(id)
        : parseInt(id as string);
      const foundEvent = Eventsday.find((event) => event.id === parsedId);
      setEvent((foundEvent as EventType) || null);
    }
  }, [id]);

  // Check registration status when event and session are available
  useEffect(() => {
    const checkIfRegistered = async () => {
      if (!event || !session?.user?.id) {
        setIsRegistered(false);
        return;
      }
      
      setCheckingRegistration(true);
      try {
        const teamResponse = await byUserTeam({ userId: session.user.id });
        if (teamResponse.team) {
          const status = await checkRegistrationStatus(
            event.id.toString(),
            teamResponse.team.teamCode
          );
          setIsRegistered(status.registered);
        } else {
          setIsRegistered(false);
        }
      } catch (err) {
        setIsRegistered(false);
      } finally {
        setCheckingRegistration(false);
      }
    };

    checkIfRegistered();
  }, [event, session?.user?.id]);

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#101625] via-[#1B1828] to-[#111117] text-[#F6F1E2] p-6 flex justify-center items-center">
        <div className="bg-[#0C111E]/80 backdrop-blur-xl p-8 rounded-lg border border-[#4D90FF]/30 text-center">
          <Terminal className="w-12 h-12 mb-4 mx-auto text-[#4D90FF]" />
          <h2 className="text-xl font-mono text-[#4D90FF]">// EVENT_NOT_FOUND</h2>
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

  // Main Detail UI
  return (
    <RouteLayout>
      <ScrollProgress />
      <div
        ref={containerRef}
        className="min-h-screen relative overflow-hidden text-[#F6F1E2] p-6 flex justify-center py-20"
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
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(rgba(255,213,133,0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,213,133,0.4) 1px, transparent 1px),
              linear-gradient(rgba(145,42,105,0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(145,42,105,0.2) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px, 60px 60px, 120px 120px, 120px 120px'
          }} />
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl w-full relative backdrop-blur-xl bg-black/30 border border-[#FFD587]/20 rounded-2xl overflow-hidden shadow-2xl"
          style={{
            boxShadow: `
              0 0 60px rgba(255,213,133,0.1),
              0 0 120px rgba(145,42,105,0.05),
              inset 0 1px 0 rgba(255,213,133,0.1)
            `,
          }}
        >
          {/* Corner Decorations */}
          <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#FFD587]/60" />
          <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-[#9D2F6A]/60" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-[#FFD587]/60" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#9D2F6A]/60" />

          <div className="p-8 flex flex-col gap-8">
            {/* Close Button */}
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="self-end p-2 cursor-pointer text-[#FFD587] hover:text-[#FFD587]/80 transition-colors"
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

            {/* Header */}
            <div className="mb-4 relative">
              <div className="inline-block">
                <div className="flex items-center justify-start gap-2 mb-1">
                  <div className="h-[1px] w-6 bg-gradient-to-r from-transparent to-[#FFD587]"></div>
                  <span className="text-[#FFD587] text-sm font-['Blinker'] tracking-wider">
                    EVENT DETAILS
                  </span>
                </div>
              </div>

              <div
                ref={circuitLineRef}
                className="h-[1px] bg-gradient-to-r from-[#FFD587] via-[#FF4D52] to-[#9D2F6A]/50 w-full mb-6 mt-1"
              ></div>
            </div>

            {/* Upper Side */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              {/* Left: Image */}
              <motion.div
                ref={imageRef}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative w-96 h-96 rounded-xl overflow-hidden border border-[#FFD587]/20 group bg-black/40"
              >
                <Image
                  src={event.imgURL}
                  alt={event.name}
                  width={400}
                  height={400}
                  className="object-contain transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent opacity-60" />

                {/* Corner decorations for image */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-[#FFD587]/60" />
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-[#9D2F6A]/60" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-[#FFD587]/60" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-[#9D2F6A]/60" />
              </motion.div>

              {/* Right: Content */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 space-y-6"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-[1px] w-12 bg-gradient-to-r from-[#FFD587] to-transparent"></div>
                  </div>
                  <h1 
                    className="text-3xl md:text-4xl font-['pricedown'] text-transparent bg-clip-text tracking-wider"
                    style={{
                      background: 'linear-gradient(135deg, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text'
                    }}
                  >
                    {event.name}
                  </h1>
                </div>

                <div className="grid gap-4 text-[#F6F1E2]/70">
                  <div className="flex items-center gap-3 bg-black/40 p-3 rounded-lg backdrop-blur-sm border border-[#FFD587]/10">
                    <Calendar className="w-5 h-5 text-[#FFD587]" />
                    <span className="font-['Blinker']">
                      Club: <span className="text-[#F6F1E2]">{event.club}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-black/40 p-3 rounded-lg backdrop-blur-sm border border-[#FFD587]/10">
                    <Star className="w-5 h-5 text-[#FFD587]" />
                    <span className="font-['Blinker']">
                      Category:{" "}
                      <span className="text-[#F6F1E2]">{event.category}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-black/40 p-3 rounded-lg backdrop-blur-sm border border-[#FFD587]/10">
                    <MapPin className="w-5 h-5 text-[#FFD587]" />
                    <span className="font-['Blinker']">
                      Venue: <span className="text-[#F6F1E2]">{event.venue}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-black/40 p-3 rounded-lg backdrop-blur-sm border border-[#FFD587]/10">
                    <Clock className="w-5 h-5 text-[#FFD587]" />
                    <span className="font-['Blinker']">
                      Time: <span className="text-[#F6F1E2]">{event.time}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-black/40 p-3 rounded-lg backdrop-blur-sm border border-[#FFD587]/10">
                    <Cpu className="w-5 h-5 text-[#FFD587]" />
                    <span className="font-['Blinker']">
                      Day: <span className="text-[#F6F1E2]">{event.day}</span>
                    </span>
                  </div>
                </div>

                {/* Register Button */}
                <motion.button
                  whileHover={{ scale: isRegistered ? 1 : 1.02 }}
                  whileTap={{ scale: isRegistered ? 1 : 0.98 }}
                  className={`w-full px-6 py-4 font-['Blinker'] tracking-wide rounded-lg transition-all duration-300 border mt-4 text-[#F6F1E2] flex items-center justify-center gap-2 ${
                    isRegistered 
                      ? 'bg-green-600/80 border-green-400/30 cursor-default' 
                      : 'hover:shadow-lg hover:shadow-[#FFD587]/20 border-[#FFD587]/20 cursor-pointer'
                  }`}
                  style={{
                    background: isRegistered 
                      ? 'linear-gradient(135deg, #10B981 0%, #059669 50%, #047857 100%)'
                      : 'linear-gradient(135deg, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                  }}
                  onClick={() => {
                    if (!isRegistered) {
                      setShowRegistrationModal(true);
                      if (event.id === 27 || event.id === 4) {
                        redirect("https://www.leoclubbitmesra.in/events");
                      }
                    }
                  }}
                  disabled={checkingRegistration}
                >
                  {checkingRegistration ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      CHECKING...
                    </>
                  ) : isRegistered ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      ALREADY REGISTERED
                    </>
                  ) : (
                    'REGISTER NOW'
                  )}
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
                <div className="p-6 rounded-xl bg-black/40 backdrop-blur-sm border border-[#FFD587]/20 relative">
                  <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-[#FFD587]/60" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-[#9D2F6A]/60" />

                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-5 h-5 text-[#FFD587]" />
                    <h3 className="text-2xl font-['Blinker'] text-[#FFD587]">
                      Prize Pool
                    </h3>
                  </div>
                  <p className="text-xl text-[#F6F1E2]/70 font-['Blinker'] ml-7">{event.prize}</p>
                </div>
              )}

              {/* Description */}
              <div className="p-6 rounded-xl bg-black/40 backdrop-blur-sm border border-[#FFD587]/10 relative">
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-[#FFD587]/60" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-[#9D2F6A]/60" />

                <div className="flex items-center gap-2 mb-4">
                  <Code className="w-5 h-5 text-[#FFD587]" />
                  <h3 className="text-2xl font-['Blinker'] text-[#FFD587]">
                    About the Event
                  </h3>
                </div>
                <div className="relative">
                  <div className="absolute left-0 top-0 w-[2px] h-full bg-gradient-to-b from-[#FFD587]/50 via-[#FF4D52]/30 to-[#9D2F6A]/30"></div>
                  <p className="text-lg text-[#F6F1E2]/90 font-['Blinker'] whitespace-pre-line leading-relaxed ml-7">
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Rules */}
              {event.rules && event.rules.length > 0 && (
                <div className="p-6 rounded-xl bg-black/40 backdrop-blur-sm border border-[#FFD587]/10 relative">
                  <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-[#FFD587]/60" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-[#9D2F6A]/60" />

                  <div className="flex items-center gap-2 mb-4">
                    <Terminal className="w-5 h-5 text-[#FFD587]" />
                    <h3 className="text-2xl font-['Blinker'] text-[#FFD587]">
                      Rules and Regulations
                    </h3>
                  </div>

                  <ul className="list-none space-y-4 ml-2">
                    {event.rules.map((rule: string, index: number) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-4 text-lg text-[#F6F1E2]/90 font-['Blinker']"
                      >
                        <span className="text-[#FFD587] font-['Blinker'] w-6 text-right">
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
                  <div className="p-6 rounded-xl bg-black/40 backdrop-blur-sm border border-[#FFD587]/10 relative">
                    <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-[#FFD587]/60" />
                    <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-[#9D2F6A]/60" />

                    <div className="flex items-center gap-2 mb-4">
                      <Award className="w-5 h-5 text-[#FFD587]" />
                      <h3 className="text-2xl font-['Blinker'] text-[#FFD587]">
                        Judgement Criteria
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
                            className="flex items-start gap-4 text-lg text-[#F6F1E2]/90 font-['Blinker']"
                          >
                            <span className="text-[#FFD587] font-['Blinker'] w-6 text-right">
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
                <div className="p-6 rounded-xl bg-black/40 backdrop-blur-sm border border-[#FFD587]/10 relative">
                  <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-[#FFD587]/60" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-[#9D2F6A]/60" />

                  <div className="flex items-center gap-2 mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 text-[#FFD587]"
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
                    <h3 className="text-2xl font-['Blinker'] text-[#FFD587]">
                      Contact Information
                    </h3>
                  </div>

                  <ul className="space-y-3 ml-7">
                    {event.contact.map((contact: string, index: number) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="text-lg text-[#F6F1E2]/90 font-['Blinker']"
                      >
                        {contact}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* Registration Modal (Responsive) */}
        <EventRegistrationModal
          isOpen={showRegistrationModal}
          onClose={() => setShowRegistrationModal(false)}
          onRegistrationSuccess={() => setIsRegistered(true)}
          event={{
            id: event.id,
            name: event.name,
            min: event.min,
            max: event.max
          }}
        />
      </div>

      {/* Registration Modal */}
      <EventRegistrationModal
        isOpen={showRegistrationModal}
        onClose={() => setShowRegistrationModal(false)}
        onRegistrationSuccess={() => setIsRegistered(true)}
        event={{ 
          id: event.id, 
          name: event.name,
          min: event.min,
          max: event.max
        }}
      />
    </RouteLayout>
  );
}
