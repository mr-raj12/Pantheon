"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import {
  X,
  Users,
  Code,
  CheckCircle,
  AlertCircle,
  Loader2,
  Crown,
  UserCheck,
} from "lucide-react";
import { registerForEvent, checkRegistrationStatus } from "@/services/eventServices/registerEventService";
import { byUserTeam } from "@/services/teamServices/byUserService";
import { Eventsday } from "@/components/Events/data";

interface EventRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegistrationSuccess?: () => void;
  event: {
    id: number;
    name: string;
    min?: number;
    max?: number;
  };
}

interface TeamMember {
  id: string;
  userId: string;
  contact: string;
  role: string;
  isLeader: boolean;
  memberName: string;
  user: {
    id: string;
    name: string;
    email: string;
    image?: string;
  };
}

interface Team {
  id: string;
  name: string;
  teamCode: string;
  members: TeamMember[];
}

export default function EventRegistrationModal({
  isOpen,
  onClose,
  onRegistrationSuccess,
  event,
}: EventRegistrationModalProps) {
  const { data: session } = useSession();
  const [team, setTeam] = useState<Team | null>(null);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  // Get event details from data
  const eventDetails = Eventsday.find(e => e.id === event.id);
  const minMembers = eventDetails?.min || 1;
  const maxMembers = eventDetails?.max || 4;

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';

      // Prevent touchmove on body for mobile
      const preventTouchMove = (e: TouchEvent) => {
        e.preventDefault();
      };

      document.addEventListener('touchmove', preventTouchMove, { passive: false });

      return () => {
        document.body.style.overflow = 'unset';
        document.removeEventListener('touchmove', preventTouchMove);
      };
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Fetch team data when modal opens
  useEffect(() => {
    if (isOpen && session?.user?.id) {
      fetchTeamData();
      checkIfRegistered();
    }
  }, [isOpen, session?.user?.id]);

  const fetchTeamData = async () => {
    if (!session?.user?.id) return;

    setLoading(true);

    try {
      const response = await byUserTeam({ userId: session.user.id });

      if (response.team) {
        setTeam(response.team);
        setSelectedMembers([]);
      } else {
        toast.error("You need to create or join a team first to register for events.");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to fetch team data");
    } finally {
      setLoading(false);
    }
  };

  const checkIfRegistered = async () => {
    if (!session?.user?.id) return;

    try {
      const teamResponse = await byUserTeam({ userId: session.user.id });
      if (teamResponse.team) {
        const status = await checkRegistrationStatus(
          event.id.toString(),
          teamResponse.team.teamCode
        );
        setIsRegistered(status.registered);
      }
    } catch (err) {
    }
  };

  const handleMemberToggle = (memberId: string) => {
    setSelectedMembers(prev => {
      if (prev.includes(memberId)) {
        // Always allow deselection
        return prev.filter(id => id !== memberId);
      } else {
        // Allow selection only if we haven't reached maximum
        if (prev.length < maxMembers) {
          return [...prev, memberId];
        } else {
          toast.error(`You can select maximum ${maxMembers} member(s) for this event`);
          return prev;
        }
      }
    });
  };

  const handleRegister = async () => {
    if (!team) {
      toast.error("No team found");
      return;
    }

    if (selectedMembers.length < minMembers) {
      toast.error(`Please select at least ${minMembers} team member(s) to register`);
      return;
    }

    if (selectedMembers.length > maxMembers) {
      toast.error(`Please select maximum ${maxMembers} team member(s) to register`);
      return;
    }

    setRegistering(true);
    toast.loading("Registering team for event...");

    try {
      await registerForEvent({
        teamId: team.id,
        teamCode: team.teamCode,
        eventId: event.id.toString(),
        eventName: event.name,
        memberIds: selectedMembers,
      });

      toast.dismiss();
      toast.success("Successfully registered for the event!");
      setIsRegistered(true);

      // Call the callback to update parent component
      if (onRegistrationSuccess) {
        onRegistrationSuccess();
      }

      // Close modal after success
      setTimeout(() => {
        onClose();
      }, 2000);

    } catch (err: any) {
      toast.dismiss();
      toast.error(err.message || "Failed to register for event");
    } finally {
      setRegistering(false);
    }
  };

  const handleClose = () => {
    setSelectedMembers([]);
    document.body.style.overflow = 'unset';
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        onClick={handleClose}
        onWheel={(e) => e.stopPropagation()}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          onWheel={(e) => e.stopPropagation()}
          className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-gradient-to-br from-[#101625] via-[#1B1828] to-[#111117] rounded-2xl border border-[#FFD587]/20 shadow-2xl overflow-hidden"
          style={{
            boxShadow: `
              0 0 60px rgba(255,213,133,0.1),
              0 0 120px rgba(145,42,105,0.05),
              inset 0 1px 0 rgba(255,213,133,0.1)
            `,
          }}
        >
          {/* Header */}
          <div className="relative p-6 border-b border-[#FFD587]/20 flex-shrink-0">
            {/* Corner Decorations */}
            <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-[#FFD587]/60" />
            <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-[#9D2F6A]/60" />

            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-['pricedown'] text-transparent bg-clip-text tracking-wider"
                  style={{
                    background: 'linear-gradient(135deg, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text'
                  }}>
                  Event Registration
                </h2>
                <p className="text-[#F6F1E2]/70 font-['Blinker'] mt-1">
                  Register your team for <span className="text-[#FFD587]">{event.name}</span>
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleClose}
                className="p-2 text-[#FFD587] hover:text-[#FFD587]/80 transition-colors"
              >
                <X className="w-6 h-6" />
              </motion.button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div
            className="flex-1 overflow-y-auto p-6"
            onWheel={(e) => e.stopPropagation()}
            style={{
              WebkitOverflowScrolling: 'touch',
              scrollBehavior: 'smooth'
            }}
          >
            {!session?.user ? (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 text-[#FF4D52] mx-auto mb-4" />
                <h3 className="text-xl font-['Blinker'] text-[#F6F1E2] mb-2">
                  Authentication Required
                </h3>
                <p className="text-[#F6F1E2]/70 mb-4">
                  Please sign in to register for events
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    // Redirect to team page where they can sign in
                    window.location.href = "/team";
                  }}
                  className="px-6 py-3 rounded-lg text-black font-['Blinker'] font-medium"
                  style={{
                    background: 'linear-gradient(135deg, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                  }}
                >
                  Go to Team Page
                </motion.button>
              </div>
            ) : loading ? (
              <div className="text-center py-8">
                <Loader2 className="w-8 h-8 text-[#FFD587] mx-auto mb-4 animate-spin" />
                <p className="text-[#F6F1E2]/70 font-['Blinker']">Loading team data...</p>
              </div>
            ) : !team ? (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 text-[#FF4D52] mx-auto mb-4" />
                <h3 className="text-xl font-['Blinker'] text-[#F6F1E2] mb-2">
                  No Team Found
                </h3>
                <p className="text-[#F6F1E2]/70 mb-4">
                  You need to create or join a team first
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    window.location.href = "/team";
                  }}
                  className="px-6 py-3 rounded-lg text-black font-['Blinker'] font-medium"
                  style={{
                    background: 'linear-gradient(135deg, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                  }}
                >
                  Create or Join Team
                </motion.button>
              </div>
            ) : isRegistered ? (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-xl font-['Blinker'] text-[#F6F1E2] mb-2">
                  Already Registered
                </h3>
                <p className="text-[#F6F1E2]/70">
                  Your team is already registered for this event
                </p>
              </div>
            ) : team ? (
              <div className="space-y-6">
                {/* Team Info */}
                <div className="bg-black/40 backdrop-blur-sm border border-[#FFD587]/10 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Code className="w-5 h-5 text-[#FFD587]" />
                    <h3 className="text-lg font-['Blinker'] text-[#FFD587]">Team Details</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-[#F6F1E2]/70">Team Name:</span>
                      <span className="text-[#F6F1E2] font-medium">{team.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#F6F1E2]/70">Team Code:</span>
                      <span className="text-[#FFD587] font-mono">{team.teamCode}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#F6F1E2]/70">Total Members:</span>
                      <span className="text-[#F6F1E2] font-medium">{team.members.length}</span>
                    </div>
                  </div>
                </div>

                {/* Member Selection */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-5 h-5 text-[#FFD587]" />
                    <h3 className="text-lg font-['Blinker'] text-[#FFD587]">
                      Select Members to Register ({minMembers}-{maxMembers} required)
                    </h3>
                  </div>

                  <div
                    className="max-h-60 overflow-y-auto overflow-x-hidden"
                    onWheel={(e) => e.stopPropagation()}
                    style={{
                      WebkitOverflowScrolling: "touch",
                      scrollBehavior: "smooth",
                    }}
                  >
                    {team.members.map((member, index) => {
                      const isSelected = selectedMembers.includes(member.id);
                      const canSelect = selectedMembers.length < maxMembers;
                      const isDisabled = !isSelected && !canSelect;

                      // Refs to track touch positions, stored per member instance via useRef or closure
                      let touchStartX = 0;
                      let touchStartY = 0;
                      let touchMoved = false;
                      const TAP_THRESHOLD = 10;

                      const onTouchStart = (e) => {
                        const touch = e.touches[0];
                        touchStartX = touch.clientX;
                        touchStartY = touch.clientY;
                        touchMoved = false;
                      };

                      const onTouchMove = (e) => {
                        const touch = e.touches[0];
                        const deltaX = Math.abs(touch.clientX - touchStartX);
                        const deltaY = Math.abs(touch.clientY - touchStartY);
                        if (deltaX > TAP_THRESHOLD || deltaY > TAP_THRESHOLD) {
                          touchMoved = true;
                        }
                      };

                      const onTouchEnd = () => {
                        if (!touchMoved && !isDisabled) {
                          handleMemberToggle(member.id);
                        }
                      };

                      return (
                        <motion.div
                          key={member.id}
                          className={`p-4 rounded-lg border-2 transition-all duration-300 ${index > 0 ? "mt-3" : ""
                            } ${isDisabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"} ${isSelected
                              ? "border-[#FFD587]/60 bg-[#FFD587]/10"
                              : "border-[#FFD587]/20 bg-black/40 hover:border-[#FFD587]/40"
                            }`}
                          onTouchStart={onTouchStart}
                          onTouchMove={onTouchMove}
                          onTouchEnd={onTouchEnd}
                          onClick={() => !isDisabled && handleMemberToggle(member.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="relative">
                                <p className="text-[#F6F1E2] font-medium font-['Blinker']">
                                  {member.memberName}
                                  {member.isLeader && (
                                    <Crown className="w-4 h-4 text-[#FFD587] inline ml-2" />
                                  )}
                                </p>
                                <p className="text-[#F6F1E2]/60 text-sm">{member.contact}</p>
                                <p className="text-[#FFD587]/80 text-xs">
                                  {member.isLeader ? "Team Leader" : "Member"}
                                </p>
                              </div>
                            </div>

                            <div
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isSelected ? "border-[#FFD587] bg-[#FFD587]" : "border-[#FFD587]/40"
                                }`}
                            >
                              {isSelected && <UserCheck className="w-3 h-3 text-black" />}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>


                  <div className={`text-sm font-['Blinker'] ${selectedMembers.length >= minMembers && selectedMembers.length <= maxMembers
                      ? 'text-green-400'
                      : 'text-[#FF4D52]'
                    }`}>
                    Selected: {selectedMembers.length} of {team.members.length} members
                    {selectedMembers.length < minMembers && ` (Need at least ${minMembers})`}
                    {selectedMembers.length > maxMembers && ` (Maximum ${maxMembers} allowed)`}
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {/* Fixed Footer with Action Buttons */}
          {team && !isRegistered && (
            <div className="relative p-6 border-t border-[#FFD587]/20 flex-shrink-0 bg-gradient-to-br from-[#101625] via-[#1B1828] to-[#111117]">
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleClose}
                  className="flex-1 px-6 py-3 bg-black/60 border border-[#F6F1E2]/20 text-[#F6F1E2] rounded-lg font-['Blinker'] transition-all duration-300 hover:border-[#F6F1E2]/40"
                >
                  Cancel
                </motion.button>

                <motion.button
                  whileHover={{ scale: registering || selectedMembers.length < minMembers || selectedMembers.length > maxMembers ? 1 : 1.02 }}
                  whileTap={{ scale: registering || selectedMembers.length < minMembers || selectedMembers.length > maxMembers ? 1 : 0.98 }}
                  onClick={handleRegister}
                  disabled={registering || selectedMembers.length < minMembers || selectedMembers.length > maxMembers}
                  className="flex-1 px-6 py-3 rounded-lg text-black font-['Blinker'] font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: registering || selectedMembers.length < minMembers || selectedMembers.length > maxMembers
                      ? 'linear-gradient(135deg, rgba(255,213,133,0.5) 0%, rgba(255,77,82,0.5) 50%, rgba(157,47,106,0.5) 100%)'
                      : 'linear-gradient(135deg, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                  }}
                >
                  {registering ? (
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      REGISTERING...
                    </div>
                  ) : (
                    "REGISTER TEAM"
                  )}
                </motion.button>
              </div>
            </div>
          )}

          {/* Bottom Corner Decorations */}
          <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-[#FFD587]/60" />
          <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-[#9D2F6A]/60" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
