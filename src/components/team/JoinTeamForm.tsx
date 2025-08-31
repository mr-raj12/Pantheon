import React, { useState } from 'react'

interface JoinTeamFormProps {
  onSubmit: (data: { teamId: string; memberMobile: string }) => void
}

export default function JoinTeamForm({ onSubmit }: JoinTeamFormProps) {
  const [teamCode, setTeamCode] = useState('')
  const [memberMobile, setMemberMobile] = useState('')
  const [errors, setErrors] = useState<{ teamCode?: string; memberMobile?: string }>({})

  const validateForm = () => {
    const newErrors: { teamCode?: string; memberMobile?: string } = {}

    // Team Code validation
    if (!teamCode.trim()) {
      newErrors.teamCode = 'Team Code is required'
    } else if (teamCode.trim().length !== 6) {
      newErrors.teamCode = 'Team Code must be exactly 6 characters'
    }

    // Mobile number validation
    if (!memberMobile.trim()) {
      newErrors.memberMobile = 'Mobile number is required'
    } else if (!/^[6-9]\d{9}$/.test(memberMobile.trim())) {
      newErrors.memberMobile = 'Please enter a valid 10-digit mobile number'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      onSubmit({
        teamId: teamCode.trim(),
        memberMobile: memberMobile.trim()
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-[#cf43cf] text-sm mb-2 font-mono">Team Code</label>
        <input
          type="text"
          placeholder="Enter 6-digit team code"
          value={teamCode}
          onChange={(e) => {
            const value = e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '') // Allow alphanumeric only
            if (value.length <= 6) {
              setTeamCode(value)
              if (errors.teamCode) {
                setErrors(prev => ({ ...prev, teamCode: undefined }))
              }
            }
          }}
          className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none transition-colors backdrop-blur-sm ${
            errors.teamCode 
              ? 'border-red-400/50 focus:border-red-400' 
              : 'border-[#cf43cf]/30 focus:border-[#cf43cf]'
          }`}
          maxLength={6}
          required
        />
        {errors.teamCode && (
          <p className="text-red-400 text-xs mt-1 font-mono">{errors.teamCode}</p>
        )}
      </div>

      <div>
        <label className="block text-[#cf43cf] text-sm mb-2 font-mono">Mobile Number</label>
        <input
          type="tel"
          placeholder="Enter mobile number"
          value={memberMobile}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, '') // Only allow digits
            if (value.length <= 10) {
              setMemberMobile(value)
              if (errors.memberMobile) {
                setErrors(prev => ({ ...prev, memberMobile: undefined }))
              }
            }
          }}
          className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none transition-colors backdrop-blur-sm ${
            errors.memberMobile 
              ? 'border-red-400/50 focus:border-red-400' 
              : 'border-[#cf43cf]/30 focus:border-[#cf43cf]'
          }`}
          maxLength={10}
          required
        />
        {errors.memberMobile && (
          <p className="text-red-400 text-xs mt-1 font-mono">{errors.memberMobile}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-[#cf43cf]/80 to-[#905a90]/80 text-white font-semibold py-3 px-6 rounded-lg hover:from-[#cf43cf] hover:to-[#905a90] transition-all duration-300 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!teamCode.trim() || !memberMobile.trim()}
      >
        Join Team
      </button>
    </form>
  )
}