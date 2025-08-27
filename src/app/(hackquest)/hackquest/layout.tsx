import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HackQuest - Pantheon 2025 | BIT Mesra",
  description:
    "Join HackQuest 2025, the premier hackathon at Pantheon. Compete with the best minds, build innovative solutions, and win exciting prizes at BIT Mesra's tech fest.",
  keywords: [
    "HackQuest",
    "hackathon",
    "coding competition",
    "tech fest hackathon",
    "BIT Mesra hackathon",
    "programming contest",
  ],
  alternates: {
    canonical: "https://pantheon25.com/hackquest",
  },
  openGraph: {
    title: "HackQuest - Pantheon 2025",
    description:
      "Join HackQuest 2025, the premier hackathon at Pantheon. Compete with the best minds, build innovative solutions, and win exciting prizes at BIT Mesra's tech fest.",
    url: "https://pantheon25.com/hackquest",
    images: [
      {
        url: "/hackquestlogo.PNG", // must exist in /public
        width: 1200,
        height: 630,
        alt: "HackQuest 2025 - Pantheon Hackathon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HackQuest - Pantheon 2025",
    description:
      "Join HackQuest 2025, the premier hackathon at Pantheon. Compete with the best minds, build innovative solutions, and win exciting prizes at BIT Mesra's tech fest.",
    images: ["/hackquestlogo.PNG"],
  },
};

export default function HackQuestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
