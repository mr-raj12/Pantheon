'use client';

import React from 'react';
import { Terminal, TypingAnimation } from '@/components/magicui/terminal';

const HackQuestTracks = () => {
    const tracks = [
        {
            title: 'AI & MACHINE LEARNING',
            description: 'Explore the frontiers of artificial intelligence and create intelligent solutions that can change the world.',
            icon: '🤖',
            gradient: 'linear-gradient(135deg, #00f8f1 0%, #ffbd1e 100%)',
            borderColor: 'rgba(0, 248, 241, 0.3)'
        },
        {
            title: 'WEB3 & BLOCKCHAIN',
            description: 'Build decentralized applications and explore the future of digital ownership and finance.',
            icon: '⛓️',
            gradient: 'linear-gradient(135deg, #ffbd1e 0%, #fe848f 100%)',
            borderColor: 'rgba(255, 189, 30, 0.3)'
        },
        {
            title: 'CYBERSECURITY',
            description: 'Protect the digital realm by creating innovative security solutions and ethical hacking tools.',
            icon: '🛡️',
            gradient: 'linear-gradient(135deg, #fe848f 0%, #00f8f1 100%)',
            borderColor: 'rgba(254, 132, 143, 0.3)'
        },
        {
            title: 'MOBILE & IOT',
            description: 'Connect the physical and digital worlds through mobile apps and Internet of Things solutions.',
            icon: '📱',
            gradient: 'linear-gradient(135deg, #00f8f1 0%, #fe848f 100%)',
            borderColor: 'rgba(0, 248, 241, 0.3)'
        },
        {
            title: 'FINTECH',
            description: 'Revolutionize financial services with innovative solutions for payments, lending, and wealth management.',
            icon: '💰',
            gradient: 'linear-gradient(135deg, #ffbd1e 0%, #00f8f1 100%)',
            borderColor: 'rgba(255, 189, 30, 0.3)'
        },
        {
            title: 'SUSTAINABILITY',
            description: 'Create technology solutions that help solve climate change and environmental challenges.',
            icon: '🌱',
            gradient: 'linear-gradient(135deg, #fe848f 0%, #ffbd1e 100%)',
            borderColor: 'rgba(254, 132, 143, 0.3)'
        }
    ];

    return (
        <section id="tracks" className="py-20 px-6 bg-black/90 text-white relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16"
                    style={{
                        background: 'rgba(0, 0, 0, 0.8)',
                        padding: '2rem',
                        borderRadius: '1rem',
                        backdropFilter: 'blur(10px)'
                    }}
                >
                    <h2
                        className="text-4xl md:text-6xl font-bold mb-6"
                        style={{
                            fontFamily: '"Martian Mono", monospace',
                            background: 'linear-gradient(135deg, #fff9cb 0%, #00f8f1 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}
                    >
                        MISSION TRACKS
                    </h2>
                    <p
                        className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
                        style={{ fontFamily: '"Martian Mono", monospace' }}
                    >
                        Choose your mission path and embark on a journey to solve real-world challenges
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tracks.map((track, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-lg border transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
                            style={{
                                background: 'rgba(0, 0, 0, 0.3)',
                                border: `1px solid ${track.borderColor}`,
                                backdropFilter: 'blur(10px)'
                            }}
                        >
                            <div className="text-center mb-6">
                                <div
                                    className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center text-4xl transition-all duration-300 group-hover:scale-110"
                                    style={{
                                        background: track.gradient,
                                        boxShadow: `0 0 30px ${track.borderColor}`
                                    }}
                                >
                                    {track.icon}
                                </div>
                                <h3
                                    className="text-xl font-bold mb-4"
                                    style={{
                                        color: '#fff9cb',
                                        fontFamily: '"Martian Mono", monospace'
                                    }}
                                >
                                    {track.title}
                                </h3>
                            </div>

                            <p
                                className="text-gray-300 text-center text-sm leading-relaxed"
                                style={{ fontFamily: '"Martian Mono", monospace' }}
                            >
                                {track.description}
                            </p>

                            <div className="mt-6 text-center">
                                <button
                                    className="px-6 py-2 text-sm font-bold text-black rounded-lg transition-all duration-300 hover:scale-105"
                                    style={{
                                        background: track.gradient,
                                        fontFamily: '"Martian Mono", monospace'
                                    }}
                                >
                                    EXPLORE TRACK
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Live Coding Challenge Terminal */}
                <div className="mt-20 flex justify-center">
                    <div className="max-w-4xl w-full">
                        <h3 
                            className="text-3xl font-bold text-center mb-8"
                            style={{
                                fontFamily: '"Martian Mono", monospace',
                                background: 'linear-gradient(135deg, #fff9cb 0%, #00f8f1 100%)',
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}
                        >
                            PREVIEW: LIVE CODING CHALLENGE
                        </h3>
                        <Terminal 
                            className="shadow-2xl border-2 border-[#00f8f1] bg-black/90 text-white max-w-4xl w-full mx-auto"
                            sequence={true}
                            startOnView={true}
                        >
                            <TypingAnimation duration={40} className="text-green-400">
                                {`hackquest@pantheon:~$ Starting HackQuest 2025 Challenge...`}
                            </TypingAnimation>
                            <TypingAnimation duration={30} className="text-cyan-400">
                                {`hackquest@pantheon:~$ Loading problem statement...`}
                            </TypingAnimation>
                            <TypingAnimation duration={25} className="text-white">
                                {`hackquest@pantheon:~$ Challenge: Build a smart city traffic optimization system`}
                            </TypingAnimation>
                            <TypingAnimation duration={35} className="text-yellow-400">
                                {`hackquest@pantheon:~$ Technologies: AI/ML, Real-time data processing, IoT sensors`}
                            </TypingAnimation>
                            <TypingAnimation duration={30} className="text-pink-400">
                                {`hackquest@pantheon:~$ Prize Pool: ₹1,00,000+ | Time Limit: 48 hours`}
                            </TypingAnimation>
                            <TypingAnimation duration={25} className="text-green-400">
                                {`hackquest@pantheon:~$ Ready to code? Let's hack the future! 🚀`}
                            </TypingAnimation>
                        </Terminal>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center mt-16">
                    <p
                        className="text-lg text-gray-400 mb-8"
                        style={{ fontFamily: '"Martian Mono", monospace' }}
                    >
                        Can&apos;t decide? You can switch tracks during the event!
                    </p>
                    <button
                        className="px-8 py-4 text-lg font-bold text-black rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
                        style={{
                            background: 'linear-gradient(135deg, #fff9cb 0%, #ffbd1e 100%)',
                            fontFamily: '"Martian Mono", monospace',
                            boxShadow: '0 0 20px rgba(255, 249, 203, 0.3)'
                        }}
                    >
                        REGISTER FOR HACKQUEST
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HackQuestTracks;
