"use client"

import { motion } from "framer-motion"
import React, { useState } from "react"
import { Info } from "lucide-react"

function TeamPage() {
  const [activeTab, setActiveTab] = useState('create')
  const [instituteSelection, setInstituteSelection] = useState<'bit' | 'non-bit' | null>(null)
  const [showInfo, setShowInfo] = useState(false)
  
  // Form state
  const [teamName, setTeamName] = useState('')
  const [leaderMobile, setLeaderMobile] = useState('')
  const [teamId, setTeamId] = useState('')
  const [memberMobile, setMemberMobile] = useState('')

  // Submit handlers
  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!teamName.trim()) {
      alert('Team name is required!')
      return
    }
    
    if (!leaderMobile.trim()) {
      alert('Leader mobile number is required!')
      return
    }
    
    const createTeamData = {
      teamName: teamName.trim(),
      leaderMobile: leaderMobile.trim(),
      instituteSelection,
      timestamp: new Date().toISOString()
    }
    
    alert('Create Team submitted!')
  }

  const handleJoinTeam = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!teamId.trim()) {
      alert('Team ID is required!')
      return
    }
    
    if (!memberMobile.trim()) {
      alert('Mobile number is required!')
      return
    }
    
    const joinTeamData = {
      teamId: teamId.trim(),
      memberMobile: memberMobile.trim(),
      instituteSelection,
      timestamp: new Date().toISOString()
    }
    
    alert('Join Team submitted!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117] text-white font-['Inter'] p-6">
      
      {/* Subtle Background Grid */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }} />
      </div>

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed w-1 h-1 bg-cyan-400/40 rounded-full pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -15, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      <div className="relative max-w-6xl mx-auto">
        
        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-12 pt-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 border border-cyan-400/50 rounded transform rotate-45" />
            <h1 className="text-3xl font-black text-transparent bg-gradient-to-r from-cyan-400 via-white to-[#cf43cf] bg-clip-text tracking-wider">
              TEAM MANAGEMENT
            </h1>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400/20 to-[#cf43cf]/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
              <div className="w-8 h-8 bg-white rounded" style={{ maskImage: 'url(/logo_white.svg)', maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center' }} />
            </div>
          </motion.div>
        </motion.div>

        {/* Main Content Container */}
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
          transition={{ delay: 0.3, duration: 1 }}
        >
          
          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-cyan-400/60" />
          <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-[#cf43cf]/60" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-cyan-400/60" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-[#cf43cf]/60" />

          {/* Tab Navigation */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('create')}
                className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                  activeTab === 'create'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                    : 'text-gray-400 border border-transparent hover:text-cyan-300 hover:border-cyan-400/20'
                }`}
              >
                Create Team
              </button>
              <button
                onClick={() => setActiveTab('join')}
                className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                  activeTab === 'join'
                    ? 'bg-[#cf43cf]/20 text-[#cf43cf] border border-[#cf43cf]/40'
                    : 'text-gray-400 border border-transparent hover:text-[#cf43cf] hover:border-[#cf43cf]/20'
                }`}
              >
                Join Team
              </button>
            </div>
            
            <button
              onClick={() => setShowInfo(!showInfo)}
              className="p-2 rounded-lg border border-gray-400/20 hover:border-gray-400/40 transition-all duration-300 group"
            >
              <Info className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Content Area */}
          <div className="relative p-6">
            <motion.div
              animate={{ x: showInfo ? '100%' : '0%' }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full"
            >
              {/* Form Section */}
              <div className="max-w-md mx-auto">
                {activeTab === 'create' ? (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-cyan-300 text-sm mb-2 font-mono">Team Name</label>
                      <input
                        type="text"
                        placeholder="Enter team name"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        className="w-full bg-white/5 border border-cyan-400/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none transition-colors backdrop-blur-sm"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-cyan-300 text-sm mb-2 font-mono">Leader Mobile</label>
                      <input
                        type="tel"
                        placeholder="Enter mobile number"
                        value={leaderMobile}
                        onChange={(e) => setLeaderMobile(e.target.value)}
                        className="w-full bg-white/5 border border-cyan-400/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none transition-colors backdrop-blur-sm"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-cyan-300 text-sm mb-3 font-mono">Institute Type</label>
                      <div className="space-y-2">
                        <label className="flex items-center gap-3 cursor-pointer p-2 rounded border border-transparent hover:border-cyan-400/20 transition-colors">
                          <input
                            type="radio"
                            name="institute-create"
                            checked={instituteSelection === 'bit'}
                            onChange={() => setInstituteSelection('bit')}
                            className="w-4 h-4 text-cyan-400 border-cyan-400/50 focus:ring-cyan-400"
                          />
                          <span className="text-gray-300 text-sm">BIT Mesra student</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer p-2 rounded border border-transparent hover:border-[#cf43cf]/20 transition-colors">
                          <input
                            type="radio"
                            name="institute-create"
                            checked={instituteSelection === 'non-bit'}
                            onChange={() => setInstituteSelection('non-bit')}
                            className="w-4 h-4 text-[#cf43cf] border-[#cf43cf]/50 focus:ring-[#cf43cf]"
                          />
                          <span className="text-gray-300 text-sm">Non-BIT student</span>
                        </label>
                      </div>
                    </div>
                    
                    <button 
                      onClick={handleCreateTeam}
                      className="w-full bg-gradient-to-r from-cyan-500/80 to-cyan-600/80 text-white font-semibold py-3 px-6 rounded-lg hover:from-cyan-500 hover:to-cyan-600 transition-all duration-300 backdrop-blur-sm"
                    >
                      Create Team
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[#cf43cf] text-sm mb-2 font-mono">Team ID</label>
                      <input
                        type="text"
                        placeholder="Enter team ID"
                        value={teamId}
                        onChange={(e) => setTeamId(e.target.value)}
                        className="w-full bg-white/5 border border-[#cf43cf]/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#cf43cf] focus:outline-none transition-colors backdrop-blur-sm"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-[#cf43cf] text-sm mb-2 font-mono">Mobile Number</label>
                      <input
                        type="tel"
                        placeholder="Enter mobile number"
                        value={memberMobile}
                        onChange={(e) => setMemberMobile(e.target.value)}
                        className="w-full bg-white/5 border border-[#cf43cf]/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#cf43cf] focus:outline-none transition-colors backdrop-blur-sm"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-[#cf43cf] text-sm mb-3 font-mono">Institute Type</label>
                      <div className="space-y-2">
                        <label className="flex items-center gap-3 cursor-pointer p-2 rounded border border-transparent hover:border-cyan-400/20 transition-colors">
                          <input
                            type="radio"
                            name="institute-join"
                            checked={instituteSelection === 'bit'}
                            onChange={() => setInstituteSelection('bit')}
                            className="w-4 h-4 text-cyan-400 border-cyan-400/50 focus:ring-cyan-400"
                          />
                          <span className="text-gray-300 text-sm">BIT Mesra student</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer p-2 rounded border border-transparent hover:border-[#cf43cf]/20 transition-colors">
                          <input
                            type="radio"
                            name="institute-join"
                            checked={instituteSelection === 'non-bit'}
                            onChange={() => setInstituteSelection('non-bit')}
                            className="w-4 h-4 text-[#cf43cf] border-[#cf43cf]/50 focus:ring-[#cf43cf]"
                          />
                          <span className="text-gray-300 text-sm">Non-BIT student</span>
                        </label>
                      </div>
                    </div>
                    
                    <button 
                      onClick={handleJoinTeam}
                      className="w-full bg-gradient-to-r from-[#cf43cf]/80 to-[#905a90]/80 text-white font-semibold py-3 px-6 rounded-lg hover:from-[#cf43cf] hover:to-[#905a90] transition-all duration-300 backdrop-blur-sm"
                    >
                      Join Team
                    </button>
                  </div>
                )}
              </div>

              {/* Status Indicator */}
              <div className="flex items-center justify-center gap-2 mt-8 text-xs font-mono text-cyan-300/60">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                <span>SYSTEM READY</span>
                <div className="w-1.5 h-1.5 bg-[#cf43cf] rounded-full animate-pulse" />
              </div>
            </motion.div>

            {/* Info Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: showInfo ? '0%' : '-100%' }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute top-0 left-0 w-full h-full bg-black/80 backdrop-blur-xl border border-cyan-400/20 rounded-lg p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-[#cf43cf] bg-clip-text">
                  Team Information
                </h2>
              </div>

              <div className="space-y-4 text-sm text-gray-300 max-h-96 overflow-y-auto">
                <div className="bg-white/5 p-4 rounded-lg border-l-2 border-red-400">
                  <h3 className="text-red-400 font-semibold mb-2">Important Requirements</h3>
                  <ul className="space-y-1 text-xs">
                    <li>• Bring your current institution ID card</li>
                    <li>• Information mismatch leads to disqualification</li>
                    <li>• Maximum 8 participants per team</li>
                  </ul>
                </div>

                <div className="bg-white/5 p-4 rounded-lg border-l-2 border-cyan-400">
                  <h3 className="text-cyan-400 font-semibold mb-2">General Rules</h3>
                  <ul className="space-y-1 text-xs">
                    <li>• All team members must be from same institution</li>
                    <li>• BIT webmail users have automatic verification</li>
                    <li>• Non-BIT students: day events only</li>
                  </ul>
                </div>

                <div className="bg-white/5 p-4 rounded-lg border-l-2 border-[#cf43cf]">
                  <h3 className="text-[#cf43cf] font-semibold mb-2">Contact for Modifications</h3>
                  <div className="text-xs">
                    <p className="text-white">Mrityunjay Raj</p>
                    <p className="text-cyan-300">WhatsApp: 9471828932</p>
                    <p className="text-gray-400 italic">(Extreme cases only)</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default TeamPage