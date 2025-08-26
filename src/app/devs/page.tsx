"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Code,
  Database,
  Cpu,
  Zap,
  Server,
  Layers,
  Terminal,
  Mail,
  Phone,
  GraduationCap,
  Sparkles,
  Star,
  Linkedin,
} from "lucide-react";
import Footer from "@/components/Homepage/Footer";
import Navigation from "@/components/Navigation/Navigation";

const DevelopersPage = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsLoaded(true);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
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
      phone: "7992301933",
      batch: "K23",
      linkedin: "https://linkedin.com/in/satyam-kumar",
      bio: "Passionate about artificial intelligence and machine learning. Building intelligent systems that solve real-world problems with cutting-edge algorithms.",
      skills: ["Python", "TensorFlow", "PyTorch", "OpenCV", "Scikit-learn"],
      avatar:
        "galleryDevs/satyam.jpeg",
      icon: Cpu,
      neonColor: "from-cyan-400 to-purple-400",
    },
    {
      id: 2,
      name: "Mrityunjay Raj",
      rollNo: "BTECH/10377/23",
      branch: "CSE",
      role: "Full-Stack Developer",
      specialization: "Web Development & System Design",
      email: "btech10377.23@bitmesra.ac.in",
      phone: "9304584358",
      batch: "K23",
      linkedin: "https://linkedin.com/in/mrityunjay-raj",
      bio: "Creating scalable web applications with modern technologies. Expert in both frontend aesthetics and backend architecture.",
      skills: ["React", "Node.js", "MongoDB", "AWS", "Docker"],
      avatar:
        "galleryDevs/mrityunjay.webp",
      icon: Code,
      neonColor: "from-pink-400 to-purple-400",
    },
    {
      id: 3,
      name: "Vaibhav Anand Singh",
      rollNo: "BTECH/10261/23",
      branch: "CSE",
      role: "Backend Engineer",
      specialization: "System Architecture & APIs",
      email: "btech10261.23@bitmesra.ac.in",
      phone: "7004057314",
      batch: "K23",
      linkedin: "https://linkedin.com/in/vaibhav-anand-singh",
      bio: "Building robust backend systems and APIs that power modern applications. Specializing in microservices and distributed systems.",
      skills: ["Java", "Spring", "PostgreSQL", "Redis", "Kubernetes"],
      avatar:
        "galleryDevs/vaibhav.jpeg",
      icon: Server,
      neonColor: "from-yellow-400 to-pink-400",
    },
    {
      id: 4,
      name: "Rishav Kamal",
      rollNo: "BTECH/10224/23",
      branch: "Chemical",
      role: "Process Engineer",
      specialization: "Chemical Process Automation",
      email: "btech10224.23@bitmesra.ac.in",
      phone: "7667993009",
      batch: "K23",
      linkedin: "https://linkedin.com/in/rishav-kamal",
      bio: "Bridging chemical engineering with technology. Developing automated solutions for industrial processes and optimization.",
      skills: ["MATLAB", "Python", "Aspen Plus", "AutoCAD", "Process Control"],
      avatar:
        "galleryDevs/kammo.jpeg",
      icon: Zap,
      neonColor: "from-green-400 to-cyan-400",
    },
    {
      id: 5,
      name: "Sarthak Shreshtha",
      rollNo: "BTECH/10305/23",
      branch: "CSE",
      role: "Frontend Developer",
      specialization: "UI/UX & Interactive Design",
      email: "btech10305.23@bitmesra.ac.in",
      phone: "8210744067",
      batch: "K23",
      linkedin: "https://linkedin.com/in/sarthak-shreshtha",
      bio: "Crafting beautiful user experiences with modern frontend technologies. Passionate about creating intuitive and engaging interfaces.",
      skills: ["React", "TypeScript", "Tailwind", "Figma", "Three.js"],
      avatar:
        "galleryDevs/sarthak.jpeg",
      icon: Layers,
      neonColor: "from-blue-400 to-cyan-400",
    },
    {
      id: 6,
      name: "Shaswat Raj",
      rollNo: "BTECH/10574/24",
      branch: "CSE",
      role: "Full-Stack Designer",
      specialization: "Design & Development",
      email: "btech10574.24@bitmesra.ac.in",
      phone: "9508846600",
      batch: "K24",
      linkedin: "https://linkedin.com/in/shaswat-raj",
      bio: "Combining design thinking with technical expertise. Creating digital experiences that are both beautiful and functional.",
      skills: ["React", "Next.js", "Adobe XD", "Framer", "GSAP"],
      avatar:
        "galleryDevs/shaswat.webp",
      icon: Sparkles,
      neonColor: "from-pink-400 to-yellow-400",
    },
    {
      id: 7,
      name: "Hera Siddique",
      rollNo: "BTECH/10004/23",
      branch: "CSE",
      role: "Software Engineer",
      specialization: "Software Development & Testing",
      email: "btech10004.23@bitmesra.ac.in",
      phone: "9162178573",
      batch: "K23",
      linkedin: "https://linkedin.com/in/hera-siddique",
      bio: "Building reliable software solutions with focus on quality and performance. Expert in software testing and development practices.",
      skills: ["Java", "Python", "Selenium", "Jest", "Git"],
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=500&h=500&fit=crop&crop=face",
      icon: Terminal,
      neonColor: "from-indigo-400 to-pink-400",
    },
    {
      id: 8,
      name: "Salil Lakra",
      rollNo: "BTECH/10268/24",
      branch: "ECE",
      role: "Electronics Engineer",
      specialization: "Embedded Systems & IoT",
      email: "btech10268.24@bitmesra.ac.in",
      phone: "8294021595",
      batch: "K24",
      linkedin: "https://linkedin.com/in/salil-lakra",
      bio: "Developing embedded systems and IoT solutions. Bridging the gap between hardware and software in modern technology.",
      skills: ["C/C++", "Arduino", "Raspberry Pi", "IoT", "VHDL"],
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&h=500&fit=crop&crop=face",
      icon: Database,
      neonColor: "from-green-400 to-yellow-400",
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
        {/* Static Radial Orb */}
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
          ></div>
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

      {/* HERO */}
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
            <Star className="w-6 h-6 text-cyan-400" style={{ animation: "spin 8s linear infinite" }} />
          </div>

          <h1
            className={`text-6xl md:text-8xl font-black mb-8 bg-[radial-gradient(circle,rgba(34,211,238,1),rgba(192,132,252,1),rgba(236,72,153,1),rgba(250,204,21,1))] bg-clip-text text-transparent transition-all duration-1500 ${
              isLoaded ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
          >
            DEVELOPERS
          </h1>

          <p
            className={`text-2xl md:text-4xl text-gray-300 mb-16 max-w-4xl mx-auto ${
              isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            Meet the{" "}
            <span className="bg-[radial-gradient(circle,rgba(34,211,238,1),rgba(192,132,252,1))] bg-clip-text text-transparent font-bold">
              brilliant minds
            </span>{" "}
            shaping tomorrow's technology
          </p>
        </div>
      </div>

      {/* DEVELOPER CARDS */}
      <div className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {developers.map((dev, idx) => (
            <div
              key={dev.id}
              className="group relative w-[320px] h-[400px] bg-[radial-gradient(circle,rgba(17,24,39,0.7),rgba(31,41,55,0.5))] rounded-2xl overflow-hidden border border-gray-700/50 transition-all duration-300 hover:scale-105 hover:border-cyan-400/50 mx-auto"
              onMouseEnter={() => setActiveCard(dev.id)}
              onMouseLeave={() => setActiveCard(null)}
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              {/* Avatar */}
              <div className="flex justify-center pt-12">
                <div className="relative">
                  <img
                    src={dev.avatar}
                    alt={dev.name}
                    className="w-40 h-40 rounded-full border-2 border-gray-600 group-hover:border-cyan-400 transition-all duration-300 object-cover"
                  />
                  <div
                    className={`absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.4),rgba(192,132,252,0.3))] opacity-0 group-hover:opacity-30 blur-md transition-all duration-300`}
                  />
                </div>
              </div>

              {/* Basic Info */}
              <div className="text-center mt-6 px-4">
                <h3 className="text-xl font-bold text-white mb-1">{dev.name}</h3>
                <p className="text-gray-400 text-sm font-medium">{dev.role}</p>
                <p className="text-xs text-gray-500 mt-1">{dev.batch}</p>
              </div>

              {/* Social Icons */}
              <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4">
                <a
                  href={`mailto:${dev.email}`}
                  className="w-10 h-10 rounded-full bg-gray-800/80 border border-gray-600 flex items-center justify-center hover:border-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 group/icon"
                >
                  <Mail className="w-4 h-4 text-gray-400 group-hover/icon:text-cyan-400 transition-colors" />
                </a>
                <a
                  href={dev.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-800/80 border border-gray-600 flex items-center justify-center hover:border-blue-400 hover:bg-blue-400/10 transition-all duration-300 group/icon"
                >
                  <Linkedin className="w-4 h-4 text-gray-400 group-hover/icon:text-blue-400 transition-colors" />
                </a>
              </div>

              {/* Hover Overlay */}
              <div
                className={`absolute inset-0 bg-black/95 p-6 flex flex-col justify-center transition-all duration-300 ${
                  activeCard === dev.id
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                <div className="text-center">
                  <h4 className="text-xl font-bold text-cyan-400 mb-3">
                    {dev.name}
                  </h4>
                  <p className={`text-sm font-medium mb-3 bg-[radial-gradient(circle,rgba(34,211,238,1),rgba(192,132,252,1))] bg-clip-text text-transparent`}>
                    {dev.role}
                  </p>
                  <p className="text-xs text-gray-300 mb-4 leading-relaxed">
                    {dev.bio}
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 justify-center text-xs text-gray-400">
                      <Mail className="w-3 h-3 text-cyan-400" />
                      <span className="truncate">{dev.email}</span>
                    </div>
                    <div className="flex items-center gap-2 justify-center text-xs text-gray-400">
                      <Phone className="w-3 h-3 text-cyan-400" />
                      <span>{dev.phone}</span>
                    </div>
                  </div>
                  <div className="mt-4 text-xs text-gray-500">
                    {dev.rollNo} • {dev.branch} • {dev.batch}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Animations */}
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

      <Footer />
    </div>
  );
};
export default DevelopersPage;