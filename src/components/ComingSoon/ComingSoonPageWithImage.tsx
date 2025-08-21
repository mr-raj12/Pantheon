"use client";
import Image from "next/image";
import React, { JSX, useEffect, useState } from "react";

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

// Modern MorphingText with glitch effects
const MorphingText = ({ texts, className, style }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsAnimating(true);
            setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % texts.length);
                setIsAnimating(false);
            }, 300);
        }, 3500);

        return () => clearInterval(interval);
    }, [texts.length]);

    return (
        <h1 
            className={`${className} transition-all duration-300 ${isAnimating ? 'animate-glitch opacity-80 scale-98' : 'opacity-100 scale-100'}`}
            style={style}
        >
            {texts[currentIndex]}
        </h1>
    );
};

// Enhanced TypeWriter with modern terminal feel
const TypeWriter = ({ messages, delay = 40, pauseTime = 2500 }) => {
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isTyping, setIsTyping] = useState(true);
    const [showCursor, setShowCursor] = useState(true);

    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 500);
        return () => clearInterval(cursorInterval);
    }, []);

    useEffect(() => {
        const currentMessage = messages[currentMessageIndex];
        let timeout;

        if (isTyping && currentText.length < currentMessage.length) {
            timeout = setTimeout(() => {
                setCurrentText(currentMessage.slice(0, currentText.length + 1));
            }, delay);
        } else if (isTyping && currentText.length === currentMessage.length) {
            timeout = setTimeout(() => {
                setIsTyping(false);
            }, pauseTime);
        } else if (!isTyping && currentText.length > 0) {
            timeout = setTimeout(() => {
                setCurrentText(currentText.slice(0, -1));
            }, delay / 3);
        } else if (!isTyping && currentText.length === 0) {
            setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
            setIsTyping(true);
        }

        return () => clearTimeout(timeout);
    }, [currentText, isTyping, currentMessageIndex, messages, delay, pauseTime]);

    return (
        <span className="font-mono">
            {currentText}
            <span className={`ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'} text-pink-400`}>|</span>
        </span>
    );
};

// Modern Ripple with neon effects
const Ripple = () => {
    return (
        <div className="absolute inset-0 overflow-hidden rounded-xl">
            <div className="absolute inset-0">
                <div 
                    className="absolute inset-4 rounded-full border border-pink-400/30 animate-pulse"
                    style={{
                        animation: 'ripple-modern 4s infinite ease-out',
                        boxShadow: '0 0 20px rgba(236, 72, 153, 0.3)'
                    }}
                />
            </div>
            <div className="absolute inset-0" style={{ animationDelay: '1.5s' }}>
                <div 
                    className="absolute inset-6 rounded-full border border-purple-400/20"
                    style={{
                        animation: 'ripple-modern 4s infinite ease-out',
                        boxShadow: '0 0 15px rgba(168, 85, 247, 0.2)'
                    }}
                />
            </div>
            <div className="absolute inset-0" style={{ animationDelay: '3s' }}>
                <div 
                    className="absolute inset-8 rounded-full border border-cyan-400/15"
                    style={{
                        animation: 'ripple-modern 4s infinite ease-out',
                        boxShadow: '0 0 10px rgba(34, 211, 238, 0.2)'
                    }}
                />
            </div>
        </div>
    );
};

export default function ComingSoonPage(): JSX.Element {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    const [mounted, setMounted] = useState(false);

    const texts: string[] = ["Stay Tuned!", "Pantheon 2025", "Coming Soon", "Get Ready!"];

    useEffect(() => {
        setMounted(true);
        const calculateTimeLeft = () => {
            const eventDate = new Date("2025-09-05");
            const difference = eventDate.getTime() - new Date().getTime();

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                });
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);
        return () => clearInterval(timer);
    }, []);

    const typewriterTexts: string[] = [
        "🤫 We Know. You Want to Know. Stay Tuned!",
        "⏳ The Countdown Begins…",
        "🔥 All Will Be Revealed – Soon!",
        "🕶️ Keep Guessing. Keep Watching.",
        "🤩 One Word: EPIC.",
    ];

    if (!mounted) {
        return (
            <div className="h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-pink-400 shadow-lg shadow-pink-400/50"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e]">
            {/* Modern animated background particles */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute w-96 h-96 bg-pink-500/8 rounded-full blur-3xl top-20 left-20 animate-pulse"></div>
                <div className="absolute w-96 h-96 bg-purple-500/8 rounded-full blur-3xl bottom-20 right-20 animate-pulse delay-1000"></div>
                <div className="absolute w-64 h-64 bg-cyan-500/8 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse delay-500"></div>
                <div className="absolute w-80 h-80 bg-yellow-500/6 rounded-full blur-3xl bottom-40 left-40 animate-pulse delay-2000"></div>
            </div>

            {/* Enhanced background with Pantheon logo watermark */}
            <div
                className="w-full h-full absolute inset-0 bg-no-repeat bg-center opacity-3"
                style={{
                    backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjQwIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiLz4KPHN2Zz4K')",
                    backgroundSize: "50vh",
                    backgroundPosition: "50% 50%",
                }}
            />

            {/* Modern hero images grid */}
            <div className="w-full h-full absolute inset-0 flex opacity-90">
                {[
                    // "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=600&fit=crop",
                    // "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=600&fit=crop",
                    // "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop",
                    // "https://images.unsplash.com/photo-1571266028243-d220c9c82a48?w=400&h=600&fit=crop",
                    "/_DSC0044.jpg",
                    "/_MG_0017.jpg",
                    "/_MG_2177.jpg",
                    "/Copy of DSC_1826.jpg"
                ].map((src, i) => (
                    <div key={i} className="relative flex-1 overflow-hidden group">
                        <img
                            src={src}
                            alt={`Background ${i}`}
                            className="w-full h-full object-cover brightness-[0.15] transition-all duration-700 group-hover:brightness-[0.25] group-hover:scale-105"
                            loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    </div>
                ))}
            </div>

            {/* Enhanced gradient overlays */}
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

            {/* Main content container */}
            <div className="relative z-10 text-center p-4 max-w-6xl mx-auto h-full flex flex-col justify-center">
                <div className="space-y-8">
                    {/* Enhanced main heading with modern effects */}
                    <div className="mb-8">
                        <MorphingText
                            className="font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight tracking-wide"
                            style={{
                                background: 'linear-gradient(135deg, #ff006e 0%, #8338ec 30%, #3a86ff 60%, #06ffa5 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                fontFamily: '"Orbitron", monospace, system-ui',
                                filter: 'drop-shadow(0 0 40px rgba(255, 0, 110, 0.4)) drop-shadow(0 0 80px rgba(131, 56, 236, 0.3))',
                                textShadow: '0 0 30px rgba(255, 0, 110, 0.5)'
                            }}
                            texts={texts}
                        />
                    </div>
                    
                    {/* Modern typewriter container with terminal styling */}
                    <div className="backdrop-blur-2xl bg-black/20 rounded-2xl border border-pink-500/20 px-6 py-6 hover:border-pink-400/40 transition-all duration-500 mx-auto max-w-4xl shadow-2xl hover:shadow-pink-500/20 group relative overflow-hidden">
                        {/* Terminal-like header */}
                        <div className="flex items-center gap-2 mb-4 opacity-60">
                            <div className="w-3 h-3 rounded-full bg-red-400"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                            <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            <span className="text-xs text-gray-400 ml-2 font-mono">pantheon_status.sh</span>
                        </div>
                        <div className="text-lg sm:text-xl md:text-2xl text-[#06ffa5] min-h-[3rem] flex items-center justify-center font-mono group-hover:text-cyan-300 transition-colors duration-300">
                            <TypeWriter messages={typewriterTexts} delay={40} pauseTime={2500} />
                        </div>
                        {/* Subtle animated border */}
                        <div className="absolute inset-0 rounded-2xl border border-pink-500/10 animate-pulse"></div>
                    </div>

                    {/* Modern countdown timer */}
                    <div className="flex justify-center gap-4 my-12">
                        {Object.entries(timeLeft).map(([unit, value], index) => (
                            <div
                                key={unit}
                                className="relative group"
                                style={{
                                    animation: `float ${2 + index * 0.2}s ease-in-out infinite`,
                                    animationDelay: `${index * 0.2}s`
                                }}
                            >
                                <div className="w-20 h-20 md:w-28 md:h-28 rounded-2xl backdrop-blur-2xl bg-black/30 border border-pink-500/20 flex flex-col items-center justify-center hover:border-pink-400/50 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-pink-500/30 group-hover:scale-110 relative overflow-hidden">
                                    <div 
                                        className="text-2xl md:text-3xl font-black group-hover:scale-105 transition-transform duration-300 relative z-10"
                                        style={{
                                            background: 'linear-gradient(135deg, #ff006e, #8338ec, #06ffa5)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                            fontFamily: '"Orbitron", monospace, system-ui',
                                            filter: 'drop-shadow(0 0 10px rgba(255, 0, 110, 0.8))'
                                        }}
                                    >
                                        {value.toString().padStart(2, '0')}
                                    </div>
                                    <div className="text-xs text-pink-200/80 uppercase tracking-widest font-bold font-mono relative z-10">
                                        {unit}
                                    </div>
                                    {/* Animated background glow */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-500/5 to-cyan-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Enhanced logo section */}
                    <div className="relative flex justify-center items-center">
                        <div className="relative flex h-[200px] w-[200px] md:h-[220px] md:w-[220px] flex-col items-center justify-center border border-pink-500/20 rounded-2xl bg-black/20 backdrop-blur-2xl shadow-2xl hover:border-pink-400/40 transition-all duration-500 group overflow-hidden hover:shadow-pink-500/30 hover:scale-105">
                            {/* Modern logo placeholder */}
                            <div 
                            className="w-24 md:w-28 h-24 md:h-28 rounded-2xl flex items-center justify-center text-white text-3xl md:text-4xl font-black group-hover:scale-110 transition-all duration-500 shadow-2xl relative overflow-hidden"
                            >
                                <span 
                                    className="relative z-10"
                                    style={{ 
                                        fontFamily: '"Orbitron", monospace, system-ui',
                                        textShadow: '0 0 20px rgba(255, 255, 255, 0.8)'
                                    }}
                                >
                                    <Image src="/pantheon_logo_purple.png" alt="P" width={96} height={96} />
                                </span>
                                {/* Animated shimmer effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                            </div>
                            <Ripple />
                            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-transparent to-cyan-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                    </div>

                    {/* Modern bottom message */}
                    <div className="backdrop-blur-2xl bg-black/20 rounded-2xl border border-pink-500/20 px-8 py-4 max-w-2xl mx-auto hover:border-pink-400/40 transition-all duration-500 shadow-xl hover:shadow-pink-500/20 group relative overflow-hidden">
                        <p 
                            className="text-pink-200 text-base md:text-lg opacity-90 group-hover:opacity-100 transition-opacity duration-300 font-medium"
                            style={{ fontFamily: '"Orbitron", system-ui' }}
                        >
                            Something incredible is brewing for{' '}
                            <span 
                                className="font-bold"
                                style={{
                                    background: 'linear-gradient(135deg, #ff006e, #06ffa5)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}
                            >
                                Pantheon 2025
                            </span>
                        </p>
                        {/* Subtle animated border */}
                        <div className="absolute inset-0 rounded-2xl border border-pink-500/10 animate-pulse"></div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes glitch {
                    0%, 100% { 
                        transform: translateX(0); 
                        filter: hue-rotate(0deg);
                    }
                    10% { 
                        transform: translateX(-2px); 
                        filter: hue-rotate(90deg);
                    }
                    20% { 
                        transform: translateX(2px); 
                        filter: hue-rotate(180deg);
                    }
                    30% { 
                        transform: translateX(-1px); 
                        filter: hue-rotate(270deg);
                    }
                    40% { 
                        transform: translateX(1px); 
                        filter: hue-rotate(360deg);
                    }
                    50% { 
                        transform: translateX(-0.5px); 
                        filter: hue-rotate(0deg);
                    }
                }

                @keyframes ripple-modern {
                    0% {
                        transform: scale(0.8);
                        opacity: 1;
                    }
                    50% {
                        transform: scale(1.5);
                        opacity: 0.5;
                    }
                    100% {
                        transform: scale(2.4);
                        opacity: 0;
                    }
                }

                @keyframes float {
                    0%, 100% { 
                        transform: translateY(0px) rotate(0deg); 
                    }
                    50% { 
                        transform: translateY(-10px) rotate(1deg); 
                    }
                }

                .animate-glitch {
                    animation: glitch 0.3s ease-in-out;
                }

                .scale-98 {
                    transform: scale(0.98);
                }

                .opacity-3 {
                    opacity: 0.03;
                }

                /* Enhanced blur effects */
                .backdrop-blur-2xl {
                    backdrop-filter: blur(40px);
                }

                /* Smooth font rendering */
                * {
                    -webkit-font-smoothing: antialiased;
                    -moz-osx-font-smoothing: grayscale;
                }
            `}</style>
        </div>
    );
}