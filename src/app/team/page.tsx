import TeamSection from "@/components/Routes section/TeamSection";
import RouteLayout from "@/components/Layout/RouteLayout";
import { ComingSoon } from "@/components/GTA6Sections";
import ComingSoonPageWithImage from "@/components/ComingSoon/ComingSoonPageWithImage";

export const metadata = {
  title: "Team - Pantheon 2025",
  description: "Meet the amazing team behind Pantheon 2025.",
};

export default function TeamPage() {
  return (
    <RouteLayout>
      <ComingSoonPageWithImage />
    </RouteLayout>
  );
}
