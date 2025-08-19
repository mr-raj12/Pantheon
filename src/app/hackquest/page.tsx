import HackQuestSection from "@/components/Routes section/HackQuestSection";
import RouteLayout from "@/components/Layout/RouteLayout";
import ComingSoonPageWithImage from "@/components/ComingSoon/ComingSoonPageWithImage";

export const metadata = {
  title: "HackQuest - Pantheon 2025",
  description: "Join HackQuest, the premier hackathon at Pantheon 2025.",
};

export default function HackQuestPage() {
  return (
    <RouteLayout>
      <ComingSoonPageWithImage />
    </RouteLayout>
  );
}
