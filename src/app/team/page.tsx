"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import React, { useEffect, useState } from "react"
import { Info, Users, Shield, FileCheck, Calendar, MessageCircle, HelpCircle } from "lucide-react"
import RouteLayout from "@/components/Layout/RouteLayout"
import Footer from '../../components/Homepage/Footer';
import TeamRules from "@/components/team/TeamRules"
import ContactSection from "@/components/team/ContactSection"
import CreateTeamForm from "@/components/team/CreateTeamForm"
import JoinTeamForm from "@/components/team/JoinTeamForm"
import TeamDetails from "@/components/team/TeamDetails"
import { useSession } from "next-auth/react"
import { createTeam } from "@/services/teamServices/createTeamService"
import { joinTeam } from "@/services/teamServices/joinTeamService"
import { byUserTeam } from "@/services/teamServices/byUserService"
import { removeMember } from "@/services/teamServices/removeMemberService"
import { leaveTeam } from "@/services/teamServices/leaveTeamService"
import { deleteTeam } from "@/services/teamServices/deleteTeamService"
import { transferLeadership } from "@/services/teamServices/transferLeaderService"
import toast from "react-hot-toast"; // ✅ using toast
import { redirect } from "next/navigation"

export default function TeamPage() {

  // redirect("/hackquest");

  const [activeTab, setActiveTab] = useState('create')
  const [showInfo, setShowInfo] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [teamActionLoading, setTeamActionLoading] = useState<string | null>(null)
  const [isInitialLoad, setIsInitialLoad] = useState(true)

  const { data: session } = useSession();
  console.log("session", session);

  // Team state - in real app, this would come from API/context
  const [userTeam, setUserTeam] = useState<any>(null)
  const userId = session?.user?.id;
  // Check if user is part of a team
  const isPartOfTeam = userTeam !== null

  const fetchUserTeam = async () => {
    if (!session?.user?.id) return;
    setIsInitialLoad(true);
    try {
      const teamData = await byUserTeam({ userId: session.user.id });
      setUserTeam(teamData?.team);
    } catch (error) {
      console.error("Error fetching user team:", error);
      toast.error("Failed to fetch team details.");
    } finally {
      setIsInitialLoad(false);
    }
  };

  useEffect(() => {
    fetchUserTeam();
  }, [session?.user?.id]);

  const handleCreateTeam = async (data: { teamName: string; leaderMobile: string }) => {
    if (!userId) return toast.error("You must be logged in to create a team.");
    if (!data.teamName.trim() || !data.leaderMobile.trim()) {
      return toast.error("Team name and leader mobile are required.");
    }

    setIsLoading(true);
    try {
      const newTeam = {
        userId,
        team_name: data.teamName,
        contact: data.leaderMobile,
        memberName: session?.user?.name,
      };

      const resp = await createTeam(newTeam);
      console.log(resp);

      toast.success("Team created successfully!");
      
      // Smooth transition to team view
      setTimeout(() => {
        setUserTeam(resp.team ?? newTeam);
      }, 500);
      
    } catch (error: any) {
      console.error("Error creating team:", error);
      toast.error(error?.message || "Failed to create team.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleJoinTeam = async (data: { teamId: string; memberMobile: string }) => {
    if (!userId) return toast.error("You must be logged in to join a team.");
    if (!data.teamId.trim() || !data.memberMobile.trim()) {
      return toast.error("Team ID and mobile number are required.");
    }

    setIsLoading(true);
    try {
      const joinNewTeam = {
        userId,
        teamCode: data.teamId,
        contact: data.memberMobile,
        memberName: session?.user?.name,
      };

      const resp = await joinTeam(joinNewTeam);
      console.log(resp);

      toast.success("Joined team successfully!");
      
      // Smooth transition to team view
      setTimeout(() => {
        fetchUserTeam();
        setUserTeam(resp.member.team ?? null);
      }, 500);
      
    } catch (error: any) {
      console.error("Error joining team:", error);
      toast.error(error?.message || "Failed to join team.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveMember = async (teamId: string, memberId: string) => {
    if (!userId) return toast.error("Login required.");

    setTeamActionLoading(`remove-${memberId}`);
    try {
      const resp = await removeMember({
        userId: memberId,
        teamId,
        requesterId: userId,
      });

      console.log(resp);
      toast.success("Member removed successfully!");
      
      // Refresh team data to show updated member list
      const updatedTeamData = await byUserTeam({ userId });
      setUserTeam(updatedTeamData?.team);
      
    } catch (error: any) {
      console.error("Error removing member:", error);
      toast.error(error?.message || "Failed to remove member.");
    } finally {
      setTeamActionLoading(null);
    }
  };

  const handleDeleteTeam = async () => {
    if (!userId) return toast.error("Login required.");
    if (!userTeam?.id) return toast.error("No team found to delete.");
    if (!confirm("Are you sure you want to delete the team?")) return;

    setTeamActionLoading('delete');
    try {
      const resp = await deleteTeam({
        teamId: userTeam.id,
        requesterId: userId,
      });

      console.log(resp);
      toast.success("Team deleted successfully!");
      
      // Smooth transition back to create/join view
      setTimeout(() => {
        setUserTeam(null);
        setActiveTab('create');
      }, 500);
      
    } catch (error: any) {
      console.error("Error deleting team:", error);
      toast.error(error?.message || "Failed to delete team.");
    } finally {
      setTeamActionLoading(null);
    }
  };

  const handleLeaveTeam = async () => {
    if (!userId) return toast.error("Login required.");
    if (!confirm("Are you sure you want to leave the team?")) return;

    setTeamActionLoading('leave');
    try {
      const resp = await leaveTeam({ userId });
      if (resp.error) {
        console.error("Error leaving team:", resp.error);
        return toast.error(resp.error.message || "Failed to leave team.");
      }
      console.log(resp);

      toast.success("Left team successfully!");
      
      // Smooth transition back to create/join view
      setTimeout(() => {
        setUserTeam(null);
        setActiveTab('create');
      }, 500);
      
    } catch (error: any) {
      console.error("Error leaving team:", error);
      toast.error(error?.message || "Failed to leave team.");
    } finally {
      setTeamActionLoading(null);
    }
  };

  const handleTransferLeadership = async (newLeaderId: string) => {
    if (!userId) return toast.error("Login required.");
    if (!userTeam?.id) return toast.error("No team to transfer leadership from.");

    setTeamActionLoading(`transfer-${newLeaderId}`);
    try {
      const resp = await transferLeadership({
        teamId: userTeam.id,
        currentLeaderId: userId,
        newLeaderId,
      });

      console.log(resp);
      toast.success("Leadership transferred successfully!");
      
      // Refresh team data to show updated leadership
      const updatedTeamData = await byUserTeam({ userId });
      setUserTeam(updatedTeamData?.team);
      
    } catch (error: any) {
      console.error("Error transferring leadership:", error);
      toast.error(error?.message || "Failed to transfer leadership.");
    } finally {
      setTeamActionLoading(null);
    }
  };

  // Show loading state during initial load
  if (isInitialLoad) {
    return (
      <RouteLayout>
        <div className="w-screen min-h-screen flex flex-col justify-center items-center bg-black text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-12 h-12 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-cyan-400 font-mono">Loading team data...</p>
          </motion.div>
        </div>
      </RouteLayout>
    );
  }

  return (
    <RouteLayout>
      <div className="relative overflow-x-hidden ">
        {/* Left Projector Orb */}
        <motion.div
          className=" hidden lg:flex fixed -left-30 top-12 sm:left-0 sm:scale-75  z-[10] w-150 pointer-events-none scale-50"
          initial={{ x: -200, opacity: 0, scale: 0 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Image
            src="/team/projectorLeft.png"
            alt="Left Projector"
            width={224}
            height={224}
            className="w-full h-full object-contain filter drop-shadow-[0_0_40px_rgba(0,255,255,1)]"
          />
        </motion.div>

        {/* Right Projector Orb */}
        <motion.div
          className="hidden lg:flex fixed -right-30 top-12 sm:right-0 sm:scale-75 z-[10] w-150 pointer-events-none scale-50"
          initial={{ x: 200, opacity: 0, scale: 0 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Image
            src="/team/projectorRight.png"
            alt="Right Projector"
            width={500}
            height={239}
            className="w-full h-full object-contain filter drop-shadow-[0_0_40px_rgba(255,0,255,1)]"
          />
        </motion.div>

        {/* Left Light Ray */}
        <motion.div
          className="hidden lg:flex fixed -left-4 top-12 sm:left-8 sm:top-24 transform rotate-12 z-[800] pointer-events-none"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 0.9, scaleX: 1, }}
          transition={{ delay: 1.5, duration: 2, ease: "easeOut" }}
        >
          <Image
            src="/team/leftLight.png"
            alt="Left Light Ray"
            width={600}
            height={500}
            className="object-contain mix-blend-screen opacity-80"
          />
        </motion.div>

        {/* Right Light Ray */}
        <motion.div
          className="hidden lg:flex fixed -right-4 top-12 sm:right-8 sm:top-24 transform -rotate-12 z-[800] pointer-events-none"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 0.9, scaleX: 1 }}
          transition={{ delay: 1.5, duration: 2, ease: "easeOut" }}
        >
          <Image
            src="/team/rightLight.png"
            alt="Right Light Ray"
            width={600}
            height={500}
            className="object-contain mix-blend-screen opacity-80"
          />
        </motion.div>

        {/* Additional Floating Orbs */}
        <motion.div
          className="hidden lg:flex fixed left-1/4 top-1/6 w-16 h-16 rounded-full pointer-events-none z-[300]"
          style={{
            background: `radial-gradient(circle, rgba(0,255,200,0.4) 0%, rgba(0,255,200,0.1) 50%, transparent 100%)`,
            boxShadow: `0 0 40px rgba(0,255,200,0.3)`
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 2, ease: "easeOut" }}
        />
        <motion.div
          className="hidden lg:flex fixed right-1/4 top-1/6 w-16 h-16 rounded-full pointer-events-none z-[300]"
          style={{
            background: `radial-gradient(circle, rgba(255,100,255,0.4) 0%, rgba(255,100,255,0.1) 50%, transparent 100%)`,
            boxShadow: `0 0 40px rgba(255,100,255,0.3)`
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.2, duration: 2, ease: "easeOut" }}
        />

        {/* Main Container */}
        <div className="w-screen min-h-screen flex flex-col justify-center items-center bg-black text-white font-['Inter'] overflow-auto p-2.5 relative">

          {/* Cyberpunk Grid Effect */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="w-full h-full" style={{
              backgroundImage: `
              linear-gradient(rgba(0,255,255,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,255,0.3) 1px, transparent 1px),
              linear-gradient(rgba(255,0,255,0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,0,255,0.2) 1px, transparent 1px)
            `,
              backgroundSize: '50px 50px, 50px 50px, 100px 100px, 100px 100px'
            }} />
          </div>

          {/* Floating Data Particles */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full pointer-events-none"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}

          {/* Team Management Section */}
          <div className="relative w-[90%] md:w-[60%] mx-auto mb-16 mt-20">

            {/* Header */}
            <motion.div
              className="flex items-center justify-center mb-12 pt-8"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 border border-cyan-400/50 rounded transform rotate-45" />
                <h1 className="text-3xl text-center font-black text-transparent bg-gradient-to-r from-cyan-400 via-white to-[#cf43cf] bg-clip-text tracking-wider"
                  style={{ fontFamily: "revert" }}
                >
                  TEAM MANAGEMENT
                </h1>
              </div>
            </motion.div>

            {/* Main Content Container */}
            <motion.div
              className="relative backdrop-blur-xl bg-black/20 border border-white/10 rounded-xl overflow-hidden"
              style={{
                boxShadow: `
                0 0 60px rgba(0, 255, 255, 0.1),
                0 0 120px rgba(255, 0, 255, 0.05),
                inset 0 1px 0 rgba(255, 255, 255, 0.05)
              `,
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
            >

              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-cyan-400/60" />
              <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-[#cf43cf]/60" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-cyan-400/60" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-[#cf43cf]/60" />

              {/* Tab Navigation - Only show when not part of team */}
              {!isPartOfTeam && (
                <motion.div 
                  className="flex items-center justify-between p-6 border-b border-white/10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex items-center gap-2 mx-auto ">
                    <motion.button
                      onClick={() => setActiveTab('create')}
                      className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${activeTab === 'create'
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                          : 'text-gray-400 border border-transparent hover:text-cyan-300 hover:border-cyan-400/20'
                        }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={isLoading}
                    >
                      Create Team
                    </motion.button>
                    <motion.button
                      onClick={() => setActiveTab('join')}
                      className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${activeTab === 'join'
                          ? 'bg-[#cf43cf]/20 text-[#cf43cf] border border-[#cf43cf]/40'
                          : 'text-gray-400 border border-transparent hover:text-[#cf43cf] hover:border-[#cf43cf]/20'
                        }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={isLoading}
                    >
                      Join Team
                    </motion.button>
                  </div>

                  <motion.button
                    onClick={() => setShowInfo(!showInfo)}
                    className="p-2 rounded-lg border border-gray-400/20 hover:border-gray-400/40 transition-all duration-300 group"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Info className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                  </motion.button>
                </motion.div>
              )}

              {/* Content Area */}
              <div className="relative p-6">
                <motion.div
                  animate={{ x: showInfo ? '100%' : '0%' }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="w-full"
                >
                  {/* Conditional Content Based on Team Status */}
                  {isPartOfTeam ? (
                    <motion.div
                      key="team-details"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <TeamDetails 
                        team={userTeam}
                        userId={userId}
                        onLeaveTeam={handleLeaveTeam}
                        onRemoveMember={handleRemoveMember}
                        onDeleteTeam={handleDeleteTeam}
                        onMakeLeader={handleTransferLeadership}
                        isLoading={teamActionLoading}
                      />
                    </motion.div>
                  ) : (
                    <motion.div 
                      className="max-w-md mx-auto"
                      key={activeTab}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {activeTab === 'create' ? (
                        <CreateTeamForm 
                          onSubmit={handleCreateTeam} 
                          isLoading={isLoading}
                        />
                      ) : (
                        <JoinTeamForm 
                          onSubmit={handleJoinTeam} 
                          isLoading={isLoading}
                        />
                      )}
                    </motion.div>
                  )}

                  {/* Status Indicator */}
                  <motion.div 
                    className="flex items-center justify-center gap-2 mt-8 text-xs font-mono text-cyan-300/60"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                    <span>
                      {isLoading || teamActionLoading ? 'PROCESSING...' : 
                       isPartOfTeam ? 'TEAM ACTIVE' : 'SYSTEM READY'}
                    </span>
                    <div className="w-1.5 h-1.5 bg-[#cf43cf] rounded-full animate-pulse" />
                  </motion.div>
                </motion.div>

                {/* Info Panel - Only show when not part of team */}
                {!isPartOfTeam && (
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: showInfo ? '0%' : '-100%' }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="absolute top-0 left-0 w-full h-full bg-black/80 backdrop-blur-xl border border-cyan-400/20 rounded-lg p-6"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <h2 className="text-xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-[#cf43cf] bg-clip-text">
                        Team Information
                      </h2>
                    </div>

                    <div className="space-y-4 text-sm text-gray-300 max-h-96 overflow-y-auto">
                      <motion.div 
                        className="bg-white/5 p-4 rounded-lg border-l-2 border-red-400"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <h3 className="text-red-400 font-semibold mb-2">Important Requirements</h3>
                        <ul className="space-y-1 text-xs">
                          <li>• Bring your current institution ID card</li>
                          <li>• Information mismatch leads to disqualification</li>
                          <li>• Maximum 8 participants per team</li>
                        </ul>
                      </motion.div>

                      <motion.div 
                        className="bg-white/5 p-4 rounded-lg border-l-2 border-cyan-400"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <h3 className="text-cyan-400 font-semibold mb-2">General Rules</h3>
                        <ul className="space-y-1 text-xs">
                          <li>• All team members must be from same institution</li>
                          <li>• BIT webmail users have automatic verification</li>
                          <li>• Non-BIT students: day events only</li>
                        </ul>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Team Rules Section */}
          <TeamRules />

          {/* Contact Section */}
          <ContactSection />

          {/* Footer */}
        </div>
      </div>
      <Footer />
    </RouteLayout>
  )
}