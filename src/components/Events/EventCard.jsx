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
      className={`group relative overflow-hidden rounded-xl bg-[#0C111E]/80 backdrop-blur-xl border border-[#4D90FF]/20 hover:border-[#4D90FF]/50 transition-all duration-500 shadow-lg hover:shadow-[#4D90FF]/20 ${className} h-full flex flex-col`}
    >
      {/* Tech frame corners */}
      <div className="absolute top-0 left-0 w-[15px] h-[1px] bg-[#4D90FF]/70 z-10"></div>
      <div className="absolute top-0 left-0 h-[15px] w-[1px] bg-[#4D90FF]/70 z-10"></div>
      <div className="absolute bottom-0 right-0 w-[15px] h-[1px] bg-[#4D90FF]/70 z-10"></div>
      <div className="absolute bottom-0 right-0 h-[15px] w-[1px] bg-[#4D90FF]/70 z-10"></div>

      <GlowingEffect
        color="#4D90FF"
        blur={0}
        borderWidth={30}
        spread={80}
        glow={true}
        disabled={false}
        proximity={64}
        inactiveZone={0.01}
      />
      <Link href={`/events/${event.id}`} className="h-full flex flex-col">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#080D16]">
          <Image
            src={event.imgURL}
            alt={event.name}
            width={400}
            height={500}
            className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500 object-top"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101625]/80 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

          {/* Circuit overlay */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundSize: "20px 20px",
              backgroundImage: `
                linear-gradient(to right, rgba(77, 144, 255, 0.2) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(77, 144, 255, 0.2) 1px, transparent 1px)
              `,
            }}
          />
        </div>

        <div className="p-6 space-y-4 bg-gradient-to-t from-[#080D16] to-transparent backdrop-blur-sm z-10 flex-grow flex flex-col">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 text-xs font-mono tracking-wider rounded bg-[#4D90FF]/10 border border-[#4D90FF]/20 text-[#4D90FF]">
              DAY_{event.day}
            </span>
            <span className="px-3 py-1 text-xs font-mono tracking-wider rounded bg-[#9D2F6A]/10 border border-[#9D2F6A]/20 text-[#9D2F6A]">
              {event.category}
            </span>
          </div>

          <div className="relative">
            <div className="h-[1px] w-12 bg-gradient-to-r from-[#4D90FF] to-transparent mb-2"></div>
            <h3 className="text-xl font-semibold text-[#F6F1E2] group-hover:text-[#4D90FF] transition-colors duration-300 flex-grow">
              {event.name}
            </h3>
          </div>

          <div className="flex items-center gap-4 text-[#F6F1E2]/70 mt-auto">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#4D90FF]" />
              <span className="text-sm">{event.club}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#9D2F6A]" />
              <span className="text-sm">{event.venue}</span>
            </div>
          </div>
        </div>
      </Link>

      {/* Tech decoration - circuit line */}
      <div className="absolute bottom-3 left-6 right-6 h-[1px] bg-gradient-to-r from-[#4D90FF]/20 via-[#9D2F6A]/40 to-transparent"></div>
    </motion.div>
  );
}
