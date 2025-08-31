"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import React, { useState } from "react"
import { Trophy, Medal, Award, Users, Target, Zap } from "lucide-react"
import RouteLayout from "@/components/Layout/RouteLayout"
import Footer from '../../components/Homepage/Footer'
 

// Mock leaderboard data
const mockLeaderboardData = [
  { rank: 1, teamName: "Code Crusaders", institution: "BIT Mesra", score: 2850, events: 8, members: 4 },
  { rank: 2, teamName: "Tech Titans", institution: "IIT Delhi", score: 2720, events: 7, members: 5 },
  { rank: 3, teamName: "Cyber Wolves", institution: "NIT Trichy", score: 2650, events: 6, members: 4 },
  { rank: 4, teamName: "Digital Dragons", institution: "IIIT Hyderabad", score: 2580, events: 7, members: 3 },
  { rank: 5, teamName: "Quantum Quests", institution: "BIT Mesra", score: 2450, events: 5, members: 4 },
  { rank: 6, teamName: "Neural Networks", institution: "IIT Bombay", score: 2380, events: 6, members: 5 },
  { rank: 7, teamName: "Algorithm Aces", institution: "NIT Warangal", score: 2320, events: 5, members: 3 },
  { rank: 8, teamName: "Binary Beasts", institution: "BITS Pilani", score: 2280, events: 4, members: 4 },
  { rank: 9, teamName: "Logic Lords", institution: "VIT Vellore", score: 2150, events: 5, members: 4 },
  { rank: 10, teamName: "Data Dynamos", institution: "SRM Chennai", score: 2080, events: 4, members: 3 },
]

export default function LeaderboardPage() {
  const [selectedCategory, setSelectedCategory] = useState('overall')

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Trophy className="w-6 h-6 text-yellow-400" />
      case 2: return <Medal className="w-6 h-6 text-gray-300" />
      case 3: return <Award className="w-6 h-6 text-amber-600" />
      default: return <span className="text-lg font-bold text-cyan-400">#{rank}</span>
    }
  }

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1: return "bg-gradient-to-r from-yellow-500/20 to-yellow-600/10 border-yellow-400/30"
      case 2: return "bg-gradient-to-r from-gray-400/20 to-gray-500/10 border-gray-300/30"
      case 3: return "bg-gradient-to-r from-amber-600/20 to-amber-700/10 border-amber-600/30"
      default: return "bg-black/20 border-white/10"
    }
  }

  return (
    <RouteLayout>
      <div className="relative overflow-x-hidden">
        {/* Background Effects */}
        <motion.div
          className="hidden lg:flex fixed -left-30 top-12 sm:left-0 sm:scale-75 z-[10] w-150 pointer-events-none scale-50"
          initial={{ x: -200, opacity: 0, scale: 0 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Image
            src="/team/projectorLeft.png"
            alt="Left Projector"
            width={224}
            height={224}
            className="w-full h-full object-contain filter drop-shadow-[0_0_40px_rgba(0,255,255,1)]"
          />
        </motion.div>

        <motion.div
          className="hidden lg:flex fixed -right-30 top-12 sm:right-0 sm:scale-75 z-[10] w-150 pointer-events-none scale-50"
          initial={{ x: 200, opacity: 0, scale: 0 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Image
            src="/team/projectorRight.png"
            alt="Right Projector"
            width={500}
            height={239}
            className="w-full h-full object-contain filter drop-shadow-[0_0_40px_rgba(255,0,255,1)]"
          />
        </motion.div>

        {/* Main Container */}
        <div className="w-screen min-h-screen flex flex-col justify-center items-center bg-black text-white font-['Inter'] overflow-auto p-2.5 relative">
          
          {/* Cyberpunk Grid Effect */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="w-full h-full" style={{
              backgroundImage: `
                linear-gradient(rgba(0,255,255,0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0,255,255,0.3) 1px, transparent 1px),
                linear-gradient(rgba(255,0,255,0.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,0,255,0.2) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px, 50px 50px, 100px 100px, 100px 100px'
            }} />
          </div>

          {/* Floating Particles */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full pointer-events-none"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}

          {/* Leaderboard Section */}
          <div className="relative w-[95%] md:w-[85%] lg:w-[75%] mx-auto mb-16 mt-20">

            {/* Header */}
            <motion.div
              className="flex items-center justify-center mb-12 pt-8"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 border border-cyan-400/50 rounded transform rotate-45" />
                <h1 className="text-3xl text-center font-black text-transparent bg-gradient-to-r from-cyan-400 via-white to-[#cf43cf] bg-clip-text tracking-wider"
                  style={{ fontFamily: "revert" }}
                >
                  LEADERBOARD
                </h1>
                <Trophy className="w-8 h-8 text-yellow-400" />
              </div>
            </motion.div>

            {/* Category Filters */}
            <motion.div
              className="flex justify-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <div className="flex gap-2 p-2 bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl">
                {['overall', 'hackathon', 'robotics', 'coding'].map((category) => (
                  <motion.button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 capitalize ${
                      selectedCategory === category
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                        : 'text-gray-400 border border-transparent hover:text-cyan-300 hover:border-cyan-400/20'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {category}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <div className="bg-black/20 backdrop-blur-xl border border-cyan-400/20 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <Users className="w-6 h-6 text-cyan-400" />
                  <div>
                    <p className="text-sm text-gray-400">Total Teams</p>
                    <p className="text-xl font-bold text-cyan-300">156</p>
                  </div>
                </div>
              </div>
              <div className="bg-black/20 backdrop-blur-xl border border-[#cf43cf]/20 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <Target className="w-6 h-6 text-[#cf43cf]" />
                  <div>
                    <p className="text-sm text-gray-400">Active Events</p>
                    <p className="text-xl font-bold text-[#cf43cf]">12</p>
                  </div>
                </div>
              </div>
              <div className="bg-black/20 backdrop-blur-xl border border-yellow-400/20 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <Zap className="w-6 h-6 text-yellow-400" />
                  <div>
                    <p className="text-sm text-gray-400">Highest Score</p>
                    <p className="text-xl font-bold text-yellow-300">2850</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Leaderboard Table */}
            <motion.div
              className="relative backdrop-blur-xl bg-black/20 border border-white/10 rounded-xl overflow-hidden"
              style={{
                boxShadow: `
                  0 0 60px rgba(0, 255, 255, 0.1),
                  0 0 120px rgba(255, 0, 255, 0.05),
                  inset 0 1px 0 rgba(255, 255, 255, 0.05)
                `,
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-cyan-400/60" />
              <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-[#cf43cf]/60" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-cyan-400/60" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-[#cf43cf]/60" />

              {/* Table Header */}
              <div className="grid grid-cols-6 gap-4 p-4 border-b border-white/10 bg-white/5">
                <div className="text-sm font-semibold text-gray-300">Rank</div>
                <div className="text-sm font-semibold text-gray-300 col-span-2">Team</div>
                <div className="text-sm font-semibold text-gray-300 text-center">Score</div>
                <div className="text-sm font-semibold text-gray-300 text-center">Events</div>
                <div className="text-sm font-semibold text-gray-300 text-center">Members</div>
              </div>

              {/* Table Body */}
              <div className="max-h-96 overflow-y-auto">
                {mockLeaderboardData.map((team, index) => (
                  <motion.div
                    key={team.rank}
                    className={`grid grid-cols-6 gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-all duration-300 ${getRankBg(team.rank)}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center">
                      {getRankIcon(team.rank)}
                    </div>
                    <div className="col-span-2">
                      <p className="font-semibold text-white">{team.teamName}</p>
                      <p className="text-xs text-gray-400">{team.institution}</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-cyan-300">{team.score}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[#cf43cf]">{team.events}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-300">{team.members}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Status Indicator */}
              <motion.div 
                className="flex items-center justify-center gap-2 p-4 text-xs font-mono text-cyan-300/60 border-t border-white/10"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                <span>LIVE RANKINGS</span>
                <div className="w-1.5 h-1.5 bg-[#cf43cf] rounded-full animate-pulse" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </RouteLayout>
  )
}
