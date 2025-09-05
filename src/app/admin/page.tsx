"use client"
import { useState, useEffect, useRef, AwaitedReactNode, JSXElementConstructor, Key, ReactElement, ReactNode, ReactPortal } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar, Users, Phone, ArrowLeft, Download, Eye } from "lucide-react"
import { Session } from "next-auth"
import toast from "react-hot-toast"

import { pocList, Heads } from "./pocList"
import { useSession } from "next-auth/react"
import { useRouter } from "next/router"
import { redirect } from "next/navigation"

// Type definitions
interface POCEmail {
  email: string;
}

interface POCEvent {
  eventName: string;
  id: number | null;
}

interface POCClub {
  clubName: string;
  emails: POCEmail[];
  events: POCEvent[];
}

interface TeamMember {
  _id?: string;
  memberName?: string;
  contact?: string;
  role?: string;
  user?: {
    name?: string;
    rollNumber?: string;
  };
}

interface Team {
  _id?: string;
  name?: string;
  teamCode?: string;
  teamName?: string;
  leaderName?: string;
  leaderMobileNumber?: string;
  rollNumber?: string;
  members?: TeamMember[];
}

interface EventRegistrar {
  _id?: string;
  name?: string;
  rollNumber?: string;
  mobileNumber?: string;
  uuid?: string;
}

interface ResponseData {
  eventName?: string;
  eventClub?: string;
  eventVenue?: string;
  eventTime?: string;
  teams?: Team[];
  teamsRegistered?: Team[];
  eventRegistrarList?: EventRegistrar[];
  event?: {
    name?: string;
  };
}

export default function AdminPage() {
  const [selectedClub, setSelectedClub] = useState("")
  const [selectedEvent, setSelectedEvent] = useState("")
  const [pocNumber, setPocNumber] = useState("")
  const [isDataFetched, setIsDataFetched] = useState(false)
  const [responseData, setResponseData] = useState<ResponseData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const gradientRef = useRef<HTMLDivElement>(null)
  const { data: session, status } = useSession()
  const [verifiedPOC, setVerifiedPOC] = useState<POCClub[]>([]);
  //   const router = useRouter();



  useEffect(() => {
    if (status === "loading") return; // wait until session loads

    const userEmail = session?.user?.email?.toLowerCase();

    // Check if userEmail exists in Heads list (master access)
    const isHead = Heads.some(head => head.email.toLowerCase() === userEmail);

    if (isHead) {
      // User is a head; allow access to all clubs
      setVerifiedPOC(pocList);
    } else {
      // User is not head; filter clubs where userEmail is in emails
      const verifiedclubs = pocList.filter(club =>
        club.emails.some(e => e.email.toLowerCase() === userEmail)
      );

      if (verifiedclubs.length === 0) {
        // No clubs found for user email, redirect unauthorized
        redirect("/asdgasdg");
        return;
      }

      setVerifiedPOC(verifiedclubs);
    }

    // Optional: You may log for debugging
    // console.log("verifiedPOC", verifiedPOC);

  }, [session, status]);


  // Tech-themed animation effects
  useEffect(() => {
    const blobRef = gradientRef.current
    if (!blobRef) return

    const animateBlob = () => {
      if (blobRef) {
        blobRef.style.transform = 'scale(0.6) rotate(-15deg)'
        blobRef.style.opacity = '0'

        setTimeout(() => {
          blobRef.style.transform = 'scale(1) rotate(0deg)'
          blobRef.style.opacity = '0.9'
          blobRef.style.transition = 'all 2.5s ease-out'
        }, 100)
      }
    }

    animateBlob()

    return () => {
      // Cleanup
    }
  }, [])

  const handleExport = () => {
    if (!responseData) {
      alert("No data to export!");
      return;
    }

    import("xlsx").then((XLSX) => {
      // Flatten teams into rows: one row per member
      const rows: any[] = [];

      (responseData.teams || []).forEach((team: Team) => {
        (team.members || []).forEach((m: TeamMember) => {
          rows.push({
            "Team Name": team.name,
            "Team Code": team.teamCode,
            "Member Name": m.memberName,
            "Contact": m.contact,
          });
        });
      });

      // Create worksheet and workbook
      const ws = XLSX.utils.json_to_sheet(rows);
      ws["!cols"] = [
        { wch: 24 },
        { wch: 16 },
        { wch: 24 },
        { wch: 20 },
      ];

      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Teams");

      // Download as Excel file
      XLSX.writeFile(
        wb,
        `${responseData.event?.name || "event"}_teams.xlsx`
      );
    });
  };



  const handleSubmit = async () => {
    setIsLoading(true);

    const userEmail = session?.user?.email?.toLowerCase();

    // Check if the userEmail is in Heads (full access)
    const isHead = Heads.some(head => head.email.toLowerCase() === userEmail);

    let isAuthorized = false;

    if (isHead) {
      // Heads have access to all events
      isAuthorized = true;
    } else {
      // Normal POCs are authorized only if they have their email in club and selectedEvent
      isAuthorized = pocList.some(club =>
        club.emails?.some(e => e.email.toLowerCase() === userEmail) &&
        club.events.some(event => event.eventName === selectedEvent)
      );
    }

    if (!isAuthorized) {
      setIsLoading(false);
      alert("You are not authorized to access this page.");
      return;
    }

    if (!selectedClub || !selectedEvent) {
      setIsLoading(false);
      alert("Please fill all fields correctly.");
      return;
    }

    const club = pocList.find(c => c.clubName === selectedClub);
    if (!club) {
      setIsLoading(false);
      alert("Club not found");
      return;
    }

    const eventDetails = club.events.find(e => e.eventName === selectedEvent);
    if (!eventDetails) {
      setIsLoading(false);
      alert("Event not found");
      return;
    }

    // console.log(eventDetails);

    setTimeout(() => {
      const club = pocList.find(c => c.clubName === selectedClub);
      const event = club?.events.find(e => e.eventName === selectedEvent);
      if (!event) {
        // console.log("Event not found!");
      }

      fetch(`/api/admin/events/${event?.id}/registrations`)
        .then(res => res.json())
        .then(data => {
          setResponseData(data);
          // console.log("Fetched Data:", data);
        })
        .catch(err => {
          alert("Failed to fetch event registrations.");
          setResponseData(null);
        });

      setResponseData(null);
      setIsDataFetched(true);
      setIsLoading(false);
    }, 2000);
  };


  const displayTeamMembers = async (team: Team) => {
    if (!team || !team.teamCode) {
      toast.error("Team data not available");
      return;
    }

    try {
      // Show loading toast
      const loadingToast = toast.loading("Fetching team members...");

      // Fetch all team members from the database using team code
      const response = await fetch('/api/team/details', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ teamCode: team.teamCode }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch team members');
      }
      
      const data = await response.json();
      const teamData = data.team;
      
      // Dismiss loading toast
      toast.dismiss(loadingToast);
      
      if (!teamData.members || teamData.members.length === 0) {
        toast.error("No team members found");
        return;
      }

      // Format team members exactly like leaderboard
      const teamMembers = teamData.members.map((member: TeamMember) => 
        `${member.memberName || member.user?.name || 'Unknown'} , Mob: ${member.contact || 'No contact'}`
      );

      // Show toast with exact same UI as leaderboard
      toast.custom(
        (t) => (
          <div className='bg-gradient-to-br from-[#1c1829]/90 via-[#1b1828]/90 to-[#111117]/90 text-[#F6F1E2] backdrop-blur-md rounded-lg p-4 border border-[#FFD587]/30 max-w-[90vw] sm:max-w-[400px] text-center relative shadow-2xl'>
            <button onClick={() => toast.dismiss(t.id)} className='absolute top-2 right-2 text-[#F6F1E2] bg-transparent hover:text-[#FFD587] transition duration-200 cursor-pointer'>
              ✖
            </button>
            <p className='text-lg sm:text-2xl font-["pricedown"] text-[#FFD587] mb-1 tracking-wide'>
              Team Name:
              <span className='font-["Blinker"] text-[#F6F1E2] ml-1'>{teamData.name}</span>
            </p>

            <p className='text-base sm:text-xl font-["pricedown"] text-[#FFD587] my-2 tracking-wide'>Team Members:</p>
            <div className='text-[#F6F1E2]/80 text-xs sm:text-sm space-y-2 sm:space-y-4 font-["Blinker"]'>{teamMembers?.length ? teamMembers.map((member: string, index: number) => <div key={index}>{member}</div>) : <div>No members available.</div>}</div>
          </div>
        ),
        { duration: Infinity }
      );

    } catch (error) {
      console.error('Error fetching team members:', error);
      toast.error("Failed to fetch team members");
    }
  }

  const EventDashboardOld = ({ responseData }: { responseData: ResponseData }) => {
    return (
      <div className='bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-[#FFD587]/20 relative'>
        {/* Back Button */}
        <div className='absolute top-4 left-4'>
          <button
            onClick={() => window.location.reload()}
            className='flex items-center space-x-2 text-[#FFD587] hover:text-[#FFD587]/80 transition duration-300'
          >
            <ArrowLeft className="w-6 h-6" />
            <span className='text-lg font-semibold font-["Blinker"]'>Back</span>
          </button>
        </div>

        {/* Event Title */}
        <h1 className='text-5xl md:text-7xl text-center font-bold tracking-wide mb-10 font-["PriceDown"]'>
          <span
            className='bg-clip-text text-transparent'
            style={{
              background: 'radial-gradient(circle at center, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
            }}
          >
            {responseData.eventName}
          </span>
        </h1>

        {/* Event Details */}
        <div className='backdrop-blur-sm p-8 rounded-2xl border border-[#FFD587]/20 mb-8 text-center bg-black/30'>
          <h2 className='text-3xl font-bold text-[#FFD587] mb-3 font-["Blinker"]'>Event Details</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4 text-[#F6F1E2]'>
            <div className='p-4 bg-white/5 rounded-xl'>
              <div className='font-semibold text-[#FFD587]'>Club:</div>
              <div>{responseData.eventClub}</div>
            </div>
            <div className='p-4 bg-white/5 rounded-xl'>
              <div className='font-semibold text-[#FFD587]'>Venue:</div>
              <div>{responseData.eventVenue}</div>
            </div>
            <div className='p-4 bg-white/5 rounded-xl'>
              <div className='font-semibold text-[#FFD587]'>Time:</div>
              <div>{responseData.eventTime}</div>
            </div>
          </div>
        </div>

        {/* Teams Registered */}
        <div className='backdrop-blur-sm p-8 rounded-2xl border border-[#FFD587]/20 mb-8 text-center bg-black/30'>
          <div className='flex justify-between items-center mb-4'>
            <h2 className='text-3xl font-bold text-[#FFD587] font-["Blinker"]'>
              Total Registered Teams: <span className='text-white'>{responseData?.teamsRegistered?.length || 0}</span>
            </h2>
            <button className='flex items-center space-x-2 bg-[#FFD587]/20 hover:bg-[#FFD587]/30 px-4 py-2 rounded-xl transition-all duration-300 text-[#FFD587]'>
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
          <p className='text-white/60 mb-4 text-lg font-["Blinker"]'>Click on a team to view its members.</p>

          <div className='overflow-x-auto'>
            <table className='w-full border-collapse border border-[#FFD587]/20 text-[#F6F1E2]'>
              <thead>
                <tr className='bg-gradient-to-r from-[#FFD587]/20 to-[#9D2F6A]/20 border border-[#FFD587]/20 text-[#FFD587]'>
                  <th className='px-4 py-3 font-["Blinker"]'>#</th>
                  <th className='px-4 py-3 font-["Blinker"]'>Team Name</th>
                  <th className='px-4 py-3 font-["Blinker"]'>Leader</th>
                  <th className='px-4 py-3 font-["Blinker"]'>Contact</th>
                  <th className='px-4 py-3 font-["Blinker"]'>Roll No</th>
                  <th className='px-4 py-3 font-["Blinker"]'>Action</th>
                </tr>
              </thead>
              <tbody>
                {responseData?.teamsRegistered?.map((team, index) => (
                  <motion.tr
                    key={team._id}
                    className='border border-[#FFD587]/20 hover:bg-white/10 transition-colors duration-300'
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <td className='px-4 py-3 text-white/70'>{index + 1}</td>
                    <td className='px-4 py-3 font-medium text-[#FFD587]'>{team.teamName}</td>
                    <td className='px-4 py-3 text-white/70'>{team.leaderName}</td>
                    <td className='px-4 py-3 text-white/70'>
                      <a href={`tel:${team.leaderMobileNumber}`} className='hover:text-[#FFD587] transition-colors'>
                        {team.leaderMobileNumber}
                      </a>
                    </td>
                    <td className='px-4 py-3 text-white/70'>{team.rollNumber}</td>
                    <td className='px-4 py-3'>
                      <button
                        onClick={() => {
                          const teamData = responseData.eventRegistrarList?.[index];
                          if (teamData) {
                            displayTeamMembers(team);
                          }
                        }}
                        className='flex items-center space-x-1 bg-[#9D2F6A]/20 hover:bg-[#9D2F6A]/40 px-3 py-1 rounded-lg transition-all duration-300 text-[#FFD587]'
                      >
                        <Eye className="w-4 h-4" />
                        <span>View</span>
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Event Registrars */}
        <div className='backdrop-blur-sm p-8 rounded-2xl border border-[#FFD587]/20 mb-8 text-center bg-black/30'>
          <div className='flex justify-between items-center mb-4'>
            <h2 className='text-2xl font-semibold text-[#FFD587] font-["Blinker"]'>
              Event Registering Participants: <span className='text-white'>{responseData?.eventRegistrarList?.length || 0}</span>
            </h2>
            <button className='flex items-center space-x-2 bg-[#FFD587]/20 hover:bg-[#FFD587]/30 px-4 py-2 rounded-xl transition-all duration-300 text-[#FFD587]'>
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>

          <div className='overflow-x-auto'>
            <table className='w-full border-collapse border border-[#FFD587]/20 text-[#F6F1E2]'>
              <thead>
                <tr className='bg-gradient-to-r from-[#FFD587]/20 to-[#9D2F6A]/20 border border-[#FFD587]/20 text-[#FFD587]'>
                  <th className='px-4 py-3 font-["Blinker"]'>#</th>
                  <th className='px-4 py-3 font-["Blinker"]'>Name</th>
                  <th className='px-4 py-3 font-["Blinker"]'>Roll No</th>
                  <th className='px-4 py-3 font-["Blinker"]'>Contact</th>
                </tr>
              </thead>
              <tbody>
                {responseData?.eventRegistrarList?.map((registrar, index) => (
                  <motion.tr
                    key={registrar._id}
                    className='border border-[#FFD587]/20 hover:bg-white/10 transition-colors duration-300'
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <td className='px-4 py-3 text-white/70'>{index + 1}</td>
                    <td className='px-4 py-3 font-semibold text-[#FFD587]'>{registrar.name}</td>
                    <td className='px-4 py-3 text-white/70'>{registrar.rollNumber}</td>
                    <td className='px-4 py-3 text-white/70'>
                      <a href={`tel:${registrar.mobileNumber}`} className='hover:text-[#FFD587] transition-colors'>
                        {registrar.mobileNumber}
                      </a>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    )
  }
  const EventDashboard2 = ({ responseData }: { responseData: ResponseData }) => {
    // Transform backend response into UI-friendly shape
    const teamsRegistered = responseData.teams?.map((team: Team) => {
      const leader = team.members?.find((m: TeamMember) => m.role === "LEADER");
      return {
        _id: team._id,
        teamName: team.name,
        leaderName: leader?.memberName || "N/A",
        leaderMobileNumber: leader?.contact || "N/A",
        rollNumber: leader?.user?.rollNumber || "N/A", // only if your schema has rollNumber
      };
    });

    return (
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-[#FFD587]/20 relative">
        {/* Back Button */}
        <div className="absolute top-4 left-4">
          <button
            onClick={() => window.location.reload()}
            className="flex items-center space-x-2 text-[#FFD587] hover:text-[#FFD587]/80 transition duration-300"
          >
            <ArrowLeft className="w-6 h-6" />
            <span className='text-lg font-semibold font-["Blinker"]'>Back</span>
          </button>
        </div>

        {/* Event Title */}
        <h1 className='text-5xl md:text-7xl text-center font-bold tracking-wide mb-10 font-["PriceDown"]'>
          <span
            className="bg-clip-text text-transparent"
            style={{
              background:
                "radial-gradient(circle at center, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            {responseData.event?.name}
          </span>
        </h1>

        {/* Teams Registered */}
        <div className="backdrop-blur-sm p-8 rounded-2xl border border-[#FFD587]/20 mb-8 text-center bg-black/30">
          <div className="flex justify-between items-center mb-4">
            <h2 className='text-3xl font-bold text-[#FFD587] font-["Blinker"]'>
              Total Registered Teams:{" "}
              <span className="text-white">{teamsRegistered?.length || 0}</span>
            </h2>
            <button className="flex items-center space-x-2 bg-[#FFD587]/20 hover:bg-[#FFD587]/30 px-4 py-2 rounded-xl transition-all duration-300 text-[#FFD587]">
              <Download className="w-4 h-4" />
              <span >Export</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-[#FFD587]/20 text-[#F6F1E2]">
              <thead>
                <tr className="bg-gradient-to-r from-[#FFD587]/20 to-[#9D2F6A]/20 border border-[#FFD587]/20 text-[#FFD587]">
                  <th className='px-4 py-3 font-["Blinker"]'>#</th>
                  <th className='px-4 py-3 font-["Blinker"]'>Team Name</th>
                  <th className='px-4 py-3 font-["Blinker"]'>Leader</th>
                  <th className='px-4 py-3 font-["Blinker"]'>Contact</th>
                  {/* <th className='px-4 py-3 font-["Blinker"]'>Roll No</th> */}
                </tr>
              </thead>
              <tbody>
                {teamsRegistered?.map((team: any, index: number) => (
                  <motion.tr
                    key={team._id || `team2-${index}`}
                    className="border border-[#FFD587]/20 hover:bg-white/10 transition-colors duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <td className="px-4 py-3 text-white/70">{index + 1}</td>
                    <td className="px-4 py-3 font-medium text-[#FFD587]">
                      {team.teamName}
                    </td>
                    <td className="px-4 py-3 text-white/70">
                      {team.leaderName}
                    </td>
                    <td className="px-4 py-3 text-white/70">
                      <a
                        href={`tel:${team.leaderMobileNumber}`}
                        className="hover:text-[#FFD587] transition-colors"
                      >
                        {team.leaderMobileNumber}
                      </a>
                    </td>
                    {/* <td className="px-4 py-3 text-white/70">
                      {team.rollNumber}
                    </td> */}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const EventDashboard = ({ responseData }: { responseData: ResponseData }) => {
    const teamsRegistered = responseData.teams?.map((team: Team) => ({
      _id: team._id,
      teamName: team.name,
      teamCode: team.teamCode,
      members: team.members, // full list of members
    }));

    return (
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-[#FFD587]/20 relative max-w-full overflow-x-auto">
        {/* Back Button */}
        <div className="absolute top-4 left-4">
          <button
            onClick={() => window.location.reload()}
            className="flex items-center space-x-2 text-[#FFD587] hover:text-[#FFD587]/80 transition duration-300"
          >
            <ArrowLeft className="w-6 h-6" />
            <span className="text-lg font-semibold font-['Blinker']">Back</span>
          </button>
        </div>

        {/* Event Title */}
        <h1 className="text-3xl sm:text-5xl md:text-7xl text-center font-bold tracking-wide mb-10 font-['PriceDown']">
          <span
            className="bg-clip-text text-transparent"
            style={{
              background:
                "radial-gradient(circle at center, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            {responseData.event?.name}
          </span>
        </h1>

        {/* Teams Registered */}
        <div className="backdrop-blur-sm p-4 sm:p-8 rounded-2xl border border-[#FFD587]/20 mb-8 text-center bg-black/30 max-w-full overflow-x-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4 sm:gap-0">
            <h2 className="text-xl sm:text-3xl font-bold text-[#FFD587] font-['Blinker']">
              Total Registered Teams:{" "}
              <span className="text-white">{teamsRegistered?.length || 0}</span>
            </h2>
            <button
              onClick={handleExport}
              className="flex items-center space-x-2 bg-[#FFD587]/20 hover:bg-[#FFD587]/30 px-4 py-2 rounded-xl transition-all duration-300 text-[#FFD587]">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-[#FFD587]/20 text-[#F6F1E2] text-sm sm:text-base">
              <thead>
                <tr className="bg-gradient-to-r from-[#FFD587]/20 to-[#9D2F6A]/20 border border-[#FFD587]/20 text-[#FFD587]">
                  <th className="px-2 sm:px-4 py-2 font-['Blinker'] w-12">#</th>
                  <th className="px-2 sm:px-4 py-2 font-['Blinker'] text-left">Team Name</th>
                  <th className="px-2 sm:px-4 py-2 font-['Blinker'] text-left">Members</th>
                </tr>
              </thead>
              <tbody>
                {teamsRegistered?.map((team: any, index: number) => (
                  <motion.tr
                    key={team._id || `team-${index}`}
                    className="border border-[#FFD587]/20 hover:bg-white/10 transition-colors duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <td className="px-2 sm:px-4 py-2 text-white/70 text-center">{index + 1}</td>
                    <td className="px-2 sm:px-4 py-2 font-medium text-[#FFD587] whitespace-nowrap">
                      <button
                        onClick={() => displayTeamMembers({
                          teamName: team.teamName,
                          teamCode: team.teamCode,
                          members: team.members
                        })}
                        className="hover:text-[#FF4D52] transition-colors duration-300 cursor-pointer underline-offset-4 hover:underline"
                      >
                        {team.teamName}
                      </button>
                    </td>
                    <td className="px-2 sm:px-4 py-2 text-white/70 text-left">
                      <ul className="space-y-1">
                        {team.members?.map((member: TeamMember, memberIndex: number) => (
                          <li
                            key={member._id || memberIndex}
                            className="flex flex-col sm:flex-row justify-between border-b border-[#FFD587]/10 pb-1"
                          >
                            <span>👤 {member.memberName}</span>
                            <a
                              href={`tel:${member.contact}`}
                              className="hover:text-[#FFD587] transition-colors break-all"
                            >
                              {member.contact}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };



  return (
    <div
      className="min-h-screen relative overflow-hidden text-[#F6F1E2]"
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
      {/* Background Elements */}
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

      {/* Animated Gradient Blob */}
      <div
        ref={gradientRef}
        className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"
        style={{
          background: 'radial-gradient(circle, #FFD587 0%, #9D2F6A 50%, transparent 100%)',
        }}
      />

      <div className='relative z-10 min-h-screen'>
        <div className='py-24 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto'>
          {isDataFetched && responseData ? (
            <EventDashboard responseData={responseData} />
          ) : (
            <>
              {/* Header and loading states */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className='text-center space-y-4 mb-12'>
                <h1 className='text-5xl md:text-7xl font-bold tracking-wider mb-4 font-["PriceDown"]'
                  style={{
                    background: 'radial-gradient(circle at center, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent'
                  }}>
                  &lt; ADMIN PANEL /&gt;
                </h1>
                <p className='text-[#F6F1E2]/80 text-lg font-["Blinker"] tracking-wide'>
                  Access event participant data and analytics
                </p>
              </motion.div>

              <AnimatePresence>
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className='relative flex h-[480px] w-full flex-col items-center justify-center border border-[#FFD587]/20 rounded-3xl bg-white/5 backdrop-blur-xl shadow-xl hover:border-[#FFD587]/40 transition-all duration-300 group overflow-hidden max-w-[480px] mx-auto mb-8'
                  >
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 border-4 border-[#FFD587]/30 border-t-[#FFD587] rounded-full animate-spin mx-auto"></div>
                      <p className="text-[#FFD587] font-['Blinker'] text-lg">Fetching Registrations...</p>
                    </div>
                    <div className='absolute inset-0 bg-gradient-to-r from-[#FFD587]/5 via-transparent to-[#9D2F6A]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                  </motion.div>
                )}
              </AnimatePresence>

              {!isLoading && !isDataFetched && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className='bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-[#FFD587]/20 max-w-[600px] mx-auto relative'
                  style={{
                    boxShadow: `
                      0 0 60px rgba(255,213,133,0.1),
                      0 0 120px rgba(145,42,105,0.05),
                      inset 0 1px 0 rgba(255,213,133,0.1)
                    `
                  }}
                >
                  {/* Corner decorations unchanged */}

                  <div className='space-y-6'>
                    {/* Select Club */}
                    <div className='space-y-2'>
                      <label className='text-xl font-semibold text-[#FFD587] mb-2 font-["Blinker"] flex items-center space-x-2'>
                        <Users className="w-5 h-5" />
                        <span>Select Club:</span>
                      </label>
                      <select
                        value={selectedClub}
                        onChange={(e) => {
                          setSelectedClub(e.target.value);
                          setSelectedEvent(""); // Reset event when club changes
                        }}
                        className="
    w-full 
    p-4 
    bg-white/5 
    border 
    border-[#FFD587]/20 
    rounded-xl 
    text-white 
    focus:outline-none 
    focus:border-[#FFD587]/50 
    transition-all 
    duration-300 
    font-['Blinker'] 
    hover:bg-white/10
    sm:text-sm 
    md:text-base 
    lg:text-lg
  "
                      >
                        <option value="" className="text-black bg-white" >
                          Choose a club...
                        </option>
                        {verifiedPOC.map((club, idx) => (
                          <option key={idx} value={club.clubName} className="text-black bg-white">
                            {club.clubName}
                          </option>
                        ))}
                      </select>

                    </div>

                    {/* Select Event */}
                    <AnimatePresence>
                      {selectedClub && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className='space-y-2'
                        >
                          <label className='text-xl font-semibold text-[#FFD587] mb-2 font-["Blinker"] flex items-center space-x-2'>
                            <Calendar className="w-5 h-5" />
                            <span>Select Event:</span>
                          </label>
                          <select
                            value={selectedEvent}
                            onChange={(e) => setSelectedEvent(e.target.value)}
                            className='w-full p-4 bg-white/5 border border-[#FFD587]/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#FFD587]/50 transition-all duration-300 font-["Blinker"] hover:bg-white/10'
                          >
                            <option value='' className='text-black bg-white'>Choose an event...</option>
                            {pocList.find((club) => club.clubName === selectedClub)?.events.map((event) => (
                              <option key={event.id} value={event.eventName} className='text-black bg-white'>
                                {event.eventName}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* POC Mobile Number Input */}
                    {/* <div className='space-y-2'>
                      <label className='text-xl font-semibold text-[#FFD587] mb-2 font-["Blinker"] flex items-center space-x-2'>
                        <Phone className="w-5 h-5" />
                        <span>POC Mobile Number:</span>
                      </label>
                      <input
                        type='tel'
                        pattern='[0-9]{10}'
                        value={pocNumber}
                        onChange={(e) => setPocNumber(e.target.value)}
                        placeholder="Enter 10-digit mobile number"
                        className='w-full p-4 bg-white/5 border border-[#FFD587]/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#FFD587]/50 transition-all duration-300 font-["Blinker"] hover:bg-white/10'
                      />
                    </div> */}

                    {/* Submit Button */}
                    <motion.button
                      onClick={handleSubmit}
                      className='w-full px-6 py-4 rounded-xl font-semibold transition-all duration-300 text-[#F6F1E2] font-["Blinker"] tracking-wide relative overflow-hidden group'
                      style={{ background: 'linear-gradient(135deg, #FFD587 0%, #FF4D52 50%, #9D2F6A 100%)' }}
                      disabled={isLoading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="relative z-10">
                        {isLoading ? "Loading..." : "Access Event Data"}
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#9D2F6A] to-[#FFD587] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>


    </div>
  )
}