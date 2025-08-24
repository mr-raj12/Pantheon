'use client';

import React from 'react';
import ScrambledText from "../jsrepo/ScrambledText/ScrambledText";

const HackQuestAbout = () => {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6"
            style={{
              fontFamily: 'var(--hackquest-font-primary)',
              background: 'linear-gradient(135deg, #00f8f1 0%, #ffbd1e 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            ABOUT HACKQUEST'25
          </h2>
        </div>

        {/* Single Unified Card */}
        <div 
          className="about-card p-4 sm:p-6 md:p-8 rounded-lg"
          style={{
            background: 'rgba(255, 189, 30, 0.05)',
            border: '1px solid rgba(255, 189, 30, 0.2)'
          }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4 sm:mb-6">
            <div 
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center text-base sm:text-lg shrink-0"
              style={{
                background: 'linear-gradient(135deg, #ffbd1e 0%, #fe848f 100%)'
              }}
            >
              🏆
            </div>
            <div>
              <h4 
                className="text-base sm:text-lg font-bold"
                style={{ 
                  color: '#ffbd1e',
                  fontFamily: 'var(--hackquest-font-primary)'
                }}
              >
                FLAGSHIP HACKATHON
              </h4>
              <p 
                className="text-xs sm:text-sm text-gray-400"
                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
              >
                Organized under Pantheon, BIT Mesra
              </p>
            </div>
          </div>

          {/* Updated About Text */}
          <ScrambledText
            className="text-gray-300 leading-relaxed text-sm sm:text-base md:text-lg "
            radius={40}
            duration={1.5}
            speed={0.4}
            scrambleChars={".:*#@$%"}
            style={{ 
              fontFamily: 'var(--hackquest-font-primary)',
              fontSize: 'inherit',
              lineHeight: '1.6',
            }}
          >
            HackQuest'25 is a 24-hour hackathon conducted as part of Pantheon, the
            annual techfest of BIT Mesra. The event brings together participants from 
            across the country to ideate, innovate, and develop impactful solutions 
            to real-world problems. HackQuest'25 is more than just a coding 
            challenge; it is a platform for collaboration, creativity, and technological 
            excellence. From an inspiring commencement ceremony to multiple evaluation 
            rounds and a grand finale judged by industry experts, HackQuest'25 promises 
            an unforgettable journey of problem-solving, networking, and innovation.
          </ScrambledText>
        </div>
      </div>
    </section>
  );
};

export default HackQuestAbout;