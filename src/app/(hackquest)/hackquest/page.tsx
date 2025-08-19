
import { HackQuestNavbar, HackQuestHero, HackQuestAbout, HackQuestTracks } from '@/components/HackQuest';

export const metadata = {
  title: "HackQuest - Pantheon 2025",
  description: "Join HackQuest, the premier hackathon at Pantheon 2025.",
};

export default function HackQuestPage() {
  return (
    <div className="relative" style={{ overflowY: 'auto', minHeight: '100vh' }} data-page="hackquest">
      {/* HackQuest Navbar */}
      <HackQuestNavbar />
      
      {/* Hero Section */}
      <HackQuestHero />
    
      {/* Additional Sections */}
      <div className="hackquest-section">
        <HackQuestAbout />
      </div>
      <div className="hackquest-section">
        <HackQuestTracks />
      </div>
    </div>
  );
}
