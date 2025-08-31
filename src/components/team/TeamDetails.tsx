import React, { useState } from 'react'
import {
  Users, Shield, Calendar, MessageCircle, Trash2, Crown, LogOut, 
  Copy, Check, Plus, Star, Clock, Mail, Phone
} from 'lucide-react'

interface TeamMember {
  id: string
  contact: string
  role: 'LEADER' | 'MEMBER'
  isLeader: boolean
  joinedAt: string
  memberName: string
  user: {
    id: string
    name: string
    email: string
    image: string
  }
}

interface Team {
  id: string
  name: string
  teamCode: string
  createdAt: string
  updatedAt: string
  members: TeamMember[]
  events?: any[]
}

interface TeamDetailsProps {
  team: Team
  userId: string | undefined
  onLeaveTeam: () => void
  onDeleteTeam: () => void
  onRemoveMember: (memberId: string, teamId: string ) => void
  onMakeLeader: (memberId: string) => void
}

export default function TeamDetails({
  team,
  userId,
  onLeaveTeam,
  onDeleteTeam,
  onRemoveMember,
  onMakeLeader,
}: TeamDetailsProps) {
  const [copiedCode, setCopiedCode] = useState(false)
  const currentUser = team.members.find(m => m.user.id === userId)
  console.log(currentUser);
  const isLeader = currentUser?.isLeader;
  const maxMembers = 8

  console.log(team);

  const copyTeamCode = async () => {
    await navigator.clipboard.writeText(team.teamCode)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getTimeSinceJoined = (joinedAt: string) => {
    const joined = new Date(joinedAt)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - joined.getTime())
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return '1 day ago'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
    return `${Math.floor(diffDays / 30)} months ago`
  }

  return (
    <div className="min-h-screen p-2 sm:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 border border-cyan-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-purple-400/5"></div>
          <div className="relative z-10 text-center space-y-3 sm:space-y-4">
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2">
              <div className="relative">
                <Users className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-400" />
                {isLeader && (
                  <Crown className="absolute -top-1 sm:-top-2 -right-1 sm:-right-2 w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
                )}
              </div>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text break-words">
              {team.name}
            </h1>
            <div className="flex items-center justify-center gap-2 text-gray-300">
              <div className="px-3 sm:px-4 py-2 bg-black/30 rounded-full border border-cyan-400/30 flex flex-col sm:flex-row items-center gap-1 sm:gap-0">
                <span className="text-xs sm:text-sm">Team Code: </span>
                <span className="font-mono font-bold text-cyan-300 text-sm sm:text-base">{team.teamCode}</span>
                <button
                  onClick={copyTeamCode}
                  className="ml-0 sm:ml-2 p-1 hover:bg-cyan-400/20 rounded transition-colors"
                  title="Copy team code"
                >
                  {copiedCode ? (
                    <Check className="w-3 h-3 text-green-400" />
                  ) : (
                    <Copy className="w-3 h-3 text-cyan-400" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-400/30 rounded-lg sm:rounded-xl p-4 sm:p-6 backdrop-blur-sm">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <Users className="w-4 h-4 sm:w-6 sm:h-6 text-cyan-400" />
              <span className="text-xs sm:text-sm font-medium text-cyan-300">Members</span>
            </div>
            <div className="text-xl sm:text-3xl font-bold text-white">{team.members.length}</div>
            <div className="text-xs text-cyan-200/70">of {maxMembers} max</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-400/30 rounded-lg sm:rounded-xl p-4 sm:p-6 backdrop-blur-sm">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <Plus className="w-4 h-4 sm:w-6 sm:h-6 text-purple-400" />
              <span className="text-xs sm:text-sm font-medium text-purple-300">Available</span>
            </div>
            <div className="text-xl sm:text-3xl font-bold text-white">{maxMembers - team.members.length}</div>
            <div className="text-xs text-purple-200/70">open slots</div>
          </div>

          <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-400/30 rounded-lg sm:rounded-xl p-4 sm:p-6 backdrop-blur-sm col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <Calendar className="w-4 h-4 sm:w-6 sm:h-6 text-green-400" />
              <span className="text-xs sm:text-sm font-medium text-green-300">Created</span>
            </div>
            <div className="text-lg sm:text-lg font-bold text-white">{formatDate(team.createdAt)}</div>
            <div className="text-xs text-green-200/70">team birthday</div>
          </div>

          <div className="bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-400/30 rounded-lg sm:rounded-xl p-4 sm:p-6 backdrop-blur-sm col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <Star className="w-4 h-4 sm:w-6 sm:h-6 text-amber-400" />
              <span className="text-xs sm:text-sm font-medium text-amber-300">Events</span>
            </div>
            <div className="text-xl sm:text-3xl font-bold text-white">{team.events?.length || 0}</div>
            <div className="text-xs text-amber-200/70">total events</div>
          </div>
        </div>

        {/* Members Section */}
        <div className="bg-black/20 border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-3">
            <h2 className="flex items-center gap-2 sm:gap-3 text-xl sm:text-2xl font-bold text-white">
              <Users className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
              Team Roster
            </h2>
            {isLeader && (
              <div className="flex items-center gap-2 px-3 py-1 bg-yellow-400/20 border border-yellow-400/30 rounded-full w-fit">
                <Crown className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400" />
                <span className="text-xs font-medium text-yellow-300">Team Leader</span>
              </div>
            )}
          </div>

          <div className="space-y-3 sm:space-y-4">
            {team.members.map((member, index) => (
              <div
                key={member.id}
                className={`group relative overflow-hidden rounded-lg sm:rounded-xl border transition-all duration-300 hover:scale-lauda-[1.01] sm:hover:scale-lauda-[1.02] hover:shadow-xl ${
                  member.id === currentUser?.id
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-cyan-400/40 shadow-cyan-400/20'
                    : 'bg-gradient-to-r from-slate-800/50 to-slate-700/50 border-slate-600/30 hover:border-slate-500/50'
                }`}
              >
                <div className="p-3 sm:p-4 lg:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                      {/* Avatar with enhanced styling */}
                      <div className="relative flex-shrink-0">
                        <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${
                          member.isLeader 
                            ? 'from-yellow-400 to-amber-400' 
                            : 'from-cyan-400 to-purple-400'
                        } p-0.5`}>
                          <div className="w-full h-full rounded-full bg-slate-900"></div>
                        </div>
                        <img
                          src={member.user.image}
                          alt={member.user.name}
                          className="relative w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full object-cover"
                        />
                        {member.isLeader && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-slate-900">
                            <Crown className="w-2 h-2 sm:w-3 sm:h-3 text-slate-900" />
                          </div>
                        )}
                        {member.id === currentUser?.id && (
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-cyan-400 rounded-full flex items-center justify-center border-2 border-slate-900">
                            <Star className="w-2 h-2 sm:w-3 sm:h-3 text-slate-900" />
                          </div>
                        )}
                      </div>

                      {/* Member Info */}
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                          <h3 className="text-lg sm:text-xl font-bold text-white truncate">
                            {member.memberName}
                          </h3>
                          {member.id === currentUser?.id && (
                            <span className="px-2 py-1 text-xs font-bold text-cyan-900 bg-cyan-400 rounded-full w-fit">
                              YOU
                            </span>
                          )}
                        </div>
                        
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-gray-300">
                          <div className="flex items-center gap-1">
                            <Phone className="w-3 h-3 flex-shrink-0" />
                            <span className="font-mono truncate">{member.contact}</span>
                          </div>
                          <div className="flex items-center gap-1 min-w-0">
                            <Mail className="w-3 h-3 flex-shrink-0" />
                            <span className="truncate">{member.user.email}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                          <Clock className="w-3 h-3 flex-shrink-0" />
                          <span>Joined {getTimeSinceJoined(member.joinedAt)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Role & Actions */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                      <div className={`px-3 sm:px-4 py-1 sm:py-2 rounded-full font-bold text-xs sm:text-sm border-2 whitespace-nowrap ${
                        member.isLeader 
                          ? 'bg-yellow-400/20 text-yellow-300 border-yellow-400/40' 
                          : 'bg-cyan-400/20 text-cyan-300 border-cyan-400/40'
                      }`}>
                        {member.role}
                      </div>

                      {/* Leader Actions */}
                      {isLeader && member.id !== currentUser?.id && (
                        <div className="flex gap-2 transition-opacity duration-200">
                          <button
                            onClick={() => onMakeLeader(member?.user?.id)}
                            className="p-2 sm:p-3 bg-yellow-500/20 border border-yellow-400/40 rounded-lg hover:bg-yellow-500/30 hover:scale-lauda-110 transition-all duration-200 group/btn"
                            title="Promote to Leader"
                          >
                            <Crown className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 group-hover/btn:text-yellow-300" />
                          </button>
                          <button
                            onClick={() => onRemoveMember(team.id , member?.user.id )}
                            className="p-2 sm:p-3 bg-red-500/20 border border-red-400/40 rounded-lg hover:bg-red-500/30 hover:scale-lauda-110 transition-all duration-200 group/btn"
                            title="Remove Member"
                          >
                            <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 text-red-400 group-hover/btn:text-red-300" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Member number indicator */}
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 w-6 h-6 sm:w-8 sm:h-8 bg-black/40 border border-white/20 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 gap-3 sm:gap-4">
          <button
            onClick={onLeaveTeam}
            className="group bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-400/40 text-orange-300 font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-lg sm:rounded-xl hover:from-orange-500/30 hover:to-red-500/30 hover:border-orange-400/60 hover:scale-lauda-[1.02] transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3"
          >
            <LogOut className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-sm sm:text-base">Leave Team</span>
          </button>

          {isLeader && (
            <button
              onClick={onDeleteTeam}
              className="group bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-400/40 text-red-300 font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-lg sm:rounded-xl hover:from-red-500/30 hover:to-pink-500/30 hover:border-red-400/60 hover:scale-lauda-[1.02] transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3"
            >
              <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-sm sm:text-base">Delete Team</span>
            </button>
          )}
        </div>

        {/* Team Statistics Footer */}
        <div className="bg-black/20 border border-white/10 rounded-lg sm:rounded-xl p-3 sm:p-4 backdrop-blur-sm">
          <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
            <div>
              <div className="text-xs text-gray-400 mb-1">Created</div>
              <div className="text-xs text-white">{formatDate(team.createdAt)}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">Updated</div>
              <div className="text-xs text-white">{formatDate(team.updatedAt)}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">Status</div>
              <div className="text-xs text-green-400 font-medium">Active</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}