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
      } catch (error) {
        console.error("Error fetching teams:", error)
        setError(error instanceof Error ? error.message : "Failed to fetch teams")
      } finally {
        setLoading(false)
      }
    }

    fetchTeams()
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
          console.error("Error fetching user data:", error)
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
          <div className='bg-gradient-to-br from-[#1c1829]/90 via-[#1b1828]/90 to-[#111117]/90 text-[#F6F1E2] backdrop-blur-md rounded-lg p-4 border border-[#ff6b9d]/30 max-w-[400px] text-center relative shadow-2xl'>
            <button onClick={() => toast.dismiss(t.id)} className='absolute top-2 right-2 text-[#F6F1E2] bg-transparent hover:text-[#ff6b9d] transition duration-200'>
              ✖
            </button>
            <p className='text-2xl font-bold text-[#ff6b9d] mb-1'>
              Team Name:
              <span className='font-normal text-[#F6F1E2] ml-1'>{teamName}</span>
            </p>

            <p className='text-xl font-bold text-[#ff6b9d] my-2'>Team Members:</p>
            <div className='text-[#F6F1E2]/80 text-sm space-y-4'>{teamMembers?.length ? teamMembers.map((member, index) => <div key={index}>{member}</div>) : <div>No members available.</div>}</div>
          </div>
        ),
        { duration: Infinity }
      )
    } catch (error) {
      console.error("Error displaying team members:", error)
      toast.error("Error displaying team members. Please try again.")
    }
  }

  const calculateTimeDifference = (inputTime: string) => {
    try {
      const currentTime = new Date()
      const [datePart, timePart] = inputTime.split(" ")
      const [day, month] = datePart.split("/").map(Number)
      const [hours, minutes] = timePart.split(":").map(Number)

      if (isNaN(day) || isNaN(month) || isNaN(hours) || isNaN(minutes) || day < 1 || day > 31 || month < 1 || month > 12 || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
        return "Invalid time format"
      }

      const targetTime = new Date(currentTime.getFullYear(), month - 1, day, hours, minutes, 0, 0)

      const differenceInMilliseconds = targetTime.getTime() - currentTime.getTime()
      const differenceInMinutes = Math.abs(Math.floor(differenceInMilliseconds / (1000 * 60)))
      const hoursDifference = Math.floor(differenceInMinutes / 60)
      const minutesDifference = differenceInMinutes % 60

      return `${hoursDifference}h ${minutesDifference}m`
    } catch (error) {
      console.error("Error in calculateTimeDifference:", error)
      return "Error calculating time difference"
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
      <div className='min-h-screen bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117] flex items-center justify-center'>
        <div className='relative flex h-[480px] w-full flex-col items-center justify-center border border-[#ff6b9d]/20 rounded-3xl bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 backdrop-blur-xl shadow-xl hover:border-[#ff6b9d]/40 transition-all duration-300 group overflow-hidden max-w-[480px] mx-auto'>
          <p className='text-[#F6F1E2]/70 text-xl mb-4'>Loading Leaderboard...</p>
          <motion.div
            className='w-56 mx-auto opacity-50 group-hover:opacity-100 transition-all duration-300 relative z-10 drop-shadow-2xl transform group-hover:scale-110'
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.5, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-full h-56 bg-gradient-to-br from-[#ff6b9d] to-[#9d2f6a] rounded-full animate-pulse"></div>
          </motion.div>
          <div className='absolute inset-0 bg-gradient-to-r from-[#ff6b9d]/5 via-transparent to-[#ff6b9d]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117] flex items-center justify-center px-6'>
        <div className='backdrop-blur-sm p-6 rounded-2xl border border-red-500/20 mb-8 text-center bg-gradient-to-br from-[#1c1829]/70 via-[#1b1828]/70 to-[#111117]/70 text-red-400'>
          <p>Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className='mt-2 bg-red-500/30 hover:bg-red-500/40 text-[#F6F1E2] font-bold py-1 px-4 rounded border border-red-500/20 transition-colors duration-300'
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  const teamsWithRanks = computeRanksWithTies()

  return (
    <div className='min-h-screen bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117] p-4 md:p-8'>
      <div className='max-w-7xl mx-auto'>
        <div className='bg-gradient-to-br from-[#1c1829]/30 via-[#1b1828]/30 to-[#111117]/30 backdrop-blur-xl p-8 rounded-2xl border border-[#ff6b9d]/10 shadow-xl'>
          
          {/* Header */}
          <div className='flex flex-col items-center justify-center mb-8'>
            <motion.h1 
              className='text-4xl md:text-6xl text-center font-bold tracking-wide mb-4'
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className='bg-clip-text text-transparent bg-gradient-to-r from-[#ff6b9d] via-[#F6F1E2] to-[#4ecdc4]'>
                PANTHEON'25 LEADERBOARD
              </span>
            </motion.h1>
            <div className="w-32 sm:w-40 lg:w-48 h-1 bg-gradient-to-r from-[#ff6b9d] to-[#4ecdc4] mx-auto mb-4"></div>
            <p className='text-xl text-[#F6F1E2]/60 text-center'>Rankings based on team points</p>
          </div>

          {/* Teams per page selector */}
          <div className='flex justify-end mb-6'>
            <div className='flex items-center space-x-2'>
              <label htmlFor='teamsPerPage' className='text-[#F6F1E2]/70 text-sm'>
                Teams per page:
              </label>
              <select
                id='teamsPerPage'
                value={teamsPerPage}
                onChange={handleTeamsPerPageChange}
                className='bg-gradient-to-br from-[#1c1829] to-[#111117] border border-[#ff6b9d]/20 text-[#F6F1E2] rounded-md px-2 py-1 text-sm focus:outline-none focus:border-[#ff6b9d]/50'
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
              <div className='text-center'>
                <h2 className='text-2xl font-bold text-[#ff6b9d] mb-4'>Your Team</h2>
                <div className='p-4 bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 border border-[#ff6b9d]/20 rounded-lg backdrop-blur-sm'>
                  <p className='text-lg font-semibold text-[#ff6b9d] mb-2'>
                    Team Name: <span className='text-[#F6F1E2]/70'>{userTeam.teamName}</span>
                  </p>
                  <p className='text-md text-[#ff6b9d] mb-2'>
                    Points: <span className='text-[#F6F1E2]/70'>{userTeam.points}</span>
                  </p>
                  <p className='text-md text-[#ff6b9d]'>
                    Leader: <span className='text-[#F6F1E2]/70'>{userTeam.leaderName}</span>
                  </p>
                  {/* Find and show the rank if the team is in current page */}
                  {(() => {
                    const teamsWithRanks = computeRanksWithTies()
                    const teamWithRank = teamsWithRanks.find((team) => team.teamCode === userTeam.teamCode)
                    return teamWithRank ? (
                      <p className='text-md text-[#ff6b9d] mt-2'>
                        Current Rank: <span className='text-[#F6F1E2]/70'>#{teamWithRank.rank}</span>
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
              <div className='text-center'>
                <h2 className='text-2xl font-bold text-[#ff6b9d] mb-4'>Your Team</h2>
                <div className='p-4 bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 border border-[#ff6b9d]/20 rounded-lg backdrop-blur-sm'>
                  <p className='text-sm text-[#F6F1E2]/70'>Loading your team information...</p>
                </div>
              </div>
            </div>
          )}

          {/* No team message for authenticated users */}
          {session && !userTeam && !userTeamLoading && (
            <div className='flex justify-center mb-6'>
              <div className='text-center'>
                <h2 className='text-2xl font-bold text-[#ff6b9d] mb-4'>Your Team</h2>
                <div className='p-4 bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 border border-[#ff6b9d]/20 rounded-lg backdrop-blur-sm'>
                  <p className='text-sm text-[#F6F1E2]/70'>You are not part of any team.</p>
                </div>
              </div>
            </div>
          )}

          {/* Last Updated */}
          <div className='text-center mb-6'>
            <span className='text-[#F6F1E2]/60 text-sm'>Last Updated: {calculateTimeDifference("04/09 18:00")}</span>
          </div>

          {/* Teams Table */}
          <div className='backdrop-blur-sm p-6 rounded-2xl border border-[#ff6b9d]/10 mb-6 bg-gradient-to-br from-[#1c1829]/20 via-[#1b1828]/20 to-[#111117]/20 overflow-x-auto'>
            <span className='text-[#F6F1E2]/60 pl-1 text-sm mb-4 block'>Click on Team Name to view Members</span>
            <table className='w-full border-collapse text-[#F6F1E2]/90'>
              <thead>
                <tr className='bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 border-b border-[#ff6b9d]/10'>
                  <th className='px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-[#ff6b9d]'>Rank</th>
                  <th className='px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-[#ff6b9d]'>Team</th>
                  <th className='px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-[#ff6b9d]'>Leader</th>
                  <th className='px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-[#ff6b9d]'>Points</th>
                </tr>
              </thead>
              <tbody>
                {teamsWithRanks.map((team, index) => {
                  const rank = team.rank || 0
                  const rankColors: Record<number, string> = {
                    1: "bg-gradient-to-r from-[#ff6b9d]/40 to-[#9d2f6a]/40 border-[#ff6b9d]/60 text-[#ff6b9d]",
                    2: "bg-gradient-to-r from-[#C0C0C0]/30 to-[#808080]/30 border-[#C0C0C0]/50 text-[#C0C0C0]",
                    3: "bg-gradient-to-r from-[#CD7F32]/30 to-[#8B4513]/30 border-[#CD7F32]/50 text-[#CD7F32]",
                  }

                  const rowHighlight = rank <= 3 
                    ? `border-b border-[#ff6b9d]/20 bg-gradient-to-r from-[#1c1829]/30 via-[#1b1828]/30 to-transparent hover:from-[#1c1829]/50` 
                    : `border-b border-[#ff6b9d]/5 hover:bg-gradient-to-r hover:from-[#1c1829]/20 hover:to-transparent`

                  return (
                    <motion.tr 
                      key={team._id} 
                      className={`${rowHighlight} transition-all duration-500 cursor-pointer`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ scale: 1.01 }}
                    >
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='flex items-center'>
                          <div
                            className={`
                            flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center font-bold border text-sm
                            ${rank <= 3 && rankColors[rank] ? rankColors[rank] : "bg-gradient-to-br from-[#1c1829]/50 to-[#111117]/50 border-[#ff6b9d]/10 text-[#F6F1E2]/70"}
                          `}
                          >
                            {rank}
                          </div>
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div 
                          className='text-sm font-medium text-[#ff6b9d] hover:text-[#F6F1E2] transition-colors duration-300 cursor-pointer' 
                          onClick={() => displayTeamMembers(team.teamCode)}
                        >
                          {team.teamName}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm text-[#F6F1E2]/70'>{team.leaderName}</div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap text-sm font-medium'>
                        <span className='px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gradient-to-r from-[#1c1829]/50 to-[#111117]/50 text-[#ff6b9d] border border-[#ff6b9d]/20'>
                          {team.points} pts
                        </span>
                      </td>
                    </motion.tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination controls */}
          <div className='flex items-center justify-between'>
            <div className='text-[#F6F1E2]/60 text-sm'>
              Page {currentPage} of {totalPages}
            </div>
            <div className='flex space-x-2'>
              <button
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-md text-[#F6F1E2] text-sm border transition-all duration-300 ${
                  currentPage === 1 
                    ? "border-[#ff6b9d]/10 bg-gradient-to-br from-[#1c1829]/30 to-[#111117]/30 cursor-not-allowed opacity-50" 
                    : "border-[#ff6b9d]/30 bg-gradient-to-br from-[#1c1829]/70 to-[#111117]/70 hover:bg-gradient-to-br hover:from-[#1c1829] hover:to-[#111117] hover:border-[#ff6b9d]/50 hover:scale-105"
                }`}
              >
                First
              </button>
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-md text-[#F6F1E2] text-sm border transition-all duration-300 ${
                  currentPage === 1 
                    ? "border-[#ff6b9d]/10 bg-gradient-to-br from-[#1c1829]/30 to-[#111117]/30 cursor-not-allowed opacity-50" 
                    : "border-[#ff6b9d]/30 bg-gradient-to-br from-[#1c1829]/70 to-[#111117]/70 hover:bg-gradient-to-br hover:from-[#1c1829] hover:to-[#111117] hover:border-[#ff6b9d]/50 hover:scale-105"
                }`}
              >
                Previous
              </button>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 rounded-md text-[#F6F1E2] text-sm border transition-all duration-300 ${
                  currentPage === totalPages 
                    ? "border-[#ff6b9d]/10 bg-gradient-to-br from-[#1c1829]/30 to-[#111117]/30 cursor-not-allowed opacity-50" 
                    : "border-[#ff6b9d]/30 bg-gradient-to-br from-[#1c1829]/70 to-[#111117]/70 hover:bg-gradient-to-br hover:from-[#1c1829] hover:to-[#111117] hover:border-[#ff6b9d]/50 hover:scale-105"
                }`}
              >
                Next
              </button>
              <button
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 rounded-md text-[#F6F1E2] text-sm border transition-all duration-300 ${
                  currentPage === totalPages 
                    ? "border-[#ff6b9d]/10 bg-gradient-to-br from-[#1c1829]/30 to-[#111117]/30 cursor-not-allowed opacity-50" 
                    : "border-[#ff6b9d]/30 bg-gradient-to-br from-[#1c1829]/70 to-[#111117]/70 hover:bg-gradient-to-br hover:from-[#1c1829] hover:to-[#111117] hover:border-[#ff6b9d]/50 hover:scale-105"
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
