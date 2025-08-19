import SponsorsSection from "@/components/Routes section/SponsorsSection";
import RouteLayout from "@/components/Layout/RouteLayout";
import ComingSoonPageWithImage from "@/components/ComingSoon/ComingSoonPageWithImage";

export const metadata = {
  title: "Sponsors - Pantheon 2025",
  description: "Our valued sponsors and partners for Pantheon 2025.",
};

export default function SponsorsPage() {
  return (
    <RouteLayout>
      <ComingSoonPageWithImage />
    </RouteLayout>
  );
}
