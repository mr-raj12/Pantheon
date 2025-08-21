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
      icon: '🏆',
      gradient: 'linear-gradient(135deg, #c0c0c0 0%, #fe848f 100%)',
      borderColor: 'rgba(192, 192, 192, 0.4)',
      glowColor: 'rgba(192, 192, 192, 0.3)',
      rank: 2
    },
    {
      position: '3RD PLACE',
      amount: '₹10,000',
      icon: '🏆',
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
          className="text-center mb-16 md:mb-20 lg:mb-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            style={{ fontFamily: 'var(--hackquest-font-primary)' }}
          >
            PRIZES
          </h2>
        </motion.div>

        {/* Prize Cards - Special Layout */}
        <div className="prize-section-container flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8 mt-8 md:mt-12">
          {/* Mobile - Stack all vertically */}
          <div className="flex flex-col lg:hidden gap-6 w-full max-w-sm pt-4 md:pt-6">
            {prizes.map((prize, index) => (
              <motion.div
                key={index}
                className="relative group cursor-pointer transition-all duration-500 hover:scale-105"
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
                          fontFamily: 'var(--hackquest-font-primary)'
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
                    className="text-lg sm:text-xl font-bold mb-2"
                    style={{ 
                      fontFamily: 'var(--hackquest-font-primary)',
                      color: '#fff'
                    }}
                  >
                    {prize.position}
                  </h3>

                  {/* Amount */}
                  <div 
                    className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
                    style={{
                      fontFamily: 'var(--hackquest-font-primary)',
                      background: prize.gradient,
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}
                  >
                    {prize.amount}
                  </div>

                  {/* Prize Details */}
                  <p 
                    className="text-sm text-gray-300"
                    style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                  >
                    Cash Prize + Certificate + Goodies
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Desktop - Special Layout: 2nd place (Left) */}
          <motion.div
            className="hidden lg:block relative group cursor-pointer transition-all duration-500 hover:scale-105 order-1 pt-4"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            whileHover={{ y: -8, rotateX: 5 }}
          >
            {/* Glow Effect */}
            <motion.div 
              className="absolute inset-0 rounded-2xl opacity-0 blur-xl prize-glow"
              style={{
                background: prizes[1].glowColor,
                transform: 'scale(0.9)',
              }}
              animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.95, 1.05, 0.95] }}
              transition={{ repeat: Infinity, duration: 3, delay: 0.5 }}
            />

            {/* Main Card */}
            <div
              className="relative p-6 sm:p-8 rounded-2xl text-center w-72"
              style={{
                background: `linear-gradient(135deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.05) 100%), ${prizes[1].gradient.replace('100%)', '10%)')}, rgba(0,0,0,0.2))`,
                border: `2px solid ${prizes[1].borderColor}`,
                backdropFilter: 'blur(5px)',
              }}
            >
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
                  {prizes[1].icon}
                </span>
              </motion.div>

              {/* Position */}
              <h3 
                className="text-lg sm:text-xl font-bold mb-2"
                style={{ 
                  fontFamily: 'var(--hackquest-font-primary)',
                  color: '#fff'
                }}
              >
                {prizes[1].position}
              </h3>

              {/* Amount */}
              <div 
                className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
                style={{
                  fontFamily: 'var(--hackquest-font-primary)',
                  background: prizes[1].gradient,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                {prizes[1].amount}
              </div>

              {/* Prize Details */}
              <p 
                className="text-sm text-gray-300"
                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
              >
                Cash Prize + Certificate + Goodies
              </p>
            </div>
          </motion.div>

          {/* Desktop - 1st Place (Center, Elevated) */}
          <motion.div
            className="hidden lg:block relative group cursor-pointer transition-all duration-500 hover:scale-105 order-2 -translate-y-8 scale-110"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1.1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            whileHover={{ y: -16, rotateX: 5 }}
          >
            {/* Glow Effect */}
            <motion.div 
              className="absolute inset-0 rounded-2xl opacity-0 blur-xl prize-glow"
              style={{
                background: prizes[0].glowColor,
                transform: 'scale(0.9)',
              }}
              animate={{ opacity: [0.3, 0.8, 0.3], scale: [0.95, 1.1, 0.95] }}
              transition={{ repeat: Infinity, duration: 2.5, delay: 0 }}
            />

            {/* Main Card */}
            <div
              className="relative p-8 rounded-2xl text-center w-80"
              style={{
                background: `linear-gradient(135deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.05) 100%), ${prizes[0].gradient.replace('100%)', '15%)')}, rgba(0,0,0,0.2))`,
                border: `3px solid ${prizes[0].borderColor}`,
                backdropFilter: 'blur(5px)',
                boxShadow: `0 0 40px ${prizes[0].glowColor}`,
              }}
            >
              {/* Rank Badge */}
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                <div 
                  className="px-6 py-2 rounded-full text-sm font-bold text-black"
                  style={{
                    background: 'linear-gradient(135deg, #ffbd1e 0%, #fe848f 100%)',
                    fontFamily: 'var(--hackquest-font-primary)',
                    boxShadow: '0 0 20px rgba(255, 189, 30, 0.5)'
                  }}
                >
                  WINNER
                </div>
              </div>

              {/* Icon */}
              <motion.div
                className="mb-6"
                whileHover={{ scale: 1.3, rotate: 15 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <span 
                  className="text-6xl md:text-7xl block"
                  style={{ 
                    filter: 'drop-shadow(0 0 30px rgba(255,189,30,0.8))',
                    animation: 'pulse 2s infinite'
                  }}
                >
                  {prizes[0].icon}
                </span>
              </motion.div>

              {/* Position */}
              <h3 
                className="text-xl sm:text-2xl font-bold mb-3"
                style={{ 
                  fontFamily: 'var(--hackquest-font-primary)',
                  color: '#fff'
                }}
              >
                {prizes[0].position}
              </h3>

              {/* Amount */}
              <div 
                className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
                style={{
                  fontFamily: 'var(--hackquest-font-primary)',
                  background: prizes[0].gradient,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                {prizes[0].amount}
              </div>

              {/* Prize Details */}
              <p 
                className="text-sm text-gray-300"
                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
              >
                Cash Prize + Certificate + Goodies + Special Recognition
              </p>
            </div>
          </motion.div>

          {/* Desktop - 3rd Place (Right) */}
          <motion.div
            className="hidden lg:block relative group cursor-pointer transition-all duration-500 hover:scale-105 order-3 pt-4"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            whileHover={{ y: -8, rotateX: 5 }}
          >
            {/* Glow Effect */}
            <motion.div 
              className="absolute inset-0 rounded-2xl opacity-0 blur-xl prize-glow"
              style={{
                background: prizes[2].glowColor,
                transform: 'scale(0.9)',
              }}
              animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.95, 1.05, 0.95] }}
              transition={{ repeat: Infinity, duration: 3, delay: 1 }}
            />

            {/* Main Card */}
            <div
              className="relative p-6 sm:p-8 rounded-2xl text-center w-72"
              style={{
                background: `linear-gradient(135deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.05) 100%), ${prizes[2].gradient.replace('100%)', '10%)')}, rgba(0,0,0,0.2))`,
                border: `2px solid ${prizes[2].borderColor}`,
                backdropFilter: 'blur(5px)',
              }}
            >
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
                  {prizes[2].icon}
                </span>
              </motion.div>

              {/* Position */}
              <h3 
                className="text-lg sm:text-xl font-bold mb-2"
                style={{ 
                  fontFamily: 'var(--hackquest-font-primary)',
                  color: '#fff'
                }}
              >
                {prizes[2].position}
              </h3>

              {/* Amount */}
              <div 
                className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
                style={{
                  fontFamily: 'var(--hackquest-font-primary)',
                  background: prizes[2].gradient,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                {prizes[2].amount}
              </div>

              {/* Prize Details */}
              <p 
                className="text-sm text-gray-300"
                style={{ fontFamily: 'var(--hackquest-font-primary)' }}
              >
                Cash Prize + Certificate + Goodies
              </p>
            </div>
          </motion.div>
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
            style={{ fontFamily: 'var(--hackquest-font-primary)' }}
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