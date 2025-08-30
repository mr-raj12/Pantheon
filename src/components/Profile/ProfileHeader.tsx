import Image from "next/image";
import { User } from "next-auth";
import Footer from "../Homepage/Footer";

interface ProfileHeaderProps {
  user: User & { id?: string; role?: string }; // ensure id & role exist
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  const shortId = user?.id ? user.id.slice(-6).toUpperCase() : "UNKNOWN";

  return (
    <div className="relative flex items-center justify-between bg-gray-900 text-white p-8 max-w-4xl mx-auto rounded-xl shadow-[0_0_30px_rgba(0,255,200,0.2)]">
      
      {/* Left - Terminal Text */}
      <div className="space-y-4">
        <p className="font-mono text-green-400 text-lg">Terminal live...</p>
        <h1 className="font-mono text-2xl">
          {user?.name || "Participant"} is connected!
        </h1>

        <div className="mt-6 space-y-2 font-mono text-sm">
          <p>
            <span className="text-cyan-400">ID:</span> #{shortId}
          </p>
          <p>
            <span className="text-purple-400">ACCESS:</span>{" "}
            {user?.role === "ADMIN" ? (
              <span className="text-yellow-400">PANTHEON_2025_ADMIN</span>
            ) : (
              <span className="text-green-400">PANTHEON_2025_PARTICIPANT</span>
            )}
          </p>
        </div>
      </div>

      {/* Right - Pantheon Emblem with Breathing Glow */}
      <div className="relative">
        <div className="absolute -inset-4 rounded-full bg-cyan-400 opacity-40 blur-2xl animate-glow"></div>
        <Image
          src="/pantheon/pantheon_Emblem_White.png"
          alt="Pantheon Emblem"
          width={160}
          height={160}
          className="relative z-10"
        />
      </div>
    </div>
  );
}