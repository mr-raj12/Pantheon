interface ProfileStatsProps {
  stats: {
    totalEventsRegistered: number;
    teamsJoined: number;
    eventsWon: number;
  };
}

export function ProfileStats({ stats }: ProfileStatsProps) {
  const statItems = [
    {
      label: "EVENTS_REGISTERED",   
      value: stats.totalEventsRegistered,
      color: "cyan",
      icon: "🏆",
      suffix: "EVENTS"
    },
    {
      label: "TEAM_MEMBERS", 
      value: stats.teamsJoined,
      color: "green",
      icon: "👥",
      suffix: "TEAMS"
    },
    {
      label: "EVENTS_WON",
      value: stats.eventsWon,
      color: "yellow",
      suffix: "WINS",
      icon: "🥇"
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "cyan":
        return {
          text: "text-cyan-400",
          border: "border-cyan-500/30",
          bg: "bg-cyan-500/10",
          glow: "shadow-[0_0_20px_rgba(6,182,212,0.2)]"
        };
      case "green":
        return {
          text: "text-green-400",
          border: "border-green-500/30", 
          bg: "bg-green-500/10",
          glow: "shadow-[0_0_20px_rgba(34,197,94,0.2)]"
        };
      case "yellow":
        return {
          text: "text-yellow-400",
          border: "border-yellow-500/30",
          bg: "bg-yellow-500/10", 
          glow: "shadow-[0_0_20px_rgba(234,179,8,0.2)]"
        };
      default:
        return {
          text: "text-white",
          border: "border-gray-500/30",
          bg: "bg-gray-500/10",
          glow: ""
        };
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6 shadow-[0_0_30px_rgba(168,85,247,0.15)]">
      <div className="flex items-center gap-3 mb-6">
        <div className="text-2xl">📊</div>
        <h2 className="text-xl font-bold font-mono text-purple-400">SYSTEM_ANALYTICS</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-purple-500/50 to-transparent"></div>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {statItems.map((stat, index) => {
          const colors = getColorClasses(stat.color);
          return (
            <div
              key={stat.label}
              className={`relative group p-4 rounded-xl border ${colors.border} ${colors.bg} ${colors.glow} hover:scale-105 transition-all duration-300`}
            >
              {/* Animated border effect */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-${stat.color}-500/20 to-transparent animate-pulse`}></div>
              </div>
              
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{stat.icon}</span>
                  <div>
                    <div className={`text-sm font-mono ${colors.text} opacity-80`}>
                      {stat.label}
                    </div>
                    <div className={`text-2xl font-bold font-mono ${colors.text}`}>
                      {stat.value.toString().padStart(2, '0')}
                    </div>
                  </div>
                </div>
                
                <div className={`text-xs font-mono ${colors.text} opacity-60 text-right`}>
                  <div>{stat.suffix}</div>
                  <div className="mt-1 w-12 h-1 bg-current opacity-30 rounded-full">
                    <div 
                      className="h-full bg-current rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${Math.min(stat.value * 10, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              
              {/* Terminal-like data stream effect */}
              <div className="absolute top-2 right-2 opacity-20">
                <div className={`text-xs font-mono ${colors.text} animate-pulse`}>
                  [{index.toString().padStart(2, '0')}]
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
