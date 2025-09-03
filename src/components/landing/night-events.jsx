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
  className={`
    bg-[#1A1310]/70 cursor-pointer text-[#FFD587] px-3 py-2 md:px-6 md:py-2 rounded-lg border 
    ${selectedEvent.day === event.day
      ? "border-[#FFD587] ring-1 ring-[#FFD587]/40 shadow-[0_0_15px_rgba(255,213,135,0.4)]"
      : "border-[#FFD587]/20 hover:border-[#FF4D52]/60 transition-all duration-300"
    } flex items-center space-x-2 backdrop-blur-md relative overflow-hidden font-['Blinker']
  `}
>
  {/* Gold/pink circuit line decorations */}
  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#FFD587]/20 to-transparent"></div>
  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#FF4D52]/20 to-transparent"></div>

  <span className="text-sm md:text-base tracking-wide"
    style={{
      background: 'linear-gradient(90deg, #FFD587 0%, #FF4D52 60%, #9D2F6A 100%)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent'
    }}
  >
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
      {/* Section header matching team page style */}
      <div className="mb-8 relative">
        <div className="inline-block">
          <div className="flex items-center justify-start gap-2 mb-1">
            <div className="h-[2px] w-6 bg-gradient-to-r from-transparent to-[#FFD587]"></div>
            <span className="text-[#FFD587] text-sm font-['Blinker'] tracking-wider">
              PANTHEON 2K25
            </span>
          </div>
        </div>

        <h2 
          className="text-5xl font-['pricedown'] text-transparent bg-clip-text tracking-wider mb-3 relative"
          style={{
            background: 'linear-gradient(135deg, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text'
          }}
        >
          AFTER HOURS
        </h2>

        <div className="relative">
          <div
            ref={circuitLineRef}
            className="h-[2px] bg-gradient-to-r from-[#FFD587] via-[#FF4D52] to-[#9D2F6A]/50 w-full mb-8"
          ></div>
          <div className="absolute right-0 bottom-0 text-[#FFD587]/60 font-['Blinker'] text-xs">
            Night Events
          </div>
        </div>
      </div>

      {/* Event selection buttons */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-16 relative">
        {/* Decorative line for buttons */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-[#FFD587]/20 via-transparent to-[#FFD587]/20"></div>
        {eventButtons}
      </div>

      {/* <AnimatePresence mode="wait">
        <motion.div
          key={selectedEvent.day}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={zoomInAnimation}
          className="relative backdrop-blur-xl bg-black/30 border border-[#FFD587]/20 rounded-2xl overflow-hidden shadow-2xl"
          style={{
            boxShadow: `
              0 0 60px rgba(255,213,133,0.1),
              0 0 120px rgba(145,42,105,0.05),
              inset 0 1px 0 rgba(255,213,133,0.1)
            `,
          }}
        >
          {/* Corner Decorations */}{/*
          <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#FFD587]/60" />
          <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-[#9D2F6A]/60" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-[#FFD587]/60" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#9D2F6A]/60" />

          <div className="flex flex-col md:flex-row items-center space-y-8 md:space-y-0 md:space-x-8 p-8">
            <div
              ref={imageContainerRef}
              className="w-full md:w-1/2 bg-black/40 p-2 rounded-lg relative overflow-hidden"
            >
              {/* Image corner decorations */}{/*
              <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-[#FFD587]/60" />
              <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-[#9D2F6A]/60" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-[#FFD587]/60" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-[#9D2F6A]/60" />

              <img
                src={selectedEvent.image}
                alt={selectedEvent.title}
                className="w-full h-auto object-cover rounded-lg"
                style={{ boxShadow: "0 0 20px rgba(255, 213, 133, 0.2)" }}
              />
            </div>

            <div className="w-full md:w-1/2 flex flex-col justify-center text-start">
              <div className="flex items-center mb-3 gap-2">
                <div className="h-[1px] w-12 bg-gradient-to-r from-[#FFD587] to-transparent"></div>
                <span className="text-[#FFD587]/70 text-xs font-['Blinker']">
                  {selectedEvent.day}
                </span>
              </div>

              <h2 
                className="text-4xl font-['pricedown'] text-transparent bg-clip-text tracking-wider"
                style={{
                  background: 'linear-gradient(135deg, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text'
                }}
              >
                {selectedEvent.title}
              </h2>

              <div className="mt-4 text-[#F6F1E2]/90 relative">
                <div className="absolute left-0 top-0 w-[2px] h-full bg-gradient-to-b from-[#FFD587]/50 via-[#FF4D52]/30 to-[#9D2F6A]/30"></div>
                <p className="pl-4 text-lg font-['Blinker']">{selectedEvent.description}</p>
              </div>

              {/* Footer decoration */}{/*
              <div className="mt-6 text-right">
                <div className="inline-block">
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-[#FFD587]/50 text-xs font-['Blinker']">
                      {selectedEvent.day.replace(" ", "_")}
                    </span>
                    <div className="h-[1px] w-4 bg-gradient-to-l from-transparent to-[#FFD587]/50"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence> */}

      {/* Blueprint grid decoration matching team page */}
      <div
        className="absolute bottom-0 right-0 w-1/3 h-24 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,213,133,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,213,133,0.4) 1px, transparent 1px),
            linear-gradient(rgba(145,42,105,0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(145,42,105,0.2) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px, 20px 20px, 40px 40px, 40px 40px'
        }}
      ></div>
    </div>
  );
};

export default NightEvents;
