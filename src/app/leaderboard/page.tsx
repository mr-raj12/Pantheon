import SponsorsSection from "@/components/Routes section/SponsorsSection";
import RouteLayout from "@/components/Layout/RouteLayout";
import ComingSoonPageWithImage from "@/components/ComingSoon/ComingSoonPageWithImage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leaderboard - Pantheon 2025 | BIT Mesra",
  description: "Track the top performers of Pantheon 2025. Explore rankings, scores, and achievements of participants competing in BIT Mesra’s annual science and technology festival.",
  keywords: ["Pantheon leaderboard", "BIT Mesra leaderboard", "Pantheon rankings", "Pantheon 2025 scores", "tech fest leaderboard"],
  alternates: {
    canonical: "/leaderboard",
  },
  openGraph: {
    title: "Leaderboard - Pantheon 2025",
    description: "Track the top performers of Pantheon 2025. Explore rankings, scores, and achievements of participants competing in BIT Mesra’s annual science and technology festival.",
    url: "https://pantheon25.com/leaderboard",
    images: [
      {
        url: "/Leaderboard.png", // replace with your leaderboard image
        width: 1200,
        height: 630,
        alt: "Pantheon 2025 Leaderboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leaderboard - Pantheon 2025",
    description: "Track the top performers of Pantheon 2025. Explore rankings, scores, and achievements of participants competing in BIT Mesra’s annual science and technology festival.",
    images: ["/Leaderboard.png"], // replace with your leaderboard image
  },
};


export default function SponsorsPage() {
  return (
    <RouteLayout>
      <ComingSoonPageWithImage />
    </RouteLayout>
  );
}
