'use client';

import { forwardRef } from 'react';
import Hyperspeed from '@/app/components/Hyperspeed/Hyperspeed';

interface TimelineSectionProps {
    id?: string;
}

const TimelineSection = forwardRef<HTMLElement, TimelineSectionProps>(
    ({ id = 'timeline' }, ref) => {
        const timelineEvents = [
            {
                time: "09:00 AM",
                title: "REGISTRATION & CHECK-IN",
                description: "Welcome to Vice City. Get your credentials and swag bags.",
                date: "Day 1 - September 5",
                type: "registration",
                icon: "🎯"
            },
            {
                time: "10:30 AM",
                title: "OPENING CEREMONY",
                description: "Grand kickoff with keynote speakers and mission briefing.",
                date: "Day 1 - September 5",
                type: "ceremony",
                icon: "🚀"
            },
            {
                time: "12:00 PM",
                title: "TEAM FORMATION",
                description: "Assemble your crew and choose your mission track.",
                date: "Day 1 - September 5",
                type: "networking",
                icon: "👥"
            },
            {
                time: "01:00 PM",
                title: "HACKING BEGINS",
                description: "Start your engines! 48 hours of non-stop coding begins.",
                date: "Day 1 - September 5",
                type: "coding",
                icon: "💻"
            },
            {
                time: "03:00 PM",
                title: "WORKSHOP: AI FUNDAMENTALS",
                description: "Learn cutting-edge AI techniques from industry experts.",
                date: "Day 1 - September 5",
                type: "workshop",
                icon: "🤖"
            },
            {
                time: "06:00 PM",
                title: "DINNER BREAK",
                description: "Fuel up for the long night ahead.",
                date: "Day 1 - September 5",
                type: "break",
                icon: "🍕"
            },
            {
                time: "08:00 PM",
                title: "WORKSHOP: BLOCKCHAIN BASICS",
                description: "Dive into Web3 and decentralized applications.",
                date: "Day 1 - September 5",
                type: "workshop",
                icon: "⛓️"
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
                time: "08:00 AM",
                title: "BREAKFAST",
                description: "Morning fuel for fresh minds.",
                date: "Day 2 - September 6",
                type: "break",
                icon: "🥐"
            },
            {
                time: "10:00 AM",
                title: "MENTOR SESSIONS",
                description: "Get guidance from industry veterans.",
                date: "Day 2 - September 6",
                type: "mentoring",
                icon: "🎓"
            },
            {
                time: "01:00 PM",
                title: "FINAL SPRINT",
                description: "Last chance to polish your submission.",
                date: "Day 2 - September 6",
                type: "coding",
                icon: "⚡"
            },
            {
                time: "05:00 PM",
                title: "SUBMISSION DEADLINE",
                description: "Time's up! Submit your projects.",
                date: "Day 2 - September 6",
                type: "deadline",
                icon: "📤"
            },
            {
                time: "06:00 PM",
                title: "PROJECT SHOWCASE",
                description: "Teams present their solutions to judges.",
                date: "Day 2 - September 6",
                type: "presentation",
                icon: "🎤"
            },
            {
                time: "08:00 PM",
                title: "AWARDS & CLOSING",
                description: "Winners announced and celebration begins!",
                date: "Day 2 - September 6",
                type: "ceremony",
                icon: "🏆"
            }
        ];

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
            >
                {/* Full Hyperspeed Background Effect */}
                {/* <div className="absolute inset-0 z-0 w-full h-full">
                    <Hyperspeed
                        effectOptions={{
                            onSpeedUp: () => { },
                            onSlowDown: () => { },
                            distortion: 'turbulentDistortion',
                            length: 400,
                            roadWidth: 12,
                            islandWidth: 3,
                            lanesPerRoad: 4,
                            fov: 85,
                            fovSpeedUp: 120,
                            speedUp: 1.8,
                            carLightsFade: 0.6,
                            totalSideLightSticks: 30,
                            lightPairsPerRoadWay: 50,
                            shoulderLinesWidthPercentage: 0.08,
                            brokenLinesWidthPercentage: 0.12,
                            brokenLinesLengthPercentage: 0.6,
                            lightStickWidth: [0.15, 0.6],
                            lightStickHeight: [1.5, 2.0],
                            movingAwaySpeed: [70, 100],
                            movingCloserSpeed: [-140, -180],
                            carLightsLength: [400 * 0.04, 400 * 0.25],
                            carLightsRadius: [0.06, 0.16],
                            carWidthPercentage: [0.35, 0.55],
                            carShiftX: [-0.9, 0.9],
                            carFloorSeparation: [0, 6],
                            colors: {
                                roadColor: 0x0a0a0a,
                                islandColor: 0x0c0c0c,
                                background: 0x000000,
                                shoulderLines: 0x4ecdc4,
                                brokenLines: 0xff6b9d,
                                leftCars: [0xff6b9d, 0x4ecdc4, 0x45b7d1],
                                rightCars: [0x4ecdc4, 0xff6b9d, 0x45b7d1],
                                sticks: 0x4ecdc4,
                            }
                        }}
                    />
                </div> */}

                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 z-1 bg-black/40"></div>

                {/* Content */}
                <div className="relative z-30 container mx-auto px-6 py-16">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h1
                            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold uppercase tracking-wider mb-8"
                            style={{
                                fontFamily: 'Pricedown, sans-serif',
                                background: 'linear-gradient(45deg, #ff6b9d, #4ecdc4, #45b7d1)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                filter: 'drop-shadow(0 0 20px rgba(255, 107, 157, 0.3))',
                            }}
                        >
                            TIMELINE
                        </h1>
                        <div className="w-32 sm:w-40 lg:w-48 h-1 bg-gradient-to-r from-[#ff6b9d] to-[#4ecdc4] mx-auto mb-8"></div>
                        <p className="text-xl sm:text-2xl md:text-3xl text-white/80 max-w-4xl mx-auto leading-relaxed">
                            Your complete guide to the <span className="text-[#4ecdc4] font-bold">48-hour adventure</span> through Vice City&apos;s digital underworld
                        </p>
                    </div>

                    {/* Timeline Container */}
                    <div className="max-w-6xl mx-auto">
                        <div className="relative">
                            {/* Central Timeline Line */}
                            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#ff6b9d] via-[#4ecdc4] to-[#45b7d1] rounded-full"></div>

                            {/* Timeline Events */}
                            <div className="space-y-12">
                                {timelineEvents.map((event, index) => (
                                    <div key={index} className={`flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                                        <div className={`w-full max-w-md ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                                            {/* Event Card */}
                                            <div
                                                className="bg-black/80 backdrop-blur-md border-2 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl relative shadow-xl"
                                                style={{
                                                    borderColor: getEventColor(event.type),
                                                    boxShadow: `0 0 40px ${getEventColor(event.type)}30, 0 10px 30px rgba(0,0,0,0.5)`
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
                                                        fontFamily: 'Pricedown, sans-serif'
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
                                                    className="absolute top-1/2 transform -translate-y-1/2 w-0 h-0"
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
                                            className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full border-4 border-white z-10"
                                            style={{ backgroundColor: getEventColor(event.type) }}
                                        ></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="text-center mt-20">
                        <div className="bg-black/80 backdrop-blur-md border-2 border-[#4ecdc4] rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl" style={{ boxShadow: '0 0 50px rgba(78, 205, 196, 0.3), 0 10px 40px rgba(0,0,0,0.6)' }}>
                            <h3 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Pricedown, sans-serif' }}>
                                READY TO JOIN THE HEIST?
                            </h3>
                            <p className="text-gray-300 mb-6">
                                Register now and be part of the most epic hackathon in Vice City!
                            </p>
                            <button
                                className="px-8 py-4 bg-gradient-to-r from-[#ff6b9d] to-[#4ecdc4] text-black font-bold text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
                                style={{ fontFamily: 'Pricedown, sans-serif' }}
                            >
                                REGISTER NOW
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
