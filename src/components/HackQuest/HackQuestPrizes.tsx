'use client';

import React from 'react';
import { motion } from 'framer-motion';

const HackQuestPrizes = () => {
  const prizes = [
    {
      position: '1ST PLACE',
      amount: '₹25,000',
      icon: '🏆',
      gradient: 'linear-gradient(135deg, #ffbd1e 0%, #fe848f 100%)',
      borderColor: 'rgba(255, 189, 30, 0.4)',
      glowColor: 'rgba(255, 189, 30, 0.3)',
      rank: 1
    },
    {
      position: '2ND PLACE',
      amount: '₹15,000',
      icon: '🥈',
      gradient: 'linear-gradient(135deg, #c0c0c0 0%, #fe848f 100%)',
      borderColor: 'rgba(192, 192, 192, 0.4)',
      glowColor: 'rgba(192, 192, 192, 0.3)',
      rank: 2
    },
    {
      position: '3RD PLACE',
      amount: '₹10,000',
      icon: '🥉',
      gradient: 'linear-gradient(135deg, #cd7f32 0%, #ffbd1e 100%)',
      borderColor: 'rgba(205, 127, 50, 0.4)',
      glowColor: 'rgba(205, 127, 50, 0.3)',
      rank: 3
    }
  ];

  return (
    <section id="prizes" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            style={{ fontFamily: '"Martian Mono", monospace' }}
          >
            PRIZES
          </h2>
          <p 
            className="text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto"
            style={{ fontFamily: '"Martian Mono", monospace' }}
          >
            Compete for amazing rewards and recognition
          </p>
        </motion.div>

        {/* Prize Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
          {prizes.map((prize, index) => (
            <motion.div
              key={index}
              className={`relative group cursor-pointer transition-all duration-500 hover:scale-105 ${
                prize.rank === 1 ? 'md:scale-110 md:-translate-y-4' : ''
              }`}
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
              whileHover={{ y: -8, rotateX: 5 }}
            >
              {/* Glow Effect */}
              <motion.div 
                className="absolute inset-0 rounded-2xl opacity-0 blur-xl prize-glow"
                style={{
                  background: prize.glowColor,
                  transform: 'scale(0.9)',
                }}
                animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.95, 1.05, 0.95] }}
                transition={{ repeat: Infinity, duration: 3, delay: index * 0.5 }}
              />

              {/* Main Card */}
              <div
                className="relative p-6 sm:p-8 rounded-2xl text-center"
                style={{
                  background: `linear-gradient(135deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.05) 100%), ${prize.gradient.replace('100%)', '10%)')}, rgba(0,0,0,0.2))`,
                  border: `2px solid ${prize.borderColor}`,
                  backdropFilter: 'blur(5px)',
                }}
              >
                {/* Rank Badge */}
                {prize.rank === 1 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div 
                      className="px-4 py-1 rounded-full text-xs font-bold text-black"
                      style={{
                        background: 'linear-gradient(135deg, #ffbd1e 0%, #fe848f 100%)',
                        fontFamily: '"Martian Mono", monospace'
                      }}
                    >
                      WINNER
                    </div>
                  </div>
                )}

                {/* Icon */}
                <motion.div
                  className="mb-4 sm:mb-6"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <span 
                    className="text-4xl sm:text-5xl md:text-6xl block"
                    style={{ filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.3))' }}
                  >
                    {prize.icon}
                  </span>
                </motion.div>

                {/* Position */}
                <h3 
                  className="text-lg sm:text-xl md:text-2xl font-bold text-white/90 mb-2 sm:mb-4"
                  style={{ fontFamily: '"Martian Mono", monospace' }}
                >
                  {prize.position}
                </h3>

                {/* Amount */}
                <div 
                  className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-4 sm:mb-6"
                  style={{ fontFamily: '"Martian Mono", monospace' }}
                >
                  {prize.amount}
                </div>

                {/* Details */}
                <div 
                  className="text-xs sm:text-sm text-white/60 uppercase tracking-wider"
                  style={{ fontFamily: '"Martian Mono", monospace' }}
                >
                  Cash Prize
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div 
          className="text-center mt-12 md:mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p 
            className="text-sm sm:text-base text-white/50 max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: '"Martian Mono", monospace' }}
          >
            Winners will receive their prizes along with certificates and mentorship opportunities. 
            Additional sponsor prizes and swag will be announced during the event.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HackQuestPrizes;