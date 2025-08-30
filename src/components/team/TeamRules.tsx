import { Calendar, FileCheck, Shield, Users } from 'lucide-react';
import React from 'react'
import {motion} from 'framer-motion'

const TeamRules = () => {
  const rules = [
    {
      icon: Users,
      title: 'Team Size',
      description: 'Maximum team size: 4–6 participants per team.'
    },
    {
      icon: Shield,
      title: 'Institution Rule',
      description: 'All team members must belong to the same institution.'
    },
    {
      icon: FileCheck,
      title: 'ID Verification',
      description: 'ID verification is mandatory for all team members.'
    },
    {
      icon: Calendar,
      title: 'Non-BIT Students',
      description: 'Non-BIT students can only participate in day events.'
    }
  ];

  return (
    <section className="py-16 px-4 relative">
      {/* Cyberpunk Grid Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,255,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,255,0.3) 1px, transparent 1px),
            linear-gradient(rgba(255,0,255,0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,0,255,0.2) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px, 40px 40px, 80px 80px, 80px 80px'
        }} />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-6 h-6 border border-cyan-400/50 rounded transform rotate-45" />
            <h2 className="text-3xl md:text-4xl font-black text-transparent bg-gradient-to-r from-cyan-400 via-white to-[#cf43cf] bg-clip-text tracking-wider">
              TEAM PROTOCOLS
            </h2>
            <div className="w-6 h-6 border border-[#cf43cf]/50 rounded transform rotate-45" />
          </div>
          <p className="text-lg text-cyan-200/80 font-mono">
            Critical guidelines for team formation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rules.map((rule, index) => (
            <motion.div
              key={index}
              className="group relative backdrop-blur-xl bg-black/20 border border-white/10 rounded-xl p-6 overflow-hidden"
              style={{
                boxShadow: `
                  0 0 40px rgba(0, 255, 255, 0.05),
                  0 0 80px rgba(255, 0, 255, 0.03),
                  inset 0 1px 0 rgba(255, 255, 255, 0.05)
                `,
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-cyan-400/40" />
              <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-[#cf43cf]/40" />

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-cyan-500/20 to-[#cf43cf]/20 rounded-lg flex items-center justify-center border border-cyan-400/30 group-hover:border-cyan-400/60 transition-all duration-300">
                  <rule.icon className="text-cyan-300 group-hover:text-white transition-colors duration-300" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300 font-mono">
                    {rule.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                    {rule.description}
                  </p>
                </div>
              </div>

              {/* Floating particles for each card */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-cyan-400/60 rounded-full"
                    style={{
                      left: `${20 + i * 30}%`,
                      top: `${20 + i * 20}%`,
                    }}
                    animate={{
                      y: [0, -10, 0],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 2 + i * 0.5,
                      repeat: Infinity,
                      delay: i * 0.5,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamRules
