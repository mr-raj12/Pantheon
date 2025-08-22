'use client';

import { forwardRef, useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

interface TimelineSectionProps {
    id?: string;
}

const TimelineSection = forwardRef<HTMLElement, TimelineSectionProps>(
    ({ id = 'timeline' }, ref) => {
        const containerRef = useRef<HTMLDivElement>(null);
        const timelineEvents = [
            {
                time: "09:00 AM",
                title: "REGISTRATION & CHECK-IN",
                description: "Welcome to Pantheon. Get your credentials and Kits.",
                date: "Day 1 - September 6",
                type: "registration",
                icon: "🎯"
            },
            {
                time: "10:30 AM",
                title: "OPENING CEREMONY",
                description: "Grand kickoff with keynote speakers and mission briefing.",
                date: "Day 1 - September 6",
                type: "ceremony",
                icon: "🚀"
            },
            {
                time: "12:00 PM",
                title: "TEAM FORMATION",
                description: "Assemble your crew and choose your mission track.",
                date: "Day 1 - September 6",
                type: "networking",
                icon: "👥"
            },
            {
                time: "01:00 PM",
                title: "HACKING BEGINS",
                description: "Start your engines! 24 hours of non-stop coding begins.",
                date: "Day 1 - September 6",
                type: "coding",
                icon: "💻"
            },
            {
                time: "06:00 PM",
                title: "DINNER BREAK",
                description: "Fuel up for the long night ahead",
                date: "Day 1 - September 6",
                type: "break",
                icon: "🍕"
            },
            {
                time: "12:00 AM",
                title: "MIDNIGHT ENERGY",
                description: "Late night snacks and energy drinks for night owls.",
                date: "Day 2 - September 6",
                type: "break",
                icon: "☕"
            },
            {
                time: "01:00 AM",
                title: "FINAL SPRINT",
                description: "Last chance to polish your submission.",
                date: "Day 2 - September 7",
                type: "coding",
                icon: "⚡"
            },
            {
                time: "08:00 AM",
                title: "BREAKFAST",
                description: "Morning fuel for fresh minds.",
                date: "Day 2 - September 7",
                type: "break",
                icon: "🥐"
            },
            {
                time: "1:00 PM",
                title: "SUBMISSION DEADLINE",
                description: "Time's up! Submit your projects.",
                date: "Day 2 - September 7",
                type: "deadline",
                icon: "📤"
            },
            {
                time: "02:00 PM",
                title: "PROJECT SHOWCASE",
                description: "Teams present their solutions to judges.",
                date: "Day 2 - September 7",
                type: "presentation",
                icon: "🎤"
            },
            {
                time: "08:00 PM",
                title: "AWARDS & CLOSING",
                description: "Winners announced and celebration begins!",
                date: "Day 2 - September 7",
                type: "ceremony",
                icon: "🏆"
            }
        ];

        useGSAP(() => {
            const timelineCards = containerRef.current?.querySelectorAll('.timeline-event-card');
            
            if (timelineCards) {
                // Set initial state for all cards
                gsap.set(timelineCards, {
                    opacity: 0,
                    y: 50,
                    scale: 0.8
                });

                // Animate each card when it comes into view
                timelineCards.forEach((card, index) => {
                    gsap.to(card, {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 80%',
                            end: 'bottom 20%',
                            toggleActions: 'play none none reverse'
                        }
                    });
                });
            }
        }, []);

        const getEventColor = (type: string) => {
            switch (type) {
                case 'registration': return '#ff6b9d';
                case 'ceremony': return '#4ecdc4';
                case 'networking': return '#45b7d1';
                case 'coding': return '#96ceb4';
                case 'workshop': return '#ffeaa7';
                case 'break': return '#fd79a8';
                case 'mentoring': return '#a29bfe';
                case 'deadline': return '#e17055';
                case 'presentation': return '#00b894';
                default: return '#74b9ff';
            }
        };

        return (
            <section
                id={id}
                ref={ref}
                className="min-h-screen w-full relative flex flex-col overflow-hidden"
                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
            >
                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 z-1 bg-transparent"></div>

                {/* Content */}
                <div className="relative z-30 container mx-auto px-6 py-16">
                    {/* Header */}
                    <div className="text-center mb-16">
                                                <h1 
                            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold uppercase tracking-wider mb-8"
                            style={{
                                fontFamily: 'var(--hackquest-font-primary)',
                                background: 'linear-gradient(45deg, #ff6b9d, #4ecdc4, #45b7d1)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                textShadow: '0 0 30px rgba(255, 107, 157, 0.3)',
                                filter: 'drop-shadow(0 0 20px rgba(78, 205, 196, 0.2))'
                            }}
                        >
                            MISSION TIMELINE
                        </h1>
                        <div className="w-32 sm:w-40 lg:w-48 h-1 bg-gradient-to-r from-[#ff6b9d] to-[#4ecdc4] mx-auto mb-8"></div>
                        <p className="text-xl sm:text-2xl md:text-3xl text-white/80 max-w-4xl mx-auto leading-relaxed">
                            Your complete guide to the <span className="text-[#4ecdc4] font-bold">24-hour adventure</span> through BIT MESRA&apos;s digital underworld
                        </p>
                    </div>

                    {/* Timeline Container */}
                    <div ref={containerRef} className="max-w-6xl mx-auto">
                        <div className="relative">
                            {/* Central Timeline Line */}
                            <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#ff6b9d] via-[#4ecdc4] to-[#45b7d1] rounded-full"></div>

                            {/* Timeline Events */}
                            <div className="space-y-12">
                                {timelineEvents.map((event, index) => (
                                    <div key={index} className={`flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                                        <div className={`w-full max-w-md ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                                            {/* Event Card */}
                                            <div
                                                className="timeline-event-card bg-transparent backdrop-blur-md border-2 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl relative shadow-xl"
                                                style={{
                                                    borderColor: getEventColor(event.type),
                                                    boxShadow: `0 0 40px ${getEventColor(event.type)}30, 0 10px 30px rgba(0,0,0,0.3)`,
                                                    background: `linear-gradient(135deg, ${getEventColor(event.type)}10, transparent)`
                                                }}
                                            >
                                                {/* Event Icon */}
                                                <div
                                                    className="absolute -top-4 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold text-black"
                                                    style={{
                                                        backgroundColor: getEventColor(event.type),
                                                        left: index % 2 === 0 ? 'auto' : '-24px',
                                                        right: index % 2 === 0 ? '-24px' : 'auto',
                                                        boxShadow: `0 0 20px ${getEventColor(event.type)}50`
                                                    }}
                                                >
                                                    {event.icon}
                                                </div>

                                                {/* Date Badge */}
                                                <div
                                                    className="inline-block px-3 py-1 rounded-full text-xs font-bold text-black mb-3"
                                                    style={{ backgroundColor: getEventColor(event.type) }}
                                                >
                                                    {event.date}
                                                </div>

                                                {/* Time */}
                                                <div
                                                    className="text-2xl font-bold mb-2"
                                                    style={{
                                                        color: getEventColor(event.type),
                                                        fontFamily: 'var(--hackquest-font-primary)'
                                                    }}
                                                >
                                                    {event.time}
                                                </div>

                                                {/* Title */}
                                                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">
                                                    {event.title}
                                                </h3>

                                                {/* Description */}
                                                <p className="text-gray-300 text-sm leading-relaxed">
                                                    {event.description}
                                                </p>

                                                {/* Arrow pointing to timeline */}
                                                <div
                                                    className=" absolute top-1/2 transform -translate-y-1/2 w-0 h-0"
                                                    style={{
                                                        left: index % 2 === 0 ? '100%' : 'auto',
                                                        right: index % 2 === 0 ? 'auto' : '100%',
                                                        borderTop: '10px solid transparent',
                                                        borderBottom: '10px solid transparent',
                                                        borderLeft: index % 2 === 0 ? `10px solid ${getEventColor(event.type)}` : 'none',
                                                        borderRight: index % 2 === 0 ? 'none' : `10px solid ${getEventColor(event.type)}`,
                                                    }}
                                                ></div>
                                            </div>
                                        </div>

                                        {/* Timeline Node */}
                                        <div
                                            className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full border-4 border-white z-10"
                                            style={{ backgroundColor: getEventColor(event.type) }}
                                        ></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="text-center mt-20">
                        <div className="bg-transparent backdrop-blur-md border-2 border-[#4ecdc4] rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl" style={{ boxShadow: '0 0 50px rgba(78, 205, 196, 0.3), 0 10px 40px rgba(0,0,0,0.3)' }}>
                            <h3 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'var(--hackquest-font-primary)' }}>
                                READY TO JOIN THE HEIST?
                            </h3>
                            <p className="text-gray-300 mb-6">
                                Register now and be part of the most epic hackathon in BIT MESRA!
                            </p>
                            <button
                                className="px-8 py-4 bg-gradient-to-r from-[#ff6b9d] to-[#4ecdc4] text-black font-bold text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
                                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                            >
                                REGISTERATION STARTING SOON
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        );
    }
);

TimelineSection.displayName = 'TimelineSection';

export default TimelineSection;
