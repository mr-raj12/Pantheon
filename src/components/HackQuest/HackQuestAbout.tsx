'use client';

import React from 'react';
import ScrambledText from "../jsrepo/ScrambledText/ScrambledText";

const HackQuestAbout = () => {
  return (
    <section id="about" className="py-20 px-6 relative z-10 hackquest-section">
      <div className="max-w-6xl mx-auto hackquest-container">
        <div className="text-center mb-16">
          <h2 className="hackquest-about-title text-4xl md:text-6xl font-bold mb-6"
            style={{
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
          className="hackquest-card p-6 rounded-lg"
          style={{
            background: 'rgba(255, 189, 30, 0.05)',
            border: '1px solid rgba(255, 189, 30, 0.2)'
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center text-lg"
              style={{
                background: 'linear-gradient(135deg, #ffbd1e 0%, #fe848f 100%)'
              }}
            >
              🏆
            </div>
            <div>
              <h4 
                className="hackquest-text-lg font-bold"
                style={{ 
                  color: '#ffbd1e'
                }}
              >
                FLAGSHIP HACKATHON
              </h4>
              <p 
                className="text-sm text-gray-400"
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