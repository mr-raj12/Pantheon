"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Code,
  Cpu,
  Server,
  Mail,
  GraduationCap,
  Star,
  Linkedin,
} from "lucide-react";
import Footer from "@/components/Homepage/Footer";
import Navigation from "@/components/Navigation/Navigation";

const DevelopersPage = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e: MouseEvent) =>
      setMousePosition({ x: e.clientX, y: e.clientY });

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const developers = [
    {
      id: 1,
      name: "Satyam Kumar",
      rollNo: "BTECH/10355/23",
      branch: "AIML",
      role: "AI/ML Engineer",
      specialization: "Artificial Intelligence & Machine Learning",
      email: "btech10355.23@bitmesra.ac.in",
      batch: "K23",
      linkedin: "https://linkedin.com/in/satyam-kumar",
      avatar: "galleryDevs/satyam.jpeg",
      icon: Cpu,
      skills: ["Python", "TensorFlow", "PyTorch"],
    },
    {
      id: 2,
      name: "Mrityunjay Raj",
      rollNo: "BTECH/10377/23",
      branch: "CSE",
      role: "Full-Stack Developer",
      specialization: "Web Development & System Design",
      email: "btech10377.23@bitmesra.ac.in",
      batch: "K23",
      linkedin: "https://linkedin.com/in/mrityunjay-raj",
      avatar: "galleryDevs/mrityunjay.webp",
      icon: Code,
      skills: ["React", "Node.js", "MongoDB"],
    },
    {
      id: 3,
      name: "Vaibhav Anand Singh",
      rollNo: "BTECH/10261/23",
      branch: "CSE",
      role: "Backend Engineer",
      specialization: "System Architecture & APIs",
      email: "btech10261.23@bitmesra.ac.in",
      batch: "K23",
      linkedin: "https://linkedin.com/in/vaibhav-anand-singh",
      avatar: "galleryDevs/vaibhav.jpeg",
      icon: Server,
      skills: ["Java", "Spring", "PostgreSQL"],
    },
  ];

  const FloatingParticle = ({
    delay,
    duration,
    x,
    y,
  }: {
    delay: number;
    duration: number;
    x: number;
    y: number;
  }) => (
    <div
      className="absolute w-1 h-1 bg-cyan-300 rounded-full opacity-50"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        animation: `float ${duration}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    />
  );

  return (
    <div
      className="min-h-screen bg-black text-white relative overflow-hidden"
      ref={containerRef}
    >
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
          <FloatingParticle
            key={i}
            delay={Math.random() * 5}
            duration={4 + Math.random() * 6}
            x={Math.random() * 100}
            y={Math.random() * 100}
          />
        ))}
      </div>

      {/* NAV + HERO */}
      <Navigation />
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
            className={`text-6xl md:text-8xl font-black mb-8 bg-[radial-gradient(circle,rgba(34,211,238,1),rgba(192,132,252,1),rgba(236,72,153,1),rgba(250,204,21,1))] bg-clip-text text-transparent transition-all duration-1500 ${
              isLoaded ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
          >
            DEVELOPERS
          </h1>
        </div>
      </div>

      {/* 3-IN-A-ROW DEV CARDS */}
      <div className="relative z-10 py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          {developers.map((dev) => (
            <div
              key={dev.id}
              className="relative group w-[280px] h-[350px] mx-auto flex items-center justify-center"
            >
              {/* Frame Background */}
              <img
                src="https://techfest.org/static/media/frame.5120bddbc46eb1f1566324d64596ae51.svg"
                alt="frame"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Avatar */}
              <div className="absolute top-10 pb-17 left-9/20 -translate-x-1/2">
                <img
                  src={dev.avatar}
                  alt={dev.name}
                  className="w-150 h-100 rounded shadow-xl pb-31 object-cover transition duration-500"
                />
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end items-center text-center opacity-0 group-hover:opacity-100 transition duration-500 bg-black/70">
                <h3 className="text-xl font-bold text-white mb-2">
                  {dev.role}
                </h3>
                <p className="text-cyan-300 font-semibold mb-4">{dev.batch}</p>

                <div className="flex gap-4 mb-6">
                  <a
                    href={`mailto:${dev.email}`}
                    className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition"
                  >
                    <Mail className="w-5 h-5 text-white" />
                  </a>
                  <a
                    href={dev.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition"
                  >
                    <Linkedin className="w-5 h-5 text-white" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes twinkle {
          0%,
          100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>

      <Footer />
    </div>
  );
};
export default DevelopersPage;
