'use client';

import React, { useState } from 'react';

interface Track {
  title: string;
  description: string;
  icon: string;
  gradient: string;
  borderColor: string;
}

const tracks: Track[] = [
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

const HackQuestPS = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);

  const handleExploreTrack = (track: Track) => {
    setSelectedTrack(track);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTrack(null);
  };

  return (
    <>
      <div className="mt-8 sm:mt-10 md:mt-12 px-4 sm:px-6 md:px-8 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 relative">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6"
            style={{
              fontFamily: 'var(--hackquest-font-primary)',
              background: 'linear-gradient(135deg, #fff9cb 0%, #00f8f1 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            MISSION TRACKS
          </h2>
          <p
            className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: 'var(--hackquest-font-primary)' }}
          >
            Choose your mission path and embark on a journey to solve real-world challenges
          </p>
        </div>

        <div className="tracks-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {tracks.map((track, index) => (
            <div
              key={index}
              className="track-card group p-4 sm:p-6 md:p-8 rounded-lg border transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
              style={{
                background: 'rgba(0, 0, 0, 0.1)',
                border: `1px solid ${track.borderColor}`,
                backdropFilter: 'blur(5px)'
              }}
            >
              <div className="text-center mb-4 sm:mb-6">
                <div
                  className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 sm:mb-4 rounded-full flex items-center justify-center text-3xl sm:text-4xl transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: track.gradient,
                    boxShadow: `0 0 30px ${track.borderColor}`
                  }}
                >
                  {track.icon}
                </div>
                <h3
                  className="text-lg sm:text-xl font-bold mb-3 sm:mb-4"
                  style={{
                    color: '#fff9cb',
                    fontFamily: 'var(--hackquest-font-primary)'
                  }}
                >
                  {track.title}
                </h3>
              </div>

              <p
                className="text-gray-300 text-center text-sm sm:text-base leading-relaxed"
                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
              >
                {track.description}
              </p>

              <div className="mt-4 sm:mt-6 text-center">
                <button
                  onClick={() => handleExploreTrack(track)}
                  className="px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-bold text-black rounded-lg transition-all duration-300 hover:scale-105"
                  style={{
                    background: track.gradient,
                    fontFamily: 'var(--hackquest-font-primary)'
                  }}
                >
                  EXPLORE TRACK
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && selectedTrack && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          style={{ zIndex: 1000 }}
          onClick={closeModal}
        >
          <div 
            className="bg-black/20 border rounded-lg p-6 sm:p-8 max-w-sm sm:max-w-md w-full mx-4 relative"
            style={{
              border: `1px solid ${selectedTrack.borderColor}`,
              backdropFilter: 'blur(10px)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white/60 hover:text-white text-2xl sm:text-3xl font-light"
              style={{ fontFamily: 'var(--hackquest-font-primary)' }}
            >
              ×
            </button>

            {/* Modal Content */}
            <div className="text-center">
              <div
                className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full flex items-center justify-center text-2xl sm:text-3xl"
                style={{
                  background: selectedTrack.gradient,
                  boxShadow: `0 0 30px ${selectedTrack.borderColor}`
                }}
              >
                {selectedTrack.icon}
              </div>

              <h3
                className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6"
                style={{
                  color: '#fff9cb',
                  fontFamily: 'var(--hackquest-font-primary)'
                }}
              >
                {selectedTrack.title}
              </h3>

              <div 
                className="text-5xl sm:text-6xl font-bold mb-3 sm:mb-4"
                style={{
                  fontFamily: 'var(--hackquest-font-primary)',
                  background: selectedTrack.gradient,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                COMING SOON
              </div>

              <p
                className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6"
                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
              >
                Stay tuned for detailed problem statements and exciting challenges in this track!
              </p>

              <button
                onClick={closeModal}
                className="px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-bold text-white border border-white/20 rounded-lg transition-all duration-300 hover:border-white/40 hover:bg-white/5"
                style={{
                  fontFamily: 'var(--hackquest-font-primary)'
                }}
              >
                GOT IT
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HackQuestPS;