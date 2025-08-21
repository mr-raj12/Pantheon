'use client';

import React from 'react';
import { Terminal, TypingAnimation } from '@/components/magicui/terminal';
import FaultyTerminal from '@/components/jsrepo/TerminalBG';

const HackQuestTracks = () => {
    return (
        <section id="tracks" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 text-white relative z-10">
            <div className="max-w-7xl mx-auto">
                {/* Matrix Code Environment Section */}
                <div className="mt-12 sm:mt-16 md:mt-24 mb-12 sm:mb-16 md:mb-20 relative">
                    {/* Section Header */}
                    <div className="text-center mb-8 sm:mb-12">
                        <h3 
                            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4"
                            style={{
                                fontFamily: 'var(--hackquest-font-primary)',
                                background: 'linear-gradient(135deg, #00f8f1 0%, #fe848f 100%)',
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}
                        >
                            ENTER THE MATRIX
                        </h3>
                        <p 
                            className="text-sm sm:text-base md:text-lg text-gray-400 max-w-2xl mx-auto"
                            style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                        >
                            Immerse yourself in the digital realm where code becomes reality
                        </p>
                    </div>

                    {/* Side Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-6 sm:mt-8 max-w-2xl mx-auto">
                        <div className="text-center">
                            <div 
                                className="text-xl sm:text-2xl font-bold mb-2 text-green-400"
                                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                            >
                                9999+
                            </div>
                            <div 
                                className="text-gray-400 text-xs sm:text-sm"
                                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                            >
                                CODE LINES
                            </div>
                        </div>
                        <div className="text-center">
                            <div 
                                className="text-xl sm:text-2xl font-bold mb-2 text-green-400"
                                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                            >
                                24/7
                            </div>
                            <div 
                                className="text-gray-400 text-xs sm:text-sm"
                                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                            >
                                UPTIME
                            </div>
                        </div>
                        <div className="text-center">
                            <div 
                                className="text-xl sm:text-2xl font-bold mb-2 text-green-400"
                                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                            >
                                ∞
                            </div>
                            <div 
                                className="text-gray-400 text-xs sm:text-sm"
                                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                            >
                                POSSIBILITIES
                            </div>
                        </div>
                    </div>
                </div>

                {/* Live Coding Challenge Terminal */}
                <div className="mt-12 sm:mt-16 md:mt-20 flex justify-center">
                    <div className="max-w-4xl w-full">
                        <h3 
                            className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 sm:mb-8"
                            style={{
                                fontFamily: 'var(--hackquest-font-primary)',
                                background: 'linear-gradient(135deg, #fff9cb 0%, #00f8f1 100%)',
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}
                        >
                            <span className="hidden sm:inline">PREVIEW: LIVE CODING CHALLENGE</span>
                            <span className="sm:hidden">CODING CHALLENGE</span>
                        </h3>
                        <div className="terminal-container overflow-x-auto">
                            <Terminal 
                                className="shadow-2xl border-2 border-[#00f8f1] bg-transparent backdrop-blur-md text-white max-w-4xl w-full mx-auto min-w-[320px]"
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
                                    {`hackquest@pantheon:~$ Prize Pool: ₹1,00,000+ | Time Limit: 24 hours`}
                                </TypingAnimation>
                                <TypingAnimation duration={25} className="text-green-400">
                                    {`hackquest@pantheon:~$ Ready to code? Let's hack the future! 🚀`}
                                </TypingAnimation>
                            </Terminal>
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center mt-12 sm:mt-16 md:mt-20">
                    <p
                        className="text-sm sm:text-base md:text-lg text-gray-400 my-6 sm:my-8 mt-6 sm:mt-9"
                        style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                    >
                        Can&apos;t decide? You can switch tracks during the event!
                    </p>
                    <button
                        className="px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base md:text-lg font-bold text-black rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
                        style={{
                            background: 'linear-gradient(135deg, #fff9cb 0%, #ffbd1e 100%)',
                            fontFamily: 'var(--hackquest-font-primary)',
                            boxShadow: '0 0 20px rgba(255, 249, 203, 0.3)'
                        }}
                    >
                        <span className="hidden sm:inline">REGISTER FOR HACKQUEST</span>
                        <span className="sm:hidden">REGISTER NOW</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HackQuestTracks;