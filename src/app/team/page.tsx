"use client"

import { motion, AnimatePresence } from "framer-motion"
import React, { useEffect, useState, useRef } from "react"
import { Users, Crown, UserPlus, Trash2, LogOut, UserMinus, Info, Shield, Star, Zap, Copy, Check, FileCheck, Calendar, Phone, Mail } from "lucide-react"
import RouteLayout from "@/components/Layout/RouteLayout"
import Footer from '../../components/Homepage/Footer';
import { useSession, signIn } from "next-auth/react"
import { Ripple } from "@/components/magicui/ripple"
import Link from "next/link"
import { createTeam } from "@/services/teamServices/createTeamService"
import { joinTeam } from "@/services/teamServices/joinTeamService"
import { byUserTeam } from "@/services/teamServices/byUserService"
import { removeMember } from "@/services/teamServices/removeMemberService"
import { leaveTeam } from "@/services/teamServices/leaveTeamService"
import { deleteTeam } from "@/services/teamServices/deleteTeamService"
import { transferLeadership } from "@/services/teamServices/transferLeaderService"
import toast from "react-hot-toast"

export default function TeamPage() {
  const [activeTab, setActiveTab] = useState('create')
  const [showInfo, setShowInfo] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [teamActionLoading, setTeamActionLoading] = useState<string | null>(null)
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const [copied, setCopied] = useState(false)
  const [showTermsPopup, setShowTermsPopup] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  
  // Form states
  const [teamName, setTeamName] = useState('')
  const [leaderMobile, setLeaderMobile] = useState('')
  const [teamId, setTeamId] = useState('')
  const [memberMobile, setMemberMobile] = useState('')

  const { data: session } = useSession();

  // Team state
  const [userTeam, setUserTeam] = useState<any>(null)
  const userId = session?.user?.id;
  const isPartOfTeam = userTeam !== null
  
  // Animation refs
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)

  const fetchUserTeam = async () => {
    if (!session?.user?.id) {
      setIsInitialLoad(false);
      return;
    }
    setIsInitialLoad(true);
    try {
      const teamData = await byUserTeam({ userId: session.user.id });
      setUserTeam(teamData?.team);
      toast.dismiss();
      // Only show success toast if user has a team
      if (teamData?.team) {
        toast.success("Team data loaded successfully!");
      } else {
        toast.success("Ready to create or join a team!");
      }
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to fetch team details.");
    } finally {
      setIsInitialLoad(false);
    }
  };

  useEffect(() => {
    fetchUserTeam();
  }, [session?.user?.id]);

  // Validation functions to minimize DB calls
  const validateTeamName = (teamName: string): string | null => {
    if (!teamName.trim()) return "Team name is required.";
    if (teamName.trim().length < 3) return "Team name must be at least 3 characters long.";
    if (teamName.trim().length > 50) return "Team name must be less than 50 characters.";
    if (!/^[a-zA-Z0-9\s\-_]+$/.test(teamName.trim())) return "Team name can only contain letters, numbers, spaces, hyphens, and underscores.";
    return null;
  };

  const validateTeamCode = (teamCode: string): string | null => {
    if (!teamCode.trim()) return "Team ID is required.";
    // Team codes are 6-character UUIDs (alphanumeric)
    if (!/^[a-zA-Z0-9]{6}$/.test(teamCode.trim())) return "Team ID must be exactly 6 alphanumeric characters.";
    return null;
  };

  const validateMobile = (mobile: string): string | null => {
    if (!mobile.trim()) return "Mobile number is required.";
    // Indian mobile number format: 10 digits starting with 6-9
    if (!/^[6-9]\d{9}$/.test(mobile.trim())) return "Please enter a valid 10-digit Indian mobile number.";
    return null;
  };

  const handleCreateTeam = async (data: { teamName: string; leaderMobile: string }) => {
    if (!userId) return toast.error("You must be logged in to create a team.");
    
    const teamNameError = validateTeamName(data.teamName);
    if (teamNameError) return toast.error(teamNameError);
    
    const mobileError = validateMobile(data.leaderMobile);
    if (mobileError) return toast.error(mobileError);

    setIsLoading(true);
    toast.loading("Creating your team...");
    try {
      const newTeam = {
        userId,
        team_name: data.teamName,
        contact: data.leaderMobile,
        memberName: session?.user?.name,
      };

      const resp = await createTeam(newTeam);

      toast.dismiss();
      toast.success("🎉 Team created successfully! Welcome to Pantheon!");
      
      setTimeout(() => {
        setUserTeam(resp.team ?? newTeam);
      }, 500);
      
    } catch (error: any) {
      toast.dismiss();
      toast.error(error?.message || "Failed to create team.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleJoinTeam = async (data: { teamId: string; memberMobile: string }) => {
    if (!userId) return toast.error("You must be logged in to join a team.");
    
    const teamCodeError = validateTeamCode(data.teamId);
    if (teamCodeError) return toast.error(teamCodeError);
    
    const mobileError = validateMobile(data.memberMobile);
    if (mobileError) return toast.error(mobileError);

    setIsLoading(true);
    toast.loading("Joining team...");
    try {
      const joinNewTeam = {
        userId,
        teamCode: data.teamId,
        contact: data.memberMobile,
        memberName: session?.user?.name,
      };

      const resp = await joinTeam(joinNewTeam);

      toast.dismiss();
      toast.success("🚀 Successfully joined the team!");
      
      setTimeout(() => {
        fetchUserTeam();
        setUserTeam(resp.member.team ?? null);
      }, 500);
      
    } catch (error: any) {
      toast.dismiss();
      toast.error(error?.message || "Failed to join team.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveMember = async (teamId: string, memberId: string) => {
    if (!userId) return toast.error("Login required.");

    setTeamActionLoading(`remove-${memberId}`);
    toast.loading("Removing member from team...");
    try {
      const resp = await removeMember({
        userId: memberId,
        teamId,
        requesterId: userId,
      });

      toast.dismiss();
      toast.success("Member removed successfully!");
      
      const updatedTeamData = await byUserTeam({ userId });
      setUserTeam(updatedTeamData?.team);
      
    } catch (error: any) {
      toast.dismiss();
      toast.error(error?.message || "Failed to remove member.");
    } finally {
      setTeamActionLoading(null);
    }
  };

  const handleDeleteTeam = async () => {
    if (!userId) return toast.error("Login required.");
    if (!userTeam?.id) return toast.error("No team found to delete.");
    
    // Show custom confirmation modal instead of browser confirm
    setShowDeleteConfirm(true);
  };

  const confirmDeleteTeam = async () => {
    setShowDeleteConfirm(false);
    setTeamActionLoading('delete');
    toast.loading("Deleting team...");
    try {
      const resp = await deleteTeam({
        teamId: userTeam.id,
        requesterId: userId,
      });

      toast.dismiss();
      toast.success("Team deleted successfully!");
      
      setTimeout(() => {
        setUserTeam(null);
        setActiveTab('create');
      }, 500);
      
    } catch (error: any) {
      toast.dismiss();
      toast.error(error?.message || "Failed to delete team.");
    } finally {
      setTeamActionLoading(null);
    }
  };

  const handleLeaveTeam = async () => {
    if (!userId) return toast.error("Login required.");
    if (!confirm("Are you sure you want to leave the team?")) return;

    setTeamActionLoading('leave');
    toast.loading("Leaving team...");
    try {
      const resp = await leaveTeam({ userId });
      if (resp.error) {
        toast.dismiss();
        return toast.error(resp.error.message || "Failed to leave team.");
      }

      toast.dismiss();
      toast.success("Left team successfully!");
      
      setTimeout(() => {
        setUserTeam(null);
        setActiveTab('create');
      }, 500);
      
    } catch (error: any) {
      toast.dismiss();
      toast.error(error?.message || "Failed to leave team.");
    } finally {
      setTeamActionLoading(null);
    }
  };

  const handleTransferLeadership = async (newLeaderId: string) => {
    if (!userId) return toast.error("Login required.");
    if (!userTeam?.id) return toast.error("No team to transfer leadership from.");

    setTeamActionLoading(`transfer-${newLeaderId}`);
    toast.loading("Transferring leadership...");
    try {
      const resp = await transferLeadership({
        teamId: userTeam.id,
        currentLeaderId: userId,
        newLeaderId,
      });

      toast.dismiss();
      toast.success("Leadership transferred successfully!");
      
      const updatedTeamData = await byUserTeam({ userId });
      setUserTeam(updatedTeamData?.team);
      
    } catch (error: any) {
      toast.dismiss();
      toast.error(error?.message || "Failed to transfer leadership.");
    } finally {
      setTeamActionLoading(null);
    }
  };

  const copyTeamCode = async () => {
    if (userTeam?.teamCode) {
      try {
        await navigator.clipboard.writeText(userTeam.teamCode);
        setCopied(true);
        toast.success("Team code copied!");
        setTimeout(() => setCopied(false), 2000);
      } catch (error) {
        toast.error("Failed to copy team code");
      }
    }
  };

  // Show loading state during initial load
  // Removed - will handle loading in individual cards

  return (
    <RouteLayout>
      <div className="min-h-screen relative overflow-hidden text-[#F6F1E2]"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, 
              rgba(255,213,133,0.12) 0%, 
              rgba(247,77,82,0.08) 35%, 
              rgba(145,42,105,0.1) 70%, 
              rgba(32,31,66,1) 100%)
          `,
        }}
      >
        {/* Pantheon Background Logo */}
        <div 
          className="absolute inset-0 opacity-5 bg-no-repeat bg-center"
          style={{
            backgroundImage: "url('/pantheon/pantheon_Emblem_White.png')",
            backgroundSize: "800px",
          }}
        />
        
        {/* Blueprint Grid Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(rgba(255,213,133,0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,213,133,0.4) 1px, transparent 1px),
              linear-gradient(rgba(145,42,105,0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(145,42,105,0.2) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px, 60px 60px, 120px 120px, 120px 120px'
          }} />
        </div>

        {/* Floating Orbs */}
        <motion.div
          className="absolute top-20 left-[10%] w-32 h-32 rounded-full blur-xl opacity-30"
          style={{
            background: 'radial-gradient(circle, #FFD587 0%, transparent 70%)'
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-[15%] w-24 h-24 rounded-full blur-xl opacity-25"
          style={{
            background: 'radial-gradient(circle, #9D2F6A 0%, transparent 70%)'
          }}
          animate={{
            y: [20, -20, 20],
            x: [10, -10, 10],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        {/* Main Content */}
        <div className="relative z-10 min-h-screen flex flex-col">
          
          {/* Hero Section with Pantheon Logo */}
          <motion.div
            ref={containerRef}
            className="flex-1 flex flex-col items-center justify-center px-4 py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            
            {/* Header */}
            <motion.div 
              ref={logoRef}
              className="mb-12 text-center"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 
                className="text-5xl md:text-7xl font-['pricedown'] text-transparent bg-clip-text tracking-wider mb-4"
                style={{
                  background: 'radial-gradient(circle at center, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text'
                }}
              >
                TEAM Registration
              </h1>
              <p className="text-[#F6F1E2]/80 text-lg font-['Blinker'] tracking-wide">
                Form alliances. Forge legends.
              </p>
            </motion.div>

            {/* Main Team Interface */}
            <motion.div
              className="w-full max-w-4xl mx-auto"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="relative backdrop-blur-xl bg-black/30 border border-[#FFD587]/20 rounded-2xl overflow-hidden shadow-2xl"
                style={{
                  boxShadow: `
                    0 0 60px rgba(255,213,133,0.1),
                    0 0 120px rgba(145,42,105,0.05),
                    inset 0 1px 0 rgba(255,213,133,0.1)
                  `,
                }}
              >
                {/* Corner Decorations */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#FFD587]/60" />
                <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-[#9D2F6A]/60" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-[#FFD587]/60" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#9D2F6A]/60" />

                {/* Content */}
                <div className="p-8">
                  {isPartOfTeam ? (
                    <TeamDetailsSection 
                      team={userTeam}
                      userId={userId}
                      onLeaveTeam={handleLeaveTeam}
                      onRemoveMember={handleRemoveMember}
                      onDeleteTeam={handleDeleteTeam}
                      onMakeLeader={handleTransferLeadership}
                      teamActionLoading={teamActionLoading}
                      copyTeamCode={copyTeamCode}
                      copied={copied}
                    />
                  ) : (
                    <TeamManagementSection
                      activeTab={activeTab}
                      setActiveTab={setActiveTab}
                      showInfo={showInfo}
                      setShowInfo={setShowInfo}
                      isLoading={isLoading}
                      onCreateTeam={handleCreateTeam}
                      onJoinTeam={handleJoinTeam}
                      teamName={teamName}
                      setTeamName={setTeamName}
                      leaderMobile={leaderMobile}
                      setLeaderMobile={setLeaderMobile}
                      teamId={teamId}
                      setTeamId={setTeamId}
                      memberMobile={memberMobile}
                      setMemberMobile={setMemberMobile}
                      session={session}
                      isInitialLoad={isInitialLoad}
                      setShowTermsPopup={setShowTermsPopup}
                    />
                  )}
                </div>
              </div>
            </motion.div>

          </motion.div>
          
          {/* Team Rules Section */}
          <PantheonTeamRules />
          
          {/* Contact Section */}
          <PantheonContactSection />
          
          {/* Footer */}
          <Footer />
        </div>

        {/* Terms & Conditions Popup */}
        {showTermsPopup && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-[2000]">
            <div className="bg-slate-900 text-slate-200 rounded-lg shadow-lg w-[90%] max-w-md p-6 relative">
              {/* Close Button */}
              <button
                onClick={() => setShowTermsPopup(false)}
                className="absolute top-2 right-2 text-slate-400 hover:text-white text-lg"
              >
                ✕
              </button>

              <h2 className="text-lg font-bold mb-4">Terms & Conditions</h2>
              <p className="text-sm mb-4">
                Please read and accept our{" "}
                <Link href="/termsAndCondition" className="text-amber-400 underline">
                  Terms & Conditions
                </Link>{" "}
                before signing in.
              </p>

              {/* Checkbox */}
              <label className="flex items-center gap-2 mb-4">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="w-4 h-4"
                />
                <span>I agree to the Terms & Conditions</span>
              </label>

              {/* Sign In */}
              <button
                onClick={() => {
                  if (acceptedTerms) {
                    signIn("google", { callbackUrl: "/" });
                    setShowTermsPopup(false);
                  }
                }}
                disabled={!acceptedTerms}
                className={`w-full py-2 rounded-md font-semibold transition ${acceptedTerms
                    ? "bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 text-slate-900 hover:scale-105"
                    : "bg-slate-700 text-slate-500 cursor-not-allowed"
                  }`}
              >
                Sign In
              </button>
            </div>
          </div>
        )}

        {/* Delete Team Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-[2000]">
            <div className="bg-slate-900 text-slate-200 rounded-lg shadow-lg w-[90%] max-w-md p-6 relative">
              {/* Close Button */}
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="absolute top-2 right-2 text-slate-400 hover:text-white text-lg"
              >
                ✕
              </button>

              <h2 className="text-lg font-bold mb-4 text-red-400">Delete Team</h2>
              <p className="text-sm mb-4">
                Are you sure you want to delete your team? All team data will be permanently removed.
              </p>

              {userTeam?.members?.length > 1 && (
                <p className="text-yellow-400 text-sm mb-4">
                  ⚠️ Remove all members first or transfer leadership before deleting.
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 py-2 rounded-md font-semibold transition bg-slate-700 text-slate-200 hover:bg-slate-600"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDeleteTeam}
                  disabled={teamActionLoading === 'delete'}
                  className="flex-1 py-2 rounded-md font-semibold transition bg-red-600 text-white hover:bg-red-700 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed"
                >
                  {teamActionLoading === 'delete' ? 'Deleting...' : 'Delete Team'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </RouteLayout>
  )
}

// Team Details Component
function TeamDetailsSection({ 
  team, 
  userId, 
  onLeaveTeam, 
  onRemoveMember, 
  onDeleteTeam, 
  onMakeLeader,
  teamActionLoading,
  copyTeamCode,
  copied
}: {
  team: any;
  userId: string | undefined;
  onLeaveTeam: () => Promise<any>;
  onRemoveMember: (teamId: string, memberId: string) => Promise<any>;
  onDeleteTeam: () => Promise<any>;
  onMakeLeader: (newLeaderId: string) => Promise<any>;
  teamActionLoading: string | null;
  copyTeamCode: () => void;
  copied: boolean;
}) {
  const currentUserMember = userId ? team?.members?.find((member: any) => member.userId === userId) : null;
  const isLeader = currentUserMember?.role === 'LEADER';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Team Header */}
      <div className="text-center border-b border-[#FFD587]/20 pb-6">
        <div className="flex items-center justify-center gap-4 mb-4">
          <h1 className="text-4xl font-['BlinkerB'] text-transparent bg-clip-text"
            style={{
              background: 'radial-gradient(circle at center, #FFD587 0%, #9D2F6A 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text'
            }}
          >
            {team?.name || "UNNAMED SQUAD"}
          </h1>
        </div>
        <div className="flex items-center justify-center gap-2 text-[#F6F1E2]/60 font-mono">
          <span>Team ID:</span>
          <span className="text-[#FFD587] font-bold bg-black/30 px-3 py-1 rounded-lg border border-[#FFD587]/20">
            {team?.teamCode}
          </span>
          <motion.button
            onClick={copyTeamCode}
            className="p-2 text-[#FFD587] hover:bg-[#FFD587]/10 rounded-lg transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </motion.button>
        </div>
      </div>

      {/* Team Members */}
      <div className="space-y-4">
        <h3 className="text-xl font-['Blinker'] text-[#FFD587] flex items-center gap-2">
          <Users className="w-5 h-5" />
          Team Members ({team?.members?.length || 0}/8)
        </h3>
        
        <div className="grid gap-3">
          {team?.members?.sort((a: any, b: any) => {
            // Leader always comes first
            if (a.role === 'LEADER' && b.role !== 'LEADER') return -1;
            if (b.role === 'LEADER' && a.role !== 'LEADER') return 1;
            // For non-leaders, maintain original order
            return 0;
          })?.map((member: any, index: number) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 border border-[#FFD587]/10 rounded-lg backdrop-blur-sm hover:border-[#FFD587]/30 transition-all duration-300"
              style={{
                background: 'radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                boxShadow: member.role === 'LEADER' ? '0 0 20px rgba(255,213,133,0.1)' : 'none'
              }}
            >
              <div className="flex items-center gap-3">
                {member.role === 'LEADER' && (
                  <Crown className="w-5 h-5 text-[#FFD587] animate-pulse" />
                )}
                <div>
                  <p className="font-semibold text-[#F6F1E2] font-['Blinker']">
                    {member.user?.name || member.memberName}
                  </p>
                  <p className="text-sm text-[#F6F1E2]/60 font-mono">{member.contact}</p>
                  {member.role === 'LEADER' && (
                    <span className="text-xs text-[#FFD587] font-['Blinker'] font-bold">TEAM LEADER</span>
                  )}
                </div>
              </div>
              
              {isLeader && member.userId !== userId && (
                <div className="flex gap-2">
                  <motion.button
                    onClick={() => onMakeLeader(member.userId)}
                    disabled={teamActionLoading === `transfer-${member.userId}`}
                    className="p-2 text-[#FFD587] hover:bg-[#FFD587]/10 rounded-lg transition-colors disabled:opacity-50 border border-[#FFD587]/20"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Make Leader"
                  >
                    <Crown className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    onClick={() => onRemoveMember(team.id, member.userId)}
                    disabled={teamActionLoading === `remove-${member.userId}`}
                    className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors disabled:opacity-50 border border-red-400/20"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Remove Member"
                  >
                    <UserMinus className="w-4 h-4" />
                  </motion.button>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team Actions */}
      <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-[#FFD587]/20">
        {isLeader ? (
          <motion.button
            onClick={onDeleteTeam}
            disabled={teamActionLoading === 'delete'}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-red-500/30 rounded-lg font-['BlinkerB'] text-red-400 transition-all duration-300 disabled:opacity-50"
            style={{
              background: 'radial-gradient(circle at center, rgba(239,68,68,0.2) 0%, rgba(220,38,38,0.2) 100%)'
            }}
            whileHover={{ 
              scale: 1.02,
              background: 'radial-gradient(circle at center, rgba(239,68,68,0.3) 0%, rgba(220,38,38,0.3) 100%)'
            }}
            whileTap={{ scale: 0.98 }}
          >
            <Trash2 className="w-4 h-4" />
            {teamActionLoading === 'delete' ? 'DELETING...' : 'DELETE TEAM'}
          </motion.button>
        ) : (
          // Commented out Leave Team button
          // <motion.button
          //   onClick={onLeaveTeam}
          //   disabled={teamActionLoading === 'leave'}
          //   className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-orange-500/30 rounded-lg font-['BlinkerB'] text-orange-400 transition-all duration-300 disabled:opacity-50"
          //   style={{
          //     background: 'radial-gradient(circle at center, rgba(249,115,22,0.2) 0%, rgba(234,88,12,0.2) 100%)'
          //   }}
          //   whileHover={{ 
          //     scale: 1.02,
          //     background: 'radial-gradient(circle at center, rgba(249,115,22,0.3) 0%, rgba(234,88,12,0.3) 100%)'
          //   }}
          //   whileTap={{ scale: 0.98 }}
          // >
          //   <LogOut className="w-4 h-4" />
          //   {teamActionLoading === 'leave' ? 'LEAVING...' : 'LEAVE TEAM'}
          // </motion.button>
          <div></div> // Placeholder to maintain layout
        )}
      </div>
    </motion.div>
  );
}

// Team Management Component
function TeamManagementSection({
  activeTab,
  setActiveTab,
  showInfo,
  setShowInfo,
  isLoading,
  onCreateTeam,
  onJoinTeam,
  teamName,
  setTeamName,
  leaderMobile,
  setLeaderMobile,
  teamId,
  setTeamId,
  memberMobile,
  setMemberMobile,
  session,
  isInitialLoad,
  setShowTermsPopup
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  showInfo: boolean;
  setShowInfo: (show: boolean) => void;
  isLoading: boolean;
  onCreateTeam: (data: { teamName: string; leaderMobile: string }) => Promise<any>;
  onJoinTeam: (data: { teamId: string; memberMobile: string }) => Promise<any>;
  teamName: string;
  setTeamName: (name: string) => void;
  leaderMobile: string;
  setLeaderMobile: (mobile: string) => void;
  teamId: string;
  setTeamId: (id: string) => void;
  memberMobile: string;
  setMemberMobile: (mobile: string) => void;
  session: any;
  isInitialLoad: boolean;
  setShowTermsPopup: (show: boolean) => void;
}) {
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'create') {
      await onCreateTeam({ teamName, leaderMobile });
    } else {
      await onJoinTeam({ teamId, memberMobile });
    }
  };

  return (
    <div className="relative">
      
      {/* Check if user is not logged in */}
      {!session?.user ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 border border-[#FFD587]/20 rounded-full"
            style={{
              background: 'radial-gradient(circle at center, rgba(255,213,133,0.1) 0%, rgba(157,47,106,0.1) 100%)'
            }}
          >
            <Shield className="w-5 h-5 text-[#FFD587]" />
            <span className="text-[#F6F1E2] font-['Blinker'] font-medium">
              Please sign in to access team features
            </span>
          </div>
          
          <div className="flex flex-col items-center">
            <motion.button
              onClick={() => setShowTermsPopup(true)}
              className="px-8 py-4 text-black font-['BlinkerB'] rounded-lg shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: 'radial-gradient(circle at center, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)'
              }}
            >
              SIGN IN TO CONTINUE
            </motion.button>
          </div>
        </motion.div>
      ) : isInitialLoad ? (
        // Loading state when checking team status with Pantheon logo
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="flex flex-col items-center justify-center py-16 space-y-6"
        >
          <div className="relative flex h-[150px] w-[150px] flex-col items-center justify-center border border-[#FFD587]/30 rounded-2xl bg-black/20 backdrop-blur-xl shadow-xl overflow-hidden group"
            style={{
              boxShadow: '0 0 40px rgba(255,213,133,0.15), 0 0 80px rgba(157,47,106,0.1)'
            }}
          >
            <motion.img
              src="/pantheon/pantheon_Emblem_White.png"
              alt="Pantheon Logo"
              className="w-20 mx-auto opacity-80 relative z-10 drop-shadow-2xl"
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.8, 1, 0.8],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <Ripple />
            {/* Additional glow effect */}
            <div 
              className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-1000 rounded-2xl"
              style={{
                background: 'radial-gradient(circle at center, rgba(255,213,133,0.3) 0%, transparent 70%)'
              }}
            />
          </div>
          <motion.div
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-center space-y-2"
          >
            <p className="text-[#F6F1E2]/80 font-['Blinker'] text-lg">
              Checking team status...
            </p>
            <p className="text-[#FFD587]/60 font-mono text-sm">
              Accessing Pantheon database
            </p>
            <div className="flex items-center justify-center space-x-1 mt-3">
              <motion.div 
                className="w-2 h-2 bg-[#FFD587] rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0 }}
              />
              <motion.div 
                className="w-2 h-2 bg-[#FF4D52] rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
              />
              <motion.div 
                className="w-2 h-2 bg-[#9D2F6A] rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
              />
            </div>
          </motion.div>
        </motion.div>
      ) : (
        <>
          {/* Not Part of Team Message */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 border border-[#FFD587]/20 rounded-full"
              style={{
                background: 'radial-gradient(circle at center, rgba(255,213,133,0.1) 0%, rgba(157,47,106,0.1) 100%)'
              }}
            >
              <Users className="w-5 h-5 text-[#FFD587]" />
              <span className="text-[#F6F1E2] font-['Blinker'] font-medium">
                You are not part of any team. Create or join a team to get started!
              </span>
            </div>
          </motion.div>
          
          {/* Tab Navigation */}
          <div className="flex items-center justify-center mb-8">
        <div className="flex bg-black/20 rounded-full p-1 border border-[#FFD587]/20">
          <motion.button
            onClick={() => setActiveTab('create')}
            className={`relative px-6 py-3 rounded-full font-['Blinker'] font-semibold transition-all duration-300 ${
              activeTab === 'create'
                ? 'text-black shadow-lg'
                : 'text-[#F6F1E2]/80 hover:text-[#FFD587]'
            }`}
            style={{
              background: activeTab === 'create' 
                ? 'radial-gradient(circle at center, #FFD587 0%, #FF4D52 100%)'
                : 'transparent'
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <UserPlus className="w-4 h-4 inline mr-2" />
            CREATE TEAM
          </motion.button>
          <motion.button
            onClick={() => setActiveTab('join')}
            className={`relative px-6 py-3 rounded-full font-['Blinker'] font-semibold transition-all duration-300 ${
              activeTab === 'join'
                ? 'text-black shadow-lg'
                : 'text-[#F6F1E2]/80 hover:text-[#9D2F6A]'
            }`}
            style={{
              background: activeTab === 'join' 
                ? 'radial-gradient(circle at center, #9D2F6A 0%, #FF4D52 100%)'
                : 'transparent'
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Users className="w-4 h-4 inline mr-2" />
            JOIN TEAM
          </motion.button>
        </div>
      </div>

      {/* Form Container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: activeTab === 'create' ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: activeTab === 'create' ? 20 : -20 }}
          transition={{ duration: 0.3 }}
          className="max-w-md mx-auto"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {activeTab === 'create' ? (
              <>
                {/* Create Team Form */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-['Blinker'] text-[#FFD587] mb-2">
                      Team Name
                    </label>
                    <input
                      type="text"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-[#FFD587]/30 rounded-lg text-[#F6F1E2] placeholder-[#F6F1E2]/50 focus:border-[#FFD587] focus:ring-2 focus:ring-[#FFD587]/20 transition-all duration-300 font-mono"
                      placeholder="Enter team name..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-['Blinker'] text-[#FFD587] mb-2">
                      Leader Mobile
                    </label>
                    <input
                      type="tel"
                      value={leaderMobile}
                      onChange={(e) => setLeaderMobile(e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-[#FFD587]/30 rounded-lg text-[#F6F1E2] placeholder-[#F6F1E2]/50 focus:border-[#FFD587] focus:ring-2 focus:ring-[#FFD587]/20 transition-all duration-300 font-mono"
                      placeholder="Your mobile number..."
                      required
                    />
                  </div>
                </div>
                
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 text-black font-['BlinkerB'] rounded-lg transition-all duration-300 disabled:opacity-50 shadow-lg"
                  style={{
                    background: isLoading 
                      ? 'radial-gradient(circle at center, rgba(255,213,133,0.5) 0%, rgba(255,77,82,0.5) 100%)'
                      : 'radial-gradient(circle at center, #FFD587 0%, #FF4D52 100%)',
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    background: 'radial-gradient(circle at center, #FF4D52 0%, #9D2F6A 100%)'
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      CREATING...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      CREATE TEAM
                    </div>
                  )}
                </motion.button>
              </>
            ) : (
              <>
                {/* Join Team Form */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-['Blinker'] text-[#9D2F6A] mb-2">
                      Team Code
                    </label>
                    <input
                      type="text"
                      value={teamId}
                      onChange={(e) => setTeamId(e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-[#9D2F6A]/30 rounded-lg text-[#F6F1E2] placeholder-[#F6F1E2]/50 focus:border-[#9D2F6A] focus:ring-2 focus:ring-[#9D2F6A]/20 transition-all duration-300 font-mono"
                      placeholder="Enter team code..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-['Blinker'] text-[#9D2F6A] mb-2">
                      Your Mobile
                    </label>
                    <input
                      type="tel"
                      value={memberMobile}
                      onChange={(e) => setMemberMobile(e.target.value)}
                      className="w-full px-4 py-3 bg-black/40 border border-[#9D2F6A]/30 rounded-lg text-[#F6F1E2] placeholder-[#F6F1E2]/50 focus:border-[#9D2F6A] focus:ring-2 focus:ring-[#9D2F6A]/20 transition-all duration-300 font-mono"
                      placeholder="Your mobile number..."
                      required
                    />
                  </div>
                </div>
                
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 text-white font-['BlinkerB'] rounded-lg transition-all duration-300 disabled:opacity-50 shadow-lg"
                  style={{
                    background: isLoading 
                      ? 'radial-gradient(circle at center, rgba(157,47,106,0.5) 0%, rgba(255,77,82,0.5) 100%)'
                      : 'radial-gradient(circle at center, #9D2F6A 0%, #FF4D52 100%)',
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    background: 'radial-gradient(circle at center, #FF4D52 0%, #FFD587 100%)'
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      JOINING...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <Zap className="w-5 h-5" />
                      JOIN TEAM
                    </div>
                  )}
                </motion.button>
              </>
            )}
          </form>
        </motion.div>
      </AnimatePresence>
      
      {/* Status Indicator */}
      <motion.div 
        className="text-center mt-8"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex items-center justify-center gap-3 text-xs font-mono text-[#FFD587]/60">
          <div className="w-2 h-2 bg-[#FFD587] rounded-full animate-pulse" />
          <span>
            {isLoading ? 'PROCESSING TEAM REQUEST...' : 'PANTHEON TEAM ONLINE'}
          </span>
          <div className="w-2 h-2 bg-[#9D2F6A] rounded-full animate-pulse" />
        </div>
      </motion.div>

        </>
      )}
    </div>
  );
}

// Pantheon-themed Team Rules Component
function PantheonTeamRules() {
  const rules = [
    {
      icon: Users,
      title: 'Team Size',
      description: 'Maximum team size: 8 participants per team.',
      color: '#FFD587'
    },
    {
      icon: Shield,
      title: 'Institution Rule',
      description: 'All team members must belong to the same institution.',
      color: '#FF4D52'
    },
    {
      icon: FileCheck,
      title: 'ID Verification',
      description: 'Bring current institution ID card. Information mismatch leads to disqualification.',
      color: '#9D2F6A'
    },
    {
      icon: Calendar,
      title: 'Non-BIT Students',
      description: 'Non-BIT students can only participate in day events.',
      color: '#FFD587'
    }
  ];

  return (
    <section className="py-20 px-4 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-10"
          style={{ background: 'radial-gradient(circle, #FFD587 0%, transparent 70%)' }}
        />
        <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full blur-3xl opacity-10"
          style={{ background: 'radial-gradient(circle, #9D2F6A 0%, transparent 70%)' }}
        />
      </div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center mb-6">
            <h2 className="text-4xl md:text-5xl font-['pricedown'] text-transparent bg-clip-text"
              style={{
                background: 'radial-gradient(circle at center, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text'
              }}
            >
              TEAM PROTOCOLS
            </h2>
          </div>
          <p className="text-xl text-[#F6F1E2]/80 max-w-2xl mx-auto font-['Blinker']">
            Essential guidelines for team formation and participation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {rules.map((rule, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="relative bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-[#FFD587]/20 hover:border-[#FFD587]/40 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 overflow-hidden"
                style={{
                  boxShadow: `0 0 30px rgba(255,213,133,0.05)`
                }}
              >
                {/* Gradient Overlay */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${rule.color}40 0%, transparent 70%)`
                  }}
                />
                
                <div className="relative z-10 flex items-start gap-4">
                  <div 
                    className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300"
                    style={{
                      background: `radial-gradient(circle at center, ${rule.color}20 0%, ${rule.color}40 100%)`,
                      border: `1px solid ${rule.color}30`,
                      boxShadow: `0 0 20px ${rule.color}20`
                    }}
                  >
                    <rule.icon 
                      className="text-[#F6F1E2] group-hover:scale-110 transition-transform duration-300" 
                      size={24}
                      style={{ color: rule.color }}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-['BlinkerB'] text-[#F6F1E2] mb-3 group-hover:text-[#FFD587] transition-colors duration-300">
                      {rule.title}
                    </h3>
                    <p className="text-[#F6F1E2]/70 leading-relaxed font-['Blinker'] group-hover:text-[#F6F1E2]/90 transition-colors duration-300">
                      {rule.description}
                    </p>
                  </div>
                </div>

                {/* Corner Accent */}
                <div 
                  className="absolute top-0 right-0 w-16 h-16 opacity-20"
                  style={{
                    background: `radial-gradient(circle at center, ${rule.color}40 0%, transparent 100%)`
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Important Notes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="border-l-4 border-red-500 rounded-r-xl p-6 backdrop-blur-sm"
            style={{
              background: 'radial-gradient(circle at center, rgba(239,68,68,0.1) 0%, rgba(249,115,22,0.1) 100%)'
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center">
                <Info className="w-4 h-4 text-red-400" />
              </div>
              <h3 className="text-xl font-['BlinkerB'] text-red-400">CRITICAL NOTICE</h3>
            </div>
            <div className="text-[#F6F1E2]/80 font-['Blinker'] space-y-2">
              <p>
                • <strong className="text-red-400">Mandatory ID Verification:</strong> All participants must carry their current institution ID card during the event.
              </p>
              <p>
                • <strong className="text-red-400">No Exceptions:</strong> Teams with mismatched information or missing IDs will be disqualified immediately.
              </p>
              <p>
                • <strong className="text-red-400">Institution Unity:</strong> Mixed-institution teams are strictly prohibited.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Pantheon-themed Contact Section
function PantheonContactSection() {
  const contacts = [
    {
      icon: Phone,
      title: 'Mrityunjay Raj',
      value: '+91 9304584358',
      color: '#FFD587'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'team@pantheon.com',
      color: '#FF4D52'
    },
  ];

  return (
    <section className="py-20 px-4 relative">
      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-['pricedown'] text-transparent bg-clip-text mb-4"
            style={{
              background: 'radial-gradient(circle at center, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text'
            }}
          >
            TEAM SUPPORT
          </h2>
          <p className="text-[#F6F1E2]/80 font-['Blinker'] text-lg">
            Need assistance? Our team is here to help.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contacts.map((contact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="relative bg-black/40 backdrop-blur-xl rounded-xl p-6 border border-[#FFD587]/20 hover:border-[#FFD587]/40 transition-all duration-500 text-center overflow-hidden"
                style={{
                  boxShadow: `0 0 30px ${contact.color}10`
                }}
              >
                {/* Hover Gradient */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${contact.color}40 0%, transparent 70%)`
                  }}
                />
                
                <div className="relative z-10">
                  <div 
                    className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    style={{
                      background: `radial-gradient(circle at center, ${contact.color}20 0%, ${contact.color}40 100%)`,
                      border: `1px solid ${contact.color}30`,
                      boxShadow: `0 0 20px ${contact.color}20`
                    }}
                  >
                    <contact.icon 
                      className="text-[#F6F1E2]"
                      size={28}
                      style={{ color: contact.color }}
                    />
                  </div>
                  <h3 className="text-lg font-['BlinkerB'] text-[#F6F1E2] mb-2">
                    {contact.title}
                  </h3>
                  <p className="text-[#F6F1E2]/70 font-['Blinker'] group-hover:text-[#F6F1E2]/90 transition-colors duration-300">
                    {contact.value}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
