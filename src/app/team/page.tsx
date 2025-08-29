
"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import React, { useState } from "react"
import { Info } from "lucide-react"
import RouteLayout from "@/components/Layout/RouteLayout"

function TeamPage() {
  const [activeTab, setActiveTab] = useState('create')
  const [instituteSelection, setInstituteSelection] = useState<'bit' | 'non-bit' | null>(null) // null, 'bit', or 'non-bit'
  const [showInfo, setShowInfo] = useState(false)
  
  // Form state
  const [teamName, setTeamName] = useState('')
  const [leaderMobile, setLeaderMobile] = useState('')
  const [teamId, setTeamId] = useState('')
  const [memberMobile, setMemberMobile] = useState('')

  // Submit handlers
  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation - check mandatory fields
    if (!teamName.trim()) {
      alert('Team name is required!')
      return
    }
    
    if (!leaderMobile.trim()) {
      alert('Leader mobile number is required!')
      return
    }
    
    // Log the result
    const createTeamData = {
      teamName: teamName.trim(),
      leaderMobile: leaderMobile.trim(),
      instituteSelection,
      timestamp: new Date().toISOString()
    }
    
    console.log('Create Team Form Submitted:', createTeamData)
    alert('Create Team form submitted! Check console for details.')
  }

  const handleJoinTeam = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation - check mandatory fields
    if (!teamId.trim()) {
      alert('Team ID is required!')
      return
    }
    
    if (!memberMobile.trim()) {
      alert('Mobile number is required!')
      return
    }
    
    // Log the result
    const joinTeamData = {
      teamId: teamId.trim(),
      memberMobile: memberMobile.trim(),
      instituteSelection,
      timestamp: new Date().toISOString()
    }
    
    console.log('Join Team Form Submitted:', joinTeamData)
    alert('Join Team form submitted! Check console for details.')
  }
  
  const NotchTailLeft = () => (
    <svg
      width="60"
      height="42"
      viewBox="0 0 60 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute -right-[54px] top-0 h-full pointer-events-none z-[-1]"
      preserveAspectRatio="none"
    >
      <path
        d="M8.0783 1C15.772 1 22.7836 5.41324 26.111 12.3501L34.8889 30.6498C38.2164 37.5868 45.228 42 52.9217 42"
        stroke="rgba(0, 255, 255, 0.5)"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );

  const NotchTailRight = () => (
    <svg
      width="60"
      height="42"
      viewBox="0 0 60 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute -left-[54px] top-0 h-full pointer-events-none z-[-1]"
      preserveAspectRatio="none"
    >
      <path
        d="M51.9217 1C44.228 1 37.2164 5.41324 33.8889 12.3501L25.111 30.6498C21.7836 37.5868 14.772 42 7.0783 42"
        stroke="rgba(255, 0, 255, 0.5)"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );

  return (
    <RouteLayout>
    <div className="relative overflow-x-hidden">
      {/* Left Projector Orb */}
      <motion.div 
        className="fixed -left-30 -top-8 sm:left-0 sm:scale-75 z-[1000] w-150 pointer-events-none scale-50"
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

      {/* Right Projector Orb */}
      <motion.div 
        className="fixed -right-30 -top-8 sm:right-0 sm:scale-75 z-[1000] w-150 pointer-events-none scale-50"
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

      {/* Left Light Ray using provided image */}
      <motion.div
        className="fixed -left-4 top-12 sm:left-8 sm:top-4 transform rotate-12 z-[800] pointer-events-none"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 0.9, scaleX: 1, }}
        transition={{ delay: 1.5, duration: 2, ease: "easeOut" }}
      >
        <Image 
          src="/team/leftLight.png" 
          alt="Left Light Ray" 
          width={600}
          height={500}
          className="object-contain mix-blend-screen opacity-80"
        />
      </motion.div>

      {/* Right Light Ray using provided image */}
      <motion.div
        className="fixed -right-4 top-12 sm:right-8 sm:top-4 transform -rotate-12 z-[800] pointer-events-none"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 0.9, scaleX: 1 }}
        transition={{ delay: 1.5, duration: 2, ease: "easeOut" }}
      >
        <Image 
          src="/team/rightLight.png" 
          alt="Right Light Ray" 
          width={600}
          height={500}
          className="object-contain mix-blend-screen opacity-80"
        />
      </motion.div>

      {/* Additional Floating Orbs */}
      <motion.div
        className="fixed left-1/4 top-1/6 w-16 h-16 rounded-full pointer-events-none z-[300]"
        style={{
          background: `radial-gradient(circle, rgba(0,255,200,0.4) 0%, rgba(0,255,200,0.1) 50%, transparent 100%)`,
          boxShadow: `0 0 40px rgba(0,255,200,0.3)`
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 2, ease: "easeOut" }}
      />
      <motion.div
        className="fixed right-1/4 top-1/6 w-16 h-16 rounded-full pointer-events-none z-[300]"
        style={{
          background: `radial-gradient(circle, rgba(255,100,255,0.4) 0%, rgba(255,100,255,0.1) 50%, transparent 100%)`,
          boxShadow: `0 0 40px rgba(255,100,255,0.3)`
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.2, duration: 2, ease: "easeOut" }}
      />

      {/* Main Container */}
      <div className="w-screen min-h-screen flex justify-center items-center bg-black text-white font-['Inter'] overflow-auto p-2.5 relative">
        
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

        {/* Floating Data Particles */}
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

        <motion.div
          className="w-full max-w-[1200px] h-auto min-h-[90vh] rounded-lg border-l-2 border-r-2 border-b-2 flex flex-col relative z-[600] mt-30"
          style={{
            background: `
              linear-gradient(135deg, 
                rgba(0, 0, 0, 0.9) 0%, 
                rgba(0, 20, 40, 0.8) 25%, 
                rgba(20, 0, 40, 0.8) 50%, 
                rgba(0, 20, 40, 0.8) 75%, 
                rgba(0, 0, 0, 0.9) 100%
              )
            `,
            borderImage: `linear-gradient(135deg, 
              rgba(0, 255, 255, 0.8), 
              rgba(255, 0, 255, 0.8), 
              rgba(0, 255, 255, 0.8)
            ) 1`,
            boxShadow: `
              0 0 60px rgba(0, 255, 255, 0.3),
              0 0 120px rgba(255, 0, 255, 0.2),
              inset 0 0 40px rgba(0, 255, 255, 0.1),
              0 20px 40px rgba(0, 0, 0, 0.8)
            `,
            backdropFilter: 'blur(20px)'
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 2.5,
            duration: 1.5,
            ease: [0.445, 0.05, 0.55, 0.95],
          }}
        >
          {/* Advanced Scan Lines */}
          <motion.div
            className="absolute inset-0 pointer-events-none rounded-lg overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
          >
            <div className="w-full h-full relative">
              {[...Array(25)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute left-0 right-0 h-px"
                  style={{ 
                    top: `${(i + 1) * 4}%`,
                    background: `linear-gradient(90deg, 
                      transparent, 
                      rgba(0, 255, 255, ${0.3 + (i % 3) * 0.2}), 
                      rgba(255, 0, 255, ${0.2 + (i % 2) * 0.3}), 
                      transparent
                    )`
                  }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: [0, 1, 0] }}
                  transition={{
                    delay: 3 + i * 0.05,
                    duration: 2.5,
                    repeat: Infinity,
                    repeatDelay: 6,
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Corner Tech Elements */}
          <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-cyan-400 opacity-80" />
          <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-[#cf43cf] opacity-80" />
          <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-cyan-400 opacity-80" />
          <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-[#cf43cf] opacity-80" />

          {/* Navigation Header */}
          <motion.div
            className="flex justify-between items-center w-full relative z-[2] translate-x-px translate-y-px flex-shrink-0"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.2, duration: 0.5 }}
          >
            {/* Left Notch */}
            <div className="relative w-1/3 h-[42px] px-3 py-3 bg-black/60 backdrop-blur-sm border border-cyan-400/50 border-b-0 rounded-tl-[12px] -translate-x-px pr-0 flex items-center">
              {/* Mac Terminal Buttons - Left */}
              <div className="flex items-center gap-1.5 mr-3">
                <div className="w-2.5 h-2.5 bg-red-500 rounded-full shadow-sm"></div>
                <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full shadow-sm"></div>
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-sm"></div>
              </div>
              <NotchTailLeft />
            </div>

            {/* Center Space */}
            <div className="w-[30%] h-[42px] px-3 py-3 bg-black/80 z-[-10] border-b-2 border-cyan-400/30" />

            {/* Right Notch */}
            <div className="relative w-1/3 h-[42px] px-3 py-3 bg-black/60 backdrop-blur-sm border border-[#cf43cf]/50 border-b-0 rounded-tr-[12px] -translate-x-px pl-0 flex justify-center items-center">
              <NotchTailRight />
             <Image src={"/logo_white.svg"} width={100} height={100} alt="Pantheon Logo" className="w-full h-full object-contain filter drop-shadow-[0_0_40px_rgba(0,255,255,1)]" />
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="w-full flex-1 flex justify-center items-start flex-col p-2.5 overflow-y-auto">
            {/* Gaming Card Container */}
            <div className="w-full flex justify-center">
              <motion.div
                className="backdrop-blur-xl w-full max-w-[95%] h-auto min-h-[400px] rounded-lg border flex flex-col p-6 leading-6 overflow-y-auto relative"
                style={{
                  background: `rgba(0, 0, 0, 0.1)`,
                  borderImage: `linear-gradient(135deg, 
                    rgba(0, 255, 255, 0.3), 
                    rgba(255, 0, 255, 0.3), 
                    rgba(0, 255, 200, 0.3)
                  ) 1`,
                  boxShadow: `
                    0 8px 32px rgba(0, 0, 0, 0.3),
                    0 0 40px rgba(0, 255, 255, 0.1),
                    0 0 80px rgba(255, 0, 255, 0.05),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1)
                  `,
                  backdropFilter: 'blur(20px) saturate(180%)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 4, duration: 0.5 }}
              >
                {/* Advanced Corner Tech Accents */}
                <div className="absolute top-1 left-1 w-12 h-12 border-l-4 border-t-4 border-cyan-400 rounded-tl-lg opacity-70">
                  <div className="absolute top-2 left-2 w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                </div>
                <div className="absolute top-1 right-1 w-12 h-12 border-r-4 border-t-4 border-[#cf43cf] rounded-tr-lg opacity-70">
                  <div className="absolute top-2 right-2 w-2 h-2 bg-[#cf43cf] rounded-full animate-pulse" />
                </div>
                <div className="absolute bottom-1 left-1 w-12 h-12 border-l-4 border-b-4 border-cyan-400 rounded-bl-lg opacity-70">
                  <div className="absolute bottom-2 left-2 w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                </div>
                <div className="absolute bottom-1 right-1 w-12 h-12 border-r-4 border-b-4 border-[#cf43cf] rounded-br-lg opacity-70">
                  <div className="absolute bottom-2 right-2 w-2 h-2 bg-[#cf43cf] rounded-full animate-pulse" />
                </div>

                {/* Circuit Pattern Background */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <div className="w-full h-full" style={{
                    backgroundImage: `
                      linear-gradient(45deg, transparent 30%, rgba(0,255,255,0.1) 32%, rgba(0,255,255,0.1) 34%, transparent 36%),
                      linear-gradient(-45deg, transparent 30%, rgba(255,0,255,0.1) 32%, rgba(255,0,255,0.1) 34%, transparent 36%)
                    `,
                    backgroundSize: '20px 20px'
                  }} />
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 4.2, duration: 0.5 }}
                >
                  {/* Tab Buttons */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setActiveTab('create')}
                        className={`px-6 py-3 rounded-lg font-bold text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                          activeTab === 'create'
                            ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white border-2 border-cyan-400 shadow-lg shadow-cyan-400/30'
                            : 'backdrop-blur-md bg-white/5 text-cyan-400 border-2 border-cyan-400/30 hover:border-cyan-400/60'
                        }`}
                      >
                        Create Team
                      </button>
                      <button
                        onClick={() => setActiveTab('join')}
                        className={`px-6 py-3 rounded-lg font-bold text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                          activeTab === 'join'
                            ? 'bg-gradient-to-r from-[#905a90] to-[#ff00ff]/50 text-white border-2 border-[#cf43cf] shadow-lg shadow-[#ff00ff]/30'
                            : 'backdrop-blur-md bg-white/5 text-[#cf43cf] border-2 border-[#cf43cf]/30 hover:border-[#cf43cf]/60'
                        }`}
                      >
                        Join Team
                      </button>
                    </div>
                    
                    {/* Info Button */}
                    <button
                      onClick={() => setShowInfo(!showInfo)}
                      className="p-3 rounded-lg backdrop-blur-md bg-white/5 border-2 border-gray-400/30 hover:border-gray-400/60 transition-all duration-300 cursor-pointer group"
                      title="Information"
                    >
                      <Info className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
                    </button>
                  </div>
                  
                  {/* Content Area - Forms or Info */}
                  <div className="relative overflow-hidden h-auto">
                    <motion.div
                      animate={{ x: showInfo ? '100%' : '0%' }}
                      transition={{ 
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                        mass: 0.8
                      }}
                      className="w-full"
                    >
                      {/* Form Title */}
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-6 h-6 border-2 border-cyan-400 rounded transform rotate-45" />
                        <h2 className="m-0 text-transparent bg-gradient-to-r from-cyan-400 via-white to-[#cf43cf] bg-clip-text text-2xl font-black tracking-wider uppercase">
                          {activeTab === 'create' ? 'Create Team' : 'Join Team'}
                        </h2>
                        <div className="w-6 h-6 border-2 border-[#cf43cf] rounded transform rotate-45" />
                      </div>
                      
                      {/* Form Content */}
                      <div className="backdrop-blur-md bg-white/5 p-6 rounded-lg border border-cyan-400/20 mb-4">
                    {activeTab === 'create' ? (
                      <form onSubmit={handleCreateTeam} className="space-y-4">
                        {/* Team Name */}
                        <div>
                          <label className="block text-cyan-400 text-sm font-mono mb-2">&gt; TEAM_NAME:</label>
                          <input
                            type="text"
                            placeholder="Enter team name"
                            value={teamName}
                            onChange={(e) => setTeamName(e.target.value)}
                            className="w-full backdrop-blur-md bg-white/10 border border-cyan-400/50 rounded-lg px-4 py-3 text-white font-mono focus:border-cyan-400 focus:outline-none transition-colors"
                            required
                          />
                        </div>
                        
                        {/* Leader Mobile */}
                        <div>
                          <label className="block text-cyan-400 text-sm font-mono mb-2">&gt; LEADER_MOBILE:</label>
                          <input
                            type="tel"
                            placeholder="Enter mobile number"
                            value={leaderMobile}
                            onChange={(e) => setLeaderMobile(e.target.value)}
                            className="w-full backdrop-blur-md bg-white/10 border border-cyan-400/50 rounded-lg px-4 py-3 text-white font-mono focus:border-cyan-400 focus:outline-none transition-colors"
                            required
                          />
                        </div>
                        
                        {/* Institute Selection */}
                        <div>
                          <label className="block text-cyan-400 text-sm font-mono mb-3">&gt; SELECT_INSTITUTE:</label>
                          <div className="space-y-3">
                            <label className="flex items-center gap-3 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={instituteSelection === 'bit'}
                                onChange={(e) => setInstituteSelection(e.target.checked ? 'bit' : null)}
                                className="w-4 h-4 backdrop-blur-md bg-white/10 border border-cyan-400/50 rounded focus:ring-cyan-400 focus:ring-2 text-cyan-400"
                              />
                              <span className="text-gray-200 font-mono text-sm">I am a BIT Mesra student (logged in with non-BIT mail)</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={instituteSelection === 'non-bit'}
                                onChange={(e) => setInstituteSelection(e.target.checked ? 'non-bit' : null)}
                                className="w-4 h-4 backdrop-blur-md bg-white/10 border border-[#cf43cf]/50 rounded focus:ring-[#cf43cf] focus:ring-2 text-[#cf43cf]"
                              />
                              <span className="text-gray-200 font-mono text-sm">I am not a BIT Mesra student</span>
                            </label>
                          </div>
                        </div>
                        
                        {/* Submit Button */}
                        <button type="submit" className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-magenta-500 text-white font-bold py-3 px-6 rounded-lg uppercase tracking-wider hover:from-cyan-400 hover:to-[#cf43cf] transition-all duration-300 shadow-lg shadow-cyan-400/20 cursor-pointer">
                          Create Team
                        </button>
                      </form>
                    ) : (
                      <form onSubmit={handleJoinTeam} className="space-y-4">
                        {/* Team ID */}
                        <div>
                          <label className="block text-[#cf43cf] text-sm font-mono mb-2">&gt; TEAM_ID:</label>
                          <input
                            type="text"
                            placeholder="Enter team ID"
                            value={teamId}
                            onChange={(e) => setTeamId(e.target.value)}
                            className="w-full backdrop-blur-md bg-white/10 border border-[#cf43cf]/50 rounded-lg px-4 py-3 text-white font-mono focus:border-[#cf43cf] focus:outline-none transition-colors"
                            required
                          />
                        </div>
                        
                        {/* Mobile Number */}
                        <div>
                          <label className="block text-[#cf43cf] text-sm font-mono mb-2">&gt; MOBILE_NUMBER:</label>
                          <input
                            type="tel"
                            placeholder="Enter mobile number"
                            value={memberMobile}
                            onChange={(e) => setMemberMobile(e.target.value)}
                            className="w-full backdrop-blur-md bg-white/10 border border-[#cf43cf]/50 rounded-lg px-4 py-3 text-white font-mono focus:border-[#cf43cf] focus:outline-none transition-colors"
                            required
                          />
                        </div>
                        
                        {/* Institute Selection */}
                        <div>
                          <label className="block text-[#cf43cf] text-sm font-mono mb-3">&gt; SELECT_INSTITUTE:</label>
                          <div className="space-y-3">
                            <label className="flex items-center gap-3 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={instituteSelection === 'bit'}
                                onChange={(e) => setInstituteSelection(e.target.checked ? 'bit' : null)}
                                className="w-4 h-4 backdrop-blur-md bg-white/10 border border-cyan-400/50 rounded focus:ring-cyan-400 focus:ring-2 text-cyan-400"
                              />
                              <span className="text-gray-200 font-mono text-sm">I am a BIT Mesra student (logged in with non-BIT mail)</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={instituteSelection === 'non-bit'}
                                onChange={(e) => setInstituteSelection(e.target.checked ? 'non-bit' : null)}
                                className="w-4 h-4 backdrop-blur-md bg-white/10 border border-[#cf43cf]/50 rounded focus:ring-[#cf43cf] focus:ring-2 text-[#cf43cf]"
                              />
                              <span className="text-gray-200 font-mono text-sm">I am not a BIT Mesra student</span>
                            </label>
                          </div>
                        </div>
                        
                        {/* Submit Button */}
                        <button type="submit" className="w-full mt-6 bg-gradient-to-r from-magenta-500 to-cyan-500 text-white font-bold py-3 px-6 rounded-lg uppercase tracking-wider hover:from-[#cf43cf] hover:to-cyan-400 transition-all duration-300 shadow-lg shadow-[#cf43cf]/20 cursor-pointer">
                          Join Team
                        </button>
                      </form>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-sm font-mono text-cyan-300">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                    <span>SYSTEM_READY | TEAM_MANAGEMENT_ACTIVE</span>
                    <div className="w-2 h-2 bg-[#cf43cf] rounded-full animate-pulse" />
                  </div>
                </motion.div>

                {/* Info Panel */}
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: showInfo ? '0%' : '-100%' }}
                  transition={{ 
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                    mass: 0.8
                  }}
                  className="absolute top-0 left-0 w-full h-full backdrop-blur-md bg-white/5 border border-cyan-400/20 rounded-lg p-6"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-6 h-6 border-2 border-cyan-400 rounded transform rotate-45" />
                    <h2 className="m-0 text-transparent bg-gradient-to-r from-cyan-400 via-white to-[#cf43cf] bg-clip-text text-2xl font-black tracking-wider uppercase">
                      Information
                    </h2>
                    <div className="w-6 h-6 border-2 border-[#cf43cf] rounded transform rotate-45" />
                  </div>

                  <div className="relative h-96">
                    <div 
                      className="space-y-4 text-gray-200 font-mono text-sm h-full overflow-y-auto scrollbar-hide" 
                      style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}
                      onScroll={(e) => {
                        const target = e.target as HTMLElement;
                        const scrollIndicator = target.parentElement?.querySelector('.scroll-indicator') as HTMLElement;
                        if (scrollIndicator) {
                          const isAtBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - 10;
                          scrollIndicator.style.opacity = isAtBottom ? '0' : '1';
                        }
                      }}
                    >
                    <div className="backdrop-blur-md bg-white/5 p-4 rounded-lg border border-cyan-400/20">
                      <h3 className="text-cyan-400 text-lg font-bold mb-3">&gt; Team Formation & Participation Rules:</h3>
                      <div className="space-y-2 text-xs leading-relaxed">
                        <p className="text-red-400 font-semibold">⚠️ It is compulsory to bring your current institution ID card.</p>
                        <p className="text-red-400">⚠️ Information mismatch with ID card will result in disqualification.</p>
                        <p className="text-cyan-300">• Teams are limited to a maximum of <span className="text-white font-bold">8 participants</span></p>
                        <div className="mt-3 p-2 bg-white/5 rounded border-l-2 border-[#cf43cf]">
                          <p className="text-[#cf43cf] font-semibold">For any team-related modifications, contact:</p>
                          <p className="text-white">Mrityunjay Raj</p>
                          <p className="text-cyan-400">WhatsApp: 9471828932</p>
                          <p className="text-xs text-gray-400 italic">(Team modifications only considered in extreme cases)</p>
                        </div>
                      </div>
                    </div>

                    <div className="backdrop-blur-md bg-white/5 p-4 rounded-lg border border-[#cf43cf]/20">
                      <h3 className="text-[#cf43cf] text-lg font-bold mb-3">&gt; General Rules:</h3>
                      <div className="space-y-3 text-xs leading-relaxed">
                        <div>
                          <h4 className="text-cyan-400 font-semibold mb-1">• Same Institution Requirement:</h4>
                          <p className="ml-2">All team members must be from the same institution. No cross-institution teams.</p>
                        </div>
                        <div>
                          <h4 className="text-cyan-400 font-semibold mb-1">• BIT Mesra Students:</h4>
                          <div className="ml-2 space-y-1">
                            <p>• BIT webmail login auto-verifies roll number</p>
                            <p>• Non-webmail users must provide their college name</p>
                            <p>• Strict regex-based roll number validation</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="backdrop-blur-md bg-white/5 p-4 rounded-lg border border-cyan-400/20">
                      <h3 className="text-cyan-400 text-lg font-bold mb-3">&gt; Joining a Team:</h3>
                      <div className="space-y-3 text-xs leading-relaxed">
                        <div>
                          <h4 className="text-[#cf43cf] font-semibold mb-1">• Verification Process:</h4>
                          <div className="ml-2 space-y-1">
                            <p>• BIT webmail users have automatic roll number verification</p>
                            <p>• Non-BIT webmail users must provide a valid college name</p>
                            <p>• Mismatched college names lead to rejection</p>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-[#cf43cf] font-semibold mb-1">• Non-BIT Students:</h4>
                          <div className="ml-2 space-y-1">
                            <p>• Checkbox options:</p>
                            <div className="ml-2">
                              <p>✅ BIT student without webmail (Requires roll number verification)</p>
                              <p>✅ Non-BIT student</p>
                            </div>
                            <p className="text-red-400 font-semibold">• Restriction: Non-BIT students can only join day events, not night events</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="backdrop-blur-md bg-white/5 p-3 rounded-lg border border-cyan-400/20">
                      <p className="text-center text-cyan-300 text-xs italic">
                        These rules ensure fair, secure, and institutionally compliant participation.
                      </p>
                    </div>
                    </div>

                    {/* Scroll Indicator Arrow */}
                    <div className="scroll-indicator absolute bottom-2 right-2 pointer-events-none transition-opacity duration-300">
                      <div className="flex flex-col items-center gap-1">
                        <div className="text-cyan-400 text-xs font-mono opacity-70">more</div>
                        <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-cyan-400 animate-bounce"></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
    </RouteLayout>
  )
}

export default TeamPage