import LeaderboardComponent from "@/components/Leaderboard/LeaderboardComponent";
import RouteLayout from "@/components/Layout/RouteLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leaderboard - Pantheon 2025 | BIT Mesra",
  description: "View the current leaderboard rankings for Pantheon 2025 teams at BIT Mesra. See team points, standings, and competition results.",
  keywords: [
    "Pantheon 2025 leaderboard",
    "BIT Mesra rankings",
    "team standings",
    "competition results",
    "tech fest leaderboard",
    "Pantheon rankings",
    "team points",
    "live scores"
  ],
  alternates: {
    canonical: "/leaderboard",
  },
  openGraph: {
    title: "Leaderboard - Pantheon 2025",
    description: "View the current leaderboard rankings for Pantheon 2025 teams at BIT Mesra. See team points, standings, and competition results.",
    url: "https://pantheon25.com/leaderboard",
    siteName: "Pantheon 2025",
    images: [
      {
        url: "/pantheon_hero.webp",
        width: 1200,
        height: 630,
        alt: "Pantheon 2025 Leaderboard",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leaderboard - Pantheon 2025",
    description: "View the current leaderboard rankings for Pantheon 2025 teams at BIT Mesra. See team points, standings, and competition results.",
    images: ["/pantheon_hero.webp"],
  },
};

export default function LeaderboardPage() {
  return (
    <RouteLayout>
      <LeaderboardComponent />
    </RouteLayout>
  );
}
