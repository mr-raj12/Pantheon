"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Users, Code, Terminal, Cpu } from "lucide-react";
import { GlowingEffect } from "../ui/glowing-effect";

export default function EventCard({ event, index, className, ...props }) {
  return (
    <motion.div
      {...props}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: index * 0.1 }}
      className={`group relative overflow-hidden rounded-xl backdrop-blur-xl bg-black/30 border border-[#FFD587]/20 hover:border-[#FFD587]/50 transition-all duration-500 shadow-2xl hover:shadow-[#FFD587]/20 ${className} h-full flex flex-col`}
      style={{
        boxShadow: `
          0 0 60px rgba(255,213,133,0.1),
          0 0 120px rgba(145,42,105,0.05),
          inset 0 1px 0 rgba(255,213,133,0.1)
        `,
      }}
    >
      {/* Corner Decorations matching team page */}
      <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#FFD587]/60" />
      <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-[#9D2F6A]/60" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-[#FFD587]/60" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#9D2F6A]/60" />

      <GlowingEffect
        color="#FFD587"
        blur={0}
        borderWidth={30}
        spread={80}
        glow={true}
        disabled={false}
        proximity={64}
        inactiveZone={0.01}
      />
      
      <Link href={`/events/${event.id}`} className="h-full flex flex-col">
        <div className="relative aspect-[4/5] overflow-hidden bg-black/40 m-2 rounded-lg">
          <Image
            src={event.imgURL}
            alt={event.name}
            width={400}
            height={500}
            className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500 object-top"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

          {/* Blueprint grid overlay matching team page */}
          <div 
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,213,133,0.4) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,213,133,0.4) 1px, transparent 1px),
                linear-gradient(rgba(145,42,105,0.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(145,42,105,0.2) 1px, transparent 1px)
              `,
              backgroundSize: '20px 20px, 20px 20px, 40px 40px, 40px 40px'
            }}
          />
        </div>

        <div className="p-6 space-y-4 flex-grow flex flex-col">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 text-xs font-['Blinker'] tracking-wider rounded bg-[#FFD587]/10 border border-[#FFD587]/20 text-[#FFD587]">
              DAY {event.day}
            </span>
            <span className="px-3 py-1 text-xs font-['Blinker'] tracking-wider rounded bg-[#9D2F6A]/10 border border-[#9D2F6A]/20 text-[#9D2F6A]">
              {event.category}
            </span>
          </div>

          <div className="relative flex-grow">
            <div className="h-[1px] w-12 bg-gradient-to-r from-[#FFD587] to-transparent mb-3"></div>
            <h3 className="text-xl font-semibold font-['Blinker'] text-[#F6F1E2] group-hover:text-[#FFD587] transition-colors duration-300">
              {event.name}
            </h3>
            {event.description && (
              <p className="text-sm text-[#F6F1E2]/70 mt-2 font-['Blinker'] line-clamp-2">
                {event.description}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between text-[#F6F1E2]/70 mt-auto pt-4 border-t border-[#FFD587]/10">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#FFD587]" />
              <span className="text-sm font-['Blinker']">{event.club}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#9D2F6A]" />
              <span className="text-sm font-['Blinker']">{event.venue}</span>
            </div>
          </div>
        </div>
      </Link>

      {/* Decorative line matching team page style */}
      <div className="absolute bottom-2 left-6 right-6 h-[1px] bg-gradient-to-r from-[#FFD587]/30 via-[#FF4D52]/40 to-[#9D2F6A]/30"></div>
    </motion.div>
  );
}
