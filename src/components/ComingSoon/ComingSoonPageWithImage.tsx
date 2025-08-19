"use client";
import React, { JSX, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MorphingText } from "@/components/magicui/morphing-text"
import { Ripple } from "@/components/magicui/ripple";
import TypeWriter from "@/components/ui/typewriter";
import Image from 'next/image';

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export default function ComingSoonPage(): JSX.Element {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    const texts: string[] = ["Stay Tuned!", "Pantheon 2025", "Coming Soon", "Get Ready!"];

    useEffect(() => {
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

    return (
        <div className="h-screen relative overflow-hidden flex items-center justify-center">
            {/* Background with Pantheon logo watermark */}
            <div
                className="w-full h-full absolute inset-0 bg-no-repeat bg-center"
                style={{
                    backgroundImage: "url('/logo_white.svg')",
                    backgroundSize: "50vh",
                    backgroundPosition: "50% 50%",
                    opacity: 0.03,
                }}
            />

            {/* Hero images grid - optimized for screen fit */}
            <div className="w-full h-full absolute inset-0 flex">
                {[
                    "/Copy of DSC_1826.jpg",
                    "/_MG_0017.jpg",
                    "/_DSC0044.jpg",
                    "/_MG_2177.jpg",
                ].map((src, i) => (
                    <div key={i} className="relative flex-1 overflow-hidden">
                        <Image
                            src={src}
                            alt={`Background ${i}`}
                            fill
                            className="object-cover brightness-[0.15] transition-all duration-700"
                            draggable={false}
                        />
                    </div>
                ))}
            </div>

            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Decorative gradient overlay */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `radial-gradient(circle at 50% 50%, transparent 0%, rgba(157,47,106,0.1) 70%, rgba(32,31,66,0.2) 100%)`
                }}
            />

            {/* Main content container with proper spacing for one screen */}
            <div className="relative z-10 text-center p-4 max-w-6xl mx-auto h-full flex flex-col justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    {/* Main heading - reduced size for better fit */}
                    <div className="mb-6">
                        <MorphingText
                            className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight"
                            style={{
                                backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,255,0) 0, rgba(178,102,255,0.8) 90vh, rgba(178,102,255,1) 120vh, rgba(255,102,178,0.8) 150vh)`,
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                                fontFamily: "pricedown"
                            }}
                            texts={texts}
                        />
                    </div>
                    
                    {/* Typewriter container - reduced padding */}
                    <div className="backdrop-blur-xl bg-white/5 rounded-xl border border-[#ff6b9d]/20 px-6 py-4 hover:border-[#ff6b9d]/40 transition-all duration-300 mx-auto max-w-3xl">
                        <div className="text-lg sm:text-xl md:text-2xl text-[#ffb0c4] h-12 flex items-center justify-center" style={{ fontFamily: "pricedown" }}>
                            <TypeWriter messages={typewriterTexts} delay={50} pauseTime={3000} />
                        </div>
                    </div>
                </motion.div>

                {/* Countdown timer - compact design */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex justify-center gap-4 my-8"
                >
                    {Object.entries(timeLeft).map(([unit, value], index) => (
                        <motion.div
                            key={unit}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 + 0.4 }}
                            className="w-20 h-20 md:w-24 md:h-24 rounded-xl backdrop-blur-xl bg-white/5 border border-[#ff6b9d]/20 flex flex-col items-center justify-center hover:border-[#ff6b9d]/40 transition-all duration-300 group hover:shadow-lg hover:shadow-[#ff6b9d]/25 hover:scale-105"
                        >
                            <div 
                                className="text-2xl md:text-3xl font-bold group-hover:scale-110 transition-transform duration-300"
                                style={{
                                    backgroundImage: `linear-gradient(45deg, #ff6b9d, #b266ff, #ff66b2)`,
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                    fontFamily: "pricedown"
                                }}
                            >
                                {value}
                            </div>
                            <div className="text-xs text-[#ffb0c4]/70 uppercase tracking-wider" style={{fontFamily: "pricedown"}}>
                                {unit}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Logo section - compact design */}
                <motion.div
                    className="relative flex justify-center items-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <div className="relative flex h-[180px] w-[180px] md:h-[200px] md:w-[200px] flex-col items-center justify-center border border-[#ff6b9d]/20 rounded-xl bg-white/5 backdrop-blur-xl shadow-xl hover:border-[#ff6b9d]/40 transition-all duration-300 group overflow-hidden hover:shadow-lg hover:shadow-[#ff6b9d]/25">
                        <motion.img
                            src="/pantheon_logo_purple.png"
                            alt="Pantheon Logo"
                            className="w-32 md:w-36 mx-auto opacity-60 group-hover:opacity-100 transition-all duration-300 relative z-10 drop-shadow-2xl transform group-hover:scale-110"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 0.6, scale: 1 }}
                            transition={{ duration: 0.8 }}
                        />
                        <Ripple />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#ff6b9d]/10 via-transparent to-[#ff6b9d]/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                </motion.div>

                {/* Bottom message - reduced spacing */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="backdrop-blur-xl bg-white/5 rounded-lg border border-[#ff6b9d]/20 px-6 py-3 max-w-xl mx-auto hover:border-[#ff6b9d]/40 transition-all duration-300 mt-6"
                >
                    <p className="text-[#ffb0c4] text-base md:text-lg opacity-80" style={{fontFamily: "pricedown"}}>
                        Something incredible is brewing for Pantheon 2025
                    </p>
                </motion.div>
            </div>
        </div>
    );
}