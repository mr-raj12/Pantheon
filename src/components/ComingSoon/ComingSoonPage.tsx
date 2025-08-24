"use client";
import React, { JSX, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MorphingText } from "@/components/magicui/morphing-text"
import { Ripple } from "@/components/magicui/ripple";
import TypeWriter from "@/components/ui/typewriter";
import RouteLayout from "../Layout/RouteLayout";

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
        <RouteLayout>
        <div className="w-full relative overflow-hidden">
            {/* Main content container with Pantheon styling */}
            <div className="relative z-10 text-center space-y-8 p-6 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <h1>
                        <MorphingText
                            className="font-bold mb-4 text-5xl md:text-6xl"
                            style={{
                                backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,255,0) 0, rgba(178,102,255,0.8) 90vh, rgba(178,102,255,1) 120vh, rgba(255,102,178,0.8) 150vh)`,
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                                fontFamily: "pricedown"
                            }}
                            texts={texts}
                        />
                    </h1>
                    <div className="backdrop-blur-xl bg-white/5 rounded-2xl border border-[#ff6b9d]/20 px-6 py-4">
                        <p className="text-xl text-[#ffb0c4] h-16 flex items-center justify-center" style={{fontFamily: "pricedown"}}>
                            <TypeWriter messages={typewriterTexts} delay={50} pauseTime={3000} />
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-4"
                >
                    {Object.entries(timeLeft).map(([unit, value], index) => (
                        <motion.div
                            key={unit}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 + 0.4 }}
                            className="w-24 h-24 md:w-28 md:h-28 rounded-xl backdrop-blur-xl bg-white/5 border border-[#ff6b9d]/20 flex flex-col items-center justify-center hover:border-[#ff6b9d]/40 transition-all duration-300 group hover:shadow-lg hover:shadow-[#ff6b9d]/25"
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
                            <div className="text-xs text-[#ffb0c4]/70 uppercase tracking-wider mt-1" style={{fontFamily: "pricedown"}}>
                                {unit}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    className="relative flex justify-center items-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <div className="relative flex h-[200px] w-[200px] md:h-[250px] md:w-[250px] flex-col items-center justify-center border border-[#ff6b9d]/20 rounded-2xl bg-white/5 backdrop-blur-xl shadow-xl hover:border-[#ff6b9d]/40 transition-all duration-300 group overflow-hidden hover:shadow-lg hover:shadow-[#ff6b9d]/25">
                        <motion.img
                            src="/pantheon/pantheon_Emblem_White.png"
                            alt="Pantheon Logo"
                            className="w-32 md:w-40 mx-auto opacity-60 group-hover:opacity-100 transition-all duration-300 relative z-10 drop-shadow-2xl transform group-hover:scale-110"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 0.6, scale: 1 }}
                            transition={{ duration: 0.8 }}
                        />
                        <Ripple />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#ff6b9d]/10 via-transparent to-[#ff6b9d]/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                </motion.div>

                {/* Additional pantheon themed message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="backdrop-blur-xl bg-white/5 rounded-xl border border-[#ff6b9d]/20 px-6 py-4 max-w-2xl mx-auto"
                >
                    <p className="text-[#ffb0c4] text-lg opacity-80" style={{fontFamily: "pricedown"}}>
                        Something incredible is brewing for Pantheon 2025
                    </p>
                </motion.div>
            </div>
        </div>
    </RouteLayout>
  );
}