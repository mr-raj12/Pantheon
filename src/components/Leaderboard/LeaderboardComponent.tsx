"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useSession } from "next-auth/react"
import axios from "axios"
import toast from "react-hot-toast"

interface TeamMember {
  name: string
  rollNumber: string
  mobileNumber: string
}

interface Team {
  _id: string
  teamName: string
  teamCode: string
  points: number
  leaderName: string
  members: TeamMember[]
  createdAt: string
  rank?: number
}

interface UserResponse {
  user: {
    uuid: string
    name: string
    email: string
    image?: string
  }
  team?: Team
}

export default function LeaderboardComponent() {
  const { data: session, status } = useSession()
  const [teams, setTeams] = useState<Team[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [teamsPerPage, setTeamsPerPage] = useState(10)
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null)
  const [userTeam, setUserTeam] = useState<Team | null>(null)
  const [userTeamLoading, setUserTeamLoading] = useState(false)
  const [userUUID, setUserUUID] = useState<string | null>(null)
  const [user, setUser] = useState<any>(null)
  const [teamCode, setTeamCode] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        setLoading(true)
        const response = await fetch(`/api/team/leaderboard?page=${currentPage}&limit=${teamsPerPage}`)

        if (!response.ok) {
          throw new Error("Failed to fetch teams")
        }

        const data = await response.json()

        setTeams(data.teams)
        setTotalPages(data.totalPages)
        setLastUpdated(data.lastUpdated)
      } catch (error) {
        setError(error instanceof Error ? error.message : "Failed to fetch teams")
      } finally {
        setLoading(false)
      }
    }

    fetchTeams()
  }, [currentPage, teamsPerPage])

  // Auto-refresh leaderboard every 30 seconds and when tab becomes visible
  useEffect(() => {
    const refreshData = async () => {
      try {
        setRefreshing(true)
        const response = await fetch(`/api/team/leaderboard?page=${currentPage}&limit=${teamsPerPage}`)
        if (response.ok) {
          const data = await response.json()
          setTeams(data.teams)
          setTotalPages(data.totalPages)
          setLastUpdated(data.lastUpdated)
        }
      } catch (error) {
      } finally {
        setRefreshing(false)
      }
    }

    // Set up interval for auto-refresh every 30 seconds
    const interval = setInterval(refreshData, 30000)

    // Refresh when tab becomes visible
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        refreshData()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [currentPage, teamsPerPage])

  // Fetch user data when session is available
  useEffect(() => {
    const fetchUserData = async () => {
      if (session?.user?.email) {
        try {
          setUserTeamLoading(true)
          const response = await axios.get<UserResponse>(`/api/user/get?email=${encodeURIComponent(session.user.email)}`)
          
          if (response.data.user) {
            setUser(response.data.user)
            setUserUUID(response.data.user.uuid)
            
            if (response.data.team) {
              setUserTeam(response.data.team)
              setTeamCode(response.data.team.teamCode)
            }
          }
        } catch (error) {
        } finally {
          setUserTeamLoading(false)
        }
      }
    }

    if (status !== "loading") {
      fetchUserData()
    }
  }, [session, status])

  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage)
    }
  }

  const handleTeamsPerPageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setTeamsPerPage(parseInt(event.target.value))
    setCurrentPage(1) // Reset to first page when changing limit
  }

  const displayTeamMembers = async (teamCode: string) => {
    try {
      // Find the team from current teams data
      const selteam = teams.find(team => team.teamCode === teamCode)
      if (!selteam) return

      setSelectedTeam(selteam)
      toast.dismiss() // Dismiss any existing toast before showing a new one
      const teamName = selteam.teamName
      const teamMembers = selteam?.members?.map((member) => `${member.name} - ${member.rollNumber}, Mob: ${member.mobileNumber}`)

      toast.custom(
        (t) => (
          <div className='bg-gradient-to-br from-[#1c1829]/90 via-[#1b1828]/90 to-[#111117]/90 text-[#F6F1E2] backdrop-blur-md rounded-lg p-4 border border-[#FFD587]/30 max-w-[90vw] sm:max-w-[400px] text-center relative shadow-2xl'>
            <button onClick={() => toast.dismiss(t.id)} className='absolute top-2 right-2 text-[#F6F1E2] bg-transparent hover:text-[#FFD587] transition duration-200 cursor-pointer'>
              ✖
            </button>
            <p className='text-lg sm:text-2xl font-["pricedown"] text-[#FFD587] mb-1 tracking-wide'>
              Team Name:
              <span className='font-["Blinker"] text-[#F6F1E2] ml-1'>{teamName}</span>
            </p>

            <p className='text-base sm:text-xl font-["pricedown"] text-[#FFD587] my-2 tracking-wide'>Team Members:</p>
            <div className='text-[#F6F1E2]/80 text-xs sm:text-sm space-y-2 sm:space-y-4 font-["Blinker"]'>{teamMembers?.length ? teamMembers.map((member, index) => <div key={index}>{member}</div>) : <div>No members available.</div>}</div>
          </div>
        ),
        { duration: Infinity }
      )
    } catch (error) {
      toast.error("Error displaying team members. Please try again.")
    }
  }

  const formatLastUpdated = (lastUpdatedISO: string | null) => {
    if (!lastUpdatedISO) {
      return "Never"
    }

    try {
      const lastUpdateTime = new Date(lastUpdatedISO)
      const currentTime = new Date()
      const differenceInMs = currentTime.getTime() - lastUpdateTime.getTime()
      const differenceInMinutes = Math.floor(differenceInMs / (1000 * 60))
      const differenceInHours = Math.floor(differenceInMinutes / 60)
      const differenceInDays = Math.floor(differenceInHours / 24)

      if (differenceInMinutes < 1) {
        return "Just now"
      } else if (differenceInMinutes < 60) {
        return `${differenceInMinutes}m ago`
      } else if (differenceInHours < 24) {
        return `${differenceInHours}h ${differenceInMinutes % 60}m ago`
      } else {
        return `${differenceInDays}d ${differenceInHours % 24}h ago`
      }
    } catch (error) {
      return "Unknown"
    }
  }

  // Compute ranks with ties handling
  const computeRanksWithTies = () => {
    const teamsWithRanks = [...teams]

    // Sort teams by points in descending order (highest first)
    teamsWithRanks.sort((a, b) => b.points - a.points)

    let currentRank = (currentPage - 1) * teamsPerPage + 1
    let currentPoints = teamsWithRanks.length > 0 ? teamsWithRanks[0].points : 0
    let sameRankCount = 0

    teamsWithRanks.forEach((team, index) => {
      if (index > 0 && team.points < currentPoints) {
        currentRank += sameRankCount + 1
        sameRankCount = 0
        currentPoints = team.points
      } else if (index > 0) {
        sameRankCount++
      }

      team.rank = currentRank
    })

    return teamsWithRanks
  }

  if (loading) {
    return (
      <div 
        className="min-h-screen relative overflow-hidden text-[#F6F1E2] flex items-center justify-center pt-20 px-4"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, 
              rgba(255,213,133,0.12) 0%, 
              rgba(247,77,82,0.08) 35%, 
              rgba(145,42,105,0.1) 70%, 
              rgba(32,31,66,1) 100%)
          `,
        }}
      >
        {/* Background Elements */}
        <div
          className="absolute inset-0 opacity-5 bg-no-repeat bg-center"
          style={{
            backgroundImage: "url('/pantheon/pantheon_Emblem_White.png')",
            backgroundSize: "800px",
          }}
        />

        {/* Blueprint Grid Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(rgba(255,213,133,0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,213,133,0.4) 1px, transparent 1px),
              linear-gradient(rgba(145,42,105,0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(145,42,105,0.2) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px, 60px 60px, 120px 120px, 120px 120px'
          }} />
        </div>

        <div className='relative z-10 flex h-[300px] sm:h-[400px] w-full flex-col items-center justify-center border border-[#FFD587]/20 rounded-3xl bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 backdrop-blur-xl shadow-xl hover:border-[#FFD587]/40 transition-all duration-300 group overflow-hidden max-w-[480px] mx-auto'>
          <p className='text-[#F6F1E2] text-lg sm:text-xl mb-6 font-["Blinker"] tracking-wide'>Loading Leaderboard...</p>
          <motion.div
            className='w-32 sm:w-40 lg:w-48 mx-auto opacity-80 group-hover:opacity-100 transition-all duration-300 relative z-10 drop-shadow-2xl transform group-hover:scale-110'
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.8, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img 
              src="/pantheon/pantheon_Emblem_White.png" 
              alt="Pantheon Logo" 
              className="w-full h-auto animate-pulse"
            />
          </motion.div>
          <div className='absolute inset-0 bg-gradient-to-r from-[#FFD587]/5 via-transparent to-[#FFD587]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117] flex items-center justify-center pt-20 px-4 sm:px-6'>
        <div className='backdrop-blur-sm p-6 rounded-2xl border border-red-500/20 mb-8 text-center bg-gradient-to-br from-[#1c1829]/70 via-[#1b1828]/70 to-[#111117]/70 text-red-400 max-w-md w-full'>
          <p className='font-["Blinker"] text-base sm:text-lg'>Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className='mt-4 bg-red-500/30 hover:bg-red-500/40 text-[#F6F1E2] font-["Blinker"] font-bold py-2 px-4 rounded border border-red-500/20 transition-colors duration-300'
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  const teamsWithRanks = computeRanksWithTies()

  return (
    <div 
      className="min-h-screen relative overflow-hidden text-[#F6F1E2] pt-20 px-4 sm:px-6 lg:px-8 pb-8"
      style={{
        background: `
          radial-gradient(circle at 20% 30%, 
            rgba(255,213,133,0.12) 0%, 
            rgba(247,77,82,0.08) 35%, 
            rgba(145,42,105,0.1) 70%, 
            rgba(32,31,66,1) 100%)
        `,
      }}
    >
      {/* Background Elements */}
      <div
        className="absolute inset-0 opacity-5 bg-no-repeat bg-center"
        style={{
          backgroundImage: "url('/pantheon/pantheon_Emblem_White.png')",
          backgroundSize: "800px",
        }}
      />

      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(255,213,133,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,213,133,0.4) 1px, transparent 1px),
            linear-gradient(rgba(145,42,105,0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(145,42,105,0.2) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px, 60px 60px, 120px 120px, 120px 120px'
        }} />
      </div>

      {/* Floating Orbs */}
      <motion.div
        className="absolute top-20 left-[10%] w-32 h-32 rounded-full blur-xl opacity-30"
        style={{
          background: 'radial-gradient(circle, #FFD587 0%, transparent 70%)'
        }}
        animate={{
          y: [-20, 20, -20],
          x: [-10, 10, -10],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Animated Gradient Blob */}
      <div
        className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"
        style={{
          background: 'radial-gradient(circle, #FFD587 0%, #9D2F6A 50%, transparent 100%)',
        }}
      />

      <div className='relative z-10 max-w-7xl mx-auto'>
        <div className='bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-[#FFD587]/20 relative max-w-full overflow-x-auto'>
          
          {/* Header */}
          <div className='flex flex-col items-center justify-center mb-6 sm:mb-8'>
            <motion.h1 
              className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-center font-["pricedown"] tracking-wider mb-4 text-transparent bg-clip-text'
              style={{
                background: 'radial-gradient(circle at center, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                fontFamily: "PriceDown",
              }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              PANTHEON'25 LEADERBOARD
            </motion.h1>
            <div className="w-24 sm:w-32 lg:w-40 xl:w-48 h-1 bg-gradient-to-r from-[#FFD587] to-[#9D2F6A] mx-auto mb-4"></div>
            <p className='text-base sm:text-lg lg:text-xl text-[#F6F1E2]/80 text-center font-["Blinker"] tracking-wide'>Rankings based on team points</p>
          </div>

          {/* Teams per page selector */}
          <div className='flex justify-center sm:justify-end mb-6'>
            <div className='flex items-center space-x-2'>
              <label htmlFor='teamsPerPage' className='text-[#F6F1E2]/70 text-sm font-["Blinker"]'>
                Teams per page:
              </label>
              <select
                id='teamsPerPage'
                value={teamsPerPage}
                onChange={handleTeamsPerPageChange}
                className='bg-gradient-to-br from-[#1c1829] to-[#111117] border border-[#FFD587]/20 text-[#F6F1E2] rounded-md px-2 py-1 text-sm focus:outline-none focus:border-[#FFD587]/50 font-["Blinker"]'
              >
                <option value='5'>5</option>
                <option value='10'>10</option>
                <option value='25'>25</option>
                <option value='50'>50</option>
              </select>
            </div>
          </div>

          {/* Your Team Section - only show if user is authenticated and has a team */}
          {session && userTeam && (
            <div className='flex justify-center mb-6'>
              <div className='text-center w-full max-w-md'>
                <h2 className='text-xl sm:text-2xl font-["pricedown"] text-[#FFD587] mb-4 tracking-wide'>Your Team</h2>
                <div className='p-4 bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 border border-[#FFD587]/20 rounded-lg backdrop-blur-sm'>
                  <p className='text-base sm:text-lg font-["Blinker"] text-[#FFD587] mb-2'>
                    Team Name: <span className='text-[#F6F1E2]/80'>{userTeam.teamName}</span>
                  </p>
                  <p className='text-sm sm:text-base font-["Blinker"] text-[#FFD587] mb-2'>
                    Points: <span className='text-[#F6F1E2]/80'>{userTeam.points}</span>
                  </p>
                  <p className='text-sm sm:text-base font-["Blinker"] text-[#FFD587]'>
                    Leader: <span className='text-[#F6F1E2]/80'>{userTeam.leaderName}</span>
                  </p>
                  {/* Find and show the rank if the team is in current page */}
                  {(() => {
                    const teamsWithRanks = computeRanksWithTies()
                    const teamWithRank = teamsWithRanks.find((team) => team.teamCode === userTeam.teamCode)
                    return teamWithRank ? (
                      <p className='text-sm sm:text-base font-["Blinker"] text-[#FFD587] mt-2'>
                        Current Rank: <span className='text-[#F6F1E2]/80'>#{teamWithRank.rank}</span>
                      </p>
                    ) : null
                  })()}
                </div>
              </div>
            </div>
          )}

          {/* Loading state for user team */}
          {session && userTeamLoading && (
            <div className='flex justify-center mb-6'>
              <div className='text-center w-full max-w-md'>
                <h2 className='text-xl sm:text-2xl font-["pricedown"] text-[#FFD587] mb-4 tracking-wide'>Your Team</h2>
                <div className='p-4 bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 border border-[#FFD587]/20 rounded-lg backdrop-blur-sm'>
                  <p className='text-sm font-["Blinker"] text-[#F6F1E2]/80'>Loading your team information...</p>
                </div>
              </div>
            </div>
          )}

          {/* No team message for authenticated users */}
          {session && !userTeam && !userTeamLoading && (
            <div className='flex justify-center mb-6'>
              <div className='text-center w-full max-w-md'>
                <h2 className='text-xl sm:text-2xl font-["pricedown"] text-[#FFD587] mb-4 tracking-wide'>Your Team</h2>
                <div className='p-4 bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 border border-[#FFD587]/20 rounded-lg backdrop-blur-sm'>
                  <p className='text-sm font-["Blinker"] text-[#F6F1E2]/80'>You are not part of any team.</p>
                </div>
              </div>
            </div>
          )}

          {/* Last Updated */}
          <div className='text-center mb-6'>
            <motion.span 
              className='text-[#F6F1E2]/60 text-sm font-["Blinker"] inline-flex items-center gap-2'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.span 
                className='text-[#FFD587]'
                animate={refreshing ? { rotate: 360 } : {}}
                transition={refreshing ? { duration: 1, repeat: Infinity, ease: "linear" } : {}}
              >
                🔄
              </motion.span>
              Last Updated: <span className='text-[#FFD587] font-semibold'>{formatLastUpdated(lastUpdated)}</span>
              {refreshing && <span className='text-[#FFD587]/80 text-xs'>(refreshing...)</span>}
            </motion.span>
          </div>

          {/* Teams Table */}
          <div className='backdrop-blur-sm p-4 sm:p-8 rounded-2xl border border-[#FFD587]/20 mb-8 text-center bg-black/30 max-w-full overflow-x-auto'>
            <span className='text-[#F6F1E2]/60 pl-1 text-xs sm:text-sm mb-4 block font-["Blinker"]'>Click on Team Name to view Members</span>
            <table className='min-w-full border-collapse border border-[#FFD587]/20 text-[#F6F1E2] text-sm sm:text-base'>
              <thead>
                <tr className='bg-gradient-to-r from-[#FFD587]/20 to-[#9D2F6A]/20 border border-[#FFD587]/20 text-[#FFD587]'>
                  <th className='px-2 sm:px-4 py-2 font-["Blinker"] text-left'>Rank</th>
                  <th className='px-2 sm:px-4 py-2 font-["Blinker"] text-left'>Team</th>
                  <th className='px-2 sm:px-4 py-2 font-["Blinker"] text-left'>Leader</th>
                  <th className='px-2 sm:px-4 py-2 font-["Blinker"] text-left'>Points</th>
                </tr>
              </thead>
              <tbody>
                {teamsWithRanks.map((team, index) => {
                  const rank = team.rank || 0
                  const rankColors: Record<number, string> = {
                    1: "bg-gradient-to-r from-[#FFD587]/40 to-[#ff6b9d]/40 border-[#FFD587]/60 text-[#FFD587]",
                    2: "bg-gradient-to-r from-[#C0C0C0]/30 to-[#808080]/30 border-[#C0C0C0]/50 text-[#C0C0C0]",
                    3: "bg-gradient-to-r from-[#CD7F32]/30 to-[#8B4513]/30 border-[#CD7F32]/50 text-[#CD7F32]",
                  }

                  const rowHighlight = rank <= 3 
                    ? `border-b border-[#FFD587]/20 bg-gradient-to-r from-[#1c1829]/30 via-[#1b1828]/30 to-transparent hover:from-[#1c1829]/50` 
                    : `border-b border-[#FFD587]/5 hover:bg-gradient-to-r hover:from-[#1c1829]/20 hover:to-transparent`

                  return (
                    <motion.tr 
                      key={team._id} 
                      className={`${rowHighlight} border border-[#FFD587]/20 hover:bg-white/10 transition-colors duration-300`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <td className='px-2 sm:px-4 py-2 text-left whitespace-nowrap'>
                        <div
                          className={`
                          inline-flex h-8 w-8 sm:h-10 sm:w-10 rounded-full items-center justify-center font-["Blinker"] font-bold border text-xs sm:text-sm
                          ${rank <= 3 && rankColors[rank] ? rankColors[rank] : "bg-gradient-to-br from-[#1c1829]/50 to-[#111117]/50 border-[#FFD587]/10 text-[#F6F1E2]/70"}
                        `}
                        >
                          {rank}
                        </div>
                      </td>
                      <td className='px-2 sm:px-4 py-2 text-left font-medium text-[#FFD587] whitespace-nowrap'>
                        <button 
                          className='hover:text-[#F6F1E2] transition-colors duration-300 cursor-pointer text-xs sm:text-sm font-["Blinker"] text-left' 
                          onClick={() => displayTeamMembers(team.teamCode)}
                        >
                          {team.teamName}
                        </button>
                      </td>
                      <td className='px-2 sm:px-4 py-2 text-left text-white/70 whitespace-nowrap'>
                        <span className='text-xs sm:text-sm font-["Blinker"]'>{team.leaderName}</span>
                      </td>
                      <td className='px-2 sm:px-4 py-2 text-left text-white/70 whitespace-nowrap'>
                        <span className='text-xs sm:text-sm font-["Blinker"]'>{team.points} pts</span>
                      </td>
                    </motion.tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination controls */}
          <div className='flex flex-col sm:flex-row items-center justify-between gap-4'>
            <div className='text-[#F6F1E2]/60 text-sm font-["Blinker"] order-2 sm:order-1'>
              Page {currentPage} of {totalPages}
            </div>
            <div className='flex flex-wrap justify-center gap-2 order-1 sm:order-2'>
              <button
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                className={`px-3 sm:px-4 py-2 rounded-md text-[#F6F1E2] text-xs sm:text-sm border transition-all duration-300 font-["Blinker"] ${
                  currentPage === 1 
                    ? "border-[#FFD587]/10 bg-gradient-to-br from-[#1c1829]/30 to-[#111117]/30 cursor-not-allowed opacity-50" 
                    : "border-[#FFD587]/30 bg-gradient-to-br from-[#1c1829]/70 to-[#111117]/70 hover:bg-gradient-to-br hover:from-[#1c1829] hover:to-[#111117] hover:border-[#FFD587]/50 hover:scale-105"
                }`}
              >
                First
              </button>
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-3 sm:px-4 py-2 rounded-md text-[#F6F1E2] text-xs sm:text-sm border transition-all duration-300 font-["Blinker"] ${
                  currentPage === 1 
                    ? "border-[#FFD587]/10 bg-gradient-to-br from-[#1c1829]/30 to-[#111117]/30 cursor-not-allowed opacity-50" 
                    : "border-[#FFD587]/30 bg-gradient-to-br from-[#1c1829]/70 to-[#111117]/70 hover:bg-gradient-to-br hover:from-[#1c1829] hover:to-[#111117] hover:border-[#FFD587]/50 hover:scale-105"
                }`}
              >
                Previous
              </button>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-3 sm:px-4 py-2 rounded-md text-[#F6F1E2] text-xs sm:text-sm border transition-all duration-300 font-["Blinker"] ${
                  currentPage === totalPages 
                    ? "border-[#FFD587]/10 bg-gradient-to-br from-[#1c1829]/30 to-[#111117]/30 cursor-not-allowed opacity-50" 
                    : "border-[#FFD587]/30 bg-gradient-to-br from-[#1c1829]/70 to-[#111117]/70 hover:bg-gradient-to-br hover:from-[#1c1829] hover:to-[#111117] hover:border-[#FFD587]/50 hover:scale-105"
                }`}
              >
                Next
              </button>
              <button
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className={`px-3 sm:px-4 py-2 rounded-md text-[#F6F1E2] text-xs sm:text-sm border transition-all duration-300 font-["Blinker"] ${
                  currentPage === totalPages 
                    ? "border-[#FFD587]/10 bg-gradient-to-br from-[#1c1829]/30 to-[#111117]/30 cursor-not-allowed opacity-50" 
                    : "border-[#FFD587]/30 bg-gradient-to-br from-[#1c1829]/70 to-[#111117]/70 hover:bg-gradient-to-br hover:from-[#1c1829] hover:to-[#111117] hover:border-[#FFD587]/50 hover:scale-105"
                }`}
              >
                Last
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
