import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";

const events = [
  {
    day: "Day 1",
    icon: "/day1.svg",
    title: "अभिनंदन: Ghazal Night",
    description:
      "Immerse yourself in the soulful melodies of Ghazals as the renowned artist Neeraj Gandhi takes the stage. Experience an evening filled with poetic charm, heartfelt lyrics, and mesmerizing tunes that will leave you spellbound.",
    image:
      "https://res.cloudinary.com/dntt0tha9/image/upload/v1742365490/hqdefault_yy4ius.jpg",
  },
  {
    day: "Day 2",
    icon: "/day2.png",
    title: "उदघोष: Heritage Night",
    description:
      "Join us for a magical evening with the legendary Shalini Dubey and Diljeet Lal as they takes you on a journey through timeless bhajans and soulful melodies. Celebrate the rich cultural heritage of India with their enchanting voices and captivating performance.",
    image:
      "https://res.cloudinary.com/dntt0tha9/image/upload/v1742455616/shalini_cih03v.jpg",
  },
  {
    day: "Day 3",
    icon: "/day3.png",
    title: "अनहद: Band Night",
    description:
      "Get ready to rock the night away with the sensational band Sleeping Pills! Known for their electrifying performances and captivating stage presence, Sleeping Pills will take you on a musical journey filled with powerful vocals, dynamic instrumentals, and unforgettable energy. Don't miss this night of pure musical magic!",
    image:
      "https://instagram.fpat1-2.fna.fbcdn.net/v/t39.30808-6/461294909_18253035913248152_6545239324337500226_n.webp?efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xNDQweDk1Ny5zZHIuZjMwODA4LmRlZmF1bHRfaW1hZ2UifQ&_nc_ht=instagram.fpat1-2.fna.fbcdn.net&_nc_cat=108&_nc_oc=Q6cZ2QEJ304UcYC3p99KA5kessS1oE4qNh1K6hLCWeeqv6Q-odQEaKZCJN7OR1QqfO89LQoOkBAR98qsZSRQ4kyeNNQq&_nc_ohc=h0HJZ9padq4Q7kNvgEAZj6H&_nc_gid=TzZS8x85d9ybFf6BzPf2yw&edm=APoiHPcAAAAA&ccb=7-5&ig_cache_key=MzQ2NDkxNzcxMzM5Mzc0Nzk2Mg%3D%3D.3-ccb7-5&oh=00_AYEzXdPHC6WcasVHEAv71tjY1Ohx8788KhOtvT7pQbZhAw&oe=67E04346&_nc_sid=22de04",
  },
  {
    day: "Day 4",
    icon: "/day4.png",
    title: "आवृति: Rock Night",
    description:
      "Experience the ultimate rock extravaganza with Bee Hive! Known for their high-octane performances and unmatched energy, Bee Hive will set the stage on fire with their electrifying music and captivating presence. Get ready to lose yourself in the rhythm and feel the adrenaline rush like never before!",
    image:
      "https://res.cloudinary.com/dntt0tha9/image/upload/v1742376735/WhatsApp_Image_2025-03-19_at_14.41.18_v8w0om.jpg",
  },
  {
    day: "Day 5",
    icon: "/day5.png",
    title: "हस्ताक्षर: Pro Night",
    description:
      "Get ready for an unforgettable Pro Night with the sensational Meet Bros! Known for their chart-topping hits and electrifying performances, Meet Bros will set the stage ablaze with their high-energy music and captivating charisma. Join us for a night filled with foot-tapping beats, soulful melodies, and an experience that will leave you wanting more!",
    image:
      "https://res.cloudinary.com/dntt0tha9/image/upload/v1742366776/hq720_nmqufh.jpg",
  },
];

const zoomInAnimation = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    filter: "blur(8px) brightness(1.2)",
    boxShadow: "0 0 0px #4D90FF",
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px) brightness(1)",
    boxShadow: "0 0 32px #4D90FF44",
    transition: {
      duration: 0.55,
      ease: "easeInOut",
    },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    filter: "blur(6px) brightness(1.1)",
    boxShadow: "0 0 0px #4D90FF",
    transition: {
      duration: 0.32,
      ease: "easeInOut",
    },
  },
};

const NightEvents = () => {
  const [selectedEvent, setSelectedEvent] = useState(events[0]);
  const containerRef = useRef(null);
  const imageContainerRef = useRef(null);
  const circuitLineRef = useRef(null);

  // Tech-themed animations for the night events section
  useEffect(() => {
    const container = containerRef.current;
    const circuitLine = circuitLineRef.current;
    const imageContainer = imageContainerRef.current;

    if (container && circuitLine && imageContainer) {
      // Animate circuit line
      gsap.fromTo(
        circuitLine,
        {
          width: "0%",
          opacity: 0,
        },
        {
          width: "100%",
          opacity: 0.7,
          duration: 2,
          ease: "power3.inOut",
        }
      );

      // Subtle pulse animation for the image container
      gsap.to(imageContainer, {
        boxShadow:
          "0 0 25px rgba(77, 144, 255, 0.7), 0 0 40px rgba(157, 47, 106, 0.3)",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    // Clean up animations
    return () => {
      gsap.killTweensOf([container, circuitLine, imageContainer]);
    };
  }, [selectedEvent]);

  const eventButtons = useMemo(() => {
    return events.map((event, index) => (
      <button
        key={index}
        onClick={() => setSelectedEvent(event)}
        className={`bg-[#0C111E]/80 cursor-pointer text-[#4D90FF] px-3 py-2 md:px-6 md:py-2 rounded-lg border ${
          selectedEvent.day === event.day
            ? "border-[#4D90FF] ring-1 ring-[#4D90FF]/50 shadow-[0_0_15px_rgba(77,144,255,0.4)]"
            : "border-[#4D90FF]/20 hover:border-[#4D90FF]/60 transition-all duration-300"
        } flex items-center space-x-2 backdrop-blur-md relative overflow-hidden`}
      >
        {/* Tech decorative element */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#4D90FF]/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#4D90FF]/30 to-transparent"></div>

        <span className="text-sm md:text-base font-mono tracking-wide">
          {event.day}
        </span>
      </button>
    ));
  }, [selectedEvent]);

  return (
    <div
      ref={containerRef}
      className="relative text-[#F6F1E2] pb-12 rounded-lg max-w-full md:max-w-6xl mx-auto md:px-16"
    >
      {/* Tech-themed section header */}
      <div className="mb-8 relative">
        <div className="inline-block">
          <div className="flex items-center justify-start gap-2 mb-1">
            <div className="h-[2px] w-6 bg-gradient-to-r from-transparent to-[#4D90FF]"></div>
            <span className="text-[#4D90FF] text-sm font-mono tracking-wider">
              PANTHEON_2K25
            </span>
          </div>
        </div>

        <h2 className="text-5xl font-extrabold tracking-tight mb-3 relative">
          <span className="bg-gradient-to-br from-[#4D90FF] via-[#ff6b9d] to-[#9D2F6A] bg-clip-text text-transparent drop-shadow-xl font-mono">
            AFTER_HOURS
          </span>
        </h2>

        <div className="relative">
          <div
            ref={circuitLineRef}
            className="h-[2px] bg-gradient-to-r from-[#4D90FF] via-[#9D2F6A] to-[#4D90FF]/20 w-full mb-8"
          ></div>
          <div className="absolute right-0 bottom-0 text-[#4D90FF]/40 font-mono text-xs">
            {"// Night Events"}
          </div>
        </div>
      </div>

      {/* Tech-styled buttons */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-16 relative">
        {/* Circuit decoration for buttons */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-[#4D90FF]/20 via-transparent to-[#4D90FF]/20"></div>
        {eventButtons}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedEvent.day}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={zoomInAnimation}
          className="flex flex-col md:flex-row items-center space-y-8 md:space-y-0 md:space-x-8 relative"
        >
          {/* Tech circuit decoration */}
          <div className="absolute top-1/2 left-0 w-[1px] h-[40%] bg-gradient-to-b from-transparent via-[#4D90FF]/30 to-transparent"></div>
          <div className="absolute top-1/2 right-0 w-[1px] h-[40%] bg-gradient-to-b from-transparent via-[#4D90FF]/30 to-transparent"></div>

          <div
            ref={imageContainerRef}
            className="w-full md:w-1/2 bg-[#0C111E]/40 p-2 rounded-lg relative overflow-hidden"
          >
            {/* Tech frame decoration */}
            <div className="absolute top-0 left-0 w-full h-full border border-[#4D90FF]/30 rounded-lg pointer-events-none"></div>
            <div className="absolute top-0 left-0 w-[20px] h-[1px] bg-[#4D90FF]/70"></div>
            <div className="absolute top-0 left-0 h-[20px] w-[1px] bg-[#4D90FF]/70"></div>
            <div className="absolute bottom-0 right-0 w-[20px] h-[1px] bg-[#4D90FF]/70"></div>
            <div className="absolute bottom-0 right-0 h-[20px] w-[1px] bg-[#4D90FF]/70"></div>

            <img
              src={selectedEvent.image}
              alt={selectedEvent.title}
              className="w-full h-auto object-cover rounded-lg"
              style={{ boxShadow: "0 0 20px rgba(77, 144, 255, 0.2)" }}
            />
          </div>

          <div className="w-full md:w-1/2 flex flex-col justify-center text-start bg-[#0C111E]/40 p-6 rounded-lg backdrop-blur-sm border border-[#4D90FF]/10">
            <div className="flex items-center mb-3 gap-2">
              <div className="h-[1px] w-12 bg-gradient-to-r from-[#4D90FF] to-transparent"></div>
              <span className="text-[#4D90FF]/70 text-xs font-mono">
                {selectedEvent.day}.exe
              </span>
            </div>

            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#4D90FF] to-[#9D2F6A]">
              {selectedEvent.title}
            </h2>

            <div className="mt-4 text-[#F6F1E2]/90 relative">
              <div className="absolute left-0 top-0 w-[2px] h-full bg-gradient-to-b from-[#4D90FF]/50 via-[#9D2F6A]/30 to-transparent"></div>
              <p className="pl-4 text-lg">{selectedEvent.description}</p>
            </div>

            {/* Tech-themed footer decoration */}
            <div className="mt-6 text-right">
              <div className="inline-block">
                <div className="flex items-center justify-end gap-2">
                  <span className="text-[#4D90FF]/50 text-xs font-mono">
                    {"// END_EVENT_" + selectedEvent.day.replace(" ", "_")}
                  </span>
                  <div className="h-[1px] w-4 bg-gradient-to-l from-transparent to-[#4D90FF]/50"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Tech grid decoration */}
      <div
        className="absolute bottom-0 right-0 w-1/3 h-24 opacity-10 pointer-events-none"
        style={{
          backgroundSize: "20px 20px",
          backgroundImage: `
              linear-gradient(to right, rgba(77, 144, 255, 0.3) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(77, 144, 255, 0.3) 1px, transparent 1px)
            `,
        }}
      ></div>
    </div>
  );
};

export default NightEvents;
