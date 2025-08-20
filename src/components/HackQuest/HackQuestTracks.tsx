'use client';

import React from 'react';
import { Terminal, TypingAnimation } from '@/components/magicui/terminal';
import FaultyTerminal from '@/components/jsrepo/TerminalBG';

const HackQuestTracks = () => {
    return (
        <section id="tracks" className="py-20 px-6 text-white relative z-10">
            <div className="max-w-7xl mx-auto">
                {/* Matrix Code Environment Section */}
                <div className="mt-24 mb-20 relative">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <h3 
                            className="text-3xl md:text-4xl font-bold mb-4"
                            style={{
                                fontFamily: '"Martian Mono", monospace',
                                background: 'linear-gradient(135deg, #00f8f1 0%, #fe848f 100%)',
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}
                        >
                            ENTER THE MATRIX
                        </h3>
                        <p 
                            className="text-lg text-gray-400 max-w-2xl mx-auto"
                            style={{ fontFamily: '"Martian Mono", monospace' }}
                        >
                            Immerse yourself in the digital realm where code becomes reality
                        </p>
                    </div>

                    {/* FaultyTerminal Container */}
                    {/* <div className="relative overflow-hidden rounded-2xl border border-green-500/30 bg-black/20 backdrop-blur-sm">
                        <div style={{ width: '100%', height: '600px', position: 'relative' }}>
                            <FaultyTerminal
                                scale={1.5}
                                gridMul={[2, 1]}
                                digitSize={1.2}
                                timeScale={1}
                                pause={false}
                                scanlineIntensity={1}
                                glitchAmount={1}
                                flickerAmount={1}
                                noiseAmp={1}
                                chromaticAberration={0}
                                dither={0}
                                curvature={0}
                                tint="#00ff41"
                                mouseReact={true}
                                mouseStrength={0.5}
                                pageLoadAnimation={false}
                                brightness={1}
                            />
                        </div>
                        
                        {/* Overlay Text */}
                        {/* <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="text-center bg-black/80 p-8 rounded-xl border border-green-500/20">
                                <h4 
                                    className="text-2xl font-bold mb-4 text-green-400"
                                    style={{ fontFamily: '"Martian Mono", monospace' }}
                                >
                                    SYSTEM STATUS: ACTIVE
                                </h4>
                                <p 
                                    className="text-green-300/80 text-sm"
                                    style={{ fontFamily: '"Martian Mono", monospace' }}
                                >
                                    Neural pathways initialized • Code streams flowing • Reality.exe loading...
                                </p>
                                <div className="flex justify-center gap-2 mt-4">
                                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-200"></div>
                                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-400"></div>
                                </div>
                            </div>
                        </div>
                    </div> */}

                    {/* Side Stats */}
                    <div className="grid grid-cols-3 gap-8 mt-8 max-w-2xl mx-auto">
                        <div className="text-center">
                            <div 
                                className="text-2xl font-bold mb-2 text-green-400"
                                style={{ fontFamily: '"Martian Mono", monospace' }}
                            >
                                9999+
                            </div>
                            <div 
                                className="text-gray-400 text-sm"
                                style={{ fontFamily: '"Martian Mono", monospace' }}
                            >
                                CODE LINES
                            </div>
                        </div>
                        <div className="text-center">
                            <div 
                                className="text-2xl font-bold mb-2 text-green-400"
                                style={{ fontFamily: '"Martian Mono", monospace' }}
                            >
                                24/7
                            </div>
                            <div 
                                className="text-gray-400 text-sm"
                                style={{ fontFamily: '"Martian Mono", monospace' }}
                            >
                                UPTIME
                            </div>
                        </div>
                        <div className="text-center">
                            <div 
                                className="text-2xl font-bold mb-2 text-green-400"
                                style={{ fontFamily: '"Martian Mono", monospace' }}
                            >
                                ∞
                            </div>
                            <div 
                                className="text-gray-400 text-sm"
                                style={{ fontFamily: '"Martian Mono", monospace' }}
                            >
                                POSSIBILITIES
                            </div>
                        </div>
                    </div>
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
                            className="shadow-2xl border-2 border-[#00f8f1] bg-transparent backdrop-blur-md text-white max-w-4xl w-full mx-auto"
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
                <div className="text-center mt-20">
                    <p
                        className="text-lg text-gray-400 my-8 mt-9"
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