'use client';

import React, { useState } from 'react';
import { createPortal } from 'react-dom';

interface Track {
  title: string;
  description: string;
  icon: string;
  gradient: string;
  borderColor: string;
  problemStatement: {
    heading: string;
    problem: string;
    proposedSolution: string[];
    hackathonMVP: string[];
  };
}

const tracks: Track[] = [
  {
    title: 'ARTIFICIAL INTELLIGENCE',
    description: 'Build an AI-powered unified memory that integrates tools like Slack/Docs, enabling natural language search across fragmented team knowledge.',
    icon: '🤖',
    gradient: 'linear-gradient(135deg, #00f8f1 0%, #ffbd1e 100%)',
    borderColor: 'rgba(0, 248, 241, 0.3)',
    problemStatement: {
      heading: 'AI-Native "Searchable Memory for Teams"',
      problem: 'Teams today use multiple tools—Slack, Google Docs, Notion, GitHub, Drive—yet critical knowledge is fragmented. Searching across platforms is slow, inconsistent, and leads to wasted productivity.',
      proposedSolution: [
        'Build a unified AI knowledge layer that integrates with common tools.',
        'Use embeddings (via OpenAI, Cohere, or similar) and store them in a vector database (Pinecone, Weaviate, or Milvus).',
        'Allow natural language queries, e.g., "Show me all Slack conversations about API keys from last week."'
      ],
      hackathonMVP: [
        'Integrate 2 sources at least (e.g., Slack + Google Docs).',
        'Build a modern chat UI to ask questions.',
        'Store embeddings locally or in a hosted vector DB.',
        'Show retrieved results with context.'
      ]
    }
  },
  {
    title: 'SMART CITIES & COMPUTER VISION',
    description: 'Develop a CV-based traffic system that prioritizes ambulances, adapts to pedestrian/non-motorized traffic, and reduces pollution in sensitive zones.',
    icon: '🚦',
    gradient: 'linear-gradient(135deg, #ffbd1e 0%, #fe848f 100%)',
    borderColor: 'rgba(255, 189, 30, 0.3)',
    problemStatement: {
      heading: 'TrafficOps+ — Safer, Greener City Traffic Playbook',
      problem: 'Most "smart traffic" systems focus only on vehicle flow optimization, which is already over-explored and IoT-heavy. Real city pain-points remain unaddressed: emergency vehicles stuck in congestion, unsafe pedestrian crossings, and pollution hotspots near hospitals/schools.',
      proposedSolution: [
        'Detect ambulances/fire trucks and auto-suggest green-wave routes to clear their path.',
        'Track pedestrians and non-motorized traffic to adapt crossing times.',
        'Link congestion to pollution data → recommend short-cycle adjustments in sensitive areas.'
      ],
      hackathonMVP: [
        'Input: Recorded YouTube traffic/crowd videos.',
        'Tech: YOLOv8 + OpenCV or any other for object detection.',
        'Dashboard with actions like: Ambulance detected → extend green 30s, Pedestrian surge → trigger crosswalk phase, Hospital zone congestion → cut idling by 20%.',
        'Visual overlays with bounding boxes and KPIs (lives saved, emissions reduced, risk lowered).'
      ]
    }
  },
  {
    title: 'DIGITAL HEALTH & WELLNESS',
    description: 'Use digital exhaust (typing patterns, screen time, app usage) to infer stress/focus levels and generate a non-intrusive personal health baseline.',
    icon: '🩺',
    gradient: 'linear-gradient(135deg, #fe848f 0%, #00f8f1 100%)',
    borderColor: 'rgba(254, 132, 143, 0.3)',
    problemStatement: {
      heading: 'Digital Exhaust → Health Baseline',
      problem: 'Most wellness tools rely on wearables or manual journaling—intrusive, expensive, and incomplete. Meanwhile, users constantly generate digital exhaust like typing patterns, app usage, unlock frequency, and screen time.',
      proposedSolution: [
        'Collect anonymized device activity signals.',
        'Use ML to infer focus, stress, fatigue levels in real time.',
        'Display a personalized health baseline dashboard without requiring wearables or cameras.'
      ],
      hackathonMVP: [
        'Build a desktop solution that tracks unlock frequency, typing bursts, and screen time.',
        'Convert patterns into stress/focus scores with other wellness metrics.',
        'Provide daily and weekly insights.'
      ]
    }
  },
  {
    title: 'WEB3 & DECENTRALIZED SYSTEMS',
    description: 'Create a tokenized reputation system for online/open-source communities with staking, slashing, and anti-spam mechanisms to reward real contributions.',
    icon: '⛓️',
    gradient: 'linear-gradient(135deg, #00f8f1 0%, #fe848f 100%)',
    borderColor: 'rgba(0, 248, 241, 0.3)',
    problemStatement: {
      heading: 'Tokenized Community Reputation System',
      problem: 'Open-source and online communities struggle to reward real contributions while preventing spam or gaming the system.',
      proposedSolution: [
        'Build a decentralized app (dApp) where members earn tokens for meaningful actions (posts, commits, bug reports).',
        'Introduce staking & slashing to penalize spam/fake contributions.',
        'Add a duplicate-wallet detection layer to prevent self-farming.'
      ],
      hackathonMVP: [
        'Smart contract for earning + staking (Solidity on Ethereum/Polygon).',
        'Simple frontend UI showing reputation scores.',
        'Contribution simulation (e.g., "submit helpful post" → earn token).',
        'Basic slashing rules.'
      ]
    }
  },
  {
    title: 'OPEN INNOVATION',
    description: 'Propose and build bold, cross-domain solutions using emerging tech or hybridizing problem statements beyond the given scope.',
    icon: '🚀',
    gradient: 'linear-gradient(135deg, #ffbd1e 0%, #00f8f1 100%)',
    borderColor: 'rgba(255, 189, 30, 0.3)',
    problemStatement: {
      heading: 'Open Innovation',
      problem: 'Participants are encouraged to think beyond structured PS and bring bold, creative ideas that may not fit neatly into one category.',
      proposedSolution: [
        'Propose new problem domains (e.g., climate tech, cybersecurity, education).',
        'Remix or extend an existing problem statement.',
        'Combine multiple problem statements into one hybrid solution.',
        'Leverage emerging technologies like quantum computing, robotics, etc.'
      ],
      hackathonMVP: [
        'Define the problem space clearly.',
        'Demonstrate feasibility with a working prototype.',
        'Show creativity and novelty in approach.',
        'Optionally merge multiple domains into one impactful solution.'
      ]
    }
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
      <div className="mt-12 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-16 relative">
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
                background: 'rgba(0, 0, 0, 0.1)',
                border: `1px solid ${track.borderColor}`,
                backdropFilter: 'blur(5px)'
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
                  onClick={() => handleExploreTrack(track)}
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

      </div>

      {/* Modal */}
      {isModalOpen && selectedTrack && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          style={{ zIndex: 1000 }}
          onClick={closeModal}
        >
          <div 
            className="bg-black/20 border rounded-lg p-8 max-w-md w-full mx-4 relative"
            style={{
              border: `1px solid ${selectedTrack.borderColor}`,
              backdropFilter: 'blur(10px)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white/60 hover:text-white text-2xl font-light"
              style={{ fontFamily: '"Martian Mono", monospace' }}
            >
              ×
            </button>

            {/* Modal Content */}
            <div className="text-center">
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-3xl"
                style={{
                  background: selectedTrack.gradient,
                  boxShadow: `0 0 30px ${selectedTrack.borderColor}`
                }}
              >
                {selectedTrack.icon}
              </div>
              
              <h3
                className="text-2xl font-bold mb-6"
                style={{
                  color: '#fff9cb',
                  fontFamily: '"Martian Mono", monospace'
                }}
              >
                {selectedTrack.title}
              </h3>

              <div 
                className="text-6xl font-bold mb-4"
                style={{
                  fontFamily: '"Martian Mono", monospace',
                  background: selectedTrack.gradient,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                COMING SOON
              </div>

              <p
                className="text-gray-300 text-sm leading-relaxed mb-6"
                style={{ fontFamily: '"Martian Mono", monospace' }}
              >
                Stay tuned for detailed problem statements and exciting challenges in this track!
              </p>

              <button
                onClick={closeModal}
                className="px-6 py-2 text-sm font-bold text-white border border-white/20 rounded-lg transition-all duration-300 hover:border-white/40 hover:bg-white/5"
                style={{
                  fontFamily: '"Martian Mono", monospace'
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