"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/Navigation/Navigation";
import Footer from "@/components/Homepage/Footer";
import { GraduationCap, Star, Linkedin, Instagram } from "lucide-react";
import { useState, useEffect } from "react";

interface DevCardProps {
  image: string;
  name: string;
  description: string;
  instagram?: string;
  linkedin?: string;
  frame?: string;
  rectangle?: string;
}

const Dev = [
  {
    image: "/galleryDevs/harsh.jpg",
    name: "Harsh Reddy",
    description: "Tech lead K22",
    instagram: "https://instagram.com/harsh03.bat",
    linkedin: "https://linkedin.com/in/harsh-reddy-2697b4317/",
  },
  {
    image: "/galleryDevs/mrityunjay.webp",
    name: "Mrityunjay Raj",
    description: "Tech lead K23",
    instagram: "https://instagram.com/notmrityunjay/",
    linkedin: "https://linkedin.com/in/mrityunjay-raj-75808b1b6/",
  },
  {
    image: "/galleryDevs/kammo.jpeg",
    name: "Rishav Kamal",
    description: "Tech team K23",
    instagram: "https://www.instagram.com/thekammoo/",
    linkedin: "https://linkedin.com/in/rishavk1208/",
  },
  {
    image: "/galleryDevs/sarthak.jpeg",
    name: "Sarthak",
    description: "Tech team K23",
    instagram: "https://instagram.com/its_s.a.r.t.h.a.k/",
    linkedin: "https://linkedin.com/in/sarthak-shreshtha/",
  },
  {
    image: "/galleryDevs/satyam.jpeg",
    name: "Satyam Kumar",
    description: "Tech team K23",
    instagram: "https://www.instagram.com/kr_satyam01",
    linkedin: "https://linkedin.com/in/satyam-kumar-34b9a2314/",
  },
  {
    image: "/galleryDevs/vaibhav.jpeg",
    name: "Vaibhav Singh",
    description: "Tech team K23",
    instagram: "https://instagram.com/vaibhavanand.singh",
    linkedin: "https://linkedin.com/in/vaibhav-anand-singh-412604299/",
  },
  {
    image: "/galleryDevs/shaswat.webp",
    name: "Shashwat Raj",
    description: "Tech team K24",
    instagram: "https://instagram.com/sh20raj/",
    linkedin: "https://linkedin.com/in/sh20raj/",
  },
  {
    image: "/galleryDevs/salil.jpg",
    name: "Salil Lakra",
    description: "Tech team K24",
    instagram: "https://www.instagram.com/officialsalillakra/",
    linkedin: "https://linkedin.com/in/salillakra/",
  },
  {
    image: "/galleryDevs/kishan.jpg",
    name: "Kishan Agarwal",
    description: "Tech team K24",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com/in/kishan-agarwal028/",
  },
];

function DevCard({
  image,
  name,
  description,
  instagram,
  linkedin,
  frame = "/galleryDevs/imageframe.svg",
  rectangle = "/galleryDevs/rectangle.svg",
}: DevCardProps) {
  const [isMobileHovered, setIsMobileHovered] = useState(false);

  return (
    <motion.div 
      className="relative group cursor-pointer"
      onClick={() => setIsMobileHovered(!isMobileHovered)}
      onMouseEnter={() => setIsMobileHovered(true)}
      onMouseLeave={() => setIsMobileHovered(false)}
    >
      {/* Frame */}
      <img
        src={frame}
        alt="frame"
        className="w-full h-auto pointer-events-none select-none"
      />

      {/* Person Image */}
      <div className="absolute top-[12%] left-1/2 -translate-x-1/2 flex justify-center w-full">
        <div
          className="w-[10rem] h-[12rem] sm:w-[11rem] sm:h-[13rem] md:w-[12rem] md:h-[13rem] lg:w-[11rem] lg:h-[12rem] xl:w-[10rem] xl:h-[12rem] overflow-hidden"
          style={{
            clipPath:
              "polygon(8% 0%, 92% 0%, 100% 8%, 100% 100%, 0% 100%, 0% 8%)",
          }}
        >
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover pointer-events-none select-none"
          />
        </div>
      </div>

      {/* Rectangle + Description + Socials */}
      <div className="absolute top-[calc(15%+12rem+0.2rem)] 
      sm:top-[calc(15%+13rem+0.25rem)] md:top-[calc(15%+13rem+0.3rem)] lg:top-[calc(15%+12rem+0.25rem)] 
      xl:top-[calc(15%+12rem+0.2rem)] left-1/2 -translate-x-1/2 flex flex-col items-center">
        <div
          className={`relative flex items-center justify-center transition-transform duration-300 ease-out ${
            isMobileHovered ? "-translate-y-6" : "translate-y-0"
          } md:group-hover:-translate-y-8 md:translate-y-0`}
        >
          <img
            src={rectangle}
            alt="name"
            className="w-[16rem] sm:w-[17rem] md:w-[18rem] lg:w-[17rem] xl:w-[16rem] h-auto pointer-events-none select-none"
          />
          <span
            className="absolute text-base sm:text-lg md:text-lg font-bold text-white px-2 text-center"
            style={{ fontFamily: "Blinker, monospace" }}
          >
            {name}
          </span>
        </div>

        {/* Description + Socials */}
        <div className={`flex flex-col items-center space-y-2 transition-all duration-300 ease-out ${
          isMobileHovered ? "-mt-6 sm:-mt-7 md:-mt-6" : "-mt-4 sm:-mt-5 md:-mt-6"
        } md:group-hover:-mt-8`}>
          <p
            className={`text-base sm:text-base md:text-lg text-gray-300 text-center transition-opacity duration-300 ease-out max-w-[14rem] sm:max-w-[15rem] md:max-w-[16rem] leading-tight px-2 ${
              isMobileHovered
                ? "opacity-100"
                : "opacity-0 md:opacity-0 md:group-hover:opacity-100"
            }`}
            style={{ fontFamily: "Blinker, monospace" }}
          >
            {description}
          </p>

          <div
            className={`flex justify-center -mt-2 space-x-4 transition-opacity duration-300 ease-out ${
              isMobileHovered
                ? "opacity-100"
                : "opacity-0 md:opacity-0 md:group-hover:opacity-100"
            }`}
          >
            {instagram && (
              <a href={instagram} target="_blank" rel="noopener noreferrer">
                <Instagram className="w-5 h-5 text-pink-400 hover:scale-110 active:scale-95 transition-transform" />
              </a>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5 text-blue-400 hover:scale-110 active:scale-95 transition-transform" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function DevPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e: MouseEvent) =>
      setMousePosition({ x: e.clientX, y: e.clientY });

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const toggleNavigation = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* BACKGROUND EFFECTS */}
      <div className="absolute inset-0 overflow-hidden" suppressHydrationWarning>
        {/* Radial Glow Following Cursor */}
        <div
          className="absolute w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(34,211,238,0.3),rgba(192,132,252,0.2),transparent)] rounded-full blur-3xl"
          style={{
            left: mousePosition.x / 10 - 200,
            top: mousePosition.y / 10 - 200,
          }}
        />
        {/* Static Orb */}
        <div className="absolute w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(236,72,153,0.2),rgba(250,204,21,0.2),transparent)] blur-2xl animate-pulse bottom-0 right-0 rounded-full" />

        {/* Starfield */}
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white/40 rounded-full"
            style={{
              width: Math.random() * 2 + "px",
              height: Math.random() * 2 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animation: `twinkle ${2 + Math.random() * 5}s infinite`,
            }}
          />
        ))}

        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300 rounded-full opacity-50"
            style={{
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animation: `float ${4 + Math.random() * 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* NAVIGATION */}
      <Navigation isOpen={isOpen} setIsOpen={setIsOpen} onToggle={toggleNavigation} />

      {/* HEADER */}
      <div className="relative z-10 pt-16 sm:pt-20 pb-8 sm:pb-12 md:pb-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div
            className={`inline-flex items-center gap-2 sm:gap-3 bg-[radial-gradient(circle,rgba(34,211,238,0.2),rgba(59,130,246,0.2))] border border-cyan-400/40 rounded-full px-4 sm:px-6 md:px-8 py-3 sm:py-4 mb-6 sm:mb-8 md:mb-12 backdrop-blur-md transition-all duration-1000 ${
              isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
            <span className="text-cyan-300 font-bold text-sm sm:text-lg md:text-xl whitespace-nowrap">
              PANTHEON • TECH TEAM 2025
            </span>
            <Star
              className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400"
              style={{ animation: "spin 8s linear infinite" }}
            />
          </div>

          <h1
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-4 sm:mb-6 md:mb-8 bg-[radial-gradient(circle,rgba(34,211,238,1),rgba(192,132,252,1),rgba(236,72,153,1),rgba(250,204,21,1))] bg-clip-text text-transparent transition-all duration-1500 px-4 ${
              isLoaded ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
            style={{ fontFamily: "Blinker, monospace" }}
          >
            Meet our Developers
          </h1>
        </div>
      </div>

      {/* CARDS */}
      <div className="mx-4 sm:mx-8 md:mx-12 lg:mx-16 xl:mx-20 mt-8 sm:mt-10 md:mt-12 mb-6 sm:mb-8 relative z-10">
        {/* First 2 cards in center for desktop, normal flex for mobile */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-10 lg:gap-8 xl:gap-6 md:mb-8 lg:mb-10">
          {Dev.slice(0, 2).map((dev, idx) => (
            <motion.div
              key={idx}
              className="w-[18rem] sm:w-[17rem] md:w-[18rem] lg:w-[17rem] xl:w-[16rem]"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
            >
              <DevCard {...dev} />
            </motion.div>
          ))}
        </div>

        {/* Remaining cards in regular flex-wrap layout */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-10 lg:gap-8 xl:gap-6">
          {Dev.slice(2).map((dev, idx) => (
            <motion.div
              key={idx + 2}
              className="w-[18rem] sm:w-[17rem] md:w-[18rem] lg:w-[17rem] xl:w-[16rem]"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (idx + 2) * 0.1, duration: 0.6 }}
            >
              <DevCard {...dev} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
