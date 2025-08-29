import TeamSection from "@/components/Routes section/TeamSection";
import RouteLayout from "@/components/Layout/RouteLayout";
import ComingSoonPageWithImage from "@/components/ComingSoon/ComingSoonPageWithImage";
import type { Metadata } from "next";
import TermsAndConditionsPage from "@/components/TermsAndConditionsPage";

export const metadata: Metadata = {
  title: "Team - Pantheon 2025 | BIT Mesra",
  description: "Meet the amazing team behind Pantheon 2025. Discover the passionate students and organizers who make this science and technology festival possible.",
  keywords: ["Pantheon team", "organizers", "BIT Mesra students", "festival team", "tech fest organizers"],
  alternates: {
    canonical: "/team",
  },
  openGraph: {
    title: "Team - Pantheon 2025",
    description: "Meet the amazing team behind Pantheon 2025. Discover the passionate students and organizers who make this science and technology festival possible.",
    // url: "https://pantheon.bitmesra.ac.in/team",
    url: "https://pantheon25.com",
    images: [
      {
        url: "/team.webp",
        width: 1200,
        height: 630,
        alt: "Pantheon 2025 Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Team - Pantheon 2025",
    description: "Meet the amazing team behind Pantheon 2025. Discover the passionate students and organizers who make this science and technology festival possible.",
    images: ["/pantheon/pantheon_without_date.svg"],
  },
};

export default function TeamPage() {
  return (
    <RouteLayout>
      <TermsAndConditionsPage />
    </RouteLayout>
  );
}
