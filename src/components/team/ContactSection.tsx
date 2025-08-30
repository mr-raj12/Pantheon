import React from 'react'
import {motion } from 'framer-motion'
import { HelpCircle, MessageCircle } from 'lucide-react';


const ContactSection = () => {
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
          backgroundSize: '30px 30px, 30px 30px, 60px 60px, 60px 60px'
        }} />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-6 h-6 border border-cyan-400/50 rounded transform rotate-45" />
            <h2 className="text-3xl md:text-4xl font-black text-transparent bg-gradient-to-r from-cyan-400 via-white to-[#cf43cf] bg-clip-text tracking-wider">
              SUPPORT ACCESS
            </h2>
            <div className="w-6 h-6 border border-[#cf43cf]/50 rounded transform rotate-45" />
          </div>
          <p className="text-lg text-cyan-200/80 font-mono">
            Get assistance for modifications and queries
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Contact Card */}
          <motion.div
            className="group relative backdrop-blur-xl bg-black/20 border border-white/10 rounded-xl p-8 overflow-hidden"
            style={{
              boxShadow: `
                0 0 40px rgba(0, 255, 255, 0.05),
                0 0 80px rgba(0, 255, 0, 0.03),
                inset 0 1px 0 rgba(255, 255, 255, 0.05)
              `,
            }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-green-400/60" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-green-400/60" />

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-full mb-6 border border-green-400/30">
                <MessageCircle className="text-green-300 group-hover:text-white transition-colors duration-300" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-mono">
                TEAM MODIFICATIONS
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Direct contact for team changes and modifications
              </p>
              <div className="bg-black/30 rounded-xl p-4 mb-6 border border-green-400/20 backdrop-blur-sm">
                <p className="text-sm font-semibold text-green-300 mb-1 font-mono">CONTACT AGENT</p>
                <p className="text-lg font-bold text-white">Mrityunjay Raj</p>
                <p className="text-sm text-cyan-300 font-mono">WhatsApp: 9471828932</p>
                <p className="text-xs text-gray-400 italic mt-1">(Extreme cases only)</p>
              </div>
              <a
                href="https://wa.me/919471828932"
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn relative bg-gradient-to-r from-green-500/80 to-emerald-500/80 hover:from-green-500 hover:to-emerald-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 inline-flex items-center gap-2 backdrop-blur-sm"
              >
                <MessageCircle className="group-hover/btn:scale-110 transition-transform duration-300" size={20} />
                CONNECT
              </a>
            </div>
          </motion.div>

          {/* Virtual Helpdesk */}
          <motion.div
            className="group relative backdrop-blur-xl bg-black/20 border border-white/10 rounded-xl p-8 overflow-hidden flex "
            style={{
              boxShadow: `
                0 0 40px rgba(255, 0, 255, 0.05),
                0 0 80px rgba(255, 0, 255, 0.03),
                inset 0 1px 0 rgba(255, 255, 255, 0.05)
              `,
            }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            {/* Corner Accents */}
            <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-[#cf43cf]/60" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-[#cf43cf]/60" />

            <div className="text-center flex flex-col items-center justify-center ">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#cf43cf]/20 to-pink-500/20 rounded-full mb-6 border border-[#cf43cf]/30">
                <HelpCircle className="text-[#cf43cf] group-hover:text-white transition-colors duration-300" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-mono">
                VIRTUAL HELPDESK
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Instant support through virtual assistance system
              </p>
              <div className="bg-black/30 rounded-xl p-4 mb-6 border border-[#cf43cf]/20 backdrop-blur-sm">
                <p className="text-sm font-semibold text-[#cf43cf] mb-1 font-mono">STATUS</p>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <p className="text-lg font-bold text-white">ONLINE</p>
                </div>
              </div>
              <button className="group/btn relative bg-gradient-to-r from-[#cf43cf]/80 to-pink-600/80 hover:from-[#cf43cf] hover:to-pink-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 inline-flex items-center gap-2 backdrop-blur-sm">
                <HelpCircle className="group-hover/btn:scale-110 transition-transform duration-300" size={20} />
                ACCESS HELPDESK
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection
