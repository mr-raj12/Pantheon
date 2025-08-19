'use client';

import React from 'react';
import ScrambledText from "../jsrepo/ScrambledText/ScrambledText";

const HackQuestAbout = () => {
  return (
    <section id="about" className="py-20 px-6 relative z-10">
      <div 
        className="max-w-6xl mx-auto"
        
      >
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-6xl font-bold mb-6"
           
          >
            ABOUT US
          </h2>
        </div>

           
          

          {/* Right Section - Scrambled Text Description */}
          <div className="space-y-8">
            <div 
              className="p-2 rounded-lg"
             
            >
             
              
            <ScrambledText
                className="text-gray-300 leading-relaxed m-0"
                radius={40}
                duration={1.5}
                speed={0.4}
                scrambleChars={".:*#@$%"}
                style={{ 
                    fontFamily: '"Martian Mono", monospace',
                    fontSize: '1.3rem',
                }}
            >
                HackQuest is the flagship hackathon organized by BIT Sindri, bringing together developers, designers, and innovators to solve real-world challenges through technology. Beyond HackQuest, we host events like CodeCamp, BitCode, and technical sessions on Git/GitHub, Linux, and more, offering hands-on learning opportunities in diverse tech domains. Our mission is to foster a collaborative environment where students work on impactful projects, share their solutions on GitHub, and grow as problem-solvers. HackQuest also manages the official CodeChef Chapter of BIT Sindri, promoting competitive programming and a vibrant coding culture through contests and skill-building activities.
            </ScrambledText>
            </div>

            {/* CodeChef Chapter Info */}
            <div 
              className="p-6 rounded-lg"
              style={{
                background: 'rgba(255, 189, 30, 0.1)',
                border: '1px solid rgba(255, 189, 30, 0.3)'
              }}
            >
              <div className="flex items-center gap-3 mb-4">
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
                    className="text-lg font-bold"
                    style={{ 
                      color: '#ffbd1e',
                      fontFamily: '"Martian Mono", monospace'
                    }}
                  >
                    CODECHEF CHAPTER
                  </h4>
                  <p 
                    className="text-sm text-gray-400"
                    style={{ fontFamily: '"Martian Mono", monospace' }}
                  >
                    Official Chapter of BIT Sindri
                  </p>
                </div>
              </div>
              <p 
                className="text-gray-300 text-sm leading-relaxed"
                style={{ fontFamily: '"Martian Mono", monospace' }}
              >
                Promoting competitive programming and enhancing problem-solving skills 
                through coding challenges and contests.
              </p>
            </div>
          </div>
       </div>
    </section>
  );
};

export default HackQuestAbout;