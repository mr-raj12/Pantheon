"use client";

import { useState, useEffect } from "react";

interface TeamDetailsProps {
  userId: string;
  teams?: Team[];
}

interface Team {
  id: string;
  name: string;
  event: string;
  members: string[];
  role: string;
  isLeader: boolean;
  status: "active" | "completed" | "upcoming";
}

export function TeamDetails({ userId, teams: propTeams }: TeamDetailsProps) {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(!propTeams);

  useEffect(() => {
    if (propTeams) {
      setTeams(propTeams);
      setLoading(false);
    } else {
      // Mock team data fallback - replace with actual API call
      setTimeout(() => {
        setTeams([
          {
            id: "team_001",
            name: "Code Crusaders",
            event: "HackQuest 2025",
            members: ["Alice Cooper", "Bob Smith", "Charlie Brown"],
            role: "Full Stack Developer",
            isLeader: true,
            status: "active"
          },
          {
            id: "team_002", 
            name: "Neural Networks",
            event: "AI Challenge",
            members: ["Diana Prince", "Eve Adams"],
            role: "ML Engineer",
            isLeader: false,
            status: "upcoming"
          },
          {
            id: "team_003",
            name: "Byte Bandits",
            event: "Cybersecurity CTF",
            members: ["Frank Castle", "Grace Hopper", "Henry Ford", "Iris West"],
            role: "Security Analyst",
            isLeader: false,
            status: "completed"
          }
        ]);
        setLoading(false);
      }, 1000);
    }
  }, [propTeams]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return {
          bg: "bg-green-500/20",
          border: "border-green-500/40",
          text: "text-green-400",
          dot: "bg-green-500"
        };
      case "upcoming":
        return {
          bg: "bg-yellow-500/20",
          border: "border-yellow-500/40", 
          text: "text-yellow-400",
          dot: "bg-yellow-500"
        };
      case "completed":
        return {
          bg: "bg-gray-500/20",
          border: "border-gray-500/40",
          text: "text-gray-400", 
          dot: "bg-gray-500"
        };
      default:
        return {
          bg: "bg-blue-500/20",
          border: "border-blue-500/40",
          text: "text-blue-400",
          dot: "bg-blue-500"
        };
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-xl border border-indigo-500/20 rounded-2xl p-6 shadow-[0_0_30px_rgba(99,102,241,0.15)]">
      <div className="flex items-center gap-3 mb-6">
        <div className="text-2xl">👥</div>
        <h2 className="text-xl font-bold font-mono text-indigo-400">TEAM_REGISTRY</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/50 to-transparent"></div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-20 bg-gray-700/30 rounded-xl border border-gray-600/30"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4 max-h-80 overflow-y-auto scrollbar-thin scrollbar-track-gray-800/50 scrollbar-thumb-indigo-500/50">
          {teams.map((team, index) => {
            const statusColors = getStatusColor(team.status);
            return (
              <div
                key={team.id}
                className={`relative group p-4 rounded-xl border ${statusColors.border} ${statusColors.bg} hover:scale-[1.02] transition-all duration-300 hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]`}
              >
                {/* Team Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold font-mono text-white text-lg">
                        {team.name}
                      </h3>
                      {team.isLeader && (
                        <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-mono border border-yellow-500/40 rounded">
                          👑 LEADER
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-mono text-gray-400 mt-1">
                      EVENT: <span className="text-cyan-400">{team.event}</span>
                    </div>
                    <div className="text-sm font-mono text-gray-400">
                      ROLE: <span className="text-pink-400">{team.role}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 ${statusColors.dot} rounded-full animate-pulse`}></div>
                    <span className={`text-xs font-mono uppercase ${statusColors.text}`}>
                      {team.status}
                    </span>
                  </div>
                </div>

                {/* Team Members */}
                <div className="space-y-2">
                  <div className="text-xs font-mono text-gray-400 uppercase tracking-wide">
                    Team Members ({team.members.length})
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {team.members.map((member, memberIndex) => (
                      <div
                        key={memberIndex}
                        className="px-2 py-1 bg-indigo-500/10 text-indigo-400 text-xs font-mono border border-indigo-500/30 rounded"
                      >
                        {member}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Terminal-like ID */}
                <div className="absolute top-2 right-2 opacity-30">
                  <div className="text-xs font-mono text-indigo-400">
                    [#{team.id.split('_')[1]}]
                  </div>
                </div>

                {/* Hover effect border */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent animate-pulse"></div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {teams.length === 0 && !loading && (
        <div className="text-center py-8">
          <div className="text-4xl mb-4">🚀</div>
          <div className="text-gray-400 font-mono">
            NO_TEAMS_FOUND
          </div>
          <div className="text-sm text-gray-500 font-mono mt-2">
            Join your first team to get started!
          </div>
        </div>
      )}
      <div className="mt-6 flex flex-wrap gap-4 justify-center">
          <button
            className="px-4 py-2 font-mono text-sm rounded-lg border border-green-500/40 text-green-400 bg-green-500/10 hover:bg-green-500/20 hover:shadow-[0_0_15px_rgba(34,197,94,0.4)] transition-all duration-300"
          >
            JOIN_TEAM
          </button>
          <button
            className="px-4 py-2 font-mono text-sm rounded-lg border border-cyan-500/40 text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300"
          >
            CREATE_TEAM
          </button>
        </div>
    </div>
  );
}
