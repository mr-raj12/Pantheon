import DevsSection from "@/components/Routes section/DevsSection";
import RouteLayout from "@/components/Layout/RouteLayout";
import ComingSoonPage from "@/components/ComingSoon/ComingSoonPage";
import ComingSoonPageWithImage from "@/components/ComingSoon/ComingSoonPageWithImage";

export const metadata = {
  title: "Developers - Pantheon 2025",
  description: "Meet the developers who built the Pantheon 2025 website.",
};

export default function DevsPage() {
  return (
    <RouteLayout>
      <ComingSoonPageWithImage />
    </RouteLayout>
  );
}
