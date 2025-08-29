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
    title: 'EXPENSE CHATBOT (SplitKaro Special)',
    description: 'Build a conversational chatbot to add, manage, and analyze expenses in natural language, making finance management effortless.',
    icon: '💬',
    gradient: 'linear-gradient(135deg, #7b42f6 0%, #00f8f1 100%)',
    borderColor: 'rgba(123, 66, 246, 0.3)',
    problemStatement: {
      heading: 'Expense Chatbot – Conversational Finance Assistant (SplitKaro)',
      problem: 'Managing expenses can feel tedious as users must navigate multiple screens to add/view details. What if expense management could be as simple as chatting with a friend?',
      proposedSolution: [
        'Allow users to add expenses conversationally (e.g., "I spent ₹500 on dinner with Rahul and Meera").',
        'Enable natural language queries for analytics (e.g., "How much did I spend on food last month?").',
        'Provide seamless, intuitive, and human-like interaction experience.'
      ],
      hackathonMVP: [
        'Chat interface to add expenses via conversation.',
        'Enable analytics queries like top categories/monthly spend.',
        'Real-time updates to expense data.',
        'Engaging, error-tolerant UX.'
      ]
    }
  },
  {
    title: 'EXPENSE AUTOMATION (SplitKaro Special)',
    description: 'Automate expense tracking by reading SMS, receipts, or bank data, with intelligent categorization for effortless, complete tracking.',
    icon: '⚡',
    gradient: 'linear-gradient(135deg, #ff6f61 0%, #ffbd1e 100%)',
    borderColor: 'rgba(255, 111, 97, 0.3)',
    problemStatement: {
      heading: 'Expense Automation – Redefining Effortless Tracking (SplitKaro)',
      problem: 'Expense apps often require manual entry, which is time-consuming and leads to incomplete tracking.',
      proposedSolution: [
        'Automate expense entry by reading SMS, emails, notifications, digital receipts, or bank statements.',
        'Use intelligent categorization (e.g., "Swiggy" → Food, "Uber" → Travel).',
        'Ensure privacy, security, and no redundancy in captured data.'
      ],
      hackathonMVP: [
        'System that auto-detects and logs expenses from multiple sources.',
        'Accurate categorization of expenses.',
        'Seamless user dashboard to view auto-tracked expenses.',
        'Privacy-preserving design.'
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
      <style dangerouslySetInnerHTML={{
        __html: `
          .modal-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
        `
      }} />
      
      <div className="hackquestPS mt-8 sm:mt-10 md:mt-12 px-4 sm:px-6 md:px-8 lg:px-16 max-w-7xl mx-auto" id='hackquestPS'>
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

        <div className="tracks-grid flex flex-wrap justify-center gap-6 sm:gap-8 max-w-6xl mx-auto">
          {tracks.map((track, index) => (
            <div
              key={index}
              className="track-card group p-4 sm:p-6 md:p-8 rounded-lg border flex flex-col justify-evenly transition-all duration-300 hover:scale-105 hover:shadow-2xl 
                 w-full sm:w-[calc(50%-1rem)] lg:w-[calc(30%-1rem)]"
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
                  className="px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-bold text-black rounded-lg transition-all duration-300 hover:scale-105 cursor-pointer "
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
      {isModalOpen && selectedTrack &&
        createPortal(
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            style={{ zIndex: 9999 }}
            onClick={closeModal}
          >
            <div
              className="bg-black/20 border rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative modal-scrollbar"
              style={{
                border: `1px solid ${selectedTrack.borderColor}`,
                backdropFilter: 'blur(10px)',
                zIndex: 10000
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-white/60 hover:text-white text-3xl font-light z-10"
                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
              >
                ×
              </button>

              {/* Header */}
              <div className="text-center mb-6">
                <div
                  className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-3xl"
                  style={{
                    background: selectedTrack.gradient,
                    boxShadow: `0 0 30px ${selectedTrack.borderColor}`
                  }}
                >
                  {selectedTrack.icon}
                </div>
                
                <h2
                  className="text-2xl font-bold mb-2"
                  style={{
                    color: '#fff9cb',
                    fontFamily: 'var(--hackquest-font-primary)'
                  }}
                >
                  {selectedTrack.title}
                </h2>
                
                <h3
                  className="text-lg font-semibold mb-4"
                  style={{
                    background: selectedTrack.gradient,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontFamily: 'var(--hackquest-font-primary)'
                  }}
                >
                  {selectedTrack.problemStatement.heading}
                </h3>
              </div>

              {/* Problem Statement */}
              <div className="space-y-6">
                <div>
                  <h4
                    className="text-lg font-bold mb-3"
                    style={{
                      color: '#fff9cb',
                      fontFamily: 'var(--hackquest-font-primary)'
                    }}
                  >
                    THE PROBLEM
                  </h4>
                  <p
                    className="text-gray-300 text-sm leading-relaxed"
                    style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                  >
                    {selectedTrack.problemStatement.problem}
                  </p>
                </div>

                <div>
                  <h4
                    className="text-lg font-bold mb-3"
                    style={{
                      color: '#fff9cb',
                      fontFamily: 'var(--hackquest-font-primary)'
                    }}
                  >
                    PROPOSED SOLUTION
                  </h4>
                  <ul className="space-y-2">
                    {selectedTrack.problemStatement.proposedSolution.map((solution, index) => (
                      <li
                        key={index}
                        className="text-gray-300 text-sm leading-relaxed flex items-start"
                        style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                      >
                        <span
                          className="inline-block w-2 h-2 rounded-full mr-3 mt-2 flex-shrink-0"
                          style={{ background: selectedTrack.gradient }}
                        ></span>
                        {solution}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4
                    className="text-lg font-bold mb-3"
                    style={{
                      color: '#fff9cb',
                      fontFamily: 'var(--hackquest-font-primary)'
                    }}
                  >
                    HACKATHON MVP
                  </h4>
                  <ul className="space-y-2">
                    {selectedTrack.problemStatement.hackathonMVP.map((mvp, index) => (
                      <li
                        key={index}
                        className="text-gray-300 text-sm leading-relaxed flex items-start"
                        style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                      >
                        <span
                          className="inline-block w-2 h-2 rounded-full mr-3 mt-2 flex-shrink-0"
                          style={{ background: selectedTrack.gradient }}
                        ></span>
                        {mvp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="text-center mt-8">
                <button
                  onClick={closeModal}
                  className="px-6 py-3 text-sm font-bold text-black rounded-lg transition-all duration-300 hover:scale-105"
                  style={{
                    background: selectedTrack.gradient,
                    fontFamily: 'var(--hackquest-font-primary)'
                  }}
                >
                  START BUILDING
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      }
    </>
  );
};

export default HackQuestPS;