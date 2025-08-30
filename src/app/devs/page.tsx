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
    image: "/galleryDevs/satyam.jpeg",
    name: "Satyam Kumar",
    description: "Tech Team K23",
    instagram: "https://instagram.com/username",
    linkedin: "https://linkedin.com/in/username",
  },
  {
    image: "/galleryDevs/mrityunjay.webp",
    name: "Mrityunjay Raj",
    description: "Tech Team K23",
    instagram: "https://instagram.com/username",
    linkedin: "https://linkedin.com/in/username",
  },
  {
    image: "/galleryDevs/kammo.jpeg",
    name: "Rishav Kamal",
    description: "Tech Team K23",
    instagram: "https://instagram.com/username",
    linkedin: "https://linkedin.com/in/username",
  },
  {
    image: "/galleryDevs/vaibhav.jpeg",
    name: "Vaibhav Singh",
    description: "Tech Team K23",
    instagram: "https://instagram.com/username",
    linkedin: "https://linkedin.com/in/username",
  },
  {
    image: "/galleryDevs/sarthak.jpeg",
    name: "Sarthak Shreshtha",
    description: "Tech Team K23",
    instagram: "https://instagram.com/username",
    linkedin: "https://linkedin.com/in/username",
  },
  {
    image: "/galleryDevs/shaswat.webp",
    name: "Shashwat Raj",
    description: "Tech Team K24",
    instagram: "https://instagram.com/username",
    linkedin: "https://linkedin.com/in/username",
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
  return (
    <motion.div className="relative group cursor-pointer">
      {/* Frame */}
      <img
        src={frame}
        alt="frame"
        className="w-full h-auto pointer-events-none select-none"
      />

      {/* Person Image with hexagon top-left border */}
      <div className="absolute top-[12%] left-1/2 -translate-x-1/2 flex justify-center w-full">
        <div
          className="w-[12rem] h-[12rem] overflow-hidden"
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
      <div className="absolute top-[calc(15%+12rem+0.3rem)] left-1/2 -translate-x-1/2 flex flex-col items-center">
        {/* Rectangle */}
        <div className="relative flex items-center justify-center group-hover:-translate-y-3 transition-transform duration-300 ease-out">
          <img
            src={rectangle}
            alt="name"
            className="w-[14rem] h-auto pointer-events-none select-none"
          />
          <span
            className="absolute text-lg font-bold text-white"
            style={{ fontFamily: "Blinker, monospace" }}
          >
            {name}
          </span>
        </div>

        {/* Description + Socials (pulled up closer) */}
        <div className="flex flex-col items-center -mt-2 space-y-2">
          <p
            className="text-lg text-gray-300 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out max-w-[14rem] leading-tight"
            style={{ fontFamily: "Blinker, monospace" }}
          >
            {description}
          </p>

          <div className="flex justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out">
            {instagram && (
              <a href={instagram} target="_blank" rel="noopener noreferrer">
                <Instagram className="w-6 h-6 text-pink-400 hover:scale-110 transition-transform" />
              </a>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-6 h-6 text-blue-400 hover:scale-110 transition-transform" />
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

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const toggleNavigation = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* NAVIGATION */}
      <Navigation 
        isOpen={isOpen} 
        setIsOpen={setIsOpen} 
        onToggle={toggleNavigation} 
      />

      {/* HEADER */}
      <div className="relative z-10 pt-20 pb-16 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`inline-flex items-center gap-3 bg-[radial-gradient(circle,rgba(34,211,238,0.2),rgba(59,130,246,0.2))] border border-cyan-400/40 rounded-full px-8 py-4 mb-12 backdrop-blur-md transition-all duration-1000 ${
              isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <GraduationCap className="w-6 h-6 text-cyan-400" />
            <span className="text-cyan-300 font-bold text-xl">
              PANTHEON • TECH TEAM 2025
            </span>
            <Star
              className="w-6 h-6 text-cyan-400"
              style={{ animation: "spin 8s linear infinite" }}
            />
          </div>

          <h1
            className={`text-5xl md:text-7xl font-black mb-8 bg-[radial-gradient(circle,rgba(34,211,238,1),rgba(192,132,252,1),rgba(236,72,153,1),rgba(250,204,21,1))] bg-clip-text text-transparent transition-all duration-1500 ${
              isLoaded ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
            style={{ fontFamily: "Blinker, monospace" }}
          >
            Meet our Developers
          </h1>
        </div>
      </div>

      {/* CARDS */}
      <div className="flex flex-wrap justify-center items-center gap-12 mx-20 mt-12 mb-8 relative z-10">
        {Dev.map((dev, idx) => (
          <div key={idx} className="w-[18rem]">
            <DevCard {...dev} />
          </div>
        ))}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}