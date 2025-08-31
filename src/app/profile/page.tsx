"use client";

import { useSession, signOut } from "next-auth/react";
import { redirect, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ProfileHeader } from "@/components/Profile/ProfileHeader";
import { ProfileStats } from "@/components/Profile/ProfileStats";
import { TeamDetails } from "@/components/Profile/TeamDetails";
import { LiveTerminal } from "@/components/Profile/LiveTerminal";
import Navigation from "@/components/Navigation/Navigation";
import LoadingPage from "@/components/LoadingPage";

export default function ProfilePage() {
  redirect("/not-found");
  const { data: session, status } = useSession();
  const router = useRouter();
  const [userStats, setUserStats] = useState({
    totalEventsRegistered: 0,
    teamsJoined: 0,
    eventsWon: 0,
  });
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNavigation = () => {
    setIsNavOpen(prev => !prev);
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]);

  useEffect(() => {
    // Fetch user profile data
    if (session?.user) {
      fetchProfileData();
    }
  }, [session]);

  const fetchProfileData = async () => {
    try {
      const response = await fetch('/api/profile');
      if (response.ok) {
        const data = await response.json();
        setUserStats(data.stats);
        setTeams(data.teams);
      } else {
        // Fallback to mock data
        setUserStats({
          totalEventsRegistered: Math.floor(Math.random() * 10) + 5,
          teamsJoined: Math.floor(Math.random() * 5) + 2,
          eventsWon: Math.floor(Math.random() * 3) + 1,
        });
      }
    } catch (error) {
      console.error('Failed to fetch profile data:', error);
      // Fallback to mock data
      setUserStats({
        totalEventsRegistered: Math.floor(Math.random() * 10) + 5,
        teamsJoined: Math.floor(Math.random() * 5) + 2,
        eventsWon: Math.floor(Math.random() * 3) + 1,
      });
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
    return <LoadingPage />;
  }

  if (!session?.user) {
    return null;
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
    <Navigation setIsOpen={setIsNavOpen} isOpen={isNavOpen} onToggle={toggleNavigation} />
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Header */}
          <ProfileHeader user={session.user} />
          
          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
            {/* Left Column - Profile Stats & Teams */}
            <div className="lg:col-span-4 space-y-6">
              <ProfileStats stats={userStats} />
            </div>
            
            {/* Middle Column - Live Terminal */}
            <div className="lg:col-span-5 space-y-6">
              <LiveTerminal username={session.user.name || "user"} />
            </div>
            
            {/* Right Column - Activity Feed & System Monitor */}
            <div className="lg:col-span-3 space-y-6">
              <TeamDetails userId={session.user.id} teams={teams} />
            </div>
          </div>
          
          {/* Sign Out Button */}
          <div className="mt-12 text-center">
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="px-8 py-3 bg-gradient-to-r from-red-600/20 to-pink-600/20 text-red-400 border border-red-500/30 rounded-xl hover:border-red-500/60 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-all duration-300 font-mono font-semibold tracking-wide"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                LOGOUT_SYSTEM();
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
