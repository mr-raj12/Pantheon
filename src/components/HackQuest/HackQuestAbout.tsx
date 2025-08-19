'use client';

import React from 'react';

const HackQuestAbout = () => {
  return (
    <section id="about" className="py-20 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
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
            ABOUT HACKQUEST
          </h2>
          <p 
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: '"Martian Mono", monospace' }}
          >
            HackQuest is more than just a hackathon - it&apos;s a journey through the digital cosmos where brilliant minds collide to create the impossible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Innovation */}
          <div 
            className="p-8 rounded-lg border transition-all duration-300 hover:scale-105"
            style={{
              background: 'rgba(0, 248, 241, 0.05)',
              border: '1px solid rgba(0, 248, 241, 0.2)'
            }}
          >
            <div 
              className="w-16 h-16 mx-auto mb-6 rounded-lg flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #00f8f1 0%, #ffbd1e 100%)'
              }}
            >
              <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <h3 
              className="text-xl font-bold mb-4 text-center"
              style={{ 
                color: '#fff9cb',
                fontFamily: '"Martian Mono", monospace'
              }}
            >
              INNOVATION
            </h3>
            <p 
              className="text-gray-300 text-center text-sm leading-relaxed"
              style={{ fontFamily: '"Martian Mono", monospace' }}
            >
              Push the boundaries of what&apos;s possible with cutting-edge technology and creative problem-solving.
            </p>
          </div>

          {/* Collaboration */}
          <div 
            className="p-8 rounded-lg border transition-all duration-300 hover:scale-105"
            style={{
              background: 'rgba(255, 189, 30, 0.05)',
              border: '1px solid rgba(255, 189, 30, 0.2)'
            }}
          >
            <div 
              className="w-16 h-16 mx-auto mb-6 rounded-lg flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #ffbd1e 0%, #fe848f 100%)'
              }}
            >
              <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A2.005 2.005 0 0 0 18.05 7h-.72c-.8 0-1.54.5-1.85 1.26l-1.92 5.75c-.2.6.22 1.26.87 1.26.28 0 .54-.14.69-.37L16 12h1.5v10H20zM12.5 11.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S11 9.17 11 10s.67 1.5 1.5 1.5zM5.5 6c1.11 0 2-.89 2-2s-.89-2-2-2-2 .89-2 2 .89 2 2 2zm2 16v-7H9V9.5C9 8.12 7.88 7 6.5 7S4 8.12 4 9.5V15H5.5v7H7.5zm6.5 0v-4h1v-4.5c0-1.1-.9-2-2-2h-3c-1.1 0-2 .9-2 2V18h1v4H11z"/>
              </svg>
            </div>
            <h3 
              className="text-xl font-bold mb-4 text-center"
              style={{ 
                color: '#ffbd1e',
                fontFamily: '"Martian Mono", monospace'
              }}
            >
              COLLABORATION
            </h3>
            <p 
              className="text-gray-300 text-center text-sm leading-relaxed"
              style={{ fontFamily: '"Martian Mono", monospace' }}
            >
              Work with diverse teams to bring together different perspectives and create something extraordinary.
            </p>
          </div>

          {/* Impact */}
          <div 
            className="p-8 rounded-lg border transition-all duration-300 hover:scale-105"
            style={{
              background: 'rgba(254, 132, 143, 0.05)',
              border: '1px solid rgba(254, 132, 143, 0.2)'
            }}
          >
            <div 
              className="w-16 h-16 mx-auto mb-6 rounded-lg flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #fe848f 0%, #00f8f1 100%)'
              }}
            >
              <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h3 
              className="text-xl font-bold mb-4 text-center"
              style={{ 
                color: '#fe848f',
                fontFamily: '"Martian Mono", monospace'
              }}
            >
              IMPACT
            </h3>
            <p 
              className="text-gray-300 text-center text-sm leading-relaxed"
              style={{ fontFamily: '"Martian Mono", monospace' }}
            >
              Build solutions that make a real difference in the world and shape the future of technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HackQuestAbout;
