import React, { useState } from 'react'

interface CreateTeamFormProps {
  onSubmit: (data: { teamName: string; leaderMobile: string }) => void
}

export default function CreateTeamForm({ onSubmit }: CreateTeamFormProps) {
  const [teamName, setTeamName] = useState('')
  const [leaderMobile, setLeaderMobile] = useState('')
  const [errors, setErrors] = useState<{ teamName?: string; leaderMobile?: string }>({})

  const validateForm = () => {
    const newErrors: { teamName?: string; leaderMobile?: string } = {}

    // Team name validation
    if (!teamName.trim()) {
      newErrors.teamName = 'Team name is required'
    } else if (teamName.trim().length < 3) {
      newErrors.teamName = 'Team name must be at least 3 characters'
    } else if (teamName.trim().length > 50) {
      newErrors.teamName = 'Team name must be less than 50 characters'
    }

    // Mobile number validation
    if (!leaderMobile.trim()) {
      newErrors.leaderMobile = 'Mobile number is required'
    } else if (!/^[6-9]\d{9}$/.test(leaderMobile.trim())) {
      newErrors.leaderMobile = 'Please enter a valid 10-digit mobile number'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      onSubmit({
        teamName: teamName.trim(),
        leaderMobile: leaderMobile.trim()
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-cyan-300 text-sm mb-2 font-mono">Team Name</label>
        <input
          type="text"
          placeholder="Enter team name"
          value={teamName}
          onChange={(e) => {
            setTeamName(e.target.value)
            if (errors.teamName) {
              setErrors(prev => ({ ...prev, teamName: undefined }))
            }
          }}
          className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none transition-colors backdrop-blur-sm ${
            errors.teamName 
              ? 'border-red-400/50 focus:border-red-400' 
              : 'border-cyan-400/30 focus:border-cyan-400'
          }`}
          required
        />
        {errors.teamName && (
          <p className="text-red-400 text-xs mt-1 font-mono">{errors.teamName}</p>
        )}
      </div>

      <div>
        <label className="block text-cyan-300 text-sm mb-2 font-mono">Leader Mobile</label>
        <input
          type="tel"
          placeholder="Enter mobile number"
          value={leaderMobile}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, '') // Only allow digits
            if (value.length <= 10) {
              setLeaderMobile(value)
              if (errors.leaderMobile) {
                setErrors(prev => ({ ...prev, leaderMobile: undefined }))
              }
            }
          }}
          className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none transition-colors backdrop-blur-sm ${
            errors.leaderMobile 
              ? 'border-red-400/50 focus:border-red-400' 
              : 'border-cyan-400/30 focus:border-cyan-400'
          }`}
          maxLength={10}
          required
        />
        {errors.leaderMobile && (
          <p className="text-red-400 text-xs mt-1 font-mono">{errors.leaderMobile}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-cyan-500/80 to-cyan-600/80 text-white font-semibold py-3 px-6 rounded-lg hover:from-cyan-500 hover:to-cyan-600 transition-all duration-300 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!teamName.trim() || !leaderMobile.trim()}
      >
        Create Team
      </button>
    </form>
  )
}