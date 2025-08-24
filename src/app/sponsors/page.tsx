import SponsorsSection from "@/components/Routes section/SponsorsSection";
import RouteLayout from "@/components/Layout/RouteLayout";
import ComingSoonPageWithImage from "@/components/ComingSoon/ComingSoonPageWithImage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sponsors - Pantheon 2025 | BIT Mesra",
  description: "Our valued sponsors and partners for Pantheon 2025. Discover the organizations supporting innovation and technology at BIT Mesra's annual science festival.",
  keywords: ["Pantheon sponsors", "partners", "tech fest sponsors", "BIT Mesra sponsors", "festival partners"],
  alternates: {
    canonical: "/sponsors",
  },
  openGraph: {
    title: "Sponsors - Pantheon 2025",
    description: "Our valued sponsors and partners for Pantheon 2025. Discover the organizations supporting innovation and technology at BIT Mesra's annual science festival.",
    // url: "https://pantheon.bitmesra.ac.in/sponsors",
    url: "https://pantheon25.com",
    images: [
      {
        url: "/sponsor.jpg",
        width: 1200,
        height: 630,
        alt: "Pantheon 2025 Sponsors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sponsors - Pantheon 2025",
    description: "Our valued sponsors and partners for Pantheon 2025. Discover the organizations supporting innovation and technology at BIT Mesra's annual science festival.",
    images: ["/pantheon/pantheon_without_date.svg"],
  },
};

export default function SponsorsPage() {
  return (
    <RouteLayout>
      <ComingSoonPageWithImage />
    </RouteLayout>
  );
}
