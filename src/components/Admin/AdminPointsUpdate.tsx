"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useSession } from "next-auth/react"
import axios from "axios"
import toast from "react-hot-toast"
import NotFound from "../../app/not-found"

interface Team {
  id: string
  name: string
  teamCode: string
  points: number
  leaderName: string
  createdAt: string
}

interface ApiResponse {
  success: boolean
  teams?: Team[]
  team?: Team
  message?: string
  error?: string
}

export default function AdminPointsUpdate() {
  const { data: session, status } = useSession()
  const [teams, setTeams] = useState<Team[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [updating, setUpdating] = useState<string | null>(null)

  // Check if user is admin
  const isAdmin = session?.user?.role === 'ADMIN'
  const isLoading = status === 'loading'

  useEffect(() => {
    if (!isLoading && !isAdmin) {
      setLoading(false)
      return
    }
    
    if (isAdmin) {
      fetchTeams()
    }
  }, [isAdmin, isLoading])

  const fetchTeams = async () => {
    try {
      setLoading(true)
      const response = await axios.get<ApiResponse>('/api/admin/teams/points')
      
      if (response.data?.success) {
        setTeams(response.data.teams || [])
      } else {
        throw new Error(response.data?.error || 'Failed to fetch teams')
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to fetch teams")
      toast.error("Failed to load teams")
    } finally {
      setLoading(false)
    }
  }

  const updateTeamPoints = async (teamId: string, newPoints: number) => {
    try {
      setUpdating(teamId)
      const response = await axios.put<ApiResponse>('/api/admin/teams/points', {
        teamId,
        points: newPoints
      })

      if (response.data?.success) {
        // Update the team in the local state
        setTeams(teams.map(team => 
          team.id === teamId 
            ? { ...team, points: newPoints }
            : team
        ))
        
        toast.success(`${response.data?.message || 'Points updated successfully'} - Leaderboard will refresh automatically`)
      } else {
        throw new Error(response.data?.error || 'Failed to update points')
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update points")
    } finally {
      setUpdating(null)
    }
  }

  const handlePointsChange = (teamId: string, value: string) => {
    const points = parseInt(value) || 0
    if (points >= 0) {
      updateTeamPoints(teamId, points)
    }
  }

  const filteredTeams = teams.filter(team =>
    team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    team.leaderName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Show 404 if not admin
  if (!isLoading && !isAdmin) {
    return <NotFound />
  }

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117] flex items-center justify-center pt-20 px-4'>
        <div className='relative flex h-[300px] sm:h-[400px] w-full flex-col items-center justify-center border border-[#FFD587]/20 rounded-3xl bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 backdrop-blur-xl shadow-xl hover:border-[#FFD587]/40 transition-all duration-300 group overflow-hidden max-w-[480px] mx-auto'>
          <p className='text-[#F6F1E2] text-lg sm:text-xl mb-6 font-["Blinker"] tracking-wide'>Loading Teams...</p>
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
            onClick={fetchTeams}
            className='mt-4 bg-red-500/30 hover:bg-red-500/40 text-[#F6F1E2] font-["Blinker"] font-bold py-2 px-4 rounded border border-red-500/20 transition-colors duration-300'
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-[#1c1829] via-[#1b1828] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117] pt-20 px-4 sm:px-6 lg:px-8 pb-8'>
      <div className='max-w-7xl mx-auto'>
        <div className='bg-gradient-to-br from-[#1c1829]/30 via-[#1b1828]/30 to-[#111117]/30 backdrop-blur-xl p-4 sm:p-6 lg:p-8 rounded-2xl border border-[#FFD587]/10 shadow-xl'>
          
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
              ADMIN POINTS UPDATE
            </motion.h1>
            <div className="w-24 sm:w-32 lg:w-40 xl:w-48 h-1 bg-gradient-to-r from-[#FFD587] to-[#9D2F6A] mx-auto mb-4"></div>
            <p className='text-base sm:text-lg lg:text-xl text-[#F6F1E2]/80 text-center font-["Blinker"] tracking-wide'>Update team points for leaderboard</p>
          </div>

          {/* Search Bar */}
          <div className='flex justify-center mb-6'>
            <div className='w-full max-w-md'>
              <input
                type="text"
                placeholder="Search teams..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='w-full bg-gradient-to-br from-[#1c1829] to-[#111117] border border-[#FFD587]/20 text-[#F6F1E2] rounded-md px-4 py-2 text-sm focus:outline-none focus:border-[#FFD587]/50 font-["Blinker"] placeholder-[#F6F1E2]/50'
              />
            </div>
          </div>

          {/* Teams Table */}
          <div className='backdrop-blur-sm p-3 sm:p-4 lg:p-6 rounded-2xl border border-[#FFD587]/10 mb-6 bg-gradient-to-br from-[#1c1829]/20 via-[#1b1828]/20 to-[#111117]/20 overflow-x-auto'>
            <div className='text-[#F6F1E2]/60 pl-1 text-xs sm:text-sm mb-4 font-["Blinker"]'>
              Total Teams: {filteredTeams.length}
            </div>
            <table className='w-full border-collapse text-[#F6F1E2]/90 min-w-[600px]'>
              <thead>
                <tr className='bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 border-b border-[#FFD587]/10'>
                  <th className='px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs font-["Blinker"] font-medium uppercase tracking-wider text-[#FFD587]'>Team Name</th>
                  <th className='px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs font-["Blinker"] font-medium uppercase tracking-wider text-[#FFD587]'>Leader</th>
                  <th className='px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs font-["Blinker"] font-medium uppercase tracking-wider text-[#FFD587]'>Current Points</th>
                  <th className='px-3 sm:px-4 lg:px-6 py-3 sm:py-4 text-left text-xs font-["Blinker"] font-medium uppercase tracking-wider text-[#FFD587]'>Update Points</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeams.map((team, index) => (
                  <motion.tr 
                    key={team.id} 
                    className='border-b border-[#FFD587]/5 hover:bg-gradient-to-r hover:from-[#1c1829]/20 hover:to-transparent transition-all duration-500'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <td className='px-3 sm:px-4 lg:px-6 py-3 sm:py-4 whitespace-nowrap'>
                      <div className='text-xs sm:text-sm font-["Blinker"] font-medium text-[#F6F1E2]'>
                        {team.name}
                      </div>
                    </td>
                    <td className='px-3 sm:px-4 lg:px-6 py-3 sm:py-4 whitespace-nowrap'>
                      <div className='text-xs sm:text-sm font-["Blinker"] text-[#F6F1E2]/80'>
                        {team.leaderName}
                      </div>
                    </td>
                    <td className='px-3 sm:px-4 lg:px-6 py-3 sm:py-4 whitespace-nowrap'>
                      <span className='px-2 sm:px-3 py-1 inline-flex text-xs leading-5 font-["Blinker"] font-semibold rounded-full bg-gradient-to-r from-[#1c1829]/50 to-[#111117]/50 text-[#FFD587] border border-[#FFD587]/20'>
                        {team.points} pts
                      </span>
                    </td>
                    <td className='px-3 sm:px-4 lg:px-6 py-3 sm:py-4 whitespace-nowrap'>
                      <div className='flex items-center space-x-2'>
                        <input
                          type="number"
                          min="0"
                          defaultValue={team.points}
                          disabled={updating === team.id}
                          onBlur={(e) => {
                            const newValue = e.target.value
                            if (newValue !== team.points.toString()) {
                              handlePointsChange(team.id, newValue)
                            }
                          }}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              const newValue = (e.target as HTMLInputElement).value
                              if (newValue !== team.points.toString()) {
                                handlePointsChange(team.id, newValue)
                              }
                            }
                          }}
                          className='w-20 bg-gradient-to-br from-[#1c1829] to-[#111117] border border-[#FFD587]/20 text-[#F6F1E2] rounded-md px-2 py-1 text-xs focus:outline-none focus:border-[#FFD587]/50 font-["Blinker"]'
                        />
                        {updating === team.id && (
                          <div className='text-[#FFD587] text-xs'>
                            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                          </div>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Stats */}
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6'>
            <div className='bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 border border-[#FFD587]/20 rounded-lg p-4 text-center'>
              <p className='text-[#FFD587] font-["pricedown"] text-lg mb-1'>Total Teams</p>
              <p className='text-[#F6F1E2] font-["Blinker"] text-2xl font-bold'>{teams.length}</p>
            </div>
            <div className='bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 border border-[#FFD587]/20 rounded-lg p-4 text-center'>
              <p className='text-[#FFD587] font-["pricedown"] text-lg mb-1'>Highest Score</p>
              <p className='text-[#F6F1E2] font-["Blinker"] text-2xl font-bold'>{teams.length > 0 ? Math.max(...teams.map(t => t.points)) : 0}</p>
            </div>
            <div className='bg-gradient-to-br from-[#1c1829]/50 via-[#1b1828]/50 to-[#111117]/50 border border-[#FFD587]/20 rounded-lg p-4 text-center'>
              <p className='text-[#FFD587] font-["pricedown"] text-lg mb-1'>Average Score</p>
              <p className='text-[#F6F1E2] font-["Blinker"] text-2xl font-bold'>
                {teams.length > 0 ? Math.round(teams.reduce((sum, t) => sum + t.points, 0) / teams.length) : 0}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
